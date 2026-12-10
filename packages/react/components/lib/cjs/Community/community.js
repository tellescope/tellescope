"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForumsList = exports.ForumView = exports.PostPreview = exports.PostView = exports.CreateComment = exports.PostEditor = exports.ResolvedContent = exports.RSVPAvatar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const index_1 = require("../index");
const material_1 = require("@mui/material");
const hooks_1 = require("./hooks");
const utilities_1 = require("@tellescope/utilities");
const ThumbUp_1 = __importDefault(require("@mui/icons-material/ThumbUp"));
const AddCircle_1 = __importDefault(require("@mui/icons-material/AddCircle"));
const ChatBubbleOutline_1 = __importDefault(require("@mui/icons-material/ChatBubbleOutline"));
const Edit_1 = __importDefault(require("@mui/icons-material/Edit"));
const RSVPAvatar = ({ rsvp, size = 20, style }) => ((0, jsx_runtime_1.jsx)(index_1.DisplayPicture, { size: size, style: style, letters: rsvp.avatar ? undefined : rsvp.displayName[0], user: {
        id: rsvp.creator,
        avatar: rsvp.avatar,
    } }));
exports.RSVPAvatar = RSVPAvatar;
const ResolvedContent = ({ textContent, htmlContent, style }) => {
    if (htmlContent) {
        return ((0, jsx_runtime_1.jsx)("div", { style: style, dangerouslySetInnerHTML: {
                __html: (0, utilities_1.sanitize_user_html)(htmlContent),
            } }));
    }
    return (0, jsx_runtime_1.jsx)(material_1.Typography, { children: textContent });
};
exports.ResolvedContent = ResolvedContent;
const formFieldStyle = {
    width: '100%',
    marginBottom: 8,
};
const PostEditor = ({ existingPost, forumId, onSuccess }) => {
    var _a, _b;
    const [, { createElement: createPost, updateElement: updatePost }] = (0, index_1.useForumPosts)({ dontFetch: true });
    const [title, setTitle] = (0, react_1.useState)((_a = existingPost === null || existingPost === void 0 ? void 0 : existingPost.title) !== null && _a !== void 0 ? _a : '');
    const [textContent, setTextContent] = (0, react_1.useState)((_b = existingPost === null || existingPost === void 0 ? void 0 : existingPost.textContent) !== null && _b !== void 0 ? _b : '');
    const [error, setError] = (0, react_1.useState)('');
    const handleSubmit = (0, react_1.useCallback)(async () => {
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
    return ((0, jsx_runtime_1.jsx)(index_1.Form, { onSubmit: handleSubmit, style: { width: '100%' }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { style: { ...formFieldStyle, fontSize: 18, fontWeight: 600 }, children: "Add Post" }), (0, jsx_runtime_1.jsx)(material_1.TextField, { autoFocus: true, label: "Title", required: true, style: formFieldStyle, value: title, onChange: e => setTitle(e.target.value) }), (0, jsx_runtime_1.jsx)(material_1.TextField, { label: "Content", required: true, multiline: true, minRows: 4, maxRows: 4, style: formFieldStyle, value: textContent, onChange: e => setTextContent(e.target.value) }), (0, jsx_runtime_1.jsx)(index_1.SubmitButton, { submitText: "Add Post", submittingText: "Posting...", disabled: !(title && textContent)
                        || (existingPost && title === existingPost.title && textContent === existingPost.textContent), style: { width: '100%', ...formFieldStyle } }), (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", style: formFieldStyle, children: error })] }) }));
};
exports.PostEditor = PostEditor;
const CreateComment = ({ forumId, postId, onSuccess, threadId, replyTo }) => {
    const [, { createElement: createComment }] = (0, index_1.usePostComments)({ dontFetch: true });
    const [, { findById: findPost, updateLocalElement: updateLocalPost }] = (0, index_1.useForumPosts)({ dontFetch: true });
    const post = findPost(postId);
    const [textContent, setTextContent] = (0, react_1.useState)('');
    const [error, setError] = (0, react_1.useState)('');
    const [submitting, setSubmitting] = (0, react_1.useState)(false);
    const handleSubmit = (0, react_1.useCallback)(async () => {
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
    return ((0, jsx_runtime_1.jsx)(index_1.Form, { onSubmit: handleSubmit, style: formFieldStyle, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { style: { ...formFieldStyle, fontSize: 16, fontWeight: 600 }, children: "Add Comment" }), (0, jsx_runtime_1.jsx)(material_1.TextField, { label: "Comment", placeholder: "Enter a comment...", required: true, multiline: true, style: formFieldStyle, size: "small", minRows: 3, maxRows: 3, value: textContent, onChange: e => setTextContent(e.target.value) }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, wrap: "nowrap", justifyContent: "space-between", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", style: formFieldStyle, children: error }) }), (0, jsx_runtime_1.jsx)(index_1.SubmitButton, { submitText: "Post", submittingText: "Post", submitting: submitting, style: { ...formFieldStyle, width: 110 }, disabled: !(textContent) })] })] }) }));
};
exports.CreateComment = CreateComment;
const POST_MAX_WIDTH = '700px';
const PostView = ({ forumId, postId, maxHeightPost, maxHeightComments, redirectLink, onDelete, }) => {
    const session = (0, index_1.useResolvedSession)();
    const editPostProps = (0, index_1.useModalIconButton)({ Icon: Edit_1.default, label: "Edit Post" });
    const [, { findById: findPost, removeElement: deletePost }] = (0, index_1.useForumPosts)({ loadFilter: { forumId } });
    const [, { filtered, doneLoading, loadMore }] = (0, index_1.usePostComments)({ loadFilter: { forumId, postId } });
    const post = findPost(postId);
    const commentsLoading = filtered(c => c.forumId === forumId && c.postId === postId);
    if (post === null)
        return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { children: "This post has been deleted" }), redirectLink && (0, jsx_runtime_1.jsx)(index_1.Link, { to: redirectLink, children: "Go back to Community" })] }));
    if (post === undefined)
        return (0, jsx_runtime_1.jsx)(material_1.LinearProgress, {});
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", wrap: "nowrap", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", wrap: "nowrap", style: {
                    maxHeight: maxHeightPost,
                    overflowY: 'auto',
                    maxWidth: POST_MAX_WIDTH
                }, children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { style: { fontSize: 20, fontWeight: 600 }, children: post.title }), (session.type === 'user' || post.creator === session.userInfo.id) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(index_1.IconModal, { ...editPostProps, children: (0, jsx_runtime_1.jsx)(exports.PostEditor, { existingPost: post, forumId: post.forumId, onSuccess: () => editPostProps.setOpen(false) }) }), (0, jsx_runtime_1.jsx)(index_1.DeleteWithConfimrationIcon, { modelName: "Post", title: "Delete Post", description: "Do you wish to permanently delete this post?", action: () => deletePost(post.id).then(onDelete).catch(console.error) })] }) })] }), (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { mb: 1 } }), (0, jsx_runtime_1.jsx)(exports.ResolvedContent, { ...post }), (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", style: { maxWidth: POST_MAX_WIDTH }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, justifyContent: "flex-start", style: { marginTop: 15, width: '100%' }, children: (0, jsx_runtime_1.jsx)(exports.CreateComment, { forumId: forumId, postId: postId }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(index_1.LoadingLinear, { data: commentsLoading, render: comments => ((0, jsx_runtime_1.jsx)(index_1.ScrollingList, { items: comments, maxHeight: maxHeightComments, doneLoading: doneLoading, loadMore: loadMore, title: "Comments", emptyText: "Leave the first comment!", TitleComponent: ({ title }) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { fontWeight: 600, fontSize: 18 }, children: title }) })), Item: ({ item: comment }) => ((0, jsx_runtime_1.jsx)(material_1.Paper, { elevation: 3, sx: { padding: 1, py: 2, marginBottom: 1, maxWidth: POST_MAX_WIDTH }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", wrap: "nowrap", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(index_1.ResolveDisplayPicture, { ...comment.postedBy, size: 25 }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", justifyContent: "center", style: { marginLeft: 8 }, children: [(0, jsx_runtime_1.jsx)(index_1.ResolveDisplayName, { ...comment.postedBy, style: { fontSize: 12 } }), (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 11, opacity: .75 }, children: (0, index_1.elapsed_time_display_string)(new Date(comment.createdAt)) })] })] }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, wrap: "nowrap", style: { marginTop: 4 }, children: (0, jsx_runtime_1.jsx)(exports.ResolvedContent, { ...comment, style: { fontSize: 14, wordWrap: 'break-word' } }) })] }) })) })) }) })] })] }));
};
exports.PostView = PostView;
const PostPreview = ({ post, onClick, }) => {
    const { status, toggleLike } = (0, hooks_1.usePostLiking)({ postId: post.id, forumId: post.forumId });
    const underlineTextSX = {
        cursor: onClick ? 'pointer' : undefined,
        '&:hover': {
            textDecoration: onClick ? 'underline' : undefined,
        }
    };
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: {
            p: {
                xs: 1,
                md: 3,
            }
        }, children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(post), children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(index_1.ResolveDisplayPicture, { ...post.postedBy }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", justifyContent: "center", style: { marginLeft: 8 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(index_1.ResolveDisplayName, { ...post.postedBy, style: { fontSize: 14, fontWeight: 600 } }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 12, opacity: .75 }, children: (0, index_1.elapsed_time_display_string)(new Date(post.createdAt)) }) })] })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, sx: { my: 1, ...underlineTextSX }, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { style: { fontWeight: 'bold', fontSize: 18 }, children: post.title }), (0, jsx_runtime_1.jsx)(material_1.Typography, { noWrap: true, children: (0, jsx_runtime_1.jsx)(exports.ResolvedContent, { style: { fontSize: 15, maxHeight: 100 }, ...post, textContent: (0, utilities_1.truncate_string)(post.textContent, { length: 200, showEllipsis: true }) }) })] })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", style: { width: '64px' }, children: [(0, jsx_runtime_1.jsx)(index_1.LabeledIconButton, { disabled: status === 'loading', Icon: ThumbUp_1.default, color: status === 'liked' ? 'primary' : 'inherit', onClick: toggleLike, size: 20, label: status === 'liked' ? 'Unlike' : "Like" }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { component: "span", children: ["(", post.numLikes, ")"] })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(post), sx: {
                            width: '64px',
                            cursor: onClick ? 'pointer' : undefined,
                            '&:hover': {
                                textDecoration: onClick ? 'underline' : undefined,
                            }
                        }, children: [(0, jsx_runtime_1.jsx)(ChatBubbleOutline_1.default, { style: { fontSize: 20, marginRight: 5 } }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { component: "span", children: ["(", post.numComments, ")"] })] })] })] }));
};
exports.PostPreview = PostPreview;
const ForumView = ({ forumId, maxHeight, redirectLink, TitleComponent, onClickPost, onDelete, }) => {
    const session = (0, index_1.useResolvedSession)();
    const [, { findById: findForum, removeElement: deleteForum }] = (0, index_1.useForums)();
    const [, { filtered, doneLoading, loadMore }] = (0, index_1.useForumPosts)({ loadFilter: { forumId } });
    const postsLoading = filtered(p => p.forumId === forumId);
    const forum = findForum(forumId);
    const DefaultPostsTitleComponent = ({ title, titleStyle }) => {
        const addPostProps = (0, index_1.useModalIconButton)({
            Icon: AddCircle_1.default,
            label: "Add Post"
        });
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { style: { ...titleStyle, marginRight: 3 }, children: title }), (0, jsx_runtime_1.jsx)(index_1.IconModal, { ...addPostProps, children: (0, jsx_runtime_1.jsx)(exports.PostEditor, { forumId: forumId, onSuccess: () => addPostProps.setOpen(false) }) }), (0, utilities_1.user_is_admin)({ ...session.userInfo, type: session.type }) &&
                    (0, jsx_runtime_1.jsx)(index_1.DeleteWithConfimrationIcon, { modelName: "forum", title: "Delete Forum", description: "This will delete all of the posts, comments, etc. within the forum and cannot be reversed", action: () => deleteForum(forumId), typeToConfirm: forum === null || forum === void 0 ? void 0 : forum.title, onSuccess: onDelete })] }));
    };
    if (forum === null)
        return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { children: "This forum has been deleted" }), redirectLink && (0, jsx_runtime_1.jsx)(index_1.Link, { to: redirectLink, children: "Go back to Community" })] }));
    if (forum === undefined)
        return (0, jsx_runtime_1.jsx)(material_1.LinearProgress, {});
    return ((0, jsx_runtime_1.jsx)(index_1.LoadingLinear, { data: postsLoading, render: posts => ((0, jsx_runtime_1.jsx)(index_1.ScrollingList, { items: posts, maxHeight: maxHeight, doneLoading: doneLoading, loadMore: loadMore, title: forum.title, emptyText: "Create the first post to start a discussion.", Item: ({ item }) => ((0, jsx_runtime_1.jsx)(material_1.Paper, { elevation: 2, sx: { padding: 1, py: 2, marginBottom: 1 }, children: (0, jsx_runtime_1.jsx)(exports.PostPreview, { post: item, onClick: onClickPost }) })), TitleComponent: TitleComponent !== null && TitleComponent !== void 0 ? TitleComponent : DefaultPostsTitleComponent })) }));
};
exports.ForumView = ForumView;
// used in both user app and patient portal
const ForumsList = ({ forums, onClick, maxHeight }) => {
    const [, { doneLoading, loadMore }] = (0, index_1.useForums)();
    return ((0, jsx_runtime_1.jsx)(index_1.ScrollingList, { items: forums, maxHeight: maxHeight, doneLoading: doneLoading, loadMore: loadMore, title: "Forums", emptyText: "There are no forums in this community yet. Please check back later.", Item: ({ item: forum }) => ((0, jsx_runtime_1.jsx)(index_1.HoverPaper, { elevation: 2, sx: { padding: 1, py: 2, marginBottom: 1, cursor: 'pointer' }, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(forum), children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, direction: "column", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { fontWeight: 'bold', fontSize: 16 }, children: forum.title }) }) }) })) }));
};
exports.ForumsList = ForumsList;
//# sourceMappingURL=community.js.map