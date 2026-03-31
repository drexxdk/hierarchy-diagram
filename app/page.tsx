"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import SmartTree, { type SmartTreeNode } from "./SmartTree";

const demoData: SmartTreeNode[] = [
  {
    id: "emma",
    label: "Emma Johnson",
    className: "bg-pink-500",
    children: [
      {
        id: "liam",
        label: "Liam A. Carter",
        children: [{ id: "olivia", label: "Olivia Marie Thompson" }],
      },
      {
        id: "noah",
        label: "Noah Alexander Smith",
        children: [
          {
            id: "sophia",
            label: "Sophia Lee Martinez",
            className: "font-bold text-cyan-100",
            children: [
              { id: "isabella", label: "Isabella Grace Nguyen" },
              { id: "mason", label: "Mason J. Reynolds" },
            ],
          },
          {
            id: "lucas",
            label: "Lucas Benjamin Ortiz",
            children: [
              { id: "ava", label: "Ava Rose Kim" },
              { id: "ethan", label: "Ethan Michael Brown" },
              { id: "mia", label: "Mia Isabella Davis" },
              { id: "jackson", label: "Jackson Thomas Wilson" },
            ],
          },
          {
            id: "charlotte",
            label: "Charlotte Anne Lopez",
            children: [
              { id: "henry", label: "Henry Oliver Clark" },
              {
                id: "amelia",
                label: "Amelia Victoria Wright",
                children: [
                  { id: "daniel", label: "Daniel Lee Parker" },
                  { id: "harper", label: "Harper Noelle Moore" },
                  { id: "benjamin", label: "Benjamin Cole Rivera" },
                ],
              },
            ],
          },
          {
            id: "evelyn",
            label: "Evelyn Ruth Hughes",
            children: [
              { id: "samuel", label: "Samuel Patrick Young" },
              { id: "chloe", label: "Chloe Elizabeth Scott" },
              {
                id: "gabriel",
                label: "Gabriel Isaac Foster",
                className: "bg-emerald-500/20",
                card: { border: false },
                children: [{ id: "natalie", label: "Natalie Joy Bennett" }],
              },
            ],
          },
          {
            id: "matthew",
            label: "Matthew Scott Hall",
            children: [
              {
                id: "victoria",
                label: "Victoria Lynn Adams",
                children: [
                  { id: "joshua", label: "Joshua David King" },
                  {
                    id: "olivia-peters",
                    label: "Olivia Jean Peters",
                    children: [
                      {
                        id: "margaret",
                        label: "Margaret L. O'Connor",
                        className: "text-pink-200",
                      },
                    ],
                  },
                  {
                    id: "ryan",
                    label: "Ryan Thomas Blake",
                    children: [
                      { id: "zoe", label: "Zoe Camille Brooks" },
                      {
                        id: "anthony",
                        label: "Anthony R. Silva",
                        children: [
                          {
                            id: "sophia-barrett",
                            label: "Sophia Lynn Barrett",
                          },
                          { id: "william", label: "William H. Price" },
                          {
                            id: "grace",
                            label: "Grace Emily Ford",
                            children: [
                              { id: "jacob", label: "Jacob Aiden Knight" },
                            ],
                          },
                          { id: "nora", label: "Nora Quinn Ellis" },
                        ],
                      },
                      { id: "leah", label: "Leah Morgan Ortiz" },
                    ],
                  },
                  {
                    id: "eric",
                    label: "Eric Daniel Hayes",
                    children: [
                      { id: "anna", label: "Anna K. Reed" },
                      { id: "peter", label: "Peter James Cole" },
                      { id: "ruby", label: "Ruby Claire Stone" },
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

export default function Home() {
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
    <>
      <div className="text-white grid gap-8 col-span-1 justify-center">
        <h1 className="text-3xl text-center">
          Example DOM structure diagram with rounded connectors
        </h1>
        <div className="flex gap-5 flex-wrap justify-center">
          <div className="overflow-auto bg-white/10 p-2 rounded-3xl">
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
                        onChange={(e) => setCardBorder(e.target.checked)}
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
                      onChange={(e) => setCardBorderColor(e.target.value)}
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
                      onChange={(e) =>
                        setCardBorderWidth(Number(e.target.value))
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
                      onChange={(e) =>
                        setCardBorderRadius(Number(e.target.value))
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
                      onChange={(e) => setDefaultNodeClassName(e.target.value)}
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
                    <div className="inline-flex gap-4 flex-wrap items-center">
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="card-solid"
                          name="card-border-style"
                          value="solid"
                          checked={cardBorderStyle === "solid"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                          disabled={!cardBorder}
                        />
                        <label htmlFor="card-solid">Solid</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="card-dashed"
                          name="card-border-style"
                          value="dashed"
                          checked={cardBorderStyle === "dashed"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                          disabled={!cardBorder}
                        />
                        <label htmlFor="card-dashed">Dashed</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="card-dotted"
                          name="card-border-style"
                          value="dotted"
                          checked={cardBorderStyle === "dotted"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                          disabled={!cardBorder}
                        />
                        <label htmlFor="card-dotted">Dotted</label>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-auto bg-white/10 p-2 rounded-3xl">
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
                      onChange={(e) => setLineColor(e.target.value)}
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
                      onChange={(e) =>
                        setLineBorderRadius(Number(e.target.value))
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
                    <div className="inline-flex gap-4 flex-wrap items-center">
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="line-solid"
                          name="line-border-style"
                          value="solid"
                          checked={lineBorderStyle === "solid"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="line-solid">Solid</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="line-dashed"
                          name="line-border-style"
                          value="dashed"
                          checked={lineBorderStyle === "dashed"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="line-dashed">Dashed</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="line-dotted"
                          name="line-border-style"
                          value="dotted"
                          checked={lineBorderStyle === "dotted"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="line-dotted">Dotted</label>
                      </div>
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
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setLineWidth(v);
                      }}
                      name="line-width"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="overflow-auto bg-white/10 p-2 rounded-3xl">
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
                      onChange={(e) => setPadding(Number(e.target.value))}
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
                      onChange={(e) => setSeparator(Number(e.target.value))}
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
        <div className="text-center grid gap-1">
          <h2 className="text-2xl">SmartTree</h2>
          <p className="text-sm text-white/70">
            This is the data-driven React implementation with per-node card
            overrides and an optional render override for node content.
          </p>
        </div>
        <SmartTree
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
          renderNode={({ node }) => {
            if (node.id === "emma") {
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
          className="bg-fixed bg-cover bg-center inline-flex overflow-auto max-w-full"
        />
      </section>
    </>
  );
}
