"use strict";
// Shared, transport-agnostic AI summary code.
//
// This module holds the *pure* parts of the Form "AI profile summary" feature so they can be
// reused by both the webapp SDK loader (data_sources.ts) and the backend DB loader
// (api/modules/ai_summary_context.ts). It must stay free of any SDK/DB/React imports — only
// plain record shapes, the types-models Enduser, and constants.
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAISummaryContext = exports.assembleAISummaryContext = exports.aiSummaryCurrentDateBlock = exports.normalizeAISummaryChatRooms = exports.buildAISummarySourceFilter = exports.buildAISummaryUnsentClause = exports.buildAISummaryLookbackClause = exports.sanitizeFilter = exports.aiSummaryError = exports.FORBIDDEN_FILTER_OPERATORS = exports.enduserProfileToText = exports.DATA_SOURCE_MAP = exports.DATA_SOURCE_LABELS = exports.fmtGroupMMSConversation = exports.fmtObservation = exports.formatFormResponseAnswersForSummary = exports.fmtResponses = exports.withDerivedCreatedAt = exports.fmtFromMS = exports.fmt = exports.aiSummaryTimezoneLabel = exports.AI_SUMMARY_FALLBACK_TIMEZONE = exports.stripHtml = void 0;
const constants_1 = require("@tellescope/constants");
// Same-package import. utils.ts re-exports this module, so this is a cycle — it resolves because
// both helpers are only ever called from inside formatter closures, long after module init.
const utils_1 = require("./utils");
/* ---------------------------------- formatters ---------------------------------- */
const stripHtml = (s) => s
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
exports.stripHtml = stripHtml;
/* ---------------------------------- timestamps ---------------------------------- */
// Record timestamps are rendered in the organization's timezone with the zone abbreviation shown
// ("2026-10-21 19:46 EDT"), so the clock time the model reads matches the one a user reads on the
// patient timeline. An unset — or unrecognised — timezone falls back to UTC and says so, rather
// than to a US default that would be silently wrong for a west-coast practice.
exports.AI_SUMMARY_FALLBACK_TIMEZONE = 'UTC';
const buildAISummaryDateFormatter = (timeZone) => new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
});
// timezone -> formatter, or null for a zone this runtime's ICU does not know. Intl.DateTimeFormat
// throws RangeError on an unknown timeZone, and constructing one per record would be wasteful, so
// the outcome (formatter *or* rejection) is memoized.
const aiSummaryDateFormatters = new Map();
const aiSummaryDateFormatter = (timezone) => {
    const cached = aiSummaryDateFormatters.get(timezone);
    if (cached !== undefined)
        return cached;
    let formatter = null;
    try {
        formatter = buildAISummaryDateFormatter(timezone);
    }
    catch (_a) {
        formatter = null;
    }
    aiSummaryDateFormatters.set(timezone, formatter);
    return formatter;
};
let utcAISummaryDateFormatter;
const fallbackAISummaryDateFormatter = () => {
    if (!utcAISummaryDateFormatter)
        utcAISummaryDateFormatter = buildAISummaryDateFormatter(exports.AI_SUMMARY_FALLBACK_TIMEZONE);
    return utcAISummaryDateFormatter;
};
// The zone name written into the context header. Must agree with what the formatters actually did,
// so an unrecognised organization timezone reports UTC rather than echoing a zone nothing used.
const aiSummaryTimezoneLabel = (timezone) => ((timezone && aiSummaryDateFormatter(timezone)) ? timezone : exports.AI_SUMMARY_FALLBACK_TIMEZONE);
exports.aiSummaryTimezoneLabel = aiSummaryTimezoneLabel;
const formatAISummaryDate = (date, timezone) => {
    var _a;
    if (isNaN(date.getTime()))
        return '';
    const formatter = (_a = (timezone ? aiSummaryDateFormatter(timezone) : null)) !== null && _a !== void 0 ? _a : fallbackAISummaryDateFormatter();
    // en-CA emits "2026-10-21, 19:46 EDT"; the comma is noise inside a bracketed record label.
    // Only the date/time separator is replaced — a GMT+5:30-style zone name carries no comma.
    try {
        return formatter.format(date).replace(', ', ' ');
    }
    catch (_b) {
        return '';
    }
};
const fmt = (d, timezone) => {
    if (!d)
        return '';
    try {
        return formatAISummaryDate(new Date(d), timezone);
    }
    catch (_a) {
        return '';
    }
};
exports.fmt = fmt;
const fmtFromMS = (ms, timezone) => {
    if (typeof ms !== 'number')
        return '';
    try {
        return formatAISummaryDate(new Date(ms), timezone);
    }
    catch (_a) {
        return '';
    }
};
exports.fmtFromMS = fmtFromMS;
// `createdAt` is never stored on a record. The REST layer synthesizes it from `_id` in
// convert_id_name, so records reaching the SDK loader carry one and records read straight from the
// DB do not — which made every formatter's `?? record.createdAt` fallback dead on the server and
// blanked the date on tickets, phone calls, orders, medications and purchases, and on any chat,
// SMS or email whose `timestamp` was never stamped. Filling it once here, in the loader, fixes
// every source at once. Deliberately NOT done inside the formatters: the SDK path already supplies
// `createdAt`, and only the server has an ObjectId to derive one from.
const withDerivedCreatedAt = (records) => ((Array.isArray(records) ? records : []).map(record => {
    var _a;
    // duck-typed on getTimestamp(): server-side `_id` is the Mongo driver's ObjectId
    if (typeof ((_a = record === null || record === void 0 ? void 0 : record._id) === null || _a === void 0 ? void 0 : _a.getTimestamp) !== 'function')
        return record;
    try {
        // spread last so a stored `createdAt` still wins
        return { createdAt: record._id.getTimestamp(), ...record };
    }
    catch (_b) {
        return record;
    }
}));
exports.withDerivedCreatedAt = withDerivedCreatedAt;
const fmtResponses = (responses) => {
    if (!Array.isArray(responses))
        return '';
    return responses
        .map((r) => {
        const ans = r === null || r === void 0 ? void 0 : r.answer;
        const v = ans === null || ans === void 0 ? void 0 : ans.value;
        if (v === undefined || v === null)
            return '';
        if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
            return `${r.fieldTitle || ''}: ${v}`;
        }
        if (Array.isArray(v))
            return `${r.fieldTitle || ''}: ${v.map((x) => { var _a; return (_a = x === null || x === void 0 ? void 0 : x.label) !== null && _a !== void 0 ? _a : x; }).join(', ')}`;
        return '';
    })
        .filter(Boolean)
        .join(' | ');
};
exports.fmtResponses = fmtResponses;
/* --------- submitted-answer formatting (the answers are the *subject*, not context) --------- */
const fmtAnswerScalar = (v) => (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' ? String(v) : '');
// Shallow `key: value` rendering for object-valued answers (signatures, files, addresses,
// insurance blocks). Deliberately one level deep — deeper nesting is metadata, not an answer.
const fmtAnswerObject = (v) => {
    if (!v || typeof v !== 'object')
        return '';
    return Object.entries(v)
        .map(([k, val]) => {
        const rendered = (fmtAnswerScalar(val) || (Array.isArray(val)
            ? val.map((x) => { var _a; return fmtAnswerScalar((_a = x === null || x === void 0 ? void 0 : x.label) !== null && _a !== void 0 ? _a : x); }).filter(Boolean).join(', ')
            : ''));
        return rendered ? `${k}: ${rendered}` : '';
    })
        .filter(Boolean)
        .join(', ');
};
const fmtAnswerValue = (v) => {
    if (v === undefined || v === null)
        return '';
    const scalar = fmtAnswerScalar(v);
    if (scalar)
        return scalar;
    if (Array.isArray(v)) {
        return v
            .map((x) => { var _a; return fmtAnswerScalar((_a = x === null || x === void 0 ? void 0 : x.label) !== null && _a !== void 0 ? _a : x) || fmtAnswerObject(x); })
            .filter(Boolean)
            .join(', ');
    }
    if (typeof v === 'object')
        return fmtAnswerObject(v);
    return '';
};
// Renders one form response's answers for a summary *of those answers*.
//
// fmtResponses (above) intentionally drops object-valued answers — signatures, files, addresses,
// insurance blocks — because they add noise when a response is only background chart context.
// That is not acceptable when the answers are the subject of the summary, so those are rendered
// here as a shallow key/value list instead. One answer per line rather than ' | '-joined, since
// this text is read closely rather than skimmed alongside other records.
//
// fmtResponses is left untouched so the form_responses data-source output stays byte-identical.
const formatFormResponseAnswersForSummary = (responses) => {
    if (!Array.isArray(responses))
        return '';
    return responses
        .map((r) => {
        var _a;
        const value = (_a = r === null || r === void 0 ? void 0 : r.answer) === null || _a === void 0 ? void 0 : _a.value;
        if (value === undefined || value === null)
            return '';
        const title = (r === null || r === void 0 ? void 0 : r.fieldTitle) || '';
        // an empty answer on a question the patient was shown is itself informative
        const rendered = value === '' ? '(no answer)' : fmtAnswerValue(value);
        if (!rendered)
            return '';
        return title ? `${title}: ${rendered}` : rendered;
    })
        .filter(Boolean)
        .join('\n');
};
exports.formatFormResponseAnswersForSummary = formatFormResponseAnswersForSummary;
const fmtObservation = (o, _enduser, context) => {
    var _a, _b, _c, _d;
    const m = o.measurement;
    // numeric value + unit when present; fall back to qualitative result ("positive", etc.)
    const reading = m && typeof m.value === 'number'
        ? `${m.value}${m.unit ? ` ${m.unit}` : ''}`
        : ((_a = o.qualitativeResult) !== null && _a !== void 0 ? _a : '');
    const name = o.type || o.code || o.category || ''; // what was measured
    const extras = [
        o.refRange ? `ref ${o.refRange}` : '',
        (_b = o.statusIndicator) !== null && _b !== void 0 ? _b : '',
    ].filter(Boolean).join(', ');
    const label = name ? `${name}: ` : '';
    const tail = extras ? ` (${extras})` : '';
    return `[Observation ${(0, exports.fmt)((_d = (_c = o.timestamp) !== null && _c !== void 0 ? _c : o.recordedAt) !== null && _d !== void 0 ? _d : o.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${label}${reading}${tail}`.trim();
};
exports.fmtObservation = fmtObservation;
/* ---------------------------------- group MMS threads ---------------------------------- */
// One group MMS thread is ONE record, rendered as a header line plus one line per message — the
// messages live inside the conversation document, so there is nothing else to render them from.
//
// Sender labelling copies what staff already see on the patient timeline
// (GroupMMSTimelineItemExpanded): `sender` is an id, and an id in the thread's `enduserIds` is a
// patient. Anything else — a staff user, an unknown id, a missing one — is 'staff', the same
// fail-towards-staff rule `chats` uses, so an automated outbound message can never read to the
// model as the patient speaking.
//
// `logOnly` messages render like any other: they were logged against the thread deliberately and
// are part of the conversation a summary should read (which is why this source sets no
// excludeUnsentRecords — nothing here is a draft or a future-dated send).
//
// A multi-patient thread is rendered in full for every member patient, matching the timeline.
const fmtGroupMMSConversation = (c, _enduser, context) => {
    var _a;
    var _b;
    const enduserIds = Array.isArray(c === null || c === void 0 ? void 0 : c.enduserIds) ? c.enduserIds : [];
    const messages = Array.isArray(c === null || c === void 0 ? void 0 : c.messages) ? c.messages : [];
    // The thread matched the lookback on `updatedAt` — the time of its most recent message — so an
    // active long-running thread arrives carrying history far outside the window. Each message is
    // windowed again on its own `timestamp` here, which is why the loader threads lookbackMS
    // through the format context. No lookback configured means the whole thread.
    const since = (context === null || context === void 0 ? void 0 : context.lookbackMS) ? Date.now() - context.lookbackMS : undefined;
    const inWindow = (since === undefined
        ? messages
        : messages.filter(m => typeof (m === null || m === void 0 ? void 0 : m.timestamp) === 'number' && m.timestamp >= since))
        // Both the header's "last" stamp and the keep-the-most-recent truncation below read position,
        // so chronological order is load-bearing. Every writer $pushes (so it holds today), but
        // nothing enforces it — sorting here makes the invariant the formatter's own.
        .slice()
        .sort((a, b) => (Number(a === null || a === void 0 ? void 0 : a.timestamp) || 0) - (Number(b === null || b === void 0 ? void 0 : b.timestamp) || 0));
    // Nothing recent enough to render. Reported as 'outside-lookback' rather than
    // 'no-readable-text': the thread is perfectly readable, it is just older than the window.
    if (inWindow.length === 0)
        return '';
    const lines = inWindow.map(m => {
        const sender = ((m === null || m === void 0 ? void 0 : m.sender) && enduserIds.includes(m.sender)) ? 'patient' : 'staff';
        // GroupMMSMessage.timestamp is epoch milliseconds (updatedAt, the sortField, is a Date)
        const stamp = (0, exports.fmtFromMS)(m === null || m === void 0 ? void 0 : m.timestamp, context === null || context === void 0 ? void 0 : context.timezone);
        const images = Array.isArray(m === null || m === void 0 ? void 0 : m.images) ? m.images.length : 0;
        // An MMS is often an image with no text at all, which would otherwise render as a blank line
        const attachments = images > 0 ? `(${images} image attachment${images === 1 ? '' : 's'})` : '';
        const message = typeof (m === null || m === void 0 ? void 0 : m.message) === 'string' ? m.message.trim() : '';
        // joined rather than concatenated: an image with no caption must not leave a double space
        return `  [${[stamp, sender].filter(Boolean).join(' ')}] ${[message, attachments].filter(Boolean).join(' ')}`.trimEnd();
    });
    const title = (_b = c === null || c === void 0 ? void 0 : c.title) !== null && _b !== void 0 ? _b : '';
    const lastStamp = (0, exports.fmtFromMS)((_a = inWindow[inWindow.length - 1]) === null || _a === void 0 ? void 0 : _a.timestamp, context === null || context === void 0 ? void 0 : context.timezone);
    const header = (omitted) => (`[Group MMS "${title}" ${lines.length} message${lines.length === 1 ? '' : 's'}`
        + `${lastStamp ? `, last ${lastStamp}` : ''}`
        + `${omitted > 0 ? `, oldest ${omitted} omitted for length` : ''}]`);
    // Truncation drops the OLDEST messages, unlike the leading `.slice(0, N)` articles and templates
    // use: an article reads from the top, while a thread over the budget is one with a long history
    // whose recent end is what the summary is about. Budgeted against the longest the header can
    // get (every message omitted) so the final string is always within MAX_AI_SUMMARY_RECORD_CHARS.
    const kept = [];
    let used = header(lines.length).length;
    for (let i = lines.length - 1; i >= 0; i--) {
        const cost = lines[i].length + 1; // + the newline that joins it on
        if (used + cost > constants_1.MAX_AI_SUMMARY_RECORD_CHARS)
            break;
        used += cost;
        kept.unshift(lines[i]);
    }
    // A single message longer than the whole budget would otherwise leave the record header-only
    if (kept.length === 0) {
        const truncated = lines[lines.length - 1].slice(0, Math.max(0, constants_1.MAX_AI_SUMMARY_RECORD_CHARS - used - 1));
        if (truncated)
            kept.push(truncated);
    }
    return [header(lines.length - kept.length), ...kept].join('\n');
};
exports.fmtGroupMMSConversation = fmtGroupMMSConversation;
/* ---------------------------------- data source metadata ---------------------------------- */
exports.DATA_SOURCE_LABELS = {
    enduser_observations: 'Observations',
    form_responses: 'Form Responses',
    chats: 'Chat Messages',
    phone_calls: 'Phone Calls',
    calendar_events: 'Calendar Events',
    tickets: 'Tickets',
    sms_messages: 'SMS Messages',
    group_mms_conversations: 'Group MMS',
    emails: 'Emails',
    enduser_orders: 'Orders',
    enduser_medications: 'Medications',
    purchases: 'Purchases',
    managed_content_records: 'Content (Articles)',
    templates: 'Message Templates',
};
exports.DATA_SOURCE_MAP = {
    enduser_observations: {
        collection: 'enduser_observations',
        sortField: 'timestamp',
        format: exports.fmtObservation,
    },
    form_responses: {
        collection: 'form_responses',
        sortField: 'submittedAt',
        format: (fr, _enduser, context) => { var _a, _b; return `[Form "${(_a = fr.formTitle) !== null && _a !== void 0 ? _a : ''}" ${(0, exports.fmt)((_b = fr.submittedAt) !== null && _b !== void 0 ? _b : fr.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${(0, exports.fmtResponses)(fr.responses)}`; },
    },
    chats: {
        collection: 'chats',
        sortField: 'timestamp',
        // Loaded by room rather than by `enduserId`: that field is set both by the enduser-session
        // initializer and by the worker's outbound automation chats, so it identifies neither the
        // patient nor the sender. The room's member list does both (analogue: api/modules/inbox.ts).
        roomScoped: true,
        lookbackIncludesUnstampedRecords: true,
        excludeUnsentRecords: true,
        format: (m, _enduser, context) => {
            var _a;
            var _b, _c;
            const members = (_a = context === null || context === void 0 ? void 0 : context.enduserIdsByRoomId) === null || _a === void 0 ? void 0 : _a[m.roomId];
            // A sender in the room's enduserIds is the patient; anyone else (and an unknown room) is
            // staff. Erring towards 'staff' keeps an automated outbound chat from reading to the model
            // as the patient speaking.
            const sender = (m.senderId && (members === null || members === void 0 ? void 0 : members.includes(m.senderId))) ? 'patient' : 'staff';
            return `[Chat ${(0, exports.fmt)((_b = m.timestamp) !== null && _b !== void 0 ? _b : m.createdAt, context === null || context === void 0 ? void 0 : context.timezone)} ${sender}] ${(_c = m.message) !== null && _c !== void 0 ? _c : ''}`;
        },
    },
    phone_calls: {
        collection: 'phone_calls',
        sortField: 'createdAt',
        format: (c, _enduser, context) => { var _a, _b, _c, _d; return `[Call ${(0, exports.fmt)(c.createdAt, context === null || context === void 0 ? void 0 : context.timezone)} ${(_a = c.direction) !== null && _a !== void 0 ? _a : ''} ${(_b = c.durationInSeconds) !== null && _b !== void 0 ? _b : 0}s] ${(_d = (_c = c.aiSummary) !== null && _c !== void 0 ? _c : c.summary) !== null && _d !== void 0 ? _d : ''}`; },
    },
    calendar_events: {
        collection: 'calendar_events',
        sortField: 'startTimeInMS',
        // startTimeInMS holds epoch milliseconds, so the lookback must compare numbers
        lookbackIsNumeric: true,
        format: (e, _enduser, context) => { var _a, _b; return `[Appt ${(0, exports.fmtFromMS)(e.startTimeInMS, context === null || context === void 0 ? void 0 : context.timezone)}] ${(_a = e.title) !== null && _a !== void 0 ? _a : ''} (${(_b = e.type) !== null && _b !== void 0 ? _b : ''})`; },
        enduserMatchClause: enduserId => ({ 'attendees.id': enduserId }),
    },
    tickets: {
        collection: 'tickets',
        sortField: 'createdAt',
        // "How long has this been unresolved?" needs both ends of the ticket's life, so the closed
        // date is rendered rather than just the word "closed".
        format: (t, _enduser, context) => {
            var _a;
            const closedAt = t.closedAt ? (0, exports.fmt)(t.closedAt, context === null || context === void 0 ? void 0 : context.timezone) : '';
            const status = t.closedAt ? `closed${closedAt ? ` ${closedAt}` : ''}` : 'open';
            return `[Ticket created ${(0, exports.fmt)(t.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}, ${status}] ${(_a = t.title) !== null && _a !== void 0 ? _a : ''}`;
        },
    },
    sms_messages: {
        collection: 'sms_messages',
        sortField: 'timestamp',
        lookbackIncludesUnstampedRecords: true,
        format: (s, _enduser, context) => { var _a, _b; return `[SMS ${(0, exports.fmt)((_a = s.timestamp) !== null && _a !== void 0 ? _a : s.createdAt, context === null || context === void 0 ? void 0 : context.timezone)} ${s.inbound ? 'in' : 'out'}] ${(_b = s.message) !== null && _b !== void 0 ? _b : ''}`; },
    },
    group_mms_conversations: {
        collection: 'group_mms_conversations',
        // `updatedAt` is the time of the thread's last WRITE, which is at least as recent as its last
        // message: every message is $pushed through an update, and the DB layer stamps updatedAt on
        // every update. It is deliberately NOT only the last message — marking a thread read,
        // archiving, tagging or assigning bumps it too, so the window is over-inclusive at the thread
        // level and each message is re-windowed on its own timestamp in the formatter. `createdAt`
        // would window on when the thread STARTED, so a long-running active conversation never matches.
        sortField: 'updatedAt',
        lookbackIncludesUnstampedRecords: true,
        // The model has no `enduserId` — a thread carries a list of member patients — so without this
        // the map's default `{ enduserId }` clause would silently match nothing at all.
        enduserMatchClause: enduserId => ({ enduserIds: enduserId }),
        // Trashed threads are deleted by another name and stay out. `archivedAt`, `hiddenBy` and
        // `hiddenForAll` deliberately do NOT: staff set those as routine inbox triage on everything
        // they have dealt with, so excluding them would empty this source for most organizations.
        baseFilter: { $or: [{ trashedAt: { $in: [null, ''] } }, { trashedAt: { $exists: false } }] },
        emptyFormatReason: 'outside-lookback',
        format: exports.fmtGroupMMSConversation,
    },
    emails: {
        collection: 'emails',
        sortField: 'timestamp',
        format: (e, _enduser, context) => {
            var _a, _b;
            const body = e.textContent || (0, exports.stripHtml)(e.HTMLContent || '');
            return `[Email ${(0, exports.fmt)((_a = e.timestamp) !== null && _a !== void 0 ? _a : e.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${(_b = e.subject) !== null && _b !== void 0 ? _b : ''}\n${body.slice(0, 2000)}`;
        },
    },
    enduser_orders: {
        collection: 'enduser_orders',
        sortField: 'createdAt',
        format: (o, _enduser, context) => { var _a, _b; return `[Order ${(0, exports.fmt)(o.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${(_a = o.status) !== null && _a !== void 0 ? _a : ''} — ${((_b = o.items) !== null && _b !== void 0 ? _b : []).map((i) => { var _a, _b; return (_b = (_a = i.title) !== null && _a !== void 0 ? _a : i.sku) !== null && _b !== void 0 ? _b : ''; }).filter(Boolean).join(', ')}`; },
    },
    enduser_medications: {
        collection: 'enduser_medications',
        sortField: 'createdAt',
        format: (m, _enduser, context) => { var _a, _b, _c; return `[Medication ${(0, exports.fmt)(m.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${(_a = m.title) !== null && _a !== void 0 ? _a : ''} ${(_b = m.dosage) !== null && _b !== void 0 ? _b : ''} ${(_c = m.status) !== null && _c !== void 0 ? _c : ''}`.trim(); },
    },
    purchases: {
        collection: 'purchases',
        sortField: 'createdAt',
        format: (p, _enduser, context) => { var _a; return `[Purchase ${(0, exports.fmt)(p.createdAt, context === null || context === void 0 ? void 0 : context.timezone)}] ${(_a = p.title) !== null && _a !== void 0 ? _a : ''} ${typeof p.amount === 'number' ? `$${p.amount}` : ''}`.trim(); },
    },
    // Org-wide reference sources below: approved material the AI is grounded in, rather than
    // records describing the patient. Selected by `ids`, so no enduser clause and no lookback.
    managed_content_records: {
        collection: 'managed_content_records',
        sortField: 'createdAt',
        enduserScoped: false,
        // Articles only. PDF/Video bodies live in an attached file that can't be read, so they're
        // excluded here rather than relying on the UI to keep them out.
        baseFilter: { type: 'Article' },
        format: (r) => {
            var _a;
            const body = (0, utils_1.plaintext_for_managed_content_record)(r);
            if (!(body === null || body === void 0 ? void 0 : body.trim()))
                return '';
            const description = r.description ? ` ${r.description}` : '';
            return `[Content "${(_a = r.title) !== null && _a !== void 0 ? _a : ''}"]${description}\n${body.trim().slice(0, constants_1.MAX_AI_SUMMARY_RECORD_CHARS)}`;
        },
    },
    templates: {
        collection: 'templates',
        sortField: 'createdAt',
        enduserScoped: false,
        formatNeedsEnduser: true,
        format: (t, enduser) => {
            var _a;
            const raw = t.message || (0, exports.stripHtml)(t.html || '');
            if (!(raw === null || raw === void 0 ? void 0 : raw.trim()))
                return '';
            // Resolve {{merge}} fields so the model reads concrete text instead of placeholders.
            // Unresolvable ones stay literal; the caller's prompt tells the model to fill or drop them.
            const body = (0, utils_1.replace_enduser_template_values)(raw, enduser);
            const subject = t.subject
                ? ` Subject: ${(0, utils_1.replace_enduser_template_values)(t.subject, enduser)}`
                : '';
            const type = t.type ? ` type:${t.type}` : '';
            return `[Template "${(_a = t.title) !== null && _a !== void 0 ? _a : ''}"${type}]${subject}\n${body.trim().slice(0, constants_1.MAX_AI_SUMMARY_RECORD_CHARS)}`;
        },
    },
};
const enduserProfileToText = (e) => {
    var _a, _b;
    var _c, _d;
    const lines = [];
    lines.push('## enduser');
    if (e.fname || e.lname)
        lines.push(`Name: ${(_c = e.fname) !== null && _c !== void 0 ? _c : ''} ${(_d = e.lname) !== null && _d !== void 0 ? _d : ''}`.trim());
    if (e.dateOfBirth)
        lines.push(`DOB: ${e.dateOfBirth}`);
    if (e.gender)
        lines.push(`Gender: ${e.gender}`);
    if (e.state)
        lines.push(`State: ${e.state}`);
    if (e.email)
        lines.push(`Email: ${e.email}`);
    if (e.phone)
        lines.push(`Phone: ${e.phone}`);
    if ((_a = e.tags) === null || _a === void 0 ? void 0 : _a.length)
        lines.push(`Tags: ${e.tags.join(', ')}`);
    if (e.fields && typeof e.fields === 'object') {
        const entries = Object.entries(e.fields).filter(([_, v]) => v !== '' && v !== null && v !== undefined);
        if (entries.length) {
            lines.push('Custom fields:');
            for (const [k, v] of entries) {
                lines.push(`  - ${k}: ${typeof v === 'object' ? JSON.stringify(v) : String(v)}`);
            }
        }
    }
    // Last, and as two lines: the note is free text that may itself be multi-line, so inlining it
    // after its label (the way Tags: does) would run its first line into the label and leave the
    // rest dangling. Placed after the custom-fields list so it can never split that list.
    if ((_b = e.note) === null || _b === void 0 ? void 0 : _b.trim()) {
        lines.push('Notes:');
        lines.push(e.note);
    }
    return lines.join('\n');
};
exports.enduserProfileToText = enduserProfileToText;
/* ---------------------------------- filter sanitization ---------------------------------- */
exports.FORBIDDEN_FILTER_OPERATORS = ['$where', '$function'];
const aiSummaryError = (code, message) => Object.assign(new Error(message), { code });
exports.aiSummaryError = aiSummaryError;
const sanitizeFilter = (filter) => {
    if (!filter || typeof filter !== 'object')
        return {};
    const json = JSON.stringify(filter);
    for (const op of exports.FORBIDDEN_FILTER_OPERATORS) {
        if (json.includes(op)) {
            throw (0, exports.aiSummaryError)(400, `AI summary filter cannot contain ${op}`);
        }
    }
    return filter;
};
exports.sanitizeFilter = sanitizeFilter;
// The lookback window for one source. Built fresh on every call: transformFilterForQuery
// (api/modules/database.ts) rewrites the never-stored `createdAt` to `_id` by MUTATING the filter
// it is handed, so a shared clause object would be corrupted by the first source that used it.
const buildAISummaryLookbackClause = (lookbackMS, mapEntry) => {
    if (!lookbackMS)
        return {};
    const since = Date.now() - lookbackMS;
    // startTimeInMS holds epoch milliseconds, so this has to be a plain number — and must stay one
    // through the webapp transport, which JSON-serialises the clause and revives ISO date strings
    // as Dates. Comparing a Date against a number matched nothing at all.
    if (mapEntry.lookbackIsNumeric)
        return { [mapEntry.sortField]: { $gte: since } };
    // Sources whose sortField is only set by whatever stamped it. An inbound Twilio SMS is written
    // with a raw insert that bypasses the routed-create initializer, so it has no `timestamp` at
    // all and `{timestamp:{$gte:D}}` silently dropped the patient's own message. Event time is
    // still preferred where it exists — a scheduled send is created days before it goes out, so
    // windowing on creation time alone would place it wrongly.
    if (mapEntry.lookbackIncludesUnstampedRecords) {
        return {
            $or: [
                { [mapEntry.sortField]: { $gte: new Date(since) } },
                { [mapEntry.sortField]: { $exists: false }, createdAt: { $gte: new Date(since) } },
            ],
        };
    }
    return { [mapEntry.sortField]: { $gte: new Date(since) } };
};
exports.buildAISummaryLookbackClause = buildAISummaryLookbackClause;
// Drafts and future-dated scheduled sends are not conversation: nobody has said them yet. The old
// `{enduserId}` chats clause excluded them as a side effect (a staff draft carries no enduserId);
// scoping by room does not, so they are excluded explicitly rather than being allowed to steer an
// AI Decision branch or land in a generated note. Shape copied from the enduser-session guard in
// api/modules/database.ts, which strips exactly these for patients.
const buildAISummaryUnsentClause = () => ({
    $and: [
        { isDraft: { $ne: true } },
        { $or: [{ sendAt: { $in: [null, ''] } }, { sendAt: { $exists: false } }, { sendAt: { $lte: new Date() } }] },
    ],
});
exports.buildAISummaryUnsentClause = buildAISummaryUnsentClause;
// Build the mongo filter + effective limit for a single data source. Shared by both loaders so
// the lookback / enduserMatch / sanitized-filter / default-limit logic stays identical.
// `ids` is returned rather than folded into mdbFilter: _id needs ObjectId conversion on the DB
// side, and the readMany endpoint takes `ids` natively, so each transport applies it.
const buildAISummarySourceFilter = ({ ds, enduserId, mapEntry, roomIds }) => {
    var _a;
    var _b, _c;
    const userFilter = (0, exports.sanitizeFilter)(ds.filter);
    const lookbackClause = (0, exports.buildAISummaryLookbackClause)(ds.lookbackMS, mapEntry);
    const enduserMatch = (mapEntry.enduserScoped === false
        ? {}
        // A patient with no rooms must load NOTHING. `{roomId:{$in:[]}}` says exactly that; omitting
        // the clause would hand the prompt the newest chats in the whole organization.
        : mapEntry.roomScoped ? { roomId: { $in: roomIds !== null && roomIds !== void 0 ? roomIds : [] } }
            : mapEntry.enduserMatchClause ? mapEntry.enduserMatchClause(enduserId) : { enduserId });
    const unsentClause = mapEntry.excludeUnsentRecords ? (0, exports.buildAISummaryUnsentClause)() : {};
    const mdbFilter = { $and: [userFilter, lookbackClause, enduserMatch, (_b = mapEntry.baseFilter) !== null && _b !== void 0 ? _b : {}, unsentClause] };
    const effectiveLimit = (_c = ds.limit) !== null && _c !== void 0 ? _c : constants_1.DEFAULT_AI_SUMMARY_DATA_SOURCE_LIMIT;
    return { mdbFilter, effectiveLimit, ids: ((_a = ds.ids) === null || _a === void 0 ? void 0 : _a.length) ? ds.ids : undefined };
};
exports.buildAISummarySourceFilter = buildAISummarySourceFilter;
// Normalise whatever shape a transport's chat_rooms fetcher returned into room ids + members.
// The two shapes differ: DB.chat_rooms.findPage yields `_id` as an ObjectId, while
// session.api.chat_rooms.getSome yields a string `id`. chats.roomId is a STRING
// (mongoIdStringValidator), so every id must be stringified or the `$in` matches nothing.
const normalizeAISummaryChatRooms = (rooms) => {
    var _a, _b;
    var _c;
    const roomIds = [];
    const enduserIdsByRoomId = {};
    for (const room of (Array.isArray(rooms) ? rooms : [])) {
        const id = (_c = room === null || room === void 0 ? void 0 : room.id) !== null && _c !== void 0 ? _c : (_b = (_a = room === null || room === void 0 ? void 0 : room._id) === null || _a === void 0 ? void 0 : _a.toString) === null || _b === void 0 ? void 0 : _b.call(_a);
        if (!id)
            continue;
        roomIds.push(id);
        enduserIdsByRoomId[id] = Array.isArray(room === null || room === void 0 ? void 0 : room.enduserIds) ? room.enduserIds : [];
    }
    return { roomIds, enduserIdsByRoomId };
};
exports.normalizeAISummaryChatRooms = normalizeAISummaryChatRooms;
// "Two days ago" is unanswerable without knowing what today is, and every record timestamp below
// is rendered in one zone, so both facts are stated once at the top of the context. Emitted
// unconditionally — even when no source produced a line — so the model never has to guess either.
const aiSummaryCurrentDateBlock = (timezone, now = new Date()) => (`Current date and time: ${(0, exports.fmt)(now, timezone)} (${(0, exports.aiSummaryTimezoneLabel)(timezone)}). `
    + `All timestamps in this context are in this timezone.`);
exports.aiSummaryCurrentDateBlock = aiSummaryCurrentDateBlock;
// Join the current-date header + profile block + per-source blocks, estimate tokens, and enforce
// the input budget.
const assembleAISummaryContext = ({ profileBlock, sources, timezone, now }) => {
    const blocks = sources
        .filter(s => s.formattedLines.length > 0)
        .map(s => `## ${s.heading}\n${s.formattedLines.join('\n')}`);
    const contextText = [(0, exports.aiSummaryCurrentDateBlock)(timezone, now), profileBlock, ...blocks].filter(Boolean).join('\n\n');
    const estimatedTokens = Math.ceil(contextText.length / 4);
    if (estimatedTokens > constants_1.MAX_AI_SUMMARY_INPUT_TOKENS) {
        throw (0, exports.aiSummaryError)(413, 'AI summary input exceeds token budget — reduce limits, shorten lookback, or remove data sources.');
    }
    return { contextText, estimatedTokens, profileBlock, sources };
};
exports.assembleAISummaryContext = assembleAISummaryContext;
// Transport-agnostic loader. Callers inject loadProfile/loadRecords backed by the SDK (webapp) or
// the DB (api). Per-source failures degrade to an empty section so one broken collection doesn't
// sink the whole summary; filter-sanitization (400) and the token-budget (413) errors still throw.
const loadAISummaryContext = async ({ enduserId, configuration, loadProfile, loadRecords, loadChatRooms, includeProfile = true, timezone, }) => {
    var _a;
    const dataSources = (_a = configuration.dataSources) !== null && _a !== void 0 ? _a : [];
    // some formatters (message templates) need the patient to resolve merge fields, so load the
    // enduser for those even when the profile block itself is excluded from the context
    const needsEnduserForFormat = dataSources.some(ds => { var _a; return (_a = exports.DATA_SOURCE_MAP[ds.type]) === null || _a === void 0 ? void 0 : _a.formatNeedsEnduser; });
    const enduser = (includeProfile || needsEnduserForFormat) ? await loadProfile(enduserId) : null;
    const profileBlock = (includeProfile && enduser) ? (0, exports.enduserProfileToText)(enduser) : '';
    // Resolved once up front: every roomScoped source needs both the ids (to filter on) and each
    // room's members (to label a message's sender). A failure here degrades to "no rooms", matching
    // the per-source try/catch below — so a broken lookup empties the chats section rather than
    // widening the query.
    let chatRooms = { roomIds: [], enduserIdsByRoomId: {} };
    if (loadChatRooms && dataSources.some(ds => { var _a; return (_a = exports.DATA_SOURCE_MAP[ds.type]) === null || _a === void 0 ? void 0 : _a.roomScoped; })) {
        try {
            chatRooms = (0, exports.normalizeAISummaryChatRooms)(await loadChatRooms(enduserId));
        }
        catch (err) {
            console.error('Failed to load chat rooms for AI summary', err);
        }
    }
    // Everything that is the same for every source. `lookbackMS` is added per source below.
    const sharedFormatContext = { enduserIdsByRoomId: chatRooms.enduserIdsByRoomId, timezone };
    const sections = await Promise.all(dataSources.map(async (ds) => {
        var _a, _b;
        var _c, _d, _e, _f;
        const m = exports.DATA_SOURCE_MAP[ds.type];
        if (!m)
            return null;
        const { mdbFilter, effectiveLimit, ids } = (0, exports.buildAISummarySourceFilter)({ ds, enduserId, mapEntry: m, roomIds: chatRooms.roomIds });
        // Two sources of the same type may be configured with different windows, so the lookback is
        // per source and the context has to be built here rather than once for the whole request.
        const formatContext = { ...sharedFormatContext, lookbackMS: ds.lookbackMS };
        const base = {
            type: ds.type,
            label: (_c = exports.DATA_SOURCE_LABELS[ds.type]) !== null && _c !== void 0 ? _c : ds.type,
            heading: ds.label || ds.type,
            lookbackMS: ds.lookbackMS,
            limit: effectiveLimit,
        };
        // Reference collections are selected exclusively by ids — an empty selection means "load
        // nothing", never "no id restriction" (which would pull the newest org-wide records into the prompt)
        if (m.enduserScoped === false && !ids)
            return { ...base, records: [], formattedLines: [], skipped: [] };
        try {
            const records = await loadRecords({ type: ds.type, collection: m.collection, mdbFilter, limit: effectiveLimit, sortField: m.sortField, ids });
            const list = Array.isArray(records) ? records : [];
            const formattedLines = [];
            const skipped = [];
            for (const record of list) {
                const line = m.format(record, enduser, formatContext);
                if (line)
                    formattedLines.push(line);
                else
                    skipped.push({
                        id: (_e = (_d = record === null || record === void 0 ? void 0 : record.id) !== null && _d !== void 0 ? _d : (_b = (_a = record === null || record === void 0 ? void 0 : record._id) === null || _a === void 0 ? void 0 : _a.toString) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _e !== void 0 ? _e : '',
                        title: record === null || record === void 0 ? void 0 : record.title,
                        reason: (_f = m.emptyFormatReason) !== null && _f !== void 0 ? _f : 'no-readable-text',
                    });
            }
            return { ...base, records: list, formattedLines, skipped };
        }
        catch (err) {
            console.error(`Failed to load ${ds.type} for AI summary`, err);
            return { ...base, records: [], formattedLines: [], skipped: [] };
        }
    }));
    const sources = sections.filter((s) => s !== null);
    return (0, exports.assembleAISummaryContext)({ profileBlock, sources, timezone });
};
exports.loadAISummaryContext = loadAISummaryContext;
//# sourceMappingURL=ai_summary.js.map