'use client'

import {Card, Paper, Text} from "@mantine/core";

type Props = {
    text: string
}

export default function UserMessage({text}: Props) {
    return (
        <Card withBorder bg={"var(--mantine-color-gray-0)"}>
            <Text>{text}</Text>
        </Card>
    )
};