import React, { useEffect, useMemo, useRef } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import "./styles.css";

let loading = null;

// Loads the viewer once, for the first circuit that somebody opens.
const loadViewer = (folder) => {
  loading ??= new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${folder}styles.css`;
    const script = document.createElement("script");
    script.src = `${folder}ngspice-viewer.js`;
    script.onload = () => resolve(window.filterNgspice);
    script.onerror = () => {
      loading = null;
      reject(new Error("static/ngspice is missing: run node scripts/get-ngspice.mjs"));
    };
    document.head.append(link, script);
  });
  return loading;
};

/**
 * A circuit of filter_ngspice. kind: "netlist", "draw", or "sim" for a drawing whose values can be changed, but not the circuit.
 */
export default function Ngspice({ kind = "netlist", children }) {
  const folder = useBaseUrl("/ngspice/");
  const host = useRef(null);
  const code = String(children).replace(/^\n+|\s+$/g, "");
  // The text is there without JavaScript too, and for the search. It has to stay the same object: React writes it again over
  // the circuit when it gets a new one, and the page is rendered again after every click on a link to a heading.
  const html = useMemo(() => ({ __html: `<pre>${escapeHtml(code)}</pre>` }), [code]);

  useEffect(() => {
    const place = host.current;
    // The viewer puts its own elements in place of this one. React does not know them, so they are made by hand.
    const pre = document.createElement("pre");
    pre.className = `ngspice-${kind}`;
    pre.textContent = code;
    if (process.env.NODE_ENV === "development") {
      // While writing: draw on every board and copy its code for the page.
      pre.dataset.ngspiceCode = "1";
      pre.dataset.ngspiceEdit = "1";
    }
    place.replaceChildren(pre);
    loadViewer(folder)
      .then((viewer) => viewer.init())
      .catch((error) => console.error(error));
    return () => place.replaceChildren();
  }, [kind, code, folder, html]);

  return <div className="ngspice-host" ref={host} suppressHydrationWarning dangerouslySetInnerHTML={html} />;
}

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
