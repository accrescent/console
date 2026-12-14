// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import { provideRouter } from "@angular/router";
import { applicationConfig } from "@storybook/angular-vite";

import preview from "#.storybook/preview";

import { FullPageErrorView } from "./full-page-error-view";

const ORGANIZATION_ID = "org_21nsTL6hybsteGOPytcUzx";

const meta = preview.meta({
    component: FullPageErrorView,
    decorators: [applicationConfig({ providers: [provideRouter([])] })],
});

export const AppDraftUnavailable = meta.story({
    args: {
        error: {
            kind: "unavailable",
            resource: { kind: "appDraft", id: "draft_5gKq2YbVxPz8RmT3nWc1Ha" },
        },
    },
});

export const ConsoleUnavailable = meta.story({
    args: {
        error: { kind: "unavailable", resource: { kind: "console" } },
    },
});

export const OrganizationUnavailable = meta.story({
    args: {
        error: { kind: "unavailable", resource: { kind: "organization", id: ORGANIZATION_ID } },
    },
});

export const AppDraftPermissionDenied = meta.story({
    args: {
        error: {
            kind: "permissionDenied",
            resource: { kind: "appDraft", id: "draft_5gKq2YbVxPz8RmT3nWc1Ha" },
        },
    },
});

export const OrganizationPermissionDenied = meta.story({
    args: {
        error: {
            kind: "permissionDenied",
            resource: { kind: "organization", id: ORGANIZATION_ID },
        },
    },
});
