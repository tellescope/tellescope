import { jsx as _jsx } from "react/jsx-runtime";
import React, { useCallback, useContext, useEffect, createContext, useRef, useState } from 'react';
import { createDispatchHook, createSelectorHook, Provider } from 'react-redux';
import { createSlice, configureStore, createAction } from '@reduxjs/toolkit';
import { LoadingStatus, UNLOADED, } from "@tellescope/types-utilities";
import { useEnduserSession, useResolvedSession, useSession, } from "./index";
import { value_is_loaded } from './loading';
import { matches_organization, object_is_empty, objects_equivalent } from '@tellescope/utilities';
const RESET_CACHE_TYPE = "cache/reset";
export const resetStateAction = createAction(RESET_CACHE_TYPE);
export const TellescopeStoreContext = React.createContext(null);
export const createTellescopeSelector = () => createSelectorHook(TellescopeStoreContext);
const FetchContext = createContext({});
export const WithFetchContext = ({ children }) => {
    const lookupRef = React.useRef({});
    const lastIdRef = React.useRef({});
    const lastDateRef = React.useRef({});
    const reset = () => lookupRef.current = {};
    return (_jsx(FetchContext.Provider, { value: {
            didFetch: (s, force, refetchInMS = 5000) => {
                var _a;
                const { status, lastFetch } = (_a = lookupRef.current[s]) !== null && _a !== void 0 ? _a : {};
                if (lastFetch + refetchInMS >= Date.now())
                    return true; // prevent more frequent reloads
                if (force)
                    return false; // trigger fetch when forced
                return status; // return true status
            },
            setFetched: (s, b, timestamp = true) => {
                var _a;
                lookupRef.current[s] = (_a = lookupRef.current[s]) !== null && _a !== void 0 ? _a : {};
                lookupRef.current[s].status = b;
                lookupRef.current[s].lastFetch = timestamp ? Date.now() : 0;
            },
            reset,
            getLastId: (m) => { var _a; return (_a = lastIdRef.current) === null || _a === void 0 ? void 0 : _a[m]; },
            setLastId: (m, id) => lastIdRef.current[m] = id,
            getLastDate: (m) => { var _a; return (_a = lastDateRef.current) === null || _a === void 0 ? void 0 : _a[m]; },
            setLastDate: (m, d) => lastDateRef.current[m] = d,
        }, children: children }));
};
// doesn't throw
export const toLoadedData = async (p, o) => {
    try {
        return { status: LoadingStatus.Loaded, value: await p() };
    }
    catch (err) {
        if (o === null || o === void 0 ? void 0 : o.valueOnError) {
            return { status: LoadingStatus.Loaded, value: o.valueOnError };
        }
        return { status: LoadingStatus.Error, value: err };
    }
};
// default add to start
export const add_elements_to_array = (a, elements, options) => {
    if (a.status !== LoadingStatus.Loaded)
        return { status: LoadingStatus.Loaded, value: elements };
    // original / default behavior
    if (!(options === null || options === void 0 ? void 0 : options.replaceIfMatch)) {
        const newValues = elements.filter(e => a.value.find(v => v.id === e.id) === undefined);
        return {
            status: LoadingStatus.Loaded,
            value: (options === null || options === void 0 ? void 0 : options.addTo) === 'end' ? [...a.value, ...newValues] : [...newValues, ...a.value]
        };
    }
    const newValues = elements.filter(e => a.value.find(v => v.id === e.id) === undefined);
    const existingOrUpdatedValues = a.value.map(a => { var _a; return (_a = elements.find(e => e.id === a.id)) !== null && _a !== void 0 ? _a : a; } // return a match, deferring to the new element, or keep existing when no match
    );
    return {
        status: LoadingStatus.Loaded,
        value: (options === null || options === void 0 ? void 0 : options.addTo) === 'end' ? [...existingOrUpdatedValues, ...newValues] : [...newValues, ...existingOrUpdatedValues]
    };
};
export const update_elements_in_array = (a, updates) => {
    if (a.status !== LoadingStatus.Loaded)
        return a;
    return { status: LoadingStatus.Loaded, value: a.value.map(e => !!updates[e.id] ? { ...e, ...updates[e.id] } : e) };
};
export const replace_elements_in_array = (a, updated) => {
    if (a.status !== LoadingStatus.Loaded)
        return a;
    return { status: LoadingStatus.Loaded, value: a.value.map(e => !!updated[e.id] ? updated[e.id] : e) };
};
export const remove_elements_in_array = (a, ids) => {
    if (a.status !== LoadingStatus.Loaded)
        return a;
    return { status: LoadingStatus.Loaded, value: a.value.filter(v => !ids.includes(v.id)) };
};
export const createSliceForList = (name) => createSlice({
    name,
    initialState: UNLOADED,
    reducers: {
        set: (_, action) => action.payload.value,
        setFetching: (s) => s.status === LoadingStatus.Unloaded ? { status: LoadingStatus.Fetching, value: undefined } : s,
        add: (state, action) => add_elements_to_array(state, [action.payload.value], action.payload.options),
        addSome: (state, action) => add_elements_to_array(state, action.payload.value, action.payload.options),
        update: (state, action) => {
            var _a;
            return update_elements_in_array(state, {
                [action.payload.value.id]: {
                    ...action.payload.value.updates,
                    updatedAt: (_a = action.payload.updatedAt) !== null && _a !== void 0 ? _a : new Date().toString()
                }
            });
        },
        replace: (state, action) => replace_elements_in_array(state, { [action.payload.value.id]: action.payload.value.updated }),
        updateSome: (state, action) => update_elements_in_array(state, action.payload.value),
        modifyElements: (state, action) => {
            if (state.status !== LoadingStatus.Loaded)
                return state;
            for (let i = 0; i < state.value.length; i++) {
                const element = state.value[i];
                if (action.payload.value.filter(element)) {
                    state.value[i] = action.payload.value.modifier(element);
                }
            }
            return state;
        },
        remove: (s, a) => remove_elements_in_array(s, [a.payload.value.id]),
        removeSome: (s, a) => remove_elements_in_array(s, a.payload.value.ids),
    },
    extraReducers: (builder) => {
        builder.addCase(resetStateAction, () => {
            return UNLOADED;
        });
    },
});
const appointmentBookingPagesSlice = createSliceForList('appointment_booking_pages');
const appointmentLocationsSlice = createSliceForList('appointment_locations');
const chatRoomsSlice = createSliceForList('chat_rooms');
const calendarEventsSlice = createSliceForList('calendar_events');
const calendarEventTemplatesSlice = createSliceForList('calendar_event_templates');
const chatsSlice = createSliceForList('chats');
const chatRoomDisplayInfoslice = createSliceForList('chat-room-display-info');
const engagementEventsSlice = createSliceForList('engagement_events');
const emailsSlice = createSliceForList('email');
const smsMessagesSlice = createSliceForList('sms_messages');
const userNotifcationsSlice = createSliceForList('user_notifications');
const endusersSlice = createSliceForList('endusers');
const timeTracksSlice = createSliceForList('time_tracks');
const ticketsSlice = createSliceForList('tickets');
const meetingsSlice = createSliceForList('meetings');
const filesSlice = createSliceForList('files');
const notesSlice = createSliceForList('notes');
const templatesSlice = createSliceForList('templates');
const formsSlice = createSliceForList('forms');
const formsFieldsSlice = createSliceForList('form_fields');
const formResponsesSlice = createSliceForList('form_response');
const journeysSlice = createSliceForList('journeys');
const usersSlice = createSliceForList('users');
const automationStepsSlice = createSliceForList('automations_steps');
const usersDisplaySlice = createSliceForList('users');
const integrationsSlice = createSliceForList('integrations');
const databasesSlice = createSliceForList('databases');
const databaseRecordsSlice = createSliceForList('database_records');
const portalCustomizationsSlice = createSliceForList('portal_customizations');
const carePlansSlice = createSliceForList('care_plans');
const enduserTasksSlice = createSliceForList('enduser_tasks');
const productsSlice = createSliceForList('products');
const purchasesSlice = createSliceForList('purchases');
const purchaseCreditsSlice = createSliceForList('purchase_credits');
const phoneCallsSlice = createSliceForList('phone_calls');
const analyticsFramesSlice = createSliceForList('analytics_frames');
const enduserViewsSlice = createSliceForList('enduser_views');
const backgroundErrorsSlice = createSliceForList('background_errors');
const automationTriggersSlice = createSliceForList('automation_triggers');
const superbillsSlice = createSliceForList('superbills');
const superbillProvidersSlice = createSliceForList('superbill_providers');
const enduserProfileViewsSlice = createSliceForList('enduser_profile_views');
const phoneTreesSlice = createSliceForList('phone_trees');
const tableViewsSlice = createSliceForList('table_views');
const emailSyncDenialsSlice = createSliceForList('email_sync_denials');
const automatedActionsSlice = createSliceForList('automated_actions');
const groupMMSConversationsSlice = createSliceForList('group_mms_conversations');
const blockedPhonesSlice = createSliceForList('blocked_phones');
const prescriptionRoutesSlice = createSliceForList('prescription_routes');
const enduserProblemsSlice = createSliceForList('enduser_problems');
const enduserObservationsSlice = createSliceForList('enduser_observations');
const forumsSlice = createSliceForList('forums');
const forumPostsSlice = createSliceForList('forum_posts');
const managedContentRecoredsSlice = createSliceForList('managed_content_records');
const managedContentRecoredAssignmentsSlice = createSliceForList('managed_content_record_assignments');
const postCommentsSlice = createSliceForList('post_comments');
const postLikesSlice = createSliceForList('post_likes');
const commentLikesSlice = createSliceForList('comment_likes');
const organizationsSlice = createSliceForList('organizations');
const availabilityBlocksSlice = createSliceForList('availability_blocks');
const enduserMedicationsSlice = createSliceForList('enduser_medications');
const enduserCustomTypesSlice = createSliceForList('enduser_custom_types');
const ticketThreadsSlice = createSliceForList('ticket_threads');
const ticketThreadCommentsSlice = createSliceForList('ticket_thread_comments');
const configurationsSlice = createSliceForList('configurations');
const ticketQueuesSlice = createSliceForList('ticket_queues');
const ticketTemplatesSlice = createSliceForList('ticket_templates');
const callHoldQueuesSlice = createSliceForList('call_hold_queues');
const enduserOrdersSlice = createSliceForList('enduser_orders');
const enduserEncountersSlice = createSliceForList('enduser_encounters');
const vitalConfigurationsSlice = createSliceForList('vital_configurations');
const flowchartNotesSlice = createSliceForList('flowchart_notes');
const webhookLogsSlice = createSliceForList('webhook_logs');
const formGroupsSlice = createSliceForList('form_groups');
const portalBrandingsSlice = createSliceForList('portal_brandings');
const messageTemplateSnippetsSlice = createSliceForList('message_template_snippets');
const faxLogsSlice = createSliceForList('fax_logs');
const suggestedContactsSlice = createSliceForList('suggested_contacts');
const diagnosisCodesSlice = createSliceForList('diagnosis_codes');
const allergyCodesSlice = createSliceForList('allergy_codes');
const integrationLogsSlice = createSliceForList('integration_logs');
const organizationPaymentsSlice = createSliceForList('organization_payments');
const enduserEligibilityResultsSlice = createSliceForList('enduser_eligibility_results');
const waitlistsSlice = createSliceForList('waitlists');
const aiConversationsSlice = createSliceForList('ai_conversations');
const roleBasedAccessPermissionsSlice = createSliceForList('role_based_access_permissions');
const calendarEventRSVPsSlice = createSliceForList('calendar_event_rsvps');
const userLogsSlice = createSliceForList('user_logs');
export const sharedConfig = {
    reducer: {
        ai_conversations: aiConversationsSlice.reducer,
        enduser_eligibility_results: enduserEligibilityResultsSlice.reducer,
        integration_logs: integrationLogsSlice.reducer,
        organization_payments: organizationPaymentsSlice.reducer,
        ticket_queues: ticketQueuesSlice.reducer,
        ticket_templates: ticketTemplatesSlice.reducer,
        automation_triggers: automationTriggersSlice.reducer,
        automated_actions: automatedActionsSlice.reducer,
        enduser_views: enduserViewsSlice.reducer,
        background_errors: backgroundErrorsSlice.reducer,
        availability_blocks: availabilityBlocksSlice.reducer,
        chat_rooms: chatRoomsSlice.reducer,
        chats: chatsSlice.reducer,
        chatRoomDisplayInfo: chatRoomDisplayInfoslice.reducer,
        calendar_events: calendarEventsSlice.reducer,
        calendar_event_templates: calendarEventTemplatesSlice.reducer,
        configurations: configurationsSlice.reducer,
        engagement_events: engagementEventsSlice.reducer,
        emails: emailsSlice.reducer,
        sms_messages: smsMessagesSlice.reducer,
        user_notifications: userNotifcationsSlice.reducer,
        endusers: endusersSlice.reducer,
        time_tracks: timeTracksSlice.reducer,
        tickets: ticketsSlice.reducer,
        meetings: meetingsSlice.reducer,
        files: filesSlice.reducer,
        notes: notesSlice.reducer,
        templates: templatesSlice.reducer,
        forms: formsSlice.reducer,
        form_fields: formsFieldsSlice.reducer,
        form_responses: formResponsesSlice.reducer,
        journeys: journeysSlice.reducer,
        users: usersSlice.reducer,
        users_display: usersDisplaySlice.reducer,
        automation_steps: automationStepsSlice.reducer,
        enduser_observations: enduserObservationsSlice.reducer,
        forum_posts: forumPostsSlice.reducer,
        forums: forumsSlice.reducer,
        managed_content_records: managedContentRecoredsSlice.reducer,
        managed_content_record_assignments: managedContentRecoredAssignmentsSlice.reducer,
        post_comments: postCommentsSlice.reducer,
        post_likes: postLikesSlice.reducer,
        comment_likes: commentLikesSlice.reducer,
        integrations: integrationsSlice.reducer,
        organizations: organizationsSlice.reducer,
        calendar_event_RSVPs: calendarEventRSVPsSlice.reducer,
        databases: databasesSlice.reducer,
        database_records: databaseRecordsSlice.reducer,
        portal_customizations: portalCustomizationsSlice.reducer,
        enduser_tasks: enduserTasksSlice.reducer,
        care_plans: carePlansSlice.reducer,
        role_based_access_permissions: roleBasedAccessPermissionsSlice.reducer,
        appointment_booking_pages: appointmentBookingPagesSlice.reducer,
        appointment_locations: appointmentLocationsSlice.reducer,
        products: productsSlice.reducer,
        purchases: purchasesSlice.reducer,
        purchase_credits: purchaseCreditsSlice.reducer,
        phone_calls: phoneCallsSlice.reducer,
        phone_trees: phoneTreesSlice.reducer,
        analytics_frames: analyticsFramesSlice.reducer,
        superbills: superbillsSlice.reducer,
        superbill_providers: superbillProvidersSlice.reducer,
        enduser_profile_views: enduserProfileViewsSlice.reducer,
        enduser_medications: enduserMedicationsSlice.reducer,
        enduser_custom_types: enduserCustomTypesSlice.reducer,
        user_logs: userLogsSlice.reducer,
        table_views: tableViewsSlice.reducer,
        email_sync_denials: emailSyncDenialsSlice.reducer,
        ticket_threads: ticketThreadsSlice.reducer,
        ticket_thread_comments: ticketThreadCommentsSlice.reducer,
        group_mms_conversations: groupMMSConversationsSlice.reducer,
        enduser_orders: enduserOrdersSlice.reducer,
        enduser_encounters: enduserEncountersSlice.reducer,
        vital_configurations: vitalConfigurationsSlice.reducer,
        blocked_phones: blockedPhonesSlice.reducer,
        prescription_routes: prescriptionRoutesSlice.reducer,
        enduser_problems: enduserProblemsSlice.reducer,
        flowchart_notes: flowchartNotesSlice.reducer,
        webhook_logs: webhookLogsSlice.reducer,
        form_groups: formGroupsSlice.reducer,
        portal_brandings: portalBrandingsSlice.reducer,
        message_template_snippets: messageTemplateSnippetsSlice.reducer,
        fax_logs: faxLogsSlice.reducer,
        call_hold_queues: callHoldQueuesSlice.reducer,
        suggested_contacts: suggestedContactsSlice.reducer,
        diagnosis_codes: diagnosisCodesSlice.reducer,
        allergy_codes: allergyCodesSlice.reducer,
        waitlists: waitlistsSlice.reducer,
    },
};
const _store = configureStore(sharedConfig);
export const useResetState = () => {
    const dispatch = useTellescopeDispatch();
    const { reset: resetContext } = React.useContext(FetchContext);
    return () => {
        resetContext(); // resets fetch cache context
        dispatch({ type: RESET_CACHE_TYPE }); // resets Redux state
    };
    // _store.dispatch({ type: RESET_CACHE_TYPE })
};
const useTypedSelector = createTellescopeSelector();
const useTellescopeDispatch = createDispatchHook(TellescopeStoreContext);
export const UserProvider = (props) => (_jsx(WithFetchContext, { children: _jsx(WithDataSync, { children: _jsx(Provider, { store: _store, context: TellescopeStoreContext, children: props.children }) }) }));
export const ExtendedUserProvider = (props) => (_jsx(WithFetchContext, { children: _jsx(Provider, { context: TellescopeStoreContext, store: props.store, children: props.children }) }));
export const EnduserProvider = (props) => (_jsx(WithFetchContext, { children: _jsx(Provider, { store: _store, context: TellescopeStoreContext, children: props.children }) }));
export const ExtendedEnduserProvider = (props) => (_jsx(WithFetchContext, { children: _jsx(Provider, { store: props.store, context: TellescopeStoreContext, children: props.children }) }));
export const INACTIVE_SYNC_INTERVAL_IN_MS = 30000;
export const DEFAULT_SYNC_INTERVAL_IN_MS = 15000;
export const MEDIUM_SYNC_INTERAVL = 10000;
export const FAST_SYNC_INTERVAL = 5000;
export const lastActiveForSync = { at: new Date(0), hasFocus: true };
export const lastDataSync = { current: { numResults: 0, at: new Date(0), from: new Date(0), latency: 0, duration: 0 } };
export const useDataSync____internal = () => {
    const session = useSession();
    const lastFetch = React.useRef(new Date());
    const lastError = React.useRef(0);
    const loadTimings = React.useRef({});
    const loaded = React.useRef({});
    const deleted = React.useRef({});
    const handlers = React.useRef({});
    useEffect(() => {
        try {
            // not compatible with React Native
            if (typeof window === 'undefined') {
                return;
            }
            // typeof-guarded `navigator`, not `global`: webpack 4 polyfilled `global` in the browser, Vite and
            // Rollup do not, and a bare undeclared identifier throws even behind optional chaining. `typeof`
            // works in every runtime (browsers, React Native, Node) without relying on `global` or `globalThis`.
            if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
                return;
            }
            const onMouseMove = () => { lastActiveForSync.at = new Date(); };
            window.addEventListener('mousemove', onMouseMove);
            const onFocus = () => { lastActiveForSync.hasFocus = true; };
            window.addEventListener('focus', onFocus);
            const onBlur = () => { lastActiveForSync.hasFocus = false; };
            window.addEventListener('blur', onBlur);
            return () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('focus', onFocus);
                window.removeEventListener('blur', onBlur);
            };
        }
        catch (err) {
            console.error(err);
        }
    }, []);
    useEffect(() => {
        if (!session.authToken)
            return;
        const i = setInterval(() => {
            const isActive = lastActiveForSync.hasFocus && lastActiveForSync.at.getTime() > (Date.now() - 1000 * 15);
            const pollDurationInMS = Math.min(isActive ? DEFAULT_SYNC_INTERVAL_IN_MS : INACTIVE_SYNC_INTERVAL_IN_MS, ...Object.values(loadTimings.current).filter(v => v > 999));
            const handleLoadedData = () => {
                for (const handler of Object.values(handlers.current)) {
                    try {
                        handler === null || handler === void 0 ? void 0 : handler();
                    }
                    catch (err) {
                        console.error(err);
                    }
                }
            };
            if (lastFetch.current.getTime() + pollDurationInMS > Date.now()) {
                return;
            }
            // 5 second delay when hitting errors intead of immediate retry
            if (lastError.current > Date.now() - 1000 * 5) {
                return;
            }
            // ensure we don't miss updates due to latency
            const from = new Date(lastFetch.current.getTime() - 3000); // large leeway could result in same data being fetched twice, but helps ensure nothing is dropped
            lastFetch.current = new Date(); // update before syncing, not after it returns
            session
                .sync({ from })
                .then(({ results }) => {
                lastDataSync.current = {
                    numResults: results.length, at: lastFetch.current, from,
                    latency: Date.now() - lastFetch.current.getTime(),
                    duration: pollDurationInMS,
                };
                for (const r of results) {
                    if (r.data === 'deleted') {
                        if (!deleted.current[r.modelName]) {
                            deleted.current[r.modelName] = [];
                        }
                        deleted.current[r.modelName].push(r.recordId);
                    }
                    else {
                        if (!loaded.current[r.modelName]) {
                            loaded.current[r.modelName] = [];
                        }
                        try {
                            loaded.current[r.modelName].push(JSON.parse(r.data));
                        }
                        catch (err) {
                            console.error(err);
                        }
                    }
                }
            })
                .then(handleLoadedData)
                .catch(err => {
                console.error('Sync error', err);
                lastFetch.current = from; // don't skip this interval yet
                lastError.current = Date.now();
            });
        }, 1000);
        return () => { clearInterval(i); };
    }, [session]);
    const getLoaded = useCallback((modelName) => loaded.current[modelName] || [], []);
    const getDeleted = useCallback((modelName) => deleted.current[modelName] || [], []);
    const popLoaded = useCallback((modelName) => {
        const toReturn = loaded.current[modelName] || [];
        loaded.current[modelName] = [];
        return toReturn;
    }, []);
    const popDeleted = useCallback((modelName) => {
        const toReturn = deleted.current[modelName] || [];
        deleted.current[modelName] = [];
        return toReturn;
    }, []);
    const setLoadTiming = useCallback((key, loadTimeInMS) => {
        loadTimings.current[key] = loadTimeInMS;
    }, []);
    const setHandler = useCallback((key, handler) => {
        // call handler when initially set in case results were loaded when there was no handler
        if (!handlers.current[key] && handler) {
            try {
                // console.log("handle on add", key)
                handler === null || handler === void 0 ? void 0 : handler();
            }
            catch (err) {
                console.error(err);
            }
        }
        // console.log('setting handler', key)
        handlers.current[key] = handler;
    }, []);
    const removeHandler = useCallback((key, handler) => {
        if (handlers.current[key] !== handler)
            return; // if a handler was overwritten, don't remove it
        // console.log('removing handler', key)
        delete handlers.current[key];
    }, []);
    return {
        setLoadTiming,
        setHandler, removeHandler,
        getLoaded, getDeleted,
        popLoaded, popDeleted,
    };
};
const SyncContext = React.createContext({});
export const WithDataSync = ({ children }) => (_jsx(SyncContext.Provider, { value: useDataSync____internal(), children: children }));
export const useSyncContext = () => useContext(SyncContext);
const DEFAULT_FETCH_LIMIT = 500;
const BULK_READ_DEFAULT_LIMIT = 1000; // 1000 is max
const DONE_LOADING_TOKEN = 'doneLoading';
export const useListStateHook = (modelName, state, session, slice, apiCalls, options) => {
    var _a, _b, _c;
    var _d;
    const { setHandler, popDeleted, popLoaded, removeHandler } = (_d = useSyncContext()) !== null && _d !== void 0 ? _d : {};
    const { loadQuery, findOne, findByIds, addOne, addSome, updateOne, deleteOne } = apiCalls;
    if ((options === null || options === void 0 ? void 0 : options.refetchInMS) !== undefined && options.refetchInMS < 5000) {
        throw new Error("refetchInMS must be greater than 5000");
    }
    const batchRef = useRef({
        fetching: false,
        ids: [],
        nextBatch: [],
    });
    const dispatch = useTellescopeDispatch();
    const { didFetch, setFetched, getLastId, setLastId, getLastDate, setLastDate } = useContext(FetchContext);
    const now = new Date();
    const recentlyCreatedFetch = useRef(getLastDate(`${modelName}-recentlyCreatedFetch`) || now);
    if (now.getTime() === recentlyCreatedFetch.current.getTime()) {
        setLastDate(`${modelName}-recentlyCreatedFetch`, now);
    }
    const recentlyUpdatedFetch = useRef(getLastDate(`${modelName}-recentlyUpdatedFetch`) || now);
    if (now.getTime() === recentlyUpdatedFetch.current.getTime()) {
        setLastDate(`${modelName}-recentlyUpdatedFetch`, now);
    }
    const addLocalElement = useCallback((e, o) => {
        var _a;
        dispatch(slice.actions.add({ value: e, options: o }));
        (_a = options === null || options === void 0 ? void 0 : options.onAdd) === null || _a === void 0 ? void 0 : _a.call(options, [e]);
        return e;
    }, [dispatch, options, slice]);
    const addLocalElements = useCallback((es, o) => {
        var _a;
        dispatch(slice.actions.addSome({ value: es, options: o }));
        (_a = options === null || options === void 0 ? void 0 : options.onAdd) === null || _a === void 0 ? void 0 : _a.call(options, es);
        return es;
    }, [dispatch, options, slice]);
    const createElement = useCallback(async (e, options) => {
        if (!addOne)
            throw new Error(`Add element by API is not supported`);
        return addLocalElement(await addOne(e), options);
    }, [addLocalElement, addOne]);
    const createElements = useCallback(async (es, options) => {
        if (!addSome)
            throw new Error(`Add elements by API is not supported`);
        const { created, errors } = await addSome(es);
        if (errors.length) {
            console.error(errors);
        }
        return addLocalElements(created, options);
    }, [addLocalElements, addSome]);
    const updateLocalElement = useCallback((id, updates) => {
        var _a;
        dispatch(slice.actions.update({ value: { id, updates } }));
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, [{ id, ...updates }]);
    }, [dispatch, options, slice]);
    const updateLocalElements = useCallback((updates) => {
        var _a;
        dispatch(slice.actions.updateSome({ value: updates }));
        const updated = [];
        for (const id in updates) {
            updated.push({ id, ...updates[id] });
        }
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, updated);
    }, [dispatch, options, slice]);
    const modifyLocalElements = useCallback((filter, modifier) => {
        dispatch(slice.actions.modifyElements({ value: { filter, modifier } }));
    }, [dispatch, options, slice]);
    const replaceLocalElement = useCallback((id, updated) => {
        var _a;
        dispatch(slice.actions.replace({ value: { id, updated } }));
        (_a = options === null || options === void 0 ? void 0 : options.onUpdate) === null || _a === void 0 ? void 0 : _a.call(options, [{ ...updated, id }]);
        return updated;
    }, [dispatch, options, slice]);
    const updateElement = useCallback(async (id, e, o, _overrideUnique) => {
        if (!updateOne)
            throw new Error(`Update element by API is not supported`);
        return replaceLocalElement(id, await updateOne(id, e, o, _overrideUnique)); // API returns updated model, avoids needing to merge object fields client-side, so just replace
    }, [replaceLocalElement, updateOne]);
    const removeLocalElement = useCallback(id => {
        var _a;
        dispatch(slice.actions.remove({ value: { id } }));
        (_a = options === null || options === void 0 ? void 0 : options.onDelete) === null || _a === void 0 ? void 0 : _a.call(options, [id]);
    }, [dispatch, options, slice]);
    const removeLocalElements = useCallback(ids => {
        var _a;
        dispatch(slice.actions.removeSome({ value: { ids } }));
        (_a = options === null || options === void 0 ? void 0 : options.onDelete) === null || _a === void 0 ? void 0 : _a.call(options, ids);
    }, [dispatch, options, slice]);
    const removeElement = useCallback(async (id) => {
        if (!deleteOne)
            throw new Error(`Add element by API is not supported`);
        await deleteOne(id);
        removeLocalElement(id);
    }, [removeLocalElement, deleteOne]);
    useEffect(() => {
        // context not provided
        if (!setHandler)
            return;
        const handler = () => {
            if (state.status !== LoadingStatus.Loaded)
                return;
            const deleted = popDeleted(modelName);
            const loaded = popLoaded(modelName);
            if (deleted === null || deleted === void 0 ? void 0 : deleted.length) {
                removeLocalElements(deleted);
            }
            if (loaded === null || loaded === void 0 ? void 0 : loaded.length) {
                addLocalElements(loaded, { replaceIfMatch: true });
            }
        };
        setHandler(modelName, handler);
        return () => { removeHandler(modelName, handler); };
    }, [modelName, state.status, setHandler, removeHandler, addLocalElements, removeLocalElements, popDeleted, popLoaded]);
    const findById = useCallback((id, options) => {
        if (!id)
            return undefined;
        const value = (state.status === LoadingStatus.Loaded
            ? state.value.find(v => v.id.toString() === id.toString())
            : undefined);
        if (didFetch('recordNotFound' + modelName + id)
            && !value // if value is added after an initial failure to find, or an error happened on refresh, make sure we don't return null
        ) {
            return null;
        }
        // prevent frequent refetches 
        if (value && (options === null || options === void 0 ? void 0 : options.reload) && didFetch('findById' + modelName + id, true))
            return value;
        // Handle batch requests separately - always allow queueing for batch
        if (options === null || options === void 0 ? void 0 : options.batch) {
            if (!batchRef.current.nextBatch.includes(id.toString()) && !batchRef.current.ids.includes(id.toString())) {
                if (batchRef.current.fetching) {
                    batchRef.current.nextBatch.push(id.toString()); // fetch in next batch if currently fetching
                }
                else {
                    batchRef.current.ids.push(id.toString());
                }
            }
        }
        else if ((options === null || options === void 0 ? void 0 : options.reload) || (value === undefined && !didFetch('findById' + modelName + id))) {
            setFetched('findById' + modelName + id, true); // prevent multiple API calls
            findOne === null || findOne === void 0 ? void 0 : findOne(id.toString()).then(found => {
                // prevent unnecessary re-renders by calling addLocalElement, when the exact value already exists
                const existingUnchanged = value_is_loaded(state) && state.value.find(v => v.id === id && objects_equivalent(v, found));
                if (existingUnchanged)
                    return;
                addLocalElement(found, { replaceIfMatch: true });
            }).catch(e => {
                setFetched('recordNotFound' + modelName + id, true); // mark record not found for id
                console.error(e);
            });
        }
        return value;
    }, [addLocalElement, findOne, state, modelName, setFetched, didFetch]);
    useEffect(() => {
        if (!findByIds)
            return;
        const i = window.setInterval(() => {
            if (batchRef.current.fetching)
                return; // already fetching
            if (batchRef.current.ids.length === 0)
                return;
            // can only load max of 1000, ensure other ids are included in nextBatch
            if (batchRef.current.ids.length > BULK_READ_DEFAULT_LIMIT) {
                batchRef.current.nextBatch.unshift(...batchRef.current.ids.slice(BULK_READ_DEFAULT_LIMIT));
            }
            batchRef.current.fetching = true;
            const currentBatchIds = batchRef.current.ids.slice(0, BULK_READ_DEFAULT_LIMIT);
            // Filter out IDs that are already loaded to prevent unnecessary fetching
            const idsToFetch = currentBatchIds.filter(id => {
                const alreadyLoaded = state.status === LoadingStatus.Loaded &&
                    state.value.find(v => v.id.toString() === id.toString());
                return !alreadyLoaded;
            });
            // Only make API call if there are actually IDs to fetch
            if (idsToFetch.length === 0) {
                // Mark all IDs as processed even though they were already loaded
                currentBatchIds.forEach(id => {
                    setFetched('findById' + modelName + id, true);
                });
                // Continue to next batch
                batchRef.current.ids = batchRef.current.nextBatch;
                batchRef.current.nextBatch = [];
                batchRef.current.fetching = false;
                return;
            }
            findByIds({
                ids: idsToFetch,
            })
                .then(({ matches }) => {
                var _a;
                if (matches.length) {
                    addLocalElements(matches, { replaceIfMatch: true });
                    (_a = options === null || options === void 0 ? void 0 : options.onBulkRead) === null || _a === void 0 ? void 0 : _a.call(options, matches);
                }
                // Mark all fetched IDs as complete (both successful and failed)
                currentBatchIds.forEach(id => {
                    setFetched('findById' + modelName + id, true);
                });
            })
                .catch(err => {
                console.error(err);
                // Mark failed IDs as not found
                currentBatchIds.forEach(id => {
                    setFetched('recordNotFound' + modelName + id, true);
                });
            })
                .finally(() => {
                // ensure we make progress to prevent looping on an error
                batchRef.current.ids = batchRef.current.nextBatch;
                batchRef.current.nextBatch = [];
                // allow next fetch
                batchRef.current.fetching = false;
            });
        }, 333);
        return () => { clearInterval(i); };
    }, [findByIds, addLocalElements, options === null || options === void 0 ? void 0 : options.onBulkRead, setFetched, modelName]);
    const findByFilter = useCallback((filter, options) => {
        var _a;
        const loadFilter = options === null || options === void 0 ? void 0 : options.loadFilter;
        const queryKey = modelName + JSON.stringify((_a = options === null || options === void 0 ? void 0 : options.loadFilter) !== null && _a !== void 0 ? _a : {});
        const value = (state.status === LoadingStatus.Loaded
            ? state.value.find(filter)
            : undefined);
        // if value is added after an initial failure to find, make sure we return it in instead of null
        if (didFetch('recordNotFound' + queryKey)) { // return null if record not found for id
            return value || null;
        }
        // prevent frequent refetches 
        if (value && (options === null || options === void 0 ? void 0 : options.reload) && didFetch('findOne' + queryKey, true))
            return value;
        if (loadFilter && ((options === null || options === void 0 ? void 0 : options.reload) || (value === undefined && !didFetch('findOne' + queryKey)))) {
            setFetched('findOne' + queryKey, true); // prevent multiple API calls
            findOne === null || findOne === void 0 ? void 0 : findOne(loadFilter).then(found => {
                // prevent unnecessary re-renders by calling addLocalElement, when the exact value already exists
                const existingUnchanged = value_is_loaded(state) && state.value.find(v => filter(v) && objects_equivalent(v, found));
                if (existingUnchanged)
                    return;
                addLocalElement(found, { replaceIfMatch: true });
            }).catch(e => {
                setFetched('recordNotFound' + queryKey, true); // mark record not found for id
                console.error(e);
            });
        }
        return value;
    }, [addLocalElement, findOne, state, modelName, setFetched, didFetch]);
    // make consistent with search function in Webapp search.tsx
    const searchLocalElements = useCallback(query => {
        const matches = [];
        if (state.status !== LoadingStatus.Loaded)
            return matches;
        const queryLC = query.toLowerCase();
        for (const element of state.value) {
            // todo: recursive search matches on array / object fields
            for (const field in element) {
                if (['createdAt', 'updatedAt', 'businessId', 'creator'].includes(field))
                    continue;
                const value = element[field];
                if (field === 'id') {
                    if (value.toString().toLowerCase() === queryLC) {
                        matches.push(element);
                    }
                }
                else if (typeof value === 'string' && value.toLowerCase().includes(queryLC)) {
                    matches.push(element);
                    break;
                }
            }
        }
        return matches;
    }, [state]);
    const filtered = useCallback(filter => {
        if (value_is_loaded(state)) {
            return {
                status: state.status,
                value: state.value.filter(filter)
            };
        }
        return state;
    }, [state]);
    const cantRead = (session.type === 'user' && !((_c = (_b = (_a = session === null || session === void 0 ? void 0 : session.userInfo) === null || _a === void 0 ? void 0 : _a.access) === null || _b === void 0 ? void 0 : _b[modelName]) === null || _c === void 0 ? void 0 : _c.read));
    const load = useCallback((force, loadOptions) => {
        var _a;
        var _b, _c, _d;
        if (cantRead)
            return;
        const _loadFilter = (_b = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.loadFilter) !== null && _b !== void 0 ? _b : options === null || options === void 0 ? void 0 : options.loadFilter;
        const loadFilter = (_loadFilter && object_is_empty(_loadFilter)) ? undefined : _loadFilter;
        const sort = (_c = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.sort) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = (_d = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.sortBy) !== null && _d !== void 0 ? _d : options === null || options === void 0 ? void 0 : options.sortBy;
        const _mdbFilter = (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.mdbFilter) || (options === null || options === void 0 ? void 0 : options.mdbFilter);
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        if (!loadQuery)
            return;
        if ((options === null || options === void 0 ? void 0 : options.dontFetch) && !force)
            return;
        const fetchKey = (mdbFilter || loadFilter || sort || sortBy) ? JSON.stringify({ ...mdbFilter, ...loadFilter, sort, sortBy }) + modelName : modelName;
        if (didFetch(fetchKey, force, options === null || options === void 0 ? void 0 : options.refetchInMS))
            return;
        setFetched(fetchKey, true);
        const limit = (options === null || options === void 0 ? void 0 : options.limit) || DEFAULT_FETCH_LIMIT;
        toLoadedData(() => loadQuery({ mdbFilter, filter: loadFilter, limit, sort, sortBy }), { valueOnError: mdbFilter ? [] : undefined }).then(es => {
            var _a, _b;
            if (es.status === LoadingStatus.Loaded) {
                if (es.value.length < limit && !loadFilter && !mdbFilter) {
                    setFetched('id' + modelName + DONE_LOADING_TOKEN, true);
                }
                else if (es.value.length < limit) {
                    setFetched(fetchKey + DONE_LOADING_TOKEN, true);
                }
                if (es.value.length) { // don't store oldest record from a filter, may skip some pages
                    setLastId(fetchKey, (_b = (_a = es.value[es.value.length - 1]) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString());
                    const createdAt = es.value[es.value.length - 1].createdAt;
                    if (typeof createdAt === 'string' || createdAt instanceof Date) {
                        setLastDate(modelName, new Date(createdAt));
                    }
                }
                dispatch(slice.actions.addSome({ value: es.value, options: { replaceIfMatch: true } }));
            }
            else {
                // don't overwrite previously loaded data when an error occurs on reload
                if (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.reloading) {
                    return console.error(es);
                }
                dispatch(slice.actions.set({ value: es }));
            }
        });
    }, [cantRead, setFetched, didFetch, modelName, options, loadQuery, options === null || options === void 0 ? void 0 : options.dontFetch, dispatch]);
    const getOldestLoadedId = () => getLastId(modelName);
    const setOldestLoadedId = (id) => setLastId(modelName, id);
    const setOldestLoadedDate = (d) => setLastDate(modelName, d);
    const getOldestLoadedDate = () => getLastDate(modelName);
    const reload = useCallback(options => load(true, { ...options, reloading: true }), [load]);
    useEffect(() => {
        if (options === null || options === void 0 ? void 0 : options.unbounceMS) {
            const i = setTimeout(() => load(false), options.unbounceMS);
            return () => { clearTimeout(i); };
        }
        load(false);
    }, [load, options === null || options === void 0 ? void 0 : options.unbounceMS]);
    const doneLoading = useCallback((key = "id") => {
        var _a;
        const unfileteredCase = didFetch(key + modelName + DONE_LOADING_TOKEN);
        if (unfileteredCase)
            return true;
        const sort = options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = options === null || options === void 0 ? void 0 : options.sortBy;
        const _filter = options === null || options === void 0 ? void 0 : options.loadFilter;
        const filter = (_filter && object_is_empty(_filter)) ? undefined : _filter;
        const _mdbFilter = options === null || options === void 0 ? void 0 : options.mdbFilter;
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        const filterKey = ((mdbFilter || filter || sort || sortBy)
            ? JSON.stringify({ ...mdbFilter, ...filter, sort, sortBy }) + modelName
            : modelName);
        if (didFetch(filterKey + DONE_LOADING_TOKEN))
            return true;
        return false;
    }, [didFetch, modelName, options === null || options === void 0 ? void 0 : options.loadFilter, options === null || options === void 0 ? void 0 : options.mdbFilter, options === null || options === void 0 ? void 0 : options.sort, options === null || options === void 0 ? void 0 : options.sortBy]);
    const loadMore = useCallback(async (loadOptions) => {
        var _a, _b;
        var _c, _d, _e, _f;
        const sort = options === null || options === void 0 ? void 0 : options.sort;
        const sortBy = options === null || options === void 0 ? void 0 : options.sortBy;
        const _filter = (_c = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.filter) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.loadFilter;
        const filter = (_filter && object_is_empty(_filter)) ? undefined : _filter;
        const _mdbFilter = (loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.mdbFilter) || (options === null || options === void 0 ? void 0 : options.mdbFilter);
        const mdbFilter = (_mdbFilter && ((_a = _mdbFilter === null || _mdbFilter === void 0 ? void 0 : _mdbFilter.$and) === null || _a === void 0 ? void 0 : _a.length)) ? _mdbFilter : undefined;
        const mdbFilterIsActive = (mdbFilter && ((_b = mdbFilter === null || mdbFilter === void 0 ? void 0 : mdbFilter.$and) === null || _b === void 0 ? void 0 : _b.length));
        const filterKey = ((mdbFilter || filter || sort || sortBy)
            ? JSON.stringify({ ...mdbFilter, ...filter, sort, sortBy }) + modelName
            : modelName);
        const lastId = getLastId(filterKey);
        if (!lastId)
            return;
        if (!loadQuery)
            return;
        if (didFetch(filterKey + 'lastId' + lastId))
            return;
        setFetched(filterKey + 'lastId' + lastId, true);
        // todo: support for updatedAt as well, and more?
        const key = (_d = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.key) !== null && _d !== void 0 ? _d : 'id';
        if (key !== 'id')
            console.warn("Unrecognized key provided");
        const limit = (_f = (_e = loadOptions === null || loadOptions === void 0 ? void 0 : loadOptions.limit) !== null && _e !== void 0 ? _e : options === null || options === void 0 ? void 0 : options.limit) !== null && _f !== void 0 ? _f : DEFAULT_FETCH_LIMIT;
        return toLoadedData(() => loadQuery({
            // lastId: !options?.filter ? oldestRecord?.id?.toString() : undefined,  // don't provide a lastId when there's a filter, filter could include that on its own
            lastId,
            limit,
            filter,
            mdbFilter: mdbFilterIsActive ? mdbFilter : undefined,
        })).then(es => {
            var _a, _b;
            if (es.status === LoadingStatus.Loaded) {
                if (es.value.length < limit && !mdbFilter && (!filter || object_is_empty(filter))) {
                    setFetched(key + modelName + DONE_LOADING_TOKEN, true);
                }
                else if (es.value.length < limit) {
                    setFetched(filterKey + DONE_LOADING_TOKEN, true);
                }
                const newLastId = (_b = (_a = es.value[es.value.length - 1]) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toString();
                if (newLastId) {
                    setLastId(filterKey, newLastId);
                }
                dispatch(slice.actions.addSome({ value: es.value, options: { replaceIfMatch: true, addTo: 'end' } }));
            }
            else if (es.status === LoadingStatus.Error) {
                console.error('error loading more', es.value);
            }
        });
    }, [getLastId, modelName, loadQuery, didFetch, setFetched, options === null || options === void 0 ? void 0 : options.mdbFilter, options === null || options === void 0 ? void 0 : options.loadFilter, options === null || options === void 0 ? void 0 : options.sort, options === null || options === void 0 ? void 0 : options.sortBy, options === null || options === void 0 ? void 0 : options.limit, dispatch]);
    const loadRecentlyCreated = React.useCallback(async () => {
        if (!loadQuery)
            return [];
        const from = recentlyCreatedFetch.current;
        if (from.getTime() + 1000 > Date.now())
            return []; // throttle by 1 sec
        recentlyCreatedFetch.current = new Date();
        setLastDate(`${modelName}-recentlyCreatedFetch`, recentlyCreatedFetch.current);
        try {
            const created = await loadQuery({ from });
            if (created.length === 0)
                return [];
            return addLocalElements(created, { replaceIfMatch: true });
        }
        catch (err) {
            console.error(err);
        }
        return [];
    }, [session.api, modelName, addLocalElements, loadQuery, setLastDate]);
    const loadRecentlyUpdated = React.useCallback(async () => {
        if (!loadQuery)
            return [];
        const fromUpdated = recentlyUpdatedFetch.current;
        if (fromUpdated.getTime() + 1000 > Date.now())
            return []; // throttle by 1 sec
        recentlyUpdatedFetch.current = new Date();
        setLastDate(`${modelName}-recentlyUpdatedFetch`, recentlyUpdatedFetch.current);
        try {
            const created = await loadQuery({ fromUpdated });
            if (created.length === 0)
                return [];
            return addLocalElements(created, { replaceIfMatch: true });
        }
        catch (err) {
            console.error(err);
        }
        return [];
    }, [session.api, modelName, addLocalElements, loadQuery, setLastDate]);
    return [
        state,
        {
            addLocalElement, addLocalElements, replaceLocalElement, modifyLocalElements, searchLocalElements,
            createElement, createElements, updateElement, updateLocalElement, updateLocalElements, findByFilter, findById, removeElement, removeLocalElements,
            reload, loadMore, doneLoading, filtered,
            getOldestLoadedDate, setOldestLoadedDate, setOldestLoadedId, getOldestLoadedId,
            loadRecentlyCreated, loadRecentlyUpdated,
            recentlyCreatedFetch: recentlyCreatedFetch.current,
        }
    ];
};
export const useChatRoomDisplayInfo = (roomId, options = {}) => {
    var _a;
    const session = useResolvedSession();
    const state = useTypedSelector(s => s.chatRoomDisplayInfo);
    const [lookup] = useListStateHook('chat-room-display-info', state, session, chatRoomDisplayInfoslice, {
        loadQuery: async () => {
            const { id, display_info } = await session.api.chat_rooms.display_info({ id: roomId });
            return [{ id, ...display_info }];
        }
    }, { ...options });
    return (value_is_loaded(lookup)
        ? [{ status: LoadingStatus.Loaded, value: (_a = lookup.value.find(v => v.id === roomId)) !== null && _a !== void 0 ? _a : {} }]
        : [{ status: lookup.status, value: {} }]);
};
export const useUserAndEnduserDisplayInfo = () => {
    const [usersLoading] = useUsers();
    const [endusersLoading] = useEndusers();
    const displayInfo = {};
    if (value_is_loaded(usersLoading)) {
        for (const u of usersLoading.value) {
            displayInfo[u.id] = {
                id: u.id,
                avatar: u.avatar,
                fname: u.fname,
                lname: u.lname,
                createdAt: u.createdAt,
                lastActive: new Date(u.lastActive || 0),
                lastLogout: new Date(u.lastLogout || 0),
            };
        }
    }
    if (value_is_loaded(endusersLoading)) {
        for (const u of endusersLoading.value) {
            displayInfo[u.id] = {
                id: u.id,
                avatar: u.avatar,
                fname: u.fname,
                lname: u.lname,
                createdAt: u.createdAt,
                lastActive: new Date(u.lastActive || 0),
                lastLogout: new Date(u.lastLogout || 0),
            };
        }
    }
    return displayInfo;
};
export const useEnduserEligibilityResults = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_eligibility_results', useTypedSelector(s => s.enduser_eligibility_results), session, enduserEligibilityResultsSlice, {
        loadQuery: session.api.enduser_eligibility_results.getSome,
        findOne: session.api.enduser_eligibility_results.getOne,
        findByIds: session.api.enduser_eligibility_results.getByIds,
        addOne: session.api.enduser_eligibility_results.createOne,
        addSome: session.api.enduser_eligibility_results.createSome,
        deleteOne: session.api.enduser_eligibility_results.deleteOne,
        updateOne: session.api.enduser_eligibility_results.updateOne,
    }, {
        ...options,
    });
};
export const useAIConversations = (options = {}) => {
    const session = useSession();
    return useListStateHook('ai_conversations', useTypedSelector(s => s.ai_conversations), session, aiConversationsSlice, {
        loadQuery: session.api.ai_conversations.getSome,
        findOne: session.api.ai_conversations.getOne,
        findByIds: session.api.ai_conversations.getByIds,
        addOne: session.api.ai_conversations.createOne,
        addSome: session.api.ai_conversations.createSome,
        deleteOne: session.api.ai_conversations.deleteOne,
        updateOne: session.api.ai_conversations.updateOne,
    }, {
        ...options,
    });
};
export const useSuggestedContacts = (options = {}) => {
    const session = useSession();
    return useListStateHook('suggested_contacts', useTypedSelector(s => s.suggested_contacts), session, suggestedContactsSlice, {
        loadQuery: session.api.suggested_contacts.getSome,
        findOne: session.api.suggested_contacts.getOne,
        findByIds: session.api.suggested_contacts.getByIds,
        addOne: session.api.suggested_contacts.createOne,
        addSome: session.api.suggested_contacts.createSome,
        deleteOne: session.api.suggested_contacts.deleteOne,
        updateOne: session.api.suggested_contacts.updateOne,
    }, {
        ...options,
    });
};
export const useFaxLogs = (options = {}) => {
    const session = useSession();
    return useListStateHook('fax_logs', useTypedSelector(s => s.fax_logs), session, faxLogsSlice, {
        loadQuery: session.api.fax_logs.getSome,
        findOne: session.api.fax_logs.getOne,
        findByIds: session.api.fax_logs.getByIds,
        addOne: session.api.fax_logs.createOne,
        addSome: session.api.fax_logs.createSome,
        deleteOne: session.api.fax_logs.deleteOne,
        updateOne: session.api.fax_logs.updateOne,
    }, {
        ...options,
    });
};
export const useMessageTemplateSnippets = (options = {}) => {
    const session = useSession();
    return useListStateHook('message_template_snippets', useTypedSelector(s => s.message_template_snippets), session, messageTemplateSnippetsSlice, {
        loadQuery: session.api.message_template_snippets.getSome,
        findOne: session.api.message_template_snippets.getOne,
        findByIds: session.api.message_template_snippets.getByIds,
        addOne: session.api.message_template_snippets.createOne,
        addSome: session.api.message_template_snippets.createSome,
        deleteOne: session.api.message_template_snippets.deleteOne,
        updateOne: session.api.message_template_snippets.updateOne,
    }, {
        ...options,
    });
};
export const usePortalBrandings = (options = {}) => {
    const session = useSession();
    return useListStateHook('portal_brandings', useTypedSelector(s => s.portal_brandings), session, portalBrandingsSlice, {
        loadQuery: session.api.portal_brandings.getSome,
        findOne: session.api.portal_brandings.getOne,
        findByIds: session.api.portal_brandings.getByIds,
        addOne: session.api.portal_brandings.createOne,
        addSome: session.api.portal_brandings.createSome,
        deleteOne: session.api.portal_brandings.deleteOne,
        updateOne: session.api.portal_brandings.updateOne,
    }, {
        ...options,
    });
};
export const useAllergyCodes = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('allergy_codes', useTypedSelector(s => s.allergy_codes), session, allergyCodesSlice, {
        loadQuery: session.api.allergy_codes.getSome,
        findOne: session.api.allergy_codes.getOne,
        findByIds: session.api.allergy_codes.getByIds,
        addOne: session.api.allergy_codes.createOne,
        addSome: session.api.allergy_codes.createSome,
        deleteOne: session.api.allergy_codes.deleteOne,
        updateOne: session.api.allergy_codes.updateOne,
    }, {
        ...options,
    });
};
export const useDiagnosisCodes = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('diagnosis_codes', useTypedSelector(s => s.diagnosis_codes), session, diagnosisCodesSlice, {
        loadQuery: session.api.diagnosis_codes.getSome,
        findOne: session.api.diagnosis_codes.getOne,
        findByIds: session.api.diagnosis_codes.getByIds,
        addOne: session.api.diagnosis_codes.createOne,
        addSome: session.api.diagnosis_codes.createSome,
        deleteOne: session.api.diagnosis_codes.deleteOne,
        updateOne: session.api.diagnosis_codes.updateOne,
    }, {
        ...options,
    });
};
export const useEnduserProblems = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_problems', useTypedSelector(s => s.enduser_problems), session, enduserProblemsSlice, {
        loadQuery: session.api.enduser_problems.getSome,
        findOne: session.api.enduser_problems.getOne,
        findByIds: session.api.enduser_problems.getByIds,
        addOne: session.api.enduser_problems.createOne,
        addSome: session.api.enduser_problems.createSome,
        deleteOne: session.api.enduser_problems.deleteOne,
        updateOne: session.api.enduser_problems.updateOne,
    }, {
        ...options,
    });
};
export const useEnduserMedications = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_medications', useTypedSelector(s => s.enduser_medications), session, enduserMedicationsSlice, {
        loadQuery: session.api.enduser_medications.getSome,
        findOne: session.api.enduser_medications.getOne,
        findByIds: session.api.enduser_medications.getByIds,
        addOne: session.api.enduser_medications.createOne,
        addSome: session.api.enduser_medications.createSome,
        deleteOne: session.api.enduser_medications.deleteOne,
        updateOne: session.api.enduser_medications.updateOne,
    }, {
        ...options,
    });
};
export const useEnduserOrders = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_orders', useTypedSelector(s => s.enduser_orders), session, enduserOrdersSlice, {
        loadQuery: session.api.enduser_orders.getSome,
        findOne: session.api.enduser_orders.getOne,
        findByIds: session.api.enduser_orders.getByIds,
        addOne: session.api.enduser_orders.createOne,
        addSome: session.api.enduser_orders.createSome,
        deleteOne: session.api.enduser_orders.deleteOne,
        updateOne: session.api.enduser_orders.updateOne,
    }, { ...options });
};
export const useIntegrationLogs = (options = {}) => {
    const session = useSession();
    return useListStateHook('integration_logs', useTypedSelector(s => s.integration_logs), session, integrationLogsSlice, {
        loadQuery: session.api.integration_logs.getSome,
        findOne: session.api.integration_logs.getOne,
        findByIds: session.api.integration_logs.getByIds,
        addOne: session.api.integration_logs.createOne,
        addSome: session.api.integration_logs.createSome,
        deleteOne: session.api.integration_logs.deleteOne,
        updateOne: session.api.integration_logs.updateOne,
    }, { ...options });
};
export const useOrganizationPayments = (options = {}) => {
    const session = useSession();
    return useListStateHook('organization_payments', useTypedSelector(s => s.organization_payments), session, organizationPaymentsSlice, {
        loadQuery: session.api.organization_payments.getSome,
        findOne: session.api.organization_payments.getOne,
        findByIds: session.api.organization_payments.getByIds,
        // Read-only collection - no create, update, delete
    }, { ...options });
};
export const useWebhookLogs = (options = {}) => {
    const session = useSession();
    return useListStateHook('webhook_logs', useTypedSelector(s => s.webhook_logs), session, webhookLogsSlice, {
        loadQuery: session.api.webhook_logs.getSome,
        findOne: session.api.webhook_logs.getOne,
        findByIds: session.api.webhook_logs.getByIds,
        addOne: session.api.webhook_logs.createOne,
        addSome: session.api.webhook_logs.createSome,
        deleteOne: session.api.webhook_logs.deleteOne,
        updateOne: session.api.webhook_logs.updateOne,
    }, { ...options });
};
export const useFormGroups = (options = {}) => {
    const session = useSession();
    return useListStateHook('form_groups', useTypedSelector(s => s.form_groups), session, formGroupsSlice, {
        loadQuery: session.api.form_groups.getSome,
        findOne: session.api.form_groups.getOne,
        findByIds: session.api.form_groups.getByIds,
        addOne: session.api.form_groups.createOne,
        addSome: session.api.form_groups.createSome,
        deleteOne: session.api.form_groups.deleteOne,
        updateOne: session.api.form_groups.updateOne,
    }, { ...options });
};
export const useFlowchartNotes = (options = {}) => {
    const session = useSession();
    return useListStateHook('flowchart_notes', useTypedSelector(s => s.flowchart_notes), session, flowchartNotesSlice, {
        loadQuery: session.api.flowchart_notes.getSome,
        findOne: session.api.flowchart_notes.getOne,
        findByIds: session.api.flowchart_notes.getByIds,
        addOne: session.api.flowchart_notes.createOne,
        addSome: session.api.flowchart_notes.createSome,
        deleteOne: session.api.flowchart_notes.deleteOne,
        updateOne: session.api.flowchart_notes.updateOne,
    }, { ...options });
};
export const useEnduserEncounters = (options = {}) => {
    const session = useSession();
    return useListStateHook('enduser_encounters', useTypedSelector(s => s.enduser_encounters), session, enduserEncountersSlice, {
        loadQuery: session.api.enduser_encounters.getSome,
        findOne: session.api.enduser_encounters.getOne,
        findByIds: session.api.enduser_encounters.getByIds,
        addOne: session.api.enduser_encounters.createOne,
        addSome: session.api.enduser_encounters.createSome,
        deleteOne: session.api.enduser_encounters.deleteOne,
        updateOne: session.api.enduser_encounters.updateOne,
    }, { ...options });
};
export const useVitalConfigurations = (options = {}) => {
    const session = useSession();
    return useListStateHook('vital_configurations', useTypedSelector(s => s.vital_configurations), session, vitalConfigurationsSlice, {
        loadQuery: session.api.vital_configurations.getSome,
        findOne: session.api.vital_configurations.getOne,
        findByIds: session.api.vital_configurations.getByIds,
        addOne: session.api.vital_configurations.createOne,
        addSome: session.api.vital_configurations.createSome,
        deleteOne: session.api.vital_configurations.deleteOne,
        updateOne: session.api.vital_configurations.updateOne,
    }, { ...options });
};
export const useCalendarEvents = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('calendar_events', useTypedSelector(s => s.calendar_events), session, calendarEventsSlice, {
        loadQuery: session.api.calendar_events.getSome,
        findOne: session.api.calendar_events.getOne,
        findByIds: session.api.calendar_events.getByIds,
        addOne: session.api.calendar_events.createOne,
        addSome: session.api.calendar_events.createSome,
        deleteOne: session.api.calendar_events.deleteOne,
        updateOne: session.api.calendar_events.updateOne,
    }, {
        ...options,
    });
};
export const useEngagementEvents = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('engagement_events', useTypedSelector(s => s.engagement_events), session, engagementEventsSlice, {
        loadQuery: session.api.engagement_events.getSome,
        findOne: session.api.engagement_events.getOne,
        findByIds: session.api.engagement_events.getByIds,
        addOne: session.api.engagement_events.createOne,
        addSome: session.api.engagement_events.createSome,
        deleteOne: session.api.engagement_events.deleteOne,
        updateOne: session.api.engagement_events.updateOne,
    }, {
        ...options,
    });
};
export const useGroupMMSConversations = (options = {}) => {
    const session = useSession();
    return useListStateHook('group_mms_conversations', useTypedSelector(s => s.group_mms_conversations), session, groupMMSConversationsSlice, {
        loadQuery: session.api.group_mms_conversations.getSome,
        findOne: session.api.group_mms_conversations.getOne,
        findByIds: session.api.group_mms_conversations.getByIds,
        addOne: session.api.group_mms_conversations.createOne,
        addSome: session.api.group_mms_conversations.createSome,
        deleteOne: session.api.group_mms_conversations.deleteOne,
        updateOne: session.api.group_mms_conversations.updateOne,
    }, {
        ...options,
    });
};
export const useEnduserProfileViews = (options = {}) => {
    const session = useSession();
    return useListStateHook('enduser_profile_views', useTypedSelector(s => s.enduser_profile_views), session, enduserProfileViewsSlice, {
        loadQuery: session.api.enduser_profile_views.getSome,
        findOne: session.api.enduser_profile_views.getOne,
        findByIds: session.api.enduser_profile_views.getByIds,
        addOne: session.api.enduser_profile_views.createOne,
        addSome: session.api.enduser_profile_views.createSome,
        deleteOne: session.api.enduser_profile_views.deleteOne,
        updateOne: session.api.enduser_profile_views.updateOne,
    }, {
        ...options,
    });
};
export const useCallHoldQueues = (options = {}) => {
    const session = useSession();
    return useListStateHook('call_hold_queues', useTypedSelector(s => s.call_hold_queues), session, callHoldQueuesSlice, {
        loadQuery: session.api.call_hold_queues.getSome,
        findOne: session.api.call_hold_queues.getOne,
        findByIds: session.api.call_hold_queues.getByIds,
        addOne: session.api.call_hold_queues.createOne,
        addSome: session.api.call_hold_queues.createSome,
        deleteOne: session.api.call_hold_queues.deleteOne,
        updateOne: session.api.call_hold_queues.updateOne,
    }, {
        ...options,
    });
};
export const useTicketQueues = (options = {}) => {
    const session = useSession();
    return useListStateHook('ticket_queues', useTypedSelector(s => s.ticket_queues), session, ticketQueuesSlice, {
        loadQuery: session.api.ticket_queues.getSome,
        findOne: session.api.ticket_queues.getOne,
        findByIds: session.api.ticket_queues.getByIds,
        addOne: session.api.ticket_queues.createOne,
        addSome: session.api.ticket_queues.createSome,
        deleteOne: session.api.ticket_queues.deleteOne,
        updateOne: session.api.ticket_queues.updateOne,
    }, {
        ...options,
    });
};
export const useTicketTemplates = (options = {}) => {
    const session = useSession();
    return useListStateHook('ticket_templates', useTypedSelector(s => s.ticket_templates), session, ticketTemplatesSlice, {
        loadQuery: session.api.ticket_templates.getSome,
        findOne: session.api.ticket_templates.getOne,
        findByIds: session.api.ticket_templates.getByIds,
        addOne: session.api.ticket_templates.createOne,
        addSome: session.api.ticket_templates.createSome,
        deleteOne: session.api.ticket_templates.deleteOne,
        updateOne: session.api.ticket_templates.updateOne,
    }, {
        ...options,
    });
};
export const useConfigurations = (options = {}) => {
    const session = useSession();
    return useListStateHook('configurations', useTypedSelector(s => s.configurations), session, configurationsSlice, {
        loadQuery: session.api.configurations.getSome,
        findOne: session.api.configurations.getOne,
        findByIds: session.api.configurations.getByIds,
        addOne: session.api.configurations.createOne,
        addSome: session.api.configurations.createSome,
        deleteOne: session.api.configurations.deleteOne,
        updateOne: session.api.configurations.updateOne,
    }, {
        ...options,
    });
};
export const usePhoneTrees = (options = {}) => {
    const session = useSession();
    return useListStateHook('phone_trees', useTypedSelector(s => s.phone_trees), session, phoneTreesSlice, {
        loadQuery: session.api.phone_trees.getSome,
        findOne: session.api.phone_trees.getOne,
        findByIds: session.api.phone_trees.getByIds,
        addOne: session.api.phone_trees.createOne,
        addSome: session.api.phone_trees.createSome,
        deleteOne: session.api.phone_trees.deleteOne,
        updateOne: session.api.phone_trees.updateOne,
    }, {
        ...options,
    });
};
export const useAutomationTriggers = (options = {}) => {
    const session = useSession();
    return useListStateHook('automation_triggers', useTypedSelector(s => s.automation_triggers), session, automationTriggersSlice, {
        loadQuery: session.api.automation_triggers.getSome,
        findOne: session.api.automation_triggers.getOne,
        findByIds: session.api.automation_triggers.getByIds,
        addOne: session.api.automation_triggers.createOne,
        addSome: session.api.automation_triggers.createSome,
        deleteOne: session.api.automation_triggers.deleteOne,
        updateOne: session.api.automation_triggers.updateOne,
    }, {
        ...options,
    });
};
export const useAutomatedActions = (options = {}) => {
    const session = useSession();
    return useListStateHook('automated_actions', useTypedSelector(s => s.automated_actions), session, automatedActionsSlice, {
        loadQuery: session.api.automated_actions.getSome,
        findOne: session.api.automated_actions.getOne,
        findByIds: session.api.automated_actions.getByIds,
        addOne: session.api.automated_actions.createOne,
        addSome: session.api.automated_actions.createSome,
        deleteOne: session.api.automated_actions.deleteOne,
        updateOne: session.api.automated_actions.updateOne,
    }, {
        ...options,
    });
};
export const useEmails = (options = {}) => {
    const session = useSession(); // endusers cannot send emails for now
    return useListStateHook('emails', useTypedSelector(s => s.emails), session, emailsSlice, {
        loadQuery: session.api.emails.getSome,
        findOne: session.api.emails.getOne,
        findByIds: session.api.emails.getByIds,
        addOne: session.api.emails.createOne,
        addSome: session.api.emails.createSome,
        deleteOne: session.api.emails.deleteOne,
        updateOne: session.api.emails.updateOne,
    }, {
        ...options,
    });
};
export const useSmsMessages = (options = {}) => {
    const session = useSession(); // endusers cannot send sms messages for now
    return useListStateHook('sms_messages', useTypedSelector(s => s.sms_messages), session, smsMessagesSlice, {
        loadQuery: session.api.sms_messages.getSome,
        findOne: session.api.sms_messages.getOne,
        findByIds: session.api.sms_messages.getByIds,
        addOne: session.api.sms_messages.createOne,
        addSome: session.api.sms_messages.createSome,
        deleteOne: session.api.sms_messages.deleteOne,
        updateOne: session.api.sms_messages.updateOne,
    }, {
        ...options,
    });
};
export const useNotifications = (options = {}) => {
    const session = useSession(); // endusers do not have notifications
    return useListStateHook('user_notifications', useTypedSelector(s => s.user_notifications), session, userNotifcationsSlice, {
        loadQuery: session.api.user_notifications.getSome,
        findOne: session.api.user_notifications.getOne,
        findByIds: session.api.user_notifications.getByIds,
        addOne: session.api.user_notifications.createOne,
        addSome: session.api.user_notifications.createSome,
        deleteOne: session.api.user_notifications.deleteOne,
        updateOne: session.api.user_notifications.updateOne,
    }, {
        ...options,
    });
};
export const useUserLogs = (options = {}) => {
    const session = useSession();
    return useListStateHook('user_logs', useTypedSelector(s => s.user_logs), session, userLogsSlice, {
        loadQuery: session.api.user_logs.getSome,
        findOne: session.api.user_logs.getOne,
        findByIds: session.api.user_logs.getByIds,
        addOne: session.api.user_logs.createOne,
        addSome: session.api.user_logs.createSome,
        deleteOne: session.api.user_logs.deleteOne,
        updateOne: session.api.user_logs.updateOne,
    }, {
        ...options,
    });
};
export const useAnalyticsFrames = (options = {}) => {
    const session = useSession();
    return useListStateHook('analytics_frames', useTypedSelector(s => s.analytics_frames), session, analyticsFramesSlice, {
        loadQuery: session.api.analytics_frames.getSome,
        findOne: session.api.analytics_frames.getOne,
        findByIds: session.api.analytics_frames.getByIds,
        addOne: session.api.analytics_frames.createOne,
        addSome: session.api.analytics_frames.createSome,
        deleteOne: session.api.analytics_frames.deleteOne,
        updateOne: session.api.analytics_frames.updateOne,
    }, {
        ...options,
    });
};
export const useEnduserCustomTypes = (options = {}) => {
    const session = useSession();
    return useListStateHook('enduser_custom_types', useTypedSelector(s => s.enduser_custom_types), session, enduserCustomTypesSlice, {
        loadQuery: session.api.enduser_custom_types.getSome,
        findOne: session.api.enduser_custom_types.getOne,
        findByIds: session.api.enduser_custom_types.getByIds,
        addOne: session.api.enduser_custom_types.createOne,
        addSome: session.api.enduser_custom_types.createSome,
        deleteOne: session.api.enduser_custom_types.deleteOne,
        updateOne: session.api.enduser_custom_types.updateOne,
    }, {
        ...options,
    });
};
export const useChatRooms = (options = {}) => {
    const session = useResolvedSession();
    // const dispatch = useTellescopeDispatch()
    const rooms = useTypedSelector(s => s.chat_rooms);
    // const onUpdate = useCallback((updated: ({ id: string | number } & Partial<ChatRoom>)[]) => {
    //   for (const u of updated) {
    //     // fetch updated display info if enduserIds or userIds have changed
    //     if (!(value_is_loaded(rooms) && rooms.value.find(v => v.id === u.id && v.updatedAt === u.updatedAt))) {
    //       session.api.chat_rooms.display_info({ id: u.id })
    //       .then(({ id, display_info }) => {
    //         dispatch(chatRoomDisplayInfoslice.actions.update({ value: { id, updates: display_info }}))
    //       })
    //       .catch(e => console.error('Error fetching chatRoomDisplayInfo in useChatRooms onUpdate', e))
    //     }
    //   }
    // }, [session, dispatch])
    return useListStateHook('chat_rooms', rooms, session, chatRoomsSlice, {
        loadQuery: session.api.chat_rooms.getSome,
        findOne: session.api.chat_rooms.getOne,
        findByIds: session.api.chat_rooms.getByIds,
        addOne: session.api.chat_rooms.createOne,
        addSome: session.api.chat_rooms.createSome,
        deleteOne: session.api.chat_rooms.deleteOne,
        updateOne: session.api.chat_rooms.updateOne,
    }, {
        // onUpdate, 
        ...options,
    });
};
export const useChats = (roomId, options = {}) => {
    const session = useResolvedSession();
    const state = useTypedSelector(s => s.chats);
    const [_, { updateLocalElement: updateLocalChatRoom }] = useChatRooms();
    // don't rely on socket update for new messages
    const onAdd = useCallback((ms) => {
        var _a;
        if (ms.length === 0)
            return;
        const newest = ms[0];
        updateLocalChatRoom(newest.roomId, {
            recentMessage: newest.message,
            recentSender: (_a = newest.senderId) !== null && _a !== void 0 ? _a : '',
            recentMessageSentAt: Date.now(),
        });
    }, [updateLocalChatRoom]);
    const toReturn = useListStateHook('chats', state, session, chatsSlice, {
        loadQuery: session.api.chats.getSome, // !roomId ? undefined : session.api.chats.getSome,
        findOne: session.api.chats.getOne,
        findByIds: session.api.chats.getByIds,
        addOne: session.api.chats.createOne,
        addSome: session.api.chats.createSome,
        deleteOne: session.api.chats.deleteOne,
        updateOne: session.api.chats.updateOne,
    }, {
        ...options,
        loadFilter: { ...options.loadFilter, roomId },
        // returnFilter: v => (options.returnFilter ?? (v => true))(v) && v.roomId === roomId,
        onAdd,
    });
    if (roomId) {
        return [toReturn[1].filtered(c => c.roomId === roomId), toReturn[1]];
    }
    return toReturn;
};
export const useEndusers = (options = {}) => {
    var _a;
    const session = useResolvedSession();
    return useListStateHook('endusers', useTypedSelector(s => s.endusers), session, endusersSlice, {
        loadQuery: session.api.endusers.getSome,
        findOne: session.api.endusers.getOne,
        findByIds: session.api.endusers.getByIds,
        addOne: session.api.endusers.createOne,
        addSome: session.api.endusers.createSome,
        deleteOne: session.api.endusers.deleteOne,
        updateOne: session.api.endusers.updateOne,
    }, {
        ...options,
        // A patient session may not list patients: the API refuses the request. Everything that reads
        // this hook under a patient session (chat senders, room previews, community posts) goes
        // through here, so this stops the load each of them made on mount. Reading one patient by id
        // still works. A component that waits on this list must not wait under a patient session
        // (UserAndEnduserSelector), and the search inputs call the list directly, not through here.
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : session.type === 'enduser',
    });
};
export const useTimeTracks = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('time_tracks', useTypedSelector(s => s.time_tracks), session, timeTracksSlice, {
        loadQuery: session.api.time_tracks.getSome,
        findOne: session.api.time_tracks.getOne,
        addOne: session.api.time_tracks.createOne,
        deleteOne: session.api.time_tracks.deleteOne,
        updateOne: session.api.time_tracks.updateOne,
    }, { ...options });
};
export const useTickets = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('tickets', useTypedSelector(s => s.tickets), session, ticketsSlice, {
        loadQuery: session.api.tickets.getSome,
        findOne: session.api.tickets.getOne,
        findByIds: session.api.tickets.getByIds,
        addOne: session.api.tickets.createOne,
        addSome: session.api.tickets.createSome,
        deleteOne: session.api.tickets.deleteOne,
        updateOne: session.api.tickets.updateOne,
    }, { ...options });
};
export const useMeetings = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('meetings', useTypedSelector(s => s.meetings), session, meetingsSlice, {
        loadQuery: session.api.meetings.my_meetings,
        findOne: session.api.meetings.getOne,
        findByIds: session.api.meetings.getByIds,
        addOne: session.api.meetings.createOne,
        addSome: session.api.meetings.createSome,
        deleteOne: session.api.meetings.deleteOne,
        updateOne: session.api.meetings.updateOne,
    }, { ...options });
};
export const useFiles = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('files', useTypedSelector(s => s.files), session, filesSlice, {
        loadQuery: session.api.files.getSome,
        findOne: session.api.files.getOne,
        findByIds: session.api.files.getByIds,
        deleteOne: session.api.files.deleteOne,
        updateOne: session.api.files.updateOne,
    }, { ...options });
};
export const useJourneys = (options = {}) => {
    const session = useSession();
    return useListStateHook('journeys', useTypedSelector(s => s.journeys), session, journeysSlice, {
        loadQuery: session.api.journeys.getSome,
        findOne: session.api.journeys.getOne,
        findByIds: session.api.journeys.getByIds,
        addOne: session.api.journeys.createOne,
        addSome: session.api.journeys.createSome,
        deleteOne: session.api.journeys.deleteOne,
        updateOne: session.api.journeys.updateOne,
    }, { ...options });
};
export const useUsers = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('users', useTypedSelector(s => s.users), session, usersSlice, {
        loadQuery: session.api.users.getSome,
        findOne: session.api.users.getOne,
        findByIds: session.api.users.getByIds,
        addOne: session.api.users.createOne,
        addSome: session.api.users.createSome,
        deleteOne: session.api.users.deleteOne,
        updateOne: session.api.users.updateOne,
    }, { ...options });
};
export const useAutomationSteps = (options = {}) => {
    const session = useSession();
    return useListStateHook('automation_steps', useTypedSelector(s => s.automation_steps), session, automationStepsSlice, {
        loadQuery: session.api.automation_steps.getSome,
        findOne: session.api.automation_steps.getOne,
        findByIds: session.api.automation_steps.getByIds,
        addOne: session.api.automation_steps.createOne,
        addSome: session.api.automation_steps.createSome,
        deleteOne: session.api.automation_steps.deleteOne,
        updateOne: session.api.automation_steps.updateOne,
    }, { ...options });
};
export const useNotes = (options = {}) => {
    const session = useSession();
    return useListStateHook('notes', useTypedSelector(s => s.notes), session, notesSlice, {
        loadQuery: session.api.notes.getSome,
        findOne: session.api.notes.getOne,
        findByIds: session.api.notes.getByIds,
        addOne: session.api.notes.createOne,
        addSome: session.api.notes.createSome,
        deleteOne: session.api.notes.deleteOne,
        updateOne: session.api.notes.updateOne,
    }, { ...options });
};
export const useAvailabilityBlocks = (options = {}) => {
    const session = useSession();
    return useListStateHook('availability_blocks', useTypedSelector(s => s.availability_blocks), session, availabilityBlocksSlice, {
        loadQuery: session.api.availability_blocks.getSome,
        findOne: session.api.availability_blocks.getOne,
        findByIds: session.api.availability_blocks.getByIds,
        addOne: session.api.availability_blocks.createOne,
        addSome: session.api.availability_blocks.createSome,
        deleteOne: session.api.availability_blocks.deleteOne,
        updateOne: session.api.availability_blocks.updateOne,
    }, { ...options });
};
export const useTemplates = (options = {}) => {
    const session = useSession();
    return useListStateHook('templates', useTypedSelector(s => s.templates), session, templatesSlice, {
        loadQuery: session.api.templates.getSome,
        findOne: session.api.templates.getOne,
        findByIds: session.api.templates.getByIds,
        addOne: session.api.templates.createOne,
        addSome: session.api.templates.createSome,
        deleteOne: session.api.templates.deleteOne,
        updateOne: session.api.templates.updateOne,
    }, { ...options });
};
export const useForms = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('forms', useTypedSelector(s => s.forms), session, formsSlice, {
        loadQuery: session.api.forms.getSome,
        findOne: session.api.forms.getOne,
        findByIds: session.api.forms.getByIds,
        addOne: session.api.forms.createOne,
        addSome: session.api.forms.createSome,
        deleteOne: session.api.forms.deleteOne,
        updateOne: session.api.forms.updateOne,
    }, { ...options });
};
export const useFormFields = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('form_fields', useTypedSelector(s => s.form_fields), session, formsFieldsSlice, {
        loadQuery: session.api.form_fields.getSome,
        findOne: session.api.form_fields.getOne,
        findByIds: session.api.form_fields.getByIds,
        addOne: session.api.form_fields.createOne,
        addSome: session.api.form_fields.createSome,
        deleteOne: session.api.form_fields.deleteOne,
        updateOne: session.api.form_fields.updateOne,
    }, { ...options });
};
export const useFormResponses = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('form_responses', useTypedSelector(s => s.form_responses), session, formResponsesSlice, {
        loadQuery: session.api.form_responses.getSome,
        findOne: session.api.form_responses.getOne,
        findByIds: session.api.form_responses.getByIds,
        addOne: session.api.form_responses.createOne,
        addSome: session.api.form_responses.createSome,
        deleteOne: session.api.form_responses.deleteOne,
        updateOne: session.api.form_responses.updateOne,
    }, {
        ...options,
    });
};
/** @deprecated */
export const useUserDisplayInfo = (options = {}) => {
    const session = useEnduserSession();
    const state = useTypedSelector(s => s.users_display);
    return useListStateHook('users', state, session, usersDisplaySlice, {
        loadQuery: session.api.users.display_info,
    }, { ...options });
};
export const useEnduserObservations = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_observations', useTypedSelector(s => s.enduser_observations), session, enduserObservationsSlice, {
        loadQuery: session.api.enduser_observations.getSome,
        findOne: session.api.enduser_observations.getOne,
        findByIds: session.api.enduser_observations.getByIds,
        addOne: session.api.enduser_observations.createOne,
        addSome: session.api.enduser_observations.createSome,
        deleteOne: session.api.enduser_observations.deleteOne,
        updateOne: session.api.enduser_observations.updateOne,
    }, { ...options });
};
export const useManagedContentRecords = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('managed_content_records', useTypedSelector(s => s.managed_content_records), session, managedContentRecoredsSlice, {
        loadQuery: session.api.managed_content_records.getSome,
        findOne: session.api.managed_content_records.getOne,
        findByIds: session.api.managed_content_records.getByIds,
        addOne: session.api.managed_content_records.createOne,
        addSome: session.api.managed_content_records.createSome,
        deleteOne: session.api.managed_content_records.deleteOne,
        updateOne: session.api.managed_content_records.updateOne,
    }, { ...options });
};
export const useManagedContentRecordAssignments = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('managed_content_record_assignments', useTypedSelector(s => s.managed_content_record_assignments), session, managedContentRecoredAssignmentsSlice, {
        loadQuery: session.api.managed_content_record_assignments.getSome,
        findOne: session.api.managed_content_record_assignments.getOne,
        findByIds: session.api.managed_content_record_assignments.getByIds,
        addOne: session.api.managed_content_record_assignments.createOne,
        addSome: session.api.managed_content_record_assignments.createSome,
        deleteOne: session.api.managed_content_record_assignments.deleteOne,
        updateOne: session.api.managed_content_record_assignments.updateOne,
    }, { ...options });
};
export const useForums = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('forums', useTypedSelector(s => s.forums), session, forumsSlice, {
        loadQuery: session.api.forums.getSome,
        findOne: session.api.forums.getOne,
        findByIds: session.api.forums.getByIds,
        addOne: session.api.forums.createOne,
        addSome: session.api.forums.createSome,
        deleteOne: session.api.forums.deleteOne,
        updateOne: session.api.forums.updateOne,
    }, { ...options });
};
export const useForumPosts = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('forum_posts', useTypedSelector(s => s.forum_posts), session, forumPostsSlice, {
        loadQuery: session.api.forum_posts.getSome,
        findOne: session.api.forum_posts.getOne,
        findByIds: session.api.forum_posts.getByIds,
        addOne: session.api.forum_posts.createOne,
        addSome: session.api.forum_posts.createSome,
        deleteOne: session.api.forum_posts.deleteOne,
        updateOne: session.api.forum_posts.updateOne,
    }, { ...options });
};
export const usePostComments = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('post_comments', useTypedSelector(s => s.post_comments), session, postCommentsSlice, {
        loadQuery: session.api.post_comments.getSome,
        findOne: session.api.post_comments.getOne,
        findByIds: session.api.post_comments.getByIds,
        addOne: session.api.post_comments.createOne,
        addSome: session.api.post_comments.createSome,
        deleteOne: session.api.post_comments.deleteOne,
        updateOne: session.api.post_comments.updateOne,
    }, { ...options });
};
export const usePostLikes = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('post_likes', useTypedSelector(s => s.post_likes), session, postLikesSlice, {
        loadQuery: session.api.post_likes.getSome,
        findOne: session.api.post_likes.getOne,
        findByIds: session.api.post_likes.getByIds,
        addOne: session.api.post_likes.createOne,
        addSome: session.api.post_likes.createSome,
        deleteOne: session.api.post_likes.deleteOne,
        updateOne: session.api.post_likes.updateOne,
    }, { ...options });
};
export const useCommentLikes = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('comment_likes', useTypedSelector(s => s.comment_likes), session, commentLikesSlice, {
        loadQuery: session.api.comment_likes.getSome,
        findOne: session.api.comment_likes.getOne,
        findByIds: session.api.comment_likes.getByIds,
        addOne: session.api.comment_likes.createOne,
        addSome: session.api.comment_likes.createSome,
        deleteOne: session.api.comment_likes.deleteOne,
        updateOne: session.api.comment_likes.updateOne,
    }, { ...options });
};
export const useCalendarEventRSVPs = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('calendar_event_RSVPs', useTypedSelector(s => s.calendar_event_RSVPs), session, calendarEventRSVPsSlice, {
        loadQuery: session.api.calendar_event_RSVPs.getSome,
        findOne: session.api.calendar_event_RSVPs.getOne,
        findByIds: session.api.calendar_event_RSVPs.getByIds,
        addOne: session.api.calendar_event_RSVPs.createOne,
        addSome: session.api.calendar_event_RSVPs.createSome,
        deleteOne: session.api.calendar_event_RSVPs.deleteOne,
        updateOne: session.api.calendar_event_RSVPs.updateOne,
    }, { ...options });
};
export const useRoleBasedAccessPermissions = (options = {}) => {
    const session = useSession();
    return useListStateHook('role_based_access_permissions', useTypedSelector(s => s.role_based_access_permissions), session, roleBasedAccessPermissionsSlice, {
        loadQuery: session.api.role_based_access_permissions.getSome,
        findOne: session.api.role_based_access_permissions.getOne,
        findByIds: session.api.role_based_access_permissions.getByIds,
        addOne: session.api.role_based_access_permissions.createOne,
        addSome: session.api.role_based_access_permissions.createSome,
        deleteOne: session.api.role_based_access_permissions.deleteOne,
        updateOne: session.api.role_based_access_permissions.updateOne,
    }, 
    // @ts-ignore
    { ...options });
};
export const useTicketThreads = (options = {}) => {
    var _a;
    const session = useSession();
    return useListStateHook('ticket_threads', useTypedSelector(s => s.ticket_threads), session, ticketThreadsSlice, {
        loadQuery: session.api.ticket_threads.getSome,
        findOne: session.api.ticket_threads.getOne,
        findByIds: session.api.ticket_threads.getByIds,
        addOne: session.api.ticket_threads.createOne,
        addSome: session.api.ticket_threads.createSome,
        deleteOne: session.api.ticket_threads.deleteOne,
        updateOne: session.api.ticket_threads.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !session.userInfo.ticketThreadsEnabled,
    });
};
export const useTicketThreadComments = (options = {}) => {
    var _a;
    const session = useSession();
    return useListStateHook('ticket_thread_comments', useTypedSelector(s => s.ticket_thread_comments), session, ticketThreadCommentsSlice, {
        loadQuery: session.api.ticket_thread_comments.getSome,
        findOne: session.api.ticket_thread_comments.getOne,
        findByIds: session.api.ticket_thread_comments.getByIds,
        addOne: session.api.ticket_thread_comments.createOne,
        addSome: session.api.ticket_thread_comments.createSome,
        deleteOne: session.api.ticket_thread_comments.deleteOne,
        updateOne: session.api.ticket_thread_comments.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !session.userInfo.ticketThreadsEnabled,
    });
};
export const useSuperbills = (options = {}) => {
    const session = useSession();
    return useListStateHook('superbills', useTypedSelector(s => s.superbills), session, superbillsSlice, {
        loadQuery: session.api.superbills.getSome,
        findOne: session.api.superbills.getOne,
        findByIds: session.api.superbills.getByIds,
        addOne: session.api.superbills.createOne,
        addSome: session.api.superbills.createSome,
        deleteOne: session.api.superbills.deleteOne,
        updateOne: session.api.superbills.updateOne,
    }, { ...options });
};
export const useSuperbillProviders = (options = {}) => {
    const session = useSession();
    return useListStateHook('superbill_providers', useTypedSelector(s => s.superbill_providers), session, superbillProvidersSlice, {
        loadQuery: session.api.superbill_providers.getSome,
        findOne: session.api.superbill_providers.getOne,
        findByIds: session.api.superbill_providers.getByIds,
        addOne: session.api.superbill_providers.createOne,
        addSome: session.api.superbill_providers.createSome,
        deleteOne: session.api.superbill_providers.deleteOne,
        updateOne: session.api.superbill_providers.updateOne,
    }, { ...options });
};
export const useTableViews = (options = {}) => {
    const session = useSession();
    return useListStateHook('table_views', useTypedSelector(s => s.table_views), session, tableViewsSlice, {
        loadQuery: session.api.table_views.getSome,
        findOne: session.api.table_views.getOne,
        findByIds: session.api.table_views.getByIds,
        addOne: session.api.table_views.createOne,
        addSome: session.api.table_views.createSome,
        deleteOne: session.api.table_views.deleteOne,
        updateOne: session.api.table_views.updateOne,
    }, { ...options });
};
export const useEmailSyncDenials = (options = {}) => {
    const session = useSession();
    return useListStateHook('email_sync_denials', useTypedSelector(s => s.email_sync_denials), session, emailSyncDenialsSlice, {
        loadQuery: session.api.email_sync_denials.getSome,
        findOne: session.api.email_sync_denials.getOne,
        findByIds: session.api.email_sync_denials.getByIds,
        addOne: session.api.email_sync_denials.createOne,
        addSome: session.api.email_sync_denials.createSome,
        deleteOne: session.api.email_sync_denials.deleteOne,
        updateOne: session.api.email_sync_denials.updateOne,
    }, { ...options });
};
export const usePhoneCalls = (options = {}) => {
    var _a;
    const session = useSession();
    return useListStateHook('phone_calls', useTypedSelector(s => s.phone_calls), session, phoneCallsSlice, {
        loadQuery: session.api.phone_calls.getSome,
        findOne: session.api.phone_calls.getOne,
        findByIds: session.api.phone_calls.getByIds,
        addOne: session.api.phone_calls.createOne,
        addSome: session.api.phone_calls.createSome,
        deleteOne: session.api.phone_calls.deleteOne,
        updateOne: session.api.phone_calls.updateOne,
    }, {
        ...options,
        dontFetch: (_a = options.dontFetch) !== null && _a !== void 0 ? _a : !(session.userInfo.orgTwilioNumber || session.userInfo.twilioNumber)
    });
};
export const useOrganizations = (options = {}) => {
    const session = useSession();
    return useListStateHook('organizations', useTypedSelector(s => s.organizations), session, organizationsSlice, {
        loadQuery: session.api.organizations.getSome,
        findOne: session.api.organizations.getOne,
        findByIds: session.api.organizations.getByIds,
        // addOne: session.api.organizations.createOne,
        // addSome: session.api.organizations.createSome,
        deleteOne: session.api.organizations.deleteOne,
        updateOne: session.api.organizations.updateOne,
    }, { ...options });
};
export const useOrganization = (options = {}) => {
    const session = useResolvedSession();
    const [organizationsLoading, actions] = useOrganizations(options);
    return [
        {
            status: organizationsLoading.status,
            value: (value_is_loaded(organizationsLoading)
                ? organizationsLoading.value.find(o => matches_organization(session.userInfo, o))
                : undefined)
        },
        actions,
    ];
};
export const useIntegrations = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('integrations', useTypedSelector(s => s.integrations), session, integrationsSlice, {
        loadQuery: session.api.integrations.getSome,
        findOne: session.api.integrations.getOne,
        findByIds: session.api.integrations.getByIds,
        addOne: session.api.integrations.createOne,
        addSome: session.api.integrations.createSome,
        deleteOne: session.api.integrations.deleteOne,
        updateOne: session.api.integrations.updateOne,
    }, { ...options });
};
export const useRedactedIntegrations = () => {
    const session = useSession();
    const [loadingState, setLoadingState] = useState({ status: LoadingStatus.Fetching, value: [] });
    const fetchedRef = useRef(false);
    useEffect(() => {
        if (fetchedRef.current)
            return;
        fetchedRef.current = true;
        let cancelled = false;
        session.api.integrations.load_redacted({})
            .then((result) => {
            if (!cancelled)
                setLoadingState({ status: LoadingStatus.Loaded, value: result.integrations });
        })
            .catch((err) => {
            if (!cancelled)
                setLoadingState({ status: LoadingStatus.Error, value: err });
        });
        return () => { cancelled = true; };
    }, [session]);
    const updateIntegration = useCallback(async (id, updates) => {
        const result = await session.api.integrations.update_settings({ id, updates });
        setLoadingState((prev) => {
            if (prev.status !== LoadingStatus.Loaded)
                return prev;
            return {
                ...prev,
                value: prev.value.map((i) => i.id === id ? { ...i, ...result.integration } : i),
            };
        });
    }, [session]);
    return [
        loadingState,
        { updateIntegration },
    ];
};
export const usePortalCustomizations = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('portal_customizations', useTypedSelector(s => s.portal_customizations), session, portalCustomizationsSlice, {
        loadQuery: session.api.portal_customizations.getSome,
        findOne: session.api.portal_customizations.getOne,
        findByIds: session.api.portal_customizations.getByIds,
        addOne: session.api.portal_customizations.createOne,
        addSome: session.api.portal_customizations.createSome,
        deleteOne: session.api.portal_customizations.deleteOne,
        updateOne: session.api.portal_customizations.updateOne,
    }, { ...options });
};
export const useCarePlans = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('care_plans', useTypedSelector(s => s.care_plans), session, carePlansSlice, {
        loadQuery: session.api.care_plans.getSome,
        findOne: session.api.care_plans.getOne,
        findByIds: session.api.care_plans.getByIds,
        addOne: session.api.care_plans.createOne,
        addSome: session.api.care_plans.createSome,
        deleteOne: session.api.care_plans.deleteOne,
        updateOne: session.api.care_plans.updateOne,
    }, { ...options });
};
export const useEnduserTasks = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('enduser_tasks', useTypedSelector(s => s.enduser_tasks), session, enduserTasksSlice, {
        loadQuery: session.api.enduser_tasks.getSome,
        findOne: session.api.enduser_tasks.getOne,
        findByIds: session.api.enduser_tasks.getByIds,
        addOne: session.api.enduser_tasks.createOne,
        addSome: session.api.enduser_tasks.createSome,
        deleteOne: session.api.enduser_tasks.deleteOne,
        updateOne: session.api.enduser_tasks.updateOne,
    }, { ...options });
};
export const useCalendarEventTemplates = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('calendar_event_templates', useTypedSelector(s => s.calendar_event_templates), session, calendarEventTemplatesSlice, {
        loadQuery: session.api.calendar_event_templates.getSome,
        findOne: session.api.calendar_event_templates.getOne,
        findByIds: session.api.calendar_event_templates.getByIds,
        addOne: session.api.calendar_event_templates.createOne,
        addSome: session.api.calendar_event_templates.createSome,
        deleteOne: session.api.calendar_event_templates.deleteOne,
        updateOne: session.api.calendar_event_templates.updateOne,
    }, { ...options });
};
export const useAppointmentBookingPages = (options = {}) => {
    const session = useResolvedSession(); // enduser should be able to load for self-scheduling
    return useListStateHook('appointment_booking_pages', useTypedSelector(s => s.appointment_booking_pages), session, appointmentBookingPagesSlice, {
        loadQuery: session.api.appointment_booking_pages.getSome,
        findOne: session.api.appointment_booking_pages.getOne,
        findByIds: session.api.appointment_booking_pages.getByIds,
        addOne: session.api.appointment_booking_pages.createOne,
        addSome: session.api.appointment_booking_pages.createSome,
        deleteOne: session.api.appointment_booking_pages.deleteOne,
        updateOne: session.api.appointment_booking_pages.updateOne,
    }, { ...options });
};
export const useEnduserViews = (options = {}) => {
    const session = useSession();
    return useListStateHook('enduser_views', useTypedSelector(s => s.enduser_views), session, enduserViewsSlice, {
        loadQuery: session.api.enduser_views.getSome,
        findOne: session.api.enduser_views.getOne,
        findByIds: session.api.enduser_views.getByIds,
        addOne: session.api.enduser_views.createOne,
        addSome: session.api.enduser_views.createSome,
        deleteOne: session.api.enduser_views.deleteOne,
        updateOne: session.api.enduser_views.updateOne,
    }, { ...options });
};
export const useBackgroundErrors = (options = {}) => {
    const session = useSession();
    return useListStateHook('background_errors', useTypedSelector(s => s.background_errors), session, backgroundErrorsSlice, {
        loadQuery: session.api.background_errors.getSome,
        findOne: session.api.background_errors.getOne,
        findByIds: session.api.background_errors.getByIds,
        addOne: session.api.background_errors.createOne,
        addSome: session.api.background_errors.createSome,
        deleteOne: session.api.background_errors.deleteOne,
        updateOne: session.api.background_errors.updateOne,
    }, { ...options });
};
export const useAppointmentLocations = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('appointment_locations', useTypedSelector(s => s.appointment_locations), session, appointmentLocationsSlice, {
        loadQuery: session.api.appointment_locations.getSome,
        findOne: session.api.appointment_locations.getOne,
        findByIds: session.api.appointment_locations.getByIds,
        addOne: session.api.appointment_locations.createOne,
        addSome: session.api.appointment_locations.createSome,
        deleteOne: session.api.appointment_locations.deleteOne,
        updateOne: session.api.appointment_locations.updateOne,
    }, { ...options });
};
export const useDatabases = (options = {}) => {
    const session = useSession();
    return useListStateHook('databases', useTypedSelector(s => s.databases), session, databasesSlice, {
        loadQuery: session.api.databases.getSome,
        findOne: session.api.databases.getOne,
        findByIds: session.api.databases.getByIds,
        addOne: session.api.databases.createOne,
        addSome: session.api.databases.createSome,
        deleteOne: session.api.databases.deleteOne,
        updateOne: session.api.databases.updateOne,
    }, { ...options });
};
export const useDatabaseRecords = (options = {}) => {
    var _a;
    const session = useSession();
    return useListStateHook('database_records', useTypedSelector(s => s.database_records), session, databaseRecordsSlice, {
        loadQuery: (((_a = options.loadFilter) === null || _a === void 0 ? void 0 : _a.databaseId)
            ? session.api.database_records.getSome
            : undefined),
        findOne: session.api.database_records.getOne,
        findByIds: session.api.database_records.getByIds,
        addOne: session.api.database_records.createOne,
        addSome: session.api.database_records.createSome,
        deleteOne: session.api.database_records.deleteOne,
        updateOne: session.api.database_records.updateOne,
    }, { ...options });
};
export const useProducts = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('products', useTypedSelector(s => s.products), session, productsSlice, {
        loadQuery: session.api.products.getSome,
        findOne: session.api.products.getOne,
        findByIds: session.api.products.getByIds,
        addOne: session.api.products.createOne,
        addSome: session.api.products.createSome,
        deleteOne: session.api.products.deleteOne,
        updateOne: session.api.products.updateOne,
    }, {
        ...options,
    });
};
export const usePurchases = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('purchases', useTypedSelector(s => s.purchases), session, purchasesSlice, {
        loadQuery: session.api.purchases.getSome,
        findOne: session.api.purchases.getOne,
        findByIds: session.api.purchases.getByIds,
        addOne: session.api.purchases.createOne,
        addSome: session.api.purchases.createSome,
        deleteOne: session.api.purchases.deleteOne,
        updateOne: session.api.purchases.updateOne,
    }, {
        ...options,
    });
};
export const usePurchaseCredits = (options = {}) => {
    const session = useResolvedSession();
    return useListStateHook('purchase_credits', useTypedSelector(s => s.purchase_credits), session, purchaseCreditsSlice, {
        loadQuery: session.api.purchase_credits.getSome,
        findOne: session.api.purchase_credits.getOne,
        findByIds: session.api.purchase_credits.getByIds,
        addOne: session.api.purchase_credits.createOne,
        addSome: session.api.purchase_credits.createSome,
        deleteOne: session.api.purchase_credits.deleteOne,
        updateOne: session.api.purchase_credits.updateOne,
    }, {
        ...options,
    });
};
export const useBlockedPhones = (options = {}) => {
    const session = useSession();
    return useListStateHook('blocked_phones', useTypedSelector(s => s.blocked_phones), session, blockedPhonesSlice, {
        loadQuery: session.api.blocked_phones.getSome,
        findOne: session.api.blocked_phones.getOne,
        findByIds: session.api.blocked_phones.getByIds,
        addOne: session.api.blocked_phones.createOne,
        addSome: session.api.blocked_phones.createSome,
        deleteOne: session.api.blocked_phones.deleteOne,
        updateOne: session.api.blocked_phones.updateOne,
    }, {
        ...options,
    });
};
export const usePrescriptionRoutes = (options = {}) => {
    const session = useSession();
    return useListStateHook('prescription_routes', useTypedSelector(s => s.prescription_routes), session, prescriptionRoutesSlice, {
        loadQuery: session.api.prescription_routes.getSome,
        findOne: session.api.prescription_routes.getOne,
        findByIds: session.api.prescription_routes.getByIds,
        addOne: session.api.prescription_routes.createOne,
        addSome: session.api.prescription_routes.createSome,
        deleteOne: session.api.prescription_routes.deleteOne,
        updateOne: session.api.prescription_routes.updateOne,
    }, {
        ...options,
    });
};
export const useCalendarEventsForUser = (options = {}) => {
    const session = useSession();
    const loadedRef = useRef({});
    const fetchEvents = React.useCallback(async (calledOptions) => {
        var _a, _b, _c, _d, _e;
        return (await session.api.calendar_events.get_events_for_user({
            userId: (_b = (_a = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.userId) !== null && _a !== void 0 ? _a : options === null || options === void 0 ? void 0 : options.userId) !== null && _b !== void 0 ? _b : session.userInfo.id,
            userIds: calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.userIds,
            limit: (_c = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.limit) !== null && _c !== void 0 ? _c : options === null || options === void 0 ? void 0 : options.limit,
            from: (_e = (_d = calledOptions === null || calledOptions === void 0 ? void 0 : calledOptions.from) !== null && _d !== void 0 ? _d : options === null || options === void 0 ? void 0 : options.from) !== null && _e !== void 0 ? _e : new Date(),
        })).events.filter((e) => e.title !== '[Tellescope Event Placeholder]');
    }, [options, session]);
    const [eventsLoading, { addLocalElements, filtered }] = useCalendarEvents();
    const loadEvents = useCallback(async (options) => {
        const key = JSON.stringify(options !== null && options !== void 0 ? options : {});
        if (loadedRef.current[key])
            return;
        loadedRef.current[key] = Date.now();
        const load = (from) => (console.log('Loading events from', from, 'to', options === null || options === void 0 ? void 0 : options.to),
            fetchEvents({ ...options, from })
                .then(es => addLocalElements(es, { replaceIfMatch: true }))
                .catch(console.error));
        let i = 0;
        let from = options === null || options === void 0 ? void 0 : options.from;
        while (i < 10) {
            i++;
            const loaded = await load(from);
            const to = options === null || options === void 0 ? void 0 : options.to;
            if (!to) {
                break;
            }
            if (!loaded) {
                break;
            }
            if (loaded.length === 0) {
                break;
            }
            if ((options === null || options === void 0 ? void 0 : options.limit) && loaded.length < (options === null || options === void 0 ? void 0 : options.limit)) {
                break;
            }
            // default limit on backend is 500 per user included, so this is a very safe default
            if (!(options === null || options === void 0 ? void 0 : options.limit) && loaded.length < 100) {
                break;
            }
            if (loaded.find(e => new Date(e.startTimeInMS).getTime() > to.getTime())) {
                break;
            }
            // else continue to loop (up to 10 times) until we find events after the to date
            from = new Date(Math.max(...loaded.map(e => e.startTimeInMS)));
        }
    }, [session, loadedRef, fetchEvents, addLocalElements]);
    return [eventsLoading, { loadEvents, filtered }];
};
export const useWaitlists = (options = {}) => {
    const session = useSession();
    return useListStateHook('waitlists', useTypedSelector(s => s.waitlists), session, waitlistsSlice, {
        loadQuery: session.api.waitlists.getSome,
        findOne: session.api.waitlists.getOne,
        findByIds: session.api.waitlists.getByIds,
        addOne: session.api.waitlists.createOne,
        addSome: session.api.waitlists.createSome,
        deleteOne: session.api.waitlists.deleteOne,
        updateOne: session.api.waitlists.updateOne,
    }, {
        ...options,
    });
};
//# sourceMappingURL=state.js.map