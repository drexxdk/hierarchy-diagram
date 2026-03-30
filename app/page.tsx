"use client";

import dynamic from "next/dynamic";
import clsx from "clsx";
import type { CSSProperties } from "react";
import { useState } from "react";
import SmartTree, { TreeUl, TreeLi, TreeNode } from "./SmartTree";

const SmartTreeLitDemo = dynamic(() => import("./SmartTreeLitDemo"), {
  ssr: false,
});

export default function Home() {
  const [lineWidth, setLineWidth] = useState<number>(2);
  const [lineColor, setLineColor] = useState<string>("#ffffff");
  const [cardColor, setCardColor] = useState<string>("#ffffff");
  const [cardBorderRadius, setCardBorderRadius] = useState<number>(8);
  const [lineBorderRadius, setLineBorderRadius] = useState<number>(8);
  const [seperator, setSeperator] = useState<number>(20);
  const [padding, setPadding] = useState<number>(20);
  const [treeClasses, setTreeClasses] = useState<string>("");
  const [defaultListClasses, setDefaultListClasses] = useState<string>("");
  const [defaultItemClasses, setDefaultItemClasses] = useState<string>("");
  const [defaultNodeClasses, setDefaultNodeClasses] = useState<string>("");
  const [lineBorderStyle, setLineBorderStyle] = useState<
    "solid" | "dashed" | "dotted"
  >("solid");
  const [cardBorderStyle, setCardBorderStyle] = useState<
    "solid" | "dashed" | "dotted"
  >("solid");
  const [cardBackgroundColor, setCardBackgroundColor] = useState<{
    r: number;
    g: number;
    b: number;
    a: number;
  }>({ r: 255, g: 255, b: 255, a: 0.3 });

  function toHex(n: number) {
    return n.toString(16).padStart(2, "0");
  }

  function rgbToHex({ r, g, b }: { r: number; g: number; b: number }) {
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function hexToRgb(hex: string) {
    if (!hex) return null;
    let h = hex.replace("#", "");
    if (h.length === 3)
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    if (h.length !== 6) return null;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    if ([r, g, b].some((v) => Number.isNaN(v))) return null;
    return { r, g, b };
  }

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
                    <label htmlFor="card-color">Line color:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="color"
                      value={cardColor}
                      onChange={(e) => setCardColor(e.target.value)}
                      name="card-color"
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
                    <label htmlFor="default-node-classes">Node classes:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="text"
                      value={defaultNodeClasses}
                      onChange={(e) => setDefaultNodeClasses(e.target.value)}
                      name="default-node-classes"
                      placeholder="px-4 py-2 bg-white/20"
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
                          id="solid"
                          name="card-border-style"
                          value="solid"
                          checked={cardBorderStyle === "solid"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="solid">Solid</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="dashed"
                          name="card-border-style"
                          value="dashed"
                          checked={cardBorderStyle === "dashed"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="dashed">Dashed</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="dotted"
                          name="card-border-style"
                          value="dotted"
                          checked={cardBorderStyle === "dotted"}
                          onChange={(e) =>
                            setCardBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="dotted">Dotted</label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="card-background-color">
                      Background color:
                    </label>
                  </th>
                  <td className="p-2">
                    <div className="inline-flex gap-2 items-center">
                      <input
                        type="color"
                        value={rgbToHex(cardBackgroundColor)}
                        onChange={(e) => {
                          const hex = e.target.value;
                          const rgb = hexToRgb(hex);
                          if (rgb) {
                            setCardBackgroundColor((prev) => ({
                              ...prev,
                              r: rgb.r,
                              g: rgb.g,
                              b: rgb.b,
                            }));
                          }
                        }}
                        name="card-background-color"
                      />
                      <input
                        type="range"
                        id="alpha"
                        min="0"
                        max="1"
                        step="0.1"
                        value={cardBackgroundColor.a}
                        onChange={(e) =>
                          setCardBackgroundColor((prev) => ({
                            ...prev,
                            a: Number(e.target.value),
                          }))
                        }
                      />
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
                          id="solid"
                          name="line-border-style"
                          value="solid"
                          checked={lineBorderStyle === "solid"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="solid">Solid</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="dashed"
                          name="line-border-style"
                          value="dashed"
                          checked={lineBorderStyle === "dashed"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="dashed">Dashed</label>
                      </div>
                      <div className="inline-flex gap-2 items-center">
                        <input
                          type="radio"
                          id="dotted"
                          name="line-border-style"
                          value="dotted"
                          checked={lineBorderStyle === "dotted"}
                          onChange={(e) =>
                            setLineBorderStyle(
                              e.target.value as "solid" | "dashed" | "dotted",
                            )
                          }
                        />
                        <label htmlFor="dotted">Dotted</label>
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
                    <label htmlFor="tree-classes">Tree classes:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="text"
                      value={treeClasses}
                      onChange={(e) => setTreeClasses(e.target.value)}
                      name="tree-classes"
                      placeholder="backdrop-blur-sm"
                      className="w-full min-w-72 rounded border border-white/20 bg-black/20 px-3 py-2 text-sm text-white"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="default-list-classes">List classes:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="text"
                      value={defaultListClasses}
                      onChange={(e) => setDefaultListClasses(e.target.value)}
                      name="default-list-classes"
                      placeholder=""
                      className="w-full min-w-72 rounded border border-white/20 bg-black/20 px-3 py-2 text-sm text-white"
                    />
                  </td>
                </tr>
                <tr>
                  <th className="p-2">
                    <label htmlFor="default-item-classes">Item classes:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="text"
                      value={defaultItemClasses}
                      onChange={(e) => setDefaultItemClasses(e.target.value)}
                      name="default-item-classes"
                      placeholder=""
                      className="w-full min-w-72 rounded border border-white/20 bg-black/20 px-3 py-2 text-sm text-white"
                    />
                  </td>
                </tr>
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
                    <label htmlFor="tree-seperator">Seperator:</label>
                  </th>
                  <td className="p-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={seperator}
                      onChange={(e) => setSeperator(Number(e.target.value))}
                      name="tree-seperator"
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
          <h2 className="text-2xl">Lit Web Component</h2>
          <p className="text-sm text-white/70">
            This version uses Lit custom elements and is rendered above the
            existing React component for direct comparison.
          </p>
        </div>
        <SmartTreeLitDemo
          lineWidth={lineWidth}
          lineColor={lineColor}
          cardColor={cardColor}
          cardBorderRadius={cardBorderRadius}
          lineBorderRadius={lineBorderRadius}
          seperator={seperator}
          padding={padding}
          lineBorderStyle={lineBorderStyle}
          cardbackgroundColor={`rgba(${cardBackgroundColor.r} ${cardBackgroundColor.g} ${cardBackgroundColor.b} / ${cardBackgroundColor.a})`}
          cardBorderStyle={cardBorderStyle}
          treeClasses={treeClasses}
          defaultListClasses={defaultListClasses}
          defaultItemClasses={defaultItemClasses}
          defaultNodeClasses={defaultNodeClasses}
        />
      </section>
      <section className="grid gap-4 text-white">
        <div className="text-center grid gap-1">
          <h2 className="text-2xl">React Component</h2>
          <p className="text-sm text-white/70">
            This is the original React SmartTree implementation, kept in place
            for comparison.
          </p>
        </div>
        <SmartTree
          lineWidth={lineWidth}
          lineColor={lineColor}
          loading={<div className="tree-loading">Loading...</div>}
          cardColor={cardColor}
          cardBorderRadius={cardBorderRadius}
          lineBorderRadius={lineBorderRadius}
          seperator={seperator}
          padding={padding}
          lineBorderStyle={lineBorderStyle}
          cardbackgroundColor={`rgba(${cardBackgroundColor.r} ${cardBackgroundColor.g} ${cardBackgroundColor.b} / ${cardBackgroundColor.a})`}
          cardBorderStyle={cardBorderStyle}
          defaultListClasses={defaultListClasses}
          defaultItemClasses={defaultItemClasses}
          defaultNodeClasses={defaultNodeClasses}
          style={
            {
              backgroundImage:
                'url("https://images.unsplash.com/photo-1763615445655-5e1fc4c549d4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBwYXR0ZXJufGVufDB8fDB8fHww")',
            } as CSSProperties
          }
          className={clsx(
            "bg-fixed bg-cover bg-center inline-flex overflow-auto max-w-full",
            treeClasses,
          )}
        >
          <TreeUl>
            <TreeLi>
              <TreeNode className="bg-pink-500">
                <div className="bg-red-500">Emma Johnson</div>
              </TreeNode>
              <TreeUl>
                <TreeLi>
                  <TreeNode>Liam A. Carter</TreeNode>
                  <TreeUl>
                    <TreeLi>
                      <TreeNode>Olivia Marie Thompson</TreeNode>
                    </TreeLi>
                  </TreeUl>
                </TreeLi>
                <TreeLi>
                  <TreeNode>Noah Alexander Smith</TreeNode>
                  <TreeUl>
                    <TreeLi>
                      <TreeNode className="font-bold text-cyan-100">
                        Sophia Lee Martinez
                      </TreeNode>
                      <TreeUl>
                        <TreeLi>
                          <TreeNode>Isabella Grace Nguyen</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Mason J. Reynolds</TreeNode>
                        </TreeLi>
                      </TreeUl>
                    </TreeLi>
                    <TreeLi>
                      <TreeNode>Lucas Benjamin Ortiz</TreeNode>
                      <TreeUl>
                        <TreeLi>
                          <TreeNode>Ava Rose Kim</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Ethan Michael Brown</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Mia Isabella Davis</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Jackson Thomas Wilson</TreeNode>
                        </TreeLi>
                      </TreeUl>
                    </TreeLi>
                    <TreeLi>
                      <TreeNode>Charlotte Anne Lopez</TreeNode>
                      <TreeUl>
                        <TreeLi>
                          <TreeNode>Henry Oliver Clark</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Amelia Victoria Wright</TreeNode>
                          <TreeUl>
                            <TreeLi>
                              <TreeNode>Daniel Lee Parker</TreeNode>
                            </TreeLi>
                            <TreeLi>
                              <TreeNode>Harper Noelle Moore</TreeNode>
                            </TreeLi>
                            <TreeLi>
                              <TreeNode>Benjamin Cole Rivera</TreeNode>
                            </TreeLi>
                          </TreeUl>
                        </TreeLi>
                      </TreeUl>
                    </TreeLi>
                    <TreeLi>
                      <TreeNode>Evelyn Ruth Hughes</TreeNode>
                      <TreeUl>
                        <TreeLi>
                          <TreeNode>Samuel Patrick Young</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode>Chloe Elizabeth Scott</TreeNode>
                        </TreeLi>
                        <TreeLi>
                          <TreeNode className="bg-emerald-500/20">
                            Gabriel Isaac Foster
                          </TreeNode>
                          <TreeUl>
                            <TreeLi>
                              <TreeNode>Natalie Joy Bennett</TreeNode>
                            </TreeLi>
                          </TreeUl>
                        </TreeLi>
                      </TreeUl>
                    </TreeLi>
                    <TreeLi>
                      <TreeNode>Matthew Scott Hall</TreeNode>
                      <TreeUl>
                        <TreeLi>
                          <TreeNode>Victoria Lynn Adams</TreeNode>
                          <TreeUl>
                            <TreeLi>
                              <TreeNode>Joshua David King</TreeNode>
                            </TreeLi>
                            <TreeLi>
                              <TreeNode>Olivia Jean Peters</TreeNode>
                              <TreeUl>
                                <TreeLi>
                                  <TreeNode className="text-pink-200">
                                    Margaret L. O&apos;Connor
                                  </TreeNode>
                                </TreeLi>
                              </TreeUl>
                            </TreeLi>
                            <TreeLi>
                              <TreeNode>Ryan Thomas Blake</TreeNode>
                              <TreeUl>
                                <TreeLi>
                                  <TreeNode>Zoe Camille Brooks</TreeNode>
                                </TreeLi>
                                <TreeLi>
                                  <TreeNode>Anthony R. Silva</TreeNode>
                                  <TreeUl>
                                    <TreeLi>
                                      <TreeNode>Sophia Lynn Barrett</TreeNode>
                                    </TreeLi>
                                    <TreeLi>
                                      <TreeNode>William H. Price</TreeNode>
                                    </TreeLi>
                                    <TreeLi>
                                      <TreeNode>Grace Emily Ford</TreeNode>
                                      <TreeUl>
                                        <TreeLi>
                                          <TreeNode>
                                            Jacob Aiden Knight
                                          </TreeNode>
                                        </TreeLi>
                                      </TreeUl>
                                    </TreeLi>
                                    <TreeLi>
                                      <TreeNode>Nora Quinn Ellis</TreeNode>
                                    </TreeLi>
                                  </TreeUl>
                                </TreeLi>
                                <TreeLi>
                                  <TreeNode>Leah Morgan Ortiz</TreeNode>
                                </TreeLi>
                              </TreeUl>
                            </TreeLi>
                            <TreeLi>
                              <TreeNode>Eric Daniel Hayes</TreeNode>
                              <TreeUl>
                                <TreeLi>
                                  <TreeNode>Anna K. Reed</TreeNode>
                                </TreeLi>
                                <TreeLi>
                                  <TreeNode>Peter James Cole</TreeNode>
                                </TreeLi>
                                <TreeLi>
                                  <TreeNode>Ruby Claire Stone</TreeNode>
                                </TreeLi>
                              </TreeUl>
                            </TreeLi>
                          </TreeUl>
                        </TreeLi>
                      </TreeUl>
                    </TreeLi>
                  </TreeUl>
                </TreeLi>
              </TreeUl>
            </TreeLi>
          </TreeUl>
        </SmartTree>
      </section>
    </>
  );
}
