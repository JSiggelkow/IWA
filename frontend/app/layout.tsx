// Tailwind + Mantine styles (layered). globals.css declares the @layer order
// and imports both "tailwindcss" and "@mantine/core/styles.layer.css".
import './globals.css';

import {ColorSchemeScript, MantineProvider, mantineHtmlProps} from '@mantine/core';
import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {
    title: 'My Mantine app',
    description: 'I have followed setup instructions carefully',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" {...mantineHtmlProps}>
        <head>
            <ColorSchemeScript/>
        </head>
        <body>
        <MantineProvider>{children}</MantineProvider>
        </body>
        </html>
    );
}