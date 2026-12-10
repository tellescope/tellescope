import { Enduser, FormResponse } from "@tellescope/types-client";
import { ImageProps } from "../index";
import { FormResponseAnswerAddress, FormResponseValueAnswer } from "@tellescope/types-models";
export declare const AddressDisplay: ({ value }: {
    value: Required<FormResponseAnswerAddress>['value'];
}) => JSX.Element;
type SnapshotRef = {
    id: string;
    label: string;
};
export declare const HistoricalDataSnapshotDisplay: ({ snapshot }: {
    snapshot: {
        observations?: SnapshotRef[];
        medications?: SnapshotRef[];
        snapshotAt?: string;
    };
}) => JSX.Element;
export declare const ResponseAnswer: ({ formResponse, fieldId, isHTML, answer: a, printing, onImageClick }: {
    answer: FormResponseValueAnswer;
    formResponse: FormResponse;
    fieldId: string;
    printing?: boolean;
    onImageClick?: (args: {
        src: string;
    }) => void;
    isHTML?: boolean;
}) => JSX.Element;
export declare const OrganizationLogo: ({ crossOrigin }: {
    crossOrigin?: ImageProps['crossOrigin'];
}) => JSX.Element | null;
export declare const ResolveOrganizationLogo: ({ logoURL, crossOrigin }: {
    logoURL?: string;
    crossOrigin?: ImageProps['crossOrigin'];
}) => JSX.Element | null;
interface FormResponse_T {
    enduser?: Enduser;
    onClose?: () => void;
    hideHeader?: boolean;
    response: FormResponse;
    id?: string;
    logoURL?: string;
    showAnswerInline?: boolean;
}
export declare const FormResponseView: ({ showAnswerInline, logoURL, enduser, onClose, hideHeader, response, id, printing, onImageClick }: FormResponse_T & {
    printing?: boolean;
    onImageClick?: (args: {
        src: string;
    }) => void;
}) => JSX.Element;
export {};
//# sourceMappingURL=form_responses.d.ts.map