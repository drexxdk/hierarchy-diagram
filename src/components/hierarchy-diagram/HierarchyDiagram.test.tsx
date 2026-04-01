import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useLineWidthDpi from "./useLineWidthDpi";
import HierarchyDiagram, {
  type HierarchyDiagramNode,
} from "./HierarchyDiagram";

vi.mock("./useLineWidthDpi", () => ({
  default: vi.fn(),
}));

const mockedUseLineWidthDpi = vi.mocked(useLineWidthDpi);

describe("Hierarchy Diagram", () => {
  beforeEach(() => {
    mockedUseLineWidthDpi.mockReturnValue({
      isLoading: false,
      lineWidthDpi: 2,
    });
  });

  it("renders the loading fallback until the connector width is resolved", () => {
    mockedUseLineWidthDpi.mockReturnValue({
      isLoading: true,
      lineWidthDpi: 2,
    });

    const data: HierarchyDiagramNode[] = [
      {
        label: "Root",
        children: [{ label: "Child" }],
      },
    ];

    render(
      <HierarchyDiagram
        data={data}
        loading={<div>Loading hierarchy...</div>}
      />,
    );

    expect(screen.getByText("Loading hierarchy...")).toBeInTheDocument();
    expect(screen.queryByText("Root")).not.toBeInTheDocument();
  });

  it("renders nothing while loading when no fallback is provided", () => {
    mockedUseLineWidthDpi.mockReturnValue({
      isLoading: true,
      lineWidthDpi: 2,
    });

    const data: HierarchyDiagramNode[] = [{ label: "Root" }];
    const { container } = render(<HierarchyDiagram data={data} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("defers validation until the connector width is resolved", () => {
    mockedUseLineWidthDpi.mockReturnValue({
      isLoading: true,
      lineWidthDpi: 2,
    });

    const invalidData = [
      {
        label: "Broken",
        children: "bad",
      },
    ] as unknown as HierarchyDiagramNode[];

    expect(() => {
      render(
        <HierarchyDiagram
          data={invalidData}
          loading={<div>Loading hierarchy...</div>}
          validateData
        />,
      );
    }).not.toThrow();

    expect(screen.getByText("Loading hierarchy...")).toBeInTheDocument();
  });

  it("renders nested node labels after the loading state resolves", () => {
    const data: HierarchyDiagramNode[] = [
      {
        label: "Root",
        children: [{ label: "Child" }],
      },
    ];

    render(
      <HierarchyDiagram
        data={data}
        loading={<div>Loading hierarchy...</div>}
      />,
    );

    expect(screen.getByText("Root")).toBeInTheDocument();
    expect(screen.getByText("Child")).toBeInTheDocument();
    expect(screen.queryByText("Loading hierarchy...")).not.toBeInTheDocument();
  });

  it("passes path and hierarchy metadata to renderNode", () => {
    const renderNode = vi.fn(({ node }) => <span>{node.label}</span>);

    render(
      <HierarchyDiagram
        data={[{ label: "Root", children: [{ label: "Leaf" }] }]}
        renderNode={renderNode}
      />,
    );

    expect(screen.getByText("Leaf")).toBeInTheDocument();

    expect(renderNode).toHaveBeenCalledWith(
      expect.objectContaining({
        path: "root.0",
        depth: 0,
        hasChildren: true,
        isRoot: true,
      }),
    );

    expect(renderNode).toHaveBeenCalledWith(
      expect.objectContaining({
        path: "root.0.0",
        depth: 1,
        hasChildren: false,
        isRoot: false,
      }),
    );
  });

  it("validates malformed children when validateData is enabled", () => {
    const invalidData = [
      {
        label: "Broken",
        children: "bad",
      },
    ] as unknown as HierarchyDiagramNode[];

    expect(() => {
      render(<HierarchyDiagram data={invalidData} validateData />);
    }).toThrow("Hierarchy Diagram expects data[0].children to be an array.");
  });
});
