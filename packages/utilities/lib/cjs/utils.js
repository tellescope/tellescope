"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculate_days_between_dates = exports.parse_date_string = exports.yyyy_mm_dd_padded = exports.mm_dd_yyyy = exports.yyyy_mm_dd_numeric = exports.yyyy_mm_dd = exports.formatted_date_hh_mm = exports.get_add_to_gcal_link = exports.formatted_date = exports.get_time_values = exports.MONTHS = exports.MONTHS_FULL = exports.sorted_records = exports.wait = exports.findFirstUnansweredField = exports.throwFunction = exports.ensure_https_url = exports.is_https_embed_url = exports.HTTPS_EMBED_URL_PATTERN = exports.to_absolute_url = exports.build_portal_link_string = exports.build_content_link_string = exports.build_shared_file_link_string = exports.build_file_link_string = exports.build_form_group_link_string = exports.build_form_link_string = exports.build_link_string = exports.getTemplatedData = exports.parse_link_template = exports.map_object = exports.format_stripe_subscription_interval = exports.truncate_string = exports.defined_fields = exports.user_is_active = exports.user_display_name = exports.objects_equivalent = exports.to_object_id = exports.url_safe_path = exports.is_whitespace = exports.matching_fields = exports.is_object = exports.filter_object = exports.is_defined = exports.is_truthy = exports.object_is_empty = exports.first_letter_lowercase = exports.first_letter_capitalized = exports.user_is_locked_out = exports.user_is_admin = exports.ObjectId = void 0;
exports.replace_keys_and_values_in_object = exports.get_conditional_logic_values = exports.evaluate_conditional_logic_for_medication_title = exports.title_matches_partials = exports.evaluate_string_field_comparison = exports.evaluate_conditional_logic = exports.shuffle_array_in_place = exports.plaintext_for_managed_content_record = exports.sanitize_html = exports.timezone_for_enduser = exports.safeJSONParseTemplate = exports.safeJSONParse = exports.payment_cost_to_string = exports.read_local_storage = exports.update_local_storage = exports.is_organization_owner = exports.form_response_value_to_string = exports.signature_audit_for_answer = exports.signature_audit_line = exports.is_table_input_response = exports.user_has_record_access = exports.is_suborganization = exports.matches_organization = exports.getDefaultPortalURL = exports.getPublicFileURL = exports.getOrgnizationFaviconURL = exports.getOrgnizationLogoURL = exports.getBuiltInPublicFileName = exports.getApiURL = exports.getEnvironment = exports.setLocalPortalURL = exports.setLocalApiURL = exports.isLocalDevOrigin = exports.TEST_API_URL = exports.STAGING_API_URL = exports.PROD_API_URL = exports.query_string_for_object = exports.sanitize_user_html_with_iframes = exports.DEFAULT_IFRAME_SANDBOX = exports.sanitize_user_html = exports.sanitize_html_for_cms = exports.sanitize_html_with_links = exports.remove_image_tags = exports.remove_style_tags = exports.remove_script_tags = exports.time_for_calendar_event = exports.fullMonth_day_year = exports.calculate_date_difference_for_set_fields = exports.calculate_days_between_dates_from_enduser = exports.resolve_date_value = void 0;
exports.chargebee_answer_is_confirmed = exports.field_can_autosubmit = exports.field_can_autoadvance = exports.decodeJWT = exports.validate_organization_for_develop_health = exports.validate_user_for_develop_health = exports.validate_enduser_for_develop_health = exports.vitl_gender = exports.vitl_date_of_birth = exports.vitl_zipcode = exports.five_digit_zipcode = exports.validate_enduser_for_vitl = exports.validate_enduser_for_script_sure = exports.validate_enduser_for_dose_spot = exports.validate_enduser_for_smart_meter = exports.json_error_string = exports.validate_enduser_for_candid = exports.validate_provider_for_candid = exports.validate_organization_for_candid = exports.validate_insurance_for_eligibility = exports.insurance_relationships_for_field = exports.weighted_round_robin = exports.responses_satisfy_conditions = exports.calculate_bmi_from_responses = exports.calculate_bmi = exports.FORM_LOGIC_URL_PARAMETER = exports.FORM_LOGIC_CALCULATED_FIELDS = exports.calculate_form_scoring = exports.batch_array = exports.capture_is_supported = exports.get_next_reminder_timestamp = exports.mfa_is_enabled = exports.decode_email_for_display = exports.URIDecodeEmail = exports.get_recent_outbound_communication_date = exports.get_recent_engagement_date = exports.MM_DD_YYYY_to_YYYY_MM_DD = exports.YYYY_MM_DD_to_MM_DD_YYYY = exports.getLocalTimezone = exports.string_matches_key_or_value = exports.resolve_from_phone_rule = exports.is_well_formed_compound_filter = exports.COMPOUND_FILTER_MAX_DEPTH = exports.from_phone_rule_user_condition_matches = exports.organization_shared_phone_numbers = exports.evaluate_conditional_logic_for_enduser_fields = exports.ENDUSER_FIELDS_HIDDEN_FROM_CONDITIONS = exports.UPCOMING_EVENT_COUNT_KEY = exports.get_enduser_field_value_for_key = exports.age_for_dob_mmddyyyy = void 0;
exports.get_canvas_id = exports.should_show_unsubmitted_form_response_for_interval = exports.enduser_insurance_string = exports.enduser_address_string = exports.is_timezone = exports.downloadFile = exports.get_prepopulated_responses = exports.INVALID_PREPOPULATION_TYPES = exports.add_value_for_dotted_key = exports.value_for_dotted_key = exports.get_flattened_fields = exports.skip_due_date_as_needed = exports.is_full_iso_string_heuristic = exports.display_time_for_seconds = exports.replace_enduser_template_values = exports.replace_secret_values = exports.get_secret_names = exports.replace_sms_template_values = exports.replace_form_field_template_values = exports.form_response_score_template = exports.CURRENT_DATE_TEMPLATE = exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX = exports.replace_order_template_values = exports.replace_medication_template_values = exports.replace_calendar_event_template_values = exports.field_value_sentinels = exports.replace_purchase_template_values = exports.replace_tag_template_values_for_enduser = exports.read_public_form_restart_url = exports.save_public_form_restart_url = exports.remove_legacy_public_form_restart_url = exports.public_form_restart_url = exports.PUBLIC_FORM_INTAKE_URL_PARAMS = exports.LEGACY_PUBLIC_FORM_RESTART_URL_KEY = exports.PUBLIC_FORM_RESTART_URL_KEY = exports.sanitized_page_location = exports.reset_captured_url_credentials = exports.get_captured_url_param = exports.scrub_url_credentials = exports.remove_query_params = exports.WEBAPP_URL_CREDENTIAL_RULES = exports.PORTAL_URL_CREDENTIAL_RULES = exports.append_current_utm_params = exports.get_utm_params = exports.TRACKED_URL_PARAMS = exports.is_out_of_office = exports.color_for_classification = exports.classification_for_vital = exports.SMS_UNSUBSCRIBE_KEYWORDS = exports.satisfies_vital_comparison = void 0;
exports.validate_custom_field_references = exports.slot_violates_calendar_event_limits = exports.find_conflicting_upcoming_event = exports.BOOKING_RESOLVED_ATTENDEE_STATUSES = exports.replace_form_response_template_values = exports.resolve_integration_id = exports.replace_snippet_template_values = exports.get_snippet_keys = exports.emit_gtm_event = exports.get_care_team_primary = exports.is_checkbox_custom_field_value = exports.enrich_doxy_url = exports.to_human_readable_phone_number = void 0;
exports.calculateTimeTrackDuration = calculateTimeTrackDuration;
exports.formatDuration = formatDuration;
exports.constructT2BaseURL = constructT2BaseURL;
const types_models_1 = require("@tellescope/types-models");
const constants_1 = require("@tellescope/constants");
const sanitize_html_1 = __importDefault(require("sanitize-html"));
const luxon_1 = require("luxon");
const objectid_1 = require("./ObjectId/objectid");
Object.defineProperty(exports, "ObjectId", { enumerable: true, get: function () { return objectid_1.ObjectId; } });
__exportStar(require("./ai_credits"), exports);
__exportStar(require("./ai_summary"), exports);
__exportStar(require("./translation"), exports);
const user_is_admin = (u) => { var _a; return u.type === 'enduser' ? false : !!((_a = u === null || u === void 0 ? void 0 : u.roles) === null || _a === void 0 ? void 0 : _a.includes(constants_1.ADMIN_ROLE)); 
    // lockedOutUntil: -1 => not locked, 0 => locked indefinitely, > 0 => locked until unix time in MS
    // by default only explicit locks count, mirroring billable-user logic in the /usage endpoint
    // pass includeFailedLoginAttempts to also count automatic lockout (10+ failed logins), mirroring isAccountAccessible in the API
};
exports.user_is_admin = user_is_admin;
// lockedOutUntil: -1 => not locked, 0 => locked indefinitely, > 0 => locked until unix time in MS
// by default only explicit locks count, mirroring billable-user logic in the /usage endpoint
// pass includeFailedLoginAttempts to also count automatic lockout (10+ failed logins), mirroring isAccountAccessible in the API
const user_is_locked_out = (u, options) => ((typeof u.lockedOutUntil === 'number' && (u.lockedOutUntil === 0 || u.lockedOutUntil > Date.now()))
    || (!!(options === null || options === void 0 ? void 0 : options.includeFailedLoginAttempts) && typeof u.failedLoginAttempts === 'number' && u.failedLoginAttempts >= 10));
exports.user_is_locked_out = user_is_locked_out;
const first_letter_capitalized = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);
exports.first_letter_capitalized = first_letter_capitalized;
const first_letter_lowercase = (s = '') => s.charAt(0).toLowerCase() + s.slice(1);
exports.first_letter_lowercase = first_letter_lowercase;
const object_is_empty = (o) => Object.keys(o).length === 0 && o.constructor === Object;
exports.object_is_empty = object_is_empty;
const is_truthy = (f) => !!f;
exports.is_truthy = is_truthy;
const is_defined = (f) => f !== undefined;
exports.is_defined = is_defined;
const filter_object = (o = {}, validator = exports.is_defined) => {
    const newObject = {};
    for (const f in o) {
        const value = o[f];
        if (validator(value))
            newObject[f] = value;
    }
    return newObject;
};
exports.filter_object = filter_object;
const is_object = (obj) => typeof obj === "object" && obj !== null;
exports.is_object = is_object;
// fields that are defined and match by equality
const matching_fields = (fields, o1, o2) => {
    const matches = {};
    for (const k of fields) {
        if (o1[k] && o1[k] === o2[k]) { // may need deeper equality check for objects
            matches[k] = o1[k];
        }
    }
    return matches;
};
exports.matching_fields = matching_fields;
const WHITE_SPACE_EXP = /^\s*$/;
const is_whitespace = (s = '') => WHITE_SPACE_EXP.test(s);
exports.is_whitespace = is_whitespace;
const url_safe_path = (p = '') => p.replace(/_/g, '-');
exports.url_safe_path = url_safe_path;
const to_object_id = (s = '') => new objectid_1.ObjectId(s);
exports.to_object_id = to_object_id;
const objects_equivalent = (o1, o2) => {
    if (o1 === null || o2 === null)
        return o1 === o2; // null is base case for typeof === object
    // date case
    if (o1 instanceof Date && typeof o2 === 'string') {
        return o1.getTime() === new Date(o2).getTime();
    }
    if (o2 instanceof Date && typeof o1 === 'string') {
        return o2.getTime() === new Date(o1).getTime();
    }
    if (typeof o1 !== "object" || typeof o2 !== 'object')
        return o1 === o2; // base case  
    const k1 = Object.keys(o1), k2 = Object.keys(o2);
    for (const k of k1) { // keys must be equal sets
        if (!k2.includes(k))
            return false;
    }
    for (const k of k2) { // keys must be equal sets
        if (!k1.includes(k))
            return false;
    }
    for (const k of k1) { // recurse in case 
        if (!(0, exports.objects_equivalent)(o1[k], o2[k])) {
            return false;
        }
    }
    return true;
};
exports.objects_equivalent = objects_equivalent;
const user_display_name = (user) => {
    if (!user)
        return '';
    const { fname, lname, email, phone, id, displayName, internalDisplayName } = user;
    if (internalDisplayName)
        return internalDisplayName;
    if (fname && lname)
        return `${fname} ${lname}`;
    if (fname)
        return fname;
    if (displayName)
        return displayName;
    if (email)
        return email;
    if (phone)
        return phone;
    if (id)
        return `User ${id}`;
    return '';
};
exports.user_display_name = user_display_name;
const user_is_active = (user, options) => {
    if (!user)
        return null;
    const activeThresholdMS = (options === null || options === void 0 ? void 0 : options.activeThresholdMS) || 300000; // 5 minutes
    const inactiveThresholdMS = (options === null || options === void 0 ? void 0 : options.inactiveThresholdMS) || 1500000; // 15 minutes
    if (activeThresholdMS < 0)
        throw new Error('activeThresholdMS must be positive');
    if (inactiveThresholdMS < 0)
        throw new Error('inactiveThresholdMS must be positive');
    const lastLogout = new Date(user.lastLogout).getTime();
    const lastActive = new Date(user.lastActive).getTime();
    if (lastLogout > lastActive)
        return 'Unavailable';
    if (Date.now() - lastActive < activeThresholdMS)
        return 'Active';
    if (Date.now() - lastActive < inactiveThresholdMS)
        return 'Away';
    return 'Unavailable';
};
exports.user_is_active = user_is_active;
const defined_fields = (o) => {
    const filtered = {};
    for (const field in o) {
        if (o[field] !== undefined)
            filtered[field] = o[field];
    }
    return filtered;
};
exports.defined_fields = defined_fields;
const truncate_string = (s = '', options = {}) => {
    var _a, _b;
    if (typeof s !== 'string')
        return ''; // safeguard
    if (typeof options.length === 'number' && options.length < 0)
        throw new Error("Length must be positive");
    const showEllipsis = (_a = options.showEllipsis) !== null && _a !== void 0 ? _a : true;
    const length = (_b = options.length) !== null && _b !== void 0 ? _b : 25;
    return (s.substring(0, length) +
        (showEllipsis && s.length > length ? '...' : ''));
};
exports.truncate_string = truncate_string;
// Helper function to format Stripe subscription interval display
const format_stripe_subscription_interval = (interval, intervalCount) => {
    if (!interval || !intervalCount)
        return '/month'; // default fallback
    if (intervalCount === 1) {
        return `/${interval}`; // "/month", "/week", "/year", "/day"
    }
    // Pluralize the interval
    const pluralInterval = interval === 'day' ? 'days'
        : interval === 'week' ? 'weeks'
            : interval === 'month' ? 'months'
                : interval === 'year' ? 'years'
                    : interval;
    return `/${intervalCount} ${pluralInterval}`; // "/12 weeks", "/3 months", etc.
};
exports.format_stripe_subscription_interval = format_stripe_subscription_interval;
const map_object = (object, handler) => (Object.keys(object).map((key) => handler(key, object[key])));
exports.map_object = map_object;
const [LINK_START, LINK_END, TEXT_START, TEXT_END] = [0, 1, 2, 3];
const parse_link_template = (text, startFrom) => {
    let start = 0;
    let state = LINK_START;
    let linkChars = [];
    const linkTextChars = [];
    let additionalOpenBraceCount = 0;
    for (let i = startFrom || 0; i < text.length; i++) {
        const char = text[i];
        if (state === LINK_START) {
            if (char === '{') {
                start = i;
                state = LINK_END;
            }
        }
        else if (state === LINK_END) {
            if (char === '{') {
                additionalOpenBraceCount++;
                linkChars.push(char);
            }
            else if (char === '}') {
                if (additionalOpenBraceCount) {
                    additionalOpenBraceCount--;
                    linkChars.push(char);
                }
                else {
                    state = TEXT_START;
                }
            }
            else {
                linkChars.push(char);
            }
        }
        else if (state === TEXT_START) {
            if (char === '[') {
                state = TEXT_END;
            }
            else if (!(0, exports.is_whitespace)(char)) { // only allow whitespace between {link} and [linkText]
                start = 0;
                linkChars = [];
                state = LINK_START; // start seeking new link
            }
        }
        else {
            if (char === ']') {
                return {
                    url: linkChars.join(''),
                    displayName: linkTextChars.join('')
                };
            }
            else {
                linkTextChars.push(char);
            }
        }
    }
    return null;
};
exports.parse_link_template = parse_link_template;
const findTemplateElement = (text) => {
    const startIndex = text.indexOf('{{');
    if (startIndex === -1)
        return undefined;
    const endIndex = text.indexOf('}}');
    if (endIndex === -1)
        return undefined;
    // omits start '{{' with +2, endIndex is not inclusive, so it omits last '}}' 
    return text.substring(startIndex + 2, endIndex);
};
const getTemplatedData = (text) => {
    const value = findTemplateElement(text);
    const badValue = (reason = '') => { throw Error(`Unrecognized template field: ${value}${reason && ` (${reason})`}`); };
    if (value === undefined)
        return badValue();
    if (value.startsWith('forms') || value.startsWith('form_groups')) {
        const [_, formId, _field, ...rest] = value.split('.');
        const field = _field + (rest.length
            ? ('.' + rest.join('.'))
            : '');
        if (field.startsWith('link')) {
            return { id: formId, displayName: field.substring(5) };
        }
        return badValue();
    }
    if (value.startsWith('files')) {
        const [_, fileId, field] = value.split('.');
        // 'shared-link' is the same link for a recipient who is not the patient; it differs only in how
        // the server treats the patient's MFA and OTP recovery, so it renders identically here
        if (field.startsWith('shared-link')) {
            return { id: fileId, displayName: field.substring(12) };
        }
        if (field.startsWith('link')) {
            return { id: fileId, displayName: field.substring(5) };
        }
        throw Error(`Unrecognized template field: ${value}`);
    }
    if (value.startsWith('content')) {
        const [_, fileId, field] = value.split('.');
        if (field.startsWith('link')) {
            return { id: fileId, displayName: field.substring(5) };
        }
        throw Error(`Unrecognized template field: ${value}`);
    }
    if (value.startsWith('portal.')) {
        const [_, action, pageWithText] = value.split('.');
        if (action.startsWith('link') && pageWithText) {
            const [page, displayName] = pageWithText.split(':').map(s => s.trim());
            if (page && displayName) {
                return { page, displayName };
            }
        }
        throw Error(`Unrecognized template field: ${value}`);
    }
    return badValue();
};
exports.getTemplatedData = getTemplatedData;
const build_link_string = d => `{${d.url}}[${d.displayName}]`;
exports.build_link_string = build_link_string;
const build_form_link_string = d => `{{forms.${d.id}.link:${d.displayName}}}`;
exports.build_form_link_string = build_form_link_string;
const build_form_group_link_string = d => `{{form_groups.${d.id}.link:${d.displayName}}}`;
exports.build_form_group_link_string = build_form_group_link_string;
const build_file_link_string = d => `{{files.${d.id}.link:${d.displayName}}}`;
exports.build_file_link_string = build_file_link_string;
// For sharing a document with someone who is NOT the patient. The session it mints is confined to
// this one file, skips the organization's MFA requirement (the recipient cannot answer a challenge
// sent to the patient), and is refused OTP recovery for the same reason.
const build_shared_file_link_string = d => `{{files.${d.id}.shared-link:${d.displayName}}}`;
exports.build_shared_file_link_string = build_shared_file_link_string;
const build_content_link_string = d => `{{content.${d.id}.link:${d.displayName}}}`;
exports.build_content_link_string = build_content_link_string;
const build_portal_link_string = d => `{{portal.link.${d.page}:${d.displayName}}}`;
exports.build_portal_link_string = build_portal_link_string;
const to_absolute_url = (link) => link.startsWith('http') ? link : '//' + link; // ensure absolute url
exports.to_absolute_url = to_absolute_url;
/**
 * An absolute `https://` URL with a non-empty host. Shared by {@link is_https_embed_url} and the
 * iframe `src` check in {@link sanitize_user_html_with_iframes}.
 */
exports.HTTPS_EMBED_URL_PATTERN = /^https:\/\/[^\s/?#\\]+/i;
/**
 * Whether `url` may be used as the address of an embedded frame or document link: an absolute
 * `https://` URL with a non-empty host. Tests the exact string — nothing is trimmed or stripped —
 * so a caller must render the same string it tested.
 */
const is_https_embed_url = (url) => (typeof url === 'string' && exports.HTTPS_EMBED_URL_PATTERN.test(url));
exports.is_https_embed_url = is_https_embed_url;
const ensure_https_url = (url) => {
    if (!url)
        return url;
    if (url.startsWith('http://') || url.startsWith('https://'))
        return url;
    return `https://${url}`;
};
exports.ensure_https_url = ensure_https_url;
const throwFunction = (s) => { throw s; };
exports.throwFunction = throwFunction;
const findFirstUnansweredField = (fields, existingResponses) => {
    var _a;
    if (!existingResponses || existingResponses.length === 0) {
        return undefined;
    }
    // Create a simple map of field responses for quick lookup
    const responseMap = new Map(existingResponses.map(r => [r.fieldId, r]));
    // Find root field
    const rootField = fields.find(f => f.previousFields.find((p) => p.type === 'root'));
    if (!rootField)
        return undefined;
    // Traverse fields in order to find first unanswered
    const visited = new Set();
    const toProcess = [rootField];
    while (toProcess.length > 0) {
        const currentField = toProcess.shift();
        if (visited.has(currentField.id))
            continue;
        visited.add(currentField.id);
        // Check if this field has a response
        const response = responseMap.get(currentField.id);
        if (!response || !((_a = response.answer) === null || _a === void 0 ? void 0 : _a.value)) {
            return currentField.id;
        }
        // Add next fields to process
        const nextFields = fields.filter(f => f.previousFields.some((p) => { var _a; return p.type !== 'root' && ((_a = p.info) === null || _a === void 0 ? void 0 : _a.fieldId) === currentField.id; }));
        toProcess.push(...nextFields);
    }
    return undefined; // All questions are answered
};
exports.findFirstUnansweredField = findFirstUnansweredField;
const wait = (f, ms = 1000) => new Promise((resolve, reject) => {
    setTimeout(() => f ? f.then(resolve).catch(reject) : resolve(), ms);
});
exports.wait = wait;
const sorted_records = (records, options) => {
    return [...records].sort((_r1, _r2) => {
        var _a, _b;
        const r1 = (options === null || options === void 0 ? void 0 : options.direction) === 'oldFirst' ? _r2 : _r1;
        const r2 = (options === null || options === void 0 ? void 0 : options.direction) === 'oldFirst' ? _r1 : _r2;
        const result = (new Date(r1[(_a = options === null || options === void 0 ? void 0 : options.key) !== null && _a !== void 0 ? _a : 'createdAt']).getTime()
            - new Date(r2[(_b = options === null || options === void 0 ? void 0 : options.key) !== null && _b !== void 0 ? _b : 'createdAt']).getTime());
        if ((options === null || options === void 0 ? void 0 : options.reverseIfEqual) && result === 0)
            return -1;
        return result;
    });
};
exports.sorted_records = sorted_records;
exports.MONTHS_FULL = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
];
exports.MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
];
const get_time_values = (date, options) => {
    const dayOfMonth = date.getDate();
    const monthNumber = date.getMonth() + 1;
    const month = ((options === null || options === void 0 ? void 0 : options.fullMonth) ? exports.MONTHS_FULL : exports.MONTHS)[monthNumber - 1];
    const hours = date.getHours();
    const minutesRaw = date.getMinutes();
    const secondsRaw = date.getSeconds();
    const seconds = secondsRaw >= 10 ? secondsRaw : `0${secondsRaw}`;
    const minutes = minutesRaw >= 10 ? minutesRaw : `0${minutesRaw}`;
    const year = date.getFullYear();
    const amPm = hours < 12 ? 'am' : 'pm';
    const hoursAmPm = (hours === 0
        ? 12
        : hours <= 12 ? hours : hours - 12);
    return { dayOfMonth, monthNumber, month, hours, hoursAmPm, amPm, minutes, year, seconds };
};
exports.get_time_values = get_time_values;
const formatted_date = (date) => {
    const { dayOfMonth, month, year, hoursAmPm, amPm, minutes } = (0, exports.get_time_values)(date);
    if (isNaN(dayOfMonth)
        || !month
        || isNaN(year)
        || isNaN(hoursAmPm)
        || !amPm
        || (typeof minutes === 'number' && isNaN(minutes))) {
        return '';
    }
    return `${month} ${dayOfMonth} ${year}, ${hoursAmPm}:${minutes}${amPm}`;
};
exports.formatted_date = formatted_date;
const get_add_to_gcal_link = (event) => {
    const start = luxon_1.DateTime.fromMillis(event.startTimeInMS, { zone: 'UTC' });
    const end = luxon_1.DateTime.fromMillis(event.startTimeInMS + event.durationInMinutes * 60 * 1000, { zone: 'UTC' });
    const startString = `${start.toFormat('yyyyLLdd')}T${start.toFormat('HHmmss')}Z`;
    const endString = `${end.toFormat('yyyyLLdd')}T${end.toFormat('HHmmss')}Z`;
    const description = event.displayDescription || event.description || '';
    const videoURL = (event.videoURL || event.externalVideoURL || event.healthieZoomJoinURL);
    return (`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${(event.displayTitle || event.title).replaceAll(' ', '+')}&details=${videoURL || ''}${videoURL ? '<br/>' : ''}${description}&dates=${startString}/${endString}`);
};
exports.get_add_to_gcal_link = get_add_to_gcal_link;
const formatted_date_hh_mm = (date) => {
    const { minutes, hoursAmPm, amPm, } = (0, exports.get_time_values)(date);
    return `${hoursAmPm}:${minutes}${amPm}`;
};
exports.formatted_date_hh_mm = formatted_date_hh_mm;
/** @deprecated uses month name instead of number */
const yyyy_mm_dd = (date) => {
    const { dayOfMonth, month, year } = (0, exports.get_time_values)(date);
    return `${year}-${month}-${dayOfMonth}`;
};
exports.yyyy_mm_dd = yyyy_mm_dd;
const yyyy_mm_dd_numeric = (date) => {
    const { dayOfMonth, monthNumber, year } = (0, exports.get_time_values)(date);
    return `${year}-${monthNumber}-${dayOfMonth}`;
};
exports.yyyy_mm_dd_numeric = yyyy_mm_dd_numeric;
const mm_dd_yyyy = (date) => {
    const { dayOfMonth, monthNumber, year } = (0, exports.get_time_values)(date);
    return `${monthNumber < 10 ? '0' : ''}${monthNumber}-${dayOfMonth < 10 ? '0' : ''}${dayOfMonth}-${year}`;
};
exports.mm_dd_yyyy = mm_dd_yyyy;
/**
 * Strict FHIR / ISO-8601 `YYYY-MM-DD`, with the month and the day zero-padded to two digits.
 *
 * Use this, not `yyyy_mm_dd_numeric`, when a VALID Date is being formatted for an external system that
 * validates the format: `yyyy_mm_dd_numeric` emits `2026-11-3`, which FHIR's date regex rejects.
 * Like the other helpers here the date parts come from `get_time_values`, i.e. the caller's local day,
 * and — also like them — an invalid Date formats as `NaN-NaN-NaN` rather than being rejected, so parse
 * and check a stored date string (see `parse_date_string`) before handing it here.
 */
const yyyy_mm_dd_padded = (date) => {
    const { dayOfMonth, monthNumber, year } = (0, exports.get_time_values)(date);
    return `${year}-${monthNumber < 10 ? '0' : ''}${monthNumber}-${dayOfMonth < 10 ? '0' : ''}${dayOfMonth}`;
};
exports.yyyy_mm_dd_padded = yyyy_mm_dd_padded;
/**
 * Parses a date string that can be in ISO format, YYYY-MM-DD format, or MM-DD-YYYY format
 * Uses Luxon for consistent timezone handling - all dates are parsed as UTC to avoid timezone issues
 * @param dateString - Date string in various formats:
 *   - ISO with time: "2024-01-15T10:30:00Z" or "2024-01-15T10:30:00"
 *   - ISO date only: "2024-01-15"
 *   - MM-DD-YYYY: "01-15-2024"
 * @returns Luxon DateTime object or null if parsing fails
 */
const parse_date_string = (dateString) => {
    if (!dateString)
        return null;
    // Try ISO format first (with or without time)
    let parsed = luxon_1.DateTime.fromISO(dateString, { zone: 'utc' });
    if (parsed.isValid) {
        return parsed;
    }
    // Try MM-DD-YYYY format (common in US date entry)
    if (constants_1.MM_DD_YYYY_REGEX.test(dateString)) {
        const [month, day, year] = dateString.split('-').map(Number);
        parsed = luxon_1.DateTime.fromObject({ year, month, day }, { zone: 'utc' });
        if (parsed.isValid) {
            return parsed;
        }
    }
    return null;
};
exports.parse_date_string = parse_date_string;
/**
 * Calculates the number of days between two dates using Luxon for consistent timezone handling
 * All calculations are done in UTC to avoid timezone-related inconsistencies
 * @param date1 - First date (can be Date object, ISO string like "2024-01-15T10:30:00Z" or "2024-01-15", MM-DD-YYYY string like "01-15-2024", or "$now")
 * @param date2 - Second date (can be Date object, ISO string like "2024-01-15T10:30:00Z" or "2024-01-15", MM-DD-YYYY string like "01-15-2024", or "$now")
 * @returns Number of days between the two dates (absolute value, rounded down)
 * @throws Error if either date cannot be parsed
 */
const calculate_days_between_dates = (date1, date2) => {
    // Handle $now special case - use current UTC time
    const d1 = date1 === '$now'
        ? luxon_1.DateTime.utc()
        : (date1 instanceof Date ? luxon_1.DateTime.fromJSDate(date1, { zone: 'utc' }) : (0, exports.parse_date_string)(date1));
    const d2 = date2 === '$now'
        ? luxon_1.DateTime.utc()
        : (date2 instanceof Date ? luxon_1.DateTime.fromJSDate(date2, { zone: 'utc' }) : (0, exports.parse_date_string)(date2));
    if (!d1 || !d1.isValid) {
        throw new Error(`Invalid date1: ${date1}`);
    }
    if (!d2 || !d2.isValid) {
        throw new Error(`Invalid date2: ${date2}`);
    }
    // Use Luxon's diff method to get the difference in days
    // startOf('day') ensures we're comparing dates at midnight UTC, avoiding partial day issues
    const diff = d2.startOf('day').diff(d1.startOf('day'), 'days');
    return Math.floor(Math.abs(diff.days));
};
exports.calculate_days_between_dates = calculate_days_between_dates;
/**
 * Resolves a date value that could be a field reference, hardcoded date string, or "$now"
 * @param dateRef - Date reference which can be:
 *   - "$now" for current date
 *   - A field name to look up in enduserFields
 *   - A direct date string (ISO, YYYY-MM-DD, or MM-DD-YYYY format)
 * @param enduserFields - Object containing enduser custom fields
 * @returns Resolved date value as a string
 */
const resolve_date_value = (dateRef, enduserFields) => {
    // Handle $now special case
    if (dateRef === '$now') {
        return '$now';
    }
    // Try to resolve as a field reference first
    if (enduserFields === null || enduserFields === void 0 ? void 0 : enduserFields[dateRef]) {
        return enduserFields[dateRef].toString();
    }
    // Otherwise treat as a direct date string
    return dateRef;
};
exports.resolve_date_value = resolve_date_value;
/**
 * Calculates the number of days between two dates, resolving field references from enduser data
 * This is a convenience function that combines resolve_date_value and calculate_days_between_dates
 * @param date1Ref - First date reference (field name, "$now", or date string)
 * @param date2Ref - Second date reference (field name, "$now", or date string)
 * @param enduserFields - Object containing enduser custom fields for resolving field references
 * @returns Number of days between the two dates (absolute value, rounded down)
 * @throws Error if either date cannot be resolved or parsed
 */
const calculate_days_between_dates_from_enduser = (date1Ref, date2Ref, enduserFields) => {
    const date1Value = (0, exports.resolve_date_value)(date1Ref, enduserFields);
    const date2Value = (0, exports.resolve_date_value)(date2Ref, enduserFields);
    return (0, exports.calculate_days_between_dates)(date1Value, date2Value);
};
exports.calculate_days_between_dates_from_enduser = calculate_days_between_dates_from_enduser;
/**
 * Safely calculates date difference for use in Set Fields actions with validation and error handling
 * This function is designed for use in automation triggers and journey actions
 * @param dateDifferenceOptions - Configuration object with date1 and date2 references
 * @param enduserFields - Object containing enduser custom fields for resolving field references
 * @param fieldName - Name of the field being set (for error logging)
 * @param silent - If true, suppresses error console logs (useful for testing error cases)
 * @returns Number of days as a number, or empty string if calculation fails
 */
const calculate_date_difference_for_set_fields = (dateDifferenceOptions, enduserFields, fieldName, silent = false) => {
    try {
        if (!dateDifferenceOptions) {
            if (!silent) {
                console.error(`Date Difference field '${fieldName}' is missing dateDifferenceOptions`);
            }
            return '';
        }
        const daysDifference = (0, exports.calculate_days_between_dates_from_enduser)(dateDifferenceOptions.date1, dateDifferenceOptions.date2, enduserFields);
        return daysDifference;
    }
    catch (error) {
        if (!silent) {
            console.error(`Error calculating date difference for field '${fieldName}':`, error);
        }
        return '';
    }
};
exports.calculate_date_difference_for_set_fields = calculate_date_difference_for_set_fields;
const fullMonth_day_year = (date) => {
    const { dayOfMonth, month, year } = (0, exports.get_time_values)(date, { fullMonth: true });
    return `${month} ${dayOfMonth}, ${year}`;
};
exports.fullMonth_day_year = fullMonth_day_year;
const time_for_calendar_event = (event) => {
    const start = new Date(event.startTimeInMS);
    const end = new Date(event.startTimeInMS + event.durationInMinutes * 60 * 1000);
    const { hoursAmPm, minutes, amPm } = (0, exports.get_time_values)(start);
    const { hoursAmPm: hoursEnd, minutes: minutesEnd, amPm: amPmEnd } = (0, exports.get_time_values)(end);
    return `${hoursAmPm}:${minutes}${amPm === amPmEnd ? '' : amPm}-${hoursEnd}:${minutesEnd}${amPmEnd}`;
};
exports.time_for_calendar_event = time_for_calendar_event;
/**
 * @deprecated Use {@link sanitize_user_html} for any HTML that will be rendered (e.g. via
 * `dangerouslySetInnerHTML`). This helper is retained for the validation/escaping path, where it
 * operates on plain field values and is intentionally minimal so it does not alter their contents.
 */
const remove_script_tags = (s) => s.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '');
exports.remove_script_tags = remove_script_tags;
const remove_style_tags = (s) => s.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '');
exports.remove_style_tags = remove_style_tags;
const remove_image_tags = (s) => s.replace(/<img[\s\S]*?>/gi, '');
exports.remove_image_tags = remove_image_tags;
// Sanitizes HTML to allow safe hyperlinks and basic text formatting while removing potentially harmful tags
const sanitize_html_with_links = (html) => (0, sanitize_html_1.default)(html, {
    allowedTags: ['a', 'strong', 'b', 'em', 'i', 'u', 'br', 'p', 'img', 'div', 'span'],
    allowedAttributes: {
        'a': ['href', 'target', 'rel', 'style'],
        'img': ['src', 'alt', 'width', 'height', 'style'],
        'div': ['style'],
        'span': ['style'],
        'p': ['style'],
        'strong': ['style'],
        'b': ['style'],
        'em': ['style'],
        'i': ['style'],
        'u': ['style']
    },
    // Automatically add security attributes to external links
    transformTags: {
        'a': (tagName, attribs) => {
            const href = attribs.href || '';
            // Add target="_blank" and security attributes for external links
            if (href.startsWith('http://') || href.startsWith('https://')) {
                return {
                    tagName,
                    attribs: {
                        ...attribs,
                        target: '_blank',
                        rel: 'noopener noreferrer'
                    }
                };
            }
            return { tagName, attribs };
        }
    },
    // Allow only safe protocols for images
    allowedSchemesByTag: {
        img: ['http', 'https', 'data']
    }
});
exports.sanitize_html_with_links = sanitize_html_with_links;
// Sanitizes HTML for CMS content - allows rich formatting while blocking XSS attacks
// More permissive than sanitize_html_with_links to support headers, lists, tables, etc.
const sanitize_html_for_cms = (html) => (0, sanitize_html_1.default)(html, {
    allowedTags: [
        'a', 'strong', 'b', 'em', 'i', 'u', 'br', 'p', 'img', 'div', 'span',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'ul', 'ol', 'li',
        'table', 'thead', 'tbody', 'tr', 'td', 'th',
        'blockquote', 'code', 'pre',
        'hr',
    ],
    allowedAttributes: {
        'a': ['href', 'target', 'rel', 'style'],
        'img': ['src', 'alt', 'width', 'height', 'style'],
        'div': ['style', 'class'],
        'span': ['style', 'class'],
        'p': ['style', 'class'],
        'table': ['style', 'class'],
        'td': ['style', 'colspan', 'rowspan'],
        'th': ['style', 'colspan', 'rowspan'],
        'h1': ['style'], 'h2': ['style'], 'h3': ['style'],
        'h4': ['style'], 'h5': ['style'], 'h6': ['style'],
        'ul': ['style'], 'ol': ['style'], 'li': ['style'],
        'blockquote': ['style'], 'code': ['style'], 'pre': ['style'],
    },
    transformTags: {
        'a': (tagName, attribs) => {
            const href = attribs.href || '';
            if (href.startsWith('http://') || href.startsWith('https://')) {
                return {
                    tagName,
                    attribs: {
                        ...attribs,
                        target: '_blank',
                        rel: 'noopener noreferrer'
                    }
                };
            }
            return { tagName, attribs };
        }
    },
    allowedSchemesByTag: {
        img: ['http', 'https', 'data'],
        a: ['http', 'https', 'mailto', 'tel']
    }
});
exports.sanitize_html_for_cms = sanitize_html_for_cms;
/**
 * Canonical sanitizer for HTML that will be rendered (e.g. via `dangerouslySetInnerHTML`):
 * form descriptions/answers, CMS/articles, care plans, templates, chat, community posts,
 * portal HTML blocks, email bodies, etc.
 *
 * Uses an allowlist parser (sanitize-html) tuned to be broad on formatting/structure so
 * legitimate customization is preserved — rich text, headings, lists, tables, images, media,
 * inline styles, and links — while only allowlisted tags, attributes, and URL schemes are kept.
 * If a specific surface needs embeds (e.g. YouTube), add `iframe` with `allowedIframeHostnames`
 * for that surface rather than loosening this shared function.
 */
const sanitize_user_html = (html) => {
    if (typeof html !== 'string' || !html)
        return '';
    return (0, sanitize_html_1.default)(html, {
        allowedTags: [
            // text & inline
            'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd',
            'mark', 'q', 'rp', 'rt', 'ruby', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup',
            'time', 'u', 'var', 'wbr', 'del', 'ins', 'abbr',
            // block & structure
            'address', 'article', 'aside', 'blockquote', 'caption', 'details', 'summary', 'div',
            'figcaption', 'figure', 'footer', 'header', 'hgroup', 'hr', 'main', 'nav', 'p', 'pre',
            'section',
            // headings
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            // lists
            'dd', 'dl', 'dt', 'li', 'ol', 'ul',
            // tables
            'col', 'colgroup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr',
            // media (no iframe/object/embed — those can execute or frame arbitrary content)
            'img', 'audio', 'video', 'source', 'picture', 'track',
        ],
        allowedAttributes: {
            // NOTE: `id`/`name` are intentionally omitted — caller-controlled id/name enable DOM
            // clobbering (shadowing document/global properties) and duplicate-id breakage, with no
            // legitimate need in rendered user content.
            '*': [
                'style', 'class', 'title', 'dir', 'lang', 'align', 'valign', 'width', 'height',
                'color', 'bgcolor', 'aria-*', 'data-*', 'role',
            ],
            a: ['href', 'target', 'rel'],
            img: ['src', 'srcset', 'sizes', 'alt', 'loading', 'decoding'],
            audio: ['controls', 'src', 'preload', 'loop', 'muted'],
            video: ['controls', 'src', 'poster', 'preload', 'loop', 'muted', 'playsinline'],
            source: ['src', 'srcset', 'type', 'media', 'sizes'],
            track: ['src', 'kind', 'srclang', 'label', 'default'],
            col: ['span'],
            colgroup: ['span'],
            td: ['colspan', 'rowspan', 'headers'],
            th: ['colspan', 'rowspan', 'headers', 'scope'],
            ol: ['start', 'reversed', 'type'],
            time: ['datetime'],
            data: ['value'],
            del: ['datetime'],
            ins: ['datetime'],
        },
        // Only safe protocols. javascript:/vbscript: are not listed and are stripped.
        allowedSchemes: ['http', 'https', 'mailto', 'tel'],
        allowedSchemesByTag: {
            img: ['http', 'https', 'data'],
            source: ['http', 'https', 'data'],
            video: ['http', 'https', 'data'],
            audio: ['http', 'https', 'data'],
        },
        allowedSchemesAppliedToAttributes: ['href', 'src', 'srcset'],
        allowProtocolRelative: true,
        // Harden external links against reverse-tabnabbing.
        transformTags: {
            a: (tagName, attribs) => {
                const href = attribs.href || '';
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return { tagName, attribs: { ...attribs, target: '_blank', rel: 'noopener noreferrer' } };
                }
                return { tagName, attribs };
            },
        },
    });
};
exports.sanitize_user_html = sanitize_user_html;
/**
 * Sandbox forced onto an `<iframe>` by {@link sanitize_user_html_with_iframes} when its author did
 * not supply one.
 *
 * `allow-same-origin` is required in practice: without it the frame gets an opaque origin, where
 * `localStorage` access throws and the embed's own CSP `'self'` matches nothing. Real embeds break —
 * a Loom embed renders as a blank box, verified in Chrome. Since the sanitizer requires an absolute
 * cross-origin `https` src, granting it gives the frame nothing an unsandboxed frame wouldn't have.
 *
 * What is deliberately withheld matters more than what is granted. Above all `allow-top-navigation`:
 * a hostile embed cannot navigate the patient's page elsewhere. Also withheld: `allow-downloads`,
 * `allow-modals`, `allow-pointer-lock`, `allow-orientation-lock`, `allow-top-navigation-by-user-activation`.
 */
exports.DEFAULT_IFRAME_SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation';
/**
 * Same as {@link sanitize_user_html}, but additionally permits `<iframe>` so authored content can
 * embed video, scheduling widgets, etc. `sanitize_user_html` remains the default — only reach for
 * this variant on a surface that specifically needs framing.
 *
 * Preconditions for any new caller:
 * - **Admin/staff-authored HTML only.** Never use this for patient-authored content (form answers
 *   where `answerIsHTML`, chat messages, community posts) or for inbound email.
 * - **Any patient-derived substring templated into the HTML must be entity-escaped first** — see
 *   `escapeHTMLValues` on {@link replace_form_field_template_values}. Otherwise "admin-authored"
 *   isn't actually true and a patient can inject a frame into an admin's description.
 *
 * How the frame is contained — the two controls work together, do not weaken either alone:
 *
 * 1. `src` must be an absolute `https://host` URL. Relative, protocol-relative (`//host`),
 *    `javascript:`, `data:` and `srcdoc` frames are dropped, so the frame is always cross-origin
 *    and the same-origin policy alone already prevents it from touching this document. Note that
 *    sanitize-html does NOT reject protocol-relative iframe srcs on its own when
 *    `allowProtocolRelative` is set, so that check lives in `transformTags` below.
 * 2. {@link DEFAULT_IFRAME_SANDBOX} is forced when the author supplied none. Critically it withholds
 *    `allow-top-navigation`, so a hostile or compromised embed cannot redirect the patient's page to
 *    a phishing site — the realistic threat for an embed in a patient-facing form. It also withholds
 *    downloads, modals, pointer-lock, plugins and orientation-lock. It is therefore strictly more
 *    restrictive than rendering the same cross-origin iframe with no sandbox at all.
 *
 * It DOES grant `allow-same-origin`, which for a cross-origin `src` grants nothing a normal
 * unsandboxed frame wouldn't already have (its own origin, its own storage) — see
 * DEFAULT_IFRAME_SANDBOX for why that is necessary in practice. `allow-same-origin` would only be
 * dangerous for a *same-origin* `src`, since such a frame could script this document; control 1 is
 * what rules that out, which is why the src check must not be relaxed.
 *
 * An author-supplied `sandbox` is honored verbatim as an escape hatch (including `sandbox=""`, the
 * most restrictive value), so a surface can tighten or loosen per embed. Honoring the empty value
 * requires the `allowedEmptyAttributes` option below — without it sanitize-html drops it and the
 * frame ends up with no sandbox at all.
 *
 * Current callers: the live form's field description (`Forms/forms.tsx`, `Forms/forms.v2.tsx`).
 * The read-only submitted-response views intentionally stay on `sanitize_user_html`.
 */
const sanitize_user_html_with_iframes = (html) => {
    if (typeof html !== 'string' || !html)
        return '';
    return (0, sanitize_html_1.default)(html, {
        allowedTags: [
            // text & inline
            'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd',
            'mark', 'q', 'rp', 'rt', 'ruby', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup',
            'time', 'u', 'var', 'wbr', 'del', 'ins', 'abbr',
            // block & structure
            'address', 'article', 'aside', 'blockquote', 'caption', 'details', 'summary', 'div',
            'figcaption', 'figure', 'footer', 'header', 'hgroup', 'hr', 'main', 'nav', 'p', 'pre',
            'section',
            // headings
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            // lists
            'dd', 'dl', 'dt', 'li', 'ol', 'ul',
            // tables
            'col', 'colgroup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr',
            // media (still no object/embed — those can execute arbitrary plugin content)
            'img', 'audio', 'video', 'source', 'picture', 'track',
            'iframe',
        ],
        allowedAttributes: {
            // NOTE: `id`/`name` are intentionally omitted — caller-controlled id/name enable DOM
            // clobbering (shadowing document/global properties) and duplicate-id breakage, with no
            // legitimate need in rendered user content.
            '*': [
                'style', 'class', 'title', 'dir', 'lang', 'align', 'valign', 'width', 'height',
                'color', 'bgcolor', 'aria-*', 'data-*', 'role',
            ],
            a: ['href', 'target', 'rel'],
            img: ['src', 'srcset', 'sizes', 'alt', 'loading', 'decoding'],
            audio: ['controls', 'src', 'preload', 'loop', 'muted'],
            video: ['controls', 'src', 'poster', 'preload', 'loop', 'muted', 'playsinline'],
            source: ['src', 'srcset', 'type', 'media', 'sizes'],
            track: ['src', 'kind', 'srclang', 'label', 'default'],
            // No `srcdoc` (an inline document is arbitrary markup) and no `name` (named-window
            // clobbering). `sandbox`/`referrerpolicy` MUST be listed here: transformTags runs BEFORE
            // attribute filtering, so the values forced below are filtered too and would be dropped.
            iframe: [
                'src', 'sandbox', 'referrerpolicy', 'allow', 'allowfullscreen', 'frameborder', 'loading',
            ],
            col: ['span'],
            colgroup: ['span'],
            td: ['colspan', 'rowspan', 'headers'],
            th: ['colspan', 'rowspan', 'headers', 'scope'],
            ol: ['start', 'reversed', 'type'],
            time: ['datetime'],
            data: ['value'],
            del: ['datetime'],
            ins: ['datetime'],
        },
        // Only safe protocols. javascript:/vbscript: are not listed and are stripped.
        allowedSchemes: ['http', 'https', 'mailto', 'tel'],
        allowedSchemesByTag: {
            img: ['http', 'https', 'data'],
            source: ['http', 'https', 'data'],
            video: ['http', 'https', 'data'],
            audio: ['http', 'https', 'data'],
            iframe: ['https'],
        },
        allowedSchemesAppliedToAttributes: ['href', 'src', 'srcset'],
        allowProtocolRelative: true,
        allowIframeRelativeUrls: false,
        transformTags: {
            // Harden external links against reverse-tabnabbing.
            a: (tagName, attribs) => {
                const href = attribs.href || '';
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return { tagName, attribs: { ...attribs, target: '_blank', rel: 'noopener noreferrer' } };
                }
                return { tagName, attribs };
            },
            iframe: (tagName, attribs) => {
                var _a;
                // Strip the characters browsers ignore in URLs, matching sanitize-html's own naughtyHref.
                const src = (attribs.src || '').replace(/[\x00-\x20]+/g, '');
                // Absolute https with a non-empty host, only. Dropping `src` hands the element to
                // exclusiveFilter below, which removes it along with its fallback content.
                if (!exports.HTTPS_EMBED_URL_PATTERN.test(src))
                    return { tagName, attribs: {} };
                return {
                    tagName,
                    attribs: {
                        ...attribs,
                        src,
                        // `??` rather than `||`: sandbox="" is the MOST restrictive value (it grants nothing),
                        // so an explicit empty string must be honored rather than replaced by the default.
                        sandbox: (_a = attribs.sandbox) !== null && _a !== void 0 ? _a : exports.DEFAULT_IFRAME_SANDBOX,
                        referrerpolicy: attribs.referrerpolicy || 'strict-origin-when-cross-origin',
                    },
                };
            },
        },
        // Removes src-less iframes AND their fallback content. Returning a non-allowlisted tagName from
        // transformTags does NOT do this — sanitize-html drops the tag but emits the text inside it.
        exclusiveFilter: frame => frame.tag === 'iframe' && !frame.attribs.src,
        // sanitize-html >= 2.11 deletes empty non-boolean attributes, and `sandbox` is on its
        // nonBooleanAttributes list. Without this, an author's `sandbox=""` — the MOST restrictive
        // value — is dropped and the frame renders with NO sandbox: strictly more permissive than both
        // the author's intent and DEFAULT_IFRAME_SANDBOX, i.e. a fail-open. 'alt' repeats the option's
        // own default (an empty alt marks a decorative image), which passing this option replaces.
        // The cast is load-bearing: @types/sanitize-html has never declared allowedEmptyAttributes —
        // re-verified against 2.16.2, the latest as of 2026-10. Note the pin here is 2.13.0, not the
        // latest, and deliberately so: from 2.15.0 the types are published TS-5.x-only, and 2.16.2's
        // index.d.ts opens with an import attribute (`with { "resolution-mode": "import" }`) that
        // tsc 4.9.3 — the version every manifest in this repo pins — cannot even parse. It is a
        // TS1005 syntax error that `skipLibCheck` does NOT suppress. 2.13.0 is the npm `ts4.9`
        // dist-tag and the highest release usable here; moving past it needs a TypeScript upgrade
        // first, not just a dependabot bump.
        allowedEmptyAttributes: ['alt', 'sandbox'],
    });
};
exports.sanitize_user_html_with_iframes = sanitize_user_html_with_iframes;
const query_string_for_object = (query) => {
    let queryString = '';
    if (query && !(0, exports.object_is_empty)(query)) {
        queryString = '?';
        for (const key in query) {
            queryString += `${key}=${query[key]}&`;
        }
    }
    return queryString;
};
exports.query_string_for_object = query_string_for_object;
exports.PROD_API_URL = 'https://api.tellescope.com';
exports.STAGING_API_URL = 'https://staging-api.tellescope.com';
exports.TEST_API_URL = "http://localhost:8080";
/** True for a page served from localhost or 127.0.0.1 on any port: a local dev server, or a parallel
 *  "slot" checkout on non-default ports. Safe outside a browser (React Native). */
const isLocalDevOrigin = () => (typeof window !== 'undefined' && !!window.location
    && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname));
exports.isLocalDevOrigin = isLocalDevOrigin;
// Local overrides, set once by each app's entry point from its Vite env (VITE_TELLESCOPE_HOST and, for
// the webapp, VITE_TELLESCOPE_PORTAL_URL). Library code cannot read import.meta.env itself because it
// is also compiled to CommonJS for Node consumers. Unset (the default) leaves every helper below
// exactly as before.
let localApiURL;
let localPortalURL;
const setLocalApiURL = (url) => { localApiURL = url || undefined; };
exports.setLocalApiURL = setLocalApiURL;
const setLocalPortalURL = (url) => { localPortalURL = url || undefined; };
exports.setLocalPortalURL = setLocalPortalURL;
const getEnvironment = () => (window.location.origin.includes('staging')
    ? 'staging'
    : (window.location.origin.includes('localhost:') || window.location.origin.includes('127.0.0.1:')) // don't check for Tellescope, may be hosted on a custom URL
        ? 'test'
        : 'prod');
exports.getEnvironment = getEnvironment;
const getApiURL = () => (window.location.origin.includes('staging')
    ? exports.STAGING_API_URL
    : (window.location.origin.includes('localhost:') || window.location.origin.includes('127.0.0.1:')) // don't check for Tellescope, may be hosted on a custom URL
        ? (localApiURL || exports.TEST_API_URL) // a slot's API when the app set it; the default local API otherwise
        : exports.PROD_API_URL);
exports.getApiURL = getApiURL;
const PUBLIC_ASSET_BUCKET = "tellescope-public-files";
const getBuiltInPublicFileName = ({ name, organizationIds }) => {
    var _a;
    return (`${name}${(_a = organizationIds === null || organizationIds === void 0 ? void 0 : organizationIds[organizationIds.length - 1]) !== null && _a !== void 0 ? _a : ''}`);
};
exports.getBuiltInPublicFileName = getBuiltInPublicFileName;
const getOrgnizationLogoURL = ({ organizationIds, id, businessId, logoVersion, ...args }) => ((0, exports.getPublicFileURL)({ ...args, version: logoVersion, businessId: businessId !== null && businessId !== void 0 ? businessId : id, name: (0, exports.getBuiltInPublicFileName)({ organizationIds, name: 'logo' }) }));
exports.getOrgnizationLogoURL = getOrgnizationLogoURL;
const getOrgnizationFaviconURL = ({ organizationIds, businessId, id, faviconVersion, ...args }) => ((0, exports.getPublicFileURL)({ ...args, version: faviconVersion, businessId: businessId !== null && businessId !== void 0 ? businessId : id, name: (0, exports.getBuiltInPublicFileName)({ organizationIds, name: 'favicon' }) }));
exports.getOrgnizationFaviconURL = getOrgnizationFaviconURL;
const getPublicFileURL = ({ businessId, name, version, apiURL }) => {
    const api = apiURL || (0, exports.getApiURL)();
    const ENV_PREFIX = api === exports.PROD_API_URL ? "prod"
        : api === exports.STAGING_API_URL ? "staging"
            : "test";
    return `https://${PUBLIC_ASSET_BUCKET}.s3.amazonaws.com/${ENV_PREFIX}/${businessId}/${name}?version=${version !== null && version !== void 0 ? version : 0}`;
};
exports.getPublicFileURL = getPublicFileURL;
const getDefaultPortalURL = ({ subdomain }) => {
    const api = (0, exports.getApiURL)();
    if ((0, exports.getEnvironment)() === 'test')
        return localPortalURL || `http://localhost:3030`; // local checkout (main or slot)
    return (`https://${subdomain}.${api === exports.PROD_API_URL ? 'portal' : 'staging-portal'}.tellescope.com`);
};
exports.getDefaultPortalURL = getDefaultPortalURL;
const matches_organization = (value, orgInfo) => {
    var _a, _b;
    var _d, _e;
    // case of organization model itself where businessId isn't necessarily set
    if (value.id === (orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId) && !(orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.organizationIds))
        return true;
    // case of using organization as orgInfo
    if (!(orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId) && !((_a = value.organizationIds) === null || _a === void 0 ? void 0 : _a.length))
        return true;
    if ((value === null || value === void 0 ? void 0 : value.businessId) !== (orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId))
        return false;
    if (((_d = value === null || value === void 0 ? void 0 : value.organizationIds) !== null && _d !== void 0 ? _d : []).length !== ((_e = orgInfo.organizationIds) !== null && _e !== void 0 ? _e : []).length)
        return false;
    // since length is same, we need a 1-way match that all organizationIds in orgInfo are found in value.organizationIds
    const mismatch = (_b = orgInfo.organizationIds) === null || _b === void 0 ? void 0 : _b.find(id => { var _a; var _b; return !((_a = ((_b = value === null || value === void 0 ? void 0 : value.organizationIds) !== null && _b !== void 0 ? _b : [])) === null || _a === void 0 ? void 0 : _a.includes(id)); });
    if (mismatch)
        return false;
    return true;
};
exports.matches_organization = matches_organization;
const is_suborganization = ({ parent, child }) => {
    for (const value of parent) {
        if (!child.includes(value))
            return false;
    }
    return true;
};
exports.is_suborganization = is_suborganization;
// !u.organizationIds?.length // [] or undefined  
// || ( // enduser is shared with the user's organization
//   (enduser.sharedWithOrganizations ?? [])
//   .find(sharedIds => 
//     u.organizationIds?.find(ids => objects_equivalent(sharedIds, ids))
//   )
const user_has_record_access = (user, record) => {
    var _a;
    var _b, _d;
    if (user.businessId !== record.businessId)
        return false;
    if (!((_a = user.organizationIds) === null || _a === void 0 ? void 0 : _a.length))
        return true; // user is part of root organization
    if (record.organizationIds) {
        if ((0, exports.is_suborganization)({ parent: (_b = user.organizationIds) !== null && _b !== void 0 ? _b : [], child: record.organizationIds })) {
            return true;
        }
    }
    for (const organizationIds of (_d = record.sharedWithOrganizations) !== null && _d !== void 0 ? _d : []) {
        // this must be an exact match
        if ((0, exports.objects_equivalent)(organizationIds, user.organizationIds))
            return true;
    }
    return false;
};
exports.user_has_record_access = user_has_record_access;
const is_table_input_response = (v) => (!!(Array.isArray(v) && Array.isArray(v[0]) && v[0][0].label));
exports.is_table_input_response = is_table_input_response;
// The e-signature audit line printed under a signed signature answer in generated PDFs, identical in
// the API's generate-pdf output and the webapp's FormResponseView. signedAt arrives as a Date on the
// server and as a JSON string in a browser, so it is re-parsed rather than calling .toISOString() on it.
// An unparseable value is printed as given instead of throwing, so one bad record cannot break a render.
// Without a recorded IP address (ipAddress ''), the "from" part is left out rather than shown empty.
const signature_audit_line = ({ fullName, ipAddress, signedAt }) => {
    const date = new Date(signedAt);
    const at = isNaN(date.getTime()) ? String(signedAt) : date.toISOString();
    return `Electronically signed by ${fullName}${ipAddress ? ` from ${ipAddress}` : ''} at ${at}`;
};
exports.signature_audit_line = signature_audit_line;
// The recorded audit (FormResponse.signatureAudits) for a signature answer, for both PDF renderers.
// Returned only while the answer still carries the exact name typed at submission: once the name is
// edited, the recorded IP address and time no longer attest to it, and the answer renders name-only.
const signature_audit_for_answer = ({ audits, fieldId, fullName }) => {
    if (!fullName)
        return undefined;
    const audit = audits === null || audits === void 0 ? void 0 : audits.find(a => a.fieldId === fieldId);
    if (!audit || typeof audit.fullName !== 'string' || audit.fullName !== fullName)
        return undefined;
    return audit;
};
exports.signature_audit_for_answer = signature_audit_for_answer;
const form_response_value_to_string = (value, options) => {
    var _a, _b, _d, _e, _f;
    var _g;
    if (value === null || value === undefined)
        return '';
    if (value && typeof value === 'string' && (0, exports.is_checkbox_custom_field_value)(value)) {
        if (options === null || options === void 0 ? void 0 : options.returnRawCheckbox)
            return value;
        return "✅";
    }
    const maybeDate = (((options === null || options === void 0 ? void 0 : options.convertISODate) && typeof value === 'string')
        ? (0, exports.is_full_iso_string_heuristic)(value)
        : undefined);
    if (maybeDate) {
        return (0, exports.formatted_date)(maybeDate);
    }
    if (value instanceof Date) {
        return (0, exports.formatted_date)(value);
    }
    if (typeof value === 'string')
        return value;
    if (typeof value === 'number' || typeof value === 'boolean')
        return value.toString();
    const anyValue = value;
    if ((anyValue === null || anyValue === void 0 ? void 0 : anyValue.value) !== 'object' && (anyValue === null || anyValue === void 0 ? void 0 : anyValue.unit)
        && typeof (anyValue === null || anyValue === void 0 ? void 0 : anyValue.value) !== 'object' && typeof (anyValue === null || anyValue === void 0 ? void 0 : anyValue.unit) !== 'object') {
        return `${anyValue.value} ${anyValue.unit}`;
    }
    if ((anyValue === null || anyValue === void 0 ? void 0 : anyValue.text) && (anyValue === null || anyValue === void 0 ? void 0 : anyValue.recordId))
        return anyValue.text;
    if (anyValue.name) { // file
        return anyValue.name;
    }
    else if (Array.isArray(anyValue)) {
        // VALUE MAY BE UNDEFINED
        const value = anyValue[0];
        if ((value === null || value === void 0 ? void 0 : value.text) && (value === null || value === void 0 ? void 0 : value.recordId)) { // DatabaseSelect repsonse
            return (anyValue.map(row => (row.text || 'No response provided')).join(', '));
        }
        if (Array.isArray(anyValue) && (((_a = anyValue[0]) === null || _a === void 0 ? void 0 : _a.displayTerm) || ((_b = anyValue[0]) === null || _b === void 0 ? void 0 : _b.drugName))) {
            return anyValue.map((medication = {}) => {
                var _a, _b, _d;
                return `${medication.drugName && medication.drugName !== 'Unknown' ? medication.drugName : medication.displayTerm}
${((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.quantity) ? `${medication.dosage.quantity} units` : ''}${((_b = medication.dosage) === null || _b === void 0 ? void 0 : _b.frequency) ? `${((_d = medication.dosage) === null || _d === void 0 ? void 0 : _d.quantity) ? ', ' : ''}${medication.dosage.frequency}x daily` : ''}
Reason: ${medication.reasonForTaking || 'Not provided'}`;
            }).join('\n\n');
        }
        if (Array.isArray(value) && value[0].label) { // is Table Input response --> todo: replace with is_table_input_response
            return (anyValue
                .map(row => row
                .map((c) => c.entry || 'No response provided')
                .join(', '))
                .join('\n'));
        }
        if (Array.isArray(anyValue) && (((_d = anyValue[0]) === null || _d === void 0 ? void 0 : _d.display) || ((_e = anyValue[0]) === null || _e === void 0 ? void 0 : _e.code))) {
            return anyValue.map((v) => `${v.display} (${v.code})`).join('\n\n');
        }
        return anyValue.map((v) => typeof v === 'object' ? ((v === null || v === void 0 ? void 0 : v.name) || (v === null || v === void 0 ? void 0 : v.text) || (v === null || v === void 0 ? void 0 : v.label) || JSON.stringify(v)) : v).join(', ');
    }
    else if (anyValue.fullName) { // signature
        return anyValue.fullName;
    }
    if (typeof anyValue === 'object') {
        let response = `\n`;
        for (const k in anyValue) {
            response += `${k}: ${(_f = anyValue[k]) === null || _f === void 0 ? void 0 : _f.toString()}\n`;
        }
        return response;
        // return JSON.stringify(anyValue, null, 2)
    }
    return (_g = value === null || value === void 0 ? void 0 : value.toString()) !== null && _g !== void 0 ? _g : '';
};
exports.form_response_value_to_string = form_response_value_to_string;
const is_organization_owner = (organization, userId) => (organization.owner // when owner is defined, creator is not relevant / overridden
    ? organization.owner === userId
    : organization.creator === userId);
exports.is_organization_owner = is_organization_owner;
const update_local_storage = (key, value) => {
    try {
        window.localStorage[key] = value;
    }
    catch (err) { }
};
exports.update_local_storage = update_local_storage;
const read_local_storage = (key) => {
    try {
        return window.localStorage[key];
    }
    catch (err) { }
};
exports.read_local_storage = read_local_storage;
const payment_cost_to_string = (c) => {
    if (c.currency === 'USD') {
        return `$${(c.amount / 100).toFixed(2)}`;
    }
    return '';
};
exports.payment_cost_to_string = payment_cost_to_string;
const safeJSONParse = (s) => {
    try {
        if (!s)
            return undefined;
        return JSON.parse(s);
    }
    catch (err) {
        return undefined;
    }
};
exports.safeJSONParse = safeJSONParse;
// Raw JSON body templates may use {{...}} placeholders unquoted (e.g. "amount": {{purchase.cost.amount}})
// so numeric values are sent as numbers after substitution. Normalize placeholders to 0 before validating.
const safeJSONParseTemplate = (s) => (0, exports.safeJSONParse)(s === null || s === void 0 ? void 0 : s.replace(/\{\{[^{}]*\}\}/g, '0'));
exports.safeJSONParseTemplate = safeJSONParseTemplate;
const timezone_for_enduser = (e) => (e.timezone
    ? e.timezone
    : (e.state
        ? types_models_1.USA_STATE_TO_TIMEZONE[e.state]
        : undefined));
exports.timezone_for_enduser = timezone_for_enduser;
const sanitize_html = (t) => (0, sanitize_html_1.default)(t, { allowedTags: [], allowedAttributes: {} });
exports.sanitize_html = sanitize_html;
// Plain-text body of a content record, or null when there's no readable text.
// PDF and Video carry their content in an attached file, which can't be read here.
const plaintext_for_managed_content_record = (record) => {
    var _a;
    if (record.type === 'PDF')
        return null;
    if (record.type === 'Video')
        return null;
    // legacy records predate blocks and carry their body in htmlContent / textContent
    if (!((_a = record.blocks) === null || _a === void 0 ? void 0 : _a.length)) {
        const legacy = record.textContent || (record.htmlContent ? (0, exports.sanitize_html)(record.htmlContent) : '');
        return legacy || null;
    }
    return (record
        .blocks
        .filter(b => (b.type === 'h1'
        || b.type === 'h2'
        || b.type === 'html'
        || b.type === 'raw-html'))
        .map(b => (b.type === 'h1'
        ? b.info.text
        : b.type === 'h2'
            ? b.info.text
            : (b.type === 'html' || b.type === 'raw-html')
                ? (0, exports.sanitize_html)(b.info.html)
                : ''))
        .join('\n'));
};
exports.plaintext_for_managed_content_record = plaintext_for_managed_content_record;
// https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
const shuffle_array_in_place = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
};
exports.shuffle_array_in_place = shuffle_array_in_place;
const evaluate_conditional_logic = (conditions, evaluate) => {
    const key = Object.keys(conditions)[0]; // string is form id
    if (key === '$and') {
        const andConditions = conditions[key];
        for (const c of andConditions) {
            if (!(0, exports.evaluate_conditional_logic)(c, evaluate)) {
                return false;
            }
        }
        return true;
    }
    else if (key === '$or') {
        const orConditions = conditions[key];
        for (const c of orConditions) {
            if ((0, exports.evaluate_conditional_logic)(c, evaluate)) {
                return true;
            }
        }
        return false;
    }
    else if (key === 'condition') {
        const evalKey = Object.keys(conditions[key])[0];
        return evaluate(evalKey, 
        // @ts-ignore
        conditions[key][evalKey]);
    }
    return true;
};
exports.evaluate_conditional_logic = evaluate_conditional_logic;
const evaluate_string_field_comparison = (fieldValue, operator) => {
    var _a, _b;
    if (typeof operator === 'string')
        return (fieldValue !== null && fieldValue !== void 0 ? fieldValue : '') === operator;
    if (operator === null || operator === undefined)
        return !fieldValue;
    if ('$exists' in operator)
        return operator.$exists ? !!fieldValue : !fieldValue;
    if ('$ne' in operator)
        return (fieldValue !== null && fieldValue !== void 0 ? fieldValue : '') !== operator.$ne;
    if ('$contains' in operator) {
        return (fieldValue !== null && fieldValue !== void 0 ? fieldValue : '').includes(String((_a = operator.$contains) !== null && _a !== void 0 ? _a : ''));
    }
    if ('$doesNotContain' in operator) {
        return !(fieldValue !== null && fieldValue !== void 0 ? fieldValue : '').includes(String((_b = operator.$doesNotContain) !== null && _b !== void 0 ? _b : ''));
    }
    return true;
};
exports.evaluate_string_field_comparison = evaluate_string_field_comparison;
/**
 * Substring ("contains") matching for automation trigger title filters.
 *
 * `partials` is case sensitive, `partialsIgnoreCase` is not. Each list is OR internally (any entry
 * matching is enough) and the two lists AND together, so a trigger can require both a case-exact
 * fragment and a loose one. A list that is absent, empty, or empty once blanks are dropped counts as
 * unset and imposes no filter — matching the "leave blank for all" convention of the exact `titles`
 * lists these sit beside.
 *
 * Entries are trimmed before matching, and entries that are blank after trimming are dropped rather
 * than used: a raw `includes('')` is true for every string, so one stray whitespace entry would
 * silently turn a filtered trigger into a fire-on-everything automation.
 *
 * An absent or empty title never matches a non-empty list.
 */
const title_matches_partials = (value, partials, partialsIgnoreCase) => {
    const clean = (list) => ((list !== null && list !== void 0 ? list : [])
        .map(p => typeof p === 'string' ? p.trim() : '')
        .filter(p => !!p));
    const caseSensitive = clean(partials);
    const caseInsensitive = clean(partialsIgnoreCase);
    if (caseSensitive.length === 0 && caseInsensitive.length === 0)
        return true;
    const title = value !== null && value !== void 0 ? value : '';
    if (!title)
        return false; // a filter is set and there is nothing to match it against
    if (caseSensitive.length && !caseSensitive.some(p => title.includes(p)))
        return false;
    if (caseInsensitive.length) {
        const lowercased = title.toLowerCase();
        if (!caseInsensitive.some(p => lowercased.includes(p.toLowerCase())))
            return false;
    }
    return true;
};
exports.title_matches_partials = title_matches_partials;
const evaluate_conditional_logic_for_medication_title = (title, conditions) => (0, exports.evaluate_conditional_logic)(conditions, (key, value) => key === 'title' ? (0, exports.evaluate_string_field_comparison)(title, value) : true);
exports.evaluate_conditional_logic_for_medication_title = evaluate_conditional_logic_for_medication_title;
const get_conditional_logic_values = (conditions) => {
    const key = Object.keys(conditions)[0];
    if (key === '$and') {
        const andConditions = conditions[key];
        return andConditions.flatMap(exports.get_conditional_logic_values);
    }
    else if (key === '$or') {
        const orConditions = conditions[key];
        return orConditions.flatMap(exports.get_conditional_logic_values);
    }
    else if (key === 'condition') {
        if (!Object.values(conditions[key])[0]) {
            return [Object.keys(conditions[key])[0]];
        }
        else {
            return [Object.values(conditions[key])[0]];
        }
    }
    return [];
};
exports.get_conditional_logic_values = get_conditional_logic_values;
const replace_keys_and_values_in_object = (value, replacer) => {
    const replacement = replacer(value);
    if (replacement !== value)
        return replacement;
    if (Array.isArray(value)) {
        return [...value].map(v => (0, exports.replace_keys_and_values_in_object)(v, replacer));
    }
    // make sure it's a basic object (constructor === Object) and not a Class, Date, etc.
    if (value && typeof value === 'object' && value.constructor === Object) {
        // don't deep copy, so that we replace keys rather than adding new keys
        const newValue = {};
        for (const k in value) {
            newValue[(0, exports.replace_keys_and_values_in_object)(k, replacer)] = (0, exports.replace_keys_and_values_in_object)(value[k], replacer);
        }
        return newValue;
    }
    return value;
};
exports.replace_keys_and_values_in_object = replace_keys_and_values_in_object;
// console.log(
//   'replacement test case',
//   JSON.stringify(
//     replace_values_in_object(
//       {
//         a: 'replace_me',
//         b: 'not_replaced',
//         c: {
//           d: 'replace_me',
//           e: 'not_replaced',
//           f: {
//             g: 'replace_me',
//             h: 'not_replaced',
//           }
//         },
//         d: ['replace_me', 'not_replaced'],
//         f: [{ f: 'replace_me' }, 'not_replaced'],
//       },
//       r => r === 'replace_me' ? 'REPLACED!' : r
//     ), 
//     null, 2
//   )
// )
const age_for_dob_mmddyyyy = (mmddyyyy) => {
    const [mm, dd, yyyy] = mmddyyyy.split('-').map(s => parseInt(s)); // ensure second argument to parseInt is not provided
    if (isNaN(mm) || isNaN(dd) || isNaN(yyyy))
        return '';
    const monthIndexedByOne = new Date().getMonth() + 1;
    const ageForYear = new Date().getFullYear() - yyyy;
    const actualAge = (
    // dob is previous month, or dob is current month and day has passed
    (mm < monthIndexedByOne || (mm === monthIndexedByOne && dd <= new Date().getDate()))
        ? ageForYear
        : ageForYear - 1);
    return actualAge;
};
exports.age_for_dob_mmddyyyy = age_for_dob_mmddyyyy;
const get_enduser_field_value_for_key = (enduser, key) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5;
    var _6, _7;
    if (key === 'insurance.payerName')
        return (_a = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _a === void 0 ? void 0 : _a.payerName;
    if (key === 'insurance.memberId')
        return (_b = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _b === void 0 ? void 0 : _b.memberId;
    if (key === 'insurance.payerId')
        return (_d = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _d === void 0 ? void 0 : _d.payerId;
    if (key === 'insurance.groupNumber')
        return (_e = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _e === void 0 ? void 0 : _e.groupNumber;
    if (key === 'insurance.planName')
        return (_f = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _f === void 0 ? void 0 : _f.planName;
    if (key === 'insurance.relationship')
        return (_g = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _g === void 0 ? void 0 : _g.relationship;
    if (key === 'insurance.eligibility')
        return (_h = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _h === void 0 ? void 0 : _h.eligibility;
    if (key === 'insurance.status')
        return (_j = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _j === void 0 ? void 0 : _j.status;
    if (key === 'insurance.payerType')
        return (_k = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _k === void 0 ? void 0 : _k.payerType;
    if (key === 'insurance.startDate')
        return (_l = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _l === void 0 ? void 0 : _l.startDate;
    if (key === 'insuranceSecondary.payerName')
        return (_m = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _m === void 0 ? void 0 : _m.payerName;
    if (key === 'insuranceSecondary.memberId')
        return (_o = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _o === void 0 ? void 0 : _o.memberId;
    if (key === 'insuranceSecondary.payerId')
        return (_p = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _p === void 0 ? void 0 : _p.payerId;
    if (key === 'insuranceSecondary.groupNumber')
        return (_q = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _q === void 0 ? void 0 : _q.groupNumber;
    if (key === 'insuranceSecondary.planName')
        return (_r = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _r === void 0 ? void 0 : _r.planName;
    if (key === 'insuranceSecondary.relationship')
        return (_s = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _s === void 0 ? void 0 : _s.relationship;
    if (key === 'insuranceSecondary.eligibility')
        return (_t = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _t === void 0 ? void 0 : _t.eligibility;
    if (key === 'insuranceSecondary.status')
        return (_u = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _u === void 0 ? void 0 : _u.status;
    if (key === 'insuranceSecondary.payerType')
        return (_w = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _w === void 0 ? void 0 : _w.payerType;
    if (key === 'insuranceSecondary.startDate')
        return (_x = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _x === void 0 ? void 0 : _x.startDate;
    if (key === 'insurance.relationshipDetails') {
        try {
            return JSON.stringify((_6 = (_y = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _y === void 0 ? void 0 : _y.relationshipDetails) !== null && _6 !== void 0 ? _6 : {});
        }
        catch (err) { }
    }
    if (key === 'insuranceSecondary.relationshipDetails') {
        try {
            return JSON.stringify((_7 = (_z = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _z === void 0 ? void 0 : _z.relationshipDetails) !== null && _7 !== void 0 ? _7 : {});
        }
        catch (err) { }
    }
    if (key === 'height.value')
        return (_0 = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _0 === void 0 ? void 0 : _0.value;
    if (key === 'height.unit')
        return (_1 = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _1 === void 0 ? void 0 : _1.unit;
    if (key === 'weight.value')
        return (_2 = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _2 === void 0 ? void 0 : _2.value;
    if (key === 'weight.unit')
        return (_3 = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _3 === void 0 ? void 0 : _3.unit;
    try {
        if (key === 'createdAt' && enduser._id) {
            return enduser._id.getTimestamp().toISOString();
        }
    }
    catch (err) { }
    try {
        if (key === 'id' && enduser._id) {
            return enduser._id.toString();
        }
    }
    catch (err) { }
    if (key === "Healthie ID") {
        return (enduser.source === constants_1.HEALTHIE_TITLE && enduser.externalId
            ? enduser.externalId
            : (_5 = (_4 = enduser.references) === null || _4 === void 0 ? void 0 : _4.find(r => r.type === constants_1.HEALTHIE_TITLE)) === null || _5 === void 0 ? void 0 : _5.id);
    }
    return enduser === null || enduser === void 0 ? void 0 : enduser[key];
};
exports.get_enduser_field_value_for_key = get_enduser_field_value_for_key;
exports.UPCOMING_EVENT_COUNT_KEY = '__upcomingEvents__';
/**
 * Patient fields no session may read (`redactions: ['all']` in the endusers schema). A condition on
 * one of them never matches, under any operator, so a condition's outcome (a trigger firing, a
 * journey branch, a routing rule's From number) cannot disclose the stored value. Kept equal to the
 * schema by packages/public/sdk/src/tests/unit_tests/from_phone_rules.test.ts.
 */
exports.ENDUSER_FIELDS_HIDDEN_FROM_CONDITIONS = ['hashedPassword'];
const evaluate_conditional_logic_for_enduser_fields = (enduser, conditions, o) => ((0, exports.evaluate_conditional_logic)(conditions, (key, value) => {
    var _a, _b, _d, _e, _f;
    var _g, _h;
    return (exports.ENDUSER_FIELDS_HIDDEN_FROM_CONDITIONS.includes(key)
        ? false
        : (key === 'Age' && typeof value === 'object')
            ? (() => {
                if (!enduser.dateOfBirth)
                    return false;
                const age = (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
                if (age === '')
                    return false;
                const result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
                    ? (age < parseInt(value['$lt']))
                    : (value === null || value === void 0 ? void 0 : value['$gt']) !== undefined
                        ? (age > parseInt(value['$gt']))
                        : false);
                return result;
            })()
            // : (key === 'Tags' && typeof value === 'object')
            //   ? (() => {
            //     if (!(value as ListOfStringsWithQualifier)?.values?.length) return true
            //     return (
            //       (value as ListOfStringsWithQualifier)?.qualifier === 'All Of'
            //         ? (
            //             !!enduser.tags?.length
            //           && enduser.tags?.filter(t => (value as ListOfStringsWithQualifier)?.values?.includes(t)).length === (value as ListOfStringsWithQualifier)?.values?.length
            //         )
            //         : !!enduser.tags?.find(t => (value as ListOfStringsWithQualifier)?.values?.includes(t))
            //     )
            //   })()
            : (key === exports.UPCOMING_EVENT_COUNT_KEY && typeof value === 'object')
                ? (() => {
                    var _a, _b;
                    if (o === null || o === void 0 ? void 0 : o.ignoreUpcomingEvents)
                        return true;
                    const templateIds = (_a = value === null || value === void 0 ? void 0 : value['$templateIds']) !== null && _a !== void 0 ? _a : [];
                    const fromOffset = value === null || value === void 0 ? void 0 : value['$fromOffset'];
                    const toOffset = value === null || value === void 0 ? void 0 : value['$toOffset'];
                    const upcomingEventCount = (_b = ((enduser._upcomingEvents || [])
                        .filter(e => templateIds.length === 0 || templateIds.includes(e.templateId))
                        .filter(e => e.startTimeInMS >= (Date.now() + (fromOffset || 0))) // by default, from offset should be zero, as this used to be limited to "upcoming events"
                        .filter(e => !toOffset || (e.startTimeInMS <= (Date.now() + toOffset)))
                        .length)) !== null && _b !== void 0 ? _b : 0;
                    const result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
                        ? (upcomingEventCount < parseInt(value['$lt']))
                        : (value === null || value === void 0 ? void 0 : value['$gt']) !== undefined
                            ? (upcomingEventCount > parseInt(value['$gt']))
                            : false);
                    return result;
                })()
                : key === 'BMI' && typeof value === 'object'
                    ? (() => {
                        var _a, _b, _d, _e;
                        const height = parseInt(((_b = (_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '0');
                        const weight = parseInt(((_e = (_d = enduser.weight) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.toString()) || '0');
                        if (!(height && weight))
                            return false;
                        const bmi = 703 * weight / (height * height);
                        const result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
                            ? (bmi < parseInt(value['$lt']))
                            : (value === null || value === void 0 ? void 0 : value['$gt']) !== undefined
                                ? (bmi > parseInt(value['$gt']))
                                : false);
                        return result;
                    })()
                    : key === 'relationships' && typeof value === 'string'
                        ? (!!((_a = enduser === null || enduser === void 0 ? void 0 : enduser.relationships) === null || _a === void 0 ? void 0 : _a.find(r => r.type === (0, constants_1.get_inverse_relationship_type)(value))))
                        : key === 'customTypeId'
                            ? (() => {
                                const enduserCustomTypeId = enduser.customTypeId;
                                // Helper function to check if a value represents the default type (Patient)
                                const isDefaultType = (val) => !val;
                                if (typeof value === 'string') {
                                    // Direct string comparison
                                    if (isDefaultType(value)) {
                                        return isDefaultType(enduserCustomTypeId);
                                    }
                                    return enduserCustomTypeId === value;
                                }
                                else if (typeof value === 'object' && value !== null) {
                                    // Handle operators like $ne, $in, etc.
                                    const operator = Object.keys(value)[0];
                                    const operatorValue = Object.values(value)[0];
                                    if (operator === '$ne') {
                                        if (isDefaultType(operatorValue)) {
                                            return !isDefaultType(enduserCustomTypeId);
                                        }
                                        return enduserCustomTypeId !== operatorValue;
                                    }
                                    // Add other operators as needed
                                    return false;
                                }
                                else if (value === null || value === undefined) {
                                    // Handle case where condition value is null/undefined - treat as default type
                                    return isDefaultType(enduserCustomTypeId);
                                }
                                return false;
                            })()
                            // Programs is a derived key over the Enduser.programs list: "has a program named N, and — when a
                            // status is given — that same program's status is S". Operators are read BY NAME rather than via
                            // the generic `Object.keys(value)[0]` dispatch below, because $status can be serialised before
                            // $in/$nin and that dispatch would then pick $status as the operator and fall through to false.
                            // All comparison is exact string, matching the shipped Order Status Equals / Vital Update filters.
                            // Narrowed to the two operators this key actually uses, so any other object-valued condition under
                            // a key named 'Programs' (a custom field an organization happens to have named that) falls through
                            // to the generic handler below — which is also what the V2 translator does, keeping the two engines
                            // in agreement.
                            : (key === 'Programs' && typeof value === 'object' && value !== null
                                && (typeof value['$in'] === 'string'
                                    || typeof value['$nin'] === 'string'))
                                ? (() => {
                                    var _a;
                                    const inName = value['$in'];
                                    const isNegated = typeof inName !== 'string';
                                    const name = isNegated ? value['$nin'] : inName;
                                    // A blank name is an unconfigured condition and matches nobody in BOTH directions. Note this is
                                    // a deliberate DIVERGENCE from Journeys, not a copy of it: `{ Journeys: { $nin: '' } }` matches
                                    // everybody, because the blank id is simply absent from enduser.journeys. Failing open on $nin
                                    // would fire a trigger for every patient in the organization, so Programs fails closed instead.
                                    if (!name)
                                        return false;
                                    const status = value['$status'];
                                    const matchStatus = typeof status === 'string' && status ? status : undefined;
                                    const hasProgram = !!((_a = enduser.programs) === null || _a === void 0 ? void 0 : _a.find(p => ((p === null || p === void 0 ? void 0 : p.name) === name
                                        && (!matchStatus || (p === null || p === void 0 ? void 0 : p.status) === matchStatus))));
                                    return isNegated ? !hasProgram : hasProgram;
                                })()
                                : typeof value === 'object'
                                    ? (() => {
                                        var _a, _b, _d, _e, _f, _g;
                                        var _h, _j, _k, _l;
                                        const k = Object.keys(value)[0];
                                        const v = Object.values(value)[0];
                                        if (key === 'Journeys' && (k === '$in' || k === '$nin')) {
                                            const isInJourney = ((_a = enduser === null || enduser === void 0 ? void 0 : enduser.journeys) === null || _a === void 0 ? void 0 : _a[v]) !== undefined;
                                            return ((k === '$in' && isInJourney)
                                                || (k === "$nin" && !isInJourney));
                                        }
                                        if (k === '$lt' || k === '$gt') {
                                            const enduserValue = (_b = enduser.fields) === null || _b === void 0 ? void 0 : _b[key];
                                            if (typeof enduserValue !== 'number')
                                                return false;
                                            const _v = (typeof v === 'number'
                                                ? v
                                                : parseInt(v));
                                            if (isNaN(_v))
                                                return false;
                                            return ((k === '$lt' && enduserValue < _v)
                                                || (k === '$gt' && enduserValue > _v));
                                        }
                                        if (k === '$contains' || k === '$doesNotContain') {
                                            const enduserValue = ((_h = (_d = enduser.fields) === null || _d === void 0 ? void 0 : _d[key]) !== null && _h !== void 0 ? _h : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                            const contains = (Array.isArray(enduserValue)
                                                ? !!enduserValue.find((ev) => typeof ev === 'string' && ev.includes(v))
                                                : typeof enduserValue === 'string'
                                                    ? enduserValue.includes(v)
                                                    : enduserValue === v);
                                            return ((k === '$contains' && contains)
                                                || (k === '$doesNotContain' && !contains));
                                        }
                                        if (k === '$isSet' || k === '$isNotSet') {
                                            const enduserValue = ((_j = (_e = enduser.fields) === null || _e === void 0 ? void 0 : _e[key]) !== null && _j !== void 0 ? _j : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                            const isSet = (Array.isArray(enduserValue)
                                                ? enduserValue.length > 0
                                                : !!enduserValue);
                                            return (k === "$isSet" && isSet) || (k === '$isNotSet' && !isSet);
                                        }
                                        // should negate the typeof value === 'string' (defaults to $equals) condition
                                        if (k === '$ne') {
                                            const enduserValue = ((_k = (_f = enduser.fields) === null || _f === void 0 ? void 0 : _f[key]) !== null && _k !== void 0 ? _k : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                            return !(enduserValue === v
                                                || (Array.isArray(enduserValue) && (enduserValue).includes(v)));
                                        }
                                        // Find $before/$after operator regardless of key order (resilient to $offsetMs appearing first)
                                        // Placed at end of operator chain so other operators get evaluated first if they share keys
                                        const dateOperator = Object.keys(value).find(k => k === '$before' || k === '$after');
                                        if (dateOperator) {
                                            const dateValue = value[dateOperator];
                                            let vDate = dateValue === '$now' ? new Date() : new Date(dateValue);
                                            if (isNaN(vDate.getTime()))
                                                return false;
                                            // Apply offset to comparison date if specified
                                            const offsetMs = value === null || value === void 0 ? void 0 : value['$offsetMs'];
                                            if (typeof offsetMs === 'number') {
                                                vDate = new Date(vDate.getTime() + offsetMs);
                                            }
                                            const eDateField = (_l = (_g = enduser.fields) === null || _g === void 0 ? void 0 : _g[key]) !== null && _l !== void 0 ? _l : (0, exports.get_enduser_field_value_for_key)(enduser, key);
                                            if (!eDateField)
                                                return false;
                                            // Handle Date objects (from MongoDB), ISO strings, and MM-DD-YYYY strings
                                            let eDate;
                                            if (eDateField instanceof Date) {
                                                eDate = eDateField;
                                            }
                                            else if (typeof eDateField === 'string') {
                                                eDate = ((eDateField.includes('-') && eDateField.length === 10)
                                                    ? new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)(eDateField))
                                                    : new Date(eDateField));
                                            }
                                            else {
                                                return false;
                                            }
                                            if (isNaN(eDate.getTime()))
                                                return false;
                                            return ((dateOperator === '$before' && eDate.getTime() < vDate.getTime())
                                                || (dateOperator === '$after' && eDate.getTime() > vDate.getTime()));
                                        }
                                        return false;
                                    })()
                                    : typeof value === 'string'
                                        ? (((_g = (_b = enduser.fields) === null || _b === void 0 ? void 0 : _b[key]) !== null && _g !== void 0 ? _g : (0, exports.get_enduser_field_value_for_key)(enduser, key)) === value
                                            || ((_h = (_d = enduser.fields) === null || _d === void 0 ? void 0 : _d[key]) !== null && _h !== void 0 ? _h : (0, exports.get_enduser_field_value_for_key)(enduser, key)) === parseInt(value)
                                            || (Array.isArray((_e = enduser.fields) === null || _e === void 0 ? void 0 : _e[key])
                                                && ((_f = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _f === void 0 ? void 0 : _f[key]).includes(value))
                                            || (Array.isArray((0, exports.get_enduser_field_value_for_key)(enduser, key))
                                                && enduser[key].includes(value)))
                                        : false);
}));
exports.evaluate_conditional_logic_for_enduser_fields = evaluate_conditional_logic_for_enduser_fields;
/** The organization's shared numbers (primary + alternates), excluding staff personal lines. */
const organization_shared_phone_numbers = (organization) => {
    var _a;
    return (Array.from(new Set([
        ...((organization === null || organization === void 0 ? void 0 : organization.twilioNumber) ? [organization.twilioNumber] : []),
        ...((_a = organization === null || organization === void 0 ? void 0 : organization.twilioNumbers) !== null && _a !== void 0 ? _a : []).filter(n => !!n),
    ])));
    /**
     * The single place a FromPhoneRule's sender condition is evaluated, so further sender conditions can
     * be added to FromPhoneRuleUserCondition without migrating stored rules. A blank condition (unset,
     * or a tag list with no values) matches any sender.
     */
};
exports.organization_shared_phone_numbers = organization_shared_phone_numbers;
/**
 * The single place a FromPhoneRule's sender condition is evaluated, so further sender conditions can
 * be added to FromPhoneRuleUserCondition without migrating stored rules. A blank condition (unset,
 * or a tag list with no values) matches any sender.
 */
const from_phone_rule_user_condition_matches = (condition, user) => {
    var _a;
    var _b;
    const tags = condition === null || condition === void 0 ? void 0 : condition.tags;
    if (!((_a = tags === null || tags === void 0 ? void 0 : tags.values) === null || _a === void 0 ? void 0 : _a.length))
        return true;
    const userTags = (_b = user === null || user === void 0 ? void 0 : user.tags) !== null && _b !== void 0 ? _b : [];
    return (tags.qualifier === 'All Of'
        ? tags.values.every(t => userTags.includes(t))
        : tags.values.some(t => userTags.includes(t)));
};
exports.from_phone_rule_user_condition_matches = from_phone_rule_user_condition_matches;
const is_plain_object = (v) => (!!v && typeof v === 'object' && !Array.isArray(v));
/**
 * Whether `c` is a compound filter at EVERY depth: each node has exactly one key, `$and` / `$or` hold a
 * non-empty list of such nodes, and `condition` holds an object with exactly one field. This matters
 * because evaluate_conditional_logic treats any other node (an unrecognised key, `{}`, an empty `$and`)
 * as a match wherever it appears, so a malformed child would make the whole condition match everyone.
 * `{}` is not well-formed here: whether a blank condition means "match all" is the caller's decision.
 * Nesting deeper than COMPOUND_FILTER_MAX_DEPTH groups is refused, rather than left to overflow the stack.
 */
exports.COMPOUND_FILTER_MAX_DEPTH = 100;
const is_well_formed_compound_filter = (c, depth = 0) => {
    if (depth > exports.COMPOUND_FILTER_MAX_DEPTH)
        return false;
    if (!is_plain_object(c))
        return false;
    const keys = Object.keys(c);
    if (keys.length !== 1)
        return false;
    const [key] = keys;
    const value = c[key];
    if (key === '$and' || key === '$or') {
        return Array.isArray(value) && value.length > 0 && value.every(child => (0, exports.is_well_formed_compound_filter)(child, depth + 1));
    }
    if (key === 'condition') {
        return is_plain_object(value) && Object.keys(value).length === 1 && !!Object.keys(value)[0];
    }
    return false;
};
exports.is_well_formed_compound_filter = is_well_formed_compound_filter;
/**
 * Organization.fromPhoneRules, first match wins: the default From number for a new outbound SMS or
 * call, or undefined when no rule applies (the caller then keeps its own existing fallback order).
 *
 * A rule applies when its number is in `allowedNumbers`, its sender condition matches `user`, and its
 * patient condition matches `enduser`; a rule failing any of the three is skipped and evaluation
 * continues with the next. A blank patient condition matches any patient (including none); a set one
 * needs an enduser. A condition that is not a well-formed compound filter at every depth
 * (is_well_formed_compound_filter), or that cannot be evaluated, counts as no match rather than
 * matching everyone or throwing, so one malformed stored rule cannot redirect or break every send.
 * Save-time validation refuses the same shapes; this is the backstop for anything already stored.
 */
const resolve_from_phone_rule = ({ rules, user, enduser, allowedNumbers }) => {
    if (!(rules === null || rules === void 0 ? void 0 : rules.length))
        return undefined;
    for (const rule of rules) {
        try {
            if (!(rule === null || rule === void 0 ? void 0 : rule.phoneNumber))
                continue;
            if (!allowedNumbers.includes(rule.phoneNumber))
                continue;
            if (!(0, exports.from_phone_rule_user_condition_matches)(rule.userCondition, user))
                continue;
            const condition = rule.enduserCondition;
            // only unset and {} are blank; any other value ('', 0, false, an array) must be a well-formed filter
            const conditionIsBlank = condition === undefined || condition === null || (is_plain_object(condition) && (0, exports.object_is_empty)(condition));
            if (!conditionIsBlank) {
                if (!(0, exports.is_well_formed_compound_filter)(condition))
                    continue;
                if (!enduser)
                    continue;
                if (!(0, exports.evaluate_conditional_logic_for_enduser_fields)(enduser, condition))
                    continue;
            }
            return rule.phoneNumber;
        }
        catch (err) {
            continue;
        }
    }
    return undefined;
};
exports.resolve_from_phone_rule = resolve_from_phone_rule;
const string_matches_key_or_value = (value, match) => {
    if (typeof value === 'string') {
        return value === match;
    }
    if (Array.isArray(value)) {
        return value.find(v => (0, exports.string_matches_key_or_value)(v, match)) !== undefined;
    }
    if (value && typeof value === 'object') {
        for (const k in value) {
            if (k === match)
                return true;
            if ((0, exports.string_matches_key_or_value)(value[k], match))
                return true;
        }
    }
    return false;
};
exports.string_matches_key_or_value = string_matches_key_or_value;
// console.log(
//   'string match test case',
//   string_matches_key_or_value(
//     {
//       $and: [
//         {
//           condition: {
//             __upcomingEvents__: {
//               $gt: 0,
//             }
//           }
//         }
//       ]
//     }, 
//     UPCOMING_EVENT_COUNT_KEY,
//   )
// )
const getLocalTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
exports.getLocalTimezone = getLocalTimezone;
const YYYY_MM_DD_to_MM_DD_YYYY = (yyyyMmDd, delimiter = '-') => {
    if (!yyyyMmDd)
        return ''; // also handles null/undefined if provided mistakenly
    const [yyyy, mm, dd] = yyyyMmDd.split(delimiter);
    return `${mm}-${dd}-${yyyy}`;
};
exports.YYYY_MM_DD_to_MM_DD_YYYY = YYYY_MM_DD_to_MM_DD_YYYY;
const MM_DD_YYYY_to_YYYY_MM_DD = (MMDDYYYY, delimiter = '-') => {
    const [mm, dd, yyyy] = MMDDYYYY.split(delimiter);
    return `${yyyy}-${mm}-${dd}`;
};
exports.MM_DD_YYYY_to_YYYY_MM_DD = MM_DD_YYYY_to_YYYY_MM_DD;
const get_recent_engagement_date = (e) => {
    const dates = [];
    if (e.recentEventBookedAt) {
        dates.push(new Date(e.recentEventBookedAt).getTime());
    }
    if (e.recentFormSubmittedAt) {
        dates.push(new Date(e.recentFormSubmittedAt).getTime());
    }
    if (e.recentInboundCallAt) {
        dates.push(new Date(e.recentInboundCallAt).getTime());
    }
    if (e.recentInboundChatAt) {
        dates.push(new Date(e.recentInboundChatAt).getTime());
    }
    if (e.recentInboundSMSAt) {
        dates.push(new Date(e.recentInboundSMSAt).getTime());
    }
    if (e.recentInboundEmailAt) {
        dates.push(new Date(e.recentInboundEmailAt).getTime());
    }
    const max = dates.sort().pop();
    return max ? new Date(max) : undefined;
};
exports.get_recent_engagement_date = get_recent_engagement_date;
const get_recent_outbound_communication_date = (e) => {
    const dates = [];
    if (e.recentOutboundCallAt) {
        dates.push(new Date(e.recentOutboundCallAt).getTime());
    }
    if (e.recentOutboundChatAt) {
        dates.push(new Date(e.recentOutboundChatAt).getTime());
    }
    if (e.recentOutboundSMSAt) {
        dates.push(new Date(e.recentOutboundSMSAt).getTime());
    }
    if (e.recentOutboundEmailAt) {
        dates.push(new Date(e.recentOutboundEmailAt).getTime());
    }
    const max = dates.sort().pop();
    return max ? new Date(max) : undefined;
};
exports.get_recent_outbound_communication_date = get_recent_outbound_communication_date;
// https://www.w3schools.com/tags/ref_urlencode.ASP
// AWS provides = instead of % for some reason, so handle accoringly
const URIReplacements = {
    "=21": "!",
    "=22": "\"",
    "=23": "#",
    "=24": "$",
    "=25": "%",
    "=26": "&",
    "=27": "'",
    "=28": "(",
    "=29": ")",
    "=2A": "*",
    "=2B": "+",
    "=2C": ",",
    "=2D": "-",
    "=2E": ".",
    "=2F": "/",
    "=30": "0",
    "=31": "1",
    "=32": "2",
    "=33": "3",
    "=34": "4",
    "=35": "5",
    "=36": "6",
    "=37": "7",
    "=38": "8",
    "=39": "9",
    "=3A": ":",
    "=3B": ";",
    "=3C": "<",
    "=3D": "=",
    "=3E": ">",
    "=3F": "?",
    "=40": "@",
    "=41": "A",
    "=42": "B",
    "=43": "C",
    "=44": "D",
    "=45": "E",
    "=46": "F",
    "=47": "G",
    "=48": "H",
    "=49": "I",
    "=4A": "J",
    "=4B": "K",
    "=4C": "L",
    "=4D": "M",
    "=4E": "N",
    "=4F": "O",
    "=50": "P",
    "=51": "Q",
    "=52": "R",
    "=53": "S",
    "=54": "T",
    "=55": "U",
    "=56": "V",
    "=57": "W",
    "=58": "X",
    "=59": "Y",
    "=5A": "Z",
    "=5B": "[",
    "=5C": "\\",
    "=5D": "]",
    "=5E": "^",
    "=5F": "_",
    "=60": "`",
    "=61": "a",
    "=62": "b",
    "=63": "c",
    "=64": "d",
    "=65": "e",
    "=66": "f",
    "=67": "g",
    "=68": "h",
    "=69": "i",
    "=6A": "j",
    "=6B": "k",
    "=6C": "l",
    "=6D": "m",
    "=6E": "n",
    "=6F": "o",
    "=70": "p",
    "=71": "q",
    "=72": "r",
    "=73": "s",
    "=74": "t",
    "=75": "u",
    "=76": "v",
    "=77": "w",
    "=78": "x",
    "=79": "y",
    "=7A": "z",
    "=7B": "{",
    "=7C": "|",
    "=7D": "}",
    "=7E": "~",
    "=7F": "",
    "=80": "", //"€",
    "=E2=82=AC": "", //"€",
    "=81": "",
    "=82": "", //"‚",
    "=E2=80=9A": "", //"‚",
    "=83": "", //"ƒ",
    "=C6=92": "", //"ƒ",
    "=84": "", //"„",
    "=E2=80=9E": "", //"„",
    "=85": "", //"…",
    "=E2=80=A6": "", //"…",
    "=86": "", //"†",
    "=E2=80=A0": "", //"†",
    "=87": "", //"‡",
    "=E2=80=A1": "", //"‡",
    "=88": "", //"ˆ",
    "=CB=86": "", //"ˆ",
    "=89": "", //"‰",
    "=E2=80=B0": "", //"‰",
    "=8A": "", //"Š",
    "=C5=A0": "", //"Š",
    "=8B": "", //"‹",
    "=E2=80=B9": "", //"‹",
    "=8C": "", //"Œ",
    "=C5=92": "", //"Œ",
    "=8D": "",
    "=C5=8D": "",
    "=8E": "Ž",
    "=C5=BD": "Ž",
    "=8F": "",
    "=90": "",
    "=C2=90": "",
    "=91": "‘",
    "=E2=80=98": "‘",
    "=92": "’",
    "=E2=80=99": "’",
    "=93": "“",
    "=E2=80=9C": "“",
    "=94": "”",
    "=E2=80=9D": "”",
    "=95": "•",
    "=E2=80=A2": "•",
    "=96": "–",
    "=E2=80=93": "–",
    "=97": "—",
    "=E2=80=94": "—",
    "=98": "˜",
    "=CB=9C": "˜",
    "=99": "™",
    "=E2=84": "™",
    "=9A": "", // "š",
    "=C5=A1": "", // "š",
    "=9B": "", // "›",
    "=E2=80": "", // "›",
    "=9C": "", //"œ",
    "=C5=93": "", //"œ",
    "=9D": "", //"",
    "=9E": "", //"ž",
    "=C5=BE": "", //"ž",
    "=9F": "", //"Ÿ",
    "=C5=B8": "", //"Ÿ",
    "=A0": "",
    "=C2=A0": "",
    "=A1": "", //"¡",
    "=C2=A1": "", //"¡",
    "=A2": "", //"¢",
    "=C2=A2": "", //"¢",
    "=A3": "", //"£",
    "=C2=A3": "", //"£",
    "=A4": "", //"¤",
    "=C2=A4": "", //"¤",
    "=A5": "", //"¥",
    "=C2=A5": "", //"¥",
    "=A6": "", //"¦",
    "=C2=A6": "", //"¦",
    "=A7": "", //"§",
    "=C2=A7": "", //"§",
    "=A8": "", //"¨",
    "=C2=A8": "", //"¨",
    "=A9": "", //"©",
    "=C2=A9": "", //"©",
    "=AA": "", //"ª",
    "=C2=AA": "", //"ª",
    "=AB": "", //"«",
    "=C2=AB": "", //"«",
    "=AC": "", //"¬",
    "=C2=AC": "", //"¬",
    "=AD": "", //"­",
    "=C2=AD": "", //"­",
    "=AE": "", //"®",
    "=C2=AE": "", //"®",
    "=AF": "", //"¯",
    "=C2=AF": "", //"¯",
    "=B0": "", //"°",
    "=C2=B0": "", //"°",
    "=B1": "", //"±",
    "=C2=B1": "", //"±",
    "=B2": "", //"²",
    "=C2=B2": "", //"²",
    "=B3": "", //"³",
    "=C2=B3": "", //"³",
    "=B4": "", //"´",
    "=C2=B4": "", //"´",
    "=B5": "", //"µ",
    "=C2=B5": "", //"µ",
    "=B6": "", //"¶",
    "=C2=B6": "", //"¶",
    "=B7": "", //"·",
    "=C2=B7": "", //"·",
    "=B8": "", //"¸",
    "=C2=B8": "", //"¸",
    "=B9": "", //"¹",
    "=C2=B9": "", //"¹",
    "=BA": "", //"º",
    "=C2=BA": "", //"º",
    "=BB": "", //"»",
    "=C2=BB": "", //"»",
    "=BC": "", //"¼",
    "=C2=BC": "", //"¼",
    "=BD": "", //"½",
    "=C2=BD": "", //"½",
    "=BE": "", //"¾",
    "=C2=BE": "", //"¾",
    "=BF": "", //"¿",
    "=C2=BF": "", //"¿",
    "=C0": "", //"À",
    "=C3=80": "", //"À",
    "=C1": "", //"Á",
    "=C3=81": "", //"Á",
    "=C2": "", //"Â",
    "=C3=82": "", //"Â",
    "=C3": "", //"Ã",
    "=C3=83": "", //"Ã",
    "=C4": "", //"Ä",
    "=C3=84": "", //"Ä",
    "=C5": "", //"Å",
    "=C3=85": "", //"Å",
    "=C6": "", //"Æ",
    "=C3=86": "", //"Æ",
    "=C7": "", //"Ç",
    "=C3=87": "", //"Ç",
    "=C8": "", //"È",
    "=C3=88": "", //"È",
    "=C9": "", //"É",
    "=C3=89": "", //"É",
    "=CA": "", //"Ê",
    "=C3=8A": "", //"Ê",
    "=CB": "", //"Ë",
    "=C3=8B": "", //"Ë",
    "=CC": "", //"Ì",
    "=C3=8C": "", //"Ì",
    "=CD": "", //"Í",
    "=C3=8D": "", //"Í",
    "=CE": "", //"Î",
    "=C3=8E": "", //"Î",
    "=CF": "", //"Ï",
    "=C3=8F": "", //"Ï",
    "=D0": "", //"Ð",
    "=C3=90": "", //"Ð",
    "=D1": "", //"Ñ",
    "=C3=91": "", //"Ñ",
    "=D2": "", //"Ò",
    "=C3=92": "", //"Ò",
    "=D3": "", //"Ó",
    "=C3=93": "", //"Ó",
    "=D4": "", //"Ô",
    "=C3=94": "", //"Ô",
    "=D5": "", //"Õ",
    "=C3=95": "", //"Õ",
    "=D6": "", //"Ö",
    "=C3=96": "", //"Ö",
    "=D7": "", //"×",
    "=C3=97": "", //"×",
    "=D8": "", //"Ø",
    "=C3=98": "", //"Ø",
    "=D9": "", //"Ù",
    "=C3=99": "", //"Ù",
    "=DA": "", //"Ú",
    "=C3=9A": "", //"Ú",
    "=DB": "", //"Û",
    "=C3=9B": "", //"Û",
    "=DC": "", //"Ü",
    "=C3=9C": "", //"Ü",
    "=DD": "", //"Ý",
    "=C3=9D": "", //"Ý",
    "=DE": "", //"Þ",
    "=C3=9E": "", //"Þ",
    "=DF": "", //"ß",
    "=C3=9F": "", //"ß",
    "=E0": "", //"à",
    "=C3=A0": "", //"à",
    "=E1": "", //"á",
    "=C3=A1": "", //"á",
    "=E2": "", //"â",
    "=C3=A2": "", //"â",
    "=E3": "", //"ã",
    "=C3=A3": "", //"ã",
    "=E4": "", //"ä",
    "=C3=A4": "", //"ä",
    "=E5": "", //"å",
    "=C3=A5": "", //"å",
    "=E6": "", //"æ",
    "=C3=A6": "", //"æ",
    "=E7": "", //"ç",
    "=C3=A7": "", //"ç",
    "=E8": "", //"è",
    "=C3=A8": "", //"è",
    "=E9": "", //"é",
    "=C3=A9": "", //"é",
    "=EA": "", //"ê",
    "=C3=AA": "", //"ê",
    "=EB": "", //"ë",
    "=C3=AB": "", //"ë",
    "=EC": "", //"ì",
    "=C3=AC": "", //"ì",
    "=ED": "", //"í",
    "=C3=AD": "", //"í",
    "=EE": "", //"î",
    "=C3=AE": "", //"î",
    "=EF": "", //"ï",
    "=C3=AF": "", //"ï",
    "=F0": "", //"ð",
    "=C3=B0": "", //"ð",
    "=F1": "", //"ñ",
    "=C3=B1": "", //"ñ",
    "=F2": "", //"ò",
    "=C3=B2": "", //"ò",
    "=F3": "", //"ó",
    "=C3=B3": "", //"ó",
    "=F4": "", //"ô",
    "=C3=B4": "", //"ô",
    "=F5": "", //"õ",
    "=C3=B5": "", //"õ",
    "=F6": "", //"ö",
    "=C3=B6": "", //"ö",
    "=F7": "", //"÷",
    "=C3=B7": "", //"÷",
    "=F8": "", //"ø",
    "=C3=B8": "", //"ø",
    "=F9": "", //"ù",
    "=C3=B9": "", //"ù",
    "=FA": "", //"ú",
    "=C3=BA": "", //"ú",
    "=FB": "", //"û",
    "=C3=BB": "", //"û",
    "=FC": "", //"ü",
    "=C3=BC": "", //"ü",
    "=FD": "", //"ý",
    "=C3=BD": "", //"ý",
    "=FE": "", //"þ",
    "=C3=BE": "", //"þ",
    "=FF": "", //"ÿ",
    "=C3=BF": "", // "ÿ"
};
// raw quoted-printable decoder - display code must go through decode_email_for_display instead,
// which only applies this to inbound bodies (outbound bodies are never QP encoded)
const URIDecodeEmail = (content, verbose) => (content
    .replace(/=\s/gi, '')
    .replaceAll("\r\n", '')
    .replace(/=21|=3D|=22|=23|=24|=25|=26|=27|=28|=29|=2A|=2B|=2C|=2D|=2E|=2F|=30|=31|=32|=33|=34|=35|=36|=37|=38|=39|=3A|=3B|=3C|=3E|=3F|=40|=41|=42|=43|=44|=45|=46|=47|=48|=49|=4A|=4B|=4C|=4D|=4E|=4F|=50|=51|=52|=53|=54|=55|=56|=57|=58|=59|=5A|=5B|=5C|=5D|=5E|=5F|=60|=61|=62|=63|=64|=65|=66|=67|=68|=69|=6A|=6B|=6C|=6D|=6E|=6F|=70|=71|=72|=73|=74|=75|=76|=77|=78|=79|=7A|=7B|=7C|=7D|=7E|=7F|=80|=E2=82=AC|=81|=82|=E2=80=9A|=83|=C6=92|=84|=E2=80=9E|=85|=E2=80=A6|=86|=E2=80=A0|=87|=E2=80=A1|=88|=CB=86|=89|=E2=80=B0|=8A|=C5=A0|=8B|=E2=80=B9|=8C|=C5=92|=8D|=C5=8D|=8E|=C5=BD|=8F|=90|=C2=90|=91|=E2=80=98|=92|=E2=80=99|=93|=E2=80=9C|=94|=E2=80=9D|=95|=E2=80=A2|=96|=E2=80=93|=97|=E2=80=94|=98|=CB=9C|=99|=E2=84|=9A|=C5=A1|=9B|=E2=80|=9C|=C5=93|=9D|=9E|=C5=BE|=9F|=C5=B8|=A0|=C2=A0|=A1|=C2=A1|=A2|=C2=A2|=A3|=C2=A3|=A4|=C2=A4|=A5|=C2=A5|=A6|=C2=A6|=A7|=C2=A7|=A8|=C2=A8|=A9|=C2=A9|=AA|=C2=AA|=AB|=C2=AB|=AC|=C2=AC|=AD|=C2=AD|=AE|=C2=AE|=AF|=C2=AF|=B0|=C2=B0|=B1|=C2=B1|=B2|=C2=B2|=B3|=C2=B3|=B4|=C2=B4|=B5|=C2=B5|=B6|=C2=B6|=B7|=C2=B7|=B8|=C2=B8|=B9|=C2=B9|=BA|=C2=BA|=BB|=C2=BB|=BC|=C2=BC|=BD|=C2=BD|=BE|=C2=BE|=BF|=C2=BF|=C0|=C3=80|=C1|=C3=81|=C2|=C3=82|=C3|=C3=83|=C4|=C3=84|=C5|=C3=85|=C6|=C3=86|=C7|=C3=87|=C8|=C3=88|=C9|=C3=89|=CA|=C3=8A|=CB|=C3=8B|=CC|=C3=8C|=CD|=C3=8D|=CE|=C3=8E|=CF|=C3=8F|=D0|=C3=90|=D1|=C3=91|=D2|=C3=92|=D3|=C3=93|=D4|=C3=94|=D5|=C3=95|=D6|=C3=96|=D7|=C3=97|=D8|=C3=98|=D9|=C3=99|=DA|=C3=9A|=DB|=C3=9B|=DC|=C3=9C|=DD|=C3=9D|=DE|=C3=9E|=DF|=C3=9F|=E0|=C3=A0|=E1|=C3=A1|=E2|=C3=A2|=E3|=C3=A3|=E4|=C3=A4|=E5|=C3=A5|=E6|=C3=A6|=E7|=C3=A7|=E8|=C3=A8|=E9|=C3=A9|=EA|=C3=AA|=EB|=C3=AB|=EC|=C3=AC|=ED|=C3=AD|=EE|=C3=AE|=EF|=C3=AF|=F0|=C3=B0|=F1|=C3=B1|=F2|=C3=B2|=F3|=C3=B3|=F4|=C3=B4|=F5|=C3=B5|=F6|=C3=B6|=F7|=C3=B7|=F8|=C3=B8|=F9|=C3=B9|=FA|=C3=BA|=FB|=C3=BB|=FC|=C3=BC|=FD|=C3=BD|=FE|=C3=BE|=FF|=C3=BF/gi, (k, ...v) => {
    // verbose 
    //   ? console.log(k, v[1]?.substring(v[0] - 8, v[0] + 8)) 
    //   : undefined,
    var _a;
    // const [i, s] = v
    // const match = s.substring(i, i + k.length) // match just equals k when used this way, but can -/+ to see longer string
    const toReturn = (_a = URIReplacements[k]) !== null && _a !== void 0 ? _a : k;
    // if (i > 3700 && i < 4000) {
    //   if (verbose) { console.log(s.substring(i - 25, i + k.length + 25).replace(k, '=')) }
    //   return match
    // }
    return toReturn;
}));
exports.URIDecodeEmail = URIDecodeEmail;
/* Outbound email bodies are stored exactly as handed to the mail provider (worker/app.js
   handleOutgoingEmail persists message.htmlmessage verbatim; SES/Gmail/Outlook/Paubox apply
   their own transfer encoding), so they are never quoted-printable encoded. Only inbound MIME
   bodies, parsed by worker/modules/email_parser.js, can be. Decoding an outbound body corrupts
   it: `?id=500044` -> `?idP0044`, `&sid=3El` -> `&sid>l`. */
const decode_email_for_display = (content, { inbound }) => (inbound === true ? (0, exports.URIDecodeEmail)(content) : content);
exports.decode_email_for_display = decode_email_for_display;
const mfa_is_enabled = (u) => {
    var _a, _b;
    return (!!((_a = u === null || u === void 0 ? void 0 : u.mfa) === null || _a === void 0 ? void 0 : _a.email) || !!((_b = u === null || u === void 0 ? void 0 : u.mfa) === null || _b === void 0 ? void 0 : _b.authenticator));
};
exports.mfa_is_enabled = mfa_is_enabled;
const get_next_reminder_timestamp = ({ startTimeInMS, reminders: _reminders, attendees = [] }) => {
    let reminders = _reminders || [];
    // don't process add-to-journey reminders unless at least 1 enduser is attending
    try {
        reminders = reminders.filter(r => attendees.filter(a => a.type === 'enduser').length > 0
            || (r.type !== 'add-to-journey'));
    }
    catch (err) {
        console.error(err);
    }
    const pending = reminders === null || reminders === void 0 ? void 0 : reminders.filter(r => !r.didRemind);
    if (!(pending === null || pending === void 0 ? void 0 : pending.length))
        return -1;
    const maxMsBeforeStartTime = Math.max(...pending.map(p => p.msBeforeStartTime));
    return startTimeInMS - maxMsBeforeStartTime;
};
exports.get_next_reminder_timestamp = get_next_reminder_timestamp;
const capture_is_supported = () => {
    try {
        return document.createElement('input').capture !== undefined;
    }
    catch (err) {
        console.error(err);
        return false;
    }
};
exports.capture_is_supported = capture_is_supported;
const batch_array = (array, size) => {
    const batches = [];
    for (let i = 0; i < Math.ceil(array.length / size); i++) {
        const batch = [];
        for (let j = i * size; j < (i + 1) * size; j++) {
            if (j >= array.length)
                break;
            batch.push(array[j]);
        }
        batches.push(batch);
    }
    return batches;
};
exports.batch_array = batch_array;
const calculate_form_scoring = ({ response, form, }) => {
    var _a, _b;
    if (!((_a = form.scoring) === null || _a === void 0 ? void 0 : _a.length))
        return;
    const scores = {};
    for (const scoreCondition of form.scoring) {
        const r = (_b = response.responses) === null || _b === void 0 ? void 0 : _b.find(r => r.fieldId === scoreCondition.fieldId
            && (r.answer.type !== 'multiple_choice'
                || (Array.isArray(r.answer.value)
                    && typeof scoreCondition.response === 'string'
                    && r.answer.value.includes(scoreCondition.response))));
        if (!r)
            continue;
        if (scores[scoreCondition.title] === undefined) {
            scores[scoreCondition.title] = 0;
        }
        if (r.answer.type === 'multiple_choice' && typeof scoreCondition.score === 'number') {
            scores[scoreCondition.title] += scoreCondition.score;
        }
        else if (typeof r.answer.value === 'number') {
            scores[scoreCondition.title] += r.answer.value;
        }
    }
    if ((0, exports.object_is_empty)(scores))
        return;
    const scoresList = [];
    for (const title in scores) {
        scoresList.push({
            title,
            value: scores[title]
        });
    }
    return scoresList;
};
exports.calculate_form_scoring = calculate_form_scoring;
// don't change order without updating responses_satisfy_conditions calculations
exports.FORM_LOGIC_CALCULATED_FIELDS = ['Calculated: BMI', 'Calculated: Age', 'Calculated: Score', 'Gender', 'State'];
exports.FORM_LOGIC_URL_PARAMETER = 'URL Logic Parameter';
const calculate_bmi = (e) => {
    var _a, _b, _d, _e;
    const height = typeof ((_a = e.height) === null || _a === void 0 ? void 0 : _a.value) === 'number' ? e.height.value : parseInt(((_b = e.height) === null || _b === void 0 ? void 0 : _b.value) || '0');
    const weight = typeof ((_d = e.weight) === null || _d === void 0 ? void 0 : _d.value) === 'number' ? e.weight.value : parseInt(((_e = e.weight) === null || _e === void 0 ? void 0 : _e.value) || '0');
    if (!height)
        return -1;
    if (!weight)
        return -1;
    return (703 * weight / (height * height));
};
exports.calculate_bmi = calculate_bmi;
const calculate_bmi_from_responses = (responses) => {
    var _a, _b, _d, _e;
    // Find height from intake fields
    const h = (((_a = responses.find(r => r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Height')) === null || _a === void 0 ? void 0 : _a.answer)
        || ((_b = responses.find(r => r.answer.type === 'Height' && r.answer.value && r.computedValueKey === 'Height')) === null || _b === void 0 ? void 0 : _b.answer));
    const height = (((h === null || h === void 0 ? void 0 : h.type) === 'number' && h.value)
        ? h.value
        : ((h === null || h === void 0 ? void 0 : h.type) === 'Height' && typeof ((_d = h.value) === null || _d === void 0 ? void 0 : _d.feet) === 'number')
            ? h.value.feet * 12 + (h.value.inches || 0)
            : undefined);
    // Find weight from intake fields
    const w = (_e = responses.find(r => r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Weight')) === null || _e === void 0 ? void 0 : _e.answer;
    const weight = (w === null || w === void 0 ? void 0 : w.type) === 'number' && w.value ? w.value : undefined;
    if (!(height && weight))
        return undefined;
    return 703 * weight / (height * height);
};
exports.calculate_bmi_from_responses = calculate_bmi_from_responses;
const evaluate_response_equals = (answer, comparison) => {
    var _a, _b, _d, _e, _f, _g;
    if (answer.type === 'Database Select' && ((_a = answer.value) === null || _a === void 0 ? void 0 : _a.length)) {
        return (!!answer.value.find(v => (v === null || v === void 0 ? void 0 : v.text) === comparison));
    }
    if (answer.type === 'Insurance') {
        return ((_b = answer.value) === null || _b === void 0 ? void 0 : _b.payerName) === comparison;
    }
    if (answer.type === 'Address') {
        return (comparison === ((_d = answer.value) === null || _d === void 0 ? void 0 : _d.state)
            || comparison === ((_e = answer.value) === null || _e === void 0 ? void 0 : _e.zipCode)
            || comparison === ((_f = answer.value) === null || _f === void 0 ? void 0 : _f.city));
    }
    if (answer.type === 'number' && typeof comparison === 'string') {
        return comparison === ((_g = answer.value) === null || _g === void 0 ? void 0 : _g.toString());
    }
    return (Array.isArray(answer.value)
        ? answer.value.includes(comparison)
        : answer.value === comparison);
};
// keep consistent with convert_form_logic_to_filter logic in analytics.ts
const responses_satisfy_conditions = (responses, conditions, options) => {
    var _a, _b;
    const key = Object.keys(conditions)[0]; // string is form id
    if (key === '$and') {
        const andConditions = conditions[key];
        for (const c of andConditions) {
            if (!(0, exports.responses_satisfy_conditions)(responses, c, options)) {
                return false;
            }
        }
        return true;
    }
    else if (key === '$or') {
        const orConditions = conditions[key];
        for (const c of orConditions) {
            if ((0, exports.responses_satisfy_conditions)(responses, c, options)) {
                return true;
            }
        }
        return false;
    }
    else if (key === 'condition') {
        const fieldIdOrCalculated = Object.keys(conditions[key])[0];
        const answer = (fieldIdOrCalculated === exports.FORM_LOGIC_CALCULATED_FIELDS[0] // bmi
            ? (() => {
                var _a, _b, _d, _e;
                const h = (((_a = responses.find(r => r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Height')) === null || _a === void 0 ? void 0 : _a.answer)
                    || ((_b = responses.find(r => r.answer.type === 'Height' && r.answer.value && r.computedValueKey === 'Height')) === null || _b === void 0 ? void 0 : _b.answer));
                const w = (_d = responses.find(r => r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Weight')) === null || _d === void 0 ? void 0 : _d.answer;
                const height = (((h === null || h === void 0 ? void 0 : h.type) === 'number' && h.value)
                    ? h.value
                    : ((h === null || h === void 0 ? void 0 : h.type) === 'Height' && typeof ((_e = h.value) === null || _e === void 0 ? void 0 : _e.feet) === 'number')
                        ? h.value.feet * 12 + (h.value.inches || 0)
                        : undefined);
                const weight = (w === null || w === void 0 ? void 0 : w.type) === 'number' && w.value ? w === null || w === void 0 ? void 0 : w.value : undefined;
                if (!(height && weight))
                    return undefined;
                const BMI = {
                    type: 'number',
                    value: 703 * weight / (height * height)
                };
                return BMI;
            })()
            : fieldIdOrCalculated === exports.FORM_LOGIC_CALCULATED_FIELDS[1] // age
                ? (() => {
                    var _a, _b, _d;
                    const dob = (options === null || options === void 0 ? void 0 : options.dateOfBirth) || ((_d = (_b = (_a = responses.find(r => r.answer.type === 'dateString' && r.answer.value && r.computedValueKey === 'Date of Birth')) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.toString());
                    if (!dob)
                        return undefined;
                    try {
                        const age = (0, exports.age_for_dob_mmddyyyy)(dob);
                        if (typeof age !== 'number')
                            return undefined;
                        const Age = {
                            type: 'number',
                            value: age
                        };
                        return Age;
                    }
                    catch (err) {
                        console.error(err);
                    }
                })()
                : fieldIdOrCalculated === exports.FORM_LOGIC_CALCULATED_FIELDS[2] // score
                    ? (() => {
                        const form = options === null || options === void 0 ? void 0 : options.form;
                        if (!form)
                            return undefined;
                        const scores = (0, exports.calculate_form_scoring)({ response: { responses: options.activeResponses || responses }, form });
                        if (!(scores === null || scores === void 0 ? void 0 : scores.length))
                            return;
                        const Score = {
                            type: 'number',
                            value: scores[0].value,
                        };
                        return Score;
                    })()
                    : fieldIdOrCalculated === exports.FORM_LOGIC_CALCULATED_FIELDS[3] // gender
                        ? (() => {
                            var _a, _b, _d;
                            const gender = (((_d = // responses should be priority, in case they're being used to change gender
                            (_b = (_a = responses.find(r => (r.answer.type === 'Dropdown' || r.answer.type === 'multiple_choice') && r.computedValueKey === 'Gender')) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d[0])
                                || (options === null || options === void 0 ? void 0 : options.gender));
                            const Gender = {
                                type: 'string',
                                value: gender || '',
                            };
                            return Gender;
                        })()
                        : fieldIdOrCalculated === exports.FORM_LOGIC_CALCULATED_FIELDS[4] // state
                            ? (() => {
                                var _a, _b, _d;
                                const state = (((_d = (_b = (_a = responses.find(r => r.answer.type === 'Address' && r.computedValueKey === 'State')) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state)
                                    || (options === null || options === void 0 ? void 0 : options.state));
                                const State = {
                                    type: 'string',
                                    value: state || '',
                                };
                                return State;
                            })()
                            : fieldIdOrCalculated === exports.FORM_LOGIC_URL_PARAMETER
                                ? { type: 'string', value: (options === null || options === void 0 ? void 0 : options.urlLogicValue) || '' }
                                : (_a = responses.find(r => r.fieldId === fieldIdOrCalculated)) === null || _a === void 0 ? void 0 : _a.answer);
        if (!answer)
            return false;
        const comparison = conditions[key][fieldIdOrCalculated];
        if (typeof comparison === 'string') {
            return evaluate_response_equals(answer, comparison);
        }
        else {
            const condition = Object.keys(comparison)[0];
            const conditionValue = comparison[condition];
            if (condition === "$ne") {
                return !evaluate_response_equals(answer, conditionValue);
            }
            if (condition === '$lt' || condition === '$gt') {
                if (conditionValue === '$now') {
                    if (answer.type === 'date' && answer.value) {
                        const number = Date.now();
                        const answerNumber = new Date(answer.value).getTime();
                        if (condition === '$lt') {
                            return answerNumber < number;
                        }
                        if (condition === '$gt') {
                            return answerNumber > number;
                        }
                    }
                    if (answer.type === 'dateString' && answer.value) {
                        const number = new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)((0, exports.mm_dd_yyyy)(new Date()))).getTime();
                        const answerNumber = new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)(answer.value)).getTime();
                        if (condition === '$lt') {
                            return answerNumber < number;
                        }
                        if (condition === '$gt') {
                            return answerNumber > number;
                        }
                    }
                }
                // parseFloat, not parseInt: a Number question can be answered with a decimal, so a decimal threshold
                // ("10.5") must compare as written. The age, BMI and upcoming-event evaluators above deliberately keep
                // parseInt - those values are whole numbers by definition.
                const number = parseFloat(conditionValue);
                const answerNumber = ((answer.type === 'date' && answer.value)
                    ? new Date(answer.value).getTime()
                    : (answer.type === 'dateString' && answer.value)
                        ? new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)(answer.value)).getTime()
                        : answer.value);
                if (isNaN(number))
                    return false;
                if (typeof answerNumber !== 'number')
                    return false;
                if (condition === '$lt') {
                    return answerNumber < number;
                }
                if (condition === '$gt') {
                    return answerNumber > number;
                }
            }
            else if (condition === '$exists') {
                return (answer.value !== undefined
                    && answer.value !== null
                    && answer.value !== ''
                    && !(Array.isArray(answer.value) && answer.value.length === 0)) === conditionValue;
            }
            else if (condition === '$contains' || condition === '$doesNotContain') {
                if (answer.value === undefined || answer.value === null || answer.value === '') {
                    return condition === '$doesNotContain'; // empty responses cannot contain anything
                }
                if (answer.type === 'Database Select' && ((_b = answer.value) === null || _b === void 0 ? void 0 : _b.length)) {
                    const contains = !!answer.value.find(v => { var _a; return (_a = v.text) === null || _a === void 0 ? void 0 : _a.includes(conditionValue); });
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
                if (Array.isArray(answer.value)) {
                    const contains = answer.value.find(v => typeof v === 'string' && v.includes(conditionValue));
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
                if (typeof answer.value === 'string') {
                    const contains = answer.value.includes(conditionValue);
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
            }
        }
    }
    return true;
};
exports.responses_satisfy_conditions = responses_satisfy_conditions;
const weighted_round_robin = ({ assignments: _assignments, users: _users }) => {
    if (!_users.length) {
        return { selected: undefined };
    }
    if (_users.length === 1) {
        return { selected: _users[0].id };
    }
    // ensure default value set (5) with max of 10
    const users = _users.map(u => ({
        id: u.id,
        ticketAssignmentPriority: Math.min(u.ticketAssignmentPriority || 5, 10),
    }));
    const windowSize = users.reduce((t, u) => t + u.ticketAssignmentPriority, 0);
    // descending, with newest timestamp at [0], oldest timestamp at [assignments.length - 1]
    const assignments = ([..._assignments] // sort a deep copy to defend against bad input 
        .sort((a1, a2) => a2.timestamp - a1.timestamp)
        .filter((a, i) => users.find(u => u.id === a.userId) && i < windowSize - 1) // pigeonhole to ensure 1 available user
    );
    const capacityForUser = {};
    for (const user of users) {
        capacityForUser[user.id] = user.ticketAssignmentPriority;
    }
    for (const a of assignments) {
        if (!capacityForUser[a.userId])
            continue;
        capacityForUser[a.userId] -= 1;
    }
    // find user with capacity who has gone the longest without a ticket assignment
    const delayScores = {};
    for (let i = 0; i < users.length; i++) {
        const delayIndex = assignments.findIndex(a => a.userId === users[i].id);
        delayScores[users[i].id] = delayIndex === -1 ? assignments.length : delayIndex;
    }
    const usersSorted = [...users].sort((u1, u2) => delayScores[u2.id] - delayScores[u1.id]);
    for (const user of usersSorted) {
        if (capacityForUser[user.id] !== undefined && capacityForUser[user.id] > 0) {
            return { selected: user.id };
        }
    }
    // for (let i = assignments.length -1; i >= 0; i--) {
    //   const a = assignments[i]
    //   const user = users.find(u => u.id === a.userId)
    //   if (!user) { continue }
    //   if (capacityForUser[user.id] !== undefined && capacityForUser[user.id] > 0) { 
    //     return { selected: user.id }
    //   }
    //   // return { selected: user.id }
    // }
    return { selected: undefined };
};
exports.weighted_round_robin = weighted_round_robin;
// The "Relationship to Policy Owner" list an Insurance question offers, and the relationship that is
// in effect before the patient touches the selector (CU-1dfjxwuyxmg).
//
// Shared on purpose. FOUR places need the same answer and used to hard-code 'Self' in three of them:
//   - the selector's options and displayed value, and the gate revealing Policy Owner Details
//     (InsuranceInput, react/components/src/Forms/inputs.tsx)
//   - the relationship stamped onto every write the Insurance input emits
//     (forms.tsx and forms.v2.tsx, which wrap onChange with `relationship: v?.relationship || ...`)
//   - the validation deciding whether the Policy Owner fields are required
//     (validateBasicField, react/components/src/Forms/hooks.tsx)
// If they disagree, the screen shows Spouse while the submitted answer says Self and the required
// owner details are never enforced. One derived default keeps all four honest.
//
// `settings.insuranceRelationships` restricts the list. It is a DISPLAY rule only: a submitted
// relationship is still validated against the full enum, so a stale tab or an API writer can still
// send an excluded value. An absent key, an empty list, a non-list, or a list whose every entry is
// unknown all fall back to the full list — never to an empty one, which would make a required
// question unanswerable.
//
// On a Canvas question the configured list is intersected with the Canvas subset, so every value the
// patient can pick keeps an INSURANCE_RELATIONSHIPS_CANVAS_MAPPING entry.
//
// Ordering and default:
//   - a configured list renders in the order the admin entered it and defaults to its FIRST entry,
//     so an admin who puts Spouse first gets Spouse (and Policy Owner Details open immediately).
//   - a field with no usable configured list keeps the long-standing alphabetical sort and defaults
//     to 'Self' — NOT to the first rendered option, which would be 'Cadaver Donor' and would change
//     the default on every Insurance question that exists today.
//
// Note that INSURANCE_RELATIONSHIPS and INSURANCE_RELATIONSHIPS_ALPHABETICAL are the SAME array
// object and .sort() mutates, so the fallback sorts a copy.
const insurance_relationships_for_field = (field) => {
    var _a, _b, _d;
    const allowed = ((((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.billingProvider) === constants_1.CANVAS_TITLE || ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.CANVAS_TITLE)
        ? constants_1.INSURANCE_RELATIONSHIPS_CANVAS
        : constants_1.INSURANCE_RELATIONSHIPS);
    const configured = (_d = field === null || field === void 0 ? void 0 : field.settings) === null || _d === void 0 ? void 0 : _d.insuranceRelationships;
    const selected = Array.from(new Set((Array.isArray(configured) ? configured : [])
        .filter(r => allowed.includes(r))));
    if (selected.length > 0) {
        return { options: selected, defaultRelationship: selected[0] };
    }
    const options = [...allowed].sort((x, y) => x.localeCompare(y));
    // `includes` rather than a bare 'Self': the default has to be one of the options, or the MUI
    // Select renders blank. Self is in both lists today, so this changes nothing — it only keeps the
    // invariant if INSURANCE_RELATIONSHIPS_CANVAS_MAPPING ever loses its Self entry.
    return {
        options,
        defaultRelationship: options.includes('Self') ? 'Self' : options[0],
    };
};
exports.insurance_relationships_for_field = insurance_relationships_for_field;
const validate_insurance_for_eligibility = (enduser) => {
    var _a, _b, _d;
    if (!enduser.insurance) {
        return "Insurance not set";
    }
    if (!enduser.insurance.payerName) {
        return "Payer name not set";
    }
    if (!enduser.insurance.payerId) {
        return "Payer id not set";
    }
    if (!enduser.insurance.memberId) {
        return "Member id not set";
    }
    if (!enduser.insurance.relationship) {
        return "Subscriber relationship not set";
    }
    if (enduser.insurance.relationship !== 'Self') {
        if (!((_a = enduser.insurance.relationshipDetails) === null || _a === void 0 ? void 0 : _a.fname)) {
            return "Subscriber first name not set";
        }
        if (!((_b = enduser.insurance.relationshipDetails) === null || _b === void 0 ? void 0 : _b.lname)) {
            return "Subscriber last name not set";
        }
        if (!((_d = enduser.insurance.relationshipDetails) === null || _d === void 0 ? void 0 : _d.gender)) {
            return "Subscriber gender not set";
        }
    }
};
exports.validate_insurance_for_eligibility = validate_insurance_for_eligibility;
const validate_organization_for_candid = (organization) => {
    var _a, _b, _d, _e, _f;
    if (!organization)
        return "Organization is required";
    if (!organization.billingOrganizationName)
        return "Billing organization name is required";
    if (!organization.billingOrganizationNPI)
        return "Billing organization NPI is required";
    if (!organization.billingOrganizationTaxId)
        return "Billing organization Tax ID is required";
    if (!((_a = organization.billingOrganizationAddress) === null || _a === void 0 ? void 0 : _a.lineOne))
        return "Billing organization address is required (Line One)";
    if (!((_b = organization.billingOrganizationAddress) === null || _b === void 0 ? void 0 : _b.city))
        return "Billing organization address is required (City)";
    if (!((_d = organization.billingOrganizationAddress) === null || _d === void 0 ? void 0 : _d.state))
        return "Billing organization address is required (State)";
    if (!((_e = organization.billingOrganizationAddress) === null || _e === void 0 ? void 0 : _e.zipCode))
        return "Billing organization address is required (ZIP)";
    if (!((_f = organization.billingOrganizationAddress) === null || _f === void 0 ? void 0 : _f.zipPlusFour))
        return "Billing organization address is required (ZIP+4)";
};
exports.validate_organization_for_candid = validate_organization_for_candid;
const validate_provider_for_candid = (user) => {
    if (!user)
        return "User is required";
    if (!user.fname)
        return "User first name is required";
    if (!user.lname)
        return "User last name is required";
    if (!user.NPI)
        return "User NPI is required";
};
exports.validate_provider_for_candid = validate_provider_for_candid;
const validate_enduser_for_candid = (enduser) => {
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.dateOfBirth || !constants_1.MM_DD_YYYY_REGEX.test(enduser.dateOfBirth))
        return "Date of birth is required in MM-DD-YYYY format";
    if (!enduser.gender)
        return "Gender is required";
    if (!enduser.addressLineOne)
        return "Address is required (Line One)";
    if (!enduser.city)
        return "Address is required (City)";
    if (!enduser.state)
        return "Address is required (State)";
    if (!enduser.zipCode)
        return "Address is required (ZIP)";
};
exports.validate_enduser_for_candid = validate_enduser_for_candid;
const json_error_string = (s) => {
    try {
        return JSON.stringify(JSON.parse(s), null, 2);
    }
    catch (err) {
        return s;
    }
};
exports.json_error_string = json_error_string;
const validate_enduser_for_smart_meter = (enduser) => {
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.addressLineOne)
        return "Address is required (Line One)";
    if (!enduser.city)
        return "Address is required (City)";
    if (!enduser.state)
        return "Address is required (State)";
    if (!enduser.zipCode)
        return "Address is required (ZIP)";
};
exports.validate_enduser_for_smart_meter = validate_enduser_for_smart_meter;
const validate_enduser_for_dose_spot = (enduser) => {
    var _a, _b;
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.gender)
        return "Gender is required";
    if (!enduser.dateOfBirth)
        return "Date of Birth is required";
    if (!enduser.addressLineOne)
        return "Address is required (Line One)";
    if (!enduser.city)
        return "Address is required (City)";
    if (!enduser.state)
        return "Address is required (State)";
    if (!enduser.zipCode)
        return "Address is required (ZIP)";
    if (!enduser.phone)
        return "Phone is required";
    const age = (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
    if (typeof age === 'number' && age < 19) {
        if (!((_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value))
            return "Height is required for patients under 19";
        if (!((_b = enduser.weight) === null || _b === void 0 ? void 0 : _b.value))
            return "Weight is required for patients under 19";
    }
};
exports.validate_enduser_for_dose_spot = validate_enduser_for_dose_spot;
const validate_enduser_for_script_sure = (enduser) => {
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.gender)
        return "Gender is required";
    if (!enduser.dateOfBirth)
        return "Date of Birth is required";
    if (!enduser.addressLineOne)
        return "Address is required (Line One)";
    if (!enduser.city)
        return "Address is required (City)";
    if (!enduser.state)
        return "Address is required (State)";
    if (!enduser.zipCode)
        return "Address is required (ZIP)";
    if (!enduser.phone)
        return "Phone is required";
};
exports.validate_enduser_for_script_sure = validate_enduser_for_script_sure;
/**
 * VITL rejects a request as a whole when any required field is missing or malformed, and saves nothing.
 * So every required field is checked here BEFORE the request is built, and every problem is reported at
 * once — a caller who is missing three fields should not have to push three times to discover that.
 *
 * Returns undefined when the enduser is pushable, otherwise a message naming the offending fields.
 * Shared by the webapp (to disable the push button and explain why) and the API (the authoritative check).
 */
const VITL_EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const validate_enduser_for_vitl = (enduser) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k;
    if (!enduser)
        return "Enduser is required";
    const missing = [];
    if (!((_a = enduser.fname) === null || _a === void 0 ? void 0 : _a.trim()))
        missing.push("First Name");
    if (!((_b = enduser.lname) === null || _b === void 0 ? void 0 : _b.trim()))
        missing.push("Last Name");
    if (!((_d = enduser.email) === null || _d === void 0 ? void 0 : _d.trim()))
        missing.push("Email");
    if (!((_e = enduser.phone) === null || _e === void 0 ? void 0 : _e.trim()))
        missing.push("Phone");
    if (!((_f = enduser.addressLineOne) === null || _f === void 0 ? void 0 : _f.trim()))
        missing.push("Address (Line One)");
    if (!((_g = enduser.city) === null || _g === void 0 ? void 0 : _g.trim()))
        missing.push("City");
    if (!((_h = enduser.state) === null || _h === void 0 ? void 0 : _h.trim()))
        missing.push("State");
    if (!((_j = enduser.zipCode) === null || _j === void 0 ? void 0 : _j.trim()))
        missing.push("ZIP");
    if (!((_k = enduser.dateOfBirth) === null || _k === void 0 ? void 0 : _k.trim()))
        missing.push("Date of Birth");
    if (missing.length) {
        return `VITL requires the following, which ${missing.length === 1 ? 'is' : 'are'} missing for this patient: ${missing.join(', ')}`;
    }
    // VITL requires a VALID email and rejects the whole request otherwise, so a present-but-malformed
    // address would produce exactly the confusing all-or-nothing vendor rejection this check exists to
    // prevent. Deliberately a shape check, not RFC 5322 — it only has to catch what VITL would reject.
    if (!VITL_EMAIL_REGEX.test(enduser.email.trim())) {
        return `Email must be a valid email address to push to VITL (got "${enduser.email}")`;
    }
    // zipCode is free-form in our model (stringValidator25000EmptyOkay), so a record may hold "12345-6789".
    // VITL wants the 5-digit zip, and zipPlusFour is never appended, so require five digits to be derivable.
    if (!(0, exports.vitl_zipcode)(enduser.zipCode)) {
        return `ZIP must contain a 5-digit zip code to push to VITL (got "${enduser.zipCode}")`;
    }
    // Our stored format is MM-DD-YYYY; VITL accepts only YYYY-MM-DD or MM/DD/YYYY. Sending an
    // unparseable value is a guaranteed rejection, so treat it as a pre-flight failure instead.
    if (!(0, exports.vitl_date_of_birth)(enduser.dateOfBirth)) {
        return `Date of Birth must be a real date in MM-DD-YYYY format to push to VITL (got "${enduser.dateOfBirth}")`;
    }
};
exports.validate_enduser_for_vitl = validate_enduser_for_vitl;
/**
 * The 5-digit zip code taken from our free-form zipCode field.
 *
 * "12345-6789" and "12345 6789" both yield "12345"; the +4 is never appended. Returns undefined when
 * five leading digits cannot be found, which callers treat as "nothing usable to send".
 *
 * Shared by the VITL push (where it is a pre-flight requirement, see vitl_zipcode below) and the
 * Metriport patient sync (where undefined means the stored value is forwarded for the vendor to
 * reject in its own words).
 */
const five_digit_zipcode = (zipCode) => {
    const trimmed = (zipCode !== null && zipCode !== void 0 ? zipCode : '').trim();
    // "12345-6789" / "12345 6789" — a separator, then anything.
    const separated = /^(\d{5})[^\d].*$/.exec(trimmed);
    if (separated)
        return separated[1];
    // "12345" or a run-together "123456789". Exactly 5 or exactly 9 digits, so a 6- or 7-digit value is
    // still refused rather than silently truncated to something that is not this patient's zip.
    const digitsOnly = /^(\d{5})(?:\d{4})?$/.exec(trimmed);
    return digitsOnly ? digitsOnly[1] : undefined;
};
exports.five_digit_zipcode = five_digit_zipcode;
/**
 * The 5-digit zip VITL expects. Kept as a named re-export of five_digit_zipcode: the helper is no
 * longer VITL-specific, and @tellescope/utilities is published, so the original name stays valid.
 */
exports.vitl_zipcode = exports.five_digit_zipcode;
/**
 * MM-DD-YYYY (our stored format) -> YYYY-MM-DD (a format VITL accepts).
 * Returns undefined — never a partially-converted string — when the input is not a real calendar date,
 * so callers cannot accidentally forward "undefined-undefined-garbage" to the vendor.
 */
const vitl_date_of_birth = (dateOfBirth) => {
    const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec((dateOfBirth !== null && dateOfBirth !== void 0 ? dateOfBirth : '').trim());
    if (!match)
        return undefined;
    const [, mm, dd, yyyy] = match;
    const [month, day, year] = [parseInt(mm, 10), parseInt(dd, 10), parseInt(yyyy, 10)];
    // Date.UTC rolls invalid days over (Feb 30 -> Mar 2), so compare the parts back to reject them.
    const asDate = new Date(Date.UTC(year, month - 1, day));
    if (asDate.getUTCFullYear() !== year
        || asDate.getUTCMonth() !== month - 1
        || asDate.getUTCDate() !== day)
        return undefined;
    return `${yyyy}-${mm}-${dd}`;
};
exports.vitl_date_of_birth = vitl_date_of_birth;
/**
 * VITL accepts only Male/Female and rejects the whole request on anything else. TellescopeGender also
 * has Other/Unknown, so map only what maps cleanly and return undefined otherwise — the caller omits
 * the field, which VITL stores as Unknown.
 */
const vitl_gender = (gender) => (gender === 'Male' ? 'Male'
    : gender === 'Female' ? 'Female'
        : undefined);
exports.vitl_gender = vitl_gender;
const validate_enduser_for_develop_health = (enduser, insuranceType) => {
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.gender)
        return "Gender is required";
    if (!enduser.dateOfBirth || !constants_1.MM_DD_YYYY_REGEX.test(enduser.dateOfBirth))
        return "Date of Birth is required in MM-DD-YYYY format";
    if (!enduser.addressLineOne)
        return "Patient address is required (Line One)";
    if (!enduser.city)
        return "Patient address is required (City)";
    if (!enduser.state)
        return "Patient address is required (State)";
    if (!enduser.zipCode)
        return "Patient address is required (ZIP)";
    const insurance = (insuranceType === 'Secondary'
        ? enduser.insuranceSecondary
        : enduser.insurance);
    if (!insurance)
        return "Patient insurance is not set";
    if (!((insurance.cardFront && insurance.cardBack)
        || (insurance.payerName && insurance.memberId))) {
        return "Payer name and member ID or front and back insurance images are required";
    }
};
exports.validate_enduser_for_develop_health = validate_enduser_for_develop_health;
const validate_user_for_develop_health = (user) => {
    if (!user)
        return "Provider is required";
    if (!user.fname)
        return "First name is required";
    if (!user.lname)
        return "Last name is required";
    if (!user.NPI)
        return "NPI is required";
};
exports.validate_user_for_develop_health = validate_user_for_develop_health;
const validate_organization_for_develop_health = (organization) => {
    var _a, _b, _d, _e;
    if (!organization)
        return "Organization is required";
    if (!organization.billingOrganizationName)
        return "Billing organization name is required";
    if (!organization.billingOrganizationTaxId)
        return "Billing organization Tax ID";
    if (!((_a = organization === null || organization === void 0 ? void 0 : organization.billingOrganizationAddress) === null || _a === void 0 ? void 0 : _a.lineOne))
        return "Billing organization address is required (Line One)";
    if (!((_b = organization === null || organization === void 0 ? void 0 : organization.billingOrganizationAddress) === null || _b === void 0 ? void 0 : _b.city))
        return "Billing organization address is required (City)";
    if (!((_d = organization === null || organization === void 0 ? void 0 : organization.billingOrganizationAddress) === null || _d === void 0 ? void 0 : _d.state))
        return "Billing organization address is required (State)";
    if (!((_e = organization === null || organization === void 0 ? void 0 : organization.billingOrganizationAddress) === null || _e === void 0 ? void 0 : _e.zipCode))
        return "Billing organization address is required (ZIP)";
};
exports.validate_organization_for_develop_health = validate_organization_for_develop_health;
// https://stackoverflow.com/questions/38552003/how-to-decode-jwt-token-in-javascript-without-using-a-library
const decodeJWT = (jwt) => {
    try {
        var base64Url = jwt.split('.')[1];
        var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    }
    catch (err) {
        return null;
    }
};
exports.decodeJWT = decodeJWT;
const field_can_autoadvance = ({ type, options }) => {
    if (type === 'multiple_choice' && (options === null || options === void 0 ? void 0 : options.radio))
        return true;
    if (type === 'Dropdown' && (options === null || options === void 0 ? void 0 : options.radio))
        return true;
    if (type === 'Appointment Booking')
        return true;
    if (type === 'Stripe')
        return true;
    if (type === 'Chargebee')
        return true;
    return false;
};
exports.field_can_autoadvance = field_can_autoadvance;
const field_can_autosubmit = ({ type, options }) => {
    if (type === 'Appointment Booking')
        return true;
    if (type === 'Stripe')
        return true;
    if (type === 'Chargebee')
        return true;
    return false;
};
exports.field_can_autosubmit = field_can_autosubmit;
/**
 * Whether a Chargebee answer is good enough to auto-advance or auto-submit a form on.
 *
 * Purchase mode has no server-side confirmation available (the only success signal is the hosted
 * page's second iframe load), so any recorded answer counts.
 *
 * Collect-payment-method-only mode does have one: ChargeebeeInput records { url: 'verified' } only
 * after the API has confirmed a payment source on the Chargebee customer. A collect-only answer of
 * any other shape -- notably the { url: '<checkout url>' } that was recorded on iframe load before
 * that confirmation existed, which stays a valid stored answer -- must not progress the form.
 *
 * Every other field type is unaffected and always returns true, so callers can gate on this
 * unconditionally alongside field_can_autoadvance / field_can_autosubmit.
 *
 * NB the 'verified' marker is client-asserted: whoever can write the form response can write it
 * directly. It is safe here because it only drives client-side progression through the form and
 * grants nothing. Never promote it to a server-side trust signal -- re-run
 * chargebee_details({ verify: true }) instead.
 */
const chargebee_answer_is_confirmed = ({ type, options }, value) => {
    if (type !== 'Chargebee')
        return true;
    if (!(options === null || options === void 0 ? void 0 : options.chargebeeCollectPaymentMethodOnly))
        return true;
    return (value === null || value === void 0 ? void 0 : value.url) === 'verified';
};
exports.chargebee_answer_is_confirmed = chargebee_answer_is_confirmed;
const satisfies_vital_comparison = (comparison, value) => {
    if (comparison.type === 'Less Than') {
        return value < comparison.value;
    }
    if (comparison.type === 'Greater Than') {
        return value > comparison.value;
    }
    if (comparison.type === 'Between') {
        return value >= comparison.value.lower && value <= comparison.value.upper;
    }
    return false;
};
exports.satisfies_vital_comparison = satisfies_vital_comparison;
exports.SMS_UNSUBSCRIBE_KEYWORDS = ['stop', 'stopall', 'unsubscribe', 'end', 'quit', 'cancel'];
const classification_for_vital = (v, configurations) => {
    var _a, _b, _d;
    const classification = (((_a = v.classifications) === null || _a === void 0 ? void 0 : _a.length) === 1 ? v.classifications[0].classification
        : ((_d = (_b = v.classifications) === null || _b === void 0 ? void 0 : _b.find(c => configurations.find(_c => _c.id === c.configurationId))) === null || _d === void 0 ? void 0 : _d.classification));
    return classification || '';
};
exports.classification_for_vital = classification_for_vital;
// ,'High','Low','Very High','Very Low','Critical High','Critical Low'
const color_for_classification = (c, ifNoMatch) => (c === 'Target' ? '#44cc4466'
    : c === 'Low' ? '#cccc4466'
        : c === 'High' ? '#cccc4466'
            : c === 'Very High' ? '#cc444466'
                : c === 'Very Low' ? '#cc444466'
                    : c === 'Critical High' ? 'violet'
                        : c === 'Critical Low' ? 'violet'
                            : ifNoMatch);
exports.color_for_classification = color_for_classification;
const is_out_of_office = (blocks, date = new Date(), zone = 'America/New_York', outOfOfficeBlocks = []) => {
    var _a, _b;
    const outOfOfficeBlock = outOfOfficeBlocks.find(b => (new Date(b.from).getTime() <= date.getTime()
        && new Date(b.to).getTime() >= date.getTime()));
    if (outOfOfficeBlock) { // may have additional detail, like reply text
        return outOfOfficeBlock;
    }
    if (blocks.length === 0)
        return false;
    const nowInTimezone = luxon_1.DateTime.fromJSDate(date, { zone });
    const nowMinutes = nowInTimezone.minute + 60 * nowInTimezone.hour;
    const nowDay = ( // convert to zero indexing by Sunday
    nowInTimezone.weekday === 7 // Get the day of the week. 1 is Monday and 7 is Sunday
        ? 0
        : nowInTimezone.weekday);
    for (const block of blocks) {
        if (((_a = block.active) === null || _a === void 0 ? void 0 : _a.to) && (new Date(block.active.to).getTime() < Date.now()))
            continue; // ends before now
        if (((_b = block.active) === null || _b === void 0 ? void 0 : _b.from) && (new Date(block.active.from).getTime() > Date.now()))
            continue; // starts after now
        if (nowDay !== block.dayOfWeekStartingSundayIndexedByZero)
            continue; // different day
        // same day, and within the availability window
        // this must be inclusive in order to be in office all day (0:00 to 23:59)
        if (nowMinutes >= block.startTimeInMinutes && nowMinutes <= block.endTimeInMinutes) {
            return false; // is in office
        }
    }
    return true;
};
exports.is_out_of_office = is_out_of_office;
// Non-utm_ URL parameters that are tracked alongside utm_* params: captured from the page URL on form
// submission (stored as custom fields on a newly created patient) and carried across form redirects and
// form chaining. Matched exactly, unlike the case-insensitive utm_ prefix.
exports.TRACKED_URL_PARAMS = ['ours_user_id', 'curve_bridge_token'];
const is_tracked_url_param = (key) => (key.toLowerCase().startsWith('utm_') || exports.TRACKED_URL_PARAMS.includes(key));
const get_utm_params = () => {
    const params = new URL(window.location.href).searchParams;
    const utmParams = [];
    params.forEach((value, field) => {
        if (is_tracked_url_param(field)) {
            utmParams.push({ field, value });
        }
    });
    return utmParams;
};
exports.get_utm_params = get_utm_params;
const append_current_utm_params = (targetURL) => {
    try {
        const params = new URL(window.location.href).searchParams;
        const utmParams = {};
        params.forEach((value, key) => {
            if (is_tracked_url_param(key)) {
                utmParams[key] = value;
            }
        });
        if ((0, exports.object_is_empty)(utmParams)) {
            return targetURL;
        }
        let modifiedURL = targetURL;
        if (!modifiedURL.includes('?')) {
            modifiedURL += '?';
        }
        else if (!modifiedURL.endsWith('&')) {
            modifiedURL += '&';
        }
        for (const param in utmParams) {
            modifiedURL += `${param}=${utmParams[param]}&`;
        }
        return modifiedURL;
    }
    catch (err) {
        console.error(err);
    }
    ;
    return targetURL;
};
exports.append_current_utm_params = append_current_utm_params;
// a portal magic link signs the patient in; the video join link bundle keeps its own token, as it holds no
// session to fall back on after a reload
exports.PORTAL_URL_CREDENTIAL_RULES = [
    { params: ['token'], unlessHrefIncludes: ['/video/joinlink'] },
];
exports.WEBAPP_URL_CREDENTIAL_RULES = [
    { params: ['inviteCode', 'email', 'code'], paths: ['/register', '/verify-email'] },
    { params: ['resetToken'], paths: ['/reset-password'] },
    { params: ['token'], paths: ['/complete-sso'] },
];
let url_credential_config = undefined;
// the values removed, the address (path + query) the page was left on once they were removed, and the id stamped
// on that history entry
let captured_url_credentials = undefined;
// Stamped into history.state of the entry the credentials were removed from. React Router's history keeps the
// existing state when it initializes that entry, and every in-app navigation (push or replace) writes a fresh
// state, so the stamp marks that one entry: Back returns to it, a link to the same address does not.
const CAPTURED_URL_CREDENTIALS_STATE_KEY = 'tellescopeCapturedUrlCredentials';
let captured_url_credentials_count = 0;
const normalize_app_path = (pathname, basePath = '') => {
    const base = basePath.replace(/\/+$/, '').toLowerCase();
    let path = pathname.toLowerCase();
    if (base && (path === base || path.startsWith(base + '/'))) {
        path = path.substring(base.length);
    }
    path = path.replace(/\/+$/, '');
    return path || '/';
};
const credential_params_for = (href, { rules, basePath }) => {
    var _a;
    const url = new URL(href);
    const path = normalize_app_path(url.pathname, basePath);
    const params = new Set();
    for (const rule of rules) {
        if ((_a = rule.unlessHrefIncludes) === null || _a === void 0 ? void 0 : _a.find(s => href.includes(s)))
            continue;
        if (rule.paths && !rule.paths.find(p => normalize_app_path(p) === path))
            continue;
        rule.params.forEach(p => params.add(p));
    }
    return params;
};
const decode_query_component = (s) => {
    try {
        return decodeURIComponent(s.replace(/\+/g, ' '));
    }
    catch (err) {
        return s;
    }
};
/**
 * Removes the given parameters from a query string ('?a=1&b=2'), leaving every other parameter byte-for-byte as
 * it was (URLSearchParams would re-encode them). Keys are compared decoded, as URLSearchParams compares them.
 */
const remove_query_params = (search, keys) => {
    const pairs = search.replace(/^\?/, '').split('&');
    const kept = pairs.filter(pair => pair && !keys.has(decode_query_component(pair.split('=')[0])));
    return kept.length ? `?${kept.join('&')}` : '';
};
exports.remove_query_params = remove_query_params;
const current_landing = () => window.location.pathname + window.location.search;
/**
 * Removes the credential parameters the rules name for the current address with history.replaceState (the
 * path and hash are untouched) and keeps their values for get_captured_url_param. The first call registers the
 * rules; later calls without arguments re-apply them, and are a no-op when nothing is left to remove.
 */
const scrub_url_credentials = (config) => {
    if (config) {
        url_credential_config = config;
    }
    if (!url_credential_config)
        return;
    if (typeof window === 'undefined')
        return;
    try {
        const href = window.location.href;
        const keys = credential_params_for(href, url_credential_config);
        if (keys.size === 0)
            return;
        const searchParams = new URLSearchParams(window.location.search);
        const values = {};
        keys.forEach(key => {
            const value = searchParams.get(key);
            if (value !== null) {
                values[key] = value;
            }
        });
        if ((0, exports.object_is_empty)(values))
            return;
        const search = (0, exports.remove_query_params)(window.location.search, keys);
        const entry = `${Date.now()}-${++captured_url_credentials_count}`;
        const state = window.history.state;
        // keep the router's history state (its idx/key) and add the entry stamp; only the address changes
        window.history.replaceState({ ...(state && typeof state === 'object' ? state : {}), [CAPTURED_URL_CREDENTIALS_STATE_KEY]: entry }, '', 
        // absolute, so a path starting with // is not read as a protocol-relative address (which would throw)
        window.location.origin + window.location.pathname + search + window.location.hash);
        captured_url_credentials = { landing: current_landing(), entry, values };
    }
    catch (err) {
        console.error(err);
    }
};
exports.scrub_url_credentials = scrub_url_credentials;
/**
 * The value a query parameter had when the page loaded, as if it had never been removed from the address bar.
 * A removed value is returned only while the page is on the history entry it landed on (including after Back);
 * after any in-app navigation, even to the same address, this reads the live address, as a URL that still
 * carried the parameter would have behaved.
 */
const get_captured_url_param = (key) => {
    var _a;
    if (typeof window === 'undefined')
        return null;
    if (captured_url_credentials
        && Object.prototype.hasOwnProperty.call(captured_url_credentials.values, key)
        && captured_url_credentials.landing === current_landing()
        && ((_a = window.history.state) === null || _a === void 0 ? void 0 : _a[CAPTURED_URL_CREDENTIALS_STATE_KEY]) === captured_url_credentials.entry) {
        return captured_url_credentials.values[key];
    }
    return new URLSearchParams(window.location.search).get(key);
};
exports.get_captured_url_param = get_captured_url_param;
/** Test support: forgets the registered rules and the captured values. */
const reset_captured_url_credentials = () => {
    url_credential_config = undefined;
    captured_url_credentials = undefined;
};
exports.reset_captured_url_credentials = reset_captured_url_credentials;
/**
 * The page address reported to analytics: origin and path, plus the utm_* parameters (prefix matched
 * case-insensitively, as get_utm_params matches it). Every other parameter and the hash are left out.
 */
const sanitized_page_location = (href = typeof window === 'undefined' ? '' : window.location.href) => {
    try {
        const url = new URL(href);
        const utm = new URLSearchParams();
        url.searchParams.forEach((value, key) => {
            if (key.toLowerCase().startsWith('utm_')) {
                utm.append(key, value);
            }
        });
        const search = utm.toString();
        return url.origin + url.pathname + (search ? `?${search}` : '');
    }
    catch (err) {
        return '';
    }
};
exports.sanitized_page_location = sanitized_page_location;
// Restart link for a public form's "Submit Again" button (thanks screen). Saved by the public form page
// when a patient starts, read by ThanksMessage (v1 and v2). It never carries intake details: every
// intake parameter is removed, whether typed or carried by a pre-filled link, so Submit Again opens a
// blank intake and no patient detail is left in browser storage.
exports.PUBLIC_FORM_RESTART_URL_KEY = 'ts_form_restart_url';
// The previous key: its values may hold the intake details of an earlier patient. Never read, only deleted.
exports.LEGACY_PUBLIC_FORM_RESTART_URL_KEY = 'ts_form_url';
// Matched by exact key: a text match on `state=` would also hit `utm_state=`.
exports.PUBLIC_FORM_INTAKE_URL_PARAMS = ['fname', 'lname', 'dob', 'email', 'phone', 'state', 'gender'];
/** The given address minus every intake parameter; other parameters are kept as they are. */
const public_form_restart_url = (href) => {
    try {
        const url = new URL(href);
        // untouched when there is nothing to remove: deleting re-serializes the whole query string
        if (!exports.PUBLIC_FORM_INTAKE_URL_PARAMS.some(key => url.searchParams.has(key))) {
            return href;
        }
        for (const key of exports.PUBLIC_FORM_INTAKE_URL_PARAMS) {
            url.searchParams.delete(key);
        }
        return url.toString();
    }
    catch (err) {
        return undefined; // not a parseable address: save nothing rather than something that may hold details
    }
};
exports.public_form_restart_url = public_form_restart_url;
const remove_legacy_public_form_restart_url = () => {
    try {
        window.localStorage.removeItem(exports.LEGACY_PUBLIC_FORM_RESTART_URL_KEY);
    }
    catch (err) { }
};
exports.remove_legacy_public_form_restart_url = remove_legacy_public_form_restart_url;
const save_public_form_restart_url = (href) => {
    try {
        const url = (0, exports.public_form_restart_url)(href);
        if (url) {
            window.localStorage.setItem(exports.PUBLIC_FORM_RESTART_URL_KEY, url);
        }
        else {
            window.localStorage.removeItem(exports.PUBLIC_FORM_RESTART_URL_KEY);
        }
    }
    catch (err) { }
};
exports.save_public_form_restart_url = save_public_form_restart_url;
/** The saved restart link, if any. Also deletes the legacy key, which is never read. */
const read_public_form_restart_url = () => {
    (0, exports.remove_legacy_public_form_restart_url)();
    try {
        return window.localStorage.getItem(exports.PUBLIC_FORM_RESTART_URL_KEY) || undefined;
    }
    catch (err) { }
};
exports.read_public_form_restart_url = read_public_form_restart_url;
const replace_tag_template_values_for_enduser = (tags, enduser, options = {}) => (tags.map(t => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k;
    var _l, _m, _o, _p;
    if (t.startsWith('{{') && t.endsWith('}}')) {
        const tagField = (t.split('{{enduser.').pop() || '').replace("}}", '');
        if (tagField === 'hashedPassword')
            return t;
        if (tagField === 'Age' && enduser.dateOfBirth) {
            return (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
        }
        if (tagField === 'BMI' && ((_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value) && ((_b = enduser.weight) === null || _b === void 0 ? void 0 : _b.value)) {
            return (0, exports.calculate_bmi)(enduser).toFixed(2);
        }
        if (tagField === 'height.value')
            return (_l = (_e = (_d = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.toString()) !== null && _l !== void 0 ? _l : '';
        if (tagField === 'height.unit')
            return (_m = (_f = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _f === void 0 ? void 0 : _f.unit) !== null && _m !== void 0 ? _m : '';
        if (tagField === 'weight.value')
            return (_o = (_h = (_g = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _g === void 0 ? void 0 : _g.value) === null || _h === void 0 ? void 0 : _h.toString()) !== null && _o !== void 0 ? _o : '';
        if (tagField === 'weight.unit')
            return (_p = (_j = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _j === void 0 ? void 0 : _j.unit) !== null && _p !== void 0 ? _p : '';
        // "No value" is undefined, null or '' only: a stored 0 or false must render as itself
        const has_value = (v) => v !== undefined && v !== null && v !== '';
        const fromFields = (_k = enduser.fields) === null || _k === void 0 ? void 0 : _k[tagField];
        const fromKey = (has_value(fromFields)
            ? undefined
            : (0, exports.get_enduser_field_value_for_key)(enduser, tagField) // accounts for dotted fields like insurance.payerName
        );
        const value = (has_value(fromFields) ? fromFields
            : has_value(fromKey) ? fromKey
                : t);
        if (value && typeof value === 'object') {
            if (options.objectToString === 'jsonEscaped') {
                return JSON.stringify(JSON.stringify(value)).slice(1, -1);
            }
            if (options.objectToString === 'json') {
                return JSON.stringify(value);
            }
        }
        return value === null || value === void 0 ? void 0 : value.toString();
    }
    return t;
}));
exports.replace_tag_template_values_for_enduser = replace_tag_template_values_for_enduser;
// todo: refactor with replacer below, mirroring replace_sms_template_values
const replace_purchase_template_values = (s, purchase) => {
    var _a;
    var _b, _d;
    if (!purchase)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let i = 0;
    let start = 0;
    let templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{purchase.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match,
            replacement: (match === '{{purchase.name}}' ? purchase.title
                : match === '{{purchase.id}}' ? (((_a = purchase === null || purchase === void 0 ? void 0 : purchase._id) === null || _a === void 0 ? void 0 : _a.toString()) || (purchase === null || purchase === void 0 ? void 0 : purchase.id) || '')
                    : match === '{{purchase.externalId}}' ? (purchase.externalId || '')
                        : match === '{{purchase.source}}' ? (purchase.source || '')
                            : match === '{{purchase.cost.amount}}' ? purchase.cost.amount.toString()
                                // 0, not '', when never refunded: it is a number, and an empty value in an unquoted raw-JSON
                                // slot ("refunded": {{purchase.refundedAmount}}) would break the whole webhook body
                                : match === '{{purchase.refundedAmount}}' ? (Number.isFinite(Number((_b = purchase.refundedAmount) !== null && _b !== void 0 ? _b : 0)) ? String(Number((_d = purchase.refundedAmount) !== null && _d !== void 0 ? _d : 0)) : '0')
                                    : '')
        });
        start = end + 2;
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_purchase_template_values = replace_purchase_template_values;
/** The existing object→string rule of this path, as a function so the fields branch reuses it. */
const stringify_object_replacement = (value, options) => (options.objectToString === 'jsonEscaped'
    ? JSON.stringify(JSON.stringify(value)).slice(1, -1)
    : JSON.stringify(value));
/**
 * Breaks a '{{' inside a substituted value so it cannot introduce a placeholder that a later pass
 * resolves: this replacer is chained with replace_sms_/replace_snippet_/replace_enduser_ ones, and
 * objectToString does no such neutralisation of its own. A zero-width space is used so the value
 * still reads exactly as it was typed. Mirrors neutralize_template_braces in the API's
 * message_templating.ts, which does the same for {{calendar_event.fields.*}} in messages.
 *
 * The value is neutralised including its boundaries, which matters here because the replace_sms_ and
 * replace_snippet_ passes run AFTER this one over the whole assembled string: '{{{sms.message}}' as a
 * value, two adjacent placeholders, or a lone '{' before one would each otherwise leave a live token
 * for them to substitute into. Kept identical to its twin in the API's message_templating.ts.
 */
const neutralize_template_braces = (value, precededByOpenTemplate) => {
    // Every '{' followed by another one, NOT every non-overlapping '{{' pair: replacing the pairs
    // alone turns '{{{x}}' into '{<zwsp>{' + '{x}}', whose last two braces are a fresh '{{'.
    const inner = value.replace(/\{(?=\{)/g, '{\u200B');
    // The two braces that pair up need not both be inside the value, so the boundaries matter too:
    //  - a value ENDING in '{' pairs with whatever follows it, which may be a literal '{' or the
    //    first character of the next placeholder's value (two adjacent placeholders). Nothing can be
    //    known about what follows, so this one is unconditional — and a value ending in a brace is
    //    rare, where a JSON-stringified object value (the common case) never does.
    //  - a value is unsafe at its LEADING boundary whenever the text already assembled in front of it
    //    ends inside an unterminated '{{' — not merely when that text ends in a brace. The passes
    //    chained after this one anchor on a literal prefix ('{{sms.', '{{snippet:', '{{secrets.') and
    //    then consume to the next '}}', so an author who left '{{sms.' open in the template needs
    //    nothing from the value but 'message}}' — or, with the value empty, nothing at all, the '}}'
    //    coming from the author's own text after the placeholder. One zero-width space at the junction
    //    defeats every one of them, because each pass compares or looks up the token's inner text
    //    exactly. The caller decides this with ends_inside_open_template (in packages/public/utilities,
    //    beside the webhook-path caller) over the assembled OUTPUT, which is not the same as the text
    //    in front of the placeholder in the template.
    return ((precededByOpenTemplate ? '\u200B' : '')
        + inner
        + (inner.endsWith('{') ? '\u200B' : ''));
};
/**
 * Whether `before` — the output assembled so far — ends inside something a chained pass could still
 * read as the opening of a template, so that a value appended to it can finish the token:
 *  - an unterminated '{{' anywhere in the tail: '{{sms.' completed by a value of 'message}}', or by
 *    the author's own 'message}}' after an empty one. Only the LAST '{{' can be completed by the
 *    value, which is why it is the one examined; an earlier one is already closed off by the text
 *    between it and the value.
 *  - a lone trailing '{', which the value's own first character can turn into a '{{'.
 */
const ends_inside_open_template = (before) => {
    const open = before.lastIndexOf('{{');
    if (open !== -1 && before.indexOf('}}', open + 2) === -1)
        return true;
    return before.endsWith('{');
};
/**
 * 16 random bytes as hex, from the platform CSPRNG wherever there is one — which is everywhere this
 * package runs (browsers, and Node >= 19; this package's engines floor is 22.12). The Math.random
 * fallback exists only so an exotic runtime degrades instead of throwing, and it is not a hole: a
 * forged sentinel would have to be carried by one of the OTHER values spliced into the same string
 * (an enduser field, an sms body, a snippet), all of which belong to the same tenant and most of
 * which the forger would already control. Unforgeability is a second line; the first is that the
 * value is simply not in the string while the passes run.
 */
const random_sentinel_token = () => {
    const { crypto } = globalThis;
    const bytes = (crypto != null && typeof crypto.getRandomValues === 'function'
        ? crypto.getRandomValues(new Uint8Array(16))
        : Uint8Array.from({ length: 16 }, () => Math.floor(Math.random() * 256)));
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
};
/**
 * Holds a substituted value out of the string until every chained pass has run, leaving a sentinel
 * in its place.
 *
 * The webhook path composes replace_enduser_ -> replace_purchase_ -> replace_calendar_event_ ->
 * replace_sms_ -> replace_secret_ -> replace_snippet_ (see send_automation_webhook in
 * packages/private/api/api/v1/api.ts), and the passes after this one do not only resolve tokens,
 * they DELETE them. That is why no guard which inspects the text in front of a value can be correct:
 * a predecessor judged closed and safe ('{{sms.missing}}') is removed by a later pass, bringing
 * whatever sat in front of IT up against the value, and neutralising braces inside the value cannot
 * see that either. A value that is not in the string while those passes run cannot be read by any of
 * them, under any composition.
 *
 * The webhook twin of field_value_sentinels in the API's message_templating.ts, which holds the same
 * values out of a message body for the same reason. That one additionally keeps the plaintext and
 * html copies in step and entity-escapes on the way back in; a webhook payload has one copy and no
 * html, so this one is hold + expand and nothing else.
 */
const field_value_sentinels = () => {
    const values = [];
    // Per holder, so a sentinel can only ever match one minted by THIS call: a NUL-wrapped number
    // alone could collide with a literal one carried by some other value in the same string. The token
    // is fixed-length hex deliberately — a bare Math.random().toString(36).slice(2) is '' when
    // Math.random() returns 0, and a zero-length token degenerates the sentinel into exactly the
    // ambiguous form this avoids. Not an ObjectId either: its bytes are inferable from any _id the API
    // has ever returned.
    const token = random_sentinel_token();
    const sentinelExp = new RegExp(`\u0000${token}(\\d+)\u0000`, 'g');
    return {
        /** Records `value` and returns the sentinel that stands in for it until expand() runs. */
        hold: (value) => {
            // a NUL inside the value would make a sentinel ambiguous, and no held value needs one
            values.push(value.replace(/\u0000/g, ''));
            return `\u0000${token}${values.length - 1}\u0000`;
        },
        /**
         * Splices every held value back in. Call it once, after the LAST pass over the string and before
         * anything parses or validates it: a literal NUL is invalid inside a JSON string (so a body
         * expanded after JSON.parse would never parse at all), and an unexpanded url would be validated
         * as a host nobody is ever going to be sent to.
         */
        expand: (s) => {
            const expanded = s.replace(sentinelExp, 
            // a replacer function, so a '$&' / '$`' / "$'" / '$$' inside a held value is never expanded
            (match, index) => { var _a; return (_a = values[Number(index)]) !== null && _a !== void 0 ? _a : match; });
            // Anything NUL-delimited left over is not this holder's, so it is dropped rather than emitted:
            // a NUL reaching an http header makes Node throw ERR_INVALID_CHAR, failing the whole request
            // with nothing to show for it.
            return expanded.replace(/\u0000/g, '');
        },
    };
};
exports.field_value_sentinels = field_value_sentinels;
/**
 * The patient-typed values on this path. Held out of the string when the caller passes a holder —
 * the only defence that survives a later pass deleting a token, see field_value_sentinels — and
 * otherwise neutralised in place against the text already assembled in front of them.
 *
 * A held value is neutralised as well, which message_templating.ts also does for the same reason: it
 * costs nothing once the value is out of the string, and it keeps a payload rendering what it
 * rendered before holding existed, down to the zero-width space inside a '{{' a patient typed. Not
 * byte for byte in every case — the LEADING pad is deliberately dropped, since with the value out of
 * the string there is no longer a boundary for it to defend, so a value that would have been padded
 * now renders one invisible character shorter.
 *
 * (The zero-width space is also the reason a '{{' typed into a calendar field makes an outbound
 * webhook HEADER throw ERR_INVALID_CHAR: U+200B is outside latin1 and Node rejects it. That predates
 * holding, and dropping neutralisation on the held path would fix it — left alone deliberately,
 * because it would also change what every existing payload renders, which is not this change's
 * business.)
 */
const hold_or_neutralize = (replacement, options, replaced) => (options.hold
    ? options.hold(neutralize_template_braces(replacement, false))
    : neutralize_template_braces(replacement, ends_inside_open_template(replaced)));
const replace_calendar_event_template_values = (s, event, options = {}) => {
    var _a, _b, _d;
    if (!event)
        return s;
    if (typeof s !== 'string')
        return s;
    let i = 0;
    let start = 0;
    let cursor = 0; // how far into `s` has been copied into `replaced`
    let replaced = '';
    while (i < 100) {
        i++;
        start = s.indexOf('{{calendar_event.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}'
        const field = match.replace('{{calendar_event.', '').replace('}}', '');
        // Appended before the branches below, not with the replacement after them, because the brace
        // guard in the fields branch reads the last character of `replaced` and that character may be
        // the author's own text sitting between the previous placeholder and this one.
        replaced += s.substring(cursor, start);
        cursor = start;
        let replacement = '';
        if (field === 'Healthie ID') {
            replacement = (event.source === constants_1.HEALTHIE_TITLE && event.externalId
                ? event.externalId
                : (_b = (_a = event.references) === null || _a === void 0 ? void 0 : _a.find(r => r.type === constants_1.HEALTHIE_TITLE)) === null || _b === void 0 ? void 0 : _b.id) || '';
        }
        else if (field === 'id') {
            replacement = ((_d = event === null || event === void 0 ? void 0 : event._id) === null || _d === void 0 ? void 0 : _d.toString()) || '';
        }
        else if (field === 'start') {
            try {
                replacement = new Date(event.startTimeInMS).toISOString();
            }
            catch (_e) {
                replacement = '';
            }
        }
        else if (field.startsWith('fields.')) {
            // Everything after 'fields.' is the key, so it may contain dots as well as spaces:
            // {{calendar_event.fields.Reason.Detail}} reads event.fields['Reason.Detail']. Only
            // event.fields is indexed, so no document-root field is reachable by name through it.
            const key = field.slice('fields.'.length);
            const fields = event.fields;
            // own properties only — see the matching guard in the API's message_templating.ts
            const rawValue = (key && fields && Object.prototype.hasOwnProperty.call(fields, key)
                ? fields[key]
                : undefined);
            const value = (Array.isArray(rawValue) && rawValue.length === 1
                ? rawValue[0]
                : rawValue);
            if (value === undefined || value === null) {
                replacement = '';
            }
            else if (value instanceof Date) {
                try {
                    replacement = luxon_1.DateTime.fromJSDate(value).toLocaleString({
                        ...luxon_1.DateTime.DATETIME_SHORT,
                        timeZone: event.timezone || 'America/New_York',
                        timeZoneName: 'short',
                    });
                }
                catch (_f) {
                    replacement = '';
                }
            }
            else if (typeof value === 'object') {
                // The same shapes the API's message templating unwraps, so a value reads the same in a
                // webhook payload as it does in the email the journey sent alongside it. Anything else
                // stringifies through the caller's existing objectToString option.
                const unwrapped = (typeof value.text === 'string' ? value.text
                    : 'value' in value ? value.value
                        : value);
                replacement = (unwrapped === null || unwrapped === undefined ? ''
                    : typeof unwrapped === 'object' ? stringify_object_replacement(unwrapped, options)
                        : unwrapped.toString());
            }
            else {
                replacement = value.toString();
            }
            // No HTML escaping here, and strings stay raw as {{calendar_event.title}}'s does: a value
            // containing a '"' can still break a rawJSONBody, which then degrades to {} through its
            // safeJSONParse fallback. Accepted over diverging from every other token on this path.
            //
            // `replaced` already holds everything that will precede this value, so it is what decides
            // whether the value can finish a token someone else started. Deliberately not s[start - 1],
            // which was this check until a review found the hole: the text in front of the placeholder in
            // the TEMPLATE is not the text in front of the value in the OUTPUT, because an earlier
            // placeholder that resolved to '' takes its own '}}' away with it.
            replacement = hold_or_neutralize(replacement, options, replaced);
        }
        else {
            const value = event[field];
            if (value == null) {
                replacement = '';
            }
            else if (typeof value === 'object') {
                replacement = stringify_object_replacement(value, options);
            }
            else {
                replacement = value.toString();
            }
            // The keyless {{calendar_event.fields}} lands here and JSON-dumps the whole bag, which is
            // patient-typed just as {{calendar_event.fields.<key>}} is: a stored '{{sms.message}}' comes
            // out of JSON.stringify as a live token for the replace_sms_ pass. Neutralised for that
            // reason only, and it costs the dump almost nothing — well-formed JSON never puts a '{'
            // directly after another one, so a bag with no braces in its values stringifies byte for byte
            // as before, unless the assembled output ends with a '{' (which is exactly the pair that has
            // to be broken, and takes the leading pad for the same reason any other value would).
            if (field === 'fields') {
                replacement = hold_or_neutralize(replacement, options, replaced);
            }
        }
        // One pass, appending as it goes, rather than collecting every {match, replacement} and running
        // String.replace for each afterwards. Three reasons, all of them things that bit this function:
        //  - the brace guard above needs the character that really precedes the value in the output,
        //    which a second pass over the original string cannot give it;
        //  - String.replace expands '$&', '$`', "$'" and '$$' in a replacement, so a value containing
        //    one was spliced wrong (a title of 'Pay $& now' re-inserted the literal placeholder);
        //  - it replaces the LEFTMOST occurrence, which may be inside a value already substituted
        //    rather than the placeholder it was collected for.
        replaced += replacement;
        start = cursor = end + 2;
    }
    // everything after the last placeholder, and the whole string when there was none
    return replaced + s.substring(cursor);
};
exports.replace_calendar_event_template_values = replace_calendar_event_template_values;
const replace_medication_template_values = (s, medication) => {
    if (!medication)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let i = 0;
    let start = 0;
    let templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{medication.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}'
        templates.push({
            match,
            replacement: (match === '{{medication.name}}' ? medication.title
                : match === '{{medication.category}}' ? (medication.category || '')
                    : match === '{{medication.notes}}' ? (medication.notes || '')
                        : '')
        });
        start = end + 2;
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_medication_template_values = replace_medication_template_values;
const replace_order_template_values = (s, order) => {
    var _a;
    if (!order)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let i = 0;
    let start = 0;
    let templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{order.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}'
        templates.push({
            match,
            replacement: (match === '{{order.id}}' ? (((_a = order === null || order === void 0 ? void 0 : order._id) === null || _a === void 0 ? void 0 : _a.toString()) || (order === null || order === void 0 ? void 0 : order.id) || '')
                : match === '{{order.status}}' ? order.status
                    : match === '{{order.title}}' ? order.title
                        : match === '{{order.source}}' ? order.source
                            : match === '{{order.externalId}}' ? order.externalId
                                : match === '{{order.tracking}}' ? (order.tracking || '')
                                    : match === '{{order.carrier}}' ? (order.carrier || '')
                                        : match === '{{order.shippedDate}}' ? (order.shippedDate || '')
                                            : match === '{{order.pharmacy}}' ? (order.pharmacy || '')
                                                : match === '{{order.pharmacyOrderId}}' ? (order.pharmacyOrderId || '')
                                                    : match === '{{order.fill}}' ? (order.fill || '')
                                                        : match === '{{order.sku}}' ? (order.sku || '')
                                                            : match === '{{order.bookingLink}}' ? (order.bookingLink || '')
                                                                : match === '{{order.frequency}}' ? (order.frequency || '')
                                                                    : match === '{{order.medication}}' ? (order.medication || '')
                                                                        : match === '{{order.medicationSku}}' ? (order.medicationSku || '')
                                                                            : match === '{{order.protocol}}' ? (order.protocol || '')
                                                                                : match === '{{order.instructions}}' ? (order.instructions || '')
                                                                                    : match === '{{order.description}}' ? (order.description || '')
                                                                                        : match === '{{order.cancelledDate}}' ? (order.cancelledDate || '')
                                                                                            : match === '{{order.cancellationReason}}' ? (order.cancellationReason || '')
                                                                                                : '')
        });
        start = end + 2;
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_order_template_values = replace_order_template_values;
// Entity-escapes a value being spliced into an HTML string. `&` must be replaced first.
const escape_html_text = (s) => s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
/**
 * The prefix of a form-score token, e.g. `{{form_response.score.PHQ-9 Total}}`. Exported so the form
 * editor offers exactly the string {@link replace_form_field_template_values} looks for.
 */
exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX = '{{form_response.score.';
/**
 * Resolves to today's date (browser-local, MM-DD-YYYY) in form field text; see
 * {@link replace_form_field_template_values}. Case-sensitive.
 */
exports.CURRENT_DATE_TEMPLATE = '{{CURRENT_DATE}}';
const form_response_score_template = (title) => (`${exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX}${title}}}`);
exports.form_response_score_template = form_response_score_template;
/**
 * Undoes the HTML escaping a rich-text description applies to the *name* inside a score token.
 *
 * A field's htmlDescription is produced by draftjs-to-html (the WYSIWYG in the form editor), which
 * escapes the text it is given: a score titled `Mood & Anxiety` is stored as
 * `{{form_response.score.Mood &amp; Anxiety}}`, which would never match the configured title. Only the
 * token's title is passed through here — never the surrounding HTML, which must stay escaped.
 *
 * `&amp;` is decoded last so an author who literally typed `&amp;lt;` gets `&lt;` rather than `<`.
 *
 * It runs on the plain-text title/description paths too, where nothing escapes anything, so a scoring
 * row whose title literally contains an entity string (`A&amp;B`) cannot be matched from a plain-text
 * token. Accepted: a score named for an HTML entity is far less likely than one containing `&`.
 */
const decode_html_entities_in_token_name = (s) => s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&#x0*27;|&apos;/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
const replace_form_field_template_values = (s, options) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l;
    var _m;
    if (!s)
        return s;
    if (typeof s !== 'string')
        return s;
    const { enduser, responses = [], escapeNewlinesAsHTMLBreaks, escapeHTMLValues, scoring } = options;
    let i = 0;
    let start = 0;
    let templates = [];
    // {{CURRENT_DATE}} — today's date in the browser's local timezone, as MM-DD-YYYY (the format the
    // "prefill current date" option on date questions produces). The same token name message templates
    // use, though those resolve server-side to a different format and timezone.
    //
    // Collected BEFORE the {{enduser.*}} pass on purpose: the final splice replaces first occurrences in
    // list order, so these entries are applied while the string still holds only the author's text. Run
    // after the substituted values, a patient-entered value containing the token would be resolved
    // instead of the author's.
    if (s.indexOf(exports.CURRENT_DATE_TEMPLATE) !== -1) {
        // read per call, never at module scope, or a long-lived tab would show the day it was loaded
        let replacement = (0, exports.mm_dd_yyyy)(new Date());
        // no-ops for a date; applied so this path cannot drift from the {{enduser.*}} path below
        if (escapeHTMLValues) {
            replacement = escape_html_text(replacement);
        }
        if (escapeNewlinesAsHTMLBreaks) {
            replacement = replacement.replace(/\r\n|\r|\n|\\n/g, '<br />');
        }
        let dateIterations = 0;
        let dateStart = 0;
        while (dateIterations < 100) {
            dateIterations++;
            dateStart = s.indexOf(exports.CURRENT_DATE_TEMPLATE, dateStart);
            if (dateStart === -1)
                break;
            // one entry per occurrence: the splice below is String.replace with a string (first match only)
            templates.push({
                match: exports.CURRENT_DATE_TEMPLATE,
                replacement,
            });
            dateStart += exports.CURRENT_DATE_TEMPLATE.length;
        }
    }
    while (i < 100) {
        i++;
        start = s.indexOf('{{enduser.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}'
        const fieldPath = match.substring('{{enduser.'.length, match.length - 2); // extract field name
        let replacement = '';
        // Special case: BMI calculation
        if (fieldPath === 'BMI') {
            // First try to calculate from responses (intake fields)
            if (responses.length > 0) {
                const bmi = (0, exports.calculate_bmi_from_responses)(responses);
                if (bmi !== undefined) {
                    replacement = bmi.toFixed(1);
                }
            }
            // Fall back to enduser fields if no BMI from responses
            if (!replacement && ((_a = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _a === void 0 ? void 0 : _a.value) && ((_b = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _b === void 0 ? void 0 : _b.value)) {
                const bmi = (0, exports.calculate_bmi)(enduser);
                if (bmi !== -1) {
                    replacement = bmi.toFixed(1);
                }
            }
        }
        // Special case: Age calculation
        else if (fieldPath === 'Age') {
            // First try to get dateOfBirth from intake field responses
            const dobResponse = responses.find(r => r.intakeField === 'dateOfBirth' || r.computedValueKey === 'Date of Birth');
            let dob;
            if (((_d = dobResponse === null || dobResponse === void 0 ? void 0 : dobResponse.answer) === null || _d === void 0 ? void 0 : _d.value) && typeof dobResponse.answer.value === 'string') {
                dob = dobResponse.answer.value;
            }
            // Fall back to enduser dateOfBirth
            else if (enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth) {
                dob = enduser.dateOfBirth;
            }
            if (dob) {
                replacement = (0, exports.age_for_dob_mmddyyyy)(dob).toString();
            }
        }
        // Regular enduser field - check both responses (intake fields) and enduser object
        else {
            // First try to get from intake field responses
            // Map common field names to their intake field equivalents
            const intakeFieldMapping = {
                'fname': 'fname',
                'firstName': 'fname',
                'lname': 'lname',
                'lastName': 'lname',
                'email': 'email',
                'phone': 'phone',
                'dateOfBirth': 'dateOfBirth',
                'gender': 'gender',
            };
            const intakeFieldName = intakeFieldMapping[fieldPath] || fieldPath;
            const intakeResponse = responses.find(r => r.intakeField === intakeFieldName);
            if ((_e = intakeResponse === null || intakeResponse === void 0 ? void 0 : intakeResponse.answer) === null || _e === void 0 ? void 0 : _e.value) {
                // Handle different answer types
                if (typeof intakeResponse.answer.value === 'string' || typeof intakeResponse.answer.value === 'number') {
                    replacement = intakeResponse.answer.value.toString();
                }
                else if (intakeResponse.answer.type === 'Address' && typeof intakeResponse.answer.value === 'object') {
                    // For address fields, might want specific sub-fields
                    replacement = JSON.stringify(intakeResponse.answer.value);
                }
            }
            // Fall back to enduser object if not found in responses
            else if (enduser) {
                const value = (((_g = (_f = enduser.fields) === null || _f === void 0 ? void 0 : _f[fieldPath]) === null || _g === void 0 ? void 0 : _g.toString())
                    || ((_h = (0, exports.get_enduser_field_value_for_key)(enduser, fieldPath)) === null || _h === void 0 ? void 0 : _h.toString())
                    || ((_j = enduser[fieldPath]) === null || _j === void 0 ? void 0 : _j.toString()) // Try direct property access
                    || '');
                replacement = value;
            }
        }
        // Must run before the newline conversion below, or the injected breaks are escaped too
        // and render as literal '&lt;br /&gt;'.
        if (escapeHTMLValues) {
            replacement = escape_html_text(replacement);
        }
        if (escapeNewlinesAsHTMLBreaks) {
            replacement = replacement.replace(/\r\n|\r|\n|\\n/g, '<br />');
        }
        templates.push({
            match,
            replacement
        });
        start = end + 2;
    }
    // {{form_response.score.<title>}} — the running value of a configured form score, resolved from the
    // answers given so far. Deliberately independent of form.realTimeScoring, which governs only the
    // running-score banner, and of the form version.
    if (s.indexOf(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX) !== -1) {
        const calculated = ((scoring === null || scoring === void 0 ? void 0 : scoring.length)
            ? (0, exports.calculate_form_scoring)({ response: { responses }, form: { scoring } })
            : undefined);
        // Seeded from form.scoring rather than from the calculated list: calculate_form_scoring returns
        // undefined until some rule matches, and a configured score nothing has contributed to must
        // render 0. Keys are trimmed and lowercased because the token is hand-typed; where two scoring
        // rows' titles differ only in case, the first row in form.scoring wins.
        const valueForTitle = {};
        for (const rule of scoring !== null && scoring !== void 0 ? scoring : []) {
            const key = (_k = rule.title) === null || _k === void 0 ? void 0 : _k.trim().toLowerCase();
            if (!key)
                continue;
            if (valueForTitle[key] !== undefined)
                continue; // first match wins
            valueForTitle[key] = (_m = (_l = calculated === null || calculated === void 0 ? void 0 : calculated.find(c => c.title === rule.title)) === null || _l === void 0 ? void 0 : _l.value) !== null && _m !== void 0 ? _m : 0;
        }
        let scoreIterations = 0;
        let scoreStart = 0;
        while (scoreIterations < 100) {
            scoreIterations++;
            scoreStart = s.indexOf(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX, scoreStart);
            if (scoreStart === -1)
                break;
            const scoreEnd = s.indexOf('}}', scoreStart);
            if (scoreEnd === -1)
                break;
            const match = s.substring(scoreStart, scoreEnd + 2); // +2 accounts for '}}'
            const title = match.substring(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX.length, match.length - 2);
            const value = valueForTitle[decode_html_entities_in_token_name(title).trim().toLowerCase()];
            // A title matching no scoring row renders as the empty string, as an unknown {{enduser.*}} does.
            // String(value), with no rounding — every other token substitutes the value as it stands.
            let replacement = value === undefined ? '' : String(value);
            // Both are no-ops for a number, and are applied only so this path cannot drift from the
            // {{enduser.*}} path above if the substituted value type ever widens.
            if (escapeHTMLValues) {
                replacement = escape_html_text(replacement);
            }
            if (escapeNewlinesAsHTMLBreaks) {
                replacement = replacement.replace(/\r\n|\r|\n|\\n/g, '<br />');
            }
            templates.push({
                match,
                replacement
            });
            scoreStart = scoreEnd + 2;
        }
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_form_field_template_values = replace_form_field_template_values;
const replacer = (prefix, s, handleMatch) => {
    let i = 0;
    let start = 0;
    let templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf(prefix, start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match,
            replacement: handleMatch(match)
        });
        start = end + 2;
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
const replace_sms_template_values = (s, sms) => {
    if (!sms)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    return replacer('{{sms.', s, (match) => {
        if (match === '{{sms.message}}') {
            return sms.message || '';
        }
        return '';
    });
};
exports.replace_sms_template_values = replace_sms_template_values;
const get_secret_names = (s) => {
    const titles = [];
    if (typeof s !== 'string')
        return titles;
    replacer('{{secrets.', s, (match) => {
        const title = match.replace('{{secrets.', '').replace('}}', '');
        titles.push(title);
        return match;
    });
    return titles;
};
exports.get_secret_names = get_secret_names;
const replace_secret_values = (s, integrations) => {
    if (!integrations)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    return replacer('{{secrets.', s, (match) => {
        var _a, _b;
        const integration = integrations.find(i => i.title === match.replace('{{secrets.', '').replace('}}', ''));
        return ((_b = (_a = integration === null || integration === void 0 ? void 0 : integration.authentication) === null || _a === void 0 ? void 0 : _a.info) === null || _b === void 0 ? void 0 : _b.access_token) || '';
    });
};
exports.replace_secret_values = replace_secret_values;
const replace_enduser_template_values = (s, enduser, options = {}) => {
    if (!enduser)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let i = 0;
    let start = 0;
    let templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{enduser.', start);
        if (start === -1)
            break;
        const end = s.indexOf('}}', start);
        if (end === -1)
            break;
        const match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match,
            replacement: (0, exports.replace_tag_template_values_for_enduser)([match], enduser, options)[0],
        });
        start = end + 2;
    }
    let replaced = s.toString();
    for (const { match, replacement } of templates) {
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_enduser_template_values = replace_enduser_template_values;
const display_time_for_seconds = (seconds) => (typeof seconds !== 'number'
    ? ''
    : seconds > 60
        ? ` (${Math.floor(seconds / 60)} Minutes)`
        : ` (${seconds} Seconds)`);
exports.display_time_for_seconds = display_time_for_seconds;
const is_full_iso_string_heuristic = (d) => {
    try {
        if (d.length < 12)
            return; // don't consider simple YYYY-MM-DD (10 characters) dates
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) { // if it's just YYYY-MM-DD, return
            return;
        }
        // ensure it does start YYYY-MM-DD but has future characters
        if (!(/\d{4}-\d{2}-\d{2}.*/.test(d))) {
            return;
        }
        const asDate = new Date(d);
        return !isNaN(asDate.getTime()) ? asDate : undefined;
    }
    catch (err) {
        return;
    }
};
exports.is_full_iso_string_heuristic = is_full_iso_string_heuristic;
const skip_due_date_as_needed = (toSkip) => (dueDateInMS) => {
    if (!dueDateInMS)
        return dueDateInMS;
    if (!(toSkip === null || toSkip === void 0 ? void 0 : toSkip.length))
        return dueDateInMS;
    let adjusted = dueDateInMS;
    for (let i = 0; i < 7; i++) { // limit to 7 iterations
        if (toSkip.includes(new Date(adjusted).getDay())) {
            adjusted += 1000 * 60 * 60 * 24;
        }
        else {
            break;
        }
    }
    return adjusted;
};
exports.skip_due_date_as_needed = skip_due_date_as_needed;
const get_flattened_fields = (objects, options) => {
    const { ignore = [], maxDepth = 5, depth = 0, includeObjectRoot } = options !== null && options !== void 0 ? options : {};
    const fields = [];
    if (depth > maxDepth) {
        return fields;
    }
    for (const o of objects) {
        if (!o || typeof o !== 'object' || Array.isArray(o))
            continue;
        for (const rootField in o) {
            if (ignore.includes(rootField))
                continue;
            const value = o[rootField];
            if (!value || typeof value !== 'object' || Array.isArray(value)) {
                fields.push(rootField);
                continue;
            }
            const field = rootField;
            // captures root field of object fields
            if (includeObjectRoot) {
                if (!fields.includes(field)) {
                    fields.push(field);
                }
            }
            // don't include root on nested fields
            const nestedFields = (0, exports.get_flattened_fields)([value], { ...options, includeObjectRoot: false, ignore: [], depth: depth + 1 });
            for (const nestedField of nestedFields) {
                const toAdd = `${field}.${nestedField}`;
                if (fields.includes(toAdd))
                    continue;
                fields.push(toAdd);
            }
        }
    }
    return fields;
};
exports.get_flattened_fields = get_flattened_fields;
const value_for_dotted_key = (v, key, o) => {
    let value = v;
    const keys = key.split('.');
    if ((o === null || o === void 0 ? void 0 : o.handleArray) && keys.length >= 2 && Array.isArray(value[keys[0]])) {
        return (0, exports.value_for_dotted_key)(value[keys[0]], keys.slice(1).join('.'), o);
    }
    for (const k of keys) {
        value = value === null || value === void 0 ? void 0 : value[k];
    }
    return value;
};
exports.value_for_dotted_key = value_for_dotted_key;
const PROTO_POLLUTION_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const add_value_for_dotted_key = (_object, field, value) => {
    const keys = field.split('.');
    // Never write through a path that could reach Object.prototype / a constructor.
    if (keys.some(k => PROTO_POLLUTION_KEYS.has(k)))
        return;
    let object = _object;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (i === keys.length - 1) {
            object[key] = value;
            continue;
        }
        object = object[key];
    }
};
exports.add_value_for_dotted_key = add_value_for_dotted_key;
exports.INVALID_PREPOPULATION_TYPES = [
    'file', // won't have file data for re-upload
    'files', // won't have file data for re-upload
    'description',
    'Question Group', // unnecessary
    'Stripe', // can't prepopulate this
    // now supported
    // "Address", // split into different patient fields and non-trivial to pre-load  
];
const get_prepopulated_responses = (fields, enduser, existingResponses, options) => (fields
    .filter(v => {
    var _a, _b;
    return ((v.prepopulateFromFields
        || (!!v.intakeField && !!((_a = options === null || options === void 0 ? void 0 : options.alwaysPrepopulateIntakeFields) === null || _a === void 0 ? void 0 : _a.includes(v.intakeField))))
        && !exports.INVALID_PREPOPULATION_TYPES.includes(v.type) && v.intakeField
        && ((v.intakeField === 'Address' &&
            (enduser.addressLineOne || enduser.addressLineTwo || enduser.zipCode || enduser.city || enduser.zipCode || enduser.state))
            || (v.intakeField === 'insurance.details' && enduser.insurance)
            || (v.intakeField === 'insuranceSecondary.details' && enduser.insuranceSecondary)
            || ((enduser === null || enduser === void 0 ? void 0 : enduser[v.intakeField]) || ((_b = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _b === void 0 ? void 0 : _b[v.intakeField]))));
})
    .map(v => {
    var _a, _b, _d, _e, _f, _g, _h, _j;
    return ({
        fieldId: v.id,
        fieldTitle: v.title,
        externalId: v.externalId,
        fieldDescription: v.description,
        fieldHtmlDescription: v.htmlDescription,
        sharedWithEnduser: v.sharedWithEnduser,
        isPrepopulatedFromEnduserField: true,
        answer: (v.type === 'Address' && v.intakeField === 'Address')
            ? {
                type: 'Address',
                value: {
                    addressLineOne: enduser.addressLineOne || '',
                    addressLineTwo: enduser.addressLineTwo || '',
                    city: enduser.city || '',
                    state: enduser.state || '',
                    zipCode: enduser.zipCode || '',
                    zipPlusFour: enduser.zipPlusFour || '',
                }
            }
            : (v.type === 'Insurance' && v.intakeField === 'insurance.details')
                ? {
                    type: 'Insurance',
                    value: enduser.insurance,
                }
                : (v.type === 'Insurance' && v.intakeField === 'insuranceSecondary.details')
                    ? {
                        type: 'Insurance',
                        value: enduser.insuranceSecondary,
                    }
                    : (v.type === 'Database Select' && typeof ((enduser === null || enduser === void 0 ? void 0 : enduser[v.intakeField]) || ((_a = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _a === void 0 ? void 0 : _a[v.intakeField])) === 'string')
                        ? {
                            type: "Database Select",
                            value: [((enduser === null || enduser === void 0 ? void 0 : enduser[v.intakeField]) || ((_b = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _b === void 0 ? void 0 : _b[v.intakeField]))]
                        }
                        : (v.type === 'Height' && ((_d = enduser.height) === null || _d === void 0 ? void 0 : _d.value))
                            ? {
                                type: 'Height',
                                value: {
                                    feet: Math.floor((parseInt(enduser.height.value) / 12)),
                                    inches: Math.floor((parseInt(enduser.height.value) % 12)),
                                }
                            }
                            : (v.type === 'number' && v.intakeField === 'weight' && ((_e = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _e === void 0 ? void 0 : _e.value))
                                ? { type: 'number', value: parseInt((_f = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _f === void 0 ? void 0 : _f.value) }
                                : (v.type === 'number' && v.intakeField === 'height' && ((_g = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _g === void 0 ? void 0 : _g.value))
                                    ? { type: 'number', value: parseInt((_h = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _h === void 0 ? void 0 : _h.value) }
                                    : {
                                        type: v.type,
                                        value: ((enduser === null || enduser === void 0 ? void 0 : enduser[v.intakeField]) || ((_j = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _j === void 0 ? void 0 : _j[v.intakeField]))
                                    }
    });
}));
exports.get_prepopulated_responses = get_prepopulated_responses;
const downloadFile = (data, options) => {
    let { name, type } = options;
    name = name || "download.txt";
    type = type || "octet/stream";
    let a = document.createElement("a");
    document.body.appendChild(a);
    a.style.display = "none";
    const blob = new Blob([data], { type });
    const url = ((options.dataIsURL && typeof data === 'string')
        ? data
        : window.URL.createObjectURL(blob));
    a.href = url;
    a.download = name;
    a.click();
    window.URL.revokeObjectURL(url);
};
exports.downloadFile = downloadFile;
const is_timezone = (value) => (typeof value === 'string' && types_models_1.TIMEZONES.includes(value));
exports.is_timezone = is_timezone;
const enduser_address_string = (e) => (`${e.addressLineOne ? e.addressLineOne : ''}${e.addressLineTwo ? ` ${e.addressLineTwo}` : ''}${e.addressLineOne || e.addressLineTwo ? ', ' : ''}${e.city ? `${e.city}, ` : ''}${e.state ? `${e.state}${e.zipCode ? ', ' : ''}` : ''}${e.zipCode ? e.zipCode : ''}${e.zipPlusFour && e.zipCode ? `-${e.zipPlusFour}` : ''}`);
exports.enduser_address_string = enduser_address_string;
const enduser_insurance_string = (i) => !i ? '' : (`${i.payerName}${i.memberId ? ` (${i.memberId})` : ''}`);
exports.enduser_insurance_string = enduser_insurance_string;
const should_show_unsubmitted_form_response_for_interval = (fr) => {
    if (!fr.createdAt)
        return false;
    // independent of (AND-ed with) the interval below; open-ended when only one side is set
    // submitted responses stay visible, since they were created by the same buggy form but completed anyway
    const range = fr.hideUnsubmittedCreatedAtRange;
    if (!fr.submittedAt && ((range === null || range === void 0 ? void 0 : range.from) || (range === null || range === void 0 ? void 0 : range.to))) {
        const createdAt = new Date(fr.createdAt).getTime();
        if ((!range.from || createdAt >= new Date(range.from).getTime())
            && (!range.to || createdAt <= new Date(range.to).getTime())) {
            return false;
        }
    }
    if (typeof fr.hideAfterUnsubmittedInMS !== 'number')
        return true;
    if (fr.hideAfterUnsubmittedInMS === -1)
        return true;
    if (new Date(fr.createdAt).getTime() + fr.hideAfterUnsubmittedInMS > Date.now())
        return true;
    return false;
};
exports.should_show_unsubmitted_form_response_for_interval = should_show_unsubmitted_form_response_for_interval;
const get_canvas_id = (v) => {
    var _a, _b;
    return ((v.source === constants_1.CANVAS_TITLE && v.externalId)
        ? v.externalId
        : (_b = (_a = v.references) === null || _a === void 0 ? void 0 : _a.find(r => r.type === constants_1.CANVAS_TITLE)) === null || _b === void 0 ? void 0 : _b.id);
};
exports.get_canvas_id = get_canvas_id;
const to_human_readable_phone_number = (phone) => {
    if (!phone) {
        return '';
    }
    // short codes and other sub-national-length values have no (XXX) XXX-XXXX form. Without this,
    // the country code slice below goes negative and '894546' renders as '+ (894) 546-'
    if (phone.replace(/\D/g, '').length < 10) {
        return phone;
    }
    if (phone.length === 10) {
        return `(${phone.substring(0, 3)}) ${phone.substring(3, 6)}-${phone.substring(6)}`;
    }
    const countryCode = phone.substring(0, phone.length - 10);
    const withoutCountryCode = phone.replace(countryCode, '');
    return `${countryCode.startsWith('+') ? '' : '+'}${countryCode} (${withoutCountryCode.substring(0, 3)}) ${withoutCountryCode.substring(3, 6)}-${withoutCountryCode.substring(6)}`;
};
exports.to_human_readable_phone_number = to_human_readable_phone_number;
const enrich_doxy_url = (url, e) => {
    var _a, _b;
    if (!e)
        return url;
    if (!(url === null || url === void 0 ? void 0 : url.includes('doxy.me')))
        return url;
    if (url.includes('?'))
        return url; // already has query params
    return (`${url}?username=${e.fname || ''}${e.fname && ' '}${e.lname || ''}&autocheckin=false&pid=${((_b = (_a = e.references) === null || _a === void 0 ? void 0 : _a.find(r => r.type === constants_1.HEALTHIE_TITLE)) === null || _b === void 0 ? void 0 : _b.id) || e.id}`);
};
exports.enrich_doxy_url = enrich_doxy_url;
const is_checkbox_custom_field_value = (value) => {
    var _a;
    if (!value)
        return false;
    if (typeof value !== 'string')
        return false;
    if (value.startsWith('checkbox:') && ((_a = value.split(':')[1]) === null || _a === void 0 ? void 0 : _a.length) === 24) {
        return true;
    }
    return false;
};
exports.is_checkbox_custom_field_value = is_checkbox_custom_field_value;
const get_care_team_primary = (e) => {
    var _a;
    if (!e)
        return;
    if (!((_a = e.assignedTo) === null || _a === void 0 ? void 0 : _a.length))
        return;
    if (e.primaryAssignee && e.assignedTo.includes(e.primaryAssignee)) {
        return e.primaryAssignee;
    }
    return e.assignedTo[0];
};
exports.get_care_team_primary = get_care_team_primary;
const emit_gtm_event = (event) => {
    try {
        if (typeof window === 'undefined' || !window.dataLayer)
            return;
        // ensure event is not empty
        if (!event || typeof event !== 'object' || Object.keys(event).length === 0)
            return;
        // ensure event has a name
        if (!event.event) {
            console.warn('GTM event does not have an "event" property', event);
            return;
        }
        window.dataLayer.push(event);
        console.log('GTM event emitted:', event);
    }
    catch (err) { }
};
exports.emit_gtm_event = emit_gtm_event;
// Find snippet keys in text, supporting both {{snippet:key}} and {{snippet.key}} syntax
const get_snippet_keys = (s) => {
    const keys = [];
    if (typeof s !== 'string')
        return keys;
    // Support {{snippet:key}} syntax (original message template format)
    replacer('{{snippet:', s, (match) => {
        const key = match.replace('{{snippet:', '').replace('}}', '');
        if (key && !keys.includes(key)) {
            keys.push(key);
        }
        return match;
    });
    // Support {{snippet.key}} syntax (for consistency with other template variables)
    replacer('{{snippet.', s, (match) => {
        const key = match.replace('{{snippet.', '').replace('}}', '');
        if (key && !keys.includes(key)) {
            keys.push(key);
        }
        return match;
    });
    return keys;
};
exports.get_snippet_keys = get_snippet_keys;
// Replace snippet templates with their values, supporting both {{snippet:key}} and {{snippet.key}} syntax
const replace_snippet_template_values = (s, snippets) => {
    if (!(snippets === null || snippets === void 0 ? void 0 : snippets.length))
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let result = s;
    // Replace {{snippet:key}} syntax (original message template format)
    result = replacer('{{snippet:', result, (match) => {
        const key = match.replace('{{snippet:', '').replace('}}', '');
        const snippet = snippets.find(snippet => snippet.key === key);
        return (snippet === null || snippet === void 0 ? void 0 : snippet.value) || '';
    });
    // Replace {{snippet.key}} syntax (for consistency with other template variables)
    result = replacer('{{snippet.', result, (match) => {
        const key = match.replace('{{snippet.', '').replace('}}', '');
        const snippet = snippets.find(snippet => snippet.key === key);
        return (snippet === null || snippet === void 0 ? void 0 : snippet.value) || '';
    });
    return result;
};
exports.replace_snippet_template_values = replace_snippet_template_values;
const resolve_integration_id = (e, integrationTitle) => {
    var _a, _b;
    return (((e === null || e === void 0 ? void 0 : e.source) === integrationTitle && e.externalId) ? e.externalId : (_b = (_a = e.references) === null || _a === void 0 ? void 0 : _a.find(r => r.type === integrationTitle)) === null || _b === void 0 ? void 0 : _b.id);
    // Replace form_response template variables with their values from form responses
};
exports.resolve_integration_id = resolve_integration_id;
// Replace form_response template variables with their values from form responses
const replace_form_response_template_values = (s, formResponse) => {
    var _a;
    if (!((_a = formResponse === null || formResponse === void 0 ? void 0 : formResponse.responses) === null || _a === void 0 ? void 0 : _a.length))
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    let result = s;
    // Handle {{form_response.externalId}} template variables
    result = replacer('{{form_response.', result, (match) => {
        var _a;
        const templateMatch = match.match(/\{\{form_response\.([^}]+)\}\}/);
        if (!templateMatch)
            return match;
        const externalId = templateMatch[1];
        const responseValue = (_a = formResponse.responses) === null || _a === void 0 ? void 0 : _a.find(r => r.externalId === externalId);
        if (!responseValue)
            return match;
        // Extract the string value from the response
        let stringValue = '';
        if (typeof responseValue.answer.value === 'string') {
            stringValue = responseValue.answer.value;
        }
        else if (typeof responseValue.answer.value === 'number') {
            stringValue = responseValue.answer.value.toString();
        }
        else if (Array.isArray(responseValue.answer.value)) {
            // For multiple choice, dropdown, etc., join with commas
            stringValue = responseValue.answer.value.join(', ');
        }
        else if (responseValue.answer.value && typeof responseValue.answer.value === 'object') {
            // For complex objects, stringify them
            stringValue = JSON.stringify(responseValue.answer.value);
        }
        return stringValue;
    });
    return result;
};
exports.replace_form_response_template_values = replace_form_response_template_values;
/**
 * The attendeeStatuses values that RESOLVE an appointment for the purposes of
 * preventBookingWhenUpcomingExists: a patient marked with any of these is free to rebook.
 * Note the exact spelling of 'No-showed' — it is not 'NoShow'.
 */
exports.BOOKING_RESOLVED_ATTENDEE_STATUSES = ['Cancelled', 'No-showed', 'Rescheduled'];
/**
 * Finds an enduser's unresolved upcoming event for a given template — the conflict that the
 * template's `preventBookingWhenUpcomingExists` setting refuses a new booking on.
 *
 * Pure: the caller supplies the candidate events (the backend from a scoped mongo query, the
 * webapp staff warning from an on-demand fetch), so the same rule decides in both places.
 *
 * An event conflicts when ALL of the following hold:
 *  - it is for the same template
 *  - it starts in the future (`nowInMS`); past appointments never block, resolved or not
 *  - it is not the event being rescheduled away (`excludeEventId`), so reschedules still work
 *  - it is not the slot currently being booked (`excludeSlot`) — a retry or a reconnected voice
 *    session re-issuing a book that already succeeded is the SAME appointment, not a second one.
 *    Only self-scheduled candidates are excused this way, because the atomic same-slot upsert we
 *    defer to matches on `wasSelfScheduled: true`: a staff-created or EHR-synced event at the same
 *    instant would be excused here but NOT caught there, which would let a second event through.
 *  - it carries no event-level cancelledAt / noShowedAt / rescheduledAt
 *  - THIS enduser is not cancelled/no-showed/rescheduled on it. An explicit attendeeStatuses entry
 *    is authoritative; only in its absence does the legacy cancelledGroupAttendees mirror count.
 *    That precedence is deliberately identical to enduser_ids_for_event_wide_completion in
 *    api/v1/event_handlers_v2/calendar.ts — Healthie and the portal cancel a group attendee by
 *    writing ONLY cancelledGroupAttendees, leaving the patient in attendees, so ignoring it would
 *    block that patient from ever rebooking.
 *  - this enduser's id appears ANYWHERE in attendees (not merely as the first enduser attendee,
 *    which is the convention elsewhere but is rarely the patient on a group event)
 *
 * Events on hold (holdUntil) are deliberately NOT excluded: an abandoned hold blocks rebooking
 * until it expires.
 *
 * @returns the first conflicting event, or undefined when booking is allowed
 */
const find_conflicting_upcoming_event = ({ events, enduserId, templateId, nowInMS, excludeEventId, excludeSlot, }) => {
    if (!enduserId || !templateId)
        return undefined;
    return events.find(e => {
        var _a, _b, _d, _e, _f;
        var _g;
        if (((_g = e.templateId) !== null && _g !== void 0 ? _g : '') !== templateId)
            return false;
        if (e.startTimeInMS <= nowInMS)
            return false;
        if (excludeEventId && e.id === excludeEventId)
            return false;
        // The slot being booked right now, with the same host: this is a retry of THIS booking, and the
        // atomic same-slot upsert downstream is the authority on whether it is available. Matched on
        // host as well as time so that a genuine second appointment at the same moment with a DIFFERENT
        // provider still conflicts, and on wasSelfScheduled so we only defer to the upsert for events
        // the upsert can actually match.
        if (excludeSlot
            && e.wasSelfScheduled
            && e.startTimeInMS === excludeSlot.startTimeInMS
            && ((_a = e.attendees) === null || _a === void 0 ? void 0 : _a.some(a => a.id === excludeSlot.hostUserId)))
            return false;
        if (e.cancelledAt || e.noShowedAt || e.rescheduledAt)
            return false;
        if (!((_b = e.attendees) === null || _b === void 0 ? void 0 : _b.some(a => a.id === enduserId)))
            return false;
        const status = (_e = (_d = e.attendeeStatuses) === null || _d === void 0 ? void 0 : _d.find(s => s.id === enduserId)) === null || _e === void 0 ? void 0 : _e.status;
        if (status) {
            // an explicit per-attendee status is authoritative
            if (exports.BOOKING_RESOLVED_ATTENDEE_STATUSES.includes(status))
                return false;
        }
        else if ((_f = e.cancelledGroupAttendees) === null || _f === void 0 ? void 0 : _f.some(c => c.id === enduserId)) {
            return false; // legacy mirror, written by Healthie / the portal with no attendeeStatuses entry
        }
        return true;
    });
};
exports.find_conflicting_upcoming_event = find_conflicting_upcoming_event;
/**
 * Checks if a potential availability slot violates any calendar event limits.
 *
 * @returns true if the slot should be EXCLUDED (violates a limit), false if allowed
 *
 * A slot is excluded if booking it would exceed the limit for any configured restriction.
 * For example, with a limit of "2 per 7 days", if there are already 2 events in the 7 days
 * BEFORE this slot, the slot is excluded.
 */
const slot_violates_calendar_event_limits = ({ slotStartTimeInMS, templateId, userId, calendarEventLimits, existingEvents, timezone, }) => {
    // No limits configured - slot is allowed
    if (!calendarEventLimits || calendarEventLimits.length === 0) {
        return false;
    }
    // Find limits that apply to this template (matches templateId OR is in otherTemplateIds)
    const relevantLimits = calendarEventLimits.filter(limit => limit.templateId === templateId
        || (limit.otherTemplateIds && limit.otherTemplateIds.includes(templateId)));
    if (relevantLimits.length === 0) {
        return false;
    }
    // Check each limit
    for (const limit of relevantLimits) {
        // Collect all template IDs for this limit (OR logic)
        const allTemplateIds = [limit.templateId, ...(limit.otherTemplateIds || [])];
        // Filter events to those matching ANY of this limit's template IDs for this user
        const userTemplateEvents = existingEvents.filter(e => {
            var _a;
            return allTemplateIds.includes((_a = e.templateId) !== null && _a !== void 0 ? _a : '') &&
                e.attendees.some(a => a.id === userId);
        });
        let eventsInPeriod = [];
        if (limit.period === 1) {
            // For 1-day limit, use calendar day logic (midnight to midnight in user's timezone)
            // Include events on the same calendar day, regardless of time
            const slotDate = new Date(slotStartTimeInMS).toLocaleString('en-US', {
                timeZone: timezone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
            eventsInPeriod = userTemplateEvents.filter(e => {
                const eventDate = new Date(e.startTimeInMS).toLocaleString('en-US', {
                    timeZone: timezone,
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                });
                return eventDate === slotDate;
            });
        }
        else {
            // For multi-day limits, use rolling window from start of calendar day
            // Get the start of the slot's calendar day in the user's timezone
            const slotDateTime = new Date(slotStartTimeInMS);
            const slotDateStr = slotDateTime.toLocaleString('en-US', {
                timeZone: timezone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
            const [month, day, year] = slotDateStr.split('/');
            // Create start of day in user's timezone, then convert to UTC
            const startOfDayLocal = new Date(`${year}-${month}-${day}T00:00:00`);
            const startOfDayUTC = new Date(startOfDayLocal.toLocaleString('en-US', { timeZone: 'UTC' }));
            const tzOffset = startOfDayLocal.getTime() - startOfDayUTC.getTime();
            const startOfDayInMS = slotStartTimeInMS - (slotStartTimeInMS % (24 * 60 * 60 * 1000)) - tzOffset;
            // Look back (N-1) days from the start of the current day, since we include the current day
            // Example: 7-day limit = current day + previous 6 days = 7 total days
            const periodStart = startOfDayInMS - ((limit.period - 1) * 24 * 60 * 60 * 1000);
            const periodEnd = startOfDayInMS + (24 * 60 * 60 * 1000); // end of current day
            eventsInPeriod = userTemplateEvents.filter(e => e.startTimeInMS >= periodStart && e.startTimeInMS < periodEnd);
        }
        // If we're at or over the limit, this slot violates the restriction
        if (eventsInPeriod.length >= limit.limit) {
            return true; // Exclude this slot
        }
    }
    return false; // All limits satisfied, slot is allowed
};
exports.slot_violates_calendar_event_limits = slot_violates_calendar_event_limits;
/**
 * Validates that all custom fields referenced in conditional logic exist in the organization's configuration.
 * Used to detect configuration errors in Journeys and Triggers before endusers encounter them.
 *
 * @param conditions - The conditional logic object (enduserCondition or enduserConditions)
 * @param validFields - Set of custom field names that exist in organization settings
 * @returns Array of field names that are referenced but don't exist
 *
 * @example
 * const validFields = new Set(['customField1', 'customField2'])
 * const conditions = { condition: { customField3: 'value' } }
 * const missing = validate_custom_field_references(conditions, validFields)
 * // Returns: ['customField3']
 */
const validate_custom_field_references = (conditions, validFields) => {
    if (!conditions || (0, exports.object_is_empty)(conditions)) {
        return [];
    }
    // Built-in fields that should not be validated as custom fields
    // These are standard Enduser model fields or special derived fields
    const BUILT_IN_FIELDS = new Set([
        // Derived fields
        'Age',
        'BMI',
        'Journeys',
        'Programs',
        'Tags', // capitalized version
        'tags', // lowercase version used in actual conditions
        'Healthie ID',
        'insurance.payerName', // Insurance Primary
        'insuranceSecondary.payerName', // Insurance Secondary
        exports.UPCOMING_EVENT_COUNT_KEY, // '__upcomingEvents__'
        // All fields from ALL_ENDUSER_FIELDS_TO_DISPLAY_NAME
        ...Object.keys(constants_1.ALL_ENDUSER_FIELDS_TO_DISPLAY_NAME),
        // All readonly fields
        ...Object.keys(constants_1.READONLY_ENDUSER_FIELDS_TO_DISPLAY_NAME),
        // All nested path fields (insurance fields, etc.)
        ...Object.keys(constants_1.ENDUSER_FIELDS_WITH_NESTED_PATHS_DISPLAY_NAME),
    ]);
    const missingFields = new Set();
    const checkConditions = (obj) => {
        if (!obj || typeof obj !== 'object') {
            return;
        }
        // Handle compound conditions ($and, $or)
        if (obj.$and && Array.isArray(obj.$and)) {
            obj.$and.forEach((cond) => checkConditions(cond));
        }
        if (obj.$or && Array.isArray(obj.$or)) {
            obj.$or.forEach((cond) => checkConditions(cond));
        }
        // Check the 'condition' object which contains the actual field references
        if (obj.condition && typeof obj.condition === 'object') {
            for (const fieldName in obj.condition) {
                // Skip if it's a built-in field
                if (BUILT_IN_FIELDS.has(fieldName)) {
                    continue;
                }
                // If it's not a built-in field and not in validFields, it's missing
                if (!validFields.has(fieldName)) {
                    missingFields.add(fieldName);
                }
            }
        }
    };
    checkConditions(conditions);
    return Array.from(missingFields).sort();
};
exports.validate_custom_field_references = validate_custom_field_references;
function calculateTimeTrackDuration(timestamps, closedAt) {
    let totalMS = 0;
    let lastStart = null;
    for (const event of timestamps) {
        if (event.type === 'start' || event.type === 'resume') {
            lastStart = event.timestamp;
        }
        else if (event.type === 'pause' && lastStart) {
            totalMS += new Date(event.timestamp).getTime() - new Date(lastStart).getTime();
            lastStart = null;
        }
    }
    // If still running (not paused) and closedAt is set, add final interval
    if (lastStart && closedAt) {
        totalMS += new Date(closedAt).getTime() - new Date(lastStart).getTime();
    }
    return Math.round(totalMS);
}
function formatDuration(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (num) => num.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
function constructT2BaseURL(isStaging) {
    return `https://${isStaging ? 'staging-' : ''}app.tellescope.com`;
}
//# sourceMappingURL=utils.js.map