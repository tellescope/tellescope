"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnduserSession = exports.defaultQueries = void 0;
const session_1 = require("./session");
const utilities_1 = require("@tellescope/utilities");
const schema_1 = require("@tellescope/schema");
const defaultQueries = (s, n) => {
    const safeName = (0, utilities_1.url_safe_path)(n);
    const singularName = (safeName).substring(0, safeName.length - 1);
    return {
        createOne: o => s._POST(`/v1/${singularName}`, o),
        createSome: os => s._POST(`/v1/${safeName}`, { create: os }),
        getOne: async (argument) => typeof argument === 'string' ? s._GET(`/v1/${singularName}/${(0, session_1.id_path_segment)(argument)}`)
            : s._GET(`/v1/${singularName}`, { filter: argument }),
        getSome: o => s._GET(`/v1/${safeName}`, o),
        getByIds: (o) => s._POST(`/v1/${safeName}/bulk-read`, o),
        updateOne: async (id, updates, options) => s._PATCH(`/v1/${singularName}/${(0, session_1.id_path_segment)(id)}`, { updates, options }),
        deleteOne: async (id) => s._DELETE(`/v1/${singularName}/${(0, session_1.id_path_segment)(id)}`),
    };
};
exports.defaultQueries = defaultQueries;
const loadDefaultQueries = (s) => ({
    appointment_booking_pages: (0, exports.defaultQueries)(s, 'appointment_booking_pages'),
    chat_rooms: (0, exports.defaultQueries)(s, 'chat_rooms'),
    chats: (0, exports.defaultQueries)(s, 'chats'),
    endusers: (0, exports.defaultQueries)(s, 'endusers'),
    calendar_events: (0, exports.defaultQueries)(s, 'calendar_events'),
    calendar_event_templates: (0, exports.defaultQueries)(s, 'calendar_event_templates'), // for self-scheduling
    engagement_events: (0, exports.defaultQueries)(s, 'engagement_events'),
    files: (0, exports.defaultQueries)(s, 'files'),
    tickets: (0, exports.defaultQueries)(s, 'tickets'),
    form_fields: (0, exports.defaultQueries)(s, 'form_fields'),
    form_responses: (0, exports.defaultQueries)(s, 'form_responses'),
    enduser_observations: (0, exports.defaultQueries)(s, 'enduser_observations'),
    forum_posts: (0, exports.defaultQueries)(s, 'forum_posts'),
    forums: (0, exports.defaultQueries)(s, 'forums'),
    managed_content_records: (0, exports.defaultQueries)(s, 'managed_content_records'),
    managed_content_record_assignments: (0, exports.defaultQueries)(s, 'managed_content_record_assignments'),
    post_comments: (0, exports.defaultQueries)(s, 'post_comments'),
    post_likes: (0, exports.defaultQueries)(s, 'post_likes'),
    comment_likes: (0, exports.defaultQueries)(s, 'comment_likes'),
    users: (0, exports.defaultQueries)(s, 'users'),
    meetings: (0, exports.defaultQueries)(s, 'meetings'),
    integrations: (0, exports.defaultQueries)(s, 'integrations'),
    calendar_event_RSVPs: (0, exports.defaultQueries)(s, 'calendar_event_RSVPs'),
    portal_customizations: (0, exports.defaultQueries)(s, 'portal_customizations'),
    care_plans: (0, exports.defaultQueries)(s, 'care_plans'),
    products: (0, exports.defaultQueries)(s, 'products'),
    purchase_credits: (0, exports.defaultQueries)(s, 'purchase_credits'),
    purchases: (0, exports.defaultQueries)(s, 'purchases'),
    appointment_locations: (0, exports.defaultQueries)(s, 'appointment_locations'),
    enduser_medications: (0, exports.defaultQueries)(s, 'enduser_medications'),
    enduser_orders: (0, exports.defaultQueries)(s, 'enduser_orders'),
    enduser_problems: (0, exports.defaultQueries)(s, 'enduser_problems'),
    diagnosis_codes: (0, exports.defaultQueries)(s, 'diagnosis_codes'),
    allergy_codes: (0, exports.defaultQueries)(s, 'allergy_codes'),
    forms: (0, exports.defaultQueries)(s, 'forms'),
    enduser_eligibility_results: (0, exports.defaultQueries)(s, 'enduser_eligibility_results'),
    configurations: (0, exports.defaultQueries)(s, 'configurations'), // reads reduced to publicRead: true records (form translation maps)
});
class EnduserSession extends session_1.Session {
    constructor(o) {
        super({ ...o, cacheKey: (o === null || o === void 0 ? void 0 : o.cacheKey) || "tellescope_enduser", type: 'enduser' });
        this.type = 'enduser';
        this._POST = async (endpoint, args, authenticated = true) => {
            await this.refresh_session_if_expiring_soon();
            return await this.POST(endpoint, args, authenticated);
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
        this.prepare_and_upload_file = async (details, file) => {
            const { name, size, type, enduserId, publicName, publicRead, source, externalId, tags } = details;
            const { presignedUpload, file: createdFile } = await this.api.files.prepare_file_upload({ externalId, name, size, type, enduserId, publicRead, publicName, source, tags });
            await this.UPLOAD(presignedUpload, file);
            this.api.files.confirm_file_upload({ id: createdFile.id }).catch(console.error);
            return createdFile;
        };
        this.handle_new_session = async ({ authToken, enduser }) => {
            this.clearState(enduser.id === this.userInfo.id); // true to keep existing socket for same user
            this.sessionStart = Date.now();
            this.setAuthToken(authToken);
            this.setUserInfo(enduser);
            return { authToken, enduser };
        };
        this.authenticate = async (email, password, o) => this.handle_new_session(await this.POST('/v1/login-enduser', { email, password, businessId: this.businessId, organizationIds: this.organizationIds, ...o }));
        this.begin_login_flow = async (a) => (await this.POST(`/v1/${schema_1.schema.endusers.publicActions.begin_login_flow.path}`, {
            ...a,
            businessId: this.businessId,
            organizationIds: this.organizationIds,
        }));
        this.register = async (args) => (this.POST(`/v1${schema_1.schema.endusers.publicActions.register.path}`, { ...args, businessId: this.businessId, organizationIds: this.organizationIds, }));
        this.request_password_reset = async (args) => (this.POST(`/v1${schema_1.schema.endusers.publicActions.request_password_reset.path}`, { ...args, businessId: this.businessId,
            organizationIds: this.organizationIds,
        }));
        this.reset_password = async (args) => (this.POST(`/v1${schema_1.schema.endusers.publicActions.reset_password.path}`, { ...args, businessId: this.businessId,
            organizationIds: this.organizationIds,
        }));
        this.refresh_session = async (args) => {
            const { enduser, authToken } = await this.POST('/v1/refresh-enduser-session', args);
            return this.handle_new_session({ authToken, enduser });
        };
        this.refresh_session_if_expiring_soon = async () => {
            const elapsedSessionMS = Date.now() - (this.sessionStart || Date.now());
            if (this.AUTO_REFRESH_MS < elapsedSessionMS) {
                return await this.refresh_session();
            }
        };
        this.logout = () => {
            this.clearState();
            return this.api.endusers.logout();
        };
        this.test_authenticated = () => this.GET('/v1/test-authenticated');
        if (o === null || o === void 0 ? void 0 : o.enduser)
            this.userInfo = o.enduser;
        this.businessId = o === null || o === void 0 ? void 0 : o.businessId;
        this.api = loadDefaultQueries(this);
        this.api.calendar_events.get_appointment_availability = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.get_appointment_availability.path}`, a);
        this.api.calendar_events.book_appointment = a => this._POST(`/v1${schema_1.schema.calendar_events.customActions.book_appointment.path}`, a);
        this.api.calendar_events.session_for_public_appointment_booking = a => this._POST(`/v1${schema_1.schema.calendar_events.publicActions.session_for_public_appointment_booking.path}`, a);
        this.api.calendar_events.details_for_appointment_booking_page = a => this._GET(`/v1${schema_1.schema.calendar_events.publicActions.details_for_appointment_booking_page.path}`, a);
        this.api.calendar_events.session_for_join_link = a => this._GET(`/v1${schema_1.schema.calendar_events.publicActions.session_for_join_link.path}`, a);
        this.api.calendar_events.stripe_details = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.stripe_details.path}`, a);
        this.api.calendar_events.download_ics_file = a => this._GET(`/v1${schema_1.schema.calendar_events.customActions.download_ics_file.path}`, a, true, { responseType: 'arraybuffer' });
        this.api.chat_rooms.display_info = a => this._GET(`/v1${schema_1.schema.chat_rooms.customActions.display_info.path}`, a);
        this.api.chat_rooms.mark_read = a => this._POST(`/v1${schema_1.schema.chat_rooms.customActions.mark_read.path}`, a);
        this.api.endusers.logout = () => this._POST('/v1/logout-enduser');
        this.api.endusers.unsubscribe = a => this._POST(`/v1${schema_1.schema.endusers.publicActions.unsubscribe.path}`, a);
        this.api.endusers.get_otp_methods = a => this._GET(`/v1${schema_1.schema.endusers.publicActions.get_otp_methods.path}`, a);
        this.api.endusers.send_otp = a => this._POST(`/v1${schema_1.schema.endusers.publicActions.send_otp.path}`, a);
        this.api.endusers.verify_otp = a => this._POST(`/v1${schema_1.schema.endusers.publicActions.verify_otp.path}`, a);
        this.api.endusers.current_session_info = () => this._GET(`/v1${schema_1.schema.endusers.customActions.current_session_info.path}`);
        this.api.endusers.add_to_journey = a => this._POST(`/v1${schema_1.schema.endusers.customActions.add_to_journey.path}`, a);
        this.api.endusers.set_password = a => this._POST(`/v1${schema_1.schema.endusers.customActions.set_password.path}`, a);
        this.api.users.display_info = () => this._GET(`/v1/user-display-info`),
            this.api.meetings.attendee_info = a => this._GET('/v1/attendee-info', a);
        this.api.meetings.my_meetings = () => this._GET('/v1/my-meetings');
        this.api.meetings.join_meeting_for_event = a => this._POST(`/v1${schema_1.schema.meetings.customActions.join_meeting_for_event.path}`, a);
        this.api.organizations = {
            get_theme: a => this._GET(`/v1/${schema_1.schema.organizations.publicActions.get_theme.path}`, a)
        };
        this.api.form_fields.load_choices_from_database = args => this._GET(`/v1${schema_1.schema.form_fields.customActions.load_choices_from_database.path}`, args);
        this.api.form_fields.booking_info = args => this._GET(`/v1${schema_1.schema.form_fields.customActions.booking_info.path}`, args);
        // this.api.form_fields.load_payers = args => this._GET(`/v1${schema.form_fields.customActions.load_payers.path}`, args)
        this.api.form_responses.prepare_form_response = args => this._POST(`/v1${schema_1.schema.form_responses.customActions.prepare_form_response.path}`, args);
        this.api.form_responses.prepare_form_group_response = args => this._POST(`/v1${schema_1.schema.form_responses.customActions.prepare_form_group_response.path}`, args);
        this.api.form_responses.session_for_public_form = args => this._POST(`/v1${schema_1.schema.form_responses.publicActions.session_for_public_form.path}`, args);
        this.api.form_responses.submit_form_response = args => this._PATCH(`/v1${schema_1.schema.form_responses.customActions.submit_form_response.path}`, args);
        this.api.form_responses.save_field_response = args => this._PATCH(`/v1${schema_1.schema.form_responses.customActions.save_field_response.path}`, args);
        this.api.form_responses.info_for_access_code = args => this._GET(`/v1${schema_1.schema.form_responses.customActions.info_for_access_code.path}`, args);
        this.api.form_responses.stripe_details = args => this._GET(`/v1${schema_1.schema.form_responses.customActions.stripe_details.path}`, args);
        this.api.form_responses.chargebee_details = args => this._GET(`/v1${schema_1.schema.form_responses.customActions.chargebee_details.path}`, args);
        // files have defaultQueries
        this.api.files.prepare_file_upload = a => this._POST(`/v1/prepare-file-upload`, a);
        this.api.files.confirm_file_upload = args => this._POST(`/v1${schema_1.schema.files.customActions.confirm_file_upload.path}`, args);
        this.api.files.file_download_URL = a => this._GET('/v1/file-download-URL', a);
        this.api.post_likes.createOne = args => this._POST(`/v1${schema_1.schema.post_likes.customActions.create.path}`, args);
        this.api.post_likes.unlike_post = args => this._POST(`/v1${schema_1.schema.post_likes.customActions.unlike_post.path}`, args);
        this.api.forms.public_form_details = args => this._GET(`/v1${schema_1.schema.forms.publicActions.public_form_details.path}`, args);
        this.api.sms_messages = {
            leave_message: args => this._POST(`/v1${schema_1.schema.sms_messages.publicActions.leave_message.path}`, args)
        };
        this.api.appointment_booking_pages.validate_access_token = args => this._GET(`/v1${schema_1.schema.appointment_booking_pages.publicActions.validate_access_token.path}`, args);
        this.api.products.prepare_stripe_checkout = args => this._POST(`/v1${schema_1.schema.products.customActions.prepare_stripe_checkout.path}`, args);
        this.api.products.get_stripe_portal_session = args => this._GET(`/v1${schema_1.schema.products.customActions.get_stripe_portal_session.path}`, args);
        this.api.products.prepare_chargebee_checkout = args => this._POST(`/v1${schema_1.schema.products.customActions.prepare_chargebee_checkout.path}`, args);
        this.api.products.complete_chargebee_checkout = args => this._POST(`/v1${schema_1.schema.products.customActions.complete_chargebee_checkout.path}`, args);
        this.api.integrations.proxy_read = args => this._GET(`/v1${schema_1.schema.integrations.customActions.proxy_read.path}`, args);
        this.api.integrations.proxy_write = args => this._POST(`/v1${schema_1.schema.integrations.customActions.proxy_write.path}`, args);
        this.api.enduser_observations.load = args => this._GET(`/v1${schema_1.schema.enduser_observations.customActions.load.path}`, args);
        // if (this.authToken) this.refresh_session()
    }
}
exports.EnduserSession = EnduserSession;
//# sourceMappingURL=enduser.js.map