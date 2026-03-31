import React from "react";
/** Border style used by connector lines and optional node borders. */
export type HierarchyDiagramBorderStyle = "solid" | "dashed" | "dotted";
/** Visual options for the connector lines between nodes. */
export type HierarchyDiagramLineOptions = {
    color?: string;
    width?: number;
    radius?: number;
    style?: HierarchyDiagramBorderStyle;
};
/** Visual options for the shared node card style or per-node card overrides. */
export type HierarchyDiagramCardOptions = {
    border?: boolean;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    borderStyle?: HierarchyDiagramBorderStyle;
    background?: string;
    color?: string;
    fontWeight?: React.CSSProperties["fontWeight"];
};
/** Spacing controls for the overall tree layout. */
export type HierarchyDiagramLayoutOptions = {
    padding?: number;
    separator?: number;
};
/**
 * A single node in the hierarchy.
 *
 * `id` is optional. When omitted, the component falls back to the node path
 * for React keys during rendering.
 */
export type HierarchyDiagramNode = {
    id?: React.Key;
    label: React.ReactNode;
    children?: HierarchyDiagramNode[];
    className?: string;
    card?: HierarchyDiagramCardOptions;
};
/** Arguments provided to the optional custom node renderer. */
export type HierarchyDiagramRenderNodeArgs = {
    node: HierarchyDiagramNode;
    path: string;
    depth: number;
    hasChildren: boolean;
    isRoot: boolean;
};
/** Public props for the HierarchyDiagram component. */
export type HierarchyDiagramProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
    data: HierarchyDiagramNode[];
    loading?: React.ReactNode;
    line?: HierarchyDiagramLineOptions;
    card?: HierarchyDiagramCardOptions;
    layout?: HierarchyDiagramLayoutOptions;
    nodeClassName?: string;
    renderNode?: (args: HierarchyDiagramRenderNodeArgs) => React.ReactNode;
    validateData?: boolean;
    validate?: boolean;
};
export default function HierarchyDiagram({ data, loading, line, card, layout, nodeClassName, renderNode, validateData, validate, className, style, ...rest }: HierarchyDiagramProps): import("react/jsx-runtime").JSX.Element;
