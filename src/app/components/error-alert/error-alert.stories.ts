// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { MatButton } from "@angular/material/button";
import { argsToTemplate, moduleMetadata } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { ErrorAlert } from "./error-alert";

const meta = preview.meta({
    component: ErrorAlert,
    args: {
        heading: "Could not create the document",
        message: "You do not have sufficient permissions to create a document.",
        failedAttempts: 1,
        dismissible: true,
    },
});

export const OneFailedAttempt = meta.story();

export const MultipleFailedAttempts = meta.story({
    args: { failedAttempts: 3 },
});

export const NotDismissible = meta.story({
    args: { dismissible: false },
});

export const WithAction = meta.story({
    decorators: [moduleMetadata({ imports: [MatButton] })],
    render: (args) => ({
        props: args,
        template: `
            <acc-error-alert ${argsToTemplate(args)}>
                <button matButton="filled" class="mt-1 self-start" type="button">Fix it</button>
            </acc-error-alert>
        `,
    }),
});

export const WithActionAndMultipleFailedAttempts = meta.story({
    ...WithAction.input,
    args: { failedAttempts: 3 },
});
