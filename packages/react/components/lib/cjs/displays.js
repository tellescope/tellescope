"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replace_links = exports.useDisplayInfoForSenderId = exports.ResolveDisplayName = exports.DisplayNameForUser = exports.DisplayNameForEnduser = exports.ResolveDisplayPicture = exports.DisplayPictureForUser = exports.DisplayPictureForEnduser = exports.DisplayPictureForSelf = exports.useUserForId = exports.useEnduserForId = exports.elapsed_time_display_string = exports.DisplayPicture = exports.SecureVideo = exports.SecureImage = exports.useFileForSecureName = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const utilities_1 = require("@tellescope/utilities");
const index_1 = require("./index");
const mui_1 = require("./mui");
const _1 = require(".");
const layout_1 = require("./layout");
// supports actual secureName as well as URL values
const useFileForSecureName = ({ secureName, onError, cacheKey = secureName, onLoad, preferInBrowser, }) => {
    var _a;
    const session = (0, _1.useResolvedSession)();
    const [loadedImages, setLoadedImages] = (0, react_1.useState)([]);
    const fetchRef = (0, react_1.useRef)({});
    (0, react_1.useEffect)(() => {
        if (!secureName)
            return;
        if (secureName.startsWith('http'))
            return; // not actually a secureName
        if (loadedImages.find(i => i.cacheKey === cacheKey))
            return;
        if (fetchRef.current[cacheKey])
            return; // already fetching
        fetchRef.current[cacheKey] = true;
        session === null || session === void 0 ? void 0 : session.api.files.file_download_URL({ secureName, preferInBrowser }).then(({ downloadURL, name }) => {
            onLoad === null || onLoad === void 0 ? void 0 : onLoad({ downloadURL, name });
            if (name.toLowerCase().endsWith('heic') || name.toLowerCase().endsWith('heif')) {
                (0, index_1.convertHEIC)(downloadURL)
                    .then(downloadURL => {
                    setLoadedImages(ls => [...ls, { uri: downloadURL, cacheKey, name }]);
                })
                    .catch(console.error);
            }
            else {
                setLoadedImages(ls => [...ls, { uri: downloadURL, cacheKey, name }]);
            }
        }).catch(err => {
            if (onError)
                onError === null || onError === void 0 ? void 0 : onError(err);
            else
                console.warn("Error getting url for DisplayPicture", err);
        });
    }, [cacheKey, fetchRef, secureName, loadedImages, onError, session, onLoad, preferInBrowser]);
    return (secureName.startsWith('http')
        ? secureName
        : (((_a = loadedImages.find(i => i.cacheKey === cacheKey)) === null || _a === void 0 ? void 0 : _a.uri) || ''));
};
exports.useFileForSecureName = useFileForSecureName;
const SecureImage = ({ secureName, placeholder, onImageClick, ...props }) => {
    const loadedImage = (0, exports.useFileForSecureName)({ secureName });
    // if user doesn't have picture, or it's still loading
    if (loadedImage === '')
        return placeholder !== null && placeholder !== void 0 ? placeholder : null;
    return ((0, jsx_runtime_1.jsx)(layout_1.Image, { src: loadedImage, ...props, onClick: () => onImageClick === null || onImageClick === void 0 ? void 0 : onImageClick({ src: loadedImage }) }));
};
exports.SecureImage = SecureImage;
const SecureVideo = ({ secureName, placeholder, ...props }) => {
    const loadedVideo = (0, exports.useFileForSecureName)({ secureName });
    // if user doesn't have picture, or it's still loading
    if (loadedVideo === '')
        return placeholder !== null && placeholder !== void 0 ? placeholder : null;
    return ((0, jsx_runtime_1.jsx)(layout_1.Video, { src: loadedVideo, dimensions: props }));
};
exports.SecureVideo = SecureVideo;
const DisplayPicture = ({ user, onError, ...avatarProps }) => {
    var _a, _b;
    var _c, _d, _e;
    const loadedImage = (0, exports.useFileForSecureName)({
        secureName: (_c = user === null || user === void 0 ? void 0 : user.avatar) !== null && _c !== void 0 ? _c : '',
        cacheKey: ((_d = user === null || user === void 0 ? void 0 : user.id) !== null && _d !== void 0 ? _d : '') + ((_e = user === null || user === void 0 ? void 0 : user.avatar) !== null && _e !== void 0 ? _e : ''),
    });
    // if user doesn't have picture, or it's still loading
    if (loadedImage === '') {
        const letters = `${(user === null || user === void 0 ? void 0 : user.fname) ? user.fname[0] : ''}${(user === null || user === void 0 ? void 0 : user.lname) ? user.lname[0] : ''}`;
        return ((0, jsx_runtime_1.jsx)(mui_1.Avatar, { letters: letters || ((_b = (_a = user === null || user === void 0 ? void 0 : user.displayName) === null || _a === void 0 ? void 0 : _a.substring(0, 2)) === null || _b === void 0 ? void 0 : _b.toUpperCase()), ...avatarProps }));
    }
    return ((0, jsx_runtime_1.jsx)(mui_1.Avatar, { ...avatarProps, src: loadedImage }));
};
exports.DisplayPicture = DisplayPicture;
const elapsed_time_display_string = (date) => {
    const elapsedSeconds = (Date.now() - date.getTime()) / 1000;
    if (elapsedSeconds < 60)
        return `${Math.ceil(elapsedSeconds)} seconds ago`;
    if (elapsedSeconds < 60 * 60) {
        return `${Math.floor(elapsedSeconds / (60))} minutes ago`;
    }
    if (elapsedSeconds < 60 * 60 * 24) {
        return `${Math.floor(elapsedSeconds / (60 * 60))} hours ago`;
    }
    return `${Math.floor(elapsedSeconds / (60 * 60 * 24))} days ago`;
};
exports.elapsed_time_display_string = elapsed_time_display_string;
const useEnduserForId = (enduserId) => {
    const [, { findById }] = (0, index_1.useEndusers)();
    return findById(enduserId);
};
exports.useEnduserForId = useEnduserForId;
const useUserForId = (userId) => {
    const [usersLoading] = (0, index_1.useUsers)();
    return (0, index_1.value_is_loaded)(usersLoading) ? usersLoading.value.find(u => u.id === userId) : undefined;
};
exports.useUserForId = useUserForId;
const DisplayPictureForSelf = (props) => {
    const user = (0, _1.useResolvedSession)().userInfo;
    return (0, jsx_runtime_1.jsx)(exports.DisplayPicture, { user: user, ...props });
};
exports.DisplayPictureForSelf = DisplayPictureForSelf;
const DisplayPictureForEnduser = ({ id, ...props }) => {
    const enduser = (0, exports.useEnduserForId)(id);
    return (0, jsx_runtime_1.jsx)(exports.DisplayPicture, { user: enduser, ...props });
};
exports.DisplayPictureForEnduser = DisplayPictureForEnduser;
const DisplayPictureForUser = ({ id, ...props }) => {
    const user = (0, exports.useUserForId)(id);
    return (0, jsx_runtime_1.jsx)(exports.DisplayPicture, { user: user, ...props });
};
exports.DisplayPictureForUser = DisplayPictureForUser;
const ResolveDisplayPicture = ({ type, ...props }) => {
    if (type === 'enduser')
        return (0, jsx_runtime_1.jsx)(exports.DisplayPictureForEnduser, { ...props });
    return (0, jsx_runtime_1.jsx)(exports.DisplayPictureForUser, { ...props });
};
exports.ResolveDisplayPicture = ResolveDisplayPicture;
const DisplayNameForEnduser = ({ id, ...props }) => {
    const enduser = (0, exports.useEnduserForId)(id);
    if (!enduser)
        return null;
    return (0, jsx_runtime_1.jsx)(index_1.Typography, { ...props, children: (0, utilities_1.user_display_name)(enduser) });
};
exports.DisplayNameForEnduser = DisplayNameForEnduser;
const DisplayNameForUser = ({ id, ...props }) => {
    const user = (0, exports.useUserForId)(id);
    if (!user)
        return null;
    return (0, jsx_runtime_1.jsx)(index_1.Typography, { ...props, children: (0, utilities_1.user_display_name)(user) });
};
exports.DisplayNameForUser = DisplayNameForUser;
const ResolveDisplayName = ({ type, ...props }) => {
    if (type === 'enduser')
        return (0, jsx_runtime_1.jsx)(exports.DisplayNameForEnduser, { ...props });
    return (0, jsx_runtime_1.jsx)(exports.DisplayNameForUser, { ...props });
};
exports.ResolveDisplayName = ResolveDisplayName;
const useDisplayInfoForSenderId = (id) => {
    var _a;
    const session = (0, _1.useResolvedSession)();
    const [, { findById: findUser }] = (0, index_1.useUsers)();
    const [, { findById: findEnduser }] = (0, index_1.useEndusers)();
    if (session.userInfo.id === id)
        return session.userInfo;
    return (_a = findUser(id)) !== null && _a !== void 0 ? _a : findEnduser(id);
};
exports.useDisplayInfoForSenderId = useDisplayInfoForSenderId;
const WHITE_SPACE_EXP = /^\s*$/;
const is_whitespace = (str) => WHITE_SPACE_EXP.test(str);
const [LINK_START, LINK_END, TEXT_START, TEXT_END, STYLE_START, STYLE_END] = [0, 1, 2, 3, 4, 5];
const find_link = (text, startFrom) => {
    let start = 0;
    let state = LINK_START;
    let linkChars = [];
    const linkTextChars = [];
    for (let i = startFrom || 0; i < text.length; i++) {
        const char = text[i];
        if (state === LINK_START) {
            if (char === '{') {
                start = i;
                state = LINK_END;
            }
        }
        else if (state === LINK_END) {
            if (char === '}') {
                state = TEXT_START;
            }
            else {
                linkChars.push(char);
            }
        }
        else if (state === TEXT_START) {
            if (char === '[') {
                state = TEXT_END;
            }
            else if (!is_whitespace(char)) { // only allow whitespace between {link} and [linkText]
                start = 0;
                linkChars = [];
                state = LINK_START; // start seeking new link
            }
        }
        else {
            if (char === ']') {
                return {
                    start,
                    end: i,
                    link: linkChars.join(''),
                    linkText: linkTextChars.join('')
                };
            }
            else {
                linkTextChars.push(char);
            }
        }
    }
    return undefined;
};
const find_link_style = (text, startFrom) => {
    let state = STYLE_START;
    const textChars = [];
    const styleChars = [];
    for (let i = startFrom || 0; i < text.length; i++) {
        const char = text[i];
        if (state === STYLE_START) {
            if (char === '<') {
                state = STYLE_END;
            }
            else {
                textChars.push(char);
            }
        }
        else if (state === STYLE_END) {
            if (char === '>') {
                return {
                    unstyledText: textChars.join(''),
                    style: styleChars.join(''),
                };
            }
            else {
                styleChars.push(char);
            }
        }
    }
    return { unstyledText: text, style: '' };
};
const replace_links = (html) => {
    let foundLink = undefined;
    while ((foundLink = find_link(html))) {
        const { link, linkText } = foundLink;
        const { unstyledText: _unstyledText, style } = find_link_style(linkText);
        const linkTemplate = `{${link}}[${linkText}]`;
        if (linkText === "$LINK_ONLY") {
            if (html !== undefined && typeof html === 'string') {
                html = html.replace(linkTemplate, link);
            }
            continue;
        }
        // if _unstyled text is empty, undefined, etc, default to the link itself
        const unstyledText = ((typeof _unstyledText === 'string' && !(_unstyledText === null || _unstyledText === void 0 ? void 0 : _unstyledText.trim()))
            ? link
            : !_unstyledText
                ? link
                : _unstyledText === 'undefined'
                    ? link
                    : _unstyledText);
        const replacementHTML = (`<a${style ? ` style="${style}"` : ''} href="${link}" target="_blank">${unstyledText}</a>`);
        html = html.replace(linkTemplate, replacementHTML);
    }
    return (0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: (0, utilities_1.sanitize_user_html)(html) } });
};
exports.replace_links = replace_links;
//# sourceMappingURL=displays.js.map