'use client'

import {useState} from "react";
import {ActionIcon, Textarea} from "@mantine/core";
import {ArrowUpIcon} from "@phosphor-icons/react";

type Props = {
    onSubmitAction: (input: { messages: { type: 'human'; content: string }[] }) => void;
    isLoading: boolean;
};

export default function ChatInput({onSubmitAction, isLoading}: Props) {
    const [text, setText] = useState('');

    const handleSubmit = () => {
        if (!text.trim()) return;
        onSubmitAction({ messages: [{ type: 'human', content: text }] });
        setText('');
    };

    return (
        <div className="mt-auto mb-2 flex flex-col">
            <Textarea
                placeholder="Ask anything..."
                disabled={isLoading}
                autosize
                minRows={4}
                maxRows={8}
                value={text}
                onChange={(e) => setText(e.target.value)}
                rightSectionWidth={60}
                rightSectionPointerEvents="all"
                rightSectionProps={{ style: { alignItems: 'flex-end', paddingBottom: 8 } }}
                rightSection={
                    <ActionIcon
                        variant="outline"
                        size="xl"
                        radius="xl"
                        onClick={handleSubmit}
                        loading={isLoading}
                        disabled={isLoading || text === ''}>
                        <ArrowUpIcon style={{width: '80%', height: '80%'}} />
                    </ActionIcon>
                }
            />
            <p className="mx-auto">AI makes mistakes.</p>
        </div>
    )
}