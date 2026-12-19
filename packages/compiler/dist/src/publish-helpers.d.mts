export declare const PUBLISH_HELPERS: Readonly<{
    update: "node scripts/launchpad.mjs update --publish";
    planning: "node scripts/refute-plan.mjs publish";
    order: "node scripts/worktree.mjs publish";
}>;
/** @param {string} order */
export declare const orderPublish: (order: string) => string;
