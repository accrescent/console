// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { withThemeByDataAttribute } from "@storybook/addon-themes";
import { definePreview } from "@storybook/angular-vite";

export default definePreview({
    decorators: [
        withThemeByDataAttribute({
            themes: {
                light: "light",
                dark: "dark",
            },
            defaultTheme: "dark",
        }),
    ],
    addons: [],
});
