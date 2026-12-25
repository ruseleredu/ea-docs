import React from "react";
import CodeBlock from "@theme-original/CodeBlock";
import Ngspice from "@site/src/components/shared/Ngspice";

const decode = (text) =>
  text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// Code blocks that are circuits: ```ngspice-netlist, ```ngspice-draw and ```ngspice-sim. An ```html block that holds only
// <pre class="ngspice-..."> is one too, as in Moodle and in the samples of the plugin. ```html showcode shows its code.
const circuitOf = ({ children, className = "", metastring = "" }) => {
  if (typeof children !== "string") {
    return null;
  }
  const [, language] = /language-([\w-]+)/.exec(className) ?? [];
  const [, kind] = /^ngspice-(netlist|draw|sim)$/.exec(language ?? "") ?? [];
  if (kind) {
    return { kind, code: children };
  }
  if (language === "html" && !/\bshowcode\b/.test(metastring)) {
    const page =
      /^\s*<pre class="ngspice-(netlist|draw|sim)">((?:(?!<\/pre>)[^])*)<\/pre>\s*$/.exec(
        children,
      );
    return page && { kind: page[1], code: decode(page[2]) };
  }
  return null;
};

export default function CodeBlockWrapper(props) {
  const circuit = circuitOf(props);
  return circuit ? (
    <Ngspice kind={circuit.kind}>{circuit.code}</Ngspice>
  ) : (
    <CodeBlock {...props} />
  );
}
