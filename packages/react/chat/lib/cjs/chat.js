"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateChatRoom = exports.AttendeesList = exports.UserActiveBadge = exports.EnduserChatSplit = exports.UserChatSplit = exports.SplitChat = exports.UsersConversations = exports.EndusersConversations = exports.Conversations = exports.resolve_chat_room_name = exports.Messages = exports.MessagesWithHeader = exports.MessageAttachments = exports.SecureLinkText = exports.Message = exports.user_display_name = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_components_1 = require("@tellescope/react-components");
const utilities_1 = require("@tellescope/utilities");
Object.defineProperty(exports, "user_display_name", { enumerable: true, get: function () { return utilities_1.user_display_name; } });
const constants_1 = require("@tellescope/constants");
const components_1 = require("./components");
const MESSAGE_BORDER_RADIUS = 25;
const baseMessageStyle = {
    borderRadius: MESSAGE_BORDER_RADIUS,
    paddingRight: 10,
    paddingLeft: 10,
    paddingTop: 6,
    paddingBottom: 6,
};
const defaultSentStyle = {
    ...baseMessageStyle,
    marginLeft: 'auto',
    marginRight: 5,
    backgroundColor: constants_1.PRIMARY_HEX,
    wordBreak: 'break-word',
};
const defaultReceivedStyle = {
    ...baseMessageStyle,
    marginRight: 'auto',
    marginLeft: 5,
    backgroundColor: "#444444",
    wordBreak: 'break-word',
};
const baseTextStyle = {
    color: "#ffffff",
};
const defaultSentTextStyle = {
    ...baseTextStyle,
    marginRight: 5,
    marginLeft: 5,
};
const defaultReceivedTextStyle = {
    ...baseTextStyle,
    marginRight: 5,
    marginLeft: 5,
};
const MessagesHeader = ({ room, resolveSenderName, ...p }) => ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { children: (0, jsx_runtime_1.jsx)(react_components_1.Typography, { children: room && (resolveSenderName === null || resolveSenderName === void 0 ? void 0 : resolveSenderName(room)) }) }));
const Message = ({ message, iconSize = 30, sentBgColor, sentTextColor, receivedBgColor, receivedTextColor, sentMessageStyle = defaultSentStyle, receivedMessageStyle = defaultReceivedStyle, sentMessageTextStyle = defaultSentTextStyle, receivedMessageTextStyle = defaultReceivedTextStyle, imageDimensions, style, showDate, showName, }) => {
    var _a, _b;
    const session = (0, react_components_1.useResolvedSession)();
    const chatUserId = session.userInfo.id;
    const [usersLoading] = (0, react_components_1.useUsers)();
    const [endusersLoading] = (0, react_components_1.useEndusers)();
    // deep copy so that the override of background color doesn't affect other messages
    const textBGStyle = { ...message.senderId === chatUserId ? sentMessageStyle : receivedMessageStyle };
    const textStyle = { ...message.senderId === chatUserId ? sentMessageTextStyle : receivedMessageTextStyle };
    const quote = (_a = message === null || message === void 0 ? void 0 : message.quote) === null || _a === void 0 ? void 0 : _a.join(' \n');
    if (!message.message) {
        // Only remove background if HTML has inline styles (for customization)
        // Keep background for plain HTML without styling for better visibility
        const hasInlineStyles = message.html && message.html.includes('style=');
        if (hasInlineStyles) {
            textBGStyle.backgroundColor = undefined;
        }
    }
    else {
        if (message.senderId === chatUserId) {
            if (sentBgColor) {
                textBGStyle.backgroundColor = sentBgColor;
            }
            if (sentTextColor) {
                textBGStyle.color = sentTextColor;
            }
        }
        else if ((_b = message.mentions) === null || _b === void 0 ? void 0 : _b.includes(chatUserId)) {
            textBGStyle.backgroundColor = '#f6b139';
            textBGStyle.color = 'white';
        }
        else {
            if (receivedBgColor) {
                textBGStyle.backgroundColor = receivedBgColor;
            }
            if (receivedTextColor) {
                textBGStyle.color = receivedTextColor;
            }
        }
    }
    const attachments = (!!message.attachments && message.attachments.length > 0
        && (0, jsx_runtime_1.jsx)(exports.MessageAttachments, { message: message, chatUserId: chatUserId, imageDimensions: imageDimensions }));
    const messageComponent = react_components_1.IN_REACT_WEB ? ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { column: true, flex: 1, children: [(0, jsx_runtime_1.jsx)(react_components_1.Typography, { component: "div", style: {
                    ...textStyle,
                    ...textBGStyle,
                    marginBottom: attachments ? '4px' : undefined,
                }, children: (0, jsx_runtime_1.jsx)(components_1.HTMLMessage, { html: message.html || message.message.split('\n').join('<br/>') }) }), quote &&
                (0, jsx_runtime_1.jsx)(react_components_1.Typography, { title: `Quoting: ${quote}`, style: {
                        ...textStyle, ...textBGStyle,
                        backgroundColor: undefined, color: 'black',
                        borderLeft: '1px solid black', borderRadius: 0, borderWidth: 2, marginTop: 2, paddingTop: 1, paddingBottom: 1,
                    }, children: (0, utilities_1.truncate_string)(quote, { length: 75, showEllipsis: true }) }), attachments] })) : ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { flex: 1, children: [(0, jsx_runtime_1.jsx)(react_components_1.Flex, { style: { ...textBGStyle }, alignItems: "center", children: (0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: { ...textStyle }, children: message.html
                        ? (0, jsx_runtime_1.jsx)(components_1.HTMLMessage, { html: message.html })
                        : message.message }) }), (0, jsx_runtime_1.jsx)(react_components_1.Flex, { justifyContent: message.senderId === chatUserId ? 'flex-end' : 'flex-start', style: { width: '100%' }, children: attachments })] }));
    const isSender = session.userInfo.id === message.senderId;
    const userOrEnduser = ((isSender ? session.userInfo : undefined)
        || ((0, react_components_1.value_is_loaded)(usersLoading) ? usersLoading.value.find(u => u.id === message.senderId) : undefined)
        || ((0, react_components_1.value_is_loaded)(endusersLoading) ? endusersLoading.value.find(e => e.id === message.senderId) : undefined));
    const senderName = (userOrEnduser === null || userOrEnduser === void 0 ? void 0 : userOrEnduser.displayName) || (0, utilities_1.user_display_name)(userOrEnduser);
    const displayPicture = senderName
        ? ((0, jsx_runtime_1.jsx)(react_components_1.Tooltip, { label: senderName, placement: "top", enterDelay: 300, style: { display: 'inline-flex', flexShrink: 0, maxWidth: '10%' }, children: (0, jsx_runtime_1.jsx)(react_components_1.DisplayPicture, { user: userOrEnduser, size: iconSize }) }))
        : ((0, jsx_runtime_1.jsx)(react_components_1.DisplayPicture, { style: { maxWidth: '10%' }, user: userOrEnduser, size: iconSize }));
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { column: true, children: [showDate && ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { alignSelf: "center", style: react_components_1.IN_REACT_WEB
                    ? {}
                    : {
                        marginTop: 8
                    }, children: (0, jsx_runtime_1.jsx)(react_components_1.Typography, { children: (0, utilities_1.formatted_date)(new Date(message.createdAt)) }) })), showName && ((0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: {
                    fontSize: 13, opacity: 0.8,
                    marginRight: isSender ? `${iconSize + 12}px` : 0,
                    marginLeft: isSender ? 'auto' : `${iconSize + 12}px`,
                    marginTop: 0, marginBottom: 0,
                }, children: senderName })), (0, jsx_runtime_1.jsxs)(react_components_1.Flex, { style: { margin: 5, marginTop: showName ? 0 : 5, flexWrap: 'nowrap', ...style }, children: [message.senderId !== chatUserId && displayPicture, messageComponent, message.senderId === chatUserId && displayPicture] })] }));
};
exports.Message = Message;
const SecureLinkText = ({ secureName }) => {
    const [file, setFile] = (0, react_1.useState)();
    (0, react_components_1.useFileForSecureName)({ secureName, onLoad: setFile });
    if (!file)
        return null;
    return ((0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: {
            cursor: 'pointer',
            textDecoration: 'underline',
        }, onClick: () => {
            if (react_components_1.IN_REACT_WEB) {
                window.open(file.downloadURL, "_blank");
            }
            else {
                // todo: allow a function prop for handling open without requiring ReactNative in this package
                // require('react-native').Linking.openURL(file.downloadURL)
            }
        }, children: file.name }));
};
exports.SecureLinkText = SecureLinkText;
const MessageAttachments = ({ message, chatUserId, imageDimensions }) => {
    if (!message.attachments)
        return null;
    if (message.attachments.length === 0)
        return null;
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { column: true, alignSelf: message.senderId === chatUserId ? "flex-end" : "flex-start", children: [message.attachments.filter(a => !a.type.startsWith('image') && !a.type.startsWith('video')).map(a => ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { style: {
                    marginRight: message.senderId === chatUserId ? 0 : 10,
                    marginLeft: message.senderId === chatUserId ? 10 : 0,
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                }, children: (0, jsx_runtime_1.jsx)(exports.SecureLinkText, { secureName: a.secureName }) }, a.secureName))), message.attachments.filter(a => a.type.startsWith('image')).map(a => ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { style: {
                    marginRight: message.senderId === chatUserId ? 0 : 10,
                    marginLeft: message.senderId === chatUserId ? 10 : 0,
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                    ...imageDimensions,
                }, children: (0, jsx_runtime_1.jsx)(react_components_1.SecureImage, { secureName: a.secureName, alt: "image attachment", ...imageDimensions }) }, a.secureName))), message.attachments.filter(a => a.type.startsWith('video')).map(a => ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { style: {
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                    ...imageDimensions,
                }, children: (0, jsx_runtime_1.jsx)(react_components_1.SecureVideo, { secureName: a.secureName, ...imageDimensions }) }, a.secureName)))] }));
};
exports.MessageAttachments = MessageAttachments;
/** @deprecated */
const MessagesWithHeader = ({ resolveSenderName, messages, chatUserId, Header = MessagesHeader, headerProps, style, imageDimensions, showNames, ...messageStyles }) => ((0, jsx_runtime_1.jsx)(react_components_1.LoadingLinear, { data: messages, render: messages => {
        let lastDate = 0;
        return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { column: true, flex: 1, style: { ...style, overflowY: 'scroll' }, children: [Header && (0, jsx_runtime_1.jsx)(Header, { ...headerProps }), (0, jsx_runtime_1.jsx)(react_components_1.List, { reverse: true, items: messages, render: (message) => {
                        // show after 10+ minute exchanges 
                        const timestamp = new Date(message.createdAt).getTime();
                        const shouldShowDate = timestamp > (lastDate + 1000 * 60 * 10);
                        if (shouldShowDate) {
                            lastDate = timestamp;
                        }
                        return ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { column: true, children: (0, jsx_runtime_1.jsx)(exports.Message, { showName: showNames, message: message, imageDimensions: imageDimensions, showDate: shouldShowDate, ...messageStyles }) }));
                    } })] }));
    } }));
exports.MessagesWithHeader = MessagesWithHeader;
const Messages = ({ resolveSenderName, messages, chatUserId, headerProps, style, imageDimensions, markRead, showNames, ...messageStyles }) => {
    const session = (0, react_components_1.useResolvedSession)();
    const [, { findById, updateLocalElement: updateRoom }] = (0, react_components_1.useChatRooms)();
    const markReadRef = (0, react_1.useRef)('');
    (0, react_1.useEffect)(() => {
        var _a, _b;
        var _c;
        if (!markRead)
            return;
        if (!(0, react_components_1.value_is_loaded)(messages))
            return;
        if (messages.value.length === 0)
            return;
        // already marked read
        const room = findById(messages.value[0].roomId);
        if (room && ((_b = (_a = room.infoForUser) === null || _a === void 0 ? void 0 : _a[session.userInfo.id]) === null || _b === void 0 ? void 0 : _b.unreadCount) === 0)
            return;
        const fetchKey = new Date((_c = room === null || room === void 0 ? void 0 : room.updatedAt) !== null && _c !== void 0 ? _c : 0).toString();
        if (fetchKey === markReadRef.current)
            return;
        markReadRef.current = fetchKey;
        session.api.chat_rooms.mark_read({ id: messages.value[0].roomId })
            .then(({ updated }) => {
            updateRoom(updated.id, updated);
        })
            .catch(console.error);
    }, [session, markRead, findById, messages, updateRoom]);
    return ((0, jsx_runtime_1.jsx)(react_components_1.LoadingLinear, { data: messages, render: _messages => {
            const sorted = _messages.sort((m1, m2) => new Date(m1.timestamp || m1.createdAt).getTime() - new Date(m2.timestamp || m2.createdAt).getTime());
            let lastDate = 0;
            let previousSender = '';
            const showDateForMessage = {};
            for (const message of sorted) {
                const timestamp = new Date(message.createdAt).getTime();
                const showDate = timestamp > (lastDate + 1000 * 60 * 10);
                if (showDate) {
                    lastDate = timestamp;
                }
                const showName = session.userInfo.id !== message.senderId && previousSender !== message.senderId;
                previousSender = message.senderId || '';
                showDateForMessage[message.id] = { showDate, showName };
            }
            return ((0, jsx_runtime_1.jsx)(react_components_1.List, { items: sorted, scrollToBottom: true, style: style, render: (message) => {
                    var _a, _b;
                    return ((0, jsx_runtime_1.jsx)(exports.Message, { message: message, imageDimensions: imageDimensions, showDate: (_a = showDateForMessage[message.id]) === null || _a === void 0 ? void 0 : _a.showDate, showName: showNames && ((_b = showDateForMessage[message.id]) === null || _b === void 0 ? void 0 : _b.showName), ...messageStyles }));
                } }));
        } }));
};
exports.Messages = Messages;
const defaultSidebarStyle = {
    borderRadius: 5,
    overflowY: 'auto',
};
const defaultSidebarItemStyle = {
    borderRadius: 5,
    cursor: 'pointer',
    maxHeight: 60,
    justifyContent: 'center',
};
const defaultSidebarItemStyleSelected = {
    ...defaultSidebarItemStyle,
    backgroundColor: constants_1.PRIMARY_HEX,
    cursor: "default",
};
const defaultMessageNameStyle = {
    textAlign: 'right',
};
const defaultMessagePreviewStyle = {
    textAlign: 'right',
};
const resolve_chat_room_name = (room, displayInfo, userType, currentUserId) => {
    var _a, _b;
    var _c, _d, _e, _f, _g;
    if (room.recentSender !== currentUserId) {
        return (0, utilities_1.user_display_name)(displayInfo[(_c = room.recentSender) !== null && _c !== void 0 ? _c : '']);
    }
    if (userType === 'user') {
        return (0, utilities_1.user_display_name)(displayInfo[(_e = (_d = (_a = room === null || room === void 0 ? void 0 : room.enduserIds) === null || _a === void 0 ? void 0 : _a[0]) !== null && _d !== void 0 ? _d : room.creator) !== null && _e !== void 0 ? _e : '']);
    }
    if (userType === 'enduser') {
        return (0, utilities_1.user_display_name)(displayInfo[(_g = (_f = (_b = room === null || room === void 0 ? void 0 : room.userIds) === null || _b === void 0 ? void 0 : _b[0]) !== null && _f !== void 0 ? _f : room.creator) !== null && _g !== void 0 ? _g : '']);
    }
    return '';
};
exports.resolve_chat_room_name = resolve_chat_room_name;
const ConversationPreview = ({ onClick, selected, room, style, displayInfo, selectedStyle }) => {
    var _a;
    const session = (0, react_components_1.useResolvedSession)();
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { flex: 1, column: true, onClick: () => !selected && (onClick === null || onClick === void 0 ? void 0 : onClick(room)), style: selected ? (selectedStyle !== null && selectedStyle !== void 0 ? selectedStyle : defaultSidebarItemStyleSelected) : (style !== null && style !== void 0 ? style : defaultSidebarItemStyle), children: [(0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: defaultMessageNameStyle, children: (0, exports.resolve_chat_room_name)(room, displayInfo, session.type, session.userInfo.id) }), (0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: defaultMessagePreviewStyle, children: (_a = room.recentMessage) !== null && _a !== void 0 ? _a : room.title })] }));
};
const PreviewWithData = ({ PreviewComponent = ConversationPreview, ...props }) => {
    const [displayInfo] = (0, react_components_1.useChatRoomDisplayInfo)(props.room.id);
    return ((0, jsx_runtime_1.jsx)(PreviewComponent, { displayInfo: (0, react_components_1.value_is_loaded)(displayInfo) ? displayInfo.value : {}, ...props }));
};
const Conversations = ({ rooms, selectedRoom, onRoomSelect, PreviewComponent = ConversationPreview, style, selectedItemStyle, itemStyle }) => ((0, jsx_runtime_1.jsx)(react_components_1.LoadingLinear, { data: rooms, render: rooms => (0, jsx_runtime_1.jsx)(react_components_1.List, { items: [...rooms].sort((r1, r2) => new Date(r2.updatedAt).getTime() - new Date(r1.updatedAt).getTime()), style: style !== null && style !== void 0 ? style : defaultSidebarStyle, onClick: r => onRoomSelect(r.id), render: (room, { onClick, index }) => (0, jsx_runtime_1.jsx)(PreviewWithData, { room: room, onClick: onClick, selected: selectedRoom === room.id, selectedStyle: selectedItemStyle, style: itemStyle, PreviewComponent: PreviewComponent }, room.id) }) }));
exports.Conversations = Conversations;
// deprecated while Conversations relies on useResolvedSession
const EndusersConversations = ({ enduserId, ...p }) => (0, jsx_runtime_1.jsx)(exports.Conversations, { ...p, rooms: (0, react_components_1.useChatRooms)()[0] });
exports.EndusersConversations = EndusersConversations;
// deprecated while Conversations relies on useResolvedSession
const UsersConversations = ({ userId, ...p }) => (0, jsx_runtime_1.jsx)(exports.Conversations, { ...p, rooms: (0, react_components_1.useChatRooms)()[0] });
exports.UsersConversations = UsersConversations;
const defaultSplitChatStyle = {};
const SplitChat = ({ session, type, style = defaultSplitChatStyle }) => {
    const [selectedRoom, setSelectedRoom] = (0, react_1.useState)('');
    const [messages] = (0, react_components_1.useChats)(selectedRoom);
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { row: true, style: style, flex: 1, children: [(0, jsx_runtime_1.jsx)(react_components_1.Flex, { column: true, flex: 1, children: type === 'user'
                    ? (0, jsx_runtime_1.jsx)(exports.UsersConversations, { userId: session.userInfo.id, selectedRoom: selectedRoom, onRoomSelect: setSelectedRoom })
                    : (0, jsx_runtime_1.jsx)(exports.EndusersConversations, { selectedRoom: selectedRoom, enduserId: session.userInfo.id, onRoomSelect: setSelectedRoom }) }), (0, jsx_runtime_1.jsx)(react_components_1.Flex, { column: true, flex: 2, style: { borderRadius: 5 }, children: selectedRoom &&
                    (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(react_components_1.Flex, { row: true, flex: 8, children: (0, jsx_runtime_1.jsx)(exports.Messages, { messages: messages, chatUserId: session.userInfo.id }) }), (0, jsx_runtime_1.jsx)(react_components_1.Flex, { row: true, flex: 1, style: { marginLeft: 10, marginRight: 10 }, children: (0, jsx_runtime_1.jsx)(components_1.SendMessage, { roomId: selectedRoom }) })] }) })] }));
};
exports.SplitChat = SplitChat;
const UserChatSplit = ({ style = defaultSplitChatStyle }) => {
    const session = (0, react_components_1.useSession)();
    return ((0, jsx_runtime_1.jsx)(exports.SplitChat, { session: session, type: "user", style: style }));
};
exports.UserChatSplit = UserChatSplit;
const EnduserChatSplit = ({ style = defaultSplitChatStyle }) => {
    const session = (0, react_components_1.useEnduserSession)();
    return ((0, jsx_runtime_1.jsx)(exports.SplitChat, { session: session, type: "enduser", style: style }));
};
exports.EnduserChatSplit = EnduserChatSplit;
const defaultColorForStatus = {
    Active: '#15ba11',
    Away: '#FFD125',
    Unavailable: '#DC1717'
};
const UserActiveBadge = ({ user, style, size, activeThresholdMS, inactiveThresholdMS }) => {
    const status = (0, utilities_1.user_is_active)(user, { activeThresholdMS, inactiveThresholdMS });
    if (status === null || status === 'Unavailable')
        return null;
    return ((0, jsx_runtime_1.jsx)(react_components_1.Badge, { color: defaultColorForStatus[status], size: size, style: style }));
};
exports.UserActiveBadge = UserActiveBadge;
const AttendeesList = ({ roomId, style, attendeeStyle }) => {
    var _a, _b;
    var _c, _d;
    const [, { findById: findRoom }] = (0, react_components_1.useChatRooms)({ dontFetch: true });
    const displayInfo = (0, react_components_1.useUserAndEnduserDisplayInfo)();
    const room = findRoom(roomId);
    if (!room)
        return null;
    if (!(((_a = room.enduserIds) === null || _a === void 0 ? void 0 : _a.length) || ((_b = room.userIds) === null || _b === void 0 ? void 0 : _b.length)))
        throw new Error("This room has no users or endusers");
    return ((0, jsx_runtime_1.jsx)(react_components_1.Flex, { flex: 1, column: true, style: style, children: [...(_c = room.userIds) !== null && _c !== void 0 ? _c : [], ...(_d = room.enduserIds) !== null && _d !== void 0 ? _d : []].map(id => ((0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: { fontSize: 18, narginBottom: 10, ...attendeeStyle }, children: (0, utilities_1.user_display_name)(displayInfo[id]) }))) }));
};
exports.AttendeesList = AttendeesList;
const CreateChatRoom = ({ roomTitle: defaultRoomTitle = "Group Chat", onSuccess, onError, roomType, aboutEnduserId, addedUserIds = [], ...props }) => {
    const [, { createElement: createRoom }] = (0, react_components_1.useChatRooms)({ dontFetch: true });
    const [roomTitle, setRoomTitle] = (0, react_1.useState)(defaultRoomTitle !== null && defaultRoomTitle !== void 0 ? defaultRoomTitle : '');
    const handleCreateRoom = (0, react_1.useCallback)(({ users, endusers }) => {
        const userIds = users.map(u => u.id);
        const enduserIds = endusers.map(e => e.id);
        createRoom({
            enduserIds,
            userIds: Array.from(new Set([...userIds, ...addedUserIds])),
            title: roomTitle,
            type: roomType,
            ...aboutEnduserId ? { aboutEnduserId } : {},
        })
            .then(r => {
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(r);
        })
            .catch(onError);
    }, [createRoom, roomTitle, onSuccess, onError, aboutEnduserId]);
    return ((0, jsx_runtime_1.jsx)(react_components_1.UserAndEnduserSelector, { ...props, onSelect: handleCreateRoom, initialSelected: addedUserIds, titleInput: (0, jsx_runtime_1.jsx)(react_components_1.TextField, { autoFocus: true, value: roomTitle, onChange: t => setRoomTitle(t), style: {
                width: props.searchBarPlacement !== 'top'
                    ? '100%'
                    : undefined
            }, label: "Title", placeholder: "Enter conversation title...", size: "small" }) }));
};
exports.CreateChatRoom = CreateChatRoom;
//# sourceMappingURL=chat.js.map