"use client";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import clsx from "clsx";
import { useRef } from "react";
import useLineWidthDpi from "./useLineWidthDpi";
import styles from "./tree.module.css";
const DEFAULT_LINE = {
    color: "#fff",
    width: 2,
    radius: 8,
    style: "solid",
};
const DEFAULT_CARD = {
    border: true,
    borderColor: "#fff",
    borderWidth: 2,
    borderRadius: 8,
    borderStyle: "solid",
};
const DEFAULT_LAYOUT = {
    padding: 20,
    separator: 20,
};
// Runtime validation stays shallow on purpose: it only verifies the recursive
// data shape, not the renderable content of each label.
function assertValidHierarchyData(nodes, path = "data") {
    if (!Array.isArray(nodes)) {
        throw new Error(`HierarchyDiagram expects ${path} to be an array of nodes.`);
    }
    nodes.forEach((node, index) => {
        validateHierarchyNode(node, `${path}[${index}]`);
    });
}
function validateHierarchyNode(node, path) {
    if (node == null || typeof node !== "object") {
        throw new Error(`HierarchyDiagram expects ${path} to be an object.`);
    }
    if (node.children != null && !Array.isArray(node.children)) {
        throw new Error(`HierarchyDiagram expects ${path}.children to be an array.`);
    }
    if (Array.isArray(node.children)) {
        node.children.forEach((child, index) => {
            validateHierarchyNode(child, `${path}.children[${index}]`);
        });
    }
}
function createDiagramStyle(line, card, layout, lineWidthDpi, style) {
    // The public API is translated into CSS variables once at the root so the
    // stylesheet can handle all connector geometry without extra JS layout work.
    const diagramStyle = Object.assign({}, (style !== null && style !== void 0 ? style : {}));
    diagramStyle["--tree-line-color"] = line.color;
    diagramStyle["--tree-line-width"] = `${lineWidthDpi}px`;
    diagramStyle["--tree-line-border-radius"] = `${line.radius}px`;
    diagramStyle["--tree-line-border-style"] = line.style;
    diagramStyle["--tree-card-border-color"] = card.borderColor;
    diagramStyle["--tree-card-border-width"] = card.border
        ? `${card.borderWidth}px`
        : "0px";
    diagramStyle["--tree-card-border-radius"] = `${card.borderRadius}px`;
    diagramStyle["--tree-card-border-style"] = card.borderStyle;
    diagramStyle["--tree-padding"] = `${layout.padding}px`;
    diagramStyle["--tree-separator"] = `${layout.separator}px`;
    return diagramStyle;
}
function createNodeStyle(baseCard, nodeCard) {
    var _a;
    if (!nodeCard &&
        baseCard.background == null &&
        baseCard.color == null &&
        baseCard.fontWeight == null) {
        return undefined;
    }
    const nodeStyle = {};
    const resolvedCard = Object.assign(Object.assign({}, baseCard), nodeCard);
    const hasBorderOverride = (nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.border) !== undefined || (nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.borderWidth) !== undefined;
    if (hasBorderOverride) {
        const borderWidth = (_a = nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.borderWidth) !== null && _a !== void 0 ? _a : DEFAULT_CARD.borderWidth;
        nodeStyle["--tree-node-border-width"] =
            (nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.border) === false ? "0px" : `${borderWidth}px`;
    }
    if ((nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.borderColor) !== undefined) {
        nodeStyle["--tree-node-border-color"] = nodeCard.borderColor;
    }
    if ((nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.borderRadius) !== undefined) {
        nodeStyle["--tree-node-border-radius"] = `${nodeCard.borderRadius}px`;
    }
    if ((nodeCard === null || nodeCard === void 0 ? void 0 : nodeCard.borderStyle) !== undefined) {
        nodeStyle["--tree-node-border-style"] = nodeCard.borderStyle;
    }
    if (resolvedCard.background !== undefined) {
        nodeStyle.backgroundColor = resolvedCard.background;
    }
    if (resolvedCard.color !== undefined) {
        nodeStyle.color = resolvedCard.color;
    }
    if (resolvedCard.fontWeight !== undefined) {
        nodeStyle.fontWeight = resolvedCard.fontWeight;
    }
    return nodeStyle;
}
export default function HierarchyDiagram(_a) {
    var _b;
    var { data, loading, line, card, layout, nodeClassName, renderNode, validateData, validate, className, style } = _a, rest = __rest(_a, ["data", "loading", "line", "card", "layout", "nodeClassName", "renderNode", "validateData", "validate", "className", "style"]);
    // `validateData` is the package-facing name. `validate` remains as a legacy
    // alias so existing consumers do not break during the rename.
    const shouldValidateData = (_b = validateData !== null && validateData !== void 0 ? validateData : validate) !== null && _b !== void 0 ? _b : false;
    const diagramRef = useRef(null);
    const resolvedLine = Object.assign(Object.assign({}, DEFAULT_LINE), line);
    const resolvedCard = Object.assign(Object.assign({}, DEFAULT_CARD), card);
    const resolvedLayout = Object.assign(Object.assign({}, DEFAULT_LAYOUT), layout);
    // Connector widths are snapped to device pixels on the client to avoid blurry
    // 1-2px lines on high-DPI displays.
    const { isLoading, lineWidthDpi } = useLineWidthDpi(resolvedLine.width, diagramRef);
    if (shouldValidateData && !isLoading) {
        assertValidHierarchyData(data);
    }
    if (isLoading) {
        return _jsx(_Fragment, { children: loading !== null && loading !== void 0 ? loading : null });
    }
    const diagramStyle = createDiagramStyle(resolvedLine, resolvedCard, resolvedLayout, lineWidthDpi, style);
    // Each node renders itself and then recursively renders its child list.
    function renderDiagramNode(node, depth, isRoot, path) {
        var _a, _b;
        const childNodes = (_a = node.children) !== null && _a !== void 0 ? _a : [];
        const hasChildren = childNodes.length > 0;
        const nodeStyle = createNodeStyle(resolvedCard, node.card);
        const nodeKey = (_b = node.id) !== null && _b !== void 0 ? _b : path;
        const nodeContent = renderNode
            ? renderNode({ node, path, depth, hasChildren, isRoot })
            : node.label;
        return (_jsxs("div", { className: styles.treeItem, "data-tree-item": "", children: [_jsx("div", { className: clsx(styles.treeCard, nodeClassName, node.className), "data-tree-card": "", style: nodeStyle, children: nodeContent }), hasChildren
                    ? renderDiagramList(childNodes, depth + 1, false, path)
                    : null] }, nodeKey));
    }
    // The path string gives us a stable fallback key even when callers do not
    // provide explicit node IDs.
    function renderDiagramList(nodes, depth, isRoot, parentPath) {
        return (_jsx("div", { className: clsx(styles.treeList, isRoot ? styles.treeRootList : styles.treeListNested), "data-tree-list": "", children: nodes.map((node, index) => renderDiagramNode(node, depth, isRoot, `${parentPath}.${index}`)) }));
    }
    return (_jsx("div", Object.assign({ className: clsx(styles.tree, className), ref: diagramRef, style: diagramStyle }, rest, { children: renderDiagramList(data, 0, true, "root") })));
}
//# sourceMappingURL=HierarchyDiagram.js.map