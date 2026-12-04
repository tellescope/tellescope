/// <reference types="react" />
import { ChangeHandler, FormFieldNode } from "./types";
import { DatabaseRecord, Enduser, Form, FormField, FormResponse } from "@tellescope/types-client";
import { FileBlob } from "@tellescope/types-utilities";
import { CompoundFilter, FormCustomization, FormFieldOptionDetails, FormResponseValue, FormResponseValueAnswer, OrganizationTheme, PreviousFormFieldType } from "@tellescope/types-models";
export declare const language_code_for_legacy_form_language: (value?: string) => string;
export type FormDisplayLanguageOption = {
    code: string;
    label: string;
};
export declare const useFormDisplayLanguage: ({ form, initialLanguage, detectBrowserLanguage, fetchTranslations }: {
    form?: (import("@tellescope/types-models").Form & {
        id: string;
        createdAt: Date;
    }) | undefined;
    initialLanguage?: string | undefined;
    detectBrowserLanguage?: boolean | undefined;
    fetchTranslations?: ((configurationId: string, languageCode: string) => Promise<Record<string, string>>) | undefined;
}) => {
    languageCode: string;
    setLanguageCode: import("react").Dispatch<import("react").SetStateAction<string | undefined>>;
    formForDisplay: {
        language: string;
        dynamicTranslations: Record<string, string> | undefined;
        accessTags?: string[] | undefined;
        gtmTag?: string | undefined;
        sendProductNamesToGTM?: boolean | undefined;
        ipAddressCustomField: string;
        archivedAt?: "" | Date | undefined;
        displayTitle?: string | undefined;
        description?: string | undefined;
        customSubject?: string | undefined;
        customGreeting?: string | undefined;
        customSignature?: string | undefined;
        allowPublicURL?: boolean | undefined;
        intakeEmailRequired?: boolean | undefined;
        intakeEmailHidden?: boolean | undefined;
        intakePhone?: "hidden" | "required" | "optional" | undefined;
        intakeDateOfBirth?: "hidden" | "required" | "optional" | undefined;
        intakeState?: "hidden" | "required" | "optional" | undefined;
        intakeGender?: "hidden" | "required" | "optional" | undefined;
        intakeGenderIsSex?: boolean | undefined;
        thanksMessage?: string | undefined;
        htmlThanksMessage?: string | undefined;
        type?: import("@tellescope/types-models").FormType | undefined;
        scoring?: import("@tellescope/types-models").FormScoring[] | undefined;
        realTimeScoring?: boolean | undefined;
        externalId?: string | undefined;
        ga4measurementId?: string | undefined;
        backgroundColor?: string | undefined;
        productIds?: string[] | undefined;
        redirectToBookedAppointmentOnSubmit?: boolean | undefined;
        submitRedirectURL?: string | undefined;
        publicFormIdRedirect?: string | undefined;
        publicShowLanguage?: boolean | undefined;
        publicShowDownload?: boolean | undefined;
        customization?: FormCustomization | undefined;
        disabled?: boolean | undefined;
        disableAutomaticIntegrationPush?: boolean | undefined;
        customTypeIds?: string[] | undefined;
        lockResponsesOnSubmission?: boolean | undefined;
        tags?: string[] | undefined;
        translationConfigurations?: {
            language: string;
            configurationId: string;
        }[] | undefined;
        isNonVisitElationNote?: boolean | undefined;
        elationVisitNotePractitionerIds?: string[] | undefined;
        elationVisitNoteType?: string | undefined;
        elationSkipBlankResponses?: boolean | undefined;
        canvasId?: string | undefined;
        canvasQuestionId?: string | undefined;
        syncToOLH?: boolean | undefined;
        syncToOLHPartnersAPI?: boolean | undefined;
        syncWithResponsesFromFormIds?: string[] | undefined;
        scoresSync?: {
            score: string;
            externalId: string;
        }[] | undefined;
        syncEnduserFieldsToEHR?: boolean | undefined;
        enduserFieldsSync?: {
            field: string;
            externalId: string;
        }[] | undefined;
        syncAnswersAsHtml?: boolean | undefined;
        syncAddressAsPlainText?: boolean | undefined;
        hideAfterUnsubmittedInMS?: number | undefined;
        hideUnsubmittedCreatedAtRange?: import("@tellescope/types-models").DateRange | undefined;
        hideFromCompose?: boolean | undefined;
        hideFromBulkSubmission?: boolean | undefined;
        enduserFieldsToAppendForSync?: string[] | undefined;
        allowPortalSubmission?: boolean | undefined;
        allowPortalSubmissionEnduserCondition?: Record<string, any> | undefined;
        canvasNoteCoding?: Partial<import("@tellescope/types-models").CanvasCoding> | undefined;
        syncToCanvasAsDataImport?: boolean | undefined;
        matchCareTeamTagsForCanvasPractitionerResolution?: import("@tellescope/types-models").ListOfStringsWithQualifier | undefined;
        dontSyncToCanvasOnSubmission?: boolean | undefined;
        dontAssociateCanvasResponsesWithAppointments?: boolean | undefined;
        belugaVisitType?: string | undefined;
        belugaVerificationId?: string | undefined;
        belugaPharmacyMappings?: import("@tellescope/types-models").BelugaPharmacyMapping[] | undefined;
        belugaCombineMatchingPharmacyMappings?: boolean | undefined;
        showByUserTags?: string[] | undefined;
        version?: "v1" | "v2" | undefined;
        mdiCaseOfferings?: {
            offering_id: string;
            conditions?: CompoundFilter<string> | undefined;
        }[] | undefined;
        autoMergeOnSubmission?: boolean | undefined;
        aiSummaryConfiguration?: import("@tellescope/types-models").AISummaryConfiguration | undefined;
        responseAISummaryConfiguration?: import("@tellescope/types-models").AISummaryConfiguration | undefined;
        procedureCodes?: import("@tellescope/types-models").FormResponseProcedureCode[] | undefined;
        diagnosisCodes?: import("@tellescope/types-models").FormResponseDiagnosisCode[] | undefined;
        numFields: number;
        id: string;
        businessId: string;
        updatedAt: Date;
        creator: string;
        organizationIds?: string[] | undefined;
        sharedWithOrganizations?: string[][] | undefined;
        originalId?: string | undefined;
        title: string;
        createdAt: Date;
    } | undefined;
    languageOptions: FormDisplayLanguageOption[];
};
export declare const dateFromOffsetMs: (offsetMs: number) => Date;
export declare const useFlattenedTree: (root?: FormFieldNode) => (import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[];
export declare const useNodeInTree: (root: FormFieldNode, nodeId: string) => FormFieldNode | undefined;
type BasicEdge = {
    source: string;
    target: string;
};
export declare const loopDetected: (edges: (BasicEdge & {
    id: string;
})[], startId: string, endId: string) => boolean;
export declare const default_label_for_compound_logic: (f: CompoundFilter<string>) => string;
export declare const COMPOUND_LOGIC_LABEL_SENTINEL = "___compound___";
export declare const useGraphForFormFields: (fields: FormField[]) => {
    nodes: (import("@tellescope/types-models").FormField & {
        id: string;
        createdAt: Date;
    })[];
    edges: {
        id: string;
        source: string;
        target: string;
        type: PreviousFormFieldType;
        label?: React.ReactNode;
    }[];
};
export declare const useTreeForFormFields: (_fields: FormField[]) => FormFieldNode;
export type NextFieldLogicOptions = {
    urlLogicValue?: string;
    dateOfBirth?: string;
    gender?: string;
    state?: string;
    form?: Form;
    activeResponses?: FormResponseValue[];
};
export declare const getNextField: (activeField: FormFieldNode, currentValue: Response, responses: FormResponseValue[], options?: NextFieldLogicOptions) => import("@tellescope/types-utilities").TreeNode<import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
}> | undefined;
/**
 * The display copy of a field: the raw field, with only its three text strings taken from the
 * templated response produced by useTellescopeForm's templatedResponses memo.
 *
 * Only the text is taken. `response.field` is a snapshot captured once in initializeFields and
 * refreshed only when formId changes, so it can be stale for `options`, `type`, `previousFields`,
 * `flowLogic` and the rest — which is exactly why templatedResponses re-resolves the text from the
 * current `fields` array before templating it. The raw field stays authoritative for everything the
 * renderer uses to navigate, validate or pick an input component.
 *
 * Needed wherever a renderer reaches into the raw `fields` array instead of rendering the hook's
 * templated `activeField`: Question Group children and the single-page field list. Without it,
 * {{form_response.score.*}} and {{enduser.*}} render literally in those two layouts, and dynamic
 * translations do not apply to them.
 */
export declare const field_with_templated_text: (field: FormField, response?: Response) => FormField;
export declare const useListForFormFields: (fields: FormField[], responses: Response[], options?: {
    dateOfBirth?: string;
    urlLogicValue?: string;
    gender?: string;
    form?: Form;
}) => (import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[];
export declare const useLoadTreeForFormFields: (formId: string) => FormFieldNode | undefined;
export declare const useFieldsForForm: (formId?: string) => import("@tellescope/types-utilities").LoadedData<(import("@tellescope/types-models").FormField & {
    id: string;
    createdAt: Date;
})[]>;
export type SubmitStatus = 'uploading-files' | 'submitting' | undefined;
interface UseTellescopeFormOptions {
    enduserId: string;
    accessCode: string;
    automationStepId?: string;
    form?: Form;
    fields: FormField[];
    existingResponses?: (FormResponseValue & {
        isPrepopulatedFromEnduserField?: boolean;
    })[];
    formResponseId?: string;
    isInternalNote?: boolean;
    formTitle?: string;
    customization?: FormCustomization;
    startingFieldId?: string;
    ga4measurementId?: string;
    submitRedirectURL?: string;
    rootResponseId?: string;
    parentResponseId?: string;
    carePlanId?: string;
    calendarEventId?: string;
    context?: string;
    urlLogicValue?: string;
    enduser?: Partial<Enduser>;
    isPublicForm?: boolean;
    dontAutoadvance?: boolean;
    groupId?: string;
    groupInstance?: string;
    groupPosition?: number;
    getEnduserAISummary?: () => string | undefined;
    viewedInLanguage?: string;
    dynamicTranslations?: Record<string, string>;
}
export declare const WithOrganizationTheme: ({ businessId, organizationIds, children }: {
    children: React.ReactNode;
    businessId?: string | undefined;
    organizationIds?: string[] | undefined;
}) => JSX.Element;
export declare const useOrganizationTheme: () => OrganizationTheme;
/** @deprecated Use is_valid_mm_dd_yyyy from @tellescope/validation instead — it validates days-in-month and leap years */
export declare const isDateString: (_s?: string) => boolean;
export type Response = FormResponseValue & {
    touched: boolean;
    includeInSubmit: boolean;
    field: FormField;
};
export type FileResponse = {
    fieldId: string;
    fieldTitle: string;
    blobs?: FileBlob[];
};
export declare const useTellescopeForm: ({ dontAutoadvance, isPublicForm, form, urlLogicValue, customization, carePlanId, calendarEventId, context, ga4measurementId, rootResponseId, parentResponseId, accessCode, existingResponses, automationStepId, enduserId, formResponseId, fields, isInternalNote, formTitle, submitRedirectURL, enduser, groupId, groupInstance, groupPosition, startingFieldId, getEnduserAISummary, viewedInLanguage, dynamicTranslations }: UseTellescopeFormOptions) => {
    enduserId: string;
    formResponseId: string | undefined;
    activeField: FormFieldNode;
    currentValue: {
        fieldTitle: string;
        fieldDescription: string;
        fieldHtmlDescription: string;
        field: {
            title: string;
            description: string;
            htmlDescription: string;
            internalNote?: string | undefined;
            placeholder?: string | undefined;
            isOptional?: boolean | undefined;
            fullZIP?: boolean | undefined;
            headerText?: string | undefined;
            options?: import("@tellescope/types-models").FormFieldOptions | undefined;
            settings?: {
                [key: string]: string | number | boolean | string[];
            } | undefined;
            intakeField?: string | null | undefined;
            flowchartUI?: import("@tellescope/types-models").FlowchartUI | undefined;
            isInGroup?: boolean | undefined;
            externalId?: string | undefined;
            sharedWithEnduser?: boolean | undefined;
            prepopulateFromFields?: boolean | undefined;
            disabledWhenPrepopulated?: boolean | undefined;
            calloutConditions?: import("@tellescope/types-models").FormFieldCalloutCondition[] | undefined;
            mdiImportantValues?: string[] | undefined;
            mdiCriticalValues?: string[] | undefined;
            mdiIgnore?: boolean | undefined;
            feedback?: import("@tellescope/types-models").FormFieldFeedback[] | undefined;
            highlightOnTimeline?: boolean | undefined;
            prepopulateFromDatabase?: {
                databaseId?: string | undefined;
                field?: string | undefined;
                overwrite?: boolean | undefined;
            } | undefined;
            titleFontSize?: number | undefined;
            groupShowCondition: Record<string, any>;
            id: string;
            businessId: string;
            updatedAt: Date;
            creator: string;
            organizationIds?: string[] | undefined;
            sharedWithOrganizations?: string[][] | undefined;
            originalId?: string | undefined;
            formId: string;
            type: import("@tellescope/types-models").FormFieldType;
            previousFields: import("@tellescope/types-models").PreviousFormField[];
            createdAt: Date;
        };
        fieldId: string;
        answer: FormResponseValueAnswer;
        answerIsHTML?: boolean | undefined;
        externalId?: string | undefined;
        sharedWithEnduser?: boolean | undefined;
        isCalledOut?: boolean | undefined;
        disabled?: boolean | undefined;
        isHighlightedOnTimeline?: boolean | undefined;
        computedValueKey?: "Height" | "Weight" | "Date of Birth" | "Gender" | "State" | undefined;
        intakeField?: string | undefined;
        openLoopCodings?: import("@tellescope/types-models").CanvasCoding[] | undefined;
        openLoopValueType?: "decimal" | "integer" | undefined;
        touched: boolean;
        includeInSubmit: boolean;
    } | undefined;
    currentFileValue: FileResponse | undefined;
    getResponsesWithQuestionGroupAnswers: (responsesToSubmit: Response[]) => Response[];
    fields: (import("@tellescope/types-models").FormField & {
        id: string;
        createdAt: Date;
    })[];
    responses: {
        fieldTitle: string;
        fieldDescription: string;
        fieldHtmlDescription: string;
        field: {
            title: string;
            description: string;
            htmlDescription: string;
            internalNote?: string | undefined;
            placeholder?: string | undefined;
            isOptional?: boolean | undefined;
            fullZIP?: boolean | undefined;
            headerText?: string | undefined;
            options?: import("@tellescope/types-models").FormFieldOptions | undefined;
            settings?: {
                [key: string]: string | number | boolean | string[];
            } | undefined;
            intakeField?: string | null | undefined;
            flowchartUI?: import("@tellescope/types-models").FlowchartUI | undefined;
            isInGroup?: boolean | undefined;
            externalId?: string | undefined;
            sharedWithEnduser?: boolean | undefined;
            prepopulateFromFields?: boolean | undefined;
            disabledWhenPrepopulated?: boolean | undefined;
            calloutConditions?: import("@tellescope/types-models").FormFieldCalloutCondition[] | undefined;
            mdiImportantValues?: string[] | undefined;
            mdiCriticalValues?: string[] | undefined;
            mdiIgnore?: boolean | undefined;
            feedback?: import("@tellescope/types-models").FormFieldFeedback[] | undefined;
            highlightOnTimeline?: boolean | undefined;
            prepopulateFromDatabase?: {
                databaseId?: string | undefined;
                field?: string | undefined;
                overwrite?: boolean | undefined;
            } | undefined;
            titleFontSize?: number | undefined;
            groupShowCondition: Record<string, any>;
            id: string;
            businessId: string;
            updatedAt: Date;
            creator: string;
            organizationIds?: string[] | undefined;
            sharedWithOrganizations?: string[][] | undefined;
            originalId?: string | undefined;
            formId: string;
            type: import("@tellescope/types-models").FormFieldType;
            previousFields: import("@tellescope/types-models").PreviousFormField[];
            createdAt: Date;
        };
        fieldId: string;
        answer: FormResponseValueAnswer;
        answerIsHTML?: boolean | undefined;
        externalId?: string | undefined;
        sharedWithEnduser?: boolean | undefined;
        isCalledOut?: boolean | undefined;
        disabled?: boolean | undefined;
        isHighlightedOnTimeline?: boolean | undefined;
        computedValueKey?: "Height" | "Weight" | "Date of Birth" | "Gender" | "State" | undefined;
        intakeField?: string | undefined;
        openLoopCodings?: import("@tellescope/types-models").CanvasCoding[] | undefined;
        openLoopValueType?: "decimal" | "integer" | undefined;
        touched: boolean;
        includeInSubmit: boolean;
    }[];
    selectedFiles: FileResponse[];
    onFieldChange: ChangeHandler<any>;
    onAddFile: (blobs?: FileBlob | FileBlob[], fieldId?: any) => void;
    isNextDisabled: () => boolean;
    isPreviousDisabled: () => boolean;
    goToPreviousField: () => void;
    goToNextField: (answer: FormResponseValue['answer'] | undefined) => void;
    submit: (options?: {
        onPreRedirect?: (() => void) | undefined;
        onFileUploadsDone?: (() => void) | undefined;
        onSuccess?: ((r: FormResponse) => void) | undefined;
        includedFieldIds?: string[] | undefined;
        otherEnduserIds?: string[] | undefined;
        onBulkErrors?: ((errors: {
            enduserId: string;
            message: string;
        }[]) => void) | undefined;
    } | undefined) => Promise<void>;
    showSubmit: boolean;
    submitErrorMessage: string;
    submittingStatus: SubmitStatus;
    validateField: (field: FormField) => any;
    validateResponsesForFields: (_fields?: any) => any;
    validateCurrentField: () => any;
    existingResponses: (FormResponseValue & {
        isPrepopulatedFromEnduserField?: boolean | undefined;
    })[] | undefined;
    repeats: Record<string, string | number>;
    setRepeats: import("react").Dispatch<import("react").SetStateAction<Record<string, string | number>>>;
    currentPageIndex: number;
    getNumberOfRemainingPages: (field?: FormField, explored?: string[]) => number;
    setCustomerId: import("react").Dispatch<import("react").SetStateAction<string | undefined>>;
    customization: FormCustomization | undefined;
    handleDatabaseSelect: (databaseRecords: Pick<DatabaseRecord, "values" | "databaseId">[]) => void;
    logicOptions: NextFieldLogicOptions;
    uploadingFiles: {
        fieldId: string;
    }[];
    setUploadingFiles: import("react").Dispatch<import("react").SetStateAction<{
        fieldId: string;
    }[]>>;
    handleFileUpload: (blob: FileBlob, fieldId: string) => Promise<void>;
    isAutoAdvancing: boolean;
    cancelPendingAutoAdvance: () => void;
    lastNavigationDirectionRef: import("react").MutableRefObject<"forward" | "backward" | null>;
    setBookedAppointmentJoinLink: (link: string) => void;
};
/**
 * Hook for conditional visibility of multiple choice options.
 * Computes visible choices based on showCondition and provides an onChange wrapper
 * that auto-filters hidden choices from selections (event-driven, not useEffect).
 */
export declare const useConditionalChoices: ({ choices, optionDetails, responses, enduser, form, onChange, fieldId, otherString, }: {
    choices?: string[] | undefined;
    optionDetails?: FormFieldOptionDetails[] | undefined;
    responses?: Response[] | undefined;
    enduser?: Partial<import("@tellescope/types-models").Enduser & {
        id: string;
        createdAt: Date;
    }> | undefined;
    form?: (import("@tellescope/types-models").Form & {
        id: string;
        createdAt: Date;
    }) | undefined;
    onChange: (value: string[], fieldId: string) => void;
    fieldId: string;
    otherString: string;
}) => {
    visibleChoices: string[];
    handleChange: (newValue: string[], fieldId: string) => void;
};
export {};
//# sourceMappingURL=hooks.d.ts.map