"use client";

import {useStream} from "@langchain/react";
import MessageList from "@/app/components/chat/MessageList";
import ChatInput from "@/app/components/chat/ChatInput";

export default function Chat() {
    const {messages, toolCalls, interrupts, error, isLoading, submit} = useStream({
        assistantId: "agent",
        apiUrl: "http://localhost:2024"
    });


    return (
        <div className="flex h-dvh flex-col mx-auto max-w-4xl" style={{backgroundColor: "var(--mantine-color-body)"}}>
            <MessageList messages={messages} toolCalls={toolCalls}/>
            <div className={"shrink-0"}>
                <ChatInput onSubmitAction={submit} isLoading={isLoading}/>

            </div>
        </div>
    );
}
