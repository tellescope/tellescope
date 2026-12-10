import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useState } from "react";
import { AsyncIconButton, Flex, SendIcon, useChats, } from "@tellescope/react-components";
import { sanitize_user_html } from "@tellescope/utilities";
const stripOuterParagraphTags = (html) => {
    let result = html.trim();
    while (result.startsWith('<p>') && result.endsWith('</p>')) {
        result = result.slice(3, -4).trim();
    }
    return result;
};
import { TextField } from "@mui/material";
export const HTMLMessage = ({ html }) => (_jsx("div", { style: { padding: 2 }, dangerouslySetInnerHTML: {
        __html: sanitize_user_html(stripOuterParagraphTags(html).replace(/<a/g, '<a style="color: white;"')),
    } }));
export const SendMessage = ({ roomId, Icon = SendIcon, onNewMessage, placeholderText = "Enter a message", style = {}, sendOnEnterPress, multiline, maxRows, size, getAttachments, inputRef, }) => {
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);
    const [disabled, setDisabled] = useState(false);
    const [chatFocused, setChatFocused] = React.useState(false);
    const [, { createElement: createMessage }] = useChats(roomId);
    useEffect(() => {
        if (!chatFocused)
            return;
        if (!sendOnEnterPress)
            return;
        if (typeof window === 'undefined')
            return;
        const handleSend = async (e) => {
            if (e.key !== 'Enter')
                return;
            setDisabled(true);
            if (!message.trim())
                return;
            const attachments = await (getAttachments === null || getAttachments === void 0 ? void 0 : getAttachments());
            createMessage({ message, roomId, attachments })
                .then(m => {
                setMessage('');
                onNewMessage === null || onNewMessage === void 0 ? void 0 : onNewMessage(m);
            })
                .catch(console.error)
                .finally(() => setDisabled(false));
        };
        window.addEventListener('keypress', handleSend);
        return () => { window.removeEventListener('keypress', handleSend); };
    }, [sendOnEnterPress, chatFocused, message, roomId]);
    return (_jsxs(Flex, { row: true, flex: 1, alignContent: "center", style: style, children: [_jsx(Flex, { column: true, flex: 1, children: _jsx(TextField, { variant: "outlined", value: message, disabled: sending, size: size, ref: inputRef, onChange: e => setMessage(e.target.value), "aria-label": "Enter a message", multiline: multiline, maxRows: maxRows, placeholder: placeholderText, onFocus: () => setChatFocused(true), onBlur: () => setChatFocused(false) }) }), _jsx(Flex, { column: true, alignSelf: "center", children: _jsx(AsyncIconButton, { label: "send", Icon: Icon, disabled: message === '' || disabled, action: async () => {
                        const attachments = await (getAttachments === null || getAttachments === void 0 ? void 0 : getAttachments());
                        return createMessage({ message, roomId, attachments });
                    }, onSuccess: m => {
                        setMessage('');
                        onNewMessage === null || onNewMessage === void 0 ? void 0 : onNewMessage(m);
                    }, onChange: setSending }) })] }));
};
//# sourceMappingURL=components.js.map