"use client";

import React, { useRef } from "react";
import useLineWidthDpi from "./hooks/useLineWidthDpi";
import styles from "./tree.module.css";
import clsx from "clsx";

export const TreeUl: React.FC<React.HTMLAttributes<HTMLUListElement>> = (
  props,
) => <ul {...props} />;

export const TreeLi: React.FC<React.LiHTMLAttributes<HTMLLIElement>> = (
  props,
) => <li {...props} />;

export const TreeNode: React.FC<React.HTMLAttributes<HTMLElement>> = (
  props,
) => <code {...props} />;

type SmartTreeProps = React.HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode;
  loading?: React.ReactNode;
  lineWidth?: number;
  lineColor?: string;
  cardColor?: string;
  cardBorderRadius?: number;
  lineBorderRadius?: number;
  seperator?: number;
  padding?: number;
  lineBorderStyle?: "solid" | "dashed" | "dotted";
  cardbackgroundColor?: string;
  cardBorderStyle?: "solid" | "dashed" | "dotted";
  defaultListClasses?: string;
  defaultItemClasses?: string;
  defaultNodeClasses?: string;
};

function applyDefaultClasses(
  children: React.ReactNode,
  defaultListClasses?: string,
  defaultItemClasses?: string,
  defaultNodeClasses?: string,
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
      defaultListClasses,
      defaultItemClasses,
      defaultNodeClasses,
    );

    let nextClassName = element.props.className;

    if (element.type === TreeUl) {
      nextClassName = clsx(defaultListClasses, element.props.className);
    } else if (element.type === TreeLi) {
      nextClassName = clsx(defaultItemClasses, element.props.className);
    } else if (element.type === TreeNode) {
      nextClassName = clsx(defaultNodeClasses, element.props.className);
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
  cardColor = "#fff",
  cardBorderRadius = 8,
  lineBorderRadius = 8,
  seperator = 20,
  padding = 20,
  lineBorderStyle = "solid",
  cardbackgroundColor = "rgb(255 255 255 / 0.3)",
  cardBorderStyle = "solid",
  defaultListClasses,
  defaultItemClasses,
  defaultNodeClasses,
  className,
  style,
  ...rest
}: SmartTreeProps) {
  const treeRef = useRef<HTMLDivElement | null>(null); // No-op placeholder
  const { isLoading, lineWidthDpi } = useLineWidthDpi(lineWidth, treeRef);
  const content = applyDefaultClasses(
    children,
    defaultListClasses,
    defaultItemClasses,
    defaultNodeClasses,
  );

  return (
    <div
      className={clsx(styles.tree, className)}
      ref={treeRef}
      style={
        {
          "--tree-line-color": lineColor,
          "--tree-card-color": cardColor,
          "--tree-card-border-radius": `${cardBorderRadius}px`,
          "--tree-line-border-radius": `${lineBorderRadius}px`,
          "--tree-seperator": `${seperator}px`,
          "--tree-padding": `${padding}px`,
          "--tree-line-width": `${lineWidthDpi}px`,
          "--tree-line-border-style": lineBorderStyle,
          "--tree-card-background-color": cardbackgroundColor,
          "--tree-card-border-style": cardBorderStyle,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      {isLoading ? (loading ?? null) : (content ?? null)}
    </div>
  );
}
