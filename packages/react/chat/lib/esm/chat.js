import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef, useCallback } from "react";
import { DisplayPicture, IN_REACT_WEB, List, Flex, Badge, Typography, LoadingLinear, value_is_loaded, useSession, useEnduserSession, useResolvedSession, useChatRooms, useChats, useChatRoomDisplayInfo, SecureImage, SecureVideo, useUsers, useEndusers, useUserAndEnduserDisplayInfo, UserAndEnduserSelector, TextField, useFileForSecureName, Tooltip, } from "@tellescope/react-components";
import { formatted_date, truncate_string, user_display_name, user_is_active, } from "@tellescope/utilities";
import { PRIMARY_HEX, } from "@tellescope/constants";
import { HTMLMessage, SendMessage } from "./components";
export { user_display_name, // for convenience
 };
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
    backgroundColor: PRIMARY_HEX,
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
const MessagesHeader = ({ room, resolveSenderName, ...p }) => (_jsx(Flex, { children: _jsx(Typography, { children: room && (resolveSenderName === null || resolveSenderName === void 0 ? void 0 : resolveSenderName(room)) }) }));
export const Message = ({ message, iconSize = 30, sentBgColor, sentTextColor, receivedBgColor, receivedTextColor, sentMessageStyle = defaultSentStyle, receivedMessageStyle = defaultReceivedStyle, sentMessageTextStyle = defaultSentTextStyle, receivedMessageTextStyle = defaultReceivedTextStyle, imageDimensions, style, showDate, showName, }) => {
    var _a, _b;
    const session = useResolvedSession();
    const chatUserId = session.userInfo.id;
    const [usersLoading] = useUsers();
    const [endusersLoading] = useEndusers();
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
        && _jsx(MessageAttachments, { message: message, chatUserId: chatUserId, imageDimensions: imageDimensions }));
    const messageComponent = IN_REACT_WEB ? (_jsxs(Flex, { column: true, flex: 1, children: [_jsx(Typography, { component: "div", style: {
                    ...textStyle,
                    ...textBGStyle,
                    marginBottom: attachments ? '4px' : undefined,
                }, children: _jsx(HTMLMessage, { html: message.html || message.message.split('\n').join('<br/>') }) }), quote &&
                _jsx(Typography, { title: `Quoting: ${quote}`, style: {
                        ...textStyle, ...textBGStyle,
                        backgroundColor: undefined, color: 'black',
                        borderLeft: '1px solid black', borderRadius: 0, borderWidth: 2, marginTop: 2, paddingTop: 1, paddingBottom: 1,
                    }, children: truncate_string(quote, { length: 75, showEllipsis: true }) }), attachments] })) : (_jsxs(Flex, { flex: 1, children: [_jsx(Flex, { style: { ...textBGStyle }, alignItems: "center", children: _jsx(Typography, { style: { ...textStyle }, children: message.html
                        ? _jsx(HTMLMessage, { html: message.html })
                        : message.message }) }), _jsx(Flex, { justifyContent: message.senderId === chatUserId ? 'flex-end' : 'flex-start', style: { width: '100%' }, children: attachments })] }));
    const isSender = session.userInfo.id === message.senderId;
    const userOrEnduser = ((isSender ? session.userInfo : undefined)
        || (value_is_loaded(usersLoading) ? usersLoading.value.find(u => u.id === message.senderId) : undefined)
        || (value_is_loaded(endusersLoading) ? endusersLoading.value.find(e => e.id === message.senderId) : undefined));
    const senderName = (userOrEnduser === null || userOrEnduser === void 0 ? void 0 : userOrEnduser.displayName) || user_display_name(userOrEnduser);
    const displayPicture = senderName
        ? (_jsx(Tooltip, { label: senderName, placement: "top", enterDelay: 300, style: { display: 'inline-flex', flexShrink: 0, maxWidth: '10%' }, children: _jsx(DisplayPicture, { user: userOrEnduser, size: iconSize }) }))
        : (_jsx(DisplayPicture, { style: { maxWidth: '10%' }, user: userOrEnduser, size: iconSize }));
    return (_jsxs(Flex, { column: true, children: [showDate && (_jsx(Flex, { alignSelf: "center", style: IN_REACT_WEB
                    ? {}
                    : {
                        marginTop: 8
                    }, children: _jsx(Typography, { children: formatted_date(new Date(message.createdAt)) }) })), showName && (_jsx(Typography, { style: {
                    fontSize: 13, opacity: 0.8,
                    marginRight: isSender ? `${iconSize + 12}px` : 0,
                    marginLeft: isSender ? 'auto' : `${iconSize + 12}px`,
                    marginTop: 0, marginBottom: 0,
                }, children: senderName })), _jsxs(Flex, { style: { margin: 5, marginTop: showName ? 0 : 5, flexWrap: 'nowrap', ...style }, children: [message.senderId !== chatUserId && displayPicture, messageComponent, message.senderId === chatUserId && displayPicture] })] }));
};
export const SecureLinkText = ({ secureName }) => {
    const [file, setFile] = useState();
    useFileForSecureName({ secureName, onLoad: setFile });
    if (!file)
        return null;
    return (_jsx(Typography, { style: {
            cursor: 'pointer',
            textDecoration: 'underline',
        }, onClick: () => {
            if (IN_REACT_WEB) {
                window.open(file.downloadURL, "_blank");
            }
            else {
                // todo: allow a function prop for handling open without requiring ReactNative in this package
                // require('react-native').Linking.openURL(file.downloadURL)
            }
        }, children: file.name }));
};
export const MessageAttachments = ({ message, chatUserId, imageDimensions }) => {
    if (!message.attachments)
        return null;
    if (message.attachments.length === 0)
        return null;
    return (_jsxs(Flex, { column: true, alignSelf: message.senderId === chatUserId ? "flex-end" : "flex-start", children: [message.attachments.filter(a => !a.type.startsWith('image') && !a.type.startsWith('video')).map(a => (_jsx(Flex, { style: {
                    marginRight: message.senderId === chatUserId ? 0 : 10,
                    marginLeft: message.senderId === chatUserId ? 10 : 0,
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                }, children: _jsx(SecureLinkText, { secureName: a.secureName }) }, a.secureName))), message.attachments.filter(a => a.type.startsWith('image')).map(a => (_jsx(Flex, { style: {
                    marginRight: message.senderId === chatUserId ? 0 : 10,
                    marginLeft: message.senderId === chatUserId ? 10 : 0,
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                    ...imageDimensions,
                }, children: _jsx(SecureImage, { secureName: a.secureName, alt: "image attachment", ...imageDimensions }) }, a.secureName))), message.attachments.filter(a => a.type.startsWith('video')).map(a => (_jsx(Flex, { style: {
                    justifyContent: message.senderId === chatUserId ? "flex-end" : "flex-start",
                    ...imageDimensions,
                }, children: _jsx(SecureVideo, { secureName: a.secureName, ...imageDimensions }) }, a.secureName)))] }));
};
/** @deprecated */
export const MessagesWithHeader = ({ resolveSenderName, messages, chatUserId, Header = MessagesHeader, headerProps, style, imageDimensions, showNames, ...messageStyles }) => (_jsx(LoadingLinear, { data: messages, render: messages => {
        let lastDate = 0;
        return (_jsxs(Flex, { column: true, flex: 1, style: { ...style, overflowY: 'scroll' }, children: [Header && _jsx(Header, { ...headerProps }), _jsx(List, { reverse: true, items: messages, render: (message) => {
                        // show after 10+ minute exchanges 
                        const timestamp = new Date(message.createdAt).getTime();
                        const shouldShowDate = timestamp > (lastDate + 1000 * 60 * 10);
                        if (shouldShowDate) {
                            lastDate = timestamp;
                        }
                        return (_jsx(Flex, { column: true, children: _jsx(Message, { showName: showNames, message: message, imageDimensions: imageDimensions, showDate: shouldShowDate, ...messageStyles }) }));
                    } })] }));
    } }));
export const Messages = ({ resolveSenderName, messages, chatUserId, headerProps, style, imageDimensions, markRead, showNames, ...messageStyles }) => {
    const session = useResolvedSession();
    const [, { findById, updateLocalElement: updateRoom }] = useChatRooms();
    const markReadRef = useRef('');
    useEffect(() => {
        var _a, _b;
        var _c;
        if (!markRead)
            return;
        if (!value_is_loaded(messages))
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
    return (_jsx(LoadingLinear, { data: messages, render: _messages => {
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
            return (_jsx(List, { items: sorted, scrollToBottom: true, style: style, render: (message) => {
                    var _a, _b;
                    return (_jsx(Message, { message: message, imageDimensions: imageDimensions, showDate: (_a = showDateForMessage[message.id]) === null || _a === void 0 ? void 0 : _a.showDate, showName: showNames && ((_b = showDateForMessage[message.id]) === null || _b === void 0 ? void 0 : _b.showName), ...messageStyles }));
                } }));
        } }));
};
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
    backgroundColor: PRIMARY_HEX,
    cursor: "default",
};
const defaultMessageNameStyle = {
    textAlign: 'right',
};
const defaultMessagePreviewStyle = {
    textAlign: 'right',
};
export const resolve_chat_room_name = (room, displayInfo, userType, currentUserId) => {
    var _a, _b;
    var _c, _d, _e, _f, _g;
    if (room.recentSender !== currentUserId) {
        return user_display_name(displayInfo[(_c = room.recentSender) !== null && _c !== void 0 ? _c : '']);
    }
    if (userType === 'user') {
        return user_display_name(displayInfo[(_e = (_d = (_a = room === null || room === void 0 ? void 0 : room.enduserIds) === null || _a === void 0 ? void 0 : _a[0]) !== null && _d !== void 0 ? _d : room.creator) !== null && _e !== void 0 ? _e : '']);
    }
    if (userType === 'enduser') {
        return user_display_name(displayInfo[(_g = (_f = (_b = room === null || room === void 0 ? void 0 : room.userIds) === null || _b === void 0 ? void 0 : _b[0]) !== null && _f !== void 0 ? _f : room.creator) !== null && _g !== void 0 ? _g : '']);
    }
    return '';
};
const ConversationPreview = ({ onClick, selected, room, style, displayInfo, selectedStyle }) => {
    var _a;
    const session = useResolvedSession();
    return (_jsxs(Flex, { flex: 1, column: true, onClick: () => !selected && (onClick === null || onClick === void 0 ? void 0 : onClick(room)), style: selected ? (selectedStyle !== null && selectedStyle !== void 0 ? selectedStyle : defaultSidebarItemStyleSelected) : (style !== null && style !== void 0 ? style : defaultSidebarItemStyle), children: [_jsx(Typography, { style: defaultMessageNameStyle, children: resolve_chat_room_name(room, displayInfo, session.type, session.userInfo.id) }), _jsx(Typography, { style: defaultMessagePreviewStyle, children: (_a = room.recentMessage) !== null && _a !== void 0 ? _a : room.title })] }));
};
const PreviewWithData = ({ PreviewComponent = ConversationPreview, ...props }) => {
    const [displayInfo] = useChatRoomDisplayInfo(props.room.id);
    return (_jsx(PreviewComponent, { displayInfo: value_is_loaded(displayInfo) ? displayInfo.value : {}, ...props }));
};
export const Conversations = ({ rooms, selectedRoom, onRoomSelect, PreviewComponent = ConversationPreview, style, selectedItemStyle, itemStyle }) => (_jsx(LoadingLinear, { data: rooms, render: rooms => _jsx(List, { items: [...rooms].sort((r1, r2) => new Date(r2.updatedAt).getTime() - new Date(r1.updatedAt).getTime()), style: style !== null && style !== void 0 ? style : defaultSidebarStyle, onClick: r => onRoomSelect(r.id), render: (room, { onClick, index }) => _jsx(PreviewWithData, { room: room, onClick: onClick, selected: selectedRoom === room.id, selectedStyle: selectedItemStyle, style: itemStyle, PreviewComponent: PreviewComponent }, room.id) }) }));
// deprecated while Conversations relies on useResolvedSession
export const EndusersConversations = ({ enduserId, ...p }) => _jsx(Conversations, { ...p, rooms: useChatRooms()[0] });
// deprecated while Conversations relies on useResolvedSession
export const UsersConversations = ({ userId, ...p }) => _jsx(Conversations, { ...p, rooms: useChatRooms()[0] });
const defaultSplitChatStyle = {};
export const SplitChat = ({ session, type, style = defaultSplitChatStyle }) => {
    const [selectedRoom, setSelectedRoom] = useState('');
    const [messages] = useChats(selectedRoom);
    return (_jsxs(Flex, { row: true, style: style, flex: 1, children: [_jsx(Flex, { column: true, flex: 1, children: type === 'user'
                    ? _jsx(UsersConversations, { userId: session.userInfo.id, selectedRoom: selectedRoom, onRoomSelect: setSelectedRoom })
                    : _jsx(EndusersConversations, { selectedRoom: selectedRoom, enduserId: session.userInfo.id, onRoomSelect: setSelectedRoom }) }), _jsx(Flex, { column: true, flex: 2, style: { borderRadius: 5 }, children: selectedRoom &&
                    _jsxs(_Fragment, { children: [_jsx(Flex, { row: true, flex: 8, children: _jsx(Messages, { messages: messages, chatUserId: session.userInfo.id }) }), _jsx(Flex, { row: true, flex: 1, style: { marginLeft: 10, marginRight: 10 }, children: _jsx(SendMessage, { roomId: selectedRoom }) })] }) })] }));
};
export const UserChatSplit = ({ style = defaultSplitChatStyle }) => {
    const session = useSession();
    return (_jsx(SplitChat, { session: session, type: "user", style: style }));
};
export const EnduserChatSplit = ({ style = defaultSplitChatStyle }) => {
    const session = useEnduserSession();
    return (_jsx(SplitChat, { session: session, type: "enduser", style: style }));
};
const defaultColorForStatus = {
    Active: '#15ba11',
    Away: '#FFD125',
    Unavailable: '#DC1717'
};
export const UserActiveBadge = ({ user, style, size, activeThresholdMS, inactiveThresholdMS }) => {
    const status = user_is_active(user, { activeThresholdMS, inactiveThresholdMS });
    if (status === null || status === 'Unavailable')
        return null;
    return (_jsx(Badge, { color: defaultColorForStatus[status], size: size, style: style }));
};
export const AttendeesList = ({ roomId, style, attendeeStyle }) => {
    var _a, _b;
    var _c, _d;
    const [, { findById: findRoom }] = useChatRooms({ dontFetch: true });
    const displayInfo = useUserAndEnduserDisplayInfo();
    const room = findRoom(roomId);
    if (!room)
        return null;
    if (!(((_a = room.enduserIds) === null || _a === void 0 ? void 0 : _a.length) || ((_b = room.userIds) === null || _b === void 0 ? void 0 : _b.length)))
        throw new Error("This room has no users or endusers");
    return (_jsx(Flex, { flex: 1, column: true, style: style, children: [...(_c = room.userIds) !== null && _c !== void 0 ? _c : [], ...(_d = room.enduserIds) !== null && _d !== void 0 ? _d : []].map(id => (_jsx(Typography, { style: { fontSize: 18, narginBottom: 10, ...attendeeStyle }, children: user_display_name(displayInfo[id]) }))) }));
};
export const CreateChatRoom = ({ roomTitle: defaultRoomTitle = "Group Chat", onSuccess, onError, roomType, aboutEnduserId, addedUserIds = [], ...props }) => {
    const [, { createElement: createRoom }] = useChatRooms({ dontFetch: true });
    const [roomTitle, setRoomTitle] = useState(defaultRoomTitle !== null && defaultRoomTitle !== void 0 ? defaultRoomTitle : '');
    const handleCreateRoom = useCallback(({ users, endusers }) => {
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
    return (_jsx(UserAndEnduserSelector, { ...props, onSelect: handleCreateRoom, initialSelected: addedUserIds, titleInput: _jsx(TextField, { autoFocus: true, value: roomTitle, onChange: t => setRoomTitle(t), style: {
                width: props.searchBarPlacement !== 'top'
                    ? '100%'
                    : undefined
            }, label: "Title", placeholder: "Enter conversation title...", size: "small" }) }));
};
//# sourceMappingURL=chat.js.map