import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HierarchyDiagram, {
  type HierarchyDiagramNode,
} from "./HierarchyDiagram";

describe("HierarchyDiagram", () => {
  it("renders nested node labels after the loading state resolves", async () => {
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

    await screen.findByText("Root");
    expect(screen.getByText("Child")).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.queryByText("Loading hierarchy..."),
      ).not.toBeInTheDocument();
    });
  });

  it("passes path and hierarchy metadata to renderNode", async () => {
    const renderNode = vi.fn(({ node }) => <span>{node.label}</span>);

    render(
      <HierarchyDiagram
        data={[{ label: "Root", children: [{ label: "Leaf" }] }]}
        renderNode={renderNode}
      />,
    );

    await screen.findByText("Leaf");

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

  it("validates malformed children when validateData is enabled", async () => {
    const invalidData = [
      {
        label: "Broken",
        children: "bad",
      },
    ] as unknown as HierarchyDiagramNode[];

    expect(() => {
      render(<HierarchyDiagram data={invalidData} validateData />);
    }).toThrow("HierarchyDiagram expects data[0].children to be an array.");
  });
});
