"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageOrDropzone = exports.SearchTextInput = exports.DeleteWithConfimrationIcon = exports.ConfirmationScreen = exports.FileUploader = exports.useUserDisplayPictureUpload = exports.useDisplayPictureUploadForSelf = exports.UploadButton = exports.useFileUpload = exports.useFileDropzone = exports.FileDropzone = exports.AVATAR_FILE_TOO_LARGE_MESSAGE = exports.MAX_AVATAR_FILE_SIZE = exports.DefaultDropzoneContent = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_dropzone_1 = require("react-dropzone");
const sdk_1 = require("@tellescope/sdk");
const layout_1 = require("./layout");
const mui_1 = require("./mui");
const authentication_1 = require("./authentication");
const _1 = require(".");
const material_1 = require("@mui/material");
const Delete_1 = __importDefault(require("@mui/icons-material/Delete"));
const Search_1 = __importDefault(require("@mui/icons-material/Search"));
const Close_1 = __importDefault(require("@mui/icons-material/Close"));
const DefaultDropzoneContent = ({ isDragActive, label, file, style }) => ((0, jsx_runtime_1.jsx)(layout_1.Flex, { flex: 1, style: {
        ...style,
        ...isDragActive ? { border: '1px dashed gray' } : {}
    }, children: (0, jsx_runtime_1.jsx)(mui_1.Typography, { style: { cursor: 'pointer' }, children: isDragActive ? "Drop to select file"
            : file ? `${file.name} selected!`
                : label !== null && label !== void 0 ? label : "Select a File" }) }));
exports.DefaultDropzoneContent = DefaultDropzoneContent;
// 5MB: avatars are downloaded in full wherever they are displayed
exports.MAX_AVATAR_FILE_SIZE = 5 * 1024 * 1024;
exports.AVATAR_FILE_TOO_LARGE_MESSAGE = 'Image must be 5MB or smaller';
const FileDropzone = ({ accept, file, label, style, dropzoneStyle, onChange, maxSize, onReject, DropzoneComponent = exports.DefaultDropzoneContent }) => {
    const onDrop = (0, react_1.useCallback)((acceptedFiles, fileRejections) => {
        const newFile = acceptedFiles.pop();
        onChange(newFile); // also clears an earlier selection when the new file is rejected
        if (!newFile && fileRejections.some(r => r.errors.some(e => e.code === react_dropzone_1.ErrorCode.FileTooLarge))) {
            onReject === null || onReject === void 0 ? void 0 : onReject();
        }
    }, [onChange, onReject]);
    const { getRootProps, getInputProps, isDragActive } = (0, react_dropzone_1.useDropzone)({ onDrop, maxSize });
    return ((0, jsx_runtime_1.jsxs)("div", { ...getRootProps(), style: style, children: [(0, jsx_runtime_1.jsx)("input", { ...getInputProps({ multiple: false, accept }) }), (0, jsx_runtime_1.jsx)(DropzoneComponent, { label: label, isDragActive: isDragActive, file: file, style: dropzoneStyle })] }));
};
exports.FileDropzone = FileDropzone;
const useFileDropzone = ({ DropzoneComponent = exports.DefaultDropzoneContent, style = {} }) => {
    const [file, setFile] = (0, react_1.useState)(undefined);
    return {
        file, setFile,
        dropzone: (0, jsx_runtime_1.jsx)(exports.FileDropzone, { file: file, onChange: setFile, DropzoneComponent: DropzoneComponent, dropzoneStyle: style })
    };
};
exports.useFileDropzone = useFileDropzone;
const useFileUpload = (o = {}) => {
    const { enduserId, publicRead, publicName, source, isCalledOut, externalId } = o;
    const session = (0, authentication_1.useResolvedSession)();
    const [, { addLocalElement }] = (0, _1.useFiles)({ dontFetch: true });
    const [uploading, setUploading] = (0, react_1.useState)(false);
    const handleUpload = (0, react_1.useCallback)(async (details, file) => {
        setUploading(true);
        try {
            const createdFile = await session.prepare_and_upload_file({ externalId, ...details, publicName, enduserId, publicRead, source, isCalledOut }, file);
            addLocalElement(createdFile);
            return createdFile;
        }
        catch (err) {
            throw err;
        }
        finally {
            setUploading(false);
        }
    }, [session, setUploading, isCalledOut, enduserId]);
    return {
        handleUpload,
        uploading,
    };
};
exports.useFileUpload = useFileUpload;
const UploadButton = ({ file, details, handleUpload, uploading }) => ((0, jsx_runtime_1.jsx)(_1.LoadingButton, { disabled: !file || uploading, submitText: "Upload", submittingText: "Uploading", onClick: () => {
        if (!file)
            return;
        handleUpload({ name: details.name, size: details.size, type: details.type }, // allows passing a File as details without issue
        file);
    } }));
exports.UploadButton = UploadButton;
const useDisplayPictureUploadForSelf = (o = {}) => {
    const session = (0, authentication_1.useResolvedSession)();
    const { updateUserInfo } = (0, react_1.useContext)(authentication_1.SessionContext);
    const { updateUserInfo: updateEnduserInfo } = (0, react_1.useContext)(authentication_1.EnduserSessionContext);
    const { uploading, handleUpload: hookHandleUpload } = (0, exports.useFileUpload)(o);
    const [updating, setUpdating] = (0, react_1.useState)(false);
    const handleUpload = (0, react_1.useCallback)(async (details, file, options) => {
        setUpdating(true);
        const { secureName, ...fileInfo } = await hookHandleUpload({
            name: details.name, type: details.type, size: details.size, enduserId: o.enduserId,
        }, file, options);
        try {
            if (session instanceof sdk_1.Session) {
                await updateUserInfo({ avatar: secureName });
            }
            else {
                await updateEnduserInfo({ avatar: secureName });
            }
        }
        catch (err) {
            throw (err);
        }
        finally {
            setUpdating(false);
        }
        return { secureName, ...fileInfo };
    }, [session]);
    return {
        handleUpload,
        updating: updating || uploading,
    };
};
exports.useDisplayPictureUploadForSelf = useDisplayPictureUploadForSelf;
const useUserDisplayPictureUpload = (_o = {}) => {
    const session = (0, _1.useSession)();
    const [, { updateElement: updateUser }] = (0, _1.useUsers)({ dontFetch: true });
    const { userId, ...o } = _o;
    const { uploading, handleUpload: hookHandleUpload } = (0, exports.useFileUpload)(o);
    const [updating, setUpdating] = (0, react_1.useState)(false);
    const handleUpload = (0, react_1.useCallback)(async (details, file, options) => {
        setUpdating(true);
        const { secureName, ...fileInfo } = await hookHandleUpload({
            name: details.name, type: details.type, size: details.size, enduserId: o.enduserId,
        }, file, options);
        try {
            await updateUser(userId, { avatar: secureName });
        }
        catch (err) {
            throw (err);
        }
        finally {
            setUpdating(false);
        }
        return { secureName, ...fileInfo };
    }, [session]);
    return {
        handleUpload,
        updating: updating || uploading,
    };
};
exports.useUserDisplayPictureUpload = useUserDisplayPictureUpload;
const FileUploader = ({ submitText = "Upload", submittingText = "Uploading", onUpload, style, enduserId, dropzoneStyle, variant, ...uploadOptions }) => {
    const { handleUpload, uploading } = (0, exports.useFileUpload)(uploadOptions);
    const [file, setFile] = (0, react_1.useState)(undefined);
    return ((0, jsx_runtime_1.jsxs)(layout_1.Flex, { column: true, style: style, children: [(0, jsx_runtime_1.jsx)(exports.FileDropzone, { file: file, onChange: setFile, dropzoneStyle: dropzoneStyle }), (0, jsx_runtime_1.jsx)(_1.LoadingButton, { variant: variant, onClick: async () => {
                    if (!file)
                        return;
                    const uploadedFile = await handleUpload({
                        name: file.name, type: file.type, size: file.size, enduserId
                    }, file);
                    onUpload === null || onUpload === void 0 ? void 0 : onUpload(uploadedFile);
                }, submitText: submitText, submittingText: submittingText, disabled: file === undefined, submitting: uploading })] }));
};
exports.FileUploader = FileUploader;
const ConfirmationScreen = ({ action, onCancel, onSuccess, typeToConfirm = '', title = "Confirmation", description = '', confirmText = 'Confirm', loadingText = "Loading", customConfirmationComponent, disabled, style, }) => {
    const [text, setText] = (0, react_1.useState)('');
    const [submitting, setSubmitting] = (0, react_1.useState)(false);
    const handleConfirm = () => (action()
        .then(onSuccess)
        .finally(() => {
        setSubmitting(false);
    }));
    return ((0, jsx_runtime_1.jsx)(_1.Modal, { open: true, setOpen: o => !o && onCancel(), children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: { width: 500 }, children: [(0, jsx_runtime_1.jsx)(mui_1.Typography, { style: { fontSize: 25, marginBottom: 5 }, children: title }), description &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { minHeight: 'min(40vh, 100px)' }, children: (0, jsx_runtime_1.jsx)(mui_1.Typography, { style: { fontSize: 18 }, color: "primary", children: description }) }), customConfirmationComponent && (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: customConfirmationComponent }), typeToConfirm &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(_1.TextField, { variant: "outlined", type: "text", fullWidth: true, name: "Confirmation", label: `Type "${typeToConfirm}" to confirm`, placeholder: typeToConfirm, value: text, onChange: value => setText(value.substring(0, 250)) }) }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, sx: { mt: 1 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 8, children: (0, jsx_runtime_1.jsx)(_1.Button, { color: "primary", variant: 'outlined', onClick: onCancel, children: "Cancel" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(_1.LoadingButton, { onClick: handleConfirm, submitting: submitting, disabled: disabled || typeToConfirm !== text, submitText: confirmText, submittingText: loadingText }) })] })] }) }));
};
exports.ConfirmationScreen = ConfirmationScreen;
const DeleteWithConfimrationIcon = ({ modelName, color, iconProps, onSuccess, ...props }) => {
    var _a;
    const modalProps = (0, _1.useModalIconButton)({
        Icon: Delete_1.default, label: `Delete ${modelName}`, id: `delete-${modelName}-icon`,
        color, ...iconProps,
    });
    const defaultOnSuccess = () => {
        modalProps.setOpen(false);
    };
    return ((0, jsx_runtime_1.jsx)(_1.IconModal, { ...modalProps, children: (0, jsx_runtime_1.jsx)(exports.ConfirmationScreen, { ...props, title: (_a = props.title) !== null && _a !== void 0 ? _a : 'Delete Confirmation', description: props.description || "This operation is permanent and cannot be undone", style: { maxWidth: 500 }, onSuccess: onSuccess !== null && onSuccess !== void 0 ? onSuccess : defaultOnSuccess, onCancel: () => modalProps.setOpen(false), confirmText: "Delete", loadingText: "Deleting..." }) }));
};
exports.DeleteWithConfimrationIcon = DeleteWithConfimrationIcon;
const SearchTextInput = ({ onChange, hideIcon, ...props }) => ((0, jsx_runtime_1.jsx)(_1.TextField, { size: "small", placeholder: "Search...", onChange: s => onChange === null || onChange === void 0 ? void 0 : onChange(s), InputProps: hideIcon ? undefined : {
        startAdornment: ((0, jsx_runtime_1.jsx)(material_1.InputAdornment, { position: "start", children: (0, jsx_runtime_1.jsx)(Search_1.default, { color: props.value ? 'primary' : undefined }) })),
        endAdornment: ((props.value && onChange) ? ((0, jsx_runtime_1.jsx)(material_1.InputAdornment, { position: "end", children: (0, jsx_runtime_1.jsx)(_1.IconButton, { children: (0, jsx_runtime_1.jsx)(Close_1.default, { color: props.value ? 'primary' : undefined, onClick: () => onChange('') }) }) }))
            : undefined),
    }, ...props }));
exports.SearchTextInput = SearchTextInput;
const ImageOrDropzone = ({ style, maxHeight, width, existing, onUpload, uploadInModal, dropzoneText = "Select a Photo" }) => {
    const [selectedFile, setSelectedFile] = (0, react_1.useState)(undefined);
    const [open, setOpen] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)('');
    const { handleUpload, uploading } = (0, exports.useFileUpload)();
    const upload = ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsx)(exports.FileDropzone, { file: selectedFile, onChange: setSelectedFile, label: dropzoneText, accept: ".png,.jpg,.jpeg,.gif", dropzoneStyle: {
                    cursor: 'pointer',
                    border: '1px solid black',
                    borderRadius: 5,
                    height: maxHeight,
                    // width: 400,
                    alignItems: 'center',
                    justifyContent: 'center',
                } }), selectedFile &&
                (0, jsx_runtime_1.jsx)(_1.LoadingButton, { submitText: "Upload", submittingText: "Uploading...", disabled: !selectedFile, submitting: uploading, onClick: async () => {
                        var _a;
                        if (!selectedFile)
                            return;
                        setError('');
                        if (!(selectedFile.type.includes('png')
                            || selectedFile.type.includes('jpg')
                            || selectedFile.type.includes('jpeg')
                            || selectedFile.type.includes('gif'))) {
                            return setError("Please attach an image file");
                        }
                        try {
                            const { secureName } = await handleUpload({
                                name: selectedFile.name,
                                type: selectedFile.type,
                                size: selectedFile.size,
                            }, selectedFile);
                            onUpload(secureName);
                            setOpen(false);
                            setSelectedFile(undefined);
                        }
                        catch (err) {
                            setError((_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err === null || err === void 0 ? void 0 : err.toString());
                        }
                    } }), (0, jsx_runtime_1.jsx)(mui_1.Typography, { color: "error", children: error })] }));
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [!(uploadInModal || open)
                ?
                    existing
                        ? ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "center", style: style, onClick: () => setOpen(true), sx: {
                                cursor: 'pointer',
                            }, children: (0, jsx_runtime_1.jsx)(_1.SecureImage, { secureName: existing, maxHeight: maxHeight, width: width }) }))
                        : upload
                : null, uploadInModal
                ? ((0, jsx_runtime_1.jsx)(_1.Modal, { open: open, setOpen: setOpen, children: upload }))
                : open
                    ? upload
                    : null] }));
};
exports.ImageOrDropzone = ImageOrDropzone;
//# sourceMappingURL=inputs.js.map