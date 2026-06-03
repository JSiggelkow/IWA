'use client'

import ReactMarkdown from 'react-markdown';
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

export default function Markdown({children}: { children: string }) {
    if (!children) return null;

    return (
        <div className={"markdown-content prose prose-sm max-w-none"}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkBreaks]}
                components={{
                    a: (props) => (
                        <a {...props} target="_blank" rel="noopener noreferrer"/>
                    ),
                }}
            >
                {children}
            </ReactMarkdown>
        </div>
    )
};