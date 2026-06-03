'use client'

import {AssembledToolCall} from "@langchain/react";
import {Loader, Text, ThemeIcon} from "@mantine/core";
import {RobotIcon} from "@phosphor-icons/react";

type Props = {
    toolCall: AssembledToolCall
}
export default function ToolCall({toolCall}: Props) {

    let text;
    if (toolCall.status === 'running') {
        text = (
            <div className={"flex flex-row gap-2"}>
                <Text size={"xs"} c={"dimmed"}>
                    using <Text span fw={600}>{toolCall.name}</Text>
                </Text>
                <Loader color={"gray"} size={"xs"} type={"dots"}/>
            </div>
    )
        ;
    } else if (toolCall.status === 'finished') {
        text = (
            <Text size={"xs"} c={"dimmed"}>
                used <Text span fw={600}>{toolCall.name}</Text>
            </Text>
        );
    } else {
        text = (
            <Text size={"xs"} c={"red"}>
                {toolCall.name} failed
            </Text>
        )
    }


    return (
        <div className={"flex flex-row gap-1 items-center"}>
            <ThemeIcon size={"xs"} variant={"white"} >
                <RobotIcon/>
            </ThemeIcon>
            <div>
                {text}
            </div>
        </div>
    );
}
