// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { defineMain } from "@storybook/angular-vite/node";

export default defineMain({
    addons: ["@storybook/addon-themes"],
    core: { disableTelemetry: true },
    framework: "@storybook/angular-vite",
    stories: ["../src/**/*.stories.ts"],
});
