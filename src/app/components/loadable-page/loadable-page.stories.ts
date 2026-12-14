// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { moduleMetadata } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { LoadablePage, type PageLoading, type PagePending } from "./loadable-page";

interface Args {
    readonly state: PagePending | PageLoading;
}

const meta = preview.type<{ args: Args }>().meta({
    // LoadablePage is a structural directive, so it needs a template to attach to
    decorators: [moduleMetadata({ imports: [LoadablePage] })],
    render: (args) => ({
        props: args,
        template: `<ng-template [accLoadablePage]="state" />`,
    }),
    parameters: {
        layout: "fullscreen",
    },
});

export const Pending = meta.story({
    args: {
        state: { kind: "pending" },
    },
});

export const Loading = meta.story({
    args: {
        state: { kind: "loading" },
    },
});
