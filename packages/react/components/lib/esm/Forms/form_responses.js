import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Divider, Grid, Typography } from "@mui/material";
import { form_response_value_to_string, formatted_date, getOrgnizationLogoURL, sanitize_user_html, signature_audit_for_answer, signature_audit_line, user_display_name } from "@tellescope/utilities";
import { DownloadFileIconButton, LabeledIconButton, SecureImage, useEnduserMedications, useEnduserObservations, useOrganization, useResolvedSession, useUsers, value_is_loaded } from "../index";
import CloseIcon from '@mui/icons-material/Close';
import { Image } from "../layout";
const answerStyles = {
    width: '375px',
    borderBottom: '1px solid black',
};
// the submitter's IP and the submission time, recorded by submit_form_response for each signed
// signature answer (staff-only: redacted for patient sessions, so the portal keeps the name-only text)
const SignatureAnswer = ({ formResponse, fieldId, fullName }) => {
    // only while the answer still carries the name typed at submission (see signature_audit_for_answer)
    const audit = signature_audit_for_answer({ audits: formResponse === null || formResponse === void 0 ? void 0 : formResponse.signatureAudits, fieldId, fullName });
    if (!audit)
        return _jsxs("span", { children: ["Electronically signed as ", _jsx("em", { children: fullName })] });
    // signedAt arrives as a JSON string here, which signature_audit_line accepts
    return _jsx("span", { children: signature_audit_line({ fullName, ipAddress: audit.ipAddress, signedAt: audit.signedAt }) });
};
export const AddressDisplay = ({ value }) => (_jsxs(Grid, { container: true, direction: "column", children: [_jsxs(Typography, { sx: { ...answerStyles, mb: 1 }, children: [value.addressLineOne, " ", value.addressLineTwo] }), _jsxs(Typography, { sx: answerStyles, children: [value.city, " ", value.state, ", ", value.zipCode] })] }));
export const HistoricalDataSnapshotDisplay = ({ snapshot }) => {
    const { observations: obsRefs = [], medications: medRefs = [], snapshotAt } = snapshot;
    const [, { findById: findObservation }] = useEnduserObservations({ dontFetch: true });
    const [, { findById: findMedication }] = useEnduserMedications({ dontFetch: true });
    const tdStyle = { padding: '6px 8px' };
    const deletedStyle = { padding: '6px 8px', color: '#999', fontStyle: 'italic' };
    return (_jsxs("div", { style: { marginTop: 10 }, children: [snapshotAt && (_jsxs(Typography, { style: { fontSize: 12, color: '#888', marginBottom: 8 }, children: ["Snapshot taken at ", formatted_date(new Date(snapshotAt))] })), obsRefs.length > 0 && (_jsxs("div", { style: { marginBottom: 15 }, children: [_jsx(Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Observations" }), _jsxs("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [_jsx("th", { style: tdStyle, children: "Date" }), _jsx("th", { style: tdStyle, children: "Type" }), _jsx("th", { style: tdStyle, children: "Value" }), _jsx("th", { style: tdStyle, children: "Category" }), _jsx("th", { style: tdStyle, children: "Status" })] }) }), _jsx("tbody", { children: obsRefs.map((ref, i) => {
                                    const obs = findObservation(ref.id, { batch: true });
                                    if (obs === undefined)
                                        return (_jsx("tr", { style: { borderBottom: '1px solid #eee' }, children: _jsx("td", { colSpan: 5, style: tdStyle, children: "Loading..." }) }, ref.id || i));
                                    if (obs === null)
                                        return (_jsx("tr", { style: { borderBottom: '1px solid #eee' }, children: _jsxs("td", { colSpan: 5, style: deletedStyle, children: [ref.label, " \u2014 Record no longer available"] }) }, ref.id || i));
                                    return (_jsxs("tr", { style: { borderBottom: '1px solid #eee' }, children: [_jsx("td", { style: tdStyle, children: obs.timestamp ? formatted_date(new Date(obs.timestamp)) : '-' }), _jsx("td", { style: tdStyle, children: obs.type || obs.code || '-' }), _jsx("td", { style: tdStyle, children: obs.measurement ? `${obs.measurement.value} ${obs.measurement.unit}` : obs.qualitativeResult || '-' }), _jsx("td", { style: tdStyle, children: obs.category || '-' }), _jsx("td", { style: tdStyle, children: obs.status || '-' })] }, obs.id || i));
                                }) })] })] })), medRefs.length > 0 && (_jsxs("div", { style: { marginBottom: 15 }, children: [_jsx(Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Medications" }), _jsxs("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [_jsx("th", { style: tdStyle, children: "Medication" }), _jsx("th", { style: tdStyle, children: "Dosage" }), _jsx("th", { style: tdStyle, children: "Dispensing" }), _jsx("th", { style: tdStyle, children: "Pharmacy" }), _jsx("th", { style: tdStyle, children: "Prescriber" }), _jsx("th", { style: tdStyle, children: "Date" })] }) }), _jsx("tbody", { children: medRefs.map((ref, i) => {
                                    var _a;
                                    const med = findMedication(ref.id, { batch: true });
                                    if (med === undefined)
                                        return (_jsx("tr", { style: { borderBottom: '1px solid #eee' }, children: _jsx("td", { colSpan: 6, style: tdStyle, children: "Loading..." }) }, ref.id || i));
                                    if (med === null)
                                        return (_jsx("tr", { style: { borderBottom: '1px solid #eee' }, children: _jsxs("td", { colSpan: 6, style: deletedStyle, children: [ref.label, " \u2014 Record no longer available"] }) }, ref.id || i));
                                    return (_jsxs("tr", { style: { borderBottom: '1px solid #eee' }, children: [_jsxs("td", { style: tdStyle, children: [med.title || '-', med.allergyNote ? _jsxs("div", { style: { color: 'red', fontSize: 12 }, children: ["Allergies: ", med.allergyNote] }) : null, med.directions ? _jsxs("div", { style: { color: '#888', fontSize: 12 }, children: ["Directions: ", med.directions] }) : null] }), _jsx("td", { style: tdStyle, children: med.dosage
                                                    ? med.dosage.description
                                                        ? med.dosage.description
                                                        : `${med.dosage.value || ''}${med.dosage.unit ? ` ${med.dosage.unit}` : ''}${med.dosage.quantity ? ` ${med.dosage.quantity} units` : ''}${med.dosage.frequency ? ` ${!isNaN(parseInt(med.dosage.frequency)) ? `${med.dosage.frequency}x ${((_a = med.dosage) === null || _a === void 0 ? void 0 : _a.frequencyDescriptor) ? `Per ${med.dosage.frequencyDescriptor}` : 'daily'}` : med.dosage.frequency}` : ''}`
                                                    : '-' }), _jsx("td", { style: tdStyle, children: med.dispensing ? `${med.dispensing.quantity || ''} ${med.dispensing.unit || ''}`.trim() || '-' : '-' }), _jsx("td", { style: tdStyle, children: med.pharmacyName || med.pharmacyId || '-' }), _jsxs("td", { style: tdStyle, children: [med.prescriberName || '-', med.source ? _jsx("div", { style: { fontStyle: 'italic', fontSize: 12 }, children: med.source }) : null, med.notes ? _jsx("div", { style: { fontSize: 12 }, children: med.notes }) : null] }), _jsx("td", { style: tdStyle, children: formatted_date(new Date(med.startedTakingAt || med.prescribedAt || med.createdAt)) })] }, med.id || i));
                                }) })] })] })), obsRefs.length === 0 && medRefs.length === 0 && (_jsx(Typography, { style: { fontStyle: 'italic', color: '#888' }, children: "No historical data recorded" }))] }));
};
export const ResponseAnswer = ({ formResponse, fieldId, isHTML, answer: a, printing, onImageClick }) => (((isHTML || a.type === 'Rich Text') && typeof a.value === 'string')
    ? _jsx("div", { dangerouslySetInnerHTML: { __html: sanitize_user_html(a.value) } })
    : a.value
        ? (_jsx(Typography, { component: "div", children: (a.type === 'multiple_choice' || a.type === 'Database Select')
                ? (_jsx("div", { children: a.value.map((t, i) => _jsxs("div", { children: [_jsx("input", { type: "checkbox", checked: true }), _jsx("label", { style: { marginLeft: '4px' }, children: a.type === 'Database Select' ? t.text : t })] }, i)) }))
                : (a.value === '_question_group' || a.type === 'Question Group') ? _jsx(_Fragment, {})
                    : a.type === 'ranking'
                        ? _jsx("ol", { style: { margin: 0 }, children: a.value.map((t, i) => _jsx("li", { children: t }, i)) })
                        : a.type === 'file'
                            ? a.value.secureName
                                ? _jsxs(Typography, { children: [!printing
                                            ? _jsx(DownloadFileIconButton, { secureName: a.value.secureName, onDownload: url => window.open(url, '_blank') })
                                            : (_jsx(SecureImage, { secureName: a.value.secureName, onImageClick: onImageClick, style: { maxHeight: 400, maxWidth: 400 }, crossOrigin: "anonymous" })), _jsx("em", { children: a.value.name || 'Attachment' })] })
                                : null // null when optional and omitted
                            : a.type === 'files'
                                ? a.value.map(file => (_jsxs(Typography, { children: [!printing
                                            ? _jsx(DownloadFileIconButton, { secureName: file.secureName, onDownload: url => window.open(url, '_blank') })
                                            : (_jsx(SecureImage, { secureName: file.secureName, style: { maxHeight: 400, maxWidth: 400 } })), _jsx("em", { children: file.name || 'Attachment' })] }, file.secureName)))
                                : a.type === 'signature'
                                    ? _jsx(Typography, { style: answerStyles, children: a.value.signed ? _jsx(SignatureAnswer, { formResponse: formResponse, fieldId: fieldId, fullName: a.value.fullName }) : 'Unsigned' })
                                    : a.type === 'stringLong'
                                        ? (_jsx(Grid, { container: true, direction: "column", children: a.value.split('\n').map((line, i) => (_jsx(Typography, { style: answerStyles, children: line || _jsx("br", {}) }, i))) }))
                                        : (a.type === 'Address' && a.value)
                                            ? _jsx(AddressDisplay, { value: a.value })
                                            : a.type === 'date'
                                                ? _jsxs(Typography, { style: answerStyles, children: [new Date(a.value).toDateString(), " ", new Date(a.value).toTimeString().split(' ')[0]] })
                                                : (a.type === 'Medications' && a.value)
                                                    ? (_jsx(Grid, { container: true, direction: "column", sx: { overflowX: 'auto' }, children: a.value.map((medication, i) => {
                                                            var _a, _b, _c;
                                                            return (_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, direction: "column", children: [_jsx(Grid, { item: true, children: _jsx(Typography, { style: { fontWeight: 'bold' }, children: medication.drugName && medication.drugName !== 'Unknown'
                                                                                    ? medication.drugName
                                                                                    : medication.displayTerm }) }), _jsx(Grid, { item: true, style: { marginLeft: 20 }, children: _jsxs(Typography, { children: [((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.quantity) ? `${medication.dosage.quantity} units` : '', ((_b = medication.dosage) === null || _b === void 0 ? void 0 : _b.frequency)
                                                                                        ? `${((_c = medication.dosage) === null || _c === void 0 ? void 0 : _c.quantity) ? ', ' : ''}${medication.dosage.frequency}x daily`
                                                                                        : ''] }) }), medication.reasonForTaking &&
                                                                            _jsx(Grid, { item: true, style: { marginLeft: 20 }, children: _jsxs(Typography, { children: ["Reason: ", medication.reasonForTaking] }) })] }) }, i));
                                                        }) }))
                                                    : (a.type === 'Emotii') ? (() => {
                                                        var _a;
                                                        if (!a.value)
                                                            return null;
                                                        const scoring = (_a = formResponse === null || formResponse === void 0 ? void 0 : formResponse.emotii) === null || _a === void 0 ? void 0 : _a.find(s => s.id === fieldId);
                                                        if (!scoring)
                                                            return null;
                                                        return (_jsx(_Fragment, { children: [{ label: 'Average', ...scoring.scores.total }, ...scoring.scores.byAnswer].map((s, i) => (_jsxs(Typography, { children: [s.label, ": ", s.score] }))) }));
                                                    })()
                                                        : (a.type === 'Related Contacts' && a.value && a.value.length > 0) ? (_jsx(Grid, { container: true, direction: "column", spacing: 1, children: a.value.map((v, i) => (_jsx(Grid, { item: true, children: _jsxs(Typography, { children: [v.fname, v.lname && ` ${v.lname}`, v.dateOfBirth && ` ${v.dateOfBirth}`, v.email && `, ${v.email}`, v.phone && `, ${v.phone}`] }) }, i))) }))
                                                            : (_jsx(Typography, { style: answerStyles, children: form_response_value_to_string(a.value) })) })) : (a.type === 'description'
        ? (a.value && typeof a.value === 'string' && a.value.startsWith('{'))
            ? (() => { try {
                return _jsx(HistoricalDataSnapshotDisplay, { snapshot: JSON.parse(a.value) });
            }
            catch (_a) {
                return _jsx(_Fragment, {});
            } })()
            : _jsx(_Fragment, {})
        : _jsx(Typography, { children: "No value provided" })));
export const OrganizationLogo = ({ crossOrigin }) => {
    const [organizationLoading] = useOrganization();
    if (!value_is_loaded(organizationLoading))
        return null;
    if (typeof organizationLoading.value.logoVersion !== 'number')
        return null;
    const logoURL = getOrgnizationLogoURL(organizationLoading.value);
    return (_jsx(Image, { crossOrigin: crossOrigin, src: logoURL, alt: "", maxWidth: 400, height: 50 }));
};
export const ResolveOrganizationLogo = ({ logoURL, crossOrigin }) => {
    const session = useResolvedSession();
    if (logoURL) {
        return (_jsx(Image, { crossOrigin: crossOrigin, src: logoURL, alt: "", maxWidth: 400, height: 50 }));
    }
    if (session.type === 'enduser')
        return null;
    return _jsx(OrganizationLogo, { crossOrigin: crossOrigin });
};
// this should use all vanilla React / inline styles to ensure printing is consistent
export const FormResponseView = ({ showAnswerInline = true, logoURL, enduser, onClose, hideHeader, response, id, printing, onImageClick }) => {
    var _a;
    const [, { findById: findUser }] = useUsers();
    const user = findUser((_a = response.submittedBy) !== null && _a !== void 0 ? _a : '');
    if (response.responses === undefined || response.responses.length === 0) {
        return _jsx(Typography, { children: "Awaiting Response" });
    }
    return (_jsxs("div", { style: { display: 'flex', flex: 1, flexDirection: 'column', minWidth: 400, maxWidth: 650 }, id: id, children: [_jsxs("div", { style: { textAlign: 'center' }, children: [!hideHeader &&
                        _jsxs(_Fragment, { children: [_jsx(ResolveOrganizationLogo, { logoURL: logoURL, crossOrigin: "anonymous" }), _jsx("h2", { style: {
                                        fontSize: 20,
                                        fontWeight: 'bold',
                                        marginTop: 8,
                                    }, children: response.formTitle })] }), onClose
                        ? _jsx(LabeledIconButton, { Icon: CloseIcon, label: "Close", onClick: onClose })
                        : _jsx(Grid, {})] }), enduser &&
                _jsx(Typography, { style: {
                        fontSize: 18,
                        color: 'black',
                        paddingBottom: 4,
                        textAlign: 'center',
                    }, children: user_display_name(enduser) }), (enduser || response.userEmail || response.submittedBy) && !hideHeader &&
                _jsx(Typography, { style: {
                        fontSize: 16,
                        paddingBottom: 4,
                        textAlign: 'center',
                    }, children: response.submittedBy
                        ? (user
                            ? _jsxs("span", { children: ["Submitted by ", user_display_name(user)] })
                            : '' // still loading, or can't find user for submittedBy
                        )
                        : _jsxs("span", { children: ["From ", user_display_name(enduser !== null && enduser !== void 0 ? enduser : { email: response.userEmail })] }) }), _jsx("div", { style: { textAlign: 'center', paddingBottom: 4 }, children: _jsx("i", { children: formatted_date(new Date(response.submittedAt || response.createdAt)) }) }), _jsx(Divider, { flexItem: true, style: { marginTop: 2, marginBottom: 12 } }), _jsx("div", { style: { flexDirection: "column", display: 'flex', flex: 1 }, children: response.responses.map((r, i) => (_jsxs("div", { style: { marginBottom: 36, breakInside: 'avoid' }, "data-pdf-block": true, children: [_jsxs("div", { style: { display: 'flex', flex: 1, flexDirection: "row", justifyContent: 'space-between', flexWrap: 'nowrap' }, children: [r.fieldTitle &&
                                    _jsx("div", { style: {}, children: _jsx(Typography, { style: {
                                                fontWeight: 'bold',
                                                width: (showAnswerInline
                                                    ? '400px'
                                                    : undefined)
                                            }, children: r.fieldTitle }) }), _jsx("div", { style: {}, children: showAnswerInline && r.answer.type !== 'Question Group'
                                        && !(typeof r.answer.value === 'string' && r.answer.value.includes('{TELLESCOPE')) // hidden field for matching, not to display
                                        && ((r.answerIsHTML && typeof r.answer.value === 'string')
                                            ? _jsx("div", { dangerouslySetInnerHTML: { __html: sanitize_user_html(r.answer.value) } })
                                            : _jsx(ResponseAnswer, { fieldId: r.fieldId, formResponse: response, answer: r.answer, printing: printing })) })] }), r.fieldDescription
                            ? (_jsx(Typography, { style: {}, children: r.fieldDescription })) : r.fieldHtmlDescription
                            ? (_jsx("div", { dangerouslySetInnerHTML: {
                                    __html: sanitize_user_html(r.fieldHtmlDescription)
                                } }))
                            : null, !showAnswerInline &&
                            _jsx("div", { style: {}, children: _jsx(ResponseAnswer, { answer: r.answer, formResponse: response, fieldId: r.fieldId }) })] }, i))) }), (response.addenda || []).length > 0 &&
                _jsx("div", { style: { borderBottom: '1px solid #00000088', width: '100%', marginTop: 10, marginBottom: 10 } }), (response.addenda || []).map((a, i) => (_jsxs("div", { style: { marginTop: 10 }, children: [_jsxs("div", { style: { fontWeight: 'bold', fontSize: 15 }, children: ["Addendum ", i + 1, " by ", user_display_name(findUser(a.userId, { batch: true })), " at ", formatted_date(new Date(a.timestamp))] }), _jsx("div", { style: { fontSize: 14 }, children: a.text.split('\n').map((v, t) => _jsx("div", { children: v }, t)) })] }, i)))] }));
};
//# sourceMappingURL=form_responses.js.map