// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { argsToTemplate } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { LoadingButton } from "./loading-button";

const meta = preview.meta({
    component: LoadingButton,
    args: {
        appearance: "text",
        state: "idle",
        loadingLabel: "Saving",
    },
    // Project the label, which the default render doesn't do
    render: (args) => ({
        props: args,
        template: `<acc-loading-button ${argsToTemplate(args)}>Save</acc-loading-button>`,
    }),
});

export const Idle = meta.story();

export const Pending = meta.story({
    args: {
        state: "pending",
    },
});

export const Loading = meta.story({
    args: {
        state: "loading",
    },
});

export const FilledIdle = meta.story({
    args: {
        appearance: "filled",
    },
});

export const FilledPending = meta.story({
    args: {
        appearance: "filled",
        state: "pending",
    },
});

export const FilledLoading = meta.story({
    args: {
        appearance: "filled",
        state: "loading",
    },
});

export const DisabledWithReason = meta.story({
    args: {
        appearance: "filled",
        disabledReason: "Nothing to save",
    },
});
