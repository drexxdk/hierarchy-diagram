# SmartTree Lit Web Component Plan

## Goal

Add a Lit-based web-component version of SmartTree alongside the existing React implementation, preserving the current styling controls and tree behavior without modifying the React component contract or behavior.

## Requirements

- Use Lit for the web-component implementation.
- Keep the current React SmartTree implementation untouched.
- Render the Lit example above the current React example in `app/page.tsx` so both can be compared directly.
- Keep the tree styling scoped to the web component so it does not bleed into global CSS and global CSS does not bleed into it.
- Preserve user-stylable injected HTML inside the node content areas.
- Preserve the current scalar styling API, including `seperator` and `cardbackgroundColor`.
- Validate tree structure and prop values at runtime.

## Implementation Outline

1. Add Lit as a dependency and register a set of custom elements.
2. Implement `smart-tree`, `smart-tree-list`, `smart-tree-item`, and `smart-tree-node` with Lit and Shadow DOM.
3. Recreate the DPI-aware line width logic in the Lit root element.
4. Port the existing tree styling into Lit-scoped CSS.
5. Enforce the valid tree structure through runtime validation.
6. Add a Lit demo above the current React demo in `app/page.tsx`.
7. Keep all React SmartTree code and behavior unchanged.

## Verification

1. Type-check the custom element usage in TSX.
2. Run lint/build after implementation.
3. Compare the Lit demo and React demo visually and behaviorally.
4. Confirm global CSS does not leak into the Lit tree structure.
5. Confirm slotted node content remains stylable by the user.
