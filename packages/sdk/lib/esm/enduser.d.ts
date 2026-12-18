import { Session, SessionOptions } from "./session";
import { APIQuery } from "./sdk";
import { FileDetails, ReactNativeFile, S3PresignedPost, SessionType, UserIdentity } from "@tellescope/types-utilities";
import { Attendee } from "@tellescope/types-models";
import { ClientModelForName, ClientModelForName_required, Enduser, File, Meeting, UserDisplayInfo } from "@tellescope/types-client";
import { CustomActions, extractFields, PublicActions } from '@tellescope/schema';
export interface EnduserSessionOptions extends SessionOptions {
    enduser?: Enduser;
    businessId: string;
}
type EnduserAccessibleModels = ('endusers' | 'appointment_booking_pages' | 'users' | 'form_responses' | "chat_rooms" | 'chats' | 'files' | 'form_fields' | 'tickets' | 'calendar_events' | 'calendar_event_templates' | 'engagement_events' | "enduser_observations" | "forum_posts" | "forums" | "managed_content_records" | "managed_content_record_assignments" | "post_comments" | "post_likes" | "comment_likes" | 'meetings' | 'portal_customizations' | "calendar_event_RSVPs" | "care_plans" | 'integrations' | 'products' | 'purchases' | 'purchase_credits' | 'appointment_locations' | 'enduser_medications' | 'enduser_orders' | 'enduser_problems' | 'diagnosis_codes' | 'allergy_codes' | 'forms' | 'enduser_eligibility_results' | 'configurations');
export declare const defaultQueries: <N extends keyof ClientModelForName>(s: EnduserSession, n: keyof ClientModelForName_required) => APIQuery<N>;
type EnduserQueries = {
    [K in EnduserAccessibleModels]: APIQuery<K>;
} & {
    endusers: {
        logout: () => Promise<void>;
        current_session_info: () => Promise<extractFields<CustomActions['endusers']['current_session_info']['returns']>>;
        add_to_journey: (args: extractFields<CustomActions['endusers']['add_to_journey']['parameters']>) => (Promise<extractFields<CustomActions['endusers']['add_to_journey']['returns']>>);
        set_password: (args: extractFields<CustomActions['endusers']['set_password']['parameters']>) => (Promise<extractFields<CustomActions['endusers']['set_password']['returns']>>);
        unsubscribe: (args: extractFields<PublicActions['endusers']['unsubscribe']['parameters']>) => (Promise<extractFields<PublicActions['endusers']['unsubscribe']['returns']>>);
        get_otp_methods: (args: extractFields<PublicActions['endusers']['get_otp_methods']['parameters']>) => (Promise<extractFields<PublicActions['endusers']['get_otp_methods']['returns']>>);
        send_otp: (args: extractFields<PublicActions['endusers']['send_otp']['parameters']>) => (Promise<extractFields<PublicActions['endusers']['send_otp']['returns']>>);
        verify_otp: (args: extractFields<PublicActions['endusers']['verify_otp']['parameters']>) => (Promise<extractFields<PublicActions['endusers']['verify_otp']['returns']>>);
    };
    users: {
        display_info: () => Promise<UserDisplayInfo[]>;
    };
    files: {
        prepare_file_upload: (args: FileDetails & {
            externalId?: string;
            publicRead?: boolean;
            publicName?: string;
            tags?: string[];
        }) => Promise<{
            presignedUpload: S3PresignedPost;
            file: File;
        }>;
        file_download_URL: (args: extractFields<CustomActions['files']['file_download_URL']['parameters']>) => Promise<extractFields<CustomActions['files']['file_download_URL']['returns']>>;
        confirm_file_upload: (args: extractFields<CustomActions['files']['confirm_file_upload']['parameters']>) => Promise<extractFields<CustomActions['files']['confirm_file_upload']['returns']>>;
    };
    form_fields: {
        load_choices_from_database: (args: extractFields<CustomActions['form_fields']['load_choices_from_database']['parameters']>) => (Promise<extractFields<CustomActions['form_fields']['load_choices_from_database']['returns']>>);
        booking_info: (args: extractFields<CustomActions['form_fields']['booking_info']['parameters']>) => (Promise<extractFields<CustomActions['form_fields']['booking_info']['returns']>>);
    };
    form_responses: {
        save_field_response: (args: extractFields<CustomActions['form_responses']['save_field_response']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['save_field_response']['returns']>>);
        submit_form_response: (args: extractFields<CustomActions['form_responses']['submit_form_response']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['submit_form_response']['returns']>>);
        prepare_form_response: (args: extractFields<CustomActions['form_responses']['prepare_form_response']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['prepare_form_response']['returns']>>);
        prepare_form_group_response: (args: extractFields<CustomActions['form_responses']['prepare_form_group_response']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['prepare_form_group_response']['returns']>>);
        session_for_public_form: (args: extractFields<PublicActions['form_responses']['session_for_public_form']['parameters']>) => (Promise<extractFields<PublicActions['form_responses']['session_for_public_form']['returns']>>);
        info_for_access_code: (args: extractFields<CustomActions['form_responses']['info_for_access_code']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['info_for_access_code']['returns']>>);
        stripe_details: (args: extractFields<CustomActions['form_responses']['stripe_details']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['stripe_details']['returns']>>);
        chargebee_details: (args: extractFields<CustomActions['form_responses']['chargebee_details']['parameters']>) => (Promise<extractFields<CustomActions['form_responses']['chargebee_details']['returns']>>);
    };
    meetings: {
        attendee_info: (args: {
            id: string;
        }) => Promise<{
            attendee: Attendee;
            others: UserIdentity[];
        }>;
        my_meetings: () => Promise<Meeting[]>;
        join_meeting_for_event: (args?: extractFields<CustomActions['meetings']['join_meeting_for_event']['parameters']>) => (Promise<extractFields<CustomActions['meetings']['join_meeting_for_event']['returns']>>);
    };
    chat_rooms: {
        display_info: (args: extractFields<CustomActions['chat_rooms']['display_info']['parameters']>) => (Promise<extractFields<CustomActions['chat_rooms']['display_info']['returns']>>);
        mark_read: (args: extractFields<CustomActions['chat_rooms']['mark_read']['parameters']>) => (Promise<extractFields<CustomActions['chat_rooms']['mark_read']['returns']>>);
    };
    post_likes: {
        create: (args: extractFields<CustomActions['post_likes']['create']['parameters']>) => (Promise<extractFields<CustomActions['post_likes']['create']['returns']>>);
        unlike_post: (args: extractFields<CustomActions['post_likes']['unlike_post']['parameters']>) => (Promise<extractFields<CustomActions['post_likes']['unlike_post']['returns']>>);
    };
    organizations: {
        get_theme: (args: extractFields<PublicActions['organizations']['get_theme']['parameters']>) => (Promise<extractFields<PublicActions['organizations']['get_theme']['returns']>>);
    };
    sms_messages: {
        leave_message: (args: extractFields<PublicActions['sms_messages']['leave_message']['parameters']>) => (Promise<extractFields<PublicActions['sms_messages']['leave_message']['returns']>>);
    };
    calendar_events: {
        get_appointment_availability: (args: extractFields<CustomActions['calendar_events']['get_appointment_availability']['parameters']>) => (Promise<extractFields<CustomActions['calendar_events']['get_appointment_availability']['returns']>>);
        book_appointment: (args: extractFields<CustomActions['calendar_events']['book_appointment']['parameters']>) => (Promise<extractFields<CustomActions['calendar_events']['book_appointment']['returns']>>);
        stripe_details: (args: extractFields<CustomActions['calendar_events']['stripe_details']['parameters']>) => (Promise<extractFields<CustomActions['calendar_events']['stripe_details']['returns']>>);
        session_for_public_appointment_booking: (args: extractFields<PublicActions['calendar_events']['session_for_public_appointment_booking']['parameters']>) => (Promise<extractFields<PublicActions['calendar_events']['session_for_public_appointment_booking']['returns']>>);
        session_for_join_link: (args: extractFields<PublicActions['calendar_events']['session_for_join_link']['parameters']>) => (Promise<extractFields<PublicActions['calendar_events']['session_for_join_link']['returns']>>);
        details_for_appointment_booking_page: (args: extractFields<PublicActions['calendar_events']['details_for_appointment_booking_page']['parameters']>) => (Promise<extractFields<PublicActions['calendar_events']['details_for_appointment_booking_page']['returns']>>);
        download_ics_file: (args: extractFields<CustomActions['calendar_events']['download_ics_file']['parameters']>) => (Promise<extractFields<CustomActions['calendar_events']['download_ics_file']['returns']>>);
    };
    forms: {
        public_form_details: (args: extractFields<PublicActions['forms']['public_form_details']['parameters']>) => (Promise<extractFields<PublicActions['forms']['public_form_details']['returns']>>);
    };
    appointment_booking_pages: {
        validate_access_token: (args: extractFields<PublicActions['appointment_booking_pages']['validate_access_token']['parameters']>) => (Promise<extractFields<PublicActions['appointment_booking_pages']['validate_access_token']['returns']>>);
    };
    products: {
        prepare_stripe_checkout: (args: extractFields<CustomActions['products']['prepare_stripe_checkout']['parameters']>) => (Promise<extractFields<CustomActions['products']['prepare_stripe_checkout']['returns']>>);
        get_stripe_portal_session: (args: extractFields<CustomActions['products']['get_stripe_portal_session']['parameters']>) => (Promise<extractFields<CustomActions['products']['get_stripe_portal_session']['returns']>>);
        prepare_chargebee_checkout: (args: extractFields<CustomActions['products']['prepare_chargebee_checkout']['parameters']>) => (Promise<extractFields<CustomActions['products']['prepare_chargebee_checkout']['returns']>>);
        complete_chargebee_checkout: (args: extractFields<CustomActions['products']['complete_chargebee_checkout']['parameters']>) => (Promise<extractFields<CustomActions['products']['complete_chargebee_checkout']['returns']>>);
    };
    integrations: {
        proxy_read: (args: extractFields<CustomActions['integrations']['proxy_read']['parameters']>) => (Promise<extractFields<CustomActions['integrations']['proxy_read']['returns']>>);
        proxy_write: (args: extractFields<CustomActions['integrations']['proxy_write']['parameters']>) => (Promise<extractFields<CustomActions['integrations']['proxy_write']['returns']>>);
    };
    enduser_observations: {
        load: (args: extractFields<CustomActions['enduser_observations']['load']['parameters']>) => (Promise<extractFields<CustomActions['enduser_observations']['load']['returns']>>);
    };
};
export type PublicAppointmentBookingInfo = extractFields<PublicActions['calendar_events']['details_for_appointment_booking_page']['returns']>;
export declare class EnduserSession extends Session {
    userInfo: Enduser & {
        passwordIsUnset?: boolean;
        denySocket?: boolean;
    };
    api: EnduserQueries;
    businessId: string;
    type: SessionType;
    constructor(o: EnduserSessionOptions);
    _POST: <A, R = void>(endpoint: string, args?: A, authenticated?: boolean) => Promise<R>;
    _GET: <A, R = void>(endpoint: string, params?: A, authenticated?: boolean, options?: {
        responseType?: 'arraybuffer';
    }) => Promise<R>;
    _PATCH: <A, R = void>(endpoint: string, params?: A, authenticated?: boolean) => Promise<R>;
    _DELETE: <A, R = void>(endpoint: string, args?: A, authenticated?: boolean) => Promise<R>;
    prepare_and_upload_file: (details: FileDetails & {
        publicRead?: boolean;
        publicName?: string;
        source?: string;
        externalId?: string;
        tags?: string[];
    }, file: Blob | Buffer | ReactNativeFile) => Promise<import("@tellescope/types-models").File & {
        id: string;
        createdAt: Date;
    }>;
    handle_new_session: ({ authToken, enduser }: {
        authToken: string;
        enduser: Enduser;
    }) => Promise<{
        authToken: string;
        enduser: import("@tellescope/types-models").Enduser & {
            id: string;
            createdAt: Date;
        };
    }>;
    authenticate: (email: string, password: string, o?: {
        durationInSeconds?: number;
    }) => Promise<{
        authToken: string;
        enduser: import("@tellescope/types-models").Enduser & {
            id: string;
            createdAt: Date;
        };
    }>;
    begin_login_flow: (a: Omit<extractFields<PublicActions['endusers']['begin_login_flow']['parameters']>, 'businessId' | 'organizationIds'>) => Promise<{
        result: import("@tellescope/validation").LoginFlowResult;
        email?: string;
        otpToken?: string;
    }>;
    register: (args: Omit<extractFields<PublicActions['endusers']['register']['parameters']>, 'businessId'> & {
        businessId?: string;
    }) => Promise<{}>;
    request_password_reset: (args: extractFields<PublicActions['endusers']['request_password_reset']['parameters']>) => Promise<{}>;
    reset_password: (args: extractFields<PublicActions['endusers']['reset_password']['parameters']>) => Promise<{}>;
    refresh_session: (args?: {
        invalidatePreviousToken?: boolean;
    }) => Promise<{
        authToken: string;
        enduser: import("@tellescope/types-models").Enduser & {
            id: string;
            createdAt: Date;
        };
    }>;
    refresh_session_if_expiring_soon: () => Promise<{
        authToken: string;
        enduser: import("@tellescope/types-models").Enduser & {
            id: string;
            createdAt: Date;
        };
    } | undefined>;
    logout: () => Promise<void>;
    test_authenticated: () => Promise<string>;
}
export {};
//# sourceMappingURL=enduser.d.ts.map