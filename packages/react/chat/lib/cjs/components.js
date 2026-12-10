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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendMessage = exports.HTMLMessage = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_components_1 = require("@tellescope/react-components");
const utilities_1 = require("@tellescope/utilities");
const stripOuterParagraphTags = (html) => {
    let result = html.trim();
    while (result.startsWith('<p>') && result.endsWith('</p>')) {
        result = result.slice(3, -4).trim();
    }
    return result;
};
const material_1 = require("@mui/material");
const HTMLMessage = ({ html }) => ((0, jsx_runtime_1.jsx)("div", { style: { padding: 2 }, dangerouslySetInnerHTML: {
        __html: (0, utilities_1.sanitize_user_html)(stripOuterParagraphTags(html).replace(/<a/g, '<a style="color: white;"')),
    } }));
exports.HTMLMessage = HTMLMessage;
const SendMessage = ({ roomId, Icon = react_components_1.SendIcon, onNewMessage, placeholderText = "Enter a message", style = {}, sendOnEnterPress, multiline, maxRows, size, getAttachments, inputRef, }) => {
    const [message, setMessage] = (0, react_1.useState)('');
    const [sending, setSending] = (0, react_1.useState)(false);
    const [disabled, setDisabled] = (0, react_1.useState)(false);
    const [chatFocused, setChatFocused] = react_1.default.useState(false);
    const [, { createElement: createMessage }] = (0, react_components_1.useChats)(roomId);
    (0, react_1.useEffect)(() => {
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
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { row: true, flex: 1, alignContent: "center", style: style, children: [(0, jsx_runtime_1.jsx)(react_components_1.Flex, { column: true, flex: 1, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { variant: "outlined", value: message, disabled: sending, size: size, ref: inputRef, onChange: e => setMessage(e.target.value), "aria-label": "Enter a message", multiline: multiline, maxRows: maxRows, placeholder: placeholderText, onFocus: () => setChatFocused(true), onBlur: () => setChatFocused(false) }) }), (0, jsx_runtime_1.jsx)(react_components_1.Flex, { column: true, alignSelf: "center", children: (0, jsx_runtime_1.jsx)(react_components_1.AsyncIconButton, { label: "send", Icon: Icon, disabled: message === '' || disabled, action: async () => {
                        const attachments = await (getAttachments === null || getAttachments === void 0 ? void 0 : getAttachments());
                        return createMessage({ message, roomId, attachments });
                    }, onSuccess: m => {
                        setMessage('');
                        onNewMessage === null || onNewMessage === void 0 ? void 0 : onNewMessage(m);
                    }, onChange: setSending }) })] }));
};
exports.SendMessage = SendMessage;
//# sourceMappingURL=components.js.map