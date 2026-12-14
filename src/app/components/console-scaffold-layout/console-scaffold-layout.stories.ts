// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { provideRouter } from "@angular/router";
import { applicationConfig } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { ConsoleScaffoldLayout } from "./console-scaffold-layout";

const meta = preview.meta({
    component: ConsoleScaffoldLayout,
    decorators: [applicationConfig({ providers: [provideRouter([])] })],
    args: {
        logoutState: "idle",
    },
    parameters: {
        layout: "fullscreen",
    },
});

export const Idle = meta.story();

export const LogoutPending = meta.story({
    args: {
        logoutState: "pending",
    },
});

export const LoggingOut = meta.story({
    args: {
        logoutState: "loading",
    },
});
