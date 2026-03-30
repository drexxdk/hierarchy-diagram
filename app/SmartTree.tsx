"use client";

import React, { useRef } from "react";
import useLineWidthDpi from "./hooks/useLineWidthDpi";
import styles from "./tree.module.css";
import clsx from "clsx";

const IS_DEVELOPMENT = process.env.NODE_ENV !== "production";

export const TreeUl: React.FC<React.HTMLAttributes<HTMLUListElement>> = (
  props,
) => <ul {...props} />;

export const TreeLi: React.FC<React.LiHTMLAttributes<HTMLLIElement>> = (
  props,
) => <li {...props} />;

export const TreeNode: React.FC<React.HTMLAttributes<HTMLElement>> = (
  props,
) => <code {...props} />;

TreeUl.displayName = "TreeUl";
TreeLi.displayName = "TreeLi";
TreeNode.displayName = "TreeNode";

type SmartTreeProps = React.HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode;
  loading?: React.ReactNode;
  lineWidth?: number;
  lineColor?: string;
  cardBorder?: boolean;
  cardBorderColor?: string;
  cardBorderWidth?: number;
  cardBorderRadius?: number;
  lineBorderRadius?: number;
  seperator?: number;
  padding?: number;
  lineBorderStyle?: "solid" | "dashed" | "dotted";
  cardBorderStyle?: "solid" | "dashed" | "dotted";
  defaultCardClasses?: string;
};

type NamedTreeComponent<Props> = React.ComponentType<Props> & {
  displayName?: string;
  name?: string;
};

function matchesTreeComponent<Props>(
  type: string | React.JSXElementConstructor<Props>,
  component: React.ComponentType<Props>,
  displayName: string,
) {
  if (type === component) {
    return true;
  }

  if (typeof type === "function") {
    const candidate = type as NamedTreeComponent<Props>;
    return (
      candidate.displayName === displayName || candidate.name === displayName
    );
  }

  return false;
}

function isTreeUlElement(node: React.ReactNode) {
  return (
    React.isValidElement(node) &&
    matchesTreeComponent(node.type, TreeUl, "TreeUl")
  );
}

function isTreeLiElement(node: React.ReactNode) {
  return (
    React.isValidElement(node) &&
    matchesTreeComponent(node.type, TreeLi, "TreeLi")
  );
}

function isTreeNodeElement(node: React.ReactNode) {
  return (
    React.isValidElement(node) &&
    matchesTreeComponent(node.type, TreeNode, "TreeNode")
  );
}

function getElementName(node: React.ReactNode) {
  if (!React.isValidElement(node)) {
    if (typeof node === "string") {
      return JSON.stringify(node);
    }

    return String(node);
  }

  if (node.type === React.Fragment) {
    return "React.Fragment";
  }

  if (isTreeUlElement(node)) {
    return "TreeUl";
  }

  if (isTreeLiElement(node)) {
    return "TreeLi";
  }

  if (isTreeNodeElement(node)) {
    return "TreeNode";
  }

  if (typeof node.type === "string") {
    return `<${node.type}>`;
  }

  if (typeof node.type === "function") {
    const component = node.type as React.ComponentType;
    return component.displayName || component.name || "AnonymousComponent";
  }

  return "UnknownElement";
}

function flattenMeaningfulChildren(
  children: React.ReactNode,
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];

  React.Children.forEach(children, (child) => {
    if (child == null || typeof child === "boolean") {
      return;
    }

    if (typeof child === "string") {
      if (child.trim() !== "") {
        nodes.push(child);
      }
      return;
    }

    if (React.isValidElement(child) && child.type === React.Fragment) {
      const fragment = child as React.ReactElement<{
        children?: React.ReactNode;
      }>;
      nodes.push(...flattenMeaningfulChildren(fragment.props.children));
      return;
    }

    nodes.push(child);
  });

  return nodes;
}

function assertValidTreeStructure(children: React.ReactNode) {
  const rootChildren = flattenMeaningfulChildren(children);

  if (rootChildren.length !== 1 || !isTreeUlElement(rootChildren[0])) {
    const found =
      rootChildren.length === 0
        ? "nothing"
        : rootChildren.map(getElementName).join(", ");
    throw new Error(
      `SmartTree requires exactly one root TreeUl child. Found ${found}.`,
    );
  }

  validateTreeUl(
    rootChildren[0] as React.ReactElement<{ children?: React.ReactNode }>,
    "SmartTree > TreeUl",
  );
}

function validateTreeUl(
  element: React.ReactElement<{ children?: React.ReactNode }>,
  path: string,
) {
  const children = flattenMeaningfulChildren(element.props.children);

  for (const child of children) {
    if (!isTreeLiElement(child)) {
      throw new Error(
        `${path} only accepts TreeLi children. Found ${getElementName(child)}.`,
      );
    }

    validateTreeLi(
      child as React.ReactElement<{ children?: React.ReactNode }>,
      `${path} > TreeLi`,
    );
  }
}

function validateTreeLi(
  element: React.ReactElement<{ children?: React.ReactNode }>,
  path: string,
) {
  const children = flattenMeaningfulChildren(element.props.children);

  if (children.length === 0) {
    throw new Error(`${path} requires a TreeNode child.`);
  }

  const [nodeChild, listChild, ...rest] = children;

  if (!isTreeNodeElement(nodeChild)) {
    throw new Error(
      `${path} must start with a TreeNode child. Found ${getElementName(nodeChild)}.`,
    );
  }

  if (listChild != null) {
    if (!isTreeUlElement(listChild)) {
      throw new Error(
        `${path} may only contain an optional TreeUl after TreeNode. Found ${getElementName(listChild)}.`,
      );
    }

    validateTreeUl(
      listChild as React.ReactElement<{ children?: React.ReactNode }>,
      `${path} > TreeUl`,
    );
  }

  if (rest.length > 0) {
    throw new Error(
      `${path} only supports TreeNode followed by an optional TreeUl. Found extra children: ${rest
        .map(getElementName)
        .join(", ")}.`,
    );
  }
}

function applyDefaultClasses(
  children: React.ReactNode,
  defaultCardClasses?: string,
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child;
    }

    const element = child as React.ReactElement<{
      className?: string;
      children?: React.ReactNode;
    }>;

    const nextChildren = applyDefaultClasses(
      element.props.children,
      defaultCardClasses,
    );

    let nextClassName = element.props.className;

    if (matchesTreeComponent(element.type, TreeNode, "TreeNode")) {
      nextClassName = clsx(defaultCardClasses, element.props.className);
    }

    return React.cloneElement(element, {
      className: nextClassName,
      children: nextChildren,
    });
  });
}

export default function SmartTree({
  children,
  loading,
  lineWidth = 2,
  lineColor = "#fff",
  cardBorder = true,
  cardBorderColor = "#fff",
  cardBorderWidth = 2,
  cardBorderRadius = 8,
  lineBorderRadius = 8,
  seperator = 20,
  padding = 20,
  lineBorderStyle = "solid",
  cardBorderStyle = "solid",
  defaultCardClasses,
  className,
  style,
  ...rest
}: SmartTreeProps) {
  const treeRef = useRef<HTMLDivElement | null>(null); // No-op placeholder
  const { isLoading, lineWidthDpi } = useLineWidthDpi(lineWidth, treeRef);

  if (IS_DEVELOPMENT && !isLoading) {
    assertValidTreeStructure(children);
  }

  const content = applyDefaultClasses(children, defaultCardClasses);

  if (isLoading) {
    return <>{loading ?? null}</>;
  }

  return (
    <div
      className={clsx(styles.tree, className)}
      ref={treeRef}
      style={
        {
          "--tree-line-color": lineColor,
          "--tree-card-border-color": cardBorderColor,
          "--tree-card-border-width": cardBorder
            ? `${cardBorderWidth}px`
            : "0px",
          "--tree-card-border-radius": `${cardBorderRadius}px`,
          "--tree-line-border-radius": `${lineBorderRadius}px`,
          "--tree-seperator": `${seperator}px`,
          "--tree-padding": `${padding}px`,
          "--tree-line-width": `${lineWidthDpi}px`,
          "--tree-line-border-style": lineBorderStyle,
          "--tree-card-border-style": cardBorderStyle,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      {content ?? null}
    </div>
  );
}
