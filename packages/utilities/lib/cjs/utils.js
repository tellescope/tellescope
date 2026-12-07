"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculate_days_between_dates = exports.parse_date_string = exports.yyyy_mm_dd_padded = exports.mm_dd_yyyy = exports.yyyy_mm_dd_numeric = exports.yyyy_mm_dd = exports.formatted_date_hh_mm = exports.get_add_to_gcal_link = exports.formatted_date = exports.get_time_values = exports.MONTHS = exports.MONTHS_FULL = exports.sorted_records = exports.wait = exports.findFirstUnansweredField = exports.throwFunction = exports.ensure_https_url = exports.is_https_embed_url = exports.HTTPS_EMBED_URL_PATTERN = exports.to_absolute_url = exports.build_portal_link_string = exports.build_content_link_string = exports.build_shared_file_link_string = exports.build_file_link_string = exports.build_form_group_link_string = exports.build_form_link_string = exports.build_link_string = exports.getTemplatedData = exports.parse_link_template = exports.map_object = exports.format_stripe_subscription_interval = exports.truncate_string = exports.defined_fields = exports.user_is_active = exports.user_display_name = exports.objects_equivalent = exports.to_object_id = exports.url_safe_path = exports.is_whitespace = exports.matching_fields = exports.is_object = exports.filter_object = exports.is_defined = exports.is_truthy = exports.object_is_empty = exports.first_letter_lowercase = exports.first_letter_capitalized = exports.user_is_locked_out = exports.user_is_admin = exports.ObjectId = void 0;
exports.get_enduser_field_value_for_key = exports.age_for_dob_mmddyyyy = exports.replace_keys_and_values_in_object = exports.get_conditional_logic_values = exports.evaluate_conditional_logic_for_medication_title = exports.title_matches_partials = exports.evaluate_string_field_comparison = exports.evaluate_conditional_logic = exports.shuffle_array_in_place = exports.plaintext_for_managed_content_record = exports.sanitize_html = exports.timezone_for_enduser = exports.safeJSONParseTemplate = exports.safeJSONParse = exports.payment_cost_to_string = exports.read_local_storage = exports.update_local_storage = exports.is_organization_owner = exports.form_response_value_to_string = exports.is_table_input_response = exports.user_has_record_access = exports.is_suborganization = exports.matches_organization = exports.getDefaultPortalURL = exports.getPublicFileURL = exports.getOrgnizationFaviconURL = exports.getOrgnizationLogoURL = exports.getBuiltInPublicFileName = exports.getApiURL = exports.getEnvironment = exports.setLocalPortalURL = exports.setLocalApiURL = exports.isLocalDevOrigin = exports.TEST_API_URL = exports.STAGING_API_URL = exports.PROD_API_URL = exports.query_string_for_object = exports.sanitize_user_html_with_iframes = exports.DEFAULT_IFRAME_SANDBOX = exports.sanitize_user_html = exports.sanitize_html_for_cms = exports.sanitize_html_with_links = exports.remove_image_tags = exports.remove_style_tags = exports.remove_script_tags = exports.time_for_calendar_event = exports.fullMonth_day_year = exports.calculate_date_difference_for_set_fields = exports.calculate_days_between_dates_from_enduser = exports.resolve_date_value = void 0;
exports.get_utm_params = exports.TRACKED_URL_PARAMS = exports.is_out_of_office = exports.color_for_classification = exports.classification_for_vital = exports.SMS_UNSUBSCRIBE_KEYWORDS = exports.satisfies_vital_comparison = exports.chargebee_answer_is_confirmed = exports.field_can_autosubmit = exports.field_can_autoadvance = exports.decodeJWT = exports.validate_organization_for_develop_health = exports.validate_user_for_develop_health = exports.validate_enduser_for_develop_health = exports.vitl_gender = exports.vitl_date_of_birth = exports.vitl_zipcode = exports.five_digit_zipcode = exports.validate_enduser_for_vitl = exports.validate_enduser_for_script_sure = exports.validate_enduser_for_dose_spot = exports.validate_enduser_for_smart_meter = exports.validate_enduser_for_gogo = exports.json_error_string = exports.validate_enduser_for_candid = exports.validate_provider_for_candid = exports.validate_organization_for_candid = exports.validate_insurance_for_eligibility = exports.insurance_relationships_for_field = exports.weighted_round_robin = exports.responses_satisfy_conditions = exports.calculate_bmi_from_responses = exports.calculate_bmi = exports.FORM_LOGIC_URL_PARAMETER = exports.FORM_LOGIC_CALCULATED_FIELDS = exports.calculate_form_scoring = exports.batch_array = exports.capture_is_supported = exports.get_next_reminder_timestamp = exports.mfa_is_enabled = exports.decode_email_for_display = exports.URIDecodeEmail = exports.get_recent_outbound_communication_date = exports.get_recent_engagement_date = exports.MM_DD_YYYY_to_YYYY_MM_DD = exports.YYYY_MM_DD_to_MM_DD_YYYY = exports.getLocalTimezone = exports.string_matches_key_or_value = exports.evaluate_conditional_logic_for_enduser_fields = exports.UPCOMING_EVENT_COUNT_KEY = void 0;
exports.resolve_integration_id = exports.replace_snippet_template_values = exports.get_snippet_keys = exports.emit_gtm_event = exports.get_care_team_primary = exports.is_checkbox_custom_field_value = exports.enrich_doxy_url = exports.to_human_readable_phone_number = exports.get_canvas_id = exports.should_show_unsubmitted_form_response_for_interval = exports.enduser_insurance_string = exports.enduser_address_string = exports.is_timezone = exports.downloadFile = exports.get_prepopulated_responses = exports.INVALID_PREPOPULATION_TYPES = exports.add_value_for_dotted_key = exports.value_for_dotted_key = exports.get_flattened_fields = exports.skip_due_date_as_needed = exports.is_full_iso_string_heuristic = exports.display_time_for_seconds = exports.replace_enduser_template_values = exports.replace_secret_values = exports.get_secret_names = exports.replace_sms_template_values = exports.replace_form_field_template_values = exports.form_response_score_template = exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX = exports.replace_order_template_values = exports.replace_medication_template_values = exports.replace_calendar_event_template_values = exports.field_value_sentinels = exports.replace_purchase_template_values = exports.replace_tag_template_values_for_enduser = exports.read_public_form_restart_url = exports.save_public_form_restart_url = exports.remove_legacy_public_form_restart_url = exports.public_form_restart_url = exports.PUBLIC_FORM_INTAKE_URL_PARAMS = exports.LEGACY_PUBLIC_FORM_RESTART_URL_KEY = exports.PUBLIC_FORM_RESTART_URL_KEY = exports.sanitized_page_location = exports.reset_captured_url_credentials = exports.get_captured_url_param = exports.scrub_url_credentials = exports.remove_query_params = exports.WEBAPP_URL_CREDENTIAL_RULES = exports.PORTAL_URL_CREDENTIAL_RULES = exports.append_current_utm_params = void 0;
exports.constructT2BaseURL = exports.formatDuration = exports.calculateTimeTrackDuration = exports.validate_custom_field_references = exports.slot_violates_calendar_event_limits = exports.find_conflicting_upcoming_event = exports.BOOKING_RESOLVED_ATTENDEE_STATUSES = exports.replace_form_response_template_values = void 0;
var types_models_1 = require("@tellescope/types-models");
var constants_1 = require("@tellescope/constants");
var sanitize_html_1 = __importDefault(require("sanitize-html"));
var luxon_1 = require("luxon");
var objectid_1 = require("./ObjectId/objectid");
Object.defineProperty(exports, "ObjectId", { enumerable: true, get: function () { return objectid_1.ObjectId; } });
__exportStar(require("./ai_summary"), exports);
__exportStar(require("./translation"), exports);
var user_is_admin = function (u) { var _a; return u.type === 'enduser' ? false : !!((_a = u === null || u === void 0 ? void 0 : u.roles) === null || _a === void 0 ? void 0 : _a.includes(constants_1.ADMIN_ROLE)); };
exports.user_is_admin = user_is_admin;
// lockedOutUntil: -1 => not locked, 0 => locked indefinitely, > 0 => locked until unix time in MS
// by default only explicit locks count, mirroring billable-user logic in the /usage endpoint
// pass includeFailedLoginAttempts to also count automatic lockout (10+ failed logins), mirroring isAccountAccessible in the API
var user_is_locked_out = function (u, options) { return ((typeof u.lockedOutUntil === 'number' && (u.lockedOutUntil === 0 || u.lockedOutUntil > Date.now()))
    || (!!(options === null || options === void 0 ? void 0 : options.includeFailedLoginAttempts) && typeof u.failedLoginAttempts === 'number' && u.failedLoginAttempts >= 10)); };
exports.user_is_locked_out = user_is_locked_out;
var first_letter_capitalized = function (s) {
    if (s === void 0) { s = ''; }
    return s.charAt(0).toUpperCase() + s.slice(1);
};
exports.first_letter_capitalized = first_letter_capitalized;
var first_letter_lowercase = function (s) {
    if (s === void 0) { s = ''; }
    return s.charAt(0).toLowerCase() + s.slice(1);
};
exports.first_letter_lowercase = first_letter_lowercase;
var object_is_empty = function (o) { return Object.keys(o).length === 0 && o.constructor === Object; };
exports.object_is_empty = object_is_empty;
var is_truthy = function (f) { return !!f; };
exports.is_truthy = is_truthy;
var is_defined = function (f) { return f !== undefined; };
exports.is_defined = is_defined;
var filter_object = function (o, validator) {
    if (o === void 0) { o = {}; }
    if (validator === void 0) { validator = exports.is_defined; }
    var newObject = {};
    for (var f in o) {
        var value = o[f];
        if (validator(value))
            newObject[f] = value;
    }
    return newObject;
};
exports.filter_object = filter_object;
var is_object = function (obj) { return typeof obj === "object" && obj !== null; };
exports.is_object = is_object;
// fields that are defined and match by equality
var matching_fields = function (fields, o1, o2) {
    var matches = {};
    for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
        var k = fields_1[_i];
        if (o1[k] && o1[k] === o2[k]) { // may need deeper equality check for objects
            matches[k] = o1[k];
        }
    }
    return matches;
};
exports.matching_fields = matching_fields;
var WHITE_SPACE_EXP = /^\s*$/;
var is_whitespace = function (s) {
    if (s === void 0) { s = ''; }
    return WHITE_SPACE_EXP.test(s);
};
exports.is_whitespace = is_whitespace;
var url_safe_path = function (p) {
    if (p === void 0) { p = ''; }
    return p.replace(/_/g, '-');
};
exports.url_safe_path = url_safe_path;
var to_object_id = function (s) {
    if (s === void 0) { s = ''; }
    return new objectid_1.ObjectId(s);
};
exports.to_object_id = to_object_id;
var objects_equivalent = function (o1, o2) {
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
    var k1 = Object.keys(o1), k2 = Object.keys(o2);
    for (var _i = 0, k1_1 = k1; _i < k1_1.length; _i++) { // keys must be equal sets
        var k = k1_1[_i];
        if (!k2.includes(k))
            return false;
    }
    for (var _a = 0, k2_1 = k2; _a < k2_1.length; _a++) { // keys must be equal sets
        var k = k2_1[_a];
        if (!k1.includes(k))
            return false;
    }
    for (var _b = 0, k1_2 = k1; _b < k1_2.length; _b++) { // recurse in case 
        var k = k1_2[_b];
        if (!(0, exports.objects_equivalent)(o1[k], o2[k])) {
            return false;
        }
    }
    return true;
};
exports.objects_equivalent = objects_equivalent;
var user_display_name = function (user) {
    if (!user)
        return '';
    var fname = user.fname, lname = user.lname, email = user.email, phone = user.phone, id = user.id, displayName = user.displayName, internalDisplayName = user.internalDisplayName;
    if (internalDisplayName)
        return internalDisplayName;
    if (fname && lname)
        return "".concat(fname, " ").concat(lname);
    if (fname)
        return fname;
    if (displayName)
        return displayName;
    if (email)
        return email;
    if (phone)
        return phone;
    if (id)
        return "User ".concat(id);
    return '';
};
exports.user_display_name = user_display_name;
var user_is_active = function (user, options) {
    if (!user)
        return null;
    var activeThresholdMS = (options === null || options === void 0 ? void 0 : options.activeThresholdMS) || 300000; // 5 minutes
    var inactiveThresholdMS = (options === null || options === void 0 ? void 0 : options.inactiveThresholdMS) || 1500000; // 15 minutes
    if (activeThresholdMS < 0)
        throw new Error('activeThresholdMS must be positive');
    if (inactiveThresholdMS < 0)
        throw new Error('inactiveThresholdMS must be positive');
    var lastLogout = new Date(user.lastLogout).getTime();
    var lastActive = new Date(user.lastActive).getTime();
    if (lastLogout > lastActive)
        return 'Unavailable';
    if (Date.now() - lastActive < activeThresholdMS)
        return 'Active';
    if (Date.now() - lastActive < inactiveThresholdMS)
        return 'Away';
    return 'Unavailable';
};
exports.user_is_active = user_is_active;
var defined_fields = function (o) {
    var filtered = {};
    for (var field in o) {
        if (o[field] !== undefined)
            filtered[field] = o[field];
    }
    return filtered;
};
exports.defined_fields = defined_fields;
var truncate_string = function (s, options) {
    var _a, _b;
    if (s === void 0) { s = ''; }
    if (options === void 0) { options = {}; }
    if (typeof s !== 'string')
        return ''; // safeguard
    if (typeof options.length === 'number' && options.length < 0)
        throw new Error("Length must be positive");
    var showEllipsis = (_a = options.showEllipsis) !== null && _a !== void 0 ? _a : true;
    var length = (_b = options.length) !== null && _b !== void 0 ? _b : 25;
    return (s.substring(0, length) +
        (showEllipsis && s.length > length ? '...' : ''));
};
exports.truncate_string = truncate_string;
// Helper function to format Stripe subscription interval display
var format_stripe_subscription_interval = function (interval, intervalCount) {
    if (!interval || !intervalCount)
        return '/month'; // default fallback
    if (intervalCount === 1) {
        return "/".concat(interval); // "/month", "/week", "/year", "/day"
    }
    // Pluralize the interval
    var pluralInterval = interval === 'day' ? 'days'
        : interval === 'week' ? 'weeks'
            : interval === 'month' ? 'months'
                : interval === 'year' ? 'years'
                    : interval;
    return "/".concat(intervalCount, " ").concat(pluralInterval); // "/12 weeks", "/3 months", etc.
};
exports.format_stripe_subscription_interval = format_stripe_subscription_interval;
var map_object = function (object, handler) { return (Object.keys(object).map(function (key) { return handler(key, object[key]); })); };
exports.map_object = map_object;
var _a = [0, 1, 2, 3], LINK_START = _a[0], LINK_END = _a[1], TEXT_START = _a[2], TEXT_END = _a[3];
var parse_link_template = function (text, startFrom) {
    var start = 0;
    var state = LINK_START;
    var linkChars = [];
    var linkTextChars = [];
    var additionalOpenBraceCount = 0;
    for (var i = startFrom || 0; i < text.length; i++) {
        var char = text[i];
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
var findTemplateElement = function (text) {
    var startIndex = text.indexOf('{{');
    if (startIndex === -1)
        return undefined;
    var endIndex = text.indexOf('}}');
    if (endIndex === -1)
        return undefined;
    // omits start '{{' with +2, endIndex is not inclusive, so it omits last '}}' 
    return text.substring(startIndex + 2, endIndex);
};
var getTemplatedData = function (text) {
    var value = findTemplateElement(text);
    var badValue = function (reason) {
        if (reason === void 0) { reason = ''; }
        throw Error("Unrecognized template field: ".concat(value).concat(reason && " (".concat(reason, ")")));
    };
    if (value === undefined)
        return badValue();
    if (value.startsWith('forms') || value.startsWith('form_groups')) {
        var _a = value.split('.'), _1 = _a[0], formId = _a[1], _field = _a[2], rest = _a.slice(3);
        var field = _field + (rest.length
            ? ('.' + rest.join('.'))
            : '');
        if (field.startsWith('link')) {
            return { id: formId, displayName: field.substring(5) };
        }
        return badValue();
    }
    if (value.startsWith('files')) {
        var _b = value.split('.'), _2 = _b[0], fileId = _b[1], field = _b[2];
        // 'shared-link' is the same link for a recipient who is not the patient; it differs only in how
        // the server treats the patient's MFA and OTP recovery, so it renders identically here
        if (field.startsWith('shared-link')) {
            return { id: fileId, displayName: field.substring(12) };
        }
        if (field.startsWith('link')) {
            return { id: fileId, displayName: field.substring(5) };
        }
        throw Error("Unrecognized template field: ".concat(value));
    }
    if (value.startsWith('content')) {
        var _d = value.split('.'), _3 = _d[0], fileId = _d[1], field = _d[2];
        if (field.startsWith('link')) {
            return { id: fileId, displayName: field.substring(5) };
        }
        throw Error("Unrecognized template field: ".concat(value));
    }
    if (value.startsWith('portal.')) {
        var _e = value.split('.'), _4 = _e[0], action = _e[1], pageWithText = _e[2];
        if (action.startsWith('link') && pageWithText) {
            var _f = pageWithText.split(':').map(function (s) { return s.trim(); }), page = _f[0], displayName = _f[1];
            if (page && displayName) {
                return { page: page, displayName: displayName };
            }
        }
        throw Error("Unrecognized template field: ".concat(value));
    }
    return badValue();
};
exports.getTemplatedData = getTemplatedData;
var build_link_string = function (d) { return "{".concat(d.url, "}[").concat(d.displayName, "]"); };
exports.build_link_string = build_link_string;
var build_form_link_string = function (d) { return "{{forms.".concat(d.id, ".link:").concat(d.displayName, "}}"); };
exports.build_form_link_string = build_form_link_string;
var build_form_group_link_string = function (d) { return "{{form_groups.".concat(d.id, ".link:").concat(d.displayName, "}}"); };
exports.build_form_group_link_string = build_form_group_link_string;
var build_file_link_string = function (d) { return "{{files.".concat(d.id, ".link:").concat(d.displayName, "}}"); };
exports.build_file_link_string = build_file_link_string;
// For sharing a document with someone who is NOT the patient. The session it mints is confined to
// this one file, skips the organization's MFA requirement (the recipient cannot answer a challenge
// sent to the patient), and is refused OTP recovery for the same reason.
var build_shared_file_link_string = function (d) { return "{{files.".concat(d.id, ".shared-link:").concat(d.displayName, "}}"); };
exports.build_shared_file_link_string = build_shared_file_link_string;
var build_content_link_string = function (d) { return "{{content.".concat(d.id, ".link:").concat(d.displayName, "}}"); };
exports.build_content_link_string = build_content_link_string;
var build_portal_link_string = function (d) { return "{{portal.link.".concat(d.page, ":").concat(d.displayName, "}}"); };
exports.build_portal_link_string = build_portal_link_string;
var to_absolute_url = function (link) { return link.startsWith('http') ? link : '//' + link; }; // ensure absolute url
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
var is_https_embed_url = function (url) { return (typeof url === 'string' && exports.HTTPS_EMBED_URL_PATTERN.test(url)); };
exports.is_https_embed_url = is_https_embed_url;
var ensure_https_url = function (url) {
    if (!url)
        return url;
    if (url.startsWith('http://') || url.startsWith('https://'))
        return url;
    return "https://".concat(url);
};
exports.ensure_https_url = ensure_https_url;
var throwFunction = function (s) { throw s; };
exports.throwFunction = throwFunction;
var findFirstUnansweredField = function (fields, existingResponses) {
    var _a;
    if (!existingResponses || existingResponses.length === 0) {
        return undefined;
    }
    // Create a simple map of field responses for quick lookup
    var responseMap = new Map(existingResponses.map(function (r) { return [r.fieldId, r]; }));
    // Find root field
    var rootField = fields.find(function (f) { return f.previousFields.find(function (p) { return p.type === 'root'; }); });
    if (!rootField)
        return undefined;
    // Traverse fields in order to find first unanswered
    var visited = new Set();
    var toProcess = [rootField];
    var _loop_1 = function () {
        var currentField = toProcess.shift();
        if (visited.has(currentField.id))
            return "continue";
        visited.add(currentField.id);
        // Check if this field has a response
        var response = responseMap.get(currentField.id);
        if (!response || !((_a = response.answer) === null || _a === void 0 ? void 0 : _a.value)) {
            return { value: currentField.id };
        }
        // Add next fields to process
        var nextFields = fields.filter(function (f) {
            return f.previousFields.some(function (p) { var _a; return p.type !== 'root' && ((_a = p.info) === null || _a === void 0 ? void 0 : _a.fieldId) === currentField.id; });
        });
        toProcess.push.apply(toProcess, nextFields);
    };
    while (toProcess.length > 0) {
        var state_1 = _loop_1();
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return undefined; // All questions are answered
};
exports.findFirstUnansweredField = findFirstUnansweredField;
var wait = function (f, ms) {
    if (ms === void 0) { ms = 1000; }
    return new Promise(function (resolve, reject) {
        setTimeout(function () { return f ? f.then(resolve).catch(reject) : resolve(); }, ms);
    });
};
exports.wait = wait;
var sorted_records = function (records, options) {
    return __spreadArray([], records, true).sort(function (_r1, _r2) {
        var _a, _b;
        var r1 = (options === null || options === void 0 ? void 0 : options.direction) === 'oldFirst' ? _r2 : _r1;
        var r2 = (options === null || options === void 0 ? void 0 : options.direction) === 'oldFirst' ? _r1 : _r2;
        var result = (new Date(r1[(_a = options === null || options === void 0 ? void 0 : options.key) !== null && _a !== void 0 ? _a : 'createdAt']).getTime()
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
var get_time_values = function (date, options) {
    var dayOfMonth = date.getDate();
    var monthNumber = date.getMonth() + 1;
    var month = ((options === null || options === void 0 ? void 0 : options.fullMonth) ? exports.MONTHS_FULL : exports.MONTHS)[monthNumber - 1];
    var hours = date.getHours();
    var minutesRaw = date.getMinutes();
    var secondsRaw = date.getSeconds();
    var seconds = secondsRaw >= 10 ? secondsRaw : "0".concat(secondsRaw);
    var minutes = minutesRaw >= 10 ? minutesRaw : "0".concat(minutesRaw);
    var year = date.getFullYear();
    var amPm = hours < 12 ? 'am' : 'pm';
    var hoursAmPm = (hours === 0
        ? 12
        : hours <= 12 ? hours : hours - 12);
    return { dayOfMonth: dayOfMonth, monthNumber: monthNumber, month: month, hours: hours, hoursAmPm: hoursAmPm, amPm: amPm, minutes: minutes, year: year, seconds: seconds };
};
exports.get_time_values = get_time_values;
var formatted_date = function (date) {
    var _a = (0, exports.get_time_values)(date), dayOfMonth = _a.dayOfMonth, month = _a.month, year = _a.year, hoursAmPm = _a.hoursAmPm, amPm = _a.amPm, minutes = _a.minutes;
    if (isNaN(dayOfMonth)
        || !month
        || isNaN(year)
        || isNaN(hoursAmPm)
        || !amPm
        || (typeof minutes === 'number' && isNaN(minutes))) {
        return '';
    }
    return "".concat(month, " ").concat(dayOfMonth, " ").concat(year, ", ").concat(hoursAmPm, ":").concat(minutes).concat(amPm);
};
exports.formatted_date = formatted_date;
var get_add_to_gcal_link = function (event) {
    var start = luxon_1.DateTime.fromMillis(event.startTimeInMS, { zone: 'UTC' });
    var end = luxon_1.DateTime.fromMillis(event.startTimeInMS + event.durationInMinutes * 60 * 1000, { zone: 'UTC' });
    var startString = "".concat(start.toFormat('yyyyLLdd'), "T").concat(start.toFormat('HHmmss'), "Z");
    var endString = "".concat(end.toFormat('yyyyLLdd'), "T").concat(end.toFormat('HHmmss'), "Z");
    var description = event.displayDescription || event.description || '';
    var videoURL = (event.videoURL || event.externalVideoURL || event.healthieZoomJoinURL);
    return ("https://calendar.google.com/calendar/render?action=TEMPLATE&text=".concat((event.displayTitle || event.title).replaceAll(' ', '+'), "&details=").concat(videoURL || '').concat(videoURL ? '<br/>' : '').concat(description, "&dates=").concat(startString, "/").concat(endString));
};
exports.get_add_to_gcal_link = get_add_to_gcal_link;
var formatted_date_hh_mm = function (date) {
    var _a = (0, exports.get_time_values)(date), minutes = _a.minutes, hoursAmPm = _a.hoursAmPm, amPm = _a.amPm;
    return "".concat(hoursAmPm, ":").concat(minutes).concat(amPm);
};
exports.formatted_date_hh_mm = formatted_date_hh_mm;
/** @deprecated uses month name instead of number */
var yyyy_mm_dd = function (date) {
    var _a = (0, exports.get_time_values)(date), dayOfMonth = _a.dayOfMonth, month = _a.month, year = _a.year;
    return "".concat(year, "-").concat(month, "-").concat(dayOfMonth);
};
exports.yyyy_mm_dd = yyyy_mm_dd;
var yyyy_mm_dd_numeric = function (date) {
    var _a = (0, exports.get_time_values)(date), dayOfMonth = _a.dayOfMonth, monthNumber = _a.monthNumber, year = _a.year;
    return "".concat(year, "-").concat(monthNumber, "-").concat(dayOfMonth);
};
exports.yyyy_mm_dd_numeric = yyyy_mm_dd_numeric;
var mm_dd_yyyy = function (date) {
    var _a = (0, exports.get_time_values)(date), dayOfMonth = _a.dayOfMonth, monthNumber = _a.monthNumber, year = _a.year;
    return "".concat(monthNumber < 10 ? '0' : '').concat(monthNumber, "-").concat(dayOfMonth < 10 ? '0' : '').concat(dayOfMonth, "-").concat(year);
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
var yyyy_mm_dd_padded = function (date) {
    var _a = (0, exports.get_time_values)(date), dayOfMonth = _a.dayOfMonth, monthNumber = _a.monthNumber, year = _a.year;
    return "".concat(year, "-").concat(monthNumber < 10 ? '0' : '').concat(monthNumber, "-").concat(dayOfMonth < 10 ? '0' : '').concat(dayOfMonth);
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
var parse_date_string = function (dateString) {
    if (!dateString)
        return null;
    // Try ISO format first (with or without time)
    var parsed = luxon_1.DateTime.fromISO(dateString, { zone: 'utc' });
    if (parsed.isValid) {
        return parsed;
    }
    // Try MM-DD-YYYY format (common in US date entry)
    if (constants_1.MM_DD_YYYY_REGEX.test(dateString)) {
        var _a = dateString.split('-').map(Number), month = _a[0], day = _a[1], year = _a[2];
        parsed = luxon_1.DateTime.fromObject({ year: year, month: month, day: day }, { zone: 'utc' });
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
var calculate_days_between_dates = function (date1, date2) {
    // Handle $now special case - use current UTC time
    var d1 = date1 === '$now'
        ? luxon_1.DateTime.utc()
        : (date1 instanceof Date ? luxon_1.DateTime.fromJSDate(date1, { zone: 'utc' }) : (0, exports.parse_date_string)(date1));
    var d2 = date2 === '$now'
        ? luxon_1.DateTime.utc()
        : (date2 instanceof Date ? luxon_1.DateTime.fromJSDate(date2, { zone: 'utc' }) : (0, exports.parse_date_string)(date2));
    if (!d1 || !d1.isValid) {
        throw new Error("Invalid date1: ".concat(date1));
    }
    if (!d2 || !d2.isValid) {
        throw new Error("Invalid date2: ".concat(date2));
    }
    // Use Luxon's diff method to get the difference in days
    // startOf('day') ensures we're comparing dates at midnight UTC, avoiding partial day issues
    var diff = d2.startOf('day').diff(d1.startOf('day'), 'days');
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
var resolve_date_value = function (dateRef, enduserFields) {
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
var calculate_days_between_dates_from_enduser = function (date1Ref, date2Ref, enduserFields) {
    var date1Value = (0, exports.resolve_date_value)(date1Ref, enduserFields);
    var date2Value = (0, exports.resolve_date_value)(date2Ref, enduserFields);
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
var calculate_date_difference_for_set_fields = function (dateDifferenceOptions, enduserFields, fieldName, silent) {
    if (silent === void 0) { silent = false; }
    try {
        if (!dateDifferenceOptions) {
            if (!silent) {
                console.error("Date Difference field '".concat(fieldName, "' is missing dateDifferenceOptions"));
            }
            return '';
        }
        var daysDifference = (0, exports.calculate_days_between_dates_from_enduser)(dateDifferenceOptions.date1, dateDifferenceOptions.date2, enduserFields);
        return daysDifference;
    }
    catch (error) {
        if (!silent) {
            console.error("Error calculating date difference for field '".concat(fieldName, "':"), error);
        }
        return '';
    }
};
exports.calculate_date_difference_for_set_fields = calculate_date_difference_for_set_fields;
var fullMonth_day_year = function (date) {
    var _a = (0, exports.get_time_values)(date, { fullMonth: true }), dayOfMonth = _a.dayOfMonth, month = _a.month, year = _a.year;
    return "".concat(month, " ").concat(dayOfMonth, ", ").concat(year);
};
exports.fullMonth_day_year = fullMonth_day_year;
var time_for_calendar_event = function (event) {
    var start = new Date(event.startTimeInMS);
    var end = new Date(event.startTimeInMS + event.durationInMinutes * 60 * 1000);
    var _a = (0, exports.get_time_values)(start), hoursAmPm = _a.hoursAmPm, minutes = _a.minutes, amPm = _a.amPm;
    var _b = (0, exports.get_time_values)(end), hoursEnd = _b.hoursAmPm, minutesEnd = _b.minutes, amPmEnd = _b.amPm;
    return "".concat(hoursAmPm, ":").concat(minutes).concat(amPm === amPmEnd ? '' : amPm, "-").concat(hoursEnd, ":").concat(minutesEnd).concat(amPmEnd);
};
exports.time_for_calendar_event = time_for_calendar_event;
/**
 * @deprecated Use {@link sanitize_user_html} for any HTML that will be rendered (e.g. via
 * `dangerouslySetInnerHTML`). This helper is retained for the validation/escaping path, where it
 * operates on plain field values and is intentionally minimal so it does not alter their contents.
 */
var remove_script_tags = function (s) { return s.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ''); };
exports.remove_script_tags = remove_script_tags;
var remove_style_tags = function (s) { return s.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, ''); };
exports.remove_style_tags = remove_style_tags;
var remove_image_tags = function (s) { return s.replace(/<img[\s\S]*?>/gi, ''); };
exports.remove_image_tags = remove_image_tags;
// Sanitizes HTML to allow safe hyperlinks and basic text formatting while removing potentially harmful tags
var sanitize_html_with_links = function (html) {
    return (0, sanitize_html_1.default)(html, {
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
            'a': function (tagName, attribs) {
                var href = attribs.href || '';
                // Add target="_blank" and security attributes for external links
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return {
                        tagName: tagName,
                        attribs: __assign(__assign({}, attribs), { target: '_blank', rel: 'noopener noreferrer' })
                    };
                }
                return { tagName: tagName, attribs: attribs };
            }
        },
        // Allow only safe protocols for images
        allowedSchemesByTag: {
            img: ['http', 'https', 'data']
        }
    });
};
exports.sanitize_html_with_links = sanitize_html_with_links;
// Sanitizes HTML for CMS content - allows rich formatting while blocking XSS attacks
// More permissive than sanitize_html_with_links to support headers, lists, tables, etc.
var sanitize_html_for_cms = function (html) {
    return (0, sanitize_html_1.default)(html, {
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
            'a': function (tagName, attribs) {
                var href = attribs.href || '';
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return {
                        tagName: tagName,
                        attribs: __assign(__assign({}, attribs), { target: '_blank', rel: 'noopener noreferrer' })
                    };
                }
                return { tagName: tagName, attribs: attribs };
            }
        },
        allowedSchemesByTag: {
            img: ['http', 'https', 'data'],
            a: ['http', 'https', 'mailto', 'tel']
        }
    });
};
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
var sanitize_user_html = function (html) {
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
            a: function (tagName, attribs) {
                var href = attribs.href || '';
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return { tagName: tagName, attribs: __assign(__assign({}, attribs), { target: '_blank', rel: 'noopener noreferrer' }) };
                }
                return { tagName: tagName, attribs: attribs };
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
var sanitize_user_html_with_iframes = function (html) {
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
            a: function (tagName, attribs) {
                var href = attribs.href || '';
                if (href.startsWith('http://') || href.startsWith('https://')) {
                    return { tagName: tagName, attribs: __assign(__assign({}, attribs), { target: '_blank', rel: 'noopener noreferrer' }) };
                }
                return { tagName: tagName, attribs: attribs };
            },
            iframe: function (tagName, attribs) {
                var _a;
                // Strip the characters browsers ignore in URLs, matching sanitize-html's own naughtyHref.
                var src = (attribs.src || '').replace(/[\x00-\x20]+/g, '');
                // Absolute https with a non-empty host, only. Dropping `src` hands the element to
                // exclusiveFilter below, which removes it along with its fallback content.
                if (!exports.HTTPS_EMBED_URL_PATTERN.test(src))
                    return { tagName: tagName, attribs: {} };
                return {
                    tagName: tagName,
                    attribs: __assign(__assign({}, attribs), { src: src, 
                        // `??` rather than `||`: sandbox="" is the MOST restrictive value (it grants nothing),
                        // so an explicit empty string must be honored rather than replaced by the default.
                        sandbox: (_a = attribs.sandbox) !== null && _a !== void 0 ? _a : exports.DEFAULT_IFRAME_SANDBOX, referrerpolicy: attribs.referrerpolicy || 'strict-origin-when-cross-origin' }),
                };
            },
        },
        // Removes src-less iframes AND their fallback content. Returning a non-allowlisted tagName from
        // transformTags does NOT do this — sanitize-html drops the tag but emits the text inside it.
        exclusiveFilter: function (frame) { return frame.tag === 'iframe' && !frame.attribs.src; },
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
var query_string_for_object = function (query) {
    var queryString = '';
    if (query && !(0, exports.object_is_empty)(query)) {
        queryString = '?';
        for (var key in query) {
            queryString += "".concat(key, "=").concat(query[key], "&");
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
var isLocalDevOrigin = function () { return (typeof window !== 'undefined' && !!window.location
    && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)); };
exports.isLocalDevOrigin = isLocalDevOrigin;
// Local overrides, set once by each app's entry point from its Vite env (VITE_TELLESCOPE_HOST and, for
// the webapp, VITE_TELLESCOPE_PORTAL_URL). Library code cannot read import.meta.env itself because it
// is also compiled to CommonJS for Node consumers. Unset (the default) leaves every helper below
// exactly as before.
var localApiURL;
var localPortalURL;
var setLocalApiURL = function (url) { localApiURL = url || undefined; };
exports.setLocalApiURL = setLocalApiURL;
var setLocalPortalURL = function (url) { localPortalURL = url || undefined; };
exports.setLocalPortalURL = setLocalPortalURL;
var getEnvironment = function () { return (window.location.origin.includes('staging')
    ? 'staging'
    : (window.location.origin.includes('localhost:') || window.location.origin.includes('127.0.0.1:')) // don't check for Tellescope, may be hosted on a custom URL
        ? 'test'
        : 'prod'); };
exports.getEnvironment = getEnvironment;
var getApiURL = function () { return (window.location.origin.includes('staging')
    ? exports.STAGING_API_URL
    : (window.location.origin.includes('localhost:') || window.location.origin.includes('127.0.0.1:')) // don't check for Tellescope, may be hosted on a custom URL
        ? (localApiURL || exports.TEST_API_URL) // a slot's API when the app set it; the default local API otherwise
        : exports.PROD_API_URL); };
exports.getApiURL = getApiURL;
var PUBLIC_ASSET_BUCKET = "tellescope-public-files";
var getBuiltInPublicFileName = function (_a) {
    var _b;
    var name = _a.name, organizationIds = _a.organizationIds;
    return ("".concat(name).concat((_b = organizationIds === null || organizationIds === void 0 ? void 0 : organizationIds[organizationIds.length - 1]) !== null && _b !== void 0 ? _b : ''));
};
exports.getBuiltInPublicFileName = getBuiltInPublicFileName;
var getOrgnizationLogoURL = function (_a) {
    var organizationIds = _a.organizationIds, id = _a.id, businessId = _a.businessId, logoVersion = _a.logoVersion, args = __rest(_a, ["organizationIds", "id", "businessId", "logoVersion"]);
    return ((0, exports.getPublicFileURL)(__assign(__assign({}, args), { version: logoVersion, businessId: businessId !== null && businessId !== void 0 ? businessId : id, name: (0, exports.getBuiltInPublicFileName)({ organizationIds: organizationIds, name: 'logo' }) })));
};
exports.getOrgnizationLogoURL = getOrgnizationLogoURL;
var getOrgnizationFaviconURL = function (_a) {
    var organizationIds = _a.organizationIds, businessId = _a.businessId, id = _a.id, faviconVersion = _a.faviconVersion, args = __rest(_a, ["organizationIds", "businessId", "id", "faviconVersion"]);
    return ((0, exports.getPublicFileURL)(__assign(__assign({}, args), { version: faviconVersion, businessId: businessId !== null && businessId !== void 0 ? businessId : id, name: (0, exports.getBuiltInPublicFileName)({ organizationIds: organizationIds, name: 'favicon' }) })));
};
exports.getOrgnizationFaviconURL = getOrgnizationFaviconURL;
var getPublicFileURL = function (_a) {
    var businessId = _a.businessId, name = _a.name, version = _a.version, apiURL = _a.apiURL;
    var api = apiURL || (0, exports.getApiURL)();
    var ENV_PREFIX = api === exports.PROD_API_URL ? "prod"
        : api === exports.STAGING_API_URL ? "staging"
            : "test";
    return "https://".concat(PUBLIC_ASSET_BUCKET, ".s3.amazonaws.com/").concat(ENV_PREFIX, "/").concat(businessId, "/").concat(name, "?version=").concat(version !== null && version !== void 0 ? version : 0);
};
exports.getPublicFileURL = getPublicFileURL;
var getDefaultPortalURL = function (_a) {
    var subdomain = _a.subdomain;
    var api = (0, exports.getApiURL)();
    if ((0, exports.getEnvironment)() === 'test')
        return localPortalURL || "http://localhost:3030"; // local checkout (main or slot)
    return ("https://".concat(subdomain, ".").concat(api === exports.PROD_API_URL ? 'portal' : 'staging-portal', ".tellescope.com"));
};
exports.getDefaultPortalURL = getDefaultPortalURL;
var matches_organization = function (value, orgInfo) {
    var _a, _b, _d, _e;
    // case of organization model itself where businessId isn't necessarily set
    if (value.id === (orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId) && !(orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.organizationIds))
        return true;
    // case of using organization as orgInfo
    if (!(orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId) && !((_a = value.organizationIds) === null || _a === void 0 ? void 0 : _a.length))
        return true;
    if ((value === null || value === void 0 ? void 0 : value.businessId) !== (orgInfo === null || orgInfo === void 0 ? void 0 : orgInfo.businessId))
        return false;
    if (((_b = value === null || value === void 0 ? void 0 : value.organizationIds) !== null && _b !== void 0 ? _b : []).length !== ((_d = orgInfo.organizationIds) !== null && _d !== void 0 ? _d : []).length)
        return false;
    // since length is same, we need a 1-way match that all organizationIds in orgInfo are found in value.organizationIds
    var mismatch = (_e = orgInfo.organizationIds) === null || _e === void 0 ? void 0 : _e.find(function (id) { var _a, _b; return !((_b = ((_a = value === null || value === void 0 ? void 0 : value.organizationIds) !== null && _a !== void 0 ? _a : [])) === null || _b === void 0 ? void 0 : _b.includes(id)); });
    if (mismatch)
        return false;
    return true;
};
exports.matches_organization = matches_organization;
var is_suborganization = function (_a) {
    var parent = _a.parent, child = _a.child;
    for (var _i = 0, parent_1 = parent; _i < parent_1.length; _i++) {
        var value = parent_1[_i];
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
var user_has_record_access = function (user, record) {
    var _a, _b, _d;
    if (user.businessId !== record.businessId)
        return false;
    if (!((_a = user.organizationIds) === null || _a === void 0 ? void 0 : _a.length))
        return true; // user is part of root organization
    if (record.organizationIds) {
        if ((0, exports.is_suborganization)({ parent: (_b = user.organizationIds) !== null && _b !== void 0 ? _b : [], child: record.organizationIds })) {
            return true;
        }
    }
    for (var _i = 0, _e = (_d = record.sharedWithOrganizations) !== null && _d !== void 0 ? _d : []; _i < _e.length; _i++) {
        var organizationIds = _e[_i];
        // this must be an exact match
        if ((0, exports.objects_equivalent)(organizationIds, user.organizationIds))
            return true;
    }
    return false;
};
exports.user_has_record_access = user_has_record_access;
var is_table_input_response = function (v) { return (!!(Array.isArray(v) && Array.isArray(v[0]) && v[0][0].label)); };
exports.is_table_input_response = is_table_input_response;
var form_response_value_to_string = function (value, options) {
    var _a, _b, _d, _e, _f, _g;
    if (value === null || value === undefined)
        return '';
    if (value && typeof value === 'string' && (0, exports.is_checkbox_custom_field_value)(value)) {
        if (options === null || options === void 0 ? void 0 : options.returnRawCheckbox)
            return value;
        return "✅";
    }
    var maybeDate = (((options === null || options === void 0 ? void 0 : options.convertISODate) && typeof value === 'string')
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
    var anyValue = value;
    if ((anyValue === null || anyValue === void 0 ? void 0 : anyValue.value) !== 'object' && (anyValue === null || anyValue === void 0 ? void 0 : anyValue.unit)
        && typeof (anyValue === null || anyValue === void 0 ? void 0 : anyValue.value) !== 'object' && typeof (anyValue === null || anyValue === void 0 ? void 0 : anyValue.unit) !== 'object') {
        return "".concat(anyValue.value, " ").concat(anyValue.unit);
    }
    if ((anyValue === null || anyValue === void 0 ? void 0 : anyValue.text) && (anyValue === null || anyValue === void 0 ? void 0 : anyValue.recordId))
        return anyValue.text;
    if (anyValue.name) { // file
        return anyValue.name;
    }
    else if (Array.isArray(anyValue)) {
        // VALUE MAY BE UNDEFINED
        var value_1 = anyValue[0];
        if ((value_1 === null || value_1 === void 0 ? void 0 : value_1.text) && (value_1 === null || value_1 === void 0 ? void 0 : value_1.recordId)) { // DatabaseSelect repsonse
            return (anyValue.map(function (row) { return (row.text || 'No response provided'); }).join(', '));
        }
        if (Array.isArray(anyValue) && (((_a = anyValue[0]) === null || _a === void 0 ? void 0 : _a.displayTerm) || ((_b = anyValue[0]) === null || _b === void 0 ? void 0 : _b.drugName))) {
            return anyValue.map(function (medication) {
                var _a, _b, _d;
                if (medication === void 0) { medication = {}; }
                return "".concat(medication.drugName && medication.drugName !== 'Unknown' ? medication.drugName : medication.displayTerm, "\n").concat(((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.quantity) ? "".concat(medication.dosage.quantity, " units") : '').concat(((_b = medication.dosage) === null || _b === void 0 ? void 0 : _b.frequency) ? "".concat(((_d = medication.dosage) === null || _d === void 0 ? void 0 : _d.quantity) ? ', ' : '').concat(medication.dosage.frequency, "x daily") : '', "\nReason: ").concat(medication.reasonForTaking || 'Not provided');
            }).join('\n\n');
        }
        if (Array.isArray(value_1) && value_1[0].label) { // is Table Input response --> todo: replace with is_table_input_response
            return (anyValue
                .map(function (row) {
                return row
                    .map(function (c) { return c.entry || 'No response provided'; })
                    .join(', ');
            })
                .join('\n'));
        }
        if (Array.isArray(anyValue) && (((_d = anyValue[0]) === null || _d === void 0 ? void 0 : _d.display) || ((_e = anyValue[0]) === null || _e === void 0 ? void 0 : _e.code))) {
            return anyValue.map(function (v) { return "".concat(v.display, " (").concat(v.code, ")"); }).join('\n\n');
        }
        return anyValue.map(function (v) { return typeof v === 'object' ? ((v === null || v === void 0 ? void 0 : v.name) || (v === null || v === void 0 ? void 0 : v.text) || (v === null || v === void 0 ? void 0 : v.label) || JSON.stringify(v)) : v; }).join(', ');
    }
    else if (anyValue.fullName) { // signature
        return anyValue.fullName;
    }
    if (typeof anyValue === 'object') {
        var response = "\n";
        for (var k in anyValue) {
            response += "".concat(k, ": ").concat((_f = anyValue[k]) === null || _f === void 0 ? void 0 : _f.toString(), "\n");
        }
        return response;
        // return JSON.stringify(anyValue, null, 2)
    }
    return (_g = value === null || value === void 0 ? void 0 : value.toString()) !== null && _g !== void 0 ? _g : '';
};
exports.form_response_value_to_string = form_response_value_to_string;
var is_organization_owner = function (organization, userId) { return (organization.owner // when owner is defined, creator is not relevant / overridden
    ? organization.owner === userId
    : organization.creator === userId); };
exports.is_organization_owner = is_organization_owner;
var update_local_storage = function (key, value) {
    try {
        window.localStorage[key] = value;
    }
    catch (err) { }
};
exports.update_local_storage = update_local_storage;
var read_local_storage = function (key) {
    try {
        return window.localStorage[key];
    }
    catch (err) { }
};
exports.read_local_storage = read_local_storage;
var payment_cost_to_string = function (c) {
    if (c.currency === 'USD') {
        return "$".concat((c.amount / 100).toFixed(2));
    }
    return '';
};
exports.payment_cost_to_string = payment_cost_to_string;
var safeJSONParse = function (s) {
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
var safeJSONParseTemplate = function (s) { return (0, exports.safeJSONParse)(s === null || s === void 0 ? void 0 : s.replace(/\{\{[^{}]*\}\}/g, '0')); };
exports.safeJSONParseTemplate = safeJSONParseTemplate;
var timezone_for_enduser = function (e) { return (e.timezone
    ? e.timezone
    : (e.state
        ? types_models_1.USA_STATE_TO_TIMEZONE[e.state]
        : undefined)); };
exports.timezone_for_enduser = timezone_for_enduser;
var sanitize_html = function (t) { return (0, sanitize_html_1.default)(t, { allowedTags: [], allowedAttributes: {} }); };
exports.sanitize_html = sanitize_html;
// Plain-text body of a content record, or null when there's no readable text.
// PDF and Video carry their content in an attached file, which can't be read here.
var plaintext_for_managed_content_record = function (record) {
    var _a;
    if (record.type === 'PDF')
        return null;
    if (record.type === 'Video')
        return null;
    // legacy records predate blocks and carry their body in htmlContent / textContent
    if (!((_a = record.blocks) === null || _a === void 0 ? void 0 : _a.length)) {
        var legacy = record.textContent || (record.htmlContent ? (0, exports.sanitize_html)(record.htmlContent) : '');
        return legacy || null;
    }
    return (record
        .blocks
        .filter(function (b) { return (b.type === 'h1'
        || b.type === 'h2'
        || b.type === 'html'
        || b.type === 'raw-html'); })
        .map(function (b) { return (b.type === 'h1'
        ? b.info.text
        : b.type === 'h2'
            ? b.info.text
            : (b.type === 'html' || b.type === 'raw-html')
                ? (0, exports.sanitize_html)(b.info.html)
                : ''); })
        .join('\n'));
};
exports.plaintext_for_managed_content_record = plaintext_for_managed_content_record;
// https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
var shuffle_array_in_place = function (array) {
    var _a;
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        _a = [array[j], array[i]], array[i] = _a[0], array[j] = _a[1];
    }
};
exports.shuffle_array_in_place = shuffle_array_in_place;
var evaluate_conditional_logic = function (conditions, evaluate) {
    var key = Object.keys(conditions)[0]; // string is form id
    if (key === '$and') {
        var andConditions = conditions[key];
        for (var _i = 0, andConditions_1 = andConditions; _i < andConditions_1.length; _i++) {
            var c = andConditions_1[_i];
            if (!(0, exports.evaluate_conditional_logic)(c, evaluate)) {
                return false;
            }
        }
        return true;
    }
    else if (key === '$or') {
        var orConditions = conditions[key];
        for (var _a = 0, orConditions_1 = orConditions; _a < orConditions_1.length; _a++) {
            var c = orConditions_1[_a];
            if ((0, exports.evaluate_conditional_logic)(c, evaluate)) {
                return true;
            }
        }
        return false;
    }
    else if (key === 'condition') {
        var evalKey = Object.keys(conditions[key])[0];
        return evaluate(evalKey, 
        // @ts-ignore
        conditions[key][evalKey]);
    }
    return true;
};
exports.evaluate_conditional_logic = evaluate_conditional_logic;
var evaluate_string_field_comparison = function (fieldValue, operator) {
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
var title_matches_partials = function (value, partials, partialsIgnoreCase) {
    var clean = function (list) { return ((list !== null && list !== void 0 ? list : [])
        .map(function (p) { return typeof p === 'string' ? p.trim() : ''; })
        .filter(function (p) { return !!p; })); };
    var caseSensitive = clean(partials);
    var caseInsensitive = clean(partialsIgnoreCase);
    if (caseSensitive.length === 0 && caseInsensitive.length === 0)
        return true;
    var title = value !== null && value !== void 0 ? value : '';
    if (!title)
        return false; // a filter is set and there is nothing to match it against
    if (caseSensitive.length && !caseSensitive.some(function (p) { return title.includes(p); }))
        return false;
    if (caseInsensitive.length) {
        var lowercased_1 = title.toLowerCase();
        if (!caseInsensitive.some(function (p) { return lowercased_1.includes(p.toLowerCase()); }))
            return false;
    }
    return true;
};
exports.title_matches_partials = title_matches_partials;
var evaluate_conditional_logic_for_medication_title = function (title, conditions) { return (0, exports.evaluate_conditional_logic)(conditions, function (key, value) {
    return key === 'title' ? (0, exports.evaluate_string_field_comparison)(title, value) : true;
}); };
exports.evaluate_conditional_logic_for_medication_title = evaluate_conditional_logic_for_medication_title;
var get_conditional_logic_values = function (conditions) {
    var key = Object.keys(conditions)[0];
    if (key === '$and') {
        var andConditions = conditions[key];
        return andConditions.flatMap(exports.get_conditional_logic_values);
    }
    else if (key === '$or') {
        var orConditions = conditions[key];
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
var replace_keys_and_values_in_object = function (value, replacer) {
    var replacement = replacer(value);
    if (replacement !== value)
        return replacement;
    if (Array.isArray(value)) {
        return __spreadArray([], value, true).map(function (v) { return (0, exports.replace_keys_and_values_in_object)(v, replacer); });
    }
    // make sure it's a basic object (constructor === Object) and not a Class, Date, etc.
    if (value && typeof value === 'object' && value.constructor === Object) {
        // don't deep copy, so that we replace keys rather than adding new keys
        var newValue = {};
        for (var k in value) {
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
var age_for_dob_mmddyyyy = function (mmddyyyy) {
    var _a = mmddyyyy.split('-').map(function (s) { return parseInt(s); }), mm = _a[0], dd = _a[1], yyyy = _a[2]; // ensure second argument to parseInt is not provided
    if (isNaN(mm) || isNaN(dd) || isNaN(yyyy))
        return '';
    var monthIndexedByOne = new Date().getMonth() + 1;
    var ageForYear = new Date().getFullYear() - yyyy;
    var actualAge = (
    // dob is previous month, or dob is current month and day has passed
    (mm < monthIndexedByOne || (mm === monthIndexedByOne && dd <= new Date().getDate()))
        ? ageForYear
        : ageForYear - 1);
    return actualAge;
};
exports.age_for_dob_mmddyyyy = age_for_dob_mmddyyyy;
var get_enduser_field_value_for_key = function (enduser, key) {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _w, _x, _y, _z, _0, _5, _6, _7, _8, _9, _10, _11;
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
            return JSON.stringify((_z = (_y = enduser === null || enduser === void 0 ? void 0 : enduser.insurance) === null || _y === void 0 ? void 0 : _y.relationshipDetails) !== null && _z !== void 0 ? _z : {});
        }
        catch (err) { }
    }
    if (key === 'insuranceSecondary.relationshipDetails') {
        try {
            return JSON.stringify((_5 = (_0 = enduser === null || enduser === void 0 ? void 0 : enduser.insuranceSecondary) === null || _0 === void 0 ? void 0 : _0.relationshipDetails) !== null && _5 !== void 0 ? _5 : {});
        }
        catch (err) { }
    }
    if (key === 'height.value')
        return (_6 = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _6 === void 0 ? void 0 : _6.value;
    if (key === 'height.unit')
        return (_7 = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _7 === void 0 ? void 0 : _7.unit;
    if (key === 'weight.value')
        return (_8 = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _8 === void 0 ? void 0 : _8.value;
    if (key === 'weight.unit')
        return (_9 = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _9 === void 0 ? void 0 : _9.unit;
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
            : (_11 = (_10 = enduser.references) === null || _10 === void 0 ? void 0 : _10.find(function (r) { return r.type === constants_1.HEALTHIE_TITLE; })) === null || _11 === void 0 ? void 0 : _11.id);
    }
    return enduser === null || enduser === void 0 ? void 0 : enduser[key];
};
exports.get_enduser_field_value_for_key = get_enduser_field_value_for_key;
exports.UPCOMING_EVENT_COUNT_KEY = '__upcomingEvents__';
var evaluate_conditional_logic_for_enduser_fields = function (enduser, conditions, o) { return ((0, exports.evaluate_conditional_logic)(conditions, function (key, value) {
    var _a, _b, _d, _e, _f, _g, _h;
    return ((key === 'Age' && typeof value === 'object')
        ? (function () {
            if (!enduser.dateOfBirth)
                return false;
            var age = (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
            if (age === '')
                return false;
            var result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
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
            ? (function () {
                var _a, _b;
                if (o === null || o === void 0 ? void 0 : o.ignoreUpcomingEvents)
                    return true;
                var templateIds = (_a = value === null || value === void 0 ? void 0 : value['$templateIds']) !== null && _a !== void 0 ? _a : [];
                var fromOffset = value === null || value === void 0 ? void 0 : value['$fromOffset'];
                var toOffset = value === null || value === void 0 ? void 0 : value['$toOffset'];
                var upcomingEventCount = (_b = ((enduser._upcomingEvents || [])
                    .filter(function (e) { return templateIds.length === 0 || templateIds.includes(e.templateId); })
                    .filter(function (e) { return e.startTimeInMS >= (Date.now() + (fromOffset || 0)); }) // by default, from offset should be zero, as this used to be limited to "upcoming events"
                    .filter(function (e) { return !toOffset || (e.startTimeInMS <= (Date.now() + toOffset)); })
                    .length)) !== null && _b !== void 0 ? _b : 0;
                var result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
                    ? (upcomingEventCount < parseInt(value['$lt']))
                    : (value === null || value === void 0 ? void 0 : value['$gt']) !== undefined
                        ? (upcomingEventCount > parseInt(value['$gt']))
                        : false);
                return result;
            })()
            : key === 'BMI' && typeof value === 'object'
                ? (function () {
                    var _a, _b, _d, _e;
                    var height = parseInt(((_b = (_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '0');
                    var weight = parseInt(((_e = (_d = enduser.weight) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.toString()) || '0');
                    if (!(height && weight))
                        return false;
                    var bmi = 703 * weight / (height * height);
                    var result = ((value === null || value === void 0 ? void 0 : value['$lt']) !== undefined
                        ? (bmi < parseInt(value['$lt']))
                        : (value === null || value === void 0 ? void 0 : value['$gt']) !== undefined
                            ? (bmi > parseInt(value['$gt']))
                            : false);
                    return result;
                })()
                : key === 'relationships' && typeof value === 'string'
                    ? (!!((_a = enduser === null || enduser === void 0 ? void 0 : enduser.relationships) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.type === (0, constants_1.get_inverse_relationship_type)(value); })))
                    : key === 'customTypeId'
                        ? (function () {
                            var enduserCustomTypeId = enduser.customTypeId;
                            // Helper function to check if a value represents the default type (Patient)
                            var isDefaultType = function (val) { return !val; };
                            if (typeof value === 'string') {
                                // Direct string comparison
                                if (isDefaultType(value)) {
                                    return isDefaultType(enduserCustomTypeId);
                                }
                                return enduserCustomTypeId === value;
                            }
                            else if (typeof value === 'object' && value !== null) {
                                // Handle operators like $ne, $in, etc.
                                var operator = Object.keys(value)[0];
                                var operatorValue = Object.values(value)[0];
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
                            ? (function () {
                                var _a;
                                var inName = value['$in'];
                                var isNegated = typeof inName !== 'string';
                                var name = isNegated ? value['$nin'] : inName;
                                // A blank name is an unconfigured condition and matches nobody in BOTH directions. Note this is
                                // a deliberate DIVERGENCE from Journeys, not a copy of it: `{ Journeys: { $nin: '' } }` matches
                                // everybody, because the blank id is simply absent from enduser.journeys. Failing open on $nin
                                // would fire a trigger for every patient in the organization, so Programs fails closed instead.
                                if (!name)
                                    return false;
                                var status = value['$status'];
                                var matchStatus = typeof status === 'string' && status ? status : undefined;
                                var hasProgram = !!((_a = enduser.programs) === null || _a === void 0 ? void 0 : _a.find(function (p) { return ((p === null || p === void 0 ? void 0 : p.name) === name
                                    && (!matchStatus || (p === null || p === void 0 ? void 0 : p.status) === matchStatus)); }));
                                return isNegated ? !hasProgram : hasProgram;
                            })()
                            : typeof value === 'object'
                                ? (function () {
                                    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l;
                                    var k = Object.keys(value)[0];
                                    var v = Object.values(value)[0];
                                    if (key === 'Journeys' && (k === '$in' || k === '$nin')) {
                                        var isInJourney = ((_a = enduser === null || enduser === void 0 ? void 0 : enduser.journeys) === null || _a === void 0 ? void 0 : _a[v]) !== undefined;
                                        return ((k === '$in' && isInJourney)
                                            || (k === "$nin" && !isInJourney));
                                    }
                                    if (k === '$lt' || k === '$gt') {
                                        var enduserValue = (_b = enduser.fields) === null || _b === void 0 ? void 0 : _b[key];
                                        if (typeof enduserValue !== 'number')
                                            return false;
                                        var _v = (typeof v === 'number'
                                            ? v
                                            : parseInt(v));
                                        if (isNaN(_v))
                                            return false;
                                        return ((k === '$lt' && enduserValue < _v)
                                            || (k === '$gt' && enduserValue > _v));
                                    }
                                    if (k === '$contains' || k === '$doesNotContain') {
                                        var enduserValue = ((_e = (_d = enduser.fields) === null || _d === void 0 ? void 0 : _d[key]) !== null && _e !== void 0 ? _e : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                        var contains = (Array.isArray(enduserValue)
                                            ? !!enduserValue.find(function (ev) { return typeof ev === 'string' && ev.includes(v); })
                                            : typeof enduserValue === 'string'
                                                ? enduserValue.includes(v)
                                                : enduserValue === v);
                                        return ((k === '$contains' && contains)
                                            || (k === '$doesNotContain' && !contains));
                                    }
                                    if (k === '$isSet' || k === '$isNotSet') {
                                        var enduserValue = ((_g = (_f = enduser.fields) === null || _f === void 0 ? void 0 : _f[key]) !== null && _g !== void 0 ? _g : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                        var isSet = (Array.isArray(enduserValue)
                                            ? enduserValue.length > 0
                                            : !!enduserValue);
                                        return (k === "$isSet" && isSet) || (k === '$isNotSet' && !isSet);
                                    }
                                    // should negate the typeof value === 'string' (defaults to $equals) condition
                                    if (k === '$ne') {
                                        var enduserValue = ((_j = (_h = enduser.fields) === null || _h === void 0 ? void 0 : _h[key]) !== null && _j !== void 0 ? _j : (0, exports.get_enduser_field_value_for_key)(enduser, key));
                                        return !(enduserValue === v
                                            || (Array.isArray(enduserValue) && (enduserValue).includes(v)));
                                    }
                                    // Find $before/$after operator regardless of key order (resilient to $offsetMs appearing first)
                                    // Placed at end of operator chain so other operators get evaluated first if they share keys
                                    var dateOperator = Object.keys(value).find(function (k) { return k === '$before' || k === '$after'; });
                                    if (dateOperator) {
                                        var dateValue = value[dateOperator];
                                        var vDate = dateValue === '$now' ? new Date() : new Date(dateValue);
                                        if (isNaN(vDate.getTime()))
                                            return false;
                                        // Apply offset to comparison date if specified
                                        var offsetMs = value === null || value === void 0 ? void 0 : value['$offsetMs'];
                                        if (typeof offsetMs === 'number') {
                                            vDate = new Date(vDate.getTime() + offsetMs);
                                        }
                                        var eDateField = (_l = (_k = enduser.fields) === null || _k === void 0 ? void 0 : _k[key]) !== null && _l !== void 0 ? _l : (0, exports.get_enduser_field_value_for_key)(enduser, key);
                                        if (!eDateField)
                                            return false;
                                        // Handle Date objects (from MongoDB), ISO strings, and MM-DD-YYYY strings
                                        var eDate = void 0;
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
                                    ? (((_d = (_b = enduser.fields) === null || _b === void 0 ? void 0 : _b[key]) !== null && _d !== void 0 ? _d : (0, exports.get_enduser_field_value_for_key)(enduser, key)) === value
                                        || ((_f = (_e = enduser.fields) === null || _e === void 0 ? void 0 : _e[key]) !== null && _f !== void 0 ? _f : (0, exports.get_enduser_field_value_for_key)(enduser, key)) === parseInt(value)
                                        || (Array.isArray((_g = enduser.fields) === null || _g === void 0 ? void 0 : _g[key])
                                            && ((_h = enduser === null || enduser === void 0 ? void 0 : enduser.fields) === null || _h === void 0 ? void 0 : _h[key]).includes(value))
                                        || (Array.isArray((0, exports.get_enduser_field_value_for_key)(enduser, key))
                                            && enduser[key].includes(value)))
                                    : false);
})); };
exports.evaluate_conditional_logic_for_enduser_fields = evaluate_conditional_logic_for_enduser_fields;
var string_matches_key_or_value = function (value, match) {
    if (typeof value === 'string') {
        return value === match;
    }
    if (Array.isArray(value)) {
        return value.find(function (v) { return (0, exports.string_matches_key_or_value)(v, match); }) !== undefined;
    }
    if (value && typeof value === 'object') {
        for (var k in value) {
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
var getLocalTimezone = function () { return Intl.DateTimeFormat().resolvedOptions().timeZone; };
exports.getLocalTimezone = getLocalTimezone;
var YYYY_MM_DD_to_MM_DD_YYYY = function (yyyyMmDd, delimiter) {
    if (delimiter === void 0) { delimiter = '-'; }
    if (!yyyyMmDd)
        return ''; // also handles null/undefined if provided mistakenly
    var _a = yyyyMmDd.split(delimiter), yyyy = _a[0], mm = _a[1], dd = _a[2];
    return "".concat(mm, "-").concat(dd, "-").concat(yyyy);
};
exports.YYYY_MM_DD_to_MM_DD_YYYY = YYYY_MM_DD_to_MM_DD_YYYY;
var MM_DD_YYYY_to_YYYY_MM_DD = function (MMDDYYYY, delimiter) {
    if (delimiter === void 0) { delimiter = '-'; }
    var _a = MMDDYYYY.split(delimiter), mm = _a[0], dd = _a[1], yyyy = _a[2];
    return "".concat(yyyy, "-").concat(mm, "-").concat(dd);
};
exports.MM_DD_YYYY_to_YYYY_MM_DD = MM_DD_YYYY_to_YYYY_MM_DD;
var get_recent_engagement_date = function (e) {
    var dates = [];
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
    var max = dates.sort().pop();
    return max ? new Date(max) : undefined;
};
exports.get_recent_engagement_date = get_recent_engagement_date;
var get_recent_outbound_communication_date = function (e) {
    var dates = [];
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
    var max = dates.sort().pop();
    return max ? new Date(max) : undefined;
};
exports.get_recent_outbound_communication_date = get_recent_outbound_communication_date;
// https://www.w3schools.com/tags/ref_urlencode.ASP
// AWS provides = instead of % for some reason, so handle accoringly
var URIReplacements = {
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
    "=80": "",
    "=E2=82=AC": "",
    "=81": "",
    "=82": "",
    "=E2=80=9A": "",
    "=83": "",
    "=C6=92": "",
    "=84": "",
    "=E2=80=9E": "",
    "=85": "",
    "=E2=80=A6": "",
    "=86": "",
    "=E2=80=A0": "",
    "=87": "",
    "=E2=80=A1": "",
    "=88": "",
    "=CB=86": "",
    "=89": "",
    "=E2=80=B0": "",
    "=8A": "",
    "=C5=A0": "",
    "=8B": "",
    "=E2=80=B9": "",
    "=8C": "",
    "=C5=92": "",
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
    "=9A": "",
    "=C5=A1": "",
    "=9B": "",
    "=E2=80": "",
    "=9C": "",
    "=C5=93": "",
    "=9D": "",
    "=9E": "",
    "=C5=BE": "",
    "=9F": "",
    "=C5=B8": "",
    "=A0": "",
    "=C2=A0": "",
    "=A1": "",
    "=C2=A1": "",
    "=A2": "",
    "=C2=A2": "",
    "=A3": "",
    "=C2=A3": "",
    "=A4": "",
    "=C2=A4": "",
    "=A5": "",
    "=C2=A5": "",
    "=A6": "",
    "=C2=A6": "",
    "=A7": "",
    "=C2=A7": "",
    "=A8": "",
    "=C2=A8": "",
    "=A9": "",
    "=C2=A9": "",
    "=AA": "",
    "=C2=AA": "",
    "=AB": "",
    "=C2=AB": "",
    "=AC": "",
    "=C2=AC": "",
    "=AD": "",
    "=C2=AD": "",
    "=AE": "",
    "=C2=AE": "",
    "=AF": "",
    "=C2=AF": "",
    "=B0": "",
    "=C2=B0": "",
    "=B1": "",
    "=C2=B1": "",
    "=B2": "",
    "=C2=B2": "",
    "=B3": "",
    "=C2=B3": "",
    "=B4": "",
    "=C2=B4": "",
    "=B5": "",
    "=C2=B5": "",
    "=B6": "",
    "=C2=B6": "",
    "=B7": "",
    "=C2=B7": "",
    "=B8": "",
    "=C2=B8": "",
    "=B9": "",
    "=C2=B9": "",
    "=BA": "",
    "=C2=BA": "",
    "=BB": "",
    "=C2=BB": "",
    "=BC": "",
    "=C2=BC": "",
    "=BD": "",
    "=C2=BD": "",
    "=BE": "",
    "=C2=BE": "",
    "=BF": "",
    "=C2=BF": "",
    "=C0": "",
    "=C3=80": "",
    "=C1": "",
    "=C3=81": "",
    "=C2": "",
    "=C3=82": "",
    "=C3": "",
    "=C3=83": "",
    "=C4": "",
    "=C3=84": "",
    "=C5": "",
    "=C3=85": "",
    "=C6": "",
    "=C3=86": "",
    "=C7": "",
    "=C3=87": "",
    "=C8": "",
    "=C3=88": "",
    "=C9": "",
    "=C3=89": "",
    "=CA": "",
    "=C3=8A": "",
    "=CB": "",
    "=C3=8B": "",
    "=CC": "",
    "=C3=8C": "",
    "=CD": "",
    "=C3=8D": "",
    "=CE": "",
    "=C3=8E": "",
    "=CF": "",
    "=C3=8F": "",
    "=D0": "",
    "=C3=90": "",
    "=D1": "",
    "=C3=91": "",
    "=D2": "",
    "=C3=92": "",
    "=D3": "",
    "=C3=93": "",
    "=D4": "",
    "=C3=94": "",
    "=D5": "",
    "=C3=95": "",
    "=D6": "",
    "=C3=96": "",
    "=D7": "",
    "=C3=97": "",
    "=D8": "",
    "=C3=98": "",
    "=D9": "",
    "=C3=99": "",
    "=DA": "",
    "=C3=9A": "",
    "=DB": "",
    "=C3=9B": "",
    "=DC": "",
    "=C3=9C": "",
    "=DD": "",
    "=C3=9D": "",
    "=DE": "",
    "=C3=9E": "",
    "=DF": "",
    "=C3=9F": "",
    "=E0": "",
    "=C3=A0": "",
    "=E1": "",
    "=C3=A1": "",
    "=E2": "",
    "=C3=A2": "",
    "=E3": "",
    "=C3=A3": "",
    "=E4": "",
    "=C3=A4": "",
    "=E5": "",
    "=C3=A5": "",
    "=E6": "",
    "=C3=A6": "",
    "=E7": "",
    "=C3=A7": "",
    "=E8": "",
    "=C3=A8": "",
    "=E9": "",
    "=C3=A9": "",
    "=EA": "",
    "=C3=AA": "",
    "=EB": "",
    "=C3=AB": "",
    "=EC": "",
    "=C3=AC": "",
    "=ED": "",
    "=C3=AD": "",
    "=EE": "",
    "=C3=AE": "",
    "=EF": "",
    "=C3=AF": "",
    "=F0": "",
    "=C3=B0": "",
    "=F1": "",
    "=C3=B1": "",
    "=F2": "",
    "=C3=B2": "",
    "=F3": "",
    "=C3=B3": "",
    "=F4": "",
    "=C3=B4": "",
    "=F5": "",
    "=C3=B5": "",
    "=F6": "",
    "=C3=B6": "",
    "=F7": "",
    "=C3=B7": "",
    "=F8": "",
    "=C3=B8": "",
    "=F9": "",
    "=C3=B9": "",
    "=FA": "",
    "=C3=BA": "",
    "=FB": "",
    "=C3=BB": "",
    "=FC": "",
    "=C3=BC": "",
    "=FD": "",
    "=C3=BD": "",
    "=FE": "",
    "=C3=BE": "",
    "=FF": "",
    "=C3=BF": "", // "ÿ"
};
// raw quoted-printable decoder - display code must go through decode_email_for_display instead,
// which only applies this to inbound bodies (outbound bodies are never QP encoded)
var URIDecodeEmail = function (content, verbose) { return (content
    .replace(/=\s/gi, '')
    .replaceAll("\r\n", '')
    .replace(/=21|=3D|=22|=23|=24|=25|=26|=27|=28|=29|=2A|=2B|=2C|=2D|=2E|=2F|=30|=31|=32|=33|=34|=35|=36|=37|=38|=39|=3A|=3B|=3C|=3E|=3F|=40|=41|=42|=43|=44|=45|=46|=47|=48|=49|=4A|=4B|=4C|=4D|=4E|=4F|=50|=51|=52|=53|=54|=55|=56|=57|=58|=59|=5A|=5B|=5C|=5D|=5E|=5F|=60|=61|=62|=63|=64|=65|=66|=67|=68|=69|=6A|=6B|=6C|=6D|=6E|=6F|=70|=71|=72|=73|=74|=75|=76|=77|=78|=79|=7A|=7B|=7C|=7D|=7E|=7F|=80|=E2=82=AC|=81|=82|=E2=80=9A|=83|=C6=92|=84|=E2=80=9E|=85|=E2=80=A6|=86|=E2=80=A0|=87|=E2=80=A1|=88|=CB=86|=89|=E2=80=B0|=8A|=C5=A0|=8B|=E2=80=B9|=8C|=C5=92|=8D|=C5=8D|=8E|=C5=BD|=8F|=90|=C2=90|=91|=E2=80=98|=92|=E2=80=99|=93|=E2=80=9C|=94|=E2=80=9D|=95|=E2=80=A2|=96|=E2=80=93|=97|=E2=80=94|=98|=CB=9C|=99|=E2=84|=9A|=C5=A1|=9B|=E2=80|=9C|=C5=93|=9D|=9E|=C5=BE|=9F|=C5=B8|=A0|=C2=A0|=A1|=C2=A1|=A2|=C2=A2|=A3|=C2=A3|=A4|=C2=A4|=A5|=C2=A5|=A6|=C2=A6|=A7|=C2=A7|=A8|=C2=A8|=A9|=C2=A9|=AA|=C2=AA|=AB|=C2=AB|=AC|=C2=AC|=AD|=C2=AD|=AE|=C2=AE|=AF|=C2=AF|=B0|=C2=B0|=B1|=C2=B1|=B2|=C2=B2|=B3|=C2=B3|=B4|=C2=B4|=B5|=C2=B5|=B6|=C2=B6|=B7|=C2=B7|=B8|=C2=B8|=B9|=C2=B9|=BA|=C2=BA|=BB|=C2=BB|=BC|=C2=BC|=BD|=C2=BD|=BE|=C2=BE|=BF|=C2=BF|=C0|=C3=80|=C1|=C3=81|=C2|=C3=82|=C3|=C3=83|=C4|=C3=84|=C5|=C3=85|=C6|=C3=86|=C7|=C3=87|=C8|=C3=88|=C9|=C3=89|=CA|=C3=8A|=CB|=C3=8B|=CC|=C3=8C|=CD|=C3=8D|=CE|=C3=8E|=CF|=C3=8F|=D0|=C3=90|=D1|=C3=91|=D2|=C3=92|=D3|=C3=93|=D4|=C3=94|=D5|=C3=95|=D6|=C3=96|=D7|=C3=97|=D8|=C3=98|=D9|=C3=99|=DA|=C3=9A|=DB|=C3=9B|=DC|=C3=9C|=DD|=C3=9D|=DE|=C3=9E|=DF|=C3=9F|=E0|=C3=A0|=E1|=C3=A1|=E2|=C3=A2|=E3|=C3=A3|=E4|=C3=A4|=E5|=C3=A5|=E6|=C3=A6|=E7|=C3=A7|=E8|=C3=A8|=E9|=C3=A9|=EA|=C3=AA|=EB|=C3=AB|=EC|=C3=AC|=ED|=C3=AD|=EE|=C3=AE|=EF|=C3=AF|=F0|=C3=B0|=F1|=C3=B1|=F2|=C3=B2|=F3|=C3=B3|=F4|=C3=B4|=F5|=C3=B5|=F6|=C3=B6|=F7|=C3=B7|=F8|=C3=B8|=F9|=C3=B9|=FA|=C3=BA|=FB|=C3=BB|=FC|=C3=BC|=FD|=C3=BD|=FE|=C3=BE|=FF|=C3=BF/gi, function (k) {
    // verbose 
    //   ? console.log(k, v[1]?.substring(v[0] - 8, v[0] + 8)) 
    //   : undefined,
    var _a;
    var v = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        v[_i - 1] = arguments[_i];
    }
    // const [i, s] = v
    // const match = s.substring(i, i + k.length) // match just equals k when used this way, but can -/+ to see longer string
    var toReturn = (_a = URIReplacements[k]) !== null && _a !== void 0 ? _a : k;
    // if (i > 3700 && i < 4000) {
    //   if (verbose) { console.log(s.substring(i - 25, i + k.length + 25).replace(k, '=')) }
    //   return match
    // }
    return toReturn;
})); };
exports.URIDecodeEmail = URIDecodeEmail;
/* Outbound email bodies are stored exactly as handed to the mail provider (worker/app.js
   handleOutgoingEmail persists message.htmlmessage verbatim; SES/Gmail/Outlook/Paubox apply
   their own transfer encoding), so they are never quoted-printable encoded. Only inbound MIME
   bodies, parsed by worker/modules/email_parser.js, can be. Decoding an outbound body corrupts
   it: `?id=500044` -> `?idP0044`, `&sid=3El` -> `&sid>l`. */
var decode_email_for_display = function (content, _a) {
    var inbound = _a.inbound;
    return (inbound === true ? (0, exports.URIDecodeEmail)(content) : content);
};
exports.decode_email_for_display = decode_email_for_display;
var mfa_is_enabled = function (u) {
    var _a, _b;
    return (!!((_a = u === null || u === void 0 ? void 0 : u.mfa) === null || _a === void 0 ? void 0 : _a.email) || !!((_b = u === null || u === void 0 ? void 0 : u.mfa) === null || _b === void 0 ? void 0 : _b.authenticator));
};
exports.mfa_is_enabled = mfa_is_enabled;
var get_next_reminder_timestamp = function (_a) {
    var startTimeInMS = _a.startTimeInMS, _reminders = _a.reminders, _b = _a.attendees, attendees = _b === void 0 ? [] : _b;
    var reminders = _reminders || [];
    // don't process add-to-journey reminders unless at least 1 enduser is attending
    try {
        reminders = reminders.filter(function (r) {
            return attendees.filter(function (a) { return a.type === 'enduser'; }).length > 0
                || (r.type !== 'add-to-journey');
        });
    }
    catch (err) {
        console.error(err);
    }
    var pending = reminders === null || reminders === void 0 ? void 0 : reminders.filter(function (r) { return !r.didRemind; });
    if (!(pending === null || pending === void 0 ? void 0 : pending.length))
        return -1;
    var maxMsBeforeStartTime = Math.max.apply(Math, pending.map(function (p) { return p.msBeforeStartTime; }));
    return startTimeInMS - maxMsBeforeStartTime;
};
exports.get_next_reminder_timestamp = get_next_reminder_timestamp;
var capture_is_supported = function () {
    try {
        return document.createElement('input').capture !== undefined;
    }
    catch (err) {
        console.error(err);
        return false;
    }
};
exports.capture_is_supported = capture_is_supported;
var batch_array = function (array, size) {
    var batches = [];
    for (var i = 0; i < Math.ceil(array.length / size); i++) {
        var batch = [];
        for (var j = i * size; j < (i + 1) * size; j++) {
            if (j >= array.length)
                break;
            batch.push(array[j]);
        }
        batches.push(batch);
    }
    return batches;
};
exports.batch_array = batch_array;
var calculate_form_scoring = function (_a) {
    var _b, _d;
    var response = _a.response, form = _a.form;
    if (!((_b = form.scoring) === null || _b === void 0 ? void 0 : _b.length))
        return;
    var scores = {};
    var _loop_2 = function (scoreCondition) {
        var r = (_d = response.responses) === null || _d === void 0 ? void 0 : _d.find(function (r) { return r.fieldId === scoreCondition.fieldId
            && (r.answer.type !== 'multiple_choice'
                || (Array.isArray(r.answer.value)
                    && typeof scoreCondition.response === 'string'
                    && r.answer.value.includes(scoreCondition.response))); });
        if (!r)
            return "continue";
        if (scores[scoreCondition.title] === undefined) {
            scores[scoreCondition.title] = 0;
        }
        if (r.answer.type === 'multiple_choice' && typeof scoreCondition.score === 'number') {
            scores[scoreCondition.title] += scoreCondition.score;
        }
        else if (typeof r.answer.value === 'number') {
            scores[scoreCondition.title] += r.answer.value;
        }
    };
    for (var _i = 0, _e = form.scoring; _i < _e.length; _i++) {
        var scoreCondition = _e[_i];
        _loop_2(scoreCondition);
    }
    if ((0, exports.object_is_empty)(scores))
        return;
    var scoresList = [];
    for (var title in scores) {
        scoresList.push({
            title: title,
            value: scores[title]
        });
    }
    return scoresList;
};
exports.calculate_form_scoring = calculate_form_scoring;
// don't change order without updating responses_satisfy_conditions calculations
exports.FORM_LOGIC_CALCULATED_FIELDS = ['Calculated: BMI', 'Calculated: Age', 'Calculated: Score', 'Gender', 'State'];
exports.FORM_LOGIC_URL_PARAMETER = 'URL Logic Parameter';
var calculate_bmi = function (e) {
    var _a, _b, _d, _e;
    var height = typeof ((_a = e.height) === null || _a === void 0 ? void 0 : _a.value) === 'number' ? e.height.value : parseInt(((_b = e.height) === null || _b === void 0 ? void 0 : _b.value) || '0');
    var weight = typeof ((_d = e.weight) === null || _d === void 0 ? void 0 : _d.value) === 'number' ? e.weight.value : parseInt(((_e = e.weight) === null || _e === void 0 ? void 0 : _e.value) || '0');
    if (!height)
        return -1;
    if (!weight)
        return -1;
    return (703 * weight / (height * height));
};
exports.calculate_bmi = calculate_bmi;
var calculate_bmi_from_responses = function (responses) {
    var _a, _b, _d, _e;
    // Find height from intake fields
    var h = (((_a = responses.find(function (r) { return r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Height'; })) === null || _a === void 0 ? void 0 : _a.answer)
        || ((_b = responses.find(function (r) { return r.answer.type === 'Height' && r.answer.value && r.computedValueKey === 'Height'; })) === null || _b === void 0 ? void 0 : _b.answer));
    var height = (((h === null || h === void 0 ? void 0 : h.type) === 'number' && h.value)
        ? h.value
        : ((h === null || h === void 0 ? void 0 : h.type) === 'Height' && typeof ((_d = h.value) === null || _d === void 0 ? void 0 : _d.feet) === 'number')
            ? h.value.feet * 12 + (h.value.inches || 0)
            : undefined);
    // Find weight from intake fields
    var w = (_e = responses.find(function (r) { return r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Weight'; })) === null || _e === void 0 ? void 0 : _e.answer;
    var weight = (w === null || w === void 0 ? void 0 : w.type) === 'number' && w.value ? w.value : undefined;
    if (!(height && weight))
        return undefined;
    return 703 * weight / (height * height);
};
exports.calculate_bmi_from_responses = calculate_bmi_from_responses;
var evaluate_response_equals = function (answer, comparison) {
    var _a, _b, _d, _e, _f, _g;
    if (answer.type === 'Database Select' && ((_a = answer.value) === null || _a === void 0 ? void 0 : _a.length)) {
        return (!!answer.value.find(function (v) { return (v === null || v === void 0 ? void 0 : v.text) === comparison; }));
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
var responses_satisfy_conditions = function (responses, conditions, options) {
    var _a, _b;
    var key = Object.keys(conditions)[0]; // string is form id
    if (key === '$and') {
        var andConditions = conditions[key];
        for (var _i = 0, andConditions_2 = andConditions; _i < andConditions_2.length; _i++) {
            var c = andConditions_2[_i];
            if (!(0, exports.responses_satisfy_conditions)(responses, c, options)) {
                return false;
            }
        }
        return true;
    }
    else if (key === '$or') {
        var orConditions = conditions[key];
        for (var _d = 0, orConditions_2 = orConditions; _d < orConditions_2.length; _d++) {
            var c = orConditions_2[_d];
            if ((0, exports.responses_satisfy_conditions)(responses, c, options)) {
                return true;
            }
        }
        return false;
    }
    else if (key === 'condition') {
        var fieldIdOrCalculated_1 = Object.keys(conditions[key])[0];
        var answer = (fieldIdOrCalculated_1 === exports.FORM_LOGIC_CALCULATED_FIELDS[0] // bmi
            ? (function () {
                var _a, _b, _d, _e;
                var h = (((_a = responses.find(function (r) { return r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Height'; })) === null || _a === void 0 ? void 0 : _a.answer)
                    || ((_b = responses.find(function (r) { return r.answer.type === 'Height' && r.answer.value && r.computedValueKey === 'Height'; })) === null || _b === void 0 ? void 0 : _b.answer));
                var w = (_d = responses.find(function (r) { return r.answer.type === 'number' && r.answer.value && r.computedValueKey === 'Weight'; })) === null || _d === void 0 ? void 0 : _d.answer;
                var height = (((h === null || h === void 0 ? void 0 : h.type) === 'number' && h.value)
                    ? h.value
                    : ((h === null || h === void 0 ? void 0 : h.type) === 'Height' && typeof ((_e = h.value) === null || _e === void 0 ? void 0 : _e.feet) === 'number')
                        ? h.value.feet * 12 + (h.value.inches || 0)
                        : undefined);
                var weight = (w === null || w === void 0 ? void 0 : w.type) === 'number' && w.value ? w === null || w === void 0 ? void 0 : w.value : undefined;
                if (!(height && weight))
                    return undefined;
                var BMI = {
                    type: 'number',
                    value: 703 * weight / (height * height)
                };
                return BMI;
            })()
            : fieldIdOrCalculated_1 === exports.FORM_LOGIC_CALCULATED_FIELDS[1] // age
                ? (function () {
                    var _a, _b, _d;
                    var dob = (options === null || options === void 0 ? void 0 : options.dateOfBirth) || ((_d = (_b = (_a = responses.find(function (r) { return r.answer.type === 'dateString' && r.answer.value && r.computedValueKey === 'Date of Birth'; })) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.toString());
                    if (!dob)
                        return undefined;
                    try {
                        var age = (0, exports.age_for_dob_mmddyyyy)(dob);
                        if (typeof age !== 'number')
                            return undefined;
                        var Age = {
                            type: 'number',
                            value: age
                        };
                        return Age;
                    }
                    catch (err) {
                        console.error(err);
                    }
                })()
                : fieldIdOrCalculated_1 === exports.FORM_LOGIC_CALCULATED_FIELDS[2] // score
                    ? (function () {
                        var form = options === null || options === void 0 ? void 0 : options.form;
                        if (!form)
                            return undefined;
                        var scores = (0, exports.calculate_form_scoring)({ response: { responses: options.activeResponses || responses }, form: form });
                        if (!(scores === null || scores === void 0 ? void 0 : scores.length))
                            return;
                        var Score = {
                            type: 'number',
                            value: scores[0].value,
                        };
                        return Score;
                    })()
                    : fieldIdOrCalculated_1 === exports.FORM_LOGIC_CALCULATED_FIELDS[3] // gender
                        ? (function () {
                            var _a, _b, _d;
                            var gender = (((_d = // responses should be priority, in case they're being used to change gender
                            (_b = (_a = responses.find(function (r) { return (r.answer.type === 'Dropdown' || r.answer.type === 'multiple_choice') && r.computedValueKey === 'Gender'; })) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d[0])
                                || (options === null || options === void 0 ? void 0 : options.gender));
                            var Gender = {
                                type: 'string',
                                value: gender || '',
                            };
                            return Gender;
                        })()
                        : fieldIdOrCalculated_1 === exports.FORM_LOGIC_CALCULATED_FIELDS[4] // state
                            ? (function () {
                                var _a, _b, _d;
                                var state = (((_d = (_b = (_a = responses.find(function (r) { return r.answer.type === 'Address' && r.computedValueKey === 'State'; })) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state)
                                    || (options === null || options === void 0 ? void 0 : options.state));
                                var State = {
                                    type: 'string',
                                    value: state || '',
                                };
                                return State;
                            })()
                            : fieldIdOrCalculated_1 === exports.FORM_LOGIC_URL_PARAMETER
                                ? { type: 'string', value: (options === null || options === void 0 ? void 0 : options.urlLogicValue) || '' }
                                : (_a = responses.find(function (r) { return r.fieldId === fieldIdOrCalculated_1; })) === null || _a === void 0 ? void 0 : _a.answer);
        if (!answer)
            return false;
        var comparison = conditions[key][fieldIdOrCalculated_1];
        if (typeof comparison === 'string') {
            return evaluate_response_equals(answer, comparison);
        }
        else {
            var condition = Object.keys(comparison)[0];
            var conditionValue_1 = comparison[condition];
            if (condition === "$ne") {
                return !evaluate_response_equals(answer, conditionValue_1);
            }
            if (condition === '$lt' || condition === '$gt') {
                if (conditionValue_1 === '$now') {
                    if (answer.type === 'date' && answer.value) {
                        var number_1 = Date.now();
                        var answerNumber_1 = new Date(answer.value).getTime();
                        if (condition === '$lt') {
                            return answerNumber_1 < number_1;
                        }
                        if (condition === '$gt') {
                            return answerNumber_1 > number_1;
                        }
                    }
                    if (answer.type === 'dateString' && answer.value) {
                        var number_2 = new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)((0, exports.mm_dd_yyyy)(new Date()))).getTime();
                        var answerNumber_2 = new Date((0, exports.MM_DD_YYYY_to_YYYY_MM_DD)(answer.value)).getTime();
                        if (condition === '$lt') {
                            return answerNumber_2 < number_2;
                        }
                        if (condition === '$gt') {
                            return answerNumber_2 > number_2;
                        }
                    }
                }
                // parseFloat, not parseInt: a Number question can be answered with a decimal, so a decimal threshold
                // ("10.5") must compare as written. The age, BMI and upcoming-event evaluators above deliberately keep
                // parseInt - those values are whole numbers by definition.
                var number = parseFloat(conditionValue_1);
                var answerNumber = ((answer.type === 'date' && answer.value)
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
                    && !(Array.isArray(answer.value) && answer.value.length === 0)) === conditionValue_1;
            }
            else if (condition === '$contains' || condition === '$doesNotContain') {
                if (answer.value === undefined || answer.value === null || answer.value === '') {
                    return condition === '$doesNotContain'; // empty responses cannot contain anything
                }
                if (answer.type === 'Database Select' && ((_b = answer.value) === null || _b === void 0 ? void 0 : _b.length)) {
                    var contains = !!answer.value.find(function (v) { var _a; return (_a = v.text) === null || _a === void 0 ? void 0 : _a.includes(conditionValue_1); });
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
                if (Array.isArray(answer.value)) {
                    var contains = answer.value.find(function (v) { return typeof v === 'string' && v.includes(conditionValue_1); });
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
                if (typeof answer.value === 'string') {
                    var contains = answer.value.includes(conditionValue_1);
                    return ((contains && condition === '$contains')
                        || (!contains && condition === '$doesNotContain'));
                }
            }
        }
    }
    return true;
};
exports.responses_satisfy_conditions = responses_satisfy_conditions;
var weighted_round_robin = function (_a) {
    var _assignments = _a.assignments, _users = _a.users;
    if (!_users.length) {
        return { selected: undefined };
    }
    if (_users.length === 1) {
        return { selected: _users[0].id };
    }
    // ensure default value set (5) with max of 10
    var users = _users.map(function (u) { return ({
        id: u.id,
        ticketAssignmentPriority: Math.min(u.ticketAssignmentPriority || 5, 10),
    }); });
    var windowSize = users.reduce(function (t, u) { return t + u.ticketAssignmentPriority; }, 0);
    // descending, with newest timestamp at [0], oldest timestamp at [assignments.length - 1]
    var assignments = (__spreadArray([], _assignments, true).sort(function (a1, a2) { return a2.timestamp - a1.timestamp; })
        .filter(function (a, i) { return users.find(function (u) { return u.id === a.userId; }) && i < windowSize - 1; }) // pigeonhole to ensure 1 available user
    );
    var capacityForUser = {};
    for (var _i = 0, users_1 = users; _i < users_1.length; _i++) {
        var user = users_1[_i];
        capacityForUser[user.id] = user.ticketAssignmentPriority;
    }
    for (var _b = 0, assignments_1 = assignments; _b < assignments_1.length; _b++) {
        var a = assignments_1[_b];
        if (!capacityForUser[a.userId])
            continue;
        capacityForUser[a.userId] -= 1;
    }
    // find user with capacity who has gone the longest without a ticket assignment
    var delayScores = {};
    var _loop_3 = function (i) {
        var delayIndex = assignments.findIndex(function (a) { return a.userId === users[i].id; });
        delayScores[users[i].id] = delayIndex === -1 ? assignments.length : delayIndex;
    };
    for (var i = 0; i < users.length; i++) {
        _loop_3(i);
    }
    var usersSorted = __spreadArray([], users, true).sort(function (u1, u2) { return delayScores[u2.id] - delayScores[u1.id]; });
    for (var _d = 0, usersSorted_1 = usersSorted; _d < usersSorted_1.length; _d++) {
        var user = usersSorted_1[_d];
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
var insurance_relationships_for_field = function (field) {
    var _a, _b, _d;
    var allowed = ((((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.billingProvider) === constants_1.CANVAS_TITLE || ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.CANVAS_TITLE)
        ? constants_1.INSURANCE_RELATIONSHIPS_CANVAS
        : constants_1.INSURANCE_RELATIONSHIPS);
    var configured = (_d = field === null || field === void 0 ? void 0 : field.settings) === null || _d === void 0 ? void 0 : _d.insuranceRelationships;
    var selected = Array.from(new Set((Array.isArray(configured) ? configured : [])
        .filter(function (r) { return allowed.includes(r); })));
    if (selected.length > 0) {
        return { options: selected, defaultRelationship: selected[0] };
    }
    var options = __spreadArray([], allowed, true).sort(function (x, y) { return x.localeCompare(y); });
    // `includes` rather than a bare 'Self': the default has to be one of the options, or the MUI
    // Select renders blank. Self is in both lists today, so this changes nothing — it only keeps the
    // invariant if INSURANCE_RELATIONSHIPS_CANVAS_MAPPING ever loses its Self entry.
    return {
        options: options,
        defaultRelationship: options.includes('Self') ? 'Self' : options[0],
    };
};
exports.insurance_relationships_for_field = insurance_relationships_for_field;
var validate_insurance_for_eligibility = function (enduser) {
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
var validate_organization_for_candid = function (organization) {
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
var validate_provider_for_candid = function (user) {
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
var validate_enduser_for_candid = function (enduser) {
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
var json_error_string = function (s) {
    try {
        return JSON.stringify(JSON.parse(s), null, 2);
    }
    catch (err) {
        return s;
    }
};
exports.json_error_string = json_error_string;
var validate_enduser_for_gogo = function (enduser) {
    if (!enduser)
        return "Enduser is required";
    if (!enduser.fname)
        return "First name is required";
    if (!enduser.lname)
        return "Last name is required";
    if (!enduser.phone)
        return "Phone is required";
    if (!enduser.addressLineOne)
        return "Address is required (Line One)";
    if (!enduser.city)
        return "Address is required (City)";
    if (!enduser.state)
        return "Address is required (State)";
    if (!enduser.zipCode)
        return "Address is required (ZIP)";
};
exports.validate_enduser_for_gogo = validate_enduser_for_gogo;
var validate_enduser_for_smart_meter = function (enduser) {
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
var validate_enduser_for_dose_spot = function (enduser) {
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
    var age = (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
    if (typeof age === 'number' && age < 19) {
        if (!((_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value))
            return "Height is required for patients under 19";
        if (!((_b = enduser.weight) === null || _b === void 0 ? void 0 : _b.value))
            return "Weight is required for patients under 19";
    }
};
exports.validate_enduser_for_dose_spot = validate_enduser_for_dose_spot;
var validate_enduser_for_script_sure = function (enduser) {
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
var VITL_EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
var validate_enduser_for_vitl = function (enduser) {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k;
    if (!enduser)
        return "Enduser is required";
    var missing = [];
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
        return "VITL requires the following, which ".concat(missing.length === 1 ? 'is' : 'are', " missing for this patient: ").concat(missing.join(', '));
    }
    // VITL requires a VALID email and rejects the whole request otherwise, so a present-but-malformed
    // address would produce exactly the confusing all-or-nothing vendor rejection this check exists to
    // prevent. Deliberately a shape check, not RFC 5322 — it only has to catch what VITL would reject.
    if (!VITL_EMAIL_REGEX.test(enduser.email.trim())) {
        return "Email must be a valid email address to push to VITL (got \"".concat(enduser.email, "\")");
    }
    // zipCode is free-form in our model (stringValidator25000EmptyOkay), so a record may hold "12345-6789".
    // VITL wants the 5-digit zip, and zipPlusFour is never appended, so require five digits to be derivable.
    if (!(0, exports.vitl_zipcode)(enduser.zipCode)) {
        return "ZIP must contain a 5-digit zip code to push to VITL (got \"".concat(enduser.zipCode, "\")");
    }
    // Our stored format is MM-DD-YYYY; VITL accepts only YYYY-MM-DD or MM/DD/YYYY. Sending an
    // unparseable value is a guaranteed rejection, so treat it as a pre-flight failure instead.
    if (!(0, exports.vitl_date_of_birth)(enduser.dateOfBirth)) {
        return "Date of Birth must be a real date in MM-DD-YYYY format to push to VITL (got \"".concat(enduser.dateOfBirth, "\")");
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
var five_digit_zipcode = function (zipCode) {
    var trimmed = (zipCode !== null && zipCode !== void 0 ? zipCode : '').trim();
    // "12345-6789" / "12345 6789" — a separator, then anything.
    var separated = /^(\d{5})[^\d].*$/.exec(trimmed);
    if (separated)
        return separated[1];
    // "12345" or a run-together "123456789". Exactly 5 or exactly 9 digits, so a 6- or 7-digit value is
    // still refused rather than silently truncated to something that is not this patient's zip.
    var digitsOnly = /^(\d{5})(?:\d{4})?$/.exec(trimmed);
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
var vitl_date_of_birth = function (dateOfBirth) {
    var match = /^(\d{2})-(\d{2})-(\d{4})$/.exec((dateOfBirth !== null && dateOfBirth !== void 0 ? dateOfBirth : '').trim());
    if (!match)
        return undefined;
    var mm = match[1], dd = match[2], yyyy = match[3];
    var _a = [parseInt(mm, 10), parseInt(dd, 10), parseInt(yyyy, 10)], month = _a[0], day = _a[1], year = _a[2];
    // Date.UTC rolls invalid days over (Feb 30 -> Mar 2), so compare the parts back to reject them.
    var asDate = new Date(Date.UTC(year, month - 1, day));
    if (asDate.getUTCFullYear() !== year
        || asDate.getUTCMonth() !== month - 1
        || asDate.getUTCDate() !== day)
        return undefined;
    return "".concat(yyyy, "-").concat(mm, "-").concat(dd);
};
exports.vitl_date_of_birth = vitl_date_of_birth;
/**
 * VITL accepts only Male/Female and rejects the whole request on anything else. TellescopeGender also
 * has Other/Unknown, so map only what maps cleanly and return undefined otherwise — the caller omits
 * the field, which VITL stores as Unknown.
 */
var vitl_gender = function (gender) { return (gender === 'Male' ? 'Male'
    : gender === 'Female' ? 'Female'
        : undefined); };
exports.vitl_gender = vitl_gender;
var validate_enduser_for_develop_health = function (enduser, insuranceType) {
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
    var insurance = (insuranceType === 'Secondary'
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
var validate_user_for_develop_health = function (user) {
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
var validate_organization_for_develop_health = function (organization) {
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
var decodeJWT = function (jwt) {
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
var field_can_autoadvance = function (_a) {
    var type = _a.type, options = _a.options;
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
var field_can_autosubmit = function (_a) {
    var type = _a.type, options = _a.options;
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
var chargebee_answer_is_confirmed = function (_a, value) {
    var type = _a.type, options = _a.options;
    if (type !== 'Chargebee')
        return true;
    if (!(options === null || options === void 0 ? void 0 : options.chargebeeCollectPaymentMethodOnly))
        return true;
    return (value === null || value === void 0 ? void 0 : value.url) === 'verified';
};
exports.chargebee_answer_is_confirmed = chargebee_answer_is_confirmed;
var satisfies_vital_comparison = function (comparison, value) {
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
var classification_for_vital = function (v, configurations) {
    var _a, _b, _d;
    var classification = (((_a = v.classifications) === null || _a === void 0 ? void 0 : _a.length) === 1 ? v.classifications[0].classification
        : ((_d = (_b = v.classifications) === null || _b === void 0 ? void 0 : _b.find(function (c) { return configurations.find(function (_c) { return _c.id === c.configurationId; }); })) === null || _d === void 0 ? void 0 : _d.classification));
    return classification || '';
};
exports.classification_for_vital = classification_for_vital;
// ,'High','Low','Very High','Very Low','Critical High','Critical Low'
var color_for_classification = function (c, ifNoMatch) { return (c === 'Target' ? '#44cc4466'
    : c === 'Low' ? '#cccc4466'
        : c === 'High' ? '#cccc4466'
            : c === 'Very High' ? '#cc444466'
                : c === 'Very Low' ? '#cc444466'
                    : c === 'Critical High' ? 'violet'
                        : c === 'Critical Low' ? 'violet'
                            : ifNoMatch); };
exports.color_for_classification = color_for_classification;
var is_out_of_office = function (blocks, date, zone, outOfOfficeBlocks) {
    var _a, _b;
    if (date === void 0) { date = new Date(); }
    if (zone === void 0) { zone = 'America/New_York'; }
    if (outOfOfficeBlocks === void 0) { outOfOfficeBlocks = []; }
    var outOfOfficeBlock = outOfOfficeBlocks.find(function (b) { return (new Date(b.from).getTime() <= date.getTime()
        && new Date(b.to).getTime() >= date.getTime()); });
    if (outOfOfficeBlock) { // may have additional detail, like reply text
        return outOfOfficeBlock;
    }
    if (blocks.length === 0)
        return false;
    var nowInTimezone = luxon_1.DateTime.fromJSDate(date, { zone: zone });
    var nowMinutes = nowInTimezone.minute + 60 * nowInTimezone.hour;
    var nowDay = ( // convert to zero indexing by Sunday
    nowInTimezone.weekday === 7 // Get the day of the week. 1 is Monday and 7 is Sunday
        ? 0
        : nowInTimezone.weekday);
    for (var _i = 0, blocks_1 = blocks; _i < blocks_1.length; _i++) {
        var block = blocks_1[_i];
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
var is_tracked_url_param = function (key) { return (key.toLowerCase().startsWith('utm_') || exports.TRACKED_URL_PARAMS.includes(key)); };
var get_utm_params = function () {
    var params = new URL(window.location.href).searchParams;
    var utmParams = [];
    params.forEach(function (value, field) {
        if (is_tracked_url_param(field)) {
            utmParams.push({ field: field, value: value });
        }
    });
    return utmParams;
};
exports.get_utm_params = get_utm_params;
var append_current_utm_params = function (targetURL) {
    try {
        var params = new URL(window.location.href).searchParams;
        var utmParams_1 = {};
        params.forEach(function (value, key) {
            if (is_tracked_url_param(key)) {
                utmParams_1[key] = value;
            }
        });
        if ((0, exports.object_is_empty)(utmParams_1)) {
            return targetURL;
        }
        var modifiedURL = targetURL;
        if (!modifiedURL.includes('?')) {
            modifiedURL += '?';
        }
        else if (!modifiedURL.endsWith('&')) {
            modifiedURL += '&';
        }
        for (var param in utmParams_1) {
            modifiedURL += "".concat(param, "=").concat(utmParams_1[param], "&");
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
var url_credential_config = undefined;
// the values removed, the address (path + query) the page was left on once they were removed, and the id stamped
// on that history entry
var captured_url_credentials = undefined;
// Stamped into history.state of the entry the credentials were removed from. React Router's history keeps the
// existing state when it initializes that entry, and every in-app navigation (push or replace) writes a fresh
// state, so the stamp marks that one entry: Back returns to it, a link to the same address does not.
var CAPTURED_URL_CREDENTIALS_STATE_KEY = 'tellescopeCapturedUrlCredentials';
var captured_url_credentials_count = 0;
var normalize_app_path = function (pathname, basePath) {
    if (basePath === void 0) { basePath = ''; }
    var base = basePath.replace(/\/+$/, '').toLowerCase();
    var path = pathname.toLowerCase();
    if (base && (path === base || path.startsWith(base + '/'))) {
        path = path.substring(base.length);
    }
    path = path.replace(/\/+$/, '');
    return path || '/';
};
var credential_params_for = function (href, _a) {
    var _b;
    var rules = _a.rules, basePath = _a.basePath;
    var url = new URL(href);
    var path = normalize_app_path(url.pathname, basePath);
    var params = new Set();
    for (var _i = 0, rules_1 = rules; _i < rules_1.length; _i++) {
        var rule = rules_1[_i];
        if ((_b = rule.unlessHrefIncludes) === null || _b === void 0 ? void 0 : _b.find(function (s) { return href.includes(s); }))
            continue;
        if (rule.paths && !rule.paths.find(function (p) { return normalize_app_path(p) === path; }))
            continue;
        rule.params.forEach(function (p) { return params.add(p); });
    }
    return params;
};
var decode_query_component = function (s) {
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
var remove_query_params = function (search, keys) {
    var pairs = search.replace(/^\?/, '').split('&');
    var kept = pairs.filter(function (pair) { return pair && !keys.has(decode_query_component(pair.split('=')[0])); });
    return kept.length ? "?".concat(kept.join('&')) : '';
};
exports.remove_query_params = remove_query_params;
var current_landing = function () { return window.location.pathname + window.location.search; };
/**
 * Removes the credential parameters the rules name for the current address with history.replaceState (the
 * path and hash are untouched) and keeps their values for get_captured_url_param. The first call registers the
 * rules; later calls without arguments re-apply them, and are a no-op when nothing is left to remove.
 */
var scrub_url_credentials = function (config) {
    var _a;
    if (config) {
        url_credential_config = config;
    }
    if (!url_credential_config)
        return;
    if (typeof window === 'undefined')
        return;
    try {
        var href = window.location.href;
        var keys = credential_params_for(href, url_credential_config);
        if (keys.size === 0)
            return;
        var searchParams_1 = new URLSearchParams(window.location.search);
        var values_1 = {};
        keys.forEach(function (key) {
            var value = searchParams_1.get(key);
            if (value !== null) {
                values_1[key] = value;
            }
        });
        if ((0, exports.object_is_empty)(values_1))
            return;
        var search = (0, exports.remove_query_params)(window.location.search, keys);
        var entry = "".concat(Date.now(), "-").concat(++captured_url_credentials_count);
        var state = window.history.state;
        // keep the router's history state (its idx/key) and add the entry stamp; only the address changes
        window.history.replaceState(__assign(__assign({}, (state && typeof state === 'object' ? state : {})), (_a = {}, _a[CAPTURED_URL_CREDENTIALS_STATE_KEY] = entry, _a)), '', 
        // absolute, so a path starting with // is not read as a protocol-relative address (which would throw)
        window.location.origin + window.location.pathname + search + window.location.hash);
        captured_url_credentials = { landing: current_landing(), entry: entry, values: values_1 };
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
var get_captured_url_param = function (key) {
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
var reset_captured_url_credentials = function () {
    url_credential_config = undefined;
    captured_url_credentials = undefined;
};
exports.reset_captured_url_credentials = reset_captured_url_credentials;
/**
 * The page address reported to analytics: origin and path, plus the utm_* parameters (prefix matched
 * case-insensitively, as get_utm_params matches it). Every other parameter and the hash are left out.
 */
var sanitized_page_location = function (href) {
    if (href === void 0) { href = typeof window === 'undefined' ? '' : window.location.href; }
    try {
        var url = new URL(href);
        var utm_1 = new URLSearchParams();
        url.searchParams.forEach(function (value, key) {
            if (key.toLowerCase().startsWith('utm_')) {
                utm_1.append(key, value);
            }
        });
        var search = utm_1.toString();
        return url.origin + url.pathname + (search ? "?".concat(search) : '');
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
var public_form_restart_url = function (href) {
    try {
        var url_1 = new URL(href);
        // untouched when there is nothing to remove: deleting re-serializes the whole query string
        if (!exports.PUBLIC_FORM_INTAKE_URL_PARAMS.some(function (key) { return url_1.searchParams.has(key); })) {
            return href;
        }
        for (var _i = 0, PUBLIC_FORM_INTAKE_URL_PARAMS_1 = exports.PUBLIC_FORM_INTAKE_URL_PARAMS; _i < PUBLIC_FORM_INTAKE_URL_PARAMS_1.length; _i++) {
            var key = PUBLIC_FORM_INTAKE_URL_PARAMS_1[_i];
            url_1.searchParams.delete(key);
        }
        return url_1.toString();
    }
    catch (err) {
        return undefined; // not a parseable address: save nothing rather than something that may hold details
    }
};
exports.public_form_restart_url = public_form_restart_url;
var remove_legacy_public_form_restart_url = function () {
    try {
        window.localStorage.removeItem(exports.LEGACY_PUBLIC_FORM_RESTART_URL_KEY);
    }
    catch (err) { }
};
exports.remove_legacy_public_form_restart_url = remove_legacy_public_form_restart_url;
var save_public_form_restart_url = function (href) {
    try {
        var url = (0, exports.public_form_restart_url)(href);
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
var read_public_form_restart_url = function () {
    (0, exports.remove_legacy_public_form_restart_url)();
    try {
        return window.localStorage.getItem(exports.PUBLIC_FORM_RESTART_URL_KEY) || undefined;
    }
    catch (err) { }
};
exports.read_public_form_restart_url = read_public_form_restart_url;
var replace_tag_template_values_for_enduser = function (tags, enduser, options) {
    if (options === void 0) { options = {}; }
    return (tags.map(function (t) {
        var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        if (t.startsWith('{{') && t.endsWith('}}')) {
            var tagField = (t.split('{{enduser.').pop() || '').replace("}}", '');
            if (tagField === 'hashedPassword')
                return t;
            if (tagField === 'Age' && enduser.dateOfBirth) {
                return (0, exports.age_for_dob_mmddyyyy)(enduser.dateOfBirth);
            }
            if (tagField === 'BMI' && ((_a = enduser.height) === null || _a === void 0 ? void 0 : _a.value) && ((_b = enduser.weight) === null || _b === void 0 ? void 0 : _b.value)) {
                return (0, exports.calculate_bmi)(enduser).toFixed(2);
            }
            if (tagField === 'height.value')
                return (_f = (_e = (_d = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.toString()) !== null && _f !== void 0 ? _f : '';
            if (tagField === 'height.unit')
                return (_h = (_g = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _g === void 0 ? void 0 : _g.unit) !== null && _h !== void 0 ? _h : '';
            if (tagField === 'weight.value')
                return (_l = (_k = (_j = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _j === void 0 ? void 0 : _j.value) === null || _k === void 0 ? void 0 : _k.toString()) !== null && _l !== void 0 ? _l : '';
            if (tagField === 'weight.unit')
                return (_o = (_m = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _m === void 0 ? void 0 : _m.unit) !== null && _o !== void 0 ? _o : '';
            var value = (((_p = enduser.fields) === null || _p === void 0 ? void 0 : _p[tagField])
                || (0, exports.get_enduser_field_value_for_key)(enduser, tagField) // accounts for dotted fields like insurance.payerName
                || t);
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
};
exports.replace_tag_template_values_for_enduser = replace_tag_template_values_for_enduser;
// todo: refactor with replacer below, mirroring replace_sms_template_values
var replace_purchase_template_values = function (s, purchase) {
    var _a;
    if (!purchase)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var i = 0;
    var start = 0;
    var templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{purchase.', start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match: match,
            replacement: (match === '{{purchase.name}}' ? purchase.title
                : match === '{{purchase.id}}' ? (((_a = purchase === null || purchase === void 0 ? void 0 : purchase._id) === null || _a === void 0 ? void 0 : _a.toString()) || (purchase === null || purchase === void 0 ? void 0 : purchase.id) || '')
                    : match === '{{purchase.externalId}}' ? (purchase.externalId || '')
                        : match === '{{purchase.source}}' ? (purchase.source || '')
                            : match === '{{purchase.cost.amount}}' ? purchase.cost.amount.toString()
                                : '')
        });
        start = end + 2;
    }
    var replaced = s.toString();
    for (var _i = 0, templates_1 = templates; _i < templates_1.length; _i++) {
        var _b = templates_1[_i], match = _b.match, replacement = _b.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_purchase_template_values = replace_purchase_template_values;
/** The existing object→string rule of this path, as a function so the fields branch reuses it. */
var stringify_object_replacement = function (value, options) { return (options.objectToString === 'jsonEscaped'
    ? JSON.stringify(JSON.stringify(value)).slice(1, -1)
    : JSON.stringify(value)); };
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
var neutralize_template_braces = function (value, precededByOpenTemplate) {
    // Every '{' followed by another one, NOT every non-overlapping '{{' pair: replacing the pairs
    // alone turns '{{{x}}' into '{<zwsp>{' + '{x}}', whose last two braces are a fresh '{{'.
    var inner = value.replace(/\{(?=\{)/g, '{\u200B');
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
var ends_inside_open_template = function (before) {
    var open = before.lastIndexOf('{{');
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
var random_sentinel_token = function () {
    var crypto = globalThis.crypto;
    var bytes = (crypto != null && typeof crypto.getRandomValues === 'function'
        ? crypto.getRandomValues(new Uint8Array(16))
        : Uint8Array.from({ length: 16 }, function () { return Math.floor(Math.random() * 256); }));
    return Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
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
var field_value_sentinels = function () {
    var values = [];
    // Per holder, so a sentinel can only ever match one minted by THIS call: a NUL-wrapped number
    // alone could collide with a literal one carried by some other value in the same string. The token
    // is fixed-length hex deliberately — a bare Math.random().toString(36).slice(2) is '' when
    // Math.random() returns 0, and a zero-length token degenerates the sentinel into exactly the
    // ambiguous form this avoids. Not an ObjectId either: its bytes are inferable from any _id the API
    // has ever returned.
    var token = random_sentinel_token();
    var sentinelExp = new RegExp("\0".concat(token, "(\\d+)\0"), 'g');
    return {
        /** Records `value` and returns the sentinel that stands in for it until expand() runs. */
        hold: function (value) {
            // a NUL inside the value would make a sentinel ambiguous, and no held value needs one
            values.push(value.replace(/\u0000/g, ''));
            return "\0".concat(token).concat(values.length - 1, "\0");
        },
        /**
         * Splices every held value back in. Call it once, after the LAST pass over the string and before
         * anything parses or validates it: a literal NUL is invalid inside a JSON string (so a body
         * expanded after JSON.parse would never parse at all), and an unexpanded url would be validated
         * as a host nobody is ever going to be sent to.
         */
        expand: function (s) {
            var expanded = s.replace(sentinelExp, 
            // a replacer function, so a '$&' / '$`' / "$'" / '$$' inside a held value is never expanded
            function (match, index) { var _a; return (_a = values[Number(index)]) !== null && _a !== void 0 ? _a : match; });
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
var hold_or_neutralize = function (replacement, options, replaced) { return (options.hold
    ? options.hold(neutralize_template_braces(replacement, false))
    : neutralize_template_braces(replacement, ends_inside_open_template(replaced))); };
var replace_calendar_event_template_values = function (s, event, options) {
    var _a, _b, _d;
    if (options === void 0) { options = {}; }
    if (!event)
        return s;
    if (typeof s !== 'string')
        return s;
    var i = 0;
    var start = 0;
    var cursor = 0; // how far into `s` has been copied into `replaced`
    var replaced = '';
    while (i < 100) {
        i++;
        start = s.indexOf('{{calendar_event.', start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}'
        var field = match.replace('{{calendar_event.', '').replace('}}', '');
        // Appended before the branches below, not with the replacement after them, because the brace
        // guard in the fields branch reads the last character of `replaced` and that character may be
        // the author's own text sitting between the previous placeholder and this one.
        replaced += s.substring(cursor, start);
        cursor = start;
        var replacement = '';
        if (field === 'Healthie ID') {
            replacement = (event.source === constants_1.HEALTHIE_TITLE && event.externalId
                ? event.externalId
                : (_b = (_a = event.references) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.type === constants_1.HEALTHIE_TITLE; })) === null || _b === void 0 ? void 0 : _b.id) || '';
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
            var key = field.slice('fields.'.length);
            var fields = event.fields;
            // own properties only — see the matching guard in the API's message_templating.ts
            var rawValue = (key && fields && Object.prototype.hasOwnProperty.call(fields, key)
                ? fields[key]
                : undefined);
            var value = (Array.isArray(rawValue) && rawValue.length === 1
                ? rawValue[0]
                : rawValue);
            if (value === undefined || value === null) {
                replacement = '';
            }
            else if (value instanceof Date) {
                try {
                    replacement = luxon_1.DateTime.fromJSDate(value).toLocaleString(__assign(__assign({}, luxon_1.DateTime.DATETIME_SHORT), { timeZone: event.timezone || 'America/New_York', timeZoneName: 'short' }));
                }
                catch (_f) {
                    replacement = '';
                }
            }
            else if (typeof value === 'object') {
                // The same shapes the API's message templating unwraps, so a value reads the same in a
                // webhook payload as it does in the email the journey sent alongside it. Anything else
                // stringifies through the caller's existing objectToString option.
                var unwrapped = (typeof value.text === 'string' ? value.text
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
            var value = event[field];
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
var replace_medication_template_values = function (s, medication) {
    if (!medication)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var i = 0;
    var start = 0;
    var templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{medication.', start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}'
        templates.push({
            match: match,
            replacement: (match === '{{medication.name}}' ? medication.title
                : match === '{{medication.category}}' ? (medication.category || '')
                    : match === '{{medication.notes}}' ? (medication.notes || '')
                        : '')
        });
        start = end + 2;
    }
    var replaced = s.toString();
    for (var _i = 0, templates_2 = templates; _i < templates_2.length; _i++) {
        var _a = templates_2[_i], match = _a.match, replacement = _a.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_medication_template_values = replace_medication_template_values;
var replace_order_template_values = function (s, order) {
    var _a;
    if (!order)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var i = 0;
    var start = 0;
    var templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{order.', start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}'
        templates.push({
            match: match,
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
    var replaced = s.toString();
    for (var _i = 0, templates_3 = templates; _i < templates_3.length; _i++) {
        var _b = templates_3[_i], match = _b.match, replacement = _b.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_order_template_values = replace_order_template_values;
// Entity-escapes a value being spliced into an HTML string. `&` must be replaced first.
var escape_html_text = function (s) { return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;'); };
/**
 * The prefix of a form-score token, e.g. `{{form_response.score.PHQ-9 Total}}`. Exported so the form
 * editor offers exactly the string {@link replace_form_field_template_values} looks for.
 */
exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX = '{{form_response.score.';
var form_response_score_template = function (title) { return ("".concat(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX).concat(title, "}}")); };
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
var decode_html_entities_in_token_name = function (s) { return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&#x0*27;|&apos;/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&'); };
var replace_form_field_template_values = function (s, options) {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    if (!s)
        return s;
    if (typeof s !== 'string')
        return s;
    var enduser = options.enduser, _o = options.responses, responses = _o === void 0 ? [] : _o, escapeNewlinesAsHTMLBreaks = options.escapeNewlinesAsHTMLBreaks, escapeHTMLValues = options.escapeHTMLValues, scoring = options.scoring;
    var i = 0;
    var start = 0;
    var templates = [];
    var _loop_4 = function () {
        i++;
        start = s.indexOf('{{enduser.', start);
        if (start === -1)
            return "break";
        var end = s.indexOf('}}', start);
        if (end === -1)
            return "break";
        var match = s.substring(start, end + 2); // +2 accounts for '}}'
        var fieldPath = match.substring('{{enduser.'.length, match.length - 2); // extract field name
        var replacement = '';
        // Special case: BMI calculation
        if (fieldPath === 'BMI') {
            // First try to calculate from responses (intake fields)
            if (responses.length > 0) {
                var bmi = (0, exports.calculate_bmi_from_responses)(responses);
                if (bmi !== undefined) {
                    replacement = bmi.toFixed(1);
                }
            }
            // Fall back to enduser fields if no BMI from responses
            if (!replacement && ((_a = enduser === null || enduser === void 0 ? void 0 : enduser.height) === null || _a === void 0 ? void 0 : _a.value) && ((_b = enduser === null || enduser === void 0 ? void 0 : enduser.weight) === null || _b === void 0 ? void 0 : _b.value)) {
                var bmi = (0, exports.calculate_bmi)(enduser);
                if (bmi !== -1) {
                    replacement = bmi.toFixed(1);
                }
            }
        }
        // Special case: Age calculation
        else if (fieldPath === 'Age') {
            // First try to get dateOfBirth from intake field responses
            var dobResponse = responses.find(function (r) { return r.intakeField === 'dateOfBirth' || r.computedValueKey === 'Date of Birth'; });
            var dob = void 0;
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
            var intakeFieldMapping = {
                'fname': 'fname',
                'firstName': 'fname',
                'lname': 'lname',
                'lastName': 'lname',
                'email': 'email',
                'phone': 'phone',
                'dateOfBirth': 'dateOfBirth',
                'gender': 'gender',
            };
            var intakeFieldName_1 = intakeFieldMapping[fieldPath] || fieldPath;
            var intakeResponse = responses.find(function (r) { return r.intakeField === intakeFieldName_1; });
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
                var value = (((_g = (_f = enduser.fields) === null || _f === void 0 ? void 0 : _f[fieldPath]) === null || _g === void 0 ? void 0 : _g.toString())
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
            match: match,
            replacement: replacement
        });
        start = end + 2;
    };
    while (i < 100) {
        var state_2 = _loop_4();
        if (state_2 === "break")
            break;
    }
    // {{form_response.score.<title>}} — the running value of a configured form score, resolved from the
    // answers given so far. Deliberately independent of form.realTimeScoring, which governs only the
    // running-score banner, and of the form version.
    if (s.indexOf(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX) !== -1) {
        var calculated = ((scoring === null || scoring === void 0 ? void 0 : scoring.length)
            ? (0, exports.calculate_form_scoring)({ response: { responses: responses }, form: { scoring: scoring } })
            : undefined);
        // Seeded from form.scoring rather than from the calculated list: calculate_form_scoring returns
        // undefined until some rule matches, and a configured score nothing has contributed to must
        // render 0. Keys are trimmed and lowercased because the token is hand-typed; where two scoring
        // rows' titles differ only in case, the first row in form.scoring wins.
        var valueForTitle = {};
        var _loop_5 = function (rule) {
            var key = (_k = rule.title) === null || _k === void 0 ? void 0 : _k.trim().toLowerCase();
            if (!key)
                return "continue";
            if (valueForTitle[key] !== undefined)
                return "continue"; // first match wins
            valueForTitle[key] = (_m = (_l = calculated === null || calculated === void 0 ? void 0 : calculated.find(function (c) { return c.title === rule.title; })) === null || _l === void 0 ? void 0 : _l.value) !== null && _m !== void 0 ? _m : 0;
        };
        for (var _i = 0, _p = scoring !== null && scoring !== void 0 ? scoring : []; _i < _p.length; _i++) {
            var rule = _p[_i];
            _loop_5(rule);
        }
        var scoreIterations = 0;
        var scoreStart = 0;
        while (scoreIterations < 100) {
            scoreIterations++;
            scoreStart = s.indexOf(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX, scoreStart);
            if (scoreStart === -1)
                break;
            var scoreEnd = s.indexOf('}}', scoreStart);
            if (scoreEnd === -1)
                break;
            var match = s.substring(scoreStart, scoreEnd + 2); // +2 accounts for '}}'
            var title = match.substring(exports.FORM_RESPONSE_SCORE_TEMPLATE_PREFIX.length, match.length - 2);
            var value = valueForTitle[decode_html_entities_in_token_name(title).trim().toLowerCase()];
            // A title matching no scoring row renders as the empty string, as an unknown {{enduser.*}} does.
            // String(value), with no rounding — every other token substitutes the value as it stands.
            var replacement = value === undefined ? '' : String(value);
            // Both are no-ops for a number, and are applied only so this path cannot drift from the
            // {{enduser.*}} path above if the substituted value type ever widens.
            if (escapeHTMLValues) {
                replacement = escape_html_text(replacement);
            }
            if (escapeNewlinesAsHTMLBreaks) {
                replacement = replacement.replace(/\r\n|\r|\n|\\n/g, '<br />');
            }
            templates.push({
                match: match,
                replacement: replacement
            });
            scoreStart = scoreEnd + 2;
        }
    }
    var replaced = s.toString();
    for (var _q = 0, templates_4 = templates; _q < templates_4.length; _q++) {
        var _r = templates_4[_q], match = _r.match, replacement = _r.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_form_field_template_values = replace_form_field_template_values;
var replacer = function (prefix, s, handleMatch) {
    var i = 0;
    var start = 0;
    var templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf(prefix, start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match: match,
            replacement: handleMatch(match)
        });
        start = end + 2;
    }
    var replaced = s.toString();
    for (var _i = 0, templates_5 = templates; _i < templates_5.length; _i++) {
        var _a = templates_5[_i], match = _a.match, replacement = _a.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
var replace_sms_template_values = function (s, sms) {
    if (!sms)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    return replacer('{{sms.', s, function (match) {
        if (match === '{{sms.message}}') {
            return sms.message || '';
        }
        return '';
    });
};
exports.replace_sms_template_values = replace_sms_template_values;
var get_secret_names = function (s) {
    var titles = [];
    if (typeof s !== 'string')
        return titles;
    replacer('{{secrets.', s, function (match) {
        var title = match.replace('{{secrets.', '').replace('}}', '');
        titles.push(title);
        return match;
    });
    return titles;
};
exports.get_secret_names = get_secret_names;
var replace_secret_values = function (s, integrations) {
    if (!integrations)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    return replacer('{{secrets.', s, function (match) {
        var _a, _b;
        var integration = integrations.find(function (i) { return i.title === match.replace('{{secrets.', '').replace('}}', ''); });
        return ((_b = (_a = integration === null || integration === void 0 ? void 0 : integration.authentication) === null || _a === void 0 ? void 0 : _a.info) === null || _b === void 0 ? void 0 : _b.access_token) || '';
    });
};
exports.replace_secret_values = replace_secret_values;
var replace_enduser_template_values = function (s, enduser, options) {
    if (options === void 0) { options = {}; }
    if (!enduser)
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var i = 0;
    var start = 0;
    var templates = [];
    while (i < 100) {
        i++;
        start = s.indexOf('{{enduser.', start);
        if (start === -1)
            break;
        var end = s.indexOf('}}', start);
        if (end === -1)
            break;
        var match = s.substring(start, end + 2); // +2 accounts for '}}' 
        templates.push({
            match: match,
            replacement: (0, exports.replace_tag_template_values_for_enduser)([match], enduser, options)[0],
        });
        start = end + 2;
    }
    var replaced = s.toString();
    for (var _i = 0, templates_6 = templates; _i < templates_6.length; _i++) {
        var _a = templates_6[_i], match = _a.match, replacement = _a.replacement;
        replaced = replaced.replace(match, replacement);
    }
    return replaced;
};
exports.replace_enduser_template_values = replace_enduser_template_values;
var display_time_for_seconds = function (seconds) { return (typeof seconds !== 'number'
    ? ''
    : seconds > 60
        ? " (".concat(Math.floor(seconds / 60), " Minutes)")
        : " (".concat(seconds, " Seconds)")); };
exports.display_time_for_seconds = display_time_for_seconds;
var is_full_iso_string_heuristic = function (d) {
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
        var asDate = new Date(d);
        return !isNaN(asDate.getTime()) ? asDate : undefined;
    }
    catch (err) {
        return;
    }
};
exports.is_full_iso_string_heuristic = is_full_iso_string_heuristic;
var skip_due_date_as_needed = function (toSkip) { return function (dueDateInMS) {
    if (!dueDateInMS)
        return dueDateInMS;
    if (!(toSkip === null || toSkip === void 0 ? void 0 : toSkip.length))
        return dueDateInMS;
    var adjusted = dueDateInMS;
    for (var i = 0; i < 7; i++) { // limit to 7 iterations
        if (toSkip.includes(new Date(adjusted).getDay())) {
            adjusted += 1000 * 60 * 60 * 24;
        }
        else {
            break;
        }
    }
    return adjusted;
}; };
exports.skip_due_date_as_needed = skip_due_date_as_needed;
var get_flattened_fields = function (objects, options) {
    var _a = options !== null && options !== void 0 ? options : {}, _b = _a.ignore, ignore = _b === void 0 ? [] : _b, _d = _a.maxDepth, maxDepth = _d === void 0 ? 5 : _d, _e = _a.depth, depth = _e === void 0 ? 0 : _e, includeObjectRoot = _a.includeObjectRoot;
    var fields = [];
    if (depth > maxDepth) {
        return fields;
    }
    for (var _i = 0, objects_1 = objects; _i < objects_1.length; _i++) {
        var o = objects_1[_i];
        if (!o || typeof o !== 'object' || Array.isArray(o))
            continue;
        for (var rootField in o) {
            if (ignore.includes(rootField))
                continue;
            var value = o[rootField];
            if (!value || typeof value !== 'object' || Array.isArray(value)) {
                fields.push(rootField);
                continue;
            }
            var field = rootField;
            // captures root field of object fields
            if (includeObjectRoot) {
                if (!fields.includes(field)) {
                    fields.push(field);
                }
            }
            // don't include root on nested fields
            var nestedFields = (0, exports.get_flattened_fields)([value], __assign(__assign({}, options), { includeObjectRoot: false, ignore: [], depth: depth + 1 }));
            for (var _f = 0, nestedFields_1 = nestedFields; _f < nestedFields_1.length; _f++) {
                var nestedField = nestedFields_1[_f];
                var toAdd = "".concat(field, ".").concat(nestedField);
                if (fields.includes(toAdd))
                    continue;
                fields.push(toAdd);
            }
        }
    }
    return fields;
};
exports.get_flattened_fields = get_flattened_fields;
var value_for_dotted_key = function (v, key, o) {
    var value = v;
    var keys = key.split('.');
    if ((o === null || o === void 0 ? void 0 : o.handleArray) && keys.length >= 2 && Array.isArray(value[keys[0]])) {
        return (0, exports.value_for_dotted_key)(value[keys[0]], keys.slice(1).join('.'), o);
    }
    for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
        var k = keys_1[_i];
        value = value === null || value === void 0 ? void 0 : value[k];
    }
    return value;
};
exports.value_for_dotted_key = value_for_dotted_key;
var PROTO_POLLUTION_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
var add_value_for_dotted_key = function (_object, field, value) {
    var keys = field.split('.');
    // Never write through a path that could reach Object.prototype / a constructor.
    if (keys.some(function (k) { return PROTO_POLLUTION_KEYS.has(k); }))
        return;
    var object = _object;
    for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        if (i === keys.length - 1) {
            object[key] = value;
            continue;
        }
        object = object[key];
    }
};
exports.add_value_for_dotted_key = add_value_for_dotted_key;
exports.INVALID_PREPOPULATION_TYPES = [
    'file',
    'files',
    'description',
    'Question Group',
    'Stripe', // can't prepopulate this
    // now supported
    // "Address", // split into different patient fields and non-trivial to pre-load  
];
var get_prepopulated_responses = function (fields, enduser, existingResponses, options) { return (fields
    .filter(function (v) {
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
    .map(function (v) {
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
})); };
exports.get_prepopulated_responses = get_prepopulated_responses;
var downloadFile = function (data, options) {
    var name = options.name, type = options.type;
    name = name || "download.txt";
    type = type || "octet/stream";
    var a = document.createElement("a");
    document.body.appendChild(a);
    a.style.display = "none";
    var blob = new Blob([data], { type: type });
    var url = ((options.dataIsURL && typeof data === 'string')
        ? data
        : window.URL.createObjectURL(blob));
    a.href = url;
    a.download = name;
    a.click();
    window.URL.revokeObjectURL(url);
};
exports.downloadFile = downloadFile;
var is_timezone = function (value) { return (typeof value === 'string' && types_models_1.TIMEZONES.includes(value)); };
exports.is_timezone = is_timezone;
var enduser_address_string = function (e) { return ("".concat(e.addressLineOne ? e.addressLineOne : '').concat(e.addressLineTwo ? " ".concat(e.addressLineTwo) : '').concat(e.addressLineOne || e.addressLineTwo ? ', ' : '').concat(e.city ? "".concat(e.city, ", ") : '').concat(e.state ? "".concat(e.state).concat(e.zipCode ? ', ' : '') : '').concat(e.zipCode ? e.zipCode : '').concat(e.zipPlusFour && e.zipCode ? "-".concat(e.zipPlusFour) : '')); };
exports.enduser_address_string = enduser_address_string;
var enduser_insurance_string = function (i) { return !i ? '' : ("".concat(i.payerName).concat(i.memberId ? " (".concat(i.memberId, ")") : '')); };
exports.enduser_insurance_string = enduser_insurance_string;
var should_show_unsubmitted_form_response_for_interval = function (fr) {
    if (!fr.createdAt)
        return false;
    // independent of (AND-ed with) the interval below; open-ended when only one side is set
    // submitted responses stay visible, since they were created by the same buggy form but completed anyway
    var range = fr.hideUnsubmittedCreatedAtRange;
    if (!fr.submittedAt && ((range === null || range === void 0 ? void 0 : range.from) || (range === null || range === void 0 ? void 0 : range.to))) {
        var createdAt = new Date(fr.createdAt).getTime();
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
var get_canvas_id = function (v) {
    var _a, _b;
    return ((v.source === constants_1.CANVAS_TITLE && v.externalId)
        ? v.externalId
        : (_b = (_a = v.references) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.type === constants_1.CANVAS_TITLE; })) === null || _b === void 0 ? void 0 : _b.id);
};
exports.get_canvas_id = get_canvas_id;
var to_human_readable_phone_number = function (phone) {
    if (!phone) {
        return '';
    }
    // short codes and other sub-national-length values have no (XXX) XXX-XXXX form. Without this,
    // the country code slice below goes negative and '894546' renders as '+ (894) 546-'
    if (phone.replace(/\D/g, '').length < 10) {
        return phone;
    }
    if (phone.length === 10) {
        return "(".concat(phone.substring(0, 3), ") ").concat(phone.substring(3, 6), "-").concat(phone.substring(6));
    }
    var countryCode = phone.substring(0, phone.length - 10);
    var withoutCountryCode = phone.replace(countryCode, '');
    return "".concat(countryCode.startsWith('+') ? '' : '+').concat(countryCode, " (").concat(withoutCountryCode.substring(0, 3), ") ").concat(withoutCountryCode.substring(3, 6), "-").concat(withoutCountryCode.substring(6));
};
exports.to_human_readable_phone_number = to_human_readable_phone_number;
var enrich_doxy_url = function (url, e) {
    var _a, _b;
    if (!e)
        return url;
    if (!(url === null || url === void 0 ? void 0 : url.includes('doxy.me')))
        return url;
    if (url.includes('?'))
        return url; // already has query params
    return ("".concat(url, "?username=").concat(e.fname || '').concat(e.fname && ' ').concat(e.lname || '', "&autocheckin=false&pid=").concat(((_b = (_a = e.references) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.type === constants_1.HEALTHIE_TITLE; })) === null || _b === void 0 ? void 0 : _b.id) || e.id));
};
exports.enrich_doxy_url = enrich_doxy_url;
var is_checkbox_custom_field_value = function (value) {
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
var get_care_team_primary = function (e) {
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
var emit_gtm_event = function (event) {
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
var get_snippet_keys = function (s) {
    var keys = [];
    if (typeof s !== 'string')
        return keys;
    // Support {{snippet:key}} syntax (original message template format)
    replacer('{{snippet:', s, function (match) {
        var key = match.replace('{{snippet:', '').replace('}}', '');
        if (key && !keys.includes(key)) {
            keys.push(key);
        }
        return match;
    });
    // Support {{snippet.key}} syntax (for consistency with other template variables)
    replacer('{{snippet.', s, function (match) {
        var key = match.replace('{{snippet.', '').replace('}}', '');
        if (key && !keys.includes(key)) {
            keys.push(key);
        }
        return match;
    });
    return keys;
};
exports.get_snippet_keys = get_snippet_keys;
// Replace snippet templates with their values, supporting both {{snippet:key}} and {{snippet.key}} syntax
var replace_snippet_template_values = function (s, snippets) {
    if (!(snippets === null || snippets === void 0 ? void 0 : snippets.length))
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var result = s;
    // Replace {{snippet:key}} syntax (original message template format)
    result = replacer('{{snippet:', result, function (match) {
        var key = match.replace('{{snippet:', '').replace('}}', '');
        var snippet = snippets.find(function (snippet) { return snippet.key === key; });
        return (snippet === null || snippet === void 0 ? void 0 : snippet.value) || '';
    });
    // Replace {{snippet.key}} syntax (for consistency with other template variables)
    result = replacer('{{snippet.', result, function (match) {
        var key = match.replace('{{snippet.', '').replace('}}', '');
        var snippet = snippets.find(function (snippet) { return snippet.key === key; });
        return (snippet === null || snippet === void 0 ? void 0 : snippet.value) || '';
    });
    return result;
};
exports.replace_snippet_template_values = replace_snippet_template_values;
var resolve_integration_id = function (e, integrationTitle) {
    var _a, _b;
    return (((e === null || e === void 0 ? void 0 : e.source) === integrationTitle && e.externalId) ? e.externalId : (_b = (_a = e.references) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.type === integrationTitle; })) === null || _b === void 0 ? void 0 : _b.id);
};
exports.resolve_integration_id = resolve_integration_id;
// Replace form_response template variables with their values from form responses
var replace_form_response_template_values = function (s, formResponse) {
    var _a;
    if (!((_a = formResponse === null || formResponse === void 0 ? void 0 : formResponse.responses) === null || _a === void 0 ? void 0 : _a.length))
        return s;
    if (typeof s !== 'string')
        return s; // e.g. Date value
    var result = s;
    // Handle {{form_response.externalId}} template variables
    result = replacer('{{form_response.', result, function (match) {
        var _a;
        var templateMatch = match.match(/\{\{form_response\.([^}]+)\}\}/);
        if (!templateMatch)
            return match;
        var externalId = templateMatch[1];
        var responseValue = (_a = formResponse.responses) === null || _a === void 0 ? void 0 : _a.find(function (r) { return r.externalId === externalId; });
        if (!responseValue)
            return match;
        // Extract the string value from the response
        var stringValue = '';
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
var find_conflicting_upcoming_event = function (_a) {
    var events = _a.events, enduserId = _a.enduserId, templateId = _a.templateId, nowInMS = _a.nowInMS, excludeEventId = _a.excludeEventId, excludeSlot = _a.excludeSlot;
    if (!enduserId || !templateId)
        return undefined;
    return events.find(function (e) {
        var _a, _b, _d, _e, _f, _g;
        if (((_a = e.templateId) !== null && _a !== void 0 ? _a : '') !== templateId)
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
            && ((_b = e.attendees) === null || _b === void 0 ? void 0 : _b.some(function (a) { return a.id === excludeSlot.hostUserId; })))
            return false;
        if (e.cancelledAt || e.noShowedAt || e.rescheduledAt)
            return false;
        if (!((_d = e.attendees) === null || _d === void 0 ? void 0 : _d.some(function (a) { return a.id === enduserId; })))
            return false;
        var status = (_f = (_e = e.attendeeStatuses) === null || _e === void 0 ? void 0 : _e.find(function (s) { return s.id === enduserId; })) === null || _f === void 0 ? void 0 : _f.status;
        if (status) {
            // an explicit per-attendee status is authoritative
            if (exports.BOOKING_RESOLVED_ATTENDEE_STATUSES.includes(status))
                return false;
        }
        else if ((_g = e.cancelledGroupAttendees) === null || _g === void 0 ? void 0 : _g.some(function (c) { return c.id === enduserId; })) {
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
var slot_violates_calendar_event_limits = function (_a) {
    var slotStartTimeInMS = _a.slotStartTimeInMS, templateId = _a.templateId, userId = _a.userId, calendarEventLimits = _a.calendarEventLimits, existingEvents = _a.existingEvents, timezone = _a.timezone;
    // No limits configured - slot is allowed
    if (!calendarEventLimits || calendarEventLimits.length === 0) {
        return false;
    }
    // Find limits that apply to this template (matches templateId OR is in otherTemplateIds)
    var relevantLimits = calendarEventLimits.filter(function (limit) {
        return limit.templateId === templateId
            || (limit.otherTemplateIds && limit.otherTemplateIds.includes(templateId));
    });
    if (relevantLimits.length === 0) {
        return false;
    }
    var _loop_6 = function (limit) {
        // Collect all template IDs for this limit (OR logic)
        var allTemplateIds = __spreadArray([limit.templateId], (limit.otherTemplateIds || []), true);
        // Filter events to those matching ANY of this limit's template IDs for this user
        var userTemplateEvents = existingEvents.filter(function (e) {
            var _a;
            return allTemplateIds.includes((_a = e.templateId) !== null && _a !== void 0 ? _a : '') &&
                e.attendees.some(function (a) { return a.id === userId; });
        });
        var eventsInPeriod = [];
        if (limit.period === 1) {
            // For 1-day limit, use calendar day logic (midnight to midnight in user's timezone)
            // Include events on the same calendar day, regardless of time
            var slotDate_1 = new Date(slotStartTimeInMS).toLocaleString('en-US', {
                timeZone: timezone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
            eventsInPeriod = userTemplateEvents.filter(function (e) {
                var eventDate = new Date(e.startTimeInMS).toLocaleString('en-US', {
                    timeZone: timezone,
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit'
                });
                return eventDate === slotDate_1;
            });
        }
        else {
            // For multi-day limits, use rolling window from start of calendar day
            // Get the start of the slot's calendar day in the user's timezone
            var slotDateTime = new Date(slotStartTimeInMS);
            var slotDateStr = slotDateTime.toLocaleString('en-US', {
                timeZone: timezone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
            var _b = slotDateStr.split('/'), month = _b[0], day = _b[1], year = _b[2];
            // Create start of day in user's timezone, then convert to UTC
            var startOfDayLocal = new Date("".concat(year, "-").concat(month, "-").concat(day, "T00:00:00"));
            var startOfDayUTC = new Date(startOfDayLocal.toLocaleString('en-US', { timeZone: 'UTC' }));
            var tzOffset = startOfDayLocal.getTime() - startOfDayUTC.getTime();
            var startOfDayInMS = slotStartTimeInMS - (slotStartTimeInMS % (24 * 60 * 60 * 1000)) - tzOffset;
            // Look back (N-1) days from the start of the current day, since we include the current day
            // Example: 7-day limit = current day + previous 6 days = 7 total days
            var periodStart_1 = startOfDayInMS - ((limit.period - 1) * 24 * 60 * 60 * 1000);
            var periodEnd_1 = startOfDayInMS + (24 * 60 * 60 * 1000); // end of current day
            eventsInPeriod = userTemplateEvents.filter(function (e) {
                return e.startTimeInMS >= periodStart_1 && e.startTimeInMS < periodEnd_1;
            });
        }
        // If we're at or over the limit, this slot violates the restriction
        if (eventsInPeriod.length >= limit.limit) {
            return { value: true // Exclude this slot
             };
        }
    };
    // Check each limit
    for (var _i = 0, relevantLimits_1 = relevantLimits; _i < relevantLimits_1.length; _i++) {
        var limit = relevantLimits_1[_i];
        var state_3 = _loop_6(limit);
        if (typeof state_3 === "object")
            return state_3.value;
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
var validate_custom_field_references = function (conditions, validFields) {
    if (!conditions || (0, exports.object_is_empty)(conditions)) {
        return [];
    }
    // Built-in fields that should not be validated as custom fields
    // These are standard Enduser model fields or special derived fields
    var BUILT_IN_FIELDS = new Set(__spreadArray(__spreadArray(__spreadArray([
        // Derived fields
        'Age',
        'BMI',
        'Journeys',
        'Programs',
        'Tags',
        'tags',
        'Healthie ID',
        'insurance.payerName',
        'insuranceSecondary.payerName',
        exports.UPCOMING_EVENT_COUNT_KEY
    ], Object.keys(constants_1.ALL_ENDUSER_FIELDS_TO_DISPLAY_NAME), true), Object.keys(constants_1.READONLY_ENDUSER_FIELDS_TO_DISPLAY_NAME), true), Object.keys(constants_1.ENDUSER_FIELDS_WITH_NESTED_PATHS_DISPLAY_NAME), true));
    var missingFields = new Set();
    var checkConditions = function (obj) {
        if (!obj || typeof obj !== 'object') {
            return;
        }
        // Handle compound conditions ($and, $or)
        if (obj.$and && Array.isArray(obj.$and)) {
            obj.$and.forEach(function (cond) { return checkConditions(cond); });
        }
        if (obj.$or && Array.isArray(obj.$or)) {
            obj.$or.forEach(function (cond) { return checkConditions(cond); });
        }
        // Check the 'condition' object which contains the actual field references
        if (obj.condition && typeof obj.condition === 'object') {
            for (var fieldName in obj.condition) {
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
    var totalMS = 0;
    var lastStart = null;
    for (var _i = 0, timestamps_1 = timestamps; _i < timestamps_1.length; _i++) {
        var event_1 = timestamps_1[_i];
        if (event_1.type === 'start' || event_1.type === 'resume') {
            lastStart = event_1.timestamp;
        }
        else if (event_1.type === 'pause' && lastStart) {
            totalMS += new Date(event_1.timestamp).getTime() - new Date(lastStart).getTime();
            lastStart = null;
        }
    }
    // If still running (not paused) and closedAt is set, add final interval
    if (lastStart && closedAt) {
        totalMS += new Date(closedAt).getTime() - new Date(lastStart).getTime();
    }
    return Math.round(totalMS);
}
exports.calculateTimeTrackDuration = calculateTimeTrackDuration;
function formatDuration(ms) {
    var totalSeconds = Math.floor(ms / 1000);
    var hours = Math.floor(totalSeconds / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    var pad = function (num) { return num.toString().padStart(2, '0'); };
    return "".concat(pad(hours), ":").concat(pad(minutes), ":").concat(pad(seconds));
}
exports.formatDuration = formatDuration;
function constructT2BaseURL(isStaging) {
    return "https://".concat(isStaging ? 'staging-' : '', "app.tellescope.com");
}
exports.constructT2BaseURL = constructT2BaseURL;
//# sourceMappingURL=utils.js.map