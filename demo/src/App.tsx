import type { CSSProperties } from "react";
import { useState } from "react";
import HierarchyDiagram, { type HierarchyDiagramNode } from "smart-tree";

const demoData: HierarchyDiagramNode[] = [
  {
    label: "Emma Johnson",
    className: "bg-pink-500",
    children: [
      {
        label: "Liam A. Carter",
        children: [{ label: "Olivia Marie Thompson" }],
      },
      {
        label: "Noah Alexander Smith",
        children: [
          {
            label: "Sophia Lee Martinez",
            className: "font-bold text-cyan-100",
            children: [
              { label: "Isabella Grace Nguyen" },
              { label: "Mason J. Reynolds" },
            ],
          },
          {
            label: "Lucas Benjamin Ortiz",
            children: [
              { label: "Ava Rose Kim" },
              { label: "Ethan Michael Brown" },
              { label: "Mia Isabella Davis" },
              { label: "Jackson Thomas Wilson" },
            ],
          },
          {
            label: "Charlotte Anne Lopez",
            children: [
              { label: "Henry Oliver Clark" },
              {
                label: "Amelia Victoria Wright",
                children: [
                  { label: "Daniel Lee Parker" },
                  { label: "Harper Noelle Moore" },
                  { label: "Benjamin Cole Rivera" },
                ],
              },
            ],
          },
          {
            label: "Evelyn Ruth Hughes",
            children: [
              { label: "Samuel Patrick Young" },
              { label: "Chloe Elizabeth Scott" },
              {
                label: "Gabriel Isaac Foster",
                className: "bg-emerald-500/20",
                card: { border: false },
                children: [{ label: "Natalie Joy Bennett" }],
              },
            ],
          },
          {
            label: "Matthew Scott Hall",
            children: [
              {
                label: "Victoria Lynn Adams",
                children: [
                  { label: "Joshua David King" },
                  {
                    label: "Olivia Jean Peters",
                    children: [
                      {
                        label: "Margaret L. O'Connor",
                        className: "text-pink-200",
                      },
                    ],
                  },
                  {
                    label: "Ryan Thomas Blake",
                    children: [
                      { label: "Zoe Camille Brooks" },
                      {
                        label: "Anthony R. Silva",
                        children: [
                          { label: "Sophia Lynn Barrett" },
                          { label: "William H. Price" },
                          {
                            label: "Grace Emily Ford",
                            children: [{ label: "Jacob Aiden Knight" }],
                          },
                          { label: "Nora Quinn Ellis" },
                        ],
                      },
                      { label: "Leah Morgan Ortiz" },
                    ],
                  },
                  {
                    label: "Eric Daniel Hayes",
                    children: [
                      { label: "Anna K. Reed" },
                      { label: "Peter James Cole" },
                      { label: "Ruby Claire Stone" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export default function App() {
  const [lineWidth, setLineWidth] = useState<number>(2);
  const [lineColor, setLineColor] = useState<string>("#ffffff");
  const [cardBorder, setCardBorder] = useState<boolean>(true);
  const [cardBorderColor, setCardBorderColor] = useState<string>("#ffffff");
  const [cardBorderWidth, setCardBorderWidth] = useState<number>(2);
  const [cardBorderRadius, setCardBorderRadius] = useState<number>(8);
  const [lineBorderRadius, setLineBorderRadius] = useState<number>(8);
  const [separator, setSeparator] = useState<number>(20);
  const [padding, setPadding] = useState<number>(20);
  const [defaultNodeClassName, setDefaultNodeClassName] = useState<string>("");
  const [lineBorderStyle, setLineBorderStyle] = useState<
    "solid" | "dashed" | "dotted"
  >("solid");
  const [cardBorderStyle, setCardBorderStyle] = useState<
    "solid" | "dashed" | "dotted"
  >("solid");

  return (
    <main className="min-h-screen px-8 py-10 text-white grid gap-8 place-items-center">
      <div className="grid gap-8 justify-center">
        <h1 className="text-3xl text-center">
          Example DOM structure diagram with rounded connectors
        </h1>
        <div className="flex gap-5 flex-wrap justify-center">
          <div className="overflow-auto rounded-3xl bg-white/10 p-2">
            <table>
              <thead>
                <tr>
                  <th className="p-2 text-3xl" colSpan={2}>
                    Card
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-border-enabled">Use border:</label>
                  </th>
                  <td className="p-2">
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={cardBorder}
                        onChange={(event) =>
                          setCardBorder(event.target.checked)
                        }
                        name="card-border-enabled"
                      />
                      <span>Show node border</span>
                    </label>
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-border-color">Border color:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="color"
                      value={cardBorderColor}
                      onChange={(event) =>
                        setCardBorderColor(event.target.value)
                      }
                      name="card-border-color"
                      disabled={!cardBorder}
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-border-width">Border width:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={cardBorderWidth}
                      onChange={(event) =>
                        setCardBorderWidth(Number(event.target.value))
                      }
                      name="card-border-width"
                      disabled={!cardBorder}
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-border-radius">Border radius:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={0}
                      max={50}
                      value={cardBorderRadius}
                      onChange={(event) =>
                        setCardBorderRadius(Number(event.target.value))
                      }
                      name="card-border-radius"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="default-node-classes">
                      Default card classes:
                    </label>
                  </th>
                  <td className="p-2">
                    <input
                      type="text"
                      value={defaultNodeClassName}
                      onChange={(event) =>
                        setDefaultNodeClassName(event.target.value)
                      }
                      name="default-node-class-name"
                      placeholder="bg-white/20 text-white"
                      className="w-full min-w-72 rounded border border-white/20 bg-black/20 px-3 py-2 text-sm text-white"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-border-style">Border style:</label>
                  </th>
                  <td className="p-2">
                    <div className="inline-flex flex-wrap items-center gap-4">
                      {(["solid", "dashed", "dotted"] as const).map((value) => (
                        <div
                          className="inline-flex items-center gap-2"
                          key={value}
                        >
                          <input
                            type="radio"
                            id={`card-${value}`}
                            name="card-border-style"
                            value={value}
                            checked={cardBorderStyle === value}
                            onChange={(event) =>
                              setCardBorderStyle(
                                event.target.value as typeof value,
                              )
                            }
                            disabled={!cardBorder}
                          />
                          <label htmlFor={`card-${value}`}>
                            {value.charAt(0).toUpperCase() + value.slice(1)}
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-auto rounded-3xl bg-white/10 p-2">
            <table>
              <thead>
                <tr>
                  <th className="p-2 text-3xl" colSpan={2}>
                    Line
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="p-2">
                    <label htmlFor="line-color">Line color:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="color"
                      value={lineColor}
                      onChange={(event) => setLineColor(event.target.value)}
                      name="line-color"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="line-border-radius">Border radius:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={0}
                      max={50}
                      value={lineBorderRadius}
                      onChange={(event) =>
                        setLineBorderRadius(Number(event.target.value))
                      }
                      name="line-border-radius"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="line-border-style">Border style:</label>
                  </th>
                  <td className="p-2">
                    <div className="inline-flex flex-wrap items-center gap-4">
                      {(["solid", "dashed", "dotted"] as const).map((value) => (
                        <div
                          className="inline-flex items-center gap-2"
                          key={value}
                        >
                          <input
                            type="radio"
                            id={`line-${value}`}
                            name="line-border-style"
                            value={value}
                            checked={lineBorderStyle === value}
                            onChange={(event) =>
                              setLineBorderStyle(
                                event.target.value as typeof value,
                              )
                            }
                          />
                          <label htmlFor={`line-${value}`}>
                            {value.charAt(0).toUpperCase() + value.slice(1)}
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="line-width">Width:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={lineWidth}
                      onChange={(event) =>
                        setLineWidth(Number(event.target.value))
                      }
                      name="line-width"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-auto rounded-3xl bg-white/10 p-2">
            <table>
              <thead>
                <tr>
                  <th className="p-2 text-3xl" colSpan={2}>
                    Tree
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="p-2">
                    <label htmlFor="tree-padding">Padding:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={padding}
                      onChange={(event) =>
                        setPadding(Number(event.target.value))
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="tree-separator">Separator:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={separator}
                      onChange={(event) =>
                        setSeparator(Number(event.target.value))
                      }
                      name="tree-separator"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <section className="grid gap-4 text-white">
        <div className="grid gap-1 text-center">
          <h2 className="text-2xl">HierarchyDiagram</h2>
          <p className="text-sm text-white/70">
            This is the package-facing React implementation with explicit tree
            styling props, per-node card overrides, and an optional render
            override for node content.
          </p>
        </div>
        <HierarchyDiagram
          data={demoData}
          loading={<div className="tree-loading">Loading...</div>}
          line={{
            width: lineWidth,
            color: lineColor,
            radius: lineBorderRadius,
            style: lineBorderStyle,
          }}
          card={{
            border: cardBorder,
            borderColor: cardBorderColor,
            borderWidth: cardBorderWidth,
            borderRadius: cardBorderRadius,
            borderStyle: cardBorderStyle,
          }}
          layout={{
            padding,
            separator,
          }}
          nodeClassName={defaultNodeClassName}
          renderNode={({ node, path }) => {
            if (path === "root.0") {
              return <div className="bg-red-500">{node.label}</div>;
            }

            return node.label;
          }}
          style={
            {
              backgroundImage:
                'url("https://images.unsplash.com/photo-1763615445655-5e1fc4c549d4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBwYXR0ZXJufGVufDB8fDB8fHww")',
            } as CSSProperties
          }
          className="inline-flex max-w-full overflow-auto bg-cover bg-center bg-fixed"
        />
      </section>
    </main>
  );
}
