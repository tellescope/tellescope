import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { sanitize_user_html, user_display_name } from "@tellescope/utilities";
import { useEndusers, Typography, value_is_loaded, useUsers, convertHEIC, } from "./index";
import { Avatar } from "./mui";
import { useResolvedSession } from ".";
import { Image, Video } from "./layout";
// supports actual secureName as well as URL values
export const useFileForSecureName = ({ secureName, onError, cacheKey = secureName, onLoad, preferInBrowser, }) => {
    var _a;
    const session = useResolvedSession();
    const [loadedImages, setLoadedImages] = useState([]);
    const fetchRef = useRef({});
    useEffect(() => {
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
                convertHEIC(downloadURL)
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
export const SecureImage = ({ secureName, placeholder, onImageClick, ...props }) => {
    const loadedImage = useFileForSecureName({ secureName });
    // if user doesn't have picture, or it's still loading
    if (loadedImage === '')
        return placeholder !== null && placeholder !== void 0 ? placeholder : null;
    return (_jsx(Image, { src: loadedImage, ...props, onClick: () => onImageClick === null || onImageClick === void 0 ? void 0 : onImageClick({ src: loadedImage }) }));
};
export const SecureVideo = ({ secureName, placeholder, ...props }) => {
    const loadedVideo = useFileForSecureName({ secureName });
    // if user doesn't have picture, or it's still loading
    if (loadedVideo === '')
        return placeholder !== null && placeholder !== void 0 ? placeholder : null;
    return (_jsx(Video, { src: loadedVideo, dimensions: props }));
};
export const DisplayPicture = ({ user, onError, ...avatarProps }) => {
    var _a, _b;
    var _c, _d, _e;
    const loadedImage = useFileForSecureName({
        secureName: (_c = user === null || user === void 0 ? void 0 : user.avatar) !== null && _c !== void 0 ? _c : '',
        cacheKey: ((_d = user === null || user === void 0 ? void 0 : user.id) !== null && _d !== void 0 ? _d : '') + ((_e = user === null || user === void 0 ? void 0 : user.avatar) !== null && _e !== void 0 ? _e : ''),
    });
    // if user doesn't have picture, or it's still loading
    if (loadedImage === '') {
        const letters = `${(user === null || user === void 0 ? void 0 : user.fname) ? user.fname[0] : ''}${(user === null || user === void 0 ? void 0 : user.lname) ? user.lname[0] : ''}`;
        return (_jsx(Avatar, { letters: letters || ((_b = (_a = user === null || user === void 0 ? void 0 : user.displayName) === null || _a === void 0 ? void 0 : _a.substring(0, 2)) === null || _b === void 0 ? void 0 : _b.toUpperCase()), ...avatarProps }));
    }
    return (_jsx(Avatar, { ...avatarProps, src: loadedImage }));
};
export const elapsed_time_display_string = (date) => {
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
export const useEnduserForId = (enduserId) => {
    const [, { findById }] = useEndusers();
    return findById(enduserId);
};
export const useUserForId = (userId) => {
    const [usersLoading] = useUsers();
    return value_is_loaded(usersLoading) ? usersLoading.value.find(u => u.id === userId) : undefined;
};
export const DisplayPictureForSelf = (props) => {
    const user = useResolvedSession().userInfo;
    return _jsx(DisplayPicture, { user: user, ...props });
};
export const DisplayPictureForEnduser = ({ id, ...props }) => {
    const enduser = useEnduserForId(id);
    return _jsx(DisplayPicture, { user: enduser, ...props });
};
export const DisplayPictureForUser = ({ id, ...props }) => {
    const user = useUserForId(id);
    return _jsx(DisplayPicture, { user: user, ...props });
};
export const ResolveDisplayPicture = ({ type, ...props }) => {
    if (type === 'enduser')
        return _jsx(DisplayPictureForEnduser, { ...props });
    return _jsx(DisplayPictureForUser, { ...props });
};
export const DisplayNameForEnduser = ({ id, ...props }) => {
    const enduser = useEnduserForId(id);
    if (!enduser)
        return null;
    return _jsx(Typography, { ...props, children: user_display_name(enduser) });
};
export const DisplayNameForUser = ({ id, ...props }) => {
    const user = useUserForId(id);
    if (!user)
        return null;
    return _jsx(Typography, { ...props, children: user_display_name(user) });
};
export const ResolveDisplayName = ({ type, ...props }) => {
    if (type === 'enduser')
        return _jsx(DisplayNameForEnduser, { ...props });
    return _jsx(DisplayNameForUser, { ...props });
};
export const useDisplayInfoForSenderId = (id) => {
    var _a;
    const session = useResolvedSession();
    const [, { findById: findUser }] = useUsers();
    const [, { findById: findEnduser }] = useEndusers();
    if (session.userInfo.id === id)
        return session.userInfo;
    return (_a = findUser(id)) !== null && _a !== void 0 ? _a : findEnduser(id);
};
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
export const replace_links = (html) => {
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
    return _jsx("span", { dangerouslySetInnerHTML: { __html: sanitize_user_html(html) } });
};
//# sourceMappingURL=displays.js.map