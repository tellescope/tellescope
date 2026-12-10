import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useState } from "react";
import { HoverPaper, LoadingLinear, ScrollingList, useForumPosts, useForums, Link, LabeledIconButton, usePostComments, Form, SubmitButton, useModalIconButton, IconModal, ResolveDisplayPicture, elapsed_time_display_string, ResolveDisplayName, useResolvedSession, DeleteWithConfimrationIcon, DisplayPicture, } from "../index";
import { Divider, Grid, LinearProgress, Paper, TextField, Typography } from "@mui/material";
import { usePostLiking, } from "./hooks";
import { sanitize_user_html, truncate_string, user_is_admin } from "@tellescope/utilities";
import LikeIcon from "@mui/icons-material/ThumbUp";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import EditIcon from '@mui/icons-material/Edit';
export const RSVPAvatar = ({ rsvp, size = 20, style }) => (_jsx(DisplayPicture, { size: size, style: style, letters: rsvp.avatar ? undefined : rsvp.displayName[0], user: {
        id: rsvp.creator,
        avatar: rsvp.avatar,
    } }));
export const ResolvedContent = ({ textContent, htmlContent, style }) => {
    if (htmlContent) {
        return (_jsx("div", { style: style, dangerouslySetInnerHTML: {
                __html: sanitize_user_html(htmlContent),
            } }));
    }
    return _jsx(Typography, { children: textContent });
};
const formFieldStyle = {
    width: '100%',
    marginBottom: 8,
};
export const PostEditor = ({ existingPost, forumId, onSuccess }) => {
    var _a, _b;
    const [, { createElement: createPost, updateElement: updatePost }] = useForumPosts({ dontFetch: true });
    const [title, setTitle] = useState((_a = existingPost === null || existingPost === void 0 ? void 0 : existingPost.title) !== null && _a !== void 0 ? _a : '');
    const [textContent, setTextContent] = useState((_b = existingPost === null || existingPost === void 0 ? void 0 : existingPost.textContent) !== null && _b !== void 0 ? _b : '');
    const [error, setError] = useState('');
    const handleSubmit = useCallback(async () => {
        var _a;
        setError('');
        try {
            const post = await (existingPost
                ? updatePost(existingPost.id, { title, textContent })
                : createPost({ title, textContent, forumId, htmlContent: '' }));
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(post);
            setTitle('');
            setTextContent('');
        }
        catch (err) {
            setError((_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err.toString());
        }
    }, [title, textContent, forumId, onSuccess, createPost]);
    return (_jsx(Form, { onSubmit: handleSubmit, style: { width: '100%' }, children: _jsxs(Grid, { container: true, direction: "column", alignItems: "center", children: [_jsx(Typography, { style: { ...formFieldStyle, fontSize: 18, fontWeight: 600 }, children: "Add Post" }), _jsx(TextField, { autoFocus: true, label: "Title", required: true, style: formFieldStyle, value: title, onChange: e => setTitle(e.target.value) }), _jsx(TextField, { label: "Content", required: true, multiline: true, minRows: 4, maxRows: 4, style: formFieldStyle, value: textContent, onChange: e => setTextContent(e.target.value) }), _jsx(SubmitButton, { submitText: "Add Post", submittingText: "Posting...", disabled: !(title && textContent)
                        || (existingPost && title === existingPost.title && textContent === existingPost.textContent), style: { width: '100%', ...formFieldStyle } }), _jsx(Typography, { color: "error", style: formFieldStyle, children: error })] }) }));
};
export const CreateComment = ({ forumId, postId, onSuccess, threadId, replyTo }) => {
    const [, { createElement: createComment }] = usePostComments({ dontFetch: true });
    const [, { findById: findPost, updateLocalElement: updateLocalPost }] = useForumPosts({ dontFetch: true });
    const post = findPost(postId);
    const [textContent, setTextContent] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const handleSubmit = useCallback(async () => {
        var _a;
        setError('');
        setSubmitting(true);
        try {
            const comment = await createComment({ textContent, forumId, postId, htmlContent: '', threadId, replyTo: replyTo || threadId });
            setTextContent('');
            if (post) {
                updateLocalPost(post.id, { numComments: post.numComments + 1 });
            }
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(comment);
        }
        catch (err) {
            setError((_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err.toString());
        }
        finally {
            setSubmitting(false);
        }
    }, [textContent, forumId, postId, post, updateLocalPost, onSuccess, createComment]);
    return (_jsx(Form, { onSubmit: handleSubmit, style: formFieldStyle, children: _jsxs(Grid, { container: true, children: [_jsx(Typography, { style: { ...formFieldStyle, fontSize: 16, fontWeight: 600 }, children: "Add Comment" }), _jsx(TextField, { label: "Comment", placeholder: "Enter a comment...", required: true, multiline: true, style: formFieldStyle, size: "small", minRows: 3, maxRows: 3, value: textContent, onChange: e => setTextContent(e.target.value) }), _jsxs(Grid, { container: true, wrap: "nowrap", justifyContent: "space-between", children: [_jsx(Grid, { container: true, children: _jsx(Typography, { color: "error", style: formFieldStyle, children: error }) }), _jsx(SubmitButton, { submitText: "Post", submittingText: "Post", submitting: submitting, style: { ...formFieldStyle, width: 110 }, disabled: !(textContent) })] })] }) }));
};
const POST_MAX_WIDTH = '700px';
export const PostView = ({ forumId, postId, maxHeightPost, maxHeightComments, redirectLink, onDelete, }) => {
    const session = useResolvedSession();
    const editPostProps = useModalIconButton({ Icon: EditIcon, label: "Edit Post" });
    const [, { findById: findPost, removeElement: deletePost }] = useForumPosts({ loadFilter: { forumId } });
    const [, { filtered, doneLoading, loadMore }] = usePostComments({ loadFilter: { forumId, postId } });
    const post = findPost(postId);
    const commentsLoading = filtered(c => c.forumId === forumId && c.postId === postId);
    if (post === null)
        return (_jsxs(_Fragment, { children: [_jsx(Typography, { children: "This post has been deleted" }), redirectLink && _jsx(Link, { to: redirectLink, children: "Go back to Community" })] }));
    if (post === undefined)
        return _jsx(LinearProgress, {});
    return (_jsxs(Grid, { container: true, direction: "column", wrap: "nowrap", children: [_jsxs(Grid, { container: true, direction: "column", wrap: "nowrap", style: {
                    maxHeight: maxHeightPost,
                    overflowY: 'auto',
                    maxWidth: POST_MAX_WIDTH
                }, children: [_jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [_jsx(Typography, { style: { fontSize: 20, fontWeight: 600 }, children: post.title }), (session.type === 'user' || post.creator === session.userInfo.id) &&
                                _jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", children: [_jsx(IconModal, { ...editPostProps, children: _jsx(PostEditor, { existingPost: post, forumId: post.forumId, onSuccess: () => editPostProps.setOpen(false) }) }), _jsx(DeleteWithConfimrationIcon, { modelName: "Post", title: "Delete Post", description: "Do you wish to permanently delete this post?", action: () => deletePost(post.id).then(onDelete).catch(console.error) })] }) })] }), _jsx(Divider, { flexItem: true, sx: { mb: 1 } }), _jsx(ResolvedContent, { ...post }), _jsx(Divider, { flexItem: true, sx: { my: 1 } })] }), _jsxs(Grid, { container: true, direction: "column", style: { maxWidth: POST_MAX_WIDTH }, children: [_jsx(Grid, { item: true, justifyContent: "flex-start", style: { marginTop: 15, width: '100%' }, children: _jsx(CreateComment, { forumId: forumId, postId: postId }) }), _jsx(Grid, { item: true, children: _jsx(LoadingLinear, { data: commentsLoading, render: comments => (_jsx(ScrollingList, { items: comments, maxHeight: maxHeightComments, doneLoading: doneLoading, loadMore: loadMore, title: "Comments", emptyText: "Leave the first comment!", TitleComponent: ({ title }) => (_jsx(Grid, { container: true, children: _jsx(Typography, { style: { fontWeight: 600, fontSize: 18 }, children: title }) })), Item: ({ item: comment }) => (_jsx(Paper, { elevation: 3, sx: { padding: 1, py: 2, marginBottom: 1, maxWidth: POST_MAX_WIDTH }, children: _jsxs(Grid, { container: true, direction: "column", wrap: "nowrap", children: [_jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [_jsx(ResolveDisplayPicture, { ...comment.postedBy, size: 25 }), _jsxs(Grid, { container: true, direction: "column", justifyContent: "center", style: { marginLeft: 8 }, children: [_jsx(ResolveDisplayName, { ...comment.postedBy, style: { fontSize: 12 } }), _jsx(Typography, { sx: { fontSize: 11, opacity: .75 }, children: elapsed_time_display_string(new Date(comment.createdAt)) })] })] }), _jsx(Grid, { item: true, wrap: "nowrap", style: { marginTop: 4 }, children: _jsx(ResolvedContent, { ...comment, style: { fontSize: 14, wordWrap: 'break-word' } }) })] }) })) })) }) })] })] }));
};
export const PostPreview = ({ post, onClick, }) => {
    const { status, toggleLike } = usePostLiking({ postId: post.id, forumId: post.forumId });
    const underlineTextSX = {
        cursor: onClick ? 'pointer' : undefined,
        '&:hover': {
            textDecoration: onClick ? 'underline' : undefined,
        }
    };
    return (_jsxs(Grid, { container: true, direction: "column", sx: {
            p: {
                xs: 1,
                md: 3,
            }
        }, children: [_jsxs(Grid, { item: true, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(post), children: [_jsxs(Grid, { container: true, wrap: "nowrap", children: [_jsx(ResolveDisplayPicture, { ...post.postedBy }), _jsxs(Grid, { container: true, direction: "column", justifyContent: "center", style: { marginLeft: 8 }, children: [_jsx(Grid, { item: true, children: _jsx(ResolveDisplayName, { ...post.postedBy, style: { fontSize: 14, fontWeight: 600 } }) }), _jsx(Grid, { item: true, children: _jsx(Typography, { sx: { fontSize: 12, opacity: .75 }, children: elapsed_time_display_string(new Date(post.createdAt)) }) })] })] }), _jsxs(Grid, { item: true, sx: { my: 1, ...underlineTextSX }, children: [_jsx(Typography, { style: { fontWeight: 'bold', fontSize: 18 }, children: post.title }), _jsx(Typography, { noWrap: true, children: _jsx(ResolvedContent, { style: { fontSize: 15, maxHeight: 100 }, ...post, textContent: truncate_string(post.textContent, { length: 200, showEllipsis: true }) }) })] })] }), _jsxs(Grid, { container: true, children: [_jsxs(Grid, { container: true, alignItems: "center", style: { width: '64px' }, children: [_jsx(LabeledIconButton, { disabled: status === 'loading', Icon: LikeIcon, color: status === 'liked' ? 'primary' : 'inherit', onClick: toggleLike, size: 20, label: status === 'liked' ? 'Unlike' : "Like" }), _jsxs(Typography, { component: "span", children: ["(", post.numLikes, ")"] })] }), _jsxs(Grid, { container: true, alignItems: "center", onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(post), sx: {
                            width: '64px',
                            cursor: onClick ? 'pointer' : undefined,
                            '&:hover': {
                                textDecoration: onClick ? 'underline' : undefined,
                            }
                        }, children: [_jsx(ChatBubbleOutlineIcon, { style: { fontSize: 20, marginRight: 5 } }), _jsxs(Typography, { component: "span", children: ["(", post.numComments, ")"] })] })] })] }));
};
export const ForumView = ({ forumId, maxHeight, redirectLink, TitleComponent, onClickPost, onDelete, }) => {
    const session = useResolvedSession();
    const [, { findById: findForum, removeElement: deleteForum }] = useForums();
    const [, { filtered, doneLoading, loadMore }] = useForumPosts({ loadFilter: { forumId } });
    const postsLoading = filtered(p => p.forumId === forumId);
    const forum = findForum(forumId);
    const DefaultPostsTitleComponent = ({ title, titleStyle }) => {
        const addPostProps = useModalIconButton({
            Icon: AddCircleIcon,
            label: "Add Post"
        });
        return (_jsxs(Grid, { container: true, alignItems: "center", children: [_jsx(Typography, { style: { ...titleStyle, marginRight: 3 }, children: title }), _jsx(IconModal, { ...addPostProps, children: _jsx(PostEditor, { forumId: forumId, onSuccess: () => addPostProps.setOpen(false) }) }), user_is_admin({ ...session.userInfo, type: session.type }) &&
                    _jsx(DeleteWithConfimrationIcon, { modelName: "forum", title: "Delete Forum", description: "This will delete all of the posts, comments, etc. within the forum and cannot be reversed", action: () => deleteForum(forumId), typeToConfirm: forum === null || forum === void 0 ? void 0 : forum.title, onSuccess: onDelete })] }));
    };
    if (forum === null)
        return (_jsxs(_Fragment, { children: [_jsx(Typography, { children: "This forum has been deleted" }), redirectLink && _jsx(Link, { to: redirectLink, children: "Go back to Community" })] }));
    if (forum === undefined)
        return _jsx(LinearProgress, {});
    return (_jsx(LoadingLinear, { data: postsLoading, render: posts => (_jsx(ScrollingList, { items: posts, maxHeight: maxHeight, doneLoading: doneLoading, loadMore: loadMore, title: forum.title, emptyText: "Create the first post to start a discussion.", Item: ({ item }) => (_jsx(Paper, { elevation: 2, sx: { padding: 1, py: 2, marginBottom: 1 }, children: _jsx(PostPreview, { post: item, onClick: onClickPost }) })), TitleComponent: TitleComponent !== null && TitleComponent !== void 0 ? TitleComponent : DefaultPostsTitleComponent })) }));
};
// used in both user app and patient portal
export const ForumsList = ({ forums, onClick, maxHeight }) => {
    const [, { doneLoading, loadMore }] = useForums();
    return (_jsx(ScrollingList, { items: forums, maxHeight: maxHeight, doneLoading: doneLoading, loadMore: loadMore, title: "Forums", emptyText: "There are no forums in this community yet. Please check back later.", Item: ({ item: forum }) => (_jsx(HoverPaper, { elevation: 2, sx: { padding: 1, py: 2, marginBottom: 1, cursor: 'pointer' }, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(forum), children: _jsx(Grid, { container: true, direction: "column", children: _jsx(Grid, { item: true, children: _jsx(Typography, { style: { fontWeight: 'bold', fontSize: 16 }, children: forum.title }) }) }) })) }));
};
//# sourceMappingURL=community.js.map