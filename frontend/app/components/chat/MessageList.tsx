'use client'
import {AIMessage, BaseMessage, HumanMessage} from "@langchain/core/messages";

import UserMessage from "@/app/components/chat/UserMessage";
import {ScrollArea} from "@mantine/core";
import {useEffect, useRef} from "react";
import {AssembledToolCall} from "@langchain/react";
import AgentMessage from "@/app/components/chat/AgentMessage";

type Props = {
    messages: BaseMessage[];
    toolCalls: AssembledToolCall[];
}

export default function MessageList({messages, toolCalls}: Props) {

    const viewport = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = content.current;
        if (!el) return;

        const observer = new ResizeObserver(() => {
            const vp = viewport.current;
            if (!vp) return;
            const distanceFromBottom = vp.scrollHeight - vp.scrollTop - vp.clientHeight;
            if (distanceFromBottom < 150) {
                vp.scrollTo({top: vp.scrollHeight, behavior: 'smooth'});
            }
        });

        observer.observe(el);
        return () => observer.disconnect();
    });

    return (
        <ScrollArea className={"flex-1 min-h-0"} type={"never"} scrollbars={"y"} viewportRef={viewport}>
            <div className="flex flex-col gap-3 py-2 min-w-0" ref={content}>
                {messages.map((message) => {
                    if (AIMessage.isInstance(message)) {
                        return (
                            <div key={message.id} className="flex justify-start">
                                <div className="max-w-[75%] min-w-0 wrap-break-word">
                                    <AgentMessage message={message} toolCalls={toolCalls}/>
                                </div>
                            </div>
                        );
                    }
                    if (HumanMessage.isInstance(message)) {
                        return (
                            <div key={message.id} className="flex justify-end">
                                <div className="max-w-[75%] min-w-0 wrap-break-word">
                                    <UserMessage text={message.text}/>
                                </div>
                            </div>
                        );
                    }
                })}
            </div>
        </ScrollArea>
    );
}