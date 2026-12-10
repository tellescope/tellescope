import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useContext, useState } from "react";
import { ErrorCode, useDropzone } from 'react-dropzone';
import { Session, } from "@tellescope/sdk";
import { Flex, } from "./layout";
import { 
// Button,
Typography, } from "./mui";
import { useResolvedSession, EnduserSessionContext, SessionContext, } from "./authentication";
import { Button, IconModal, TextField, LoadingButton, Modal, SecureImage, useFiles, useModalIconButton, useUsers, useSession, IconButton, } from ".";
import { Grid, InputAdornment } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
export const DefaultDropzoneContent = ({ isDragActive, label, file, style }) => (_jsx(Flex, { flex: 1, style: {
        ...style,
        ...isDragActive ? { border: '1px dashed gray' } : {}
    }, children: _jsx(Typography, { style: { cursor: 'pointer' }, children: isDragActive ? "Drop to select file"
            : file ? `${file.name} selected!`
                : label !== null && label !== void 0 ? label : "Select a File" }) }));
// 5MB: avatars are downloaded in full wherever they are displayed
export const MAX_AVATAR_FILE_SIZE = 5 * 1024 * 1024;
export const AVATAR_FILE_TOO_LARGE_MESSAGE = 'Image must be 5MB or smaller';
export const FileDropzone = ({ accept, file, label, style, dropzoneStyle, onChange, maxSize, onReject, DropzoneComponent = DefaultDropzoneContent }) => {
    const onDrop = useCallback((acceptedFiles, fileRejections) => {
        const newFile = acceptedFiles.pop();
        onChange(newFile); // also clears an earlier selection when the new file is rejected
        if (!newFile && fileRejections.some(r => r.errors.some(e => e.code === ErrorCode.FileTooLarge))) {
            onReject === null || onReject === void 0 ? void 0 : onReject();
        }
    }, [onChange, onReject]);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, maxSize });
    return (_jsxs("div", { ...getRootProps(), style: style, children: [_jsx("input", { ...getInputProps({ multiple: false, accept }) }), _jsx(DropzoneComponent, { label: label, isDragActive: isDragActive, file: file, style: dropzoneStyle })] }));
};
export const useFileDropzone = ({ DropzoneComponent = DefaultDropzoneContent, style = {} }) => {
    const [file, setFile] = useState(undefined);
    return {
        file, setFile,
        dropzone: _jsx(FileDropzone, { file: file, onChange: setFile, DropzoneComponent: DropzoneComponent, dropzoneStyle: style })
    };
};
export const useFileUpload = (o = {}) => {
    const { enduserId, publicRead, publicName, source, isCalledOut, externalId } = o;
    const session = useResolvedSession();
    const [, { addLocalElement }] = useFiles({ dontFetch: true });
    const [uploading, setUploading] = useState(false);
    const handleUpload = useCallback(async (details, file) => {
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
export const UploadButton = ({ file, details, handleUpload, uploading }) => (_jsx(LoadingButton, { disabled: !file || uploading, submitText: "Upload", submittingText: "Uploading", onClick: () => {
        if (!file)
            return;
        handleUpload({ name: details.name, size: details.size, type: details.type }, // allows passing a File as details without issue
        file);
    } }));
export const useDisplayPictureUploadForSelf = (o = {}) => {
    const session = useResolvedSession();
    const { updateUserInfo } = useContext(SessionContext);
    const { updateUserInfo: updateEnduserInfo } = useContext(EnduserSessionContext);
    const { uploading, handleUpload: hookHandleUpload } = useFileUpload(o);
    const [updating, setUpdating] = useState(false);
    const handleUpload = useCallback(async (details, file, options) => {
        setUpdating(true);
        const { secureName, ...fileInfo } = await hookHandleUpload({
            name: details.name, type: details.type, size: details.size, enduserId: o.enduserId,
        }, file, options);
        try {
            if (session instanceof Session) {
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
export const useUserDisplayPictureUpload = (_o = {}) => {
    const session = useSession();
    const [, { updateElement: updateUser }] = useUsers({ dontFetch: true });
    const { userId, ...o } = _o;
    const { uploading, handleUpload: hookHandleUpload } = useFileUpload(o);
    const [updating, setUpdating] = useState(false);
    const handleUpload = useCallback(async (details, file, options) => {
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
export const FileUploader = ({ submitText = "Upload", submittingText = "Uploading", onUpload, style, enduserId, dropzoneStyle, variant, ...uploadOptions }) => {
    const { handleUpload, uploading } = useFileUpload(uploadOptions);
    const [file, setFile] = useState(undefined);
    return (_jsxs(Flex, { column: true, style: style, children: [_jsx(FileDropzone, { file: file, onChange: setFile, dropzoneStyle: dropzoneStyle }), _jsx(LoadingButton, { variant: variant, onClick: async () => {
                    if (!file)
                        return;
                    const uploadedFile = await handleUpload({
                        name: file.name, type: file.type, size: file.size, enduserId
                    }, file);
                    onUpload === null || onUpload === void 0 ? void 0 : onUpload(uploadedFile);
                }, submitText: submitText, submittingText: submittingText, disabled: file === undefined, submitting: uploading })] }));
};
export const ConfirmationScreen = ({ action, onCancel, onSuccess, typeToConfirm = '', title = "Confirmation", description = '', confirmText = 'Confirm', loadingText = "Loading", customConfirmationComponent, disabled, style, }) => {
    const [text, setText] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const handleConfirm = () => (action()
        .then(onSuccess)
        .finally(() => {
        setSubmitting(false);
    }));
    return (_jsx(Modal, { open: true, setOpen: o => !o && onCancel(), children: _jsxs(Grid, { container: true, direction: "column", sx: { width: 500 }, children: [_jsx(Typography, { style: { fontSize: 25, marginBottom: 5 }, children: title }), description &&
                    _jsx(Grid, { item: true, sx: { minHeight: 'min(40vh, 100px)' }, children: _jsx(Typography, { style: { fontSize: 18 }, color: "primary", children: description }) }), customConfirmationComponent && _jsx(Grid, { item: true, children: customConfirmationComponent }), typeToConfirm &&
                    _jsx(Grid, { item: true, children: _jsx(TextField, { variant: "outlined", type: "text", fullWidth: true, name: "Confirmation", label: `Type "${typeToConfirm}" to confirm`, placeholder: typeToConfirm, value: text, onChange: value => setText(value.substring(0, 250)) }) }), _jsxs(Grid, { container: true, sx: { mt: 1 }, children: [_jsx(Grid, { item: true, xs: 8, children: _jsx(Button, { color: "primary", variant: 'outlined', onClick: onCancel, children: "Cancel" }) }), _jsx(Grid, { item: true, xs: 4, children: _jsx(LoadingButton, { onClick: handleConfirm, submitting: submitting, disabled: disabled || typeToConfirm !== text, submitText: confirmText, submittingText: loadingText }) })] })] }) }));
};
export const DeleteWithConfimrationIcon = ({ modelName, color, iconProps, onSuccess, ...props }) => {
    var _a;
    const modalProps = useModalIconButton({
        Icon: DeleteIcon, label: `Delete ${modelName}`, id: `delete-${modelName}-icon`,
        color, ...iconProps,
    });
    const defaultOnSuccess = () => {
        modalProps.setOpen(false);
    };
    return (_jsx(IconModal, { ...modalProps, children: _jsx(ConfirmationScreen, { ...props, title: (_a = props.title) !== null && _a !== void 0 ? _a : 'Delete Confirmation', description: props.description || "This operation is permanent and cannot be undone", style: { maxWidth: 500 }, onSuccess: onSuccess !== null && onSuccess !== void 0 ? onSuccess : defaultOnSuccess, onCancel: () => modalProps.setOpen(false), confirmText: "Delete", loadingText: "Deleting..." }) }));
};
export const SearchTextInput = ({ onChange, hideIcon, ...props }) => (_jsx(TextField, { size: "small", placeholder: "Search...", onChange: s => onChange === null || onChange === void 0 ? void 0 : onChange(s), InputProps: hideIcon ? undefined : {
        startAdornment: (_jsx(InputAdornment, { position: "start", children: _jsx(SearchIcon, { color: props.value ? 'primary' : undefined }) })),
        endAdornment: ((props.value && onChange) ? (_jsx(InputAdornment, { position: "end", children: _jsx(IconButton, { children: _jsx(CloseIcon, { color: props.value ? 'primary' : undefined, onClick: () => onChange('') }) }) }))
            : undefined),
    }, ...props }));
export const ImageOrDropzone = ({ style, maxHeight, width, existing, onUpload, uploadInModal, dropzoneText = "Select a Photo" }) => {
    const [selectedFile, setSelectedFile] = useState(undefined);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState('');
    const { handleUpload, uploading } = useFileUpload();
    const upload = (_jsxs(Grid, { container: true, direction: "column", children: [_jsx(FileDropzone, { file: selectedFile, onChange: setSelectedFile, label: dropzoneText, accept: ".png,.jpg,.jpeg,.gif", dropzoneStyle: {
                    cursor: 'pointer',
                    border: '1px solid black',
                    borderRadius: 5,
                    height: maxHeight,
                    // width: 400,
                    alignItems: 'center',
                    justifyContent: 'center',
                } }), selectedFile &&
                _jsx(LoadingButton, { submitText: "Upload", submittingText: "Uploading...", disabled: !selectedFile, submitting: uploading, onClick: async () => {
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
                    } }), _jsx(Typography, { color: "error", children: error })] }));
    return (_jsxs(_Fragment, { children: [!(uploadInModal || open)
                ?
                    existing
                        ? (_jsx(Grid, { container: true, alignItems: "center", justifyContent: "center", style: style, onClick: () => setOpen(true), sx: {
                                cursor: 'pointer',
                            }, children: _jsx(SecureImage, { secureName: existing, maxHeight: maxHeight, width: width }) }))
                        : upload
                : null, uploadInModal
                ? (_jsx(Modal, { open: open, setOpen: setOpen, children: upload }))
                : open
                    ? upload
                    : null] }));
};
//# sourceMappingURL=inputs.js.map