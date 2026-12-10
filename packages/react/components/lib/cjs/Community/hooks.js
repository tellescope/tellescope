"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usePostLiking = exports.useCommentLiking = exports.useRSVPActions = void 0;
const react_1 = require("react");
const index_1 = require("../index");
const useRSVPActions = (event) => {
    const session = (0, index_1.useResolvedSession)();
    const [, { updateLocalElement: updateCalendarEvent }] = (0, index_1.useCalendarEvents)({ dontFetch: true });
    (0, index_1.useCalendarEventRSVPs)(); // load rsvps, likely including recent ones for this event
    const [, { createElement: createRSVP, removeElement: deleteRSVP, filtered }] = (0, index_1.useCalendarEventRSVPs)({ loadFilter: { creator: session.userInfo.id } }); // ensure own RSVPs are loaded
    const eventRSVPsLoading = filtered(e => e.eventId === event.id);
    const rsvps = (0, index_1.value_is_loaded)(eventRSVPsLoading) ? eventRSVPsLoading.value : [];
    const selfRSVP = rsvps.find(r => r.creator === session.userInfo.id);
    const addRsvp = (0, react_1.useCallback)(() => (createRSVP({ eventId: event.id })
        .then(() => { var _a; return updateCalendarEvent(event.id, { numRSVPs: ((_a = event.numRSVPs) !== null && _a !== void 0 ? _a : 0) + 1 }); })
        .catch(console.error)), [event, createRSVP, updateCalendarEvent]);
    const removeRsvp = (0, react_1.useCallback)(() => {
        if (!selfRSVP)
            return new Promise((r) => r());
        return deleteRSVP(selfRSVP.id)
            .then(() => { var _a; return updateCalendarEvent(event.id, { numRSVPs: ((_a = event.numRSVPs) !== null && _a !== void 0 ? _a : 0) - 1 }); })
            .catch(console.error);
    }, [event, selfRSVP, deleteRSVP, updateCalendarEvent]);
    return {
        rsvps,
        selfRSVP,
        addRsvp,
        removeRsvp,
    };
};
exports.useRSVPActions = useRSVPActions;
const useCommentLiking = ({ forumId, postId, commentId }) => {
    const session = (0, index_1.useResolvedSession)();
    const [, { updateLocalElement: updateLocalComment, findById: findComment }] = (0, index_1.usePostComments)({ dontFetch: true });
    const [likesLoading, { createElement: createLike, removeElement: deleteLike, addLocalElement: addLocalLike, }] = (0, index_1.useCommentLikes)({ loadFilter: { forumId } });
    const comment = findComment(commentId);
    const existingLike = ((0, index_1.value_is_loaded)(likesLoading)
        ? likesLoading.value.find(l => l.creator === session.userInfo.id && l.commentId === commentId)
        : null);
    const status = (existingLike !== null
        ? existingLike
            ? 'liked'
            : 'unliked'
        : 'loading');
    const likeComment = (0, react_1.useCallback)(() => {
        if (status === 'loading' || status === 'liked')
            return;
        createLike({ forumId, commentId, postId })
            .then(() => {
            var _a;
            if (!comment)
                return;
            updateLocalComment(comment.id, { numLikes: ((_a = comment.numLikes) !== null && _a !== void 0 ? _a : 0) + 1 });
        })
            .catch((err) => {
            if (err.message === 'This post has already been liked') {
                // @ts-ignore // add a placeholder for the local like which should switch display to liked
                addLocalLike({ creator: session.userInfo.id, forumId, postId });
            }
        });
    }, [status, addLocalLike, session, forumId, postId, createLike, comment, updateLocalComment]);
    const unlikeComment = (0, react_1.useCallback)(() => {
        if (status === 'loading' || status === 'unliked' || !existingLike)
            return;
        deleteLike(existingLike.id)
            .then(() => {
            var _a;
            if (!comment)
                return;
            updateLocalComment(comment.id, { numLikes: ((_a = comment.numLikes) !== null && _a !== void 0 ? _a : 1) - 1 });
        })
            .catch(console.error);
    }, [session, status, existingLike, forumId, comment, updateLocalComment]);
    const toggleLike = (0, react_1.useCallback)(() => {
        if (status === 'loading')
            return;
        if (status === 'liked')
            return unlikeComment();
        return likeComment();
    }, [likeComment, unlikeComment, status]);
    return {
        status,
        toggleLike,
        likeComment,
        unlikeComment,
    };
};
exports.useCommentLiking = useCommentLiking;
const usePostLiking = ({ forumId, postId }) => {
    const session = (0, index_1.useResolvedSession)();
    const [, { updateLocalElement: updateLocalPost, findById: findPost }] = (0, index_1.useForumPosts)({ dontFetch: true });
    const [likesLoading, { createElement: createLike, addLocalElement: addLocalLike, removeLocalElements: removeLocalLikes }] = (0, index_1.usePostLikes)({ loadFilter: { forumId } });
    const post = findPost(postId);
    const existingLike = ((0, index_1.value_is_loaded)(likesLoading)
        ? likesLoading.value.find(l => l.creator === session.userInfo.id && l.postId === postId)
        : null);
    const status = (existingLike !== null
        ? existingLike
            ? 'liked'
            : 'unliked'
        : 'loading');
    const likePost = (0, react_1.useCallback)(() => {
        if (status === 'loading' || status === 'liked')
            return;
        createLike({ forumId, postId })
            .then(() => {
            if (!post)
                return;
            updateLocalPost(post.id, { numLikes: post.numLikes + 1 });
        })
            .catch((err) => {
            if (err.message === 'This post has already been liked') {
                // @ts-ignore // add a placeholder for the local like which should switch display to liked
                addLocalLike({ creator: session.userInfo.id, forumId, postId });
            }
        });
    }, [status, addLocalLike, session, forumId, postId, createLike, post, updateLocalPost]);
    const unlikePost = (0, react_1.useCallback)(() => {
        if (status === 'loading' || status === 'unliked' || !existingLike)
            return;
        session.api.post_likes.unlike_post({ postId, forumId })
            .then(() => {
            if (!post)
                return;
            updateLocalPost(post.id, { numLikes: post.numLikes - 1 });
            removeLocalLikes([existingLike.id]);
        })
            .catch(console.error);
    }, [session, status, existingLike, postId, forumId, post, updateLocalPost, removeLocalLikes]);
    const toggleLike = (0, react_1.useCallback)(() => {
        if (status === 'loading')
            return;
        if (status === 'liked')
            return unlikePost();
        return likePost();
    }, [likePost, unlikePost, status]);
    return {
        status,
        toggleLike,
        likePost,
        unlikePost,
    };
};
exports.usePostLiking = usePostLiking;
//# sourceMappingURL=hooks.js.map