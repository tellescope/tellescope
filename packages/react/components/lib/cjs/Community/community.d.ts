import React from "react";
import { CalendarEventRSVP, Forum, ForumPost, PostComment } from "@tellescope/types-client";
import { TitleComponentType, WithForumId, WithPostId, Styled } from "../index";
export declare const RSVPAvatar: ({ rsvp, size, style }: {
    rsvp: CalendarEventRSVP;
    size?: number;
} & Styled) => JSX.Element;
export declare const ResolvedContent: ({ textContent, htmlContent, style }: {
    textContent: string;
    htmlContent: string;
} & Styled) => JSX.Element;
export declare const PostEditor: ({ existingPost, forumId, onSuccess }: {
    existingPost?: ForumPost;
    onSuccess?: (post: ForumPost) => void;
} & WithForumId) => JSX.Element;
export declare const CreateComment: ({ forumId, postId, onSuccess, threadId, replyTo }: {
    threadId?: string;
    replyTo?: string;
    onSuccess?: (comment: PostComment) => void;
} & WithForumId & WithPostId) => JSX.Element;
export declare const PostView: ({ forumId, postId, maxHeightPost, maxHeightComments, redirectLink, onDelete, }: {
    redirectLink?: string;
    maxHeightComments: React.CSSProperties['maxHeight'];
    maxHeightPost: React.CSSProperties['maxHeight'];
    onDelete: () => void;
} & WithPostId & WithForumId) => JSX.Element;
export declare const PostPreview: ({ post, onClick, }: {
    post: ForumPost;
    onClick?: (p: ForumPost) => void;
}) => JSX.Element;
export declare const ForumView: ({ forumId, maxHeight, redirectLink, TitleComponent, onClickPost, onDelete, }: {
    TitleComponent?: TitleComponentType;
    maxHeight?: React.CSSProperties['maxHeight'];
    redirectLink?: string;
    onClickPost?: (p: ForumPost) => void;
    onDelete?: () => void;
} & WithForumId) => JSX.Element;
export declare const ForumsList: ({ forums, onClick, maxHeight }: {
    forums: Forum[];
    onClick?: (f: Forum) => void;
    maxHeight?: React.CSSProperties['maxHeight'];
}) => JSX.Element;
//# sourceMappingURL=community.d.ts.map