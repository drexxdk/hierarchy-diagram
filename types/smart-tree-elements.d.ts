import type * as React from "react";

type BorderStyle = "solid" | "dashed" | "dotted";

type SmartTreeElementProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  lineWidth?: number;
  lineColor?: string;
  cardColor?: string;
  cardBorderRadius?: number;
  lineBorderRadius?: number;
  seperator?: number;
  padding?: number;
  lineBorderStyle?: BorderStyle;
  cardbackgroundColor?: string;
  cardBorderStyle?: BorderStyle;
  treeClasses?: string;
  defaultListClasses?: string;
  defaultItemClasses?: string;
  defaultNodeClasses?: string;
};

declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "smart-tree": SmartTreeElementProps;
      "smart-tree-list": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
      "smart-tree-item": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
      "smart-tree-node": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
    }
  }
}

export {};
