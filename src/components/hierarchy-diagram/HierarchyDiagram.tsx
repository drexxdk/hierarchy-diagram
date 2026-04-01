"use client";

import React, { useRef } from "react";
import useLineWidthDpi from "./useLineWidthDpi";
import styles from "./tree.module.css";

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

/** Public props for the Hierarchy Diagram component. */
export type HierarchyDiagramProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  // The component owns the full tree shape, so callers only provide nested data.
  data: HierarchyDiagramNode[];
  loading?: React.ReactNode;
  line?: HierarchyDiagramLineOptions;
  card?: HierarchyDiagramCardOptions;
  layout?: HierarchyDiagramLayoutOptions;
  nodeClassName?: string;
  renderNode?: (args: HierarchyDiagramRenderNodeArgs) => React.ReactNode;
  // Opt-in runtime validation for projects that receive tree data from APIs or plain JS.
  validateData?: boolean;
  // Backward-compatible alias for validateData.
  validate?: boolean;
};

type DiagramCssProperties = React.CSSProperties & Record<`--${string}`, string>;

const DEFAULT_LINE: Required<HierarchyDiagramLineOptions> = {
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

const DEFAULT_LAYOUT: Required<HierarchyDiagramLayoutOptions> = {
  padding: 20,
  separator: 20,
};

function joinClassNames(
  ...classNames: Array<string | false | null | undefined>
) {
  return classNames.filter(Boolean).join(" ");
}

// Runtime validation stays shallow on purpose: it only verifies the recursive
// data shape, not the renderable content of each label.
function assertValidHierarchyData(
  nodes: HierarchyDiagramNode[],
  path = "data",
) {
  if (!Array.isArray(nodes)) {
    throw new Error(
      `Hierarchy Diagram expects ${path} to be an array of nodes.`,
    );
  }

  nodes.forEach((node, index) => {
    validateHierarchyNode(node, `${path}[${index}]`);
  });
}

function validateHierarchyNode(node: HierarchyDiagramNode, path: string) {
  if (node == null || typeof node !== "object") {
    throw new Error(`Hierarchy Diagram expects ${path} to be an object.`);
  }

  if (node.children != null && !Array.isArray(node.children)) {
    throw new Error(
      `Hierarchy Diagram expects ${path}.children to be an array.`,
    );
  }

  if (Array.isArray(node.children)) {
    node.children.forEach((child, index) => {
      validateHierarchyNode(child, `${path}.children[${index}]`);
    });
  }
}

function createDiagramStyle(
  line: Required<HierarchyDiagramLineOptions>,
  card: typeof DEFAULT_CARD &
    Omit<HierarchyDiagramCardOptions, keyof typeof DEFAULT_CARD>,
  layout: Required<HierarchyDiagramLayoutOptions>,
  lineWidthDpi: number,
  style?: React.CSSProperties,
) {
  // The public API is translated into CSS variables once at the root so the
  // stylesheet can handle all connector geometry without extra JS layout work.
  const diagramStyle: DiagramCssProperties = { ...(style ?? {}) };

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

function createNodeStyle(
  baseCard: typeof DEFAULT_CARD &
    Omit<HierarchyDiagramCardOptions, keyof typeof DEFAULT_CARD>,
  nodeCard: HierarchyDiagramCardOptions | undefined,
) {
  if (
    !nodeCard &&
    baseCard.background == null &&
    baseCard.color == null &&
    baseCard.fontWeight == null
  ) {
    return undefined;
  }

  const nodeStyle: DiagramCssProperties = {};
  const resolvedCard = { ...baseCard, ...nodeCard };
  const hasBorderOverride =
    nodeCard?.border !== undefined || nodeCard?.borderWidth !== undefined;

  if (hasBorderOverride) {
    const borderWidth = nodeCard?.borderWidth ?? DEFAULT_CARD.borderWidth;
    nodeStyle["--tree-node-border-width"] =
      nodeCard?.border === false ? "0px" : `${borderWidth}px`;
  }

  if (nodeCard?.borderColor !== undefined) {
    nodeStyle["--tree-node-border-color"] = nodeCard.borderColor;
  }

  if (nodeCard?.borderRadius !== undefined) {
    nodeStyle["--tree-node-border-radius"] = `${nodeCard.borderRadius}px`;
  }

  if (nodeCard?.borderStyle !== undefined) {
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

export default function HierarchyDiagram({
  data,
  loading,
  line,
  card,
  layout,
  nodeClassName,
  renderNode,
  validateData,
  validate,
  className,
  style,
  ...rest
}: HierarchyDiagramProps) {
  // `validateData` is the package-facing name. `validate` remains as a legacy
  // alias so existing consumers do not break during the rename.
  const shouldValidateData = validateData ?? validate ?? false;
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const resolvedLine = { ...DEFAULT_LINE, ...line };
  const resolvedCard = { ...DEFAULT_CARD, ...card };
  const resolvedLayout = { ...DEFAULT_LAYOUT, ...layout };
  // Connector widths are snapped to device pixels on the client to avoid blurry
  // 1-2px lines on high-DPI displays.
  const { isLoading, lineWidthDpi } = useLineWidthDpi(
    resolvedLine.width,
    diagramRef,
  );

  if (shouldValidateData && !isLoading) {
    assertValidHierarchyData(data);
  }

  if (isLoading) {
    return <>{loading ?? null}</>;
  }

  const diagramStyle = createDiagramStyle(
    resolvedLine,
    resolvedCard,
    resolvedLayout,
    lineWidthDpi,
    style,
  );

  // Each node renders itself and then recursively renders its child list.
  function renderDiagramNode(
    node: HierarchyDiagramNode,
    depth: number,
    isRoot: boolean,
    path: string,
  ): React.ReactNode {
    const childNodes = node.children ?? [];
    const hasChildren = childNodes.length > 0;
    const nodeStyle = createNodeStyle(resolvedCard, node.card);
    const nodeKey = node.id ?? path;
    const nodeContent = renderNode
      ? renderNode({ node, path, depth, hasChildren, isRoot })
      : node.label;

    return (
      <div className={styles.treeItem} data-tree-item="" key={nodeKey}>
        <div
          className={joinClassNames(
            styles.treeCard,
            nodeClassName,
            node.className,
          )}
          data-tree-card=""
          style={nodeStyle}
        >
          {nodeContent}
        </div>
        {hasChildren
          ? renderDiagramList(childNodes, depth + 1, false, path)
          : null}
      </div>
    );
  }

  // The path string gives us a stable fallback key even when callers do not
  // provide explicit node IDs.
  function renderDiagramList(
    nodes: HierarchyDiagramNode[],
    depth: number,
    isRoot: boolean,
    parentPath: string,
  ): React.ReactNode {
    return (
      <div
        className={joinClassNames(
          styles.treeList,
          isRoot ? styles.treeRootList : styles.treeListNested,
        )}
        data-tree-list=""
      >
        {nodes.map((node, index) =>
          renderDiagramNode(node, depth, isRoot, `${parentPath}.${index}`),
        )}
      </div>
    );
  }

  return (
    <div
      className={joinClassNames(styles.tree, className)}
      ref={diagramRef}
      style={diagramStyle}
      {...rest}
    >
      {renderDiagramList(data, 0, true, "root")}
    </div>
  );
}
