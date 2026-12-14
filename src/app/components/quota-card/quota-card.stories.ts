// SPDX-FileCopyrightText: © 2026 Logan Magee
//
// SPDX-License-Identifier: AGPL-3.0-only

import preview from "#.storybook/preview";

import { QuotaCard } from "./quota-card";

const meta = preview.meta({
    component: QuotaCard,
    args: {
        label: "Published apps",
        description: "Apps available in the store",
        icon: "storefront",
        fullAction: "Check back later for a way to increase this limit.",
    },
});

export const Available = meta.story({
    args: {
        count: 3,
        limit: 10,
    },
});

export const NearlyFull = meta.story({
    args: {
        count: 9,
        limit: 10,
    },
});

export const Full = meta.story({
    args: {
        count: 10,
        limit: 10,
    },
});
