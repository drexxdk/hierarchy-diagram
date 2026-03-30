"use client";

import type { CSSProperties } from "react";
import clsx from "clsx";
import "./lit-smart-tree-elements";

type SmartTreeLitDemoProps = {
  lineWidth: number;
  lineColor: string;
  cardColor: string;
  cardBorderRadius: number;
  lineBorderRadius: number;
  seperator: number;
  padding: number;
  lineBorderStyle: "solid" | "dashed" | "dotted";
  cardbackgroundColor: string;
  cardBorderStyle: "solid" | "dashed" | "dotted";
  treeClasses: string;
  defaultListClasses: string;
  defaultItemClasses: string;
  defaultNodeClasses: string;
};

export default function SmartTreeLitDemo(props: SmartTreeLitDemoProps) {
  return (
    <smart-tree
      lineWidth={props.lineWidth}
      lineColor={props.lineColor}
      cardColor={props.cardColor}
      cardBorderRadius={props.cardBorderRadius}
      lineBorderRadius={props.lineBorderRadius}
      seperator={props.seperator}
      padding={props.padding}
      lineBorderStyle={props.lineBorderStyle}
      cardbackgroundColor={props.cardbackgroundColor}
      cardBorderStyle={props.cardBorderStyle}
      defaultListClasses={props.defaultListClasses}
      defaultItemClasses={props.defaultItemClasses}
      defaultNodeClasses={props.defaultNodeClasses}
      treeClasses={clsx(
        "bg-fixed bg-cover bg-center inline-flex overflow-auto max-w-full",
        props.treeClasses,
      )}
      style={
        {
          backgroundImage:
            'url("https://images.unsplash.com/photo-1763615445655-5e1fc4c549d4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBwYXR0ZXJufGVufDB8fDB8fHww")',
        } as CSSProperties
      }
    >
      <div slot="loading" className="tree-loading">
        Loading...
      </div>
      <smart-tree-list>
        <smart-tree-item>
          <smart-tree-node className="bg-pink-500">
            <div className="bg-red-500">Emma Johnson</div>
          </smart-tree-node>
          <smart-tree-list>
            <smart-tree-item>
              <smart-tree-node>Liam A. Carter</smart-tree-node>
              <smart-tree-list>
                <smart-tree-item>
                  <smart-tree-node>Olivia Marie Thompson</smart-tree-node>
                </smart-tree-item>
              </smart-tree-list>
            </smart-tree-item>
            <smart-tree-item>
              <smart-tree-node>Noah Alexander Smith</smart-tree-node>
              <smart-tree-list>
                <smart-tree-item>
                  <smart-tree-node className="font-bold text-cyan-100">
                    Sophia Lee Martinez
                  </smart-tree-node>
                  <smart-tree-list>
                    <smart-tree-item>
                      <smart-tree-node>Isabella Grace Nguyen</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Mason J. Reynolds</smart-tree-node>
                    </smart-tree-item>
                  </smart-tree-list>
                </smart-tree-item>
                <smart-tree-item>
                  <smart-tree-node>Lucas Benjamin Ortiz</smart-tree-node>
                  <smart-tree-list>
                    <smart-tree-item>
                      <smart-tree-node>Ava Rose Kim</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Ethan Michael Brown</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Mia Isabella Davis</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Jackson Thomas Wilson</smart-tree-node>
                    </smart-tree-item>
                  </smart-tree-list>
                </smart-tree-item>
                <smart-tree-item>
                  <smart-tree-node>Charlotte Anne Lopez</smart-tree-node>
                  <smart-tree-list>
                    <smart-tree-item>
                      <smart-tree-node>Henry Oliver Clark</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Amelia Victoria Wright</smart-tree-node>
                      <smart-tree-list>
                        <smart-tree-item>
                          <smart-tree-node>Daniel Lee Parker</smart-tree-node>
                        </smart-tree-item>
                        <smart-tree-item>
                          <smart-tree-node>Harper Noelle Moore</smart-tree-node>
                        </smart-tree-item>
                        <smart-tree-item>
                          <smart-tree-node>
                            Benjamin Cole Rivera
                          </smart-tree-node>
                        </smart-tree-item>
                      </smart-tree-list>
                    </smart-tree-item>
                  </smart-tree-list>
                </smart-tree-item>
                <smart-tree-item>
                  <smart-tree-node>Evelyn Ruth Hughes</smart-tree-node>
                  <smart-tree-list>
                    <smart-tree-item>
                      <smart-tree-node>Samuel Patrick Young</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node>Chloe Elizabeth Scott</smart-tree-node>
                    </smart-tree-item>
                    <smart-tree-item>
                      <smart-tree-node className="bg-emerald-500/20">
                        Gabriel Isaac Foster
                      </smart-tree-node>
                      <smart-tree-list>
                        <smart-tree-item>
                          <smart-tree-node>Natalie Joy Bennett</smart-tree-node>
                        </smart-tree-item>
                      </smart-tree-list>
                    </smart-tree-item>
                  </smart-tree-list>
                </smart-tree-item>
                <smart-tree-item>
                  <smart-tree-node>Matthew Scott Hall</smart-tree-node>
                  <smart-tree-list>
                    <smart-tree-item>
                      <smart-tree-node>Victoria Lynn Adams</smart-tree-node>
                      <smart-tree-list>
                        <smart-tree-item>
                          <smart-tree-node>Joshua David King</smart-tree-node>
                        </smart-tree-item>
                        <smart-tree-item>
                          <smart-tree-node>Olivia Jean Peters</smart-tree-node>
                          <smart-tree-list>
                            <smart-tree-item>
                              <smart-tree-node className="text-pink-200">
                                Margaret L. O&apos;Connor
                              </smart-tree-node>
                            </smart-tree-item>
                          </smart-tree-list>
                        </smart-tree-item>
                        <smart-tree-item>
                          <smart-tree-node>Ryan Thomas Blake</smart-tree-node>
                          <smart-tree-list>
                            <smart-tree-item>
                              <smart-tree-node>
                                Zoe Camille Brooks
                              </smart-tree-node>
                            </smart-tree-item>
                            <smart-tree-item>
                              <smart-tree-node>
                                Anthony R. Silva
                              </smart-tree-node>
                              <smart-tree-list>
                                <smart-tree-item>
                                  <smart-tree-node>
                                    Sophia Lynn Barrett
                                  </smart-tree-node>
                                </smart-tree-item>
                                <smart-tree-item>
                                  <smart-tree-node>
                                    William H. Price
                                  </smart-tree-node>
                                </smart-tree-item>
                                <smart-tree-item>
                                  <smart-tree-node>
                                    Grace Emily Ford
                                  </smart-tree-node>
                                  <smart-tree-list>
                                    <smart-tree-item>
                                      <smart-tree-node>
                                        Jacob Aiden Knight
                                      </smart-tree-node>
                                    </smart-tree-item>
                                  </smart-tree-list>
                                </smart-tree-item>
                                <smart-tree-item>
                                  <smart-tree-node>
                                    Nora Quinn Ellis
                                  </smart-tree-node>
                                </smart-tree-item>
                              </smart-tree-list>
                            </smart-tree-item>
                            <smart-tree-item>
                              <smart-tree-node>
                                Leah Morgan Ortiz
                              </smart-tree-node>
                            </smart-tree-item>
                          </smart-tree-list>
                        </smart-tree-item>
                        <smart-tree-item>
                          <smart-tree-node>Eric Daniel Hayes</smart-tree-node>
                          <smart-tree-list>
                            <smart-tree-item>
                              <smart-tree-node>Anna K. Reed</smart-tree-node>
                            </smart-tree-item>
                            <smart-tree-item>
                              <smart-tree-node>
                                Peter James Cole
                              </smart-tree-node>
                            </smart-tree-item>
                            <smart-tree-item>
                              <smart-tree-node>
                                Ruby Claire Stone
                              </smart-tree-node>
                            </smart-tree-item>
                          </smart-tree-list>
                        </smart-tree-item>
                      </smart-tree-list>
                    </smart-tree-item>
                  </smart-tree-list>
                </smart-tree-item>
              </smart-tree-list>
            </smart-tree-item>
          </smart-tree-list>
        </smart-tree-item>
      </smart-tree-list>
    </smart-tree>
  );
}
