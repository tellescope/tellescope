"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.passOnAnyResult = exports.handleAnyError = exports.poll_for_results = exports.wait = exports.assert = exports.async_test = exports.asPromise = exports.log_header = void 0;
const SILENT = false; // only log errors
const LOG_PASSING = true; // logs all success messages, overridden by SILENT
const EXIT_ON_FIRST_ERROR = true;
// see for console colors:
//  https://stackoverflow.com/questions/9781218/how-to-change-node-jss-console-font-color
const PASSED = 0;
const FAILED = 1;
const TS_WIDTH = 8;
const MAX_NAME_LENGTH = 70;
const DEFAULT_BENCHMARK = 20;
const log_header = (n = '') => console.log("\x1b[35m", 'Test' + (n ? ` (${n})` : '') + ' '.repeat(Math.max(MAX_NAME_LENGTH - n.length - 4, 1)) + 'Runtime    Benchmark' // jank based on TS_WIDTH and MAX_NAME_LENGTH
);
exports.log_header = log_header;
const log_and_return = ({ r = PASSED | FAILED, m = '', runTime = -1, benchmark = DEFAULT_BENCHMARK }) => {
    if (r === FAILED) {
        console.error("\x1b[31m", m); // always log errors, in red
        if (EXIT_ON_FIRST_ERROR)
            process.exit(1);
        return FAILED;
    }
    let runtimeText = ' '.repeat(TS_WIDTH);
    let benchmarkText = ' '.repeat(TS_WIDTH);
    if (runTime >= 0) { // ensure default is < 0 to avoid reporting a value unless 1 is provided
        runtimeText = `(${runTime}ms)`;
        if (runtimeText.length < TS_WIDTH) {
            runtimeText = runtimeText + ' '.repeat(TS_WIDTH - runtimeText.length);
        }
    }
    if (benchmark) {
        benchmarkText = `[${benchmark}ms]`;
        if (benchmarkText.length < TS_WIDTH) {
            benchmarkText = ' '.repeat(TS_WIDTH - benchmarkText.length) + benchmarkText;
        }
    }
    if (runTime > benchmark)
        console.log("\x1b[33m", m, "\x1b[31m", runtimeText, "\x1b[36m", benchmarkText);
    else if (LOG_PASSING && !SILENT)
        console.log("\x1b[32m", m, '', runtimeText, '', benchmarkText); // '' added to align with if case
    return r;
};
const asPromise = (f) => new Promise((resolve, reject) => {
    try {
        resolve(f());
    }
    catch (err) {
        reject(err);
    }
});
exports.asPromise = asPromise;
const handle_unexpected_error = (e) => {
    console.error(e);
    return false;
};
const with_title_spacing = (name = '') => {
    if (name.length < MAX_NAME_LENGTH) {
        name += ' '.repeat(MAX_NAME_LENGTH - name.length);
    }
    else {
        name = name.substring(0, MAX_NAME_LENGTH - 3) + '...';
    }
    return name;
};
const async_test = async (name, run_test, options) => {
    const { expectedResult, onResult = (r) => r === expectedResult, onError = handle_unexpected_error, shouldError = false, benchmark = 50, } = options;
    const startTime = Date.now();
    name = with_title_spacing(name);
    // await wait(undefined, 25) // some delay to avoid overloading server
    return (run_test()
        .then((r) => log_and_return(shouldError
        ? { r: FAILED, m: `${name} passed with result ${JSON.stringify(r)} but was expecting error ${expectedResult}` }
        : onResult(r)
            ? { r: PASSED, m: `${name}`, runTime: Date.now() - startTime, benchmark }
            : { r: FAILED, m: `${name} failed with the wrong result. Expected ${expectedResult} but got ${JSON.stringify(r, null, 2)}` }))
        .catch((e) => log_and_return(!shouldError
        ? { r: FAILED, m: `${name} failed with error ${JSON.stringify(e)} while expecting ${expectedResult}` }
        : onError(e)
            ? { r: PASSED, m: `${name}`, runTime: Date.now() - startTime, benchmark }
            : { r: FAILED, m: `${name} failed with the wrong error. Expected ${expectedResult} but got ${JSON.stringify(e, null, 2)}` })));
};
exports.async_test = async_test;
const assert = (assertion, message, title = '') => {
    log_and_return({
        r: assertion ? PASSED : FAILED,
        m: assertion === true ? with_title_spacing(title) : message,
        runTime: 0,
        benchmark: 1,
    });
};
exports.assert = assert;
const wait = (f, ms = 1000) => new Promise((resolve, reject) => {
    setTimeout(() => f ? f.then(resolve).catch(reject) : resolve(), ms);
});
exports.wait = wait;
// Polls f() until evaluate() passes, then returns that result. Fetches BEFORE the first sleep, so
// an already-satisfied condition returns immediately. On timeout, returns the last result so the
// caller can assert/report on it — pass throwOnTimeout to fail loudly instead.
const poll_for_results = async (f, evaluate, { interval = 500, iterations = 20, throwOnTimeout = false } = {}) => {
    let result = await f();
    let satisfied = evaluate(result);
    for (let i = 0; i < iterations && !satisfied; i++) {
        await (0, exports.wait)(undefined, interval);
        result = await f();
        satisfied = evaluate(result);
    }
    if (!satisfied && throwOnTimeout) {
        throw new Error(`poll_for_results timed out after ${iterations * interval}ms with result ${JSON.stringify(result)}`);
    }
    return result;
};
exports.poll_for_results = poll_for_results;
exports.handleAnyError = { shouldError: true, onError: () => true };
exports.passOnAnyResult = { onResult: () => true };
//# sourceMappingURL=testing.js.map