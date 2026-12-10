import React from 'react';
import { Styled } from '../mui';
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
export declare const WYSIWYG: ({ stopEnterPropagation, updateHtml, initialHTML: _initialHTML, autoFocus, onChange, style, editorStyle, hideEmoji }: {
    initialHTML?: string;
    onChange: (html: string) => void;
    autoFocus?: boolean;
    editorStyle?: React.CSSProperties;
    hideEmoji?: boolean;
    updateHtml?: string;
    stopEnterPropagation?: boolean;
} & Styled) => JSX.Element;
//# sourceMappingURL=wysiwyg.d.ts.map