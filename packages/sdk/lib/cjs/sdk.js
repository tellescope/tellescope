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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Session = exports.defaultQueries = exports.reload_record = exports.load_all_pages = void 0;
const schema_1 = require("@tellescope/schema");
const utilities_1 = require("@tellescope/utilities");
const session_1 = require("./session");
__exportStar(require("./public"), exports);
__exportStar(require("./enduser"), exports);
const load_all_pages = async (load, o) => {
    var _a;
    var _b;
    const toReturn = [];
    const maxPages = (_b = o === null || o === void 0 ? void 0 : o.maxPages) !== null && _b !== void 0 ? _b : 100000;
    let i = 0;
    while (true) {
        if (i++ > maxPages)
            break;
        const loaded = await load({
            ...o,
            limit: 1000,
            lastId: (_a = toReturn[toReturn.length - 1]) === null || _a === void 0 ? void 0 : _a.id,
        });
        toReturn.push(...loaded);
        if (loaded.length < 1000)
            break;
    }
    return toReturn;
};
exports.load_all_pages = load_all_pages;
const reload_record = async (r, reload, onLoad) => {
    try {
        const loaded = await reload(r.id);
        onLoad(loaded);
        return loaded;
    }
    catch (err) {
        return r; // just return the existing record and fail gracefully
    }
};
exports.reload_record = reload_record;
const defaultQueries = (s, n) => {
    const safeName = (0, utilities_1.url_safe_path)(n);
    const singularName = (safeName).substring(0, safeName.length - 1);
    return {
        createOne: o => s._POST(`/v1/${singularName}`, o),
        createSome: (os, o) => s._POST(`/v1/${safeName}`, { create: os, ...o }),
        getOne: async (argument, mdbFilter) => ((typeof argument === 'string' && argument !== '')
            ? s._GET(`/v1/${singularName}/${(0, session_1.id_path_segment)(argument)}`)
            : s._GET(`/v1/${singularName}`, { filter: argument, mdbFilter })),
        getSome: (o) => s._GET(`/v1/${safeName}`, o),
        getByIds: (o) => s._POST(`/v1/${safeName}/bulk-read`, o),
        updateOne: async (id, updates, options, _overrideUnique) => s._PATCH(`/v1/${singularName}/${(0, session_1.id_path_segment)(id)}`, { updates, options, _overrideUnique }),
        deleteOne: async (id) => s._DELETE(`/v1/${singularName}/${(0, session_1.id_path_segment)(id)}`),
    };
};
exports.defaultQueries = defaultQueries;
const loadDefaultQueries = (s) => ({
    form_groups: (0, exports.defaultQueries)(s, 'form_groups'),
    automation_triggers: (0, exports.defaultQueries)(s, 'automation_triggers'),
    availability_blocks: (0, exports.defaultQueries)(s, 'availability_blocks'),
    analytics_frames: (0, exports.defaultQueries)(s, 'analytics_frames'),
    appointment_booking_pages: (0, exports.defaultQueries)(s, 'appointment_booking_pages'),
    appointment_locations: (0, exports.defaultQueries)(s, 'appointment_locations'),
    portal_customizations: (0, exports.defaultQueries)(s, 'portal_customizations'),
    endusers: (0, exports.defaultQueries)(s, 'endusers'),
    enduser_status_updates: (0, exports.defaultQueries)(s, 'enduser_status_updates'),
    engagement_events: (0, exports.defaultQueries)(s, 'engagement_events'),
    journeys: (0, exports.defaultQueries)(s, 'journeys'),
    api_keys: (0, exports.defaultQueries)(s, 'api_keys'),
    emails: (0, exports.defaultQueries)(s, 'emails'),
    sms_messages: (0, exports.defaultQueries)(s, 'sms_messages'),
    chat_rooms: (0, exports.defaultQueries)(s, 'chat_rooms'),
    chats: (0, exports.defaultQueries)(s, 'chats'),
    users: (0, exports.defaultQueries)(s, 'users'),
    templates: (0, exports.defaultQueries)(s, 'templates'),
    files: (0, exports.defaultQueries)(s, 'files'),
    tickets: (0, exports.defaultQueries)(s, 'tickets'),
    meetings: (0, exports.defaultQueries)(s, 'meetings'),
    notes: (0, exports.defaultQueries)(s, 'notes'),
    forms: (0, exports.defaultQueries)(s, 'forms'),
    form_fields: (0, exports.defaultQueries)(s, 'form_fields'),
    form_responses: (0, exports.defaultQueries)(s, 'form_responses'),
    calendar_events: (0, exports.defaultQueries)(s, 'calendar_events'),
    calendar_event_templates: (0, exports.defaultQueries)(s, 'calendar_event_templates'),
    calendar_event_RSVPs: (0, exports.defaultQueries)(s, 'calendar_event_RSVPs'),
    automation_steps: (0, exports.defaultQueries)(s, 'automation_steps'),
    automated_actions: (0, exports.defaultQueries)(s, 'automated_actions'),
    webhooks: (0, exports.defaultQueries)(s, 'webhooks'),
    user_logs: (0, exports.defaultQueries)(s, 'user_logs'),
    user_notifications: (0, exports.defaultQueries)(s, 'user_notifications'),
    enduser_observations: (0, exports.defaultQueries)(s, 'enduser_observations'),
    forum_posts: (0, exports.defaultQueries)(s, 'forum_posts'),
    forums: (0, exports.defaultQueries)(s, 'forums'),
    managed_content_records: (0, exports.defaultQueries)(s, 'managed_content_records'),
    managed_content_record_assignments: (0, exports.defaultQueries)(s, 'managed_content_record_assignments'),
    post_comments: (0, exports.defaultQueries)(s, 'post_comments'),
    post_likes: (0, exports.defaultQueries)(s, 'post_likes'),
    comment_likes: (0, exports.defaultQueries)(s, 'comment_likes'),
    organizations: (0, exports.defaultQueries)(s, 'organizations'),
    integrations: (0, exports.defaultQueries)(s, 'integrations'),
    databases: (0, exports.defaultQueries)(s, 'databases'),
    database_records: (0, exports.defaultQueries)(s, 'database_records'),
    care_plans: (0, exports.defaultQueries)(s, 'care_plans'),
    enduser_tasks: (0, exports.defaultQueries)(s, 'enduser_tasks'),
    role_based_access_permissions: (0, exports.defaultQueries)(s, 'role_based_access_permissions'),
    products: (0, exports.defaultQueries)(s, 'products'),
    purchase_credits: (0, exports.defaultQueries)(s, 'purchase_credits'),
    purchases: (0, exports.defaultQueries)(s, 'purchases'),
    phone_calls: (0, exports.defaultQueries)(s, 'phone_calls'),
    background_errors: (0, exports.defaultQueries)(s, 'background_errors'),
    enduser_views: (0, exports.defaultQueries)(s, 'enduser_views'),
    superbill_providers: (0, exports.defaultQueries)(s, 'superbill_providers'),
    superbills: (0, exports.defaultQueries)(s, 'superbills'),
    enduser_profile_views: (0, exports.defaultQueries)(s, 'enduser_profile_views'),
    custom_dashboards: (0, exports.defaultQueries)(s, 'custom_dashboards'),
    enduser_medications: (0, exports.defaultQueries)(s, 'enduser_medications'),
    phone_trees: (0, exports.defaultQueries)(s, 'phone_trees'),
    enduser_custom_types: (0, exports.defaultQueries)(s, 'enduser_custom_types'),
    table_views: (0, exports.defaultQueries)(s, 'table_views'),
    email_sync_denials: (0, exports.defaultQueries)(s, 'email_sync_denials'),
    ticket_threads: (0, exports.defaultQueries)(s, 'ticket_threads'),
    ticket_thread_comments: (0, exports.defaultQueries)(s, 'ticket_thread_comments'),
    configurations: (0, exports.defaultQueries)(s, 'configurations'),
    time_tracks: (0, exports.defaultQueries)(s, 'time_tracks'),
    ticket_queues: (0, exports.defaultQueries)(s, 'ticket_queues'),
    ticket_templates: (0, exports.defaultQueries)(s, 'ticket_templates'),
    group_mms_conversations: (0, exports.defaultQueries)(s, 'group_mms_conversations'),
    enduser_orders: (0, exports.defaultQueries)(s, 'enduser_orders'),
    enduser_encounters: (0, exports.defaultQueries)(s, 'enduser_encounters'),
    vital_configurations: (0, exports.defaultQueries)(s, 'vital_configurations'),
    blocked_phones: (0, exports.defaultQueries)(s, 'blocked_phones'),
    prescription_routes: (0, exports.defaultQueries)(s, 'prescription_routes'),
    enduser_problems: (0, exports.defaultQueries)(s, 'enduser_problems'),
    flowchart_notes: (0, exports.defaultQueries)(s, 'flowchart_notes'),
    webhook_logs: (0, exports.defaultQueries)(s, 'webhook_logs'),
    portal_brandings: (0, exports.defaultQueries)(s, 'portal_brandings'),
    message_template_snippets: (0, exports.defaultQueries)(s, 'message_template_snippets'),
    fax_logs: (0, exports.defaultQueries)(s, 'fax_logs'),
    call_hold_queues: (0, exports.defaultQueries)(s, 'call_hold_queues'),
    suggested_contacts: (0, exports.defaultQueries)(s, 'suggested_contacts'),
    diagnosis_codes: (0, exports.defaultQueries)(s, 'diagnosis_codes'),
    allergy_codes: (0, exports.defaultQueries)(s, 'allergy_codes'),
    integration_logs: (0, exports.defaultQueries)(s, 'integration_logs'),
    organization_payments: (0, exports.defaultQueries)(s, 'organization_payments'),
    enduser_eligibility_results: (0, exports.defaultQueries)(s, 'enduser_eligibility_results'),
    waitlists: (0, exports.defaultQueries)(s, 'waitlists'),
    ai_conversations: (0, exports.defaultQueries)(s, 'ai_conversations'),
    ai_documents: (0, exports.defaultQueries)(s, 'ai_documents'),
    ai_document_versions: (0, exports.defaultQueries)(s, 'ai_document_versions'),
    inbox_threads: (0, exports.defaultQueries)(s, 'inbox_threads'),
});
class Session extends session_1.Session {
    constructor(o) {
        super({ ...o, cacheKey: (o === null || o === void 0 ? void 0 : o.cacheKey) || "tellescope_user", type: 'user' });
        this.type = 'user';
        this.bulk_load = async (args) => {
            await this.refresh_session_if_expiring_soon();
            return await this.POST(`/v1/bulk-actions/read`, args, true);
        };
        this._POST = async (endpoint, args, authenticated = true, o) => {
            await this.refresh_session_if_expiring_soon();
            return await this.POST(endpoint, args, authenticated, o);
        };
        this._GET = async (endpoint, params, authenticated = true, options) => {
            await this.refresh_session_if_expiring_soon();
            return await this.GET(endpoint, params, authenticated, options);
        };
        this._PATCH = async (endpoint, params, authenticated = true) => {
            await this.refresh_session_if_expiring_soon();
            return await this.PATCH(endpoint, params, authenticated);
        };
        this._DELETE = async (endpoint, args, authenticated = true) => {
            await this.refresh_session_if_expiring_soon();
            return await this.DELETE(endpoint, args, authenticated);
        };
        this.handle_new_session = async ({ authToken, ...userInfo }) => {
            this.clearState(userInfo.id === this.userInfo.id); // true to keep existing socket for same user
            this.sessionStart = Date.now();
            this.setAuthToken(authToken);
            this.setUserInfo(userInfo);
            return { authToken, ...userInfo };
        };
        this.change_tenant = async (args) => {
            const { user, authToken } = await this.GET('/v1/switch-tenant', args);
            this.handle_new_session({ ...user, authToken });
            return { user, authToken };
        };
        // expirationInSeconds sets the new session's duration (server caps it at 72h); omit it to keep the current duration
        this.refresh_session = async (args) => {
            const { user, authToken } = await this.POST('/v1/refresh-session', args);
            this.handle_new_session({ ...user, authToken });
            return { user, authToken };
        };
        this.refresh_session_if_expiring_soon = async () => {
            if (!this.authToken)
                return;
            const elapsedSessionMS = Date.now() - (this.sessionStart || Date.now());
            if (this.AUTO_REFRESH_MS < elapsedSessionMS) {
                return await this.refresh_session();
            }
        };
        /* using new api */
        this.authenticate = async (email, password, o) => {
            const { authToken, user } = await this.api.users.login({ email, password, ...o });
            return this.handle_new_session({ authToken, ...user });
        };
        /* using old api */
        // authenticate = async (email: string, password: string, o?: { expirationInSeconds?: number }) => (
        //   this.handle_new_session(
        //     await this.POST<
        //       {email: string, password: string, expirationInSeconds?: number }, 
        //       UserSession & { authToken: string }
        //     >('/submit-login', { email, password, ...o })
        //   )
        // ) 
        this.logout = async () => {
            this.clearState();
            await this.POST('/logout-api').catch(console.error);
        };
        this.prepare_and_upload_file = async (details, file) => {
            const { name, size, type, enduserId, publicRead, publicName, source, isCalledOut, externalId, hiddenFromEnduser, tags } = details;
            const { presignedUpload, file: createdFile } = await this.api.files.prepare_file_upload({ name, size, type, enduserId, publicRead, publicName, source, isCalledOut, externalId, hiddenFromEnduser, tags });
            await this.UPLOAD(presignedUpload, file);
            this.api.files.confirm_file_upload({ id: createdFile.id }).catch(console.error);
            return createdFile;
        };
        this.reset_db = () => this.POST('/reset-demo');
        this.test_online = () => this.GET('/v1');
        this.test_authenticated = () => this.GET('/v1/test-authenticated');
        this.sync = (a) => this.GET('/v1/data-sync', a);
        if (o === null || o === void 0 ? void 0 : o.userInfo)
            this.userInfo = o.userInfo;
        const queries = loadDefaultQueries(this);
        // removed
        // queries.journeys.update_state = ({id, name, updates}) => this._PATCH(`/v1/journey/${id}/state/${name}`, { updates })
        queries.journeys.delete_states = async ({ id, states }) => this._DELETE(`/v1/journey/${(0, session_1.id_path_segment)(id)}/states`, { states });
        queries.journeys.handle_incoming_communication = a => (this._POST(`/v1${schema_1.schema.journeys.customActions.handle_incoming_communication.path}`, a));
        queries.journeys.get_journey_statistics = a => this._GET(`/v1${schema_1.schema.journeys.customActions.get_journey_statistics.path}`, a);
        queries.api_keys.get_organization_api_keys = () => this._GET(`/v1${schema_1.schema.api_keys.customActions.get_organization_api_keys.path}`);
        queries.api_keys.update_organization_api_key = async ({ id, description }) => this._PATCH(`/v1/organization-api-key/${(0, session_1.id_path_segment)(id)}`, { description });
        queries.api_keys.delete_organization_api_key = async ({ id }) => this._DELETE(`/v1/organization-api-key/${(0, session_1.id_path_segment)(id)}`);
        queries.user_logs.restore_deleted = a => this._POST(`/v1${schema_1.schema.user_logs.customActions.restore_deleted.path}`, a);
        queries.enduser_orders.get_available_tests = a => this._GET(`/v1${schema_1.schema.enduser_orders.customActions.get_available_tests.path}`, a);
        queries.enduser_orders.create_lab_order = a => this._POST(`/v1${schema_1.schema.enduser_orders.customActions.create_lab_order.path}`, a);
        queries.enduser_orders.cancel_order = a => this._POST(`/v1${schema_1.schema.enduser_orders.customActions.cancel_order.path}`, a);
        queries.enduser_orders.create_go_go_meds_order = a => this._POST(`/v1${schema_1.schema.enduser_orders.customActions.create_go_go_meds_order.path}`, a);
        queries.enduser_orders.create_smart_meter_order = a => this._POST(`/v1${schema_1.schema.enduser_orders.customActions.create_smart_meter_order.path}`, a);
        queries.endusers.set_password = args => this._POST(`/v1/set-enduser-password`, args);
        queries.endusers.add_to_healthie_course = a => this._POST(`/v1${schema_1.schema.endusers.customActions.add_to_healthie_course.path}`, a);
        queries.endusers.add_to_journey = a => this._POST(`/v1${schema_1.schema.endusers.customActions.add_to_journey.path}`, a);
        queries.endusers.remove_from_journey = a => this._POST(`/v1${schema_1.schema.endusers.customActions.remove_from_journey.path}`, a);
        queries.endusers.is_authenticated = ({ id, authToken }) => this._GET(`/v1/enduser-is-authenticated`, { id, authToken });
        queries.endusers.generate_auth_token = args => this._GET(`/v1/generate-enduser-auth-token`, args);
        queries.endusers.merge = a => this._POST(`/v1${schema_1.schema.endusers.customActions.merge.path}`, a);
        queries.endusers.push = a => this._POST(`/v1${schema_1.schema.endusers.customActions.push.path}`, a);
        queries.endusers.bulk_update = a => this._PATCH(`/v1${schema_1.schema.endusers.customActions.bulk_update.path}`, a);
        queries.endusers.bulk_assignment = a => this._PATCH(`/v1${schema_1.schema.endusers.customActions.bulk_assignment.path}`, a);
        queries.endusers.related_contacts_report = a => this._GET(`/v1/${schema_1.schema.endusers.customActions.related_contacts_report.path}`, a);
        queries.endusers.get_engagement_statistics = a => this._GET(`/v1/${schema_1.schema.endusers.customActions.get_engagement_statistics.path}`, a);
        queries.endusers.sync_zendesk = a => this._POST(`/v1${schema_1.schema.endusers.customActions.sync_zendesk.path}`, a);
        queries.endusers.get_journeys_report = a => this._POST(`/v1${schema_1.schema.endusers.customActions.get_journeys_report.path}`, a);
        queries.endusers.check_eligibility = a => this._POST(`/v1${schema_1.schema.endusers.customActions.check_eligibility.path}`, a);
        queries.endusers.dosespot = a => this._POST(`/v1${schema_1.schema.endusers.customActions.dosespot.path}`, a);
        queries.endusers.customer_io_sync = a => this._POST(`/v1${schema_1.schema.endusers.customActions.customer_io_sync.path}`, a);
        queries.endusers.rename_stored_custom_fields = a => this._PATCH(`/v1${schema_1.schema.endusers.customActions.rename_stored_custom_fields.path}`, a);
        queries.endusers.load_inbox_data = a => this._GET(`/v1/${schema_1.schema.endusers.customActions.load_inbox_data.path}`, a);
        queries.users.display_names = () => this._GET(`/v1/user-display-names`);
        queries.users.begin_sso = a => this._POST(`/v1/${schema_1.schema.users.publicActions.begin_sso.path}`, a);
        queries.users.complete_sso = a => this._POST(`/v1/${schema_1.schema.users.publicActions.complete_sso.path}`, a);
        queries.users.register = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.register.path}`, args);
        queries.users.login = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.login.path}`, args);
        queries.users.login_with_google = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.login_with_google.path}`, args);
        queries.users.request_password_reset = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.request_password_reset.path}`, args);
        queries.users.submit_email_verification = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.submit_email_verification.path}`, args);
        queries.users.reset_password = (args) => this._POST(`/v1${schema_1.schema.users.publicActions.reset_password.path}`, args);
        queries.users.generate_auth_token = args => this._GET(`/v1/${schema_1.schema.users.customActions.generate_auth_token.path}`, args);
        queries.users.send_invitation_to_existing = args => this._POST(`/v1/${schema_1.schema.users.customActions.send_invitation_to_existing.path}`, args);
        queries.users.invite_user = a => this._POST(`/v1/${schema_1.schema.users.customActions.invite_user.path}`, a);
        queries.users.configure_inbox = a => this._POST(`/v1/${schema_1.schema.users.customActions.configure_inbox.path}`, a);
        queries.users.consent = a => this._PATCH(`/v1/${schema_1.schema.users.customActions.consent.path}`, a);
        queries.users.get_engagement_report = a => this._GET(`/v1/${schema_1.schema.users.customActions.get_engagement_report.path}`, a);
        queries.users.get_users_for_groups = a => this._GET(`/v1/${schema_1.schema.users.customActions.get_users_for_groups.path}`, a);
        queries.users.play_phone_message = a => this._POST(`/v1/${schema_1.schema.users.customActions.play_phone_message.path}`, a);
        queries.users.get_linked_accounts = () => this._GET(`/v1/${schema_1.schema.users.customActions.get_linked_accounts.path}`);
        queries.users.switch_account = a => this._POST(`/v1/${schema_1.schema.users.customActions.switch_account.path}`, a);
        queries.users.request_linked_account_access = a => this._POST(`/v1/${schema_1.schema.users.customActions.request_linked_account_access.path}`, a);
        queries.users.configure_MFA = a => this._POST(`/v1/${schema_1.schema.users.customActions.configure_MFA.path}`, a);
        queries.users.begin_TOTP_configuration = a => this._POST(`/v1/${schema_1.schema.users.customActions.begin_TOTP_configuration.path}`, a);
        queries.users.confirm_TOTP_configuration = a => this._POST(`/v1/${schema_1.schema.users.customActions.confirm_TOTP_configuration.path}`, a);
        queries.users.generate_MFA_challenge = a => this._POST(`/v1/${schema_1.schema.users.customActions.generate_MFA_challenge.path}`, a);
        queries.users.submit_MFA_challenge = a => this._POST(`/v1/${schema_1.schema.users.customActions.submit_MFA_challenge.path}`, a);
        /** @deprecated */ //  keep here as well for backwards compatibility
        queries.organizations.invite_user = a => this._POST(`/v1/${schema_1.schema.users.customActions.invite_user.path}`, a);
        queries.forms.get_form_statistics = args => this._GET(`/v1${schema_1.schema.forms.customActions.get_form_statistics.path}`, args);
        queries.forms.public_form_details = args => this._GET(`/v1${schema_1.schema.forms.publicActions.public_form_details.path}`, args);
        queries.form_fields.load_choices_from_database = args => this._GET(`/v1${schema_1.schema.form_fields.customActions.load_choices_from_database.path}`, args);
        queries.form_fields.booking_info = args => this._GET(`/v1${schema_1.schema.form_fields.customActions.booking_info.path}`, args);
        queries.form_responses.prepare_form_response = (args) => this._POST(`/v1${schema_1.schema.form_responses.customActions.prepare_form_response.path}`, args);
        queries.form_responses.prepare_form_group_response = (args) => this._POST(`/v1${schema_1.schema.form_responses.customActions.prepare_form_group_response.path}`, args);
        queries.form_responses.submit_form_response = (args) => this._PATCH(`/v1${schema_1.schema.form_responses.customActions.submit_form_response.path}`, args);
        queries.form_responses.save_field_response = (args) => this._PATCH(`/v1${schema_1.schema.form_responses.customActions.save_field_response.path}`, args);
        queries.form_responses.info_for_access_code = (args) => this._GET(`/v1${schema_1.schema.form_responses.customActions.info_for_access_code.path}`, args);
        queries.form_responses.stripe_details = (args) => this._GET(`/v1${schema_1.schema.form_responses.customActions.stripe_details.path}`, args);
        queries.form_responses.chargebee_details = (args) => this._GET(`/v1${schema_1.schema.form_responses.customActions.chargebee_details.path}`, args);
        queries.form_responses.push_to_EHR = (args) => this._POST(`/v1${schema_1.schema.form_responses.customActions.push_to_EHR.path}`, args);
        queries.form_responses.create_canvas_note = (args) => this._POST(`/v1${schema_1.schema.form_responses.customActions.create_canvas_note.path}`, args);
        queries.form_responses.get_distribution_report = a => this._POST(`/v1/${schema_1.schema.form_responses.customActions.get_distribution_report.path}`, a);
        // need arraybuffer response type, see tests.ts
        // queries.form_responses.generate_pdf = (args) => (
        //   this._GET(`/v1${schema.form_responses.customActions.generate_pdf.path}`, args)
        // )
        queries.files.prepare_file_upload = (args) => this._POST(`/v1/prepare-file-upload`, args);
        queries.files.confirm_file_upload = a => this._POST(`/v1${schema_1.schema.files.customActions.confirm_file_upload.path}`, a);
        queries.files.send_fax = a => this._POST(`/v1${schema_1.schema.files.customActions.send_fax.path}`, a);
        queries.files.file_download_URL = a => this._GET('/v1/file-download-URL', a);
        queries.files.run_ocr = a => this._POST(`/v1${schema_1.schema.files.customActions.run_ocr.path}`, a);
        queries.files.push = a => this._POST(`/v1${schema_1.schema.files.customActions.push.path}`, a);
        queries.chat_rooms.display_info = a => this._GET(`/v1${schema_1.schema.chat_rooms.customActions.display_info.path}`, a);
        queries.chat_rooms.mark_read = a => this._POST(`/v1${schema_1.schema.chat_rooms.customActions.mark_read.path}`, a);
        queries.chat_rooms.send_healthie_chat = a => this._POST(`/v1${schema_1.schema.chat_rooms.customActions.send_healthie_chat.path}`, a);
        queries.chat_rooms.load_team_chat = a => this._GET(`/v1${schema_1.schema.chat_rooms.customActions.load_team_chat.path}`, a);
        queries.meetings.start_meeting = a => this._POST('/v1/start-meeting', a);
        queries.meetings.end_meeting = a => this._POST('/v1/end-meeting', a);
        queries.meetings.add_attendees_to_meeting = a => this._POST('/v1/add-attendees-to-meeting', a);
        queries.meetings.attendee_info = a => this._GET('/v1/attendee-info', a);
        queries.meetings.my_meetings = () => this._GET('/v1/my-meetings');
        queries.meetings.send_invite = a => this._POST(`/v1${schema_1.schema.meetings.customActions.send_invite.path}`, a);
        queries.meetings.start_meeting_for_event = a => this._POST(`/v1${schema_1.schema.meetings.customActions.start_meeting_for_event.path}`, a);
        queries.meetings.join_meeting_for_event = a => this._POST(`/v1${schema_1.schema.meetings.customActions.join_meeting_for_event.path}`, a);
        queries.webhooks.configure = a => this._POST('/v1/configure-webhooks', a);
        queries.webhooks.update = a => this._PATCH('/v1/update-webhooks', a);
        queries.webhooks.send_automation_webhook = a => this._POST(`/v1${schema_1.schema.webhooks.customActions.send_automation_webhook.path}`, a);
        queries.webhooks.get_configuration = a => this._GET(`/v1${schema_1.schema.webhooks.customActions.get_configuration.path}`, a);
        queries.user_notifications.bulk_update = a => this._POST(`/v1${schema_1.schema.user_notifications.customActions.bulk_update.path}`, a),
            queries.post_likes.create = args => this._POST(`/v1${schema_1.schema.post_likes.customActions.create.path}`, args);
        queries.post_likes.unlike_post = args => this._POST(`/v1${schema_1.schema.post_likes.customActions.unlike_post.path}`, args);
        queries.organizations.get_theme = a => this._GET(`/v1/${schema_1.schema.organizations.publicActions.get_theme.path}`, a);
        queries.organizations.create_and_join = a => this._POST(`/v1${schema_1.schema.organizations.customActions.create_and_join.path}`, a);
        queries.organizations.add_athena_subscription = a => this._POST(`/v1${schema_1.schema.organizations.customActions.add_athena_subscription.path}`, a);
        queries.organizations.sync_athena_subscription = a => this._POST(`/v1${schema_1.schema.organizations.customActions.sync_athena_subscription.path}`, a);
        queries.organizations.sync_note_to_canvas = a => this._POST(`/v1${schema_1.schema.organizations.customActions.sync_note_to_canvas.path}`, a);
        queries.organizations.link_twilio = a => this._POST(`/v1${schema_1.schema.organizations.customActions.link_twilio.path}`, a);
        queries.organizations.load_twilio_embed = a => this._GET(`/v1${schema_1.schema.organizations.customActions.load_twilio_embed.path}`, a);
        queries.integrations.update_zoom = args => this._POST(`/v1${schema_1.schema.integrations.customActions.update_zoom.path}`, args);
        queries.integrations.load_payers = args => this._GET(`/v1${schema_1.schema.integrations.customActions.load_payers.path}`, args);
        queries.integrations.proxy_read = args => this._GET(`/v1${schema_1.schema.integrations.customActions.proxy_read.path}`, args);
        queries.integrations.proxy_write = args => this._POST(`/v1${schema_1.schema.integrations.customActions.proxy_write.path}`, args);
        queries.integrations.generate_google_auth_url = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.generate_google_auth_url.path}`, a);
        queries.integrations.disconnect_google_integration = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.disconnect_google_integration.path}`, a);
        queries.integrations.refresh_oauth2_session = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.refresh_oauth2_session.path}`, a);
        queries.integrations.generate_oauth2_auth_url = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.generate_oauth2_auth_url.path}`, a);
        queries.integrations.disconnect_oauth2_integration = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.disconnect_oauth2_integration.path}`, a);
        queries.integrations.connect_stripe = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.connect_stripe.path}`, a);
        queries.integrations.add_api_key_integration = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.add_api_key_integration.path}`, a);
        queries.integrations.remove_api_key_integration = a => this._DELETE(`/v1/${schema_1.schema.integrations.customActions.remove_api_key_integration.path}`, a);
        queries.integrations.sync_ehr = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.sync_ehr.path}`, a);
        queries.integrations.daily_sync = a => this._POST(`/v1${schema_1.schema.integrations.customActions.daily_sync.path}`, a);
        queries.integrations.connect_photon = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.connect_photon.path}`, a);
        queries.integrations.disconnect_photon = a => this._POST(`/v1/${schema_1.schema.integrations.customActions.disconnect_photon.path}`, a);
        queries.integrations.connect_elation = a => this._POST(`/v1${schema_1.schema.integrations.customActions.connect_elation.path}`, a);
        queries.integrations.disconnect_elation = a => this._POST(`/v1${schema_1.schema.integrations.customActions.disconnect_elation.path}`, a);
        queries.integrations.connect_zendesk = a => this._POST(`/v1${schema_1.schema.integrations.customActions.connect_zendesk.path}`, a);
        queries.integrations.disconnect_zendesk = a => this._POST(`/v1${schema_1.schema.integrations.customActions.disconnect_zendesk.path}`, a);
        queries.integrations.load_redacted = args => this._GET(`/v1${schema_1.schema.integrations.customActions.load_redacted.path}`, args);
        queries.integrations.update_settings = args => this._POST(`/v1${schema_1.schema.integrations.customActions.update_settings.path}`, args);
        queries.emails.sync_integrations = a => this._POST(`/v1/${schema_1.schema.emails.customActions.sync_integrations.path}`, a);
        queries.emails.deliver_via_outlook = a => this._POST(`/v1/${schema_1.schema.emails.customActions.deliver_via_outlook.path}`, a);
        queries.emails.deliver_via_iterable = a => this._POST(`/v1/${schema_1.schema.emails.customActions.deliver_via_iterable.path}`, a);
        queries.emails.send_with_template = a => this._POST(`/v1/${schema_1.schema.emails.customActions.send_with_template.path}`, a);
        queries.emails.get_template_report = a => this._GET(`/v1/${schema_1.schema.emails.customActions.get_template_report.path}`, a);
        queries.calendar_events.session_for_start_link = a => this._GET(`/v1${schema_1.schema.calendar_events.publicActions.session_for_start_link.path}`, a);
        queries.calendar_events.get_events_for_user = a => this._GET(`/v1/${schema_1.schema.calendar_events.customActions.get_events_for_user.path}`, a);
        queries.calendar_events.load_events = a => this._GET(`/v1/${schema_1.schema.calendar_events.customActions.load_events.path}`, a);
        queries.calendar_events.out_of_office = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.out_of_office.path}`, a);
        queries.calendar_events.generate_meeting_link = a => this._POST(`/v1/${schema_1.schema.calendar_events.customActions.generate_meeting_link.path}`, a);
        queries.calendar_events.generate_zoom_meeting = a => this._POST(`/v1/${schema_1.schema.calendar_events.customActions.generate_zoom_meeting.path}`, a);
        queries.calendar_events.change_zoom_host = a => this._POST(`/v1/${schema_1.schema.calendar_events.customActions.change_zoom_host.path}`, a);
        queries.calendar_events.get_report = a => this._POST(`/v1${schema_1.schema.calendar_events.customActions.get_report.path}`, a);
        queries.calendar_events.get_status_report = a => this._POST(`/v1${schema_1.schema.calendar_events.customActions.get_status_report.path}`, a);
        queries.calendar_events.get_appointment_availability = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.get_appointment_availability.path}`, a);
        queries.calendar_events.push = a => this._POST(`/v1${schema_1.schema.calendar_events.customActions.push.path}`, a);
        queries.calendar_events.bulk_update = a => this._PATCH(`/v1${schema_1.schema.calendar_events.customActions.bulk_update.path}`, a);
        // this returns an array buffer, avoid using for copy + paste
        queries.calendar_events.download_ics_file = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.download_ics_file.path}`, a, true, { responseType: 'arraybuffer' });
        // 
        queries.phone_calls.authenticate_calling = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.authenticate_calling.path}`, a);
        queries.phone_calls.upgrade_to_conference = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.upgrade_to_conference.path}`, a);
        queries.phone_calls.cold_transfer = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.cold_transfer.path}`, a);
        queries.phone_calls.add_conference_attendees = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.add_conference_attendees.path}`, a);
        queries.phone_calls.remove_conference_attendees = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.remove_conference_attendees.path}`, a);
        queries.phone_calls.modify_conference_attendee_status = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.modify_conference_attendee_status.path}`, a);
        queries.phone_calls.end_conference = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.end_conference.path}`, a);
        queries.phone_calls.cancel_recording = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.cancel_recording.path}`, a);
        queries.phone_calls.delete_recordings = a => this._POST(`/v1${schema_1.schema.phone_calls.customActions.delete_recordings.path}`, a);
        queries.phone_calls.get_number_report = a => this._GET(`/v1${schema_1.schema.phone_calls.customActions.get_number_report.path}`, a);
        queries.templates.get_templated_message = a => this._POST(`/v1/${schema_1.schema.templates.customActions.get_templated_message.path}`, a);
        queries.analytics_frames.get_result_for_query = a => this._GET(`/v1${schema_1.schema.analytics_frames.customActions.get_result_for_query.path}`, a);
        queries.analytics_frames.custom_aggregation = a => this._POST(`/v1${schema_1.schema.analytics_frames.customActions.custom_aggregation.path}`, a);
        queries.analytics_frames.update_indexes = a => this._PATCH(`/v1${schema_1.schema.analytics_frames.customActions.update_indexes.path}`, a);
        queries.inbox_threads.build_threads = a => this._POST(`/v1/${schema_1.schema.inbox_threads.customActions.build_threads.path}`, a);
        queries.inbox_threads.load_threads = a => this._GET(`/v1/${schema_1.schema.inbox_threads.customActions.load_threads.path}`, a);
        queries.inbox_threads.reset_threads = a => this._POST(`/v1/${schema_1.schema.inbox_threads.customActions.reset_threads.path}`, a !== null && a !== void 0 ? a : {});
        queries.availability_blocks.update_order = a => this._POST(`/v1/${schema_1.schema.availability_blocks.customActions.update_order.path}`, a);
        queries.availability_blocks.handle_autoreply = a => this._POST(`/v1/${schema_1.schema.availability_blocks.customActions.handle_autoreply.path}`, a);
        queries.managed_content_records.load_unauthenticated = a => this._GET(`/v1/${schema_1.schema.managed_content_records.publicActions.load_unauthenticated.path}`, a);
        queries.managed_content_records.update_indexes = a => this._PATCH(`/v1/${schema_1.schema.managed_content_records.customActions.update_indexes.path}`, a);
        queries.automation_triggers.trigger_events = a => this._POST(`/v1/${schema_1.schema.automation_triggers.customActions.trigger_events.path}`, a);
        queries.ticket_threads.send_message = a => this._POST(`/v1${schema_1.schema.ticket_threads.customActions.send_message.path}`, a);
        queries.ticket_threads.update_status = a => this._PATCH(`/v1${schema_1.schema.ticket_threads.customActions.update_status.path}`, a);
        queries.ticket_queues.update_indexes = a => this._PATCH(`/v1/${schema_1.schema.ticket_queues.customActions.update_indexes.path}`, a);
        queries.tickets.bulk_delete = a => this._DELETE(`/v1/${schema_1.schema.tickets.customActions.bulk_delete.path}`, a);
        queries.tickets.bulk_assign = a => this._PATCH(`/v1/${schema_1.schema.tickets.customActions.bulk_assign.path}`, a);
        queries.tickets.update_indexes = a => this._PATCH(`/v1/${schema_1.schema.tickets.customActions.update_indexes.path}`, a);
        queries.tickets.assign_from_queue = a => this._PATCH(`/v1/${schema_1.schema.tickets.customActions.assign_from_queue.path}`, a);
        queries.tickets.get_report = a => this._POST(`/v1/${schema_1.schema.tickets.customActions.get_report.path}`, a);
        queries.tickets.get_distribution_report = a => this._POST(`/v1/${schema_1.schema.tickets.customActions.get_distribution_report.path}`, a);
        queries.tickets.close_ticket = a => this._POST(`/v1/${schema_1.schema.tickets.customActions.close_ticket.path}`, a);
        queries.appointment_booking_pages.generate_access_token = a => this._POST(`/v1/${schema_1.schema.appointment_booking_pages.customActions.generate_access_token.path}`, a);
        queries.sms_messages.send_message_to_number = a => this._POST(`/v1/${schema_1.schema.sms_messages.customActions.send_message_to_number.path}`, a);
        queries.sms_messages.get_number_report = a => this._GET(`/v1/${schema_1.schema.sms_messages.customActions.get_number_report.path}`, a);
        queries.sms_messages.get_template_report = a => this._GET(`/v1/${schema_1.schema.sms_messages.customActions.get_template_report.path}`, a);
        queries.sms_messages.send_with_template = a => this._POST(`/v1/${schema_1.schema.sms_messages.customActions.send_with_template.path}`, a);
        queries.sms_messages.send_message_as_user_notification = a => this._POST(`/v1/${schema_1.schema.sms_messages.customActions.send_message_as_user_notification.path}`, a);
        queries.purchases.charge_card_on_file = a => this._POST(`/v1/${schema_1.schema.purchases.customActions.charge_card_on_file.path}`, a);
        queries.purchases.chargebee_charge_card_on_file = a => this._POST(`/v1/${schema_1.schema.purchases.customActions.chargebee_charge_card_on_file.path}`, a);
        queries.products.prepare_stripe_checkout = args => this._POST(`/v1${schema_1.schema.products.customActions.prepare_stripe_checkout.path}`, args);
        queries.group_mms_conversations.start_conversation = args => this._POST(`/v1${schema_1.schema.group_mms_conversations.customActions.start_conversation.path}`, args);
        queries.group_mms_conversations.send_message = args => this._POST(`/v1${schema_1.schema.group_mms_conversations.customActions.send_message.path}`, args);
        queries.enduser_encounters.create_candid_encounter = args => this._POST(`/v1${schema_1.schema.enduser_encounters.customActions.create_candid_encounter.path}`, args);
        queries.enduser_medications.create_scriptsure_order = args => this._POST(`/v1${schema_1.schema.enduser_medications.customActions.create_scriptsure_order.path}`, args);
        queries.call_hold_queues.answer_call = args => this._POST(`/v1${schema_1.schema.call_hold_queues.customActions.answer_call.path}`, args);
        queries.call_hold_queues.get_details = args => this._GET(`/v1${schema_1.schema.call_hold_queues.customActions.get_details.path}`, args);
        queries.enduser_observations.load = args => this._GET(`/v1${schema_1.schema.enduser_observations.customActions.load.path}`, args);
        queries.enduser_observations.acknowledge = args => this._POST(`/v1${schema_1.schema.enduser_observations.customActions.acknowledge.path}`, args);
        queries.enduser_eligibility_results.develop_health_run_benefit_verification = args => this._POST(`/v1${schema_1.schema.enduser_eligibility_results.customActions.develop_health_run_benefit_verification.path}`, args);
        queries.waitlists.grant_access_from_waitlist = args => this._POST(`/v1${schema_1.schema.waitlists.customActions.grant_access_from_waitlist.path}`, args);
        queries.background_errors.mark_read = args => this._POST(`/v1${schema_1.schema.background_errors.customActions.mark_read.path}`, args);
        queries.phone_trees.start_outbound_call = args => this._POST(`/v1${schema_1.schema.phone_trees.customActions.start_outbound_call.path}`, args);
        queries.ai_conversations.send_message = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.send_message.path}`, args);
        queries.ai_conversations.generate_ai_decision = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.generate_ai_decision.path}`, args);
        queries.ai_conversations.agent_message = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.agent_message.path}`, args);
        queries.ai_conversations.claim_run = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.claim_run.path}`, args);
        queries.ai_conversations.save_run = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.save_run.path}`, args);
        queries.ai_conversations.get_run = args => this._GET(`/v1${schema_1.schema.ai_conversations.customActions.get_run.path}`, args);
        queries.ai_conversations.cancel_run = args => this._POST(`/v1${schema_1.schema.ai_conversations.customActions.cancel_run.path}`, args);
        queries.automated_actions.process = args => this._POST(`/v1${schema_1.schema.automated_actions.customActions.process.path}`, args);
        queries.ai_documents.save_version = args => this._POST(`/v1${schema_1.schema.ai_documents.customActions.save_version.path}`, args);
        this.api = queries;
    }
}
exports.Session = Session;
//# sourceMappingURL=sdk.js.map