import {AIMessage} from "@langchain/core/messages";
import {AssembledToolCall} from "@langchain/react";
import ToolCall from "@/app/components/chat/ToolCall";
import Markdown from "@/app/components/lib/Markdown";

type Props = {
    message: AIMessage;
    toolCalls: AssembledToolCall[];
}

export default function AgentMessage({message, toolCalls}: Props) {
    const messageToolCalls = toolCalls.filter(toolCall =>
        message.tool_calls?.find((t) => t.id === toolCall.callId));

    return (
        <>
            {messageToolCalls.map((tc: AssembledToolCall) => (
                <ToolCall key={tc.callId} toolCall={tc}/>
            ))}
            <Markdown>{message.text}</Markdown>
        </>
    )
}