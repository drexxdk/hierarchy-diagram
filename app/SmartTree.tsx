"use client";

import React, { useRef } from "react";
import useLineWidthDpi from "./hooks/useLineWidthDpi";
import styles from "./tree.module.css";
import clsx from "clsx";

const IS_DEVELOPMENT = process.env.NODE_ENV !== "production";

export type SmartTreeBorderStyle = "solid" | "dashed" | "dotted";

export type SmartTreeLineOptions = {
  color?: string;
  width?: number;
  radius?: number;
  style?: SmartTreeBorderStyle;
};

export type SmartTreeCardOptions = {
  border?: boolean;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  borderStyle?: SmartTreeBorderStyle;
  background?: string;
  color?: string;
  fontWeight?: React.CSSProperties["fontWeight"];
};

export type SmartTreeLayoutOptions = {
  padding?: number;
  separator?: number;
};

export type SmartTreeNode = {
  id?: React.Key;
  label: React.ReactNode;
  children?: SmartTreeNode[];
  className?: string;
  card?: SmartTreeCardOptions;
};

export type SmartTreeRenderNodeArgs = {
  node: SmartTreeNode;
  path: string;
  depth: number;
  hasChildren: boolean;
  isRoot: boolean;
};

export type SmartTreeProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  data: SmartTreeNode[];
  loading?: React.ReactNode;
  line?: SmartTreeLineOptions;
  card?: SmartTreeCardOptions;
  layout?: SmartTreeLayoutOptions;
  nodeClassName?: string;
  renderNode?: (args: SmartTreeRenderNodeArgs) => React.ReactNode;
  validate?: boolean;
};

type TreeCssProperties = React.CSSProperties & Record<`--${string}`, string>;

const DEFAULT_LINE: Required<SmartTreeLineOptions> = {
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

const DEFAULT_LAYOUT: Required<SmartTreeLayoutOptions> = {
  padding: 20,
  separator: 20,
};

function assertValidTreeData(nodes: SmartTreeNode[], path = "data") {
  if (!Array.isArray(nodes)) {
    throw new Error(`SmartTree expects ${path} to be an array of nodes.`);
  }

  nodes.forEach((node, index) => {
    validateTreeNode(node, `${path}[${index}]`);
  });
}

function validateTreeNode(node: SmartTreeNode, path: string) {
  if (node == null || typeof node !== "object") {
    throw new Error(`SmartTree expects ${path} to be an object.`);
  }

  if (node.children != null && !Array.isArray(node.children)) {
    throw new Error(`SmartTree expects ${path}.children to be an array.`);
  }

  if (Array.isArray(node.children)) {
    node.children.forEach((child, index) => {
      validateTreeNode(child, `${path}.children[${index}]`);
    });
  }
}

function createTreeStyle(
  line: Required<SmartTreeLineOptions>,
  card: typeof DEFAULT_CARD &
    Omit<SmartTreeCardOptions, keyof typeof DEFAULT_CARD>,
  layout: Required<SmartTreeLayoutOptions>,
  lineWidthDpi: number,
  style?: React.CSSProperties,
) {
  const treeStyle: TreeCssProperties = { ...(style ?? {}) };

  treeStyle["--tree-line-color"] = line.color;
  treeStyle["--tree-line-width"] = `${lineWidthDpi}px`;
  treeStyle["--tree-line-border-radius"] = `${line.radius}px`;
  treeStyle["--tree-line-border-style"] = line.style;
  treeStyle["--tree-card-border-color"] = card.borderColor;
  treeStyle["--tree-card-border-width"] = card.border
    ? `${card.borderWidth}px`
    : "0px";
  treeStyle["--tree-card-border-radius"] = `${card.borderRadius}px`;
  treeStyle["--tree-card-border-style"] = card.borderStyle;
  treeStyle["--tree-padding"] = `${layout.padding}px`;
  treeStyle["--tree-separator"] = `${layout.separator}px`;

  return treeStyle;
}

function createNodeStyle(
  baseCard: typeof DEFAULT_CARD &
    Omit<SmartTreeCardOptions, keyof typeof DEFAULT_CARD>,
  nodeCard: SmartTreeCardOptions | undefined,
) {
  if (
    !nodeCard &&
    baseCard.background == null &&
    baseCard.color == null &&
    baseCard.fontWeight == null
  ) {
    return undefined;
  }

  const nodeStyle: TreeCssProperties = {};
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

export default function SmartTree({
  data,
  loading,
  line,
  card,
  layout,
  nodeClassName,
  renderNode,
  validate = IS_DEVELOPMENT,
  className,
  style,
  ...rest
}: SmartTreeProps) {
  const treeRef = useRef<HTMLDivElement | null>(null);
  const resolvedLine = { ...DEFAULT_LINE, ...line };
  const resolvedCard = { ...DEFAULT_CARD, ...card };
  const resolvedLayout = { ...DEFAULT_LAYOUT, ...layout };
  const { isLoading, lineWidthDpi } = useLineWidthDpi(
    resolvedLine.width,
    treeRef,
  );

  if (validate && !isLoading) {
    assertValidTreeData(data);
  }

  if (isLoading) {
    return <>{loading ?? null}</>;
  }

  const treeStyle = createTreeStyle(
    resolvedLine,
    resolvedCard,
    resolvedLayout,
    lineWidthDpi,
    style,
  );

  function renderTreeNode(
    node: SmartTreeNode,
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
          className={clsx(styles.treeCard, nodeClassName, node.className)}
          data-tree-card=""
          style={nodeStyle}
        >
          {nodeContent}
        </div>
        {hasChildren
          ? renderTreeList(childNodes, depth + 1, false, path)
          : null}
      </div>
    );
  }

  function renderTreeList(
    nodes: SmartTreeNode[],
    depth: number,
    isRoot: boolean,
    parentPath: string,
  ): React.ReactNode {
    return (
      <div
        className={clsx(
          styles.treeList,
          isRoot ? styles.treeRootList : styles.treeListNested,
        )}
        data-tree-list=""
      >
        {nodes.map((node, index) =>
          renderTreeNode(node, depth, isRoot, `${parentPath}.${index}`),
        )}
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.tree, className)}
      ref={treeRef}
      style={treeStyle}
      {...rest}
    >
      {renderTreeList(data, 0, true, "root")}
    </div>
  );
}
