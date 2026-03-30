"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import SmartTree, { TreeUl, TreeLi, TreeNode } from "./SmartTree";

export default function Home() {
  const [lineWidth, setLineWidth] = useState<number>(2);
  const [lineColor, setLineColor] = useState<string>("#ffffff");
  const [cardBorder, setCardBorder] = useState<boolean>(true);
  const [cardBorderColor, setCardBorderColor] = useState<string>("#ffffff");
  const [cardBorderWidth, setCardBorderWidth] = useState<number>(2);
  const [cardBorderRadius, setCardBorderRadius] = useState<number>(8);
  const [lineBorderRadius, setLineBorderRadius] = useState<number>(8);
  const [seperator, setSeperator] = useState<number>(20);
  const [padding, setPadding] = useState<number>(20);
  const [defaultCardClasses, setDefaultCardClasses] = useState<string>("");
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
                      value={defaultCardClasses}
                      onChange={(e) => setDefaultCardClasses(e.target.value)}
                      name="default-card-classes"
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
          <h2 className="text-2xl">SmartTree</h2>
          <p className="text-sm text-white/70">
            This is the supported React implementation with class-based node
            customization and strict development-time structure validation.
          </p>
        </div>
        <SmartTree
          lineWidth={lineWidth}
          lineColor={lineColor}
          loading={<div className="tree-loading">Loading...</div>}
          cardBorder={cardBorder}
          cardBorderColor={cardBorderColor}
          cardBorderWidth={cardBorderWidth}
          cardBorderRadius={cardBorderRadius}
          lineBorderRadius={lineBorderRadius}
          seperator={seperator}
          padding={padding}
          lineBorderStyle={lineBorderStyle}
          cardBorderStyle={cardBorderStyle}
          defaultCardClasses={defaultCardClasses}
          style={
            {
              backgroundImage:
                'url("https://images.unsplash.com/photo-1763615445655-5e1fc4c549d4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBwYXR0ZXJufGVufDB8fDB8fHww")',
            } as CSSProperties
          }
          className="bg-fixed bg-cover bg-center inline-flex overflow-auto max-w-full"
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
