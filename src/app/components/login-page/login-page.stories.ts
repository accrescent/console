// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import preview from "#.storybook/preview";

import { LoginPage } from "./login-page";

const meta = preview.meta({
    component: LoginPage,
    parameters: {
        layout: "fullscreen",
    },
});

export const Default = meta.story();

export const Loading = meta.story({
    args: {
        loading: true,
    },
});
