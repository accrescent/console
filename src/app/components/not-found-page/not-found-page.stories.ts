// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { provideRouter } from "@angular/router";
import { applicationConfig } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { NotFoundPage } from "./not-found-page";

const meta = preview.meta({
    component: NotFoundPage,
    decorators: [applicationConfig({ providers: [provideRouter([])] })],
    parameters: {
        layout: "fullscreen",
    },
});

export const Default = meta.story();
