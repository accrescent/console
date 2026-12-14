// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import preview from "#.storybook/preview";

import { HomePage } from "./home-page";

const meta = preview.meta({
    component: HomePage,
    parameters: {
        layout: "fullscreen",
    },
});

export const LoadingFailed = meta.story({
    args: {
        state: { kind: "error", error: { kind: "unavailable", resource: { kind: "console" } } },
    },
});
