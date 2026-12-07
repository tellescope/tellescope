/// <reference types="node" />
/// <reference types="node" />
import { AvailabilityBlock, CalendarEvent, CalendarEventLimit, CompoundFilter, Enduser, EnduserInsurance, EnduserMedication, EnduserObservation, EnduserOrder, Form, FormField, FormFieldType, FormResponse, FormResponseValue, FormResponseValueAnswer, FormScoring, Integration, InsuranceRelationship, LabeledField, ManagedContentRecord, Organization, OutOfOfficeBlock, Purchase, RoundRobinAssignmentInfo, SMSMessage, TableInputCell, User, UserActivityInfo, UserActivityStatus, VitalComparison, VitalConfiguration } from "@tellescope/types-models";
import { DateTime } from "luxon";
import { ObjectId } from "./ObjectId/objectid";
export { ObjectId };
export * from "./ai_summary";
export * from "./translation";
export type Indexable<T = any> = {
    [index: string]: T;
};
export declare const user_is_admin: (u: {
    id: string;
    roles?: string[];
} & ({
    type: 'user';
} | {
    type: 'enduser';
})) => boolean;
export declare const user_is_locked_out: (u: {
    lockedOutUntil?: number;
    failedLoginAttempts?: number;
}, options?: {
    includeFailedLoginAttempts?: boolean;
}) => boolean;
export declare const first_letter_capitalized: (s?: string) => string;
export declare const first_letter_lowercase: (s?: string) => string;
export declare const object_is_empty: (o: object) => boolean;
export declare const is_truthy: (f?: any) => boolean;
export declare const is_defined: (f?: any) => boolean;
export declare const filter_object: (o?: Indexable<any>, validator?: (f?: any) => boolean) => Indexable<any>;
export declare const is_object: (obj: any) => obj is Indexable<any>;
export declare const matching_fields: (fields: string[], o1: Indexable, o2: Indexable) => Indexable<any>;
export declare const is_whitespace: (s?: string) => boolean;
export declare const url_safe_path: (p?: string) => string;
export declare const to_object_id: (s?: string) => ObjectId;
export declare const objects_equivalent: (o1?: any, o2?: any) => boolean;
export declare const user_display_name: (user?: {
    fname?: string | undefined;
    lname?: string | undefined;
    email?: string | undefined;
    phone?: string | undefined;
    id?: string | undefined;
    displayName?: string | undefined;
    internalDisplayName?: string | undefined;
} | null | undefined) => string;
export interface ActivityOptions {
    activeThresholdMS?: number;
    inactiveThresholdMS?: number;
}
export declare const user_is_active: (user?: UserActivityInfo, options?: ActivityOptions) => UserActivityStatus | null;
export declare const defined_fields: <T extends {}>(o: T) => Partial<T>;
export declare const truncate_string: (s?: string, options?: {
    showEllipsis?: boolean | undefined;
    length?: number | undefined;
}) => string;
export declare const format_stripe_subscription_interval: (interval?: string, intervalCount?: number) => string;
export declare const map_object: <T extends object, R>(object: T, handler: (key: keyof T, value: T[keyof T]) => R) => R[];
export declare const parse_link_template: (text: string, startFrom?: number) => {
    url: string;
    displayName: string;
} | null;
export declare const getTemplatedData: (text: string) => {
    id: string;
    displayName: string;
    page?: undefined;
} | {
    page: string;
    displayName: string;
    id?: undefined;
};
type ToTemplateString<T> = (data: T) => string;
export declare const build_link_string: ToTemplateString<{
    url: string;
    displayName: string;
}>;
export declare const build_form_link_string: ToTemplateString<{
    id: string;
    displayName: string;
}>;
export declare const build_form_group_link_string: ToTemplateString<{
    id: string;
    displayName: string;
}>;
export declare const build_file_link_string: ToTemplateString<{
    id: string;
    displayName: string;
}>;
export declare const build_shared_file_link_string: ToTemplateString<{
    id: string;
    displayName: string;
}>;
export declare const build_content_link_string: ToTemplateString<{
    id: string;
    displayName: string;
}>;
export declare const build_portal_link_string: ToTemplateString<{
    page: string;
    displayName: string;
}>;
export declare const to_absolute_url: (link: string) => string;
/**
 * An absolute `https://` URL with a non-empty host. Shared by {@link is_https_embed_url} and the
 * iframe `src` check in {@link sanitize_user_html_with_iframes}.
 */
export declare const HTTPS_EMBED_URL_PATTERN: RegExp;
/**
 * Whether `url` may be used as the address of an embedded frame or document link: an absolute
 * `https://` URL with a non-empty host. Tests the exact string — nothing is trimmed or stripped —
 * so a caller must render the same string it tested.
 */
export declare const is_https_embed_url: (url: unknown) => url is string;
export declare const ensure_https_url: (url?: string) => string | undefined;
export declare const throwFunction: (s: string) => never;
export declare const findFirstUnansweredField: (fields: any[], existingResponses: any[]) => string | undefined;
export declare const wait: (f?: Promise<void>, ms?: number) => Promise<void>;
export declare const sorted_records: <T extends {
    createdAt: string | Date;
    updatedAt: string | Date;
}>(records: T[], options?: {
    direction?: "oldFirst" | "newFirst" | undefined;
    key?: (keyof T & string) | undefined;
    reverseIfEqual?: boolean | undefined;
} | undefined) => T[];
export declare const MONTHS_FULL: string[];
export declare const MONTHS: string[];
export declare const get_time_values: (date: Date, options?: {
    fullMonth: boolean;
}) => {
    dayOfMonth: number;
    monthNumber: number;
    month: string;
    hours: number;
    hoursAmPm: number;
    amPm: string;
    minutes: string | number;
    year: number;
    seconds: string | number;
};
export declare const formatted_date: (date: Date) => string;
export declare const get_add_to_gcal_link: (event: Pick<CalendarEvent, "startTimeInMS" | 'durationInMinutes' | 'title' | 'videoURL' | 'description' | 'displayDescription' | 'displayTitle' | 'healthieZoomJoinURL' | 'externalVideoURL'>) => string;
export declare const formatted_date_hh_mm: (date: Date) => string;
/** @deprecated uses month name instead of number */
export declare const yyyy_mm_dd: (date: Date) => string;
export declare const yyyy_mm_dd_numeric: (date: Date) => string;
export declare const mm_dd_yyyy: (date: Date) => string;
/**
 * Strict FHIR / ISO-8601 `YYYY-MM-DD`, with the month and the day zero-padded to two digits.
 *
 * Use this, not `yyyy_mm_dd_numeric`, when a VALID Date is being formatted for an external system that
 * validates the format: `yyyy_mm_dd_numeric` emits `2026-11-3`, which FHIR's date regex rejects.
 * Like the other helpers here the date parts come from `get_time_values`, i.e. the caller's local day,
 * and — also like them — an invalid Date formats as `NaN-NaN-NaN` rather than being rejected, so parse
 * and check a stored date string (see `parse_date_string`) before handing it here.
 */
export declare const yyyy_mm_dd_padded: (date: Date) => string;
/**
 * Parses a date string that can be in ISO format, YYYY-MM-DD format, or MM-DD-YYYY format
 * Uses Luxon for consistent timezone handling - all dates are parsed as UTC to avoid timezone issues
 * @param dateString - Date string in various formats:
 *   - ISO with time: "2024-01-15T10:30:00Z" or "2024-01-15T10:30:00"
 *   - ISO date only: "2024-01-15"
 *   - MM-DD-YYYY: "01-15-2024"
 * @returns Luxon DateTime object or null if parsing fails
 */
export declare const parse_date_string: (dateString: string) => DateTime | null;
/**
 * Calculates the number of days between two dates using Luxon for consistent timezone handling
 * All calculations are done in UTC to avoid timezone-related inconsistencies
 * @param date1 - First date (can be Date object, ISO string like "2024-01-15T10:30:00Z" or "2024-01-15", MM-DD-YYYY string like "01-15-2024", or "$now")
 * @param date2 - Second date (can be Date object, ISO string like "2024-01-15T10:30:00Z" or "2024-01-15", MM-DD-YYYY string like "01-15-2024", or "$now")
 * @returns Number of days between the two dates (absolute value, rounded down)
 * @throws Error if either date cannot be parsed
 */
export declare const calculate_days_between_dates: (date1: Date | string, date2: Date | string) => number;
/**
 * Resolves a date value that could be a field reference, hardcoded date string, or "$now"
 * @param dateRef - Date reference which can be:
 *   - "$now" for current date
 *   - A field name to look up in enduserFields
 *   - A direct date string (ISO, YYYY-MM-DD, or MM-DD-YYYY format)
 * @param enduserFields - Object containing enduser custom fields
 * @returns Resolved date value as a string
 */
export declare const resolve_date_value: (dateRef: string, enduserFields?: Indexable<any>) => string;
/**
 * Calculates the number of days between two dates, resolving field references from enduser data
 * This is a convenience function that combines resolve_date_value and calculate_days_between_dates
 * @param date1Ref - First date reference (field name, "$now", or date string)
 * @param date2Ref - Second date reference (field name, "$now", or date string)
 * @param enduserFields - Object containing enduser custom fields for resolving field references
 * @returns Number of days between the two dates (absolute value, rounded down)
 * @throws Error if either date cannot be resolved or parsed
 */
export declare const calculate_days_between_dates_from_enduser: (date1Ref: string, date2Ref: string, enduserFields?: Indexable<any>) => number;
/**
 * Safely calculates date difference for use in Set Fields actions with validation and error handling
 * This function is designed for use in automation triggers and journey actions
 * @param dateDifferenceOptions - Configuration object with date1 and date2 references
 * @param enduserFields - Object containing enduser custom fields for resolving field references
 * @param fieldName - Name of the field being set (for error logging)
 * @param silent - If true, suppresses error console logs (useful for testing error cases)
 * @returns Number of days as a number, or empty string if calculation fails
 */
export declare const calculate_date_difference_for_set_fields: (dateDifferenceOptions: {
    date1: string;
    date2: string;
} | undefined, enduserFields: Indexable<any> | undefined, fieldName: string, silent?: boolean) => number | '';
export declare const fullMonth_day_year: (date: Date) => string;
export declare const time_for_calendar_event: (event: Pick<CalendarEvent, 'startTimeInMS' | 'durationInMinutes'>) => string;
/**
 * @deprecated Use {@link sanitize_user_html} for any HTML that will be rendered (e.g. via
 * `dangerouslySetInnerHTML`). This helper is retained for the validation/escaping path, where it
 * operates on plain field values and is intentionally minimal so it does not alter their contents.
 */
export declare const remove_script_tags: (s: string) => string;
export declare const remove_style_tags: (s: string) => string;
export declare const remove_image_tags: (s: string) => string;
export declare const sanitize_html_with_links: (html: string) => string;
export declare const sanitize_html_for_cms: (html: string) => string;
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
export declare const sanitize_user_html: (html: string) => string;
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
export declare const DEFAULT_IFRAME_SANDBOX = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation";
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
export declare const sanitize_user_html_with_iframes: (html: string) => string;
export declare const query_string_for_object: (query: Indexable) => string;
export declare const PROD_API_URL = "https://api.tellescope.com";
export declare const STAGING_API_URL = "https://staging-api.tellescope.com";
export declare const TEST_API_URL = "http://localhost:8080";
/** True for a page served from localhost or 127.0.0.1 on any port: a local dev server, or a parallel
 *  "slot" checkout on non-default ports. Safe outside a browser (React Native). */
export declare const isLocalDevOrigin: () => boolean;
export declare const setLocalApiURL: (url?: string) => void;
export declare const setLocalPortalURL: (url?: string) => void;
export declare const getEnvironment: () => "staging" | "test" | "prod";
export declare const getApiURL: () => string;
export declare const getBuiltInPublicFileName: ({ name, organizationIds }: {
    name: 'logo' | 'favicon';
    organizationIds?: string[] | undefined;
}) => string;
export declare const getOrgnizationLogoURL: ({ organizationIds, id, businessId, logoVersion, ...args }: {
    id: string;
    businessId: string;
    organizationIds?: string[] | undefined;
    logoVersion?: number | undefined;
    apiURL?: string | undefined;
}) => string;
export declare const getOrgnizationFaviconURL: ({ organizationIds, businessId, id, faviconVersion, ...args }: {
    id: string;
    businessId: string;
    organizationIds?: string[] | undefined;
    faviconVersion?: number | undefined;
    apiURL?: string | undefined;
}) => string;
export declare const getPublicFileURL: ({ businessId, name, version, apiURL }: {
    businessId: string;
    name: string;
    version?: number | undefined;
    apiURL?: string | undefined;
}) => string;
export declare const getDefaultPortalURL: ({ subdomain }: {
    subdomain: string;
}) => string;
export declare const matches_organization: (value: {
    id: string;
    businessId: string;
    organizationIds?: string[];
}, orgInfo: {
    businessId: string;
    organizationIds?: string[];
}) => boolean;
export declare const is_suborganization: ({ parent, child }: {
    parent: string[];
    child: string[];
}) => boolean;
export declare const user_has_record_access: (user: User, record: {
    businessId: string;
    organizationIds?: string[];
    sharedWithOrganizations?: string[][];
}) => boolean;
export declare const is_table_input_response: (v: any) => v is TableInputCell[][];
export declare const form_response_value_to_string: (value: FormResponseValueAnswer['value'] | string | boolean | number | null | undefined | object, options?: {
    convertISODate?: boolean;
    returnRawCheckbox?: boolean;
}) => string;
export declare const is_organization_owner: (organization: Organization, userId: string) => boolean;
export declare const update_local_storage: (key: string, value: string) => void;
export declare const read_local_storage: (key: string) => any;
export declare const payment_cost_to_string: (c: Purchase['cost']) => string;
export declare const safeJSONParse: (s?: string) => any;
export declare const safeJSONParseTemplate: (s?: string) => any;
export declare const timezone_for_enduser: (e: Pick<Enduser, 'state' | 'timezone'>) => "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port_of_Spain" | "America/Port-au-Prince" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/North" | "Australia/NSW" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/East-Saskatchewan" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/Universal" | "Etc/UTC" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT0" | "GMT-0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "Navajo" | "NZ" | "NZ-CHAT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "PRC" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "Universal" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/Eastern" | "US/East-Indiana" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "W-SU" | "Zulu" | undefined;
export declare const sanitize_html: (t: string) => string;
export declare const plaintext_for_managed_content_record: (record: Pick<ManagedContentRecord, 'type' | 'blocks' | 'htmlContent' | 'textContent'>) => string | null;
export declare const shuffle_array_in_place: <T>(array: T[]) => void;
export declare const evaluate_conditional_logic: <T extends string>(conditions: CompoundFilter<T>, evaluate: (key: string, value: T) => boolean) => boolean;
export declare const evaluate_string_field_comparison: (fieldValue: string | undefined | null, operator: string | Record<string, any> | null) => boolean;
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
export declare const title_matches_partials: (value: string | undefined | null, partials?: string[], partialsIgnoreCase?: string[]) => boolean;
export declare const evaluate_conditional_logic_for_medication_title: (title: string, conditions: CompoundFilter<'title'>) => boolean;
export declare const get_conditional_logic_values: <T extends string>(conditions: CompoundFilter<T>) => any[];
export declare const replace_keys_and_values_in_object: <T>(value: T, replacer: (v: any) => any) => T;
export declare const age_for_dob_mmddyyyy: (mmddyyyy: string) => number | "";
export declare const get_enduser_field_value_for_key: (enduser: Omit<Enduser, 'id'>, key: string) => any;
type EnduserAugmentations = {
    _upcomingEvents?: Pick<CalendarEvent, 'startTimeInMS' | "templateId">[];
};
export declare const UPCOMING_EVENT_COUNT_KEY = "__upcomingEvents__";
export declare const evaluate_conditional_logic_for_enduser_fields: (enduser: Omit<Enduser, 'id'> & EnduserAugmentations, conditions: Record<string, any>, o?: {
    ignoreUpcomingEvents?: boolean;
}) => boolean;
export declare const string_matches_key_or_value: <T>(value: T, match: string) => boolean;
export declare const getLocalTimezone: () => "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port_of_Spain" | "America/Port-au-Prince" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/North" | "Australia/NSW" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/East-Saskatchewan" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/Universal" | "Etc/UTC" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT0" | "GMT-0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "Navajo" | "NZ" | "NZ-CHAT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "PRC" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "Universal" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/Eastern" | "US/East-Indiana" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "W-SU" | "Zulu";
export declare const YYYY_MM_DD_to_MM_DD_YYYY: (yyyyMmDd: string, delimiter?: string) => string;
export declare const MM_DD_YYYY_to_YYYY_MM_DD: (MMDDYYYY: string, delimiter?: string) => string;
export declare const get_recent_engagement_date: (e: Enduser) => Date | undefined;
export declare const get_recent_outbound_communication_date: (e: Enduser) => Date | undefined;
export declare const URIDecodeEmail: (content: string, verbose?: boolean) => string;
export declare const decode_email_for_display: (content: string, { inbound }: {
    inbound?: boolean | undefined;
}) => string;
export declare const mfa_is_enabled: (u: {
    mfa?: User['mfa'];
}) => boolean;
export declare const get_next_reminder_timestamp: ({ startTimeInMS, reminders: _reminders, attendees }: Pick<CalendarEvent, 'attendees' | 'startTimeInMS' | 'reminders'>) => number;
export declare const capture_is_supported: () => boolean;
export declare const batch_array: <T>(array: T[], size: number) => T[][];
export declare const calculate_form_scoring: ({ response, form, }: {
    response: Pick<FormResponse, 'responses'>;
    form: Pick<Form, 'scoring'>;
}) => {
    title: string;
    value: number;
}[] | undefined;
export declare const FORM_LOGIC_CALCULATED_FIELDS: string[];
export declare const FORM_LOGIC_URL_PARAMETER = "URL Logic Parameter";
export declare const calculate_bmi: (e: Pick<Enduser, 'height' | 'weight'>) => number;
export declare const calculate_bmi_from_responses: (responses: FormResponseValue[]) => number | undefined;
export declare const responses_satisfy_conditions: (responses: FormResponseValue[], conditions: CompoundFilter<string>, options?: {
    dateOfBirth?: string;
    gender?: string;
    state?: string;
    urlLogicValue?: string;
    form?: Form;
    activeResponses?: FormResponseValue[];
}) => boolean;
export declare const weighted_round_robin: ({ assignments: _assignments, users: _users }: {
    assignments: RoundRobinAssignmentInfo[];
    users: Pick<User, 'id' | 'ticketAssignmentPriority'>[];
}) => ({
    selected?: string;
});
export declare const insurance_relationships_for_field: (field: Pick<FormField, 'options' | 'settings'>) => {
    options: InsuranceRelationship[];
    defaultRelationship: InsuranceRelationship;
};
export declare const validate_insurance_for_eligibility: (enduser: Pick<Enduser, 'insurance'>) => "Insurance not set" | "Payer name not set" | "Payer id not set" | "Member id not set" | "Subscriber relationship not set" | "Subscriber first name not set" | "Subscriber last name not set" | "Subscriber gender not set" | undefined;
export declare const validate_organization_for_candid: (organization?: Omit<Organization, 'id'> | null) => "Organization is required" | "Billing organization name is required" | "Billing organization NPI is required" | "Billing organization Tax ID is required" | "Billing organization address is required (Line One)" | "Billing organization address is required (City)" | "Billing organization address is required (State)" | "Billing organization address is required (ZIP)" | "Billing organization address is required (ZIP+4)" | undefined;
export declare const validate_provider_for_candid: (user?: Omit<User, 'id'> | null) => "User is required" | "User first name is required" | "User last name is required" | "User NPI is required" | undefined;
export declare const validate_enduser_for_candid: (enduser?: Omit<Enduser, 'id'> | null) => "Enduser is required" | "First name is required" | "Last name is required" | "Date of birth is required in MM-DD-YYYY format" | "Gender is required" | "Address is required (Line One)" | "Address is required (City)" | "Address is required (State)" | "Address is required (ZIP)" | undefined;
export declare const json_error_string: (s: string) => string;
export declare const validate_enduser_for_gogo: (enduser?: Omit<Enduser, 'id'> | null) => "Enduser is required" | "First name is required" | "Last name is required" | "Address is required (Line One)" | "Address is required (City)" | "Address is required (State)" | "Address is required (ZIP)" | "Phone is required" | undefined;
export declare const validate_enduser_for_smart_meter: (enduser?: Omit<Enduser, 'id'> | null) => "Enduser is required" | "First name is required" | "Last name is required" | "Address is required (Line One)" | "Address is required (City)" | "Address is required (State)" | "Address is required (ZIP)" | undefined;
export declare const validate_enduser_for_dose_spot: (enduser?: Omit<Enduser, 'id'> | null) => "Enduser is required" | "First name is required" | "Last name is required" | "Gender is required" | "Address is required (Line One)" | "Address is required (City)" | "Address is required (State)" | "Address is required (ZIP)" | "Phone is required" | "Date of Birth is required" | "Height is required for patients under 19" | "Weight is required for patients under 19" | undefined;
export declare const validate_enduser_for_script_sure: (enduser?: Omit<Enduser, 'id'> | null) => "Enduser is required" | "First name is required" | "Last name is required" | "Gender is required" | "Address is required (Line One)" | "Address is required (City)" | "Address is required (State)" | "Address is required (ZIP)" | "Phone is required" | "Date of Birth is required" | undefined;
export declare const validate_enduser_for_vitl: (enduser?: Omit<Enduser, 'id'> | null) => string | undefined;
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
export declare const five_digit_zipcode: (zipCode?: string) => string | undefined;
/**
 * The 5-digit zip VITL expects. Kept as a named re-export of five_digit_zipcode: the helper is no
 * longer VITL-specific, and @tellescope/utilities is published, so the original name stays valid.
 */
export declare const vitl_zipcode: (zipCode?: string) => string | undefined;
/**
 * MM-DD-YYYY (our stored format) -> YYYY-MM-DD (a format VITL accepts).
 * Returns undefined — never a partially-converted string — when the input is not a real calendar date,
 * so callers cannot accidentally forward "undefined-undefined-garbage" to the vendor.
 */
export declare const vitl_date_of_birth: (dateOfBirth?: string) => string | undefined;
/**
 * VITL accepts only Male/Female and rejects the whole request on anything else. TellescopeGender also
 * has Other/Unknown, so map only what maps cleanly and return undefined otherwise — the caller omits
 * the field, which VITL stores as Unknown.
 */
export declare const vitl_gender: (gender?: string) => "Male" | "Female" | undefined;
export declare const validate_enduser_for_develop_health: (enduser?: Omit<Enduser, 'id'> | null, insuranceType?: string) => "Enduser is required" | "First name is required" | "Last name is required" | "Gender is required" | "Date of Birth is required in MM-DD-YYYY format" | "Patient address is required (Line One)" | "Patient address is required (City)" | "Patient address is required (State)" | "Patient address is required (ZIP)" | "Patient insurance is not set" | "Payer name and member ID or front and back insurance images are required" | undefined;
export declare const validate_user_for_develop_health: (user?: Omit<User, 'id'> | null) => "First name is required" | "Last name is required" | "Provider is required" | "NPI is required" | undefined;
export declare const validate_organization_for_develop_health: (organization?: Omit<Organization, 'id'> | null) => "Organization is required" | "Billing organization name is required" | "Billing organization address is required (Line One)" | "Billing organization address is required (City)" | "Billing organization address is required (State)" | "Billing organization address is required (ZIP)" | "Billing organization Tax ID" | undefined;
export declare const decodeJWT: <T extends {
    exp: number;
}>(jwt: string) => T | null;
export declare const field_can_autoadvance: ({ type, options }: Pick<FormField, 'type' | 'options'>) => boolean;
export declare const field_can_autosubmit: ({ type, options }: Pick<FormField, 'type' | 'options'>) => boolean;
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
export declare const chargebee_answer_is_confirmed: ({ type, options }: Pick<FormField, 'type' | 'options'>, value: unknown) => boolean;
export declare const satisfies_vital_comparison: (comparison: VitalComparison, value: number) => boolean;
export declare const SMS_UNSUBSCRIBE_KEYWORDS: string[];
export declare const classification_for_vital: (v: Pick<EnduserObservation, 'measurement' | 'classifications'>, configurations: VitalConfiguration[]) => string;
export declare const color_for_classification: (c: string, ifNoMatch?: string) => string | undefined;
export declare const is_out_of_office: (blocks: Pick<AvailabilityBlock, 'dayOfWeekStartingSundayIndexedByZero' | 'startTimeInMinutes' | 'endTimeInMinutes' | 'active'>[], date?: Date, zone?: "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port_of_Spain" | "America/Port-au-Prince" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/North" | "Australia/NSW" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/East-Saskatchewan" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/Universal" | "Etc/UTC" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT0" | "GMT-0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "Navajo" | "NZ" | "NZ-CHAT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "PRC" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "Universal" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/Eastern" | "US/East-Indiana" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "W-SU" | "Zulu", outOfOfficeBlocks?: OutOfOfficeBlock[]) => boolean | OutOfOfficeBlock;
export declare const TRACKED_URL_PARAMS: readonly string[];
export declare const get_utm_params: () => LabeledField[];
export declare const append_current_utm_params: (targetURL: string) => string;
/**
 * Removes sign-in credentials (magic-link, invite, reset and SSO codes) from the address bar at startup, so
 * they are not left in browser history or read off the page URL by analytics and tag-manager scripts. Each
 * app's main.tsx calls scrub_url_credentials before the first render; components then read a removed value
 * with get_captured_url_param instead of the live URL.
 */
export type URLCredentialRule = {
    params: readonly string[];
    paths?: readonly string[];
    unlessHrefIncludes?: readonly string[];
};
export declare const PORTAL_URL_CREDENTIAL_RULES: readonly URLCredentialRule[];
export declare const WEBAPP_URL_CREDENTIAL_RULES: readonly URLCredentialRule[];
type URLCredentialConfig = {
    rules: readonly URLCredentialRule[];
    basePath?: string;
};
/**
 * Removes the given parameters from a query string ('?a=1&b=2'), leaving every other parameter byte-for-byte as
 * it was (URLSearchParams would re-encode them). Keys are compared decoded, as URLSearchParams compares them.
 */
export declare const remove_query_params: (search: string, keys: ReadonlySet<string>) => string;
/**
 * Removes the credential parameters the rules name for the current address with history.replaceState (the
 * path and hash are untouched) and keeps their values for get_captured_url_param. The first call registers the
 * rules; later calls without arguments re-apply them, and are a no-op when nothing is left to remove.
 */
export declare const scrub_url_credentials: (config?: URLCredentialConfig) => void;
/**
 * The value a query parameter had when the page loaded, as if it had never been removed from the address bar.
 * A removed value is returned only while the page is on the history entry it landed on (including after Back);
 * after any in-app navigation, even to the same address, this reads the live address, as a URL that still
 * carried the parameter would have behaved.
 */
export declare const get_captured_url_param: (key: string) => string | null;
/** Test support: forgets the registered rules and the captured values. */
export declare const reset_captured_url_credentials: () => void;
/**
 * The page address reported to analytics: origin and path, plus the utm_* parameters (prefix matched
 * case-insensitively, as get_utm_params matches it). Every other parameter and the hash are left out.
 */
export declare const sanitized_page_location: (href?: string) => string;
export declare const PUBLIC_FORM_RESTART_URL_KEY = "ts_form_restart_url";
export declare const LEGACY_PUBLIC_FORM_RESTART_URL_KEY = "ts_form_url";
export declare const PUBLIC_FORM_INTAKE_URL_PARAMS: readonly string[];
/** The given address minus every intake parameter; other parameters are kept as they are. */
export declare const public_form_restart_url: (href: string) => string | undefined;
export declare const remove_legacy_public_form_restart_url: () => void;
export declare const save_public_form_restart_url: (href: string) => void;
/** The saved restart link, if any. Also deletes the legacy key, which is never read. */
export declare const read_public_form_restart_url: () => string | undefined;
export type ReplacementOptions = {
    objectToString?: 'json' | 'jsonEscaped';
};
export declare const replace_tag_template_values_for_enduser: (tags: string[], enduser: Omit<Enduser, 'id'>, options?: ReplacementOptions) => any[];
export declare const replace_purchase_template_values: (s: string, purchase?: Omit<Purchase, 'id'> | null) => string;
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
export declare const field_value_sentinels: () => {
    /** Records `value` and returns the sentinel that stands in for it until expand() runs. */
    hold: (value: string) => string;
    /**
     * Splices every held value back in. Call it once, after the LAST pass over the string and before
     * anything parses or validates it: a literal NUL is invalid inside a JSON string (so a body
     * expanded after JSON.parse would never parse at all), and an unexpanded url would be validated
     * as a host nobody is ever going to be sent to.
     */
    expand: (s: string) => string;
};
export declare const replace_calendar_event_template_values: (s: string, event?: (Pick<CalendarEvent, 'title' | 'startTimeInMS' | 'durationInMinutes' | 'type' | 'source' | 'externalId' | 'references' | 'videoURL' | 'externalVideoURL' | 'instructions' | 'timezone' | 'fields'> & {
    _id?: any;
}) | null, options?: ReplacementOptions & {
    /**
     * Holds every {{calendar_event.fields.*}} value out of the returned string, leaving a sentinel in
     * its place — see field_value_sentinels, and the sendWebhook action for the chain that needs it.
     * The caller expands after its LAST pass. Without it a value is spliced in neutralised, which is
     * safe on its own but not against a later pass that deletes a token in front of it.
     *
     * Deliberately on this signature rather than on ReplacementOptions, which is shared with
     * replacers that would silently ignore it.
     */
    hold?: ((value: string) => string) | undefined;
}) => string;
export declare const replace_medication_template_values: (s: string, medication?: Omit<EnduserMedication, 'id'> | null) => string;
export declare const replace_order_template_values: (s: string, order?: Omit<EnduserOrder, 'id'> | null) => string;
/**
 * The prefix of a form-score token, e.g. `{{form_response.score.PHQ-9 Total}}`. Exported so the form
 * editor offers exactly the string {@link replace_form_field_template_values} looks for.
 */
export declare const FORM_RESPONSE_SCORE_TEMPLATE_PREFIX = "{{form_response.score.";
export declare const form_response_score_template: (title: string) => string;
export declare const replace_form_field_template_values: (s: string, options: {
    enduser?: Partial<Enduser> | undefined;
    responses?: FormResponseValue[] | undefined;
    escapeNewlinesAsHTMLBreaks?: boolean | undefined;
    /**
     * Entity-escape the substituted `{{enduser.*}}` values. Set this whenever the result is
     * rendered through a sanitizer that permits iframes ({@link sanitize_user_html_with_iframes}):
     * these values come from the patient's own intake answers / enduser record, so without escaping
     * a patient could inject a frame into an otherwise admin-authored description.
     *
     * Off by default because most callers substitute into plain text rendered by React (which
     * escapes already), where escaping here would corrupt the output — e.g. a name containing `&`.
     */
    escapeHTMLValues?: boolean | undefined;
    /**
     * The form's configured scoring rules, which enable `{{form_response.score.<title>}}` in field
     * text. Resolved against `responses`, so the token shows the running value of the response being
     * filled — there is no cross-response lookup, and `form.realTimeScoring` is irrelevant here (it
     * governs only the running-score banner).
     */
    scoring?: FormScoring[] | undefined;
}) => string;
export declare const replace_sms_template_values: (s: string, sms?: Omit<SMSMessage, 'id'> | null) => string;
export declare const get_secret_names: (s: string) => string[];
export declare const replace_secret_values: (s: string, integrations?: Pick<Integration, 'authentication' | 'title'>[]) => string;
export declare const replace_enduser_template_values: (s: string, enduser?: Omit<Enduser, 'id'> | null, options?: ReplacementOptions) => string;
export declare const display_time_for_seconds: (seconds?: number) => string;
export declare const is_full_iso_string_heuristic: (d: string) => Date | undefined;
export declare const skip_due_date_as_needed: (toSkip?: number[]) => (dueDateInMS?: number) => number | undefined;
export declare const get_flattened_fields: <T extends object>(objects: T[], options?: {
    includeObjectRoot?: boolean | undefined;
    ignore?: (keyof T & string)[] | undefined;
    maxDepth?: number | undefined;
    depth?: number | undefined;
} | undefined) => string[];
export declare const value_for_dotted_key: (v: any, key: string, o?: {
    handleArray?: boolean;
}) => any;
export declare const add_value_for_dotted_key: (_object: Record<any, any>, field: string, value: any) => void;
export declare const INVALID_PREPOPULATION_TYPES: FormFieldType[];
export declare const get_prepopulated_responses: (fields: FormField[], enduser: Enduser, existingResponses?: FormResponseValue[], options?: {
    alwaysPrepopulateIntakeFields?: string[];
}) => {
    fieldId: string;
    fieldTitle: string;
    externalId: string | undefined;
    fieldDescription: string | undefined;
    fieldHtmlDescription: string | undefined;
    sharedWithEnduser: boolean | undefined;
    isPrepopulatedFromEnduserField: boolean;
    answer: any;
}[];
export declare const downloadFile: (data: Uint8Array | Blob | Buffer | string, options: {
    name?: string | undefined;
    dataIsURL?: boolean | undefined;
    type?: string | undefined;
}) => void;
export declare const is_timezone: (value: any) => value is "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Valparaiso" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port_of_Spain" | "America/Port-au-Prince" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/North" | "Australia/NSW" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/East-Saskatchewan" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/UCT" | "Etc/Universal" | "Etc/UTC" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT0" | "GMT-0" | "Greenwich" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "Navajo" | "NZ" | "NZ-CHAT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "PRC" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "Universal" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/Eastern" | "US/East-Indiana" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "W-SU" | "Zulu";
export declare const enduser_address_string: (e: Pick<Enduser, 'addressLineOne' | 'addressLineTwo' | 'city' | 'state' | 'zipCode' | 'zipPlusFour'>) => string;
export declare const enduser_insurance_string: (i?: EnduserInsurance) => string;
export declare const should_show_unsubmitted_form_response_for_interval: (fr: FormResponse & {
    createdAt: any;
}) => boolean;
export declare const get_canvas_id: (v: Pick<Enduser, 'source' | 'externalId' | 'references'>) => string | undefined;
export declare const to_human_readable_phone_number: (phone?: string) => string;
export declare const enrich_doxy_url: (url: string, e?: Enduser) => string;
export declare const is_checkbox_custom_field_value: (value?: any) => value is string;
export declare const get_care_team_primary: (e: Pick<Enduser, 'assignedTo' | 'primaryAssignee'>) => string | undefined;
export declare const emit_gtm_event: (event: Record<string, any> & {
    event: string;
}) => void;
export declare const get_snippet_keys: (s: string) => string[];
export declare const replace_snippet_template_values: (s: string, snippets?: {
    key: string;
    value: string;
}[]) => string;
export declare const resolve_integration_id: (e: Pick<Enduser, 'references' | 'source' | 'externalId'>, integrationTitle: string) => string | undefined;
export declare const replace_form_response_template_values: (s: string, formResponse?: Pick<FormResponse, 'responses'> | null) => string;
/**
 * The attendeeStatuses values that RESOLVE an appointment for the purposes of
 * preventBookingWhenUpcomingExists: a patient marked with any of these is free to rebook.
 * Note the exact spelling of 'No-showed' — it is not 'NoShow'.
 */
export declare const BOOKING_RESOLVED_ATTENDEE_STATUSES: readonly ["Cancelled", "No-showed", "Rescheduled"];
/** Minimum shape of a calendar event needed to evaluate an upcoming-duplicate conflict. */
export type UpcomingDuplicateCandidateEvent = {
    id?: string;
    startTimeInMS: number;
    templateId?: string;
    attendees: {
        id: string;
    }[];
    cancelledAt?: Date | '' | null;
    noShowedAt?: Date | '' | null;
    rescheduledAt?: Date | '' | null;
    attendeeStatuses?: {
        id: string;
        status: string;
    }[];
    cancelledGroupAttendees?: {
        id: string;
    }[];
    wasSelfScheduled?: boolean;
};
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
export declare const find_conflicting_upcoming_event: <T extends UpcomingDuplicateCandidateEvent>({ events, enduserId, templateId, nowInMS, excludeEventId, excludeSlot, }: {
    events: T[];
    enduserId: string;
    templateId: string;
    nowInMS: number;
    excludeEventId?: string | undefined;
    excludeSlot?: {
        startTimeInMS: number;
        hostUserId: string;
    } | undefined;
}) => T | undefined;
/**
 * Checks if a potential availability slot violates any calendar event limits.
 *
 * @returns true if the slot should be EXCLUDED (violates a limit), false if allowed
 *
 * A slot is excluded if booking it would exceed the limit for any configured restriction.
 * For example, with a limit of "2 per 7 days", if there are already 2 events in the 7 days
 * BEFORE this slot, the slot is excluded.
 */
export declare const slot_violates_calendar_event_limits: ({ slotStartTimeInMS, templateId, userId, calendarEventLimits, existingEvents, timezone, }: {
    slotStartTimeInMS: number;
    templateId: string;
    userId: string;
    calendarEventLimits?: CalendarEventLimit[] | undefined;
    existingEvents: {
        startTimeInMS: number;
        templateId?: string | undefined;
        attendees: Array<{
            id: string;
        }>;
    }[];
    timezone: string;
}) => boolean;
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
export declare const validate_custom_field_references: (conditions: Record<string, any> | null | undefined, validFields: Set<string>) => string[];
export declare function calculateTimeTrackDuration(timestamps: {
    type: 'start' | 'pause' | 'resume';
    timestamp: Date;
}[], closedAt?: Date): number;
export declare function formatDuration(ms: number): string;
export declare function constructT2BaseURL(isStaging: boolean): string;
//# sourceMappingURL=utils.d.ts.map