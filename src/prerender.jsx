import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { aniimo } from "../data/content.js";
import { RouteContent } from "./pages/route-content.jsx";
// Core pages use exactly the same components as client navigation. Static HTML
// contains the complete answer before scripts run; no hand-maintained summary.
export function renderCorePage(routeInfo) {
 const navigate = () => {};
 const sharedProps = {
   navigate, query: "", element: "All", region: "All", role: "All", stage: "All", statusFilter: "All", sortBy: "Number",
   filteredAniimo: aniimo,
   elements: ["All", ...new Set(aniimo.flatMap(item => item.elements))],
   regionNames: ["All", ...new Set(aniimo.flatMap(item => item.habitats || [item.region]))],
   roles: ["All", ...new Set(aniimo.map(item => item.role))],
   stages: ["All", ...new Set(aniimo.map(item => item.stage))],
 };
 let markup = renderToStaticMarkup(<RouteContent routeInfo={routeInfo} path={routeInfo.path} detail={routeInfo.detail} regionDetail={routeInfo.regionDetail} navigate={navigate} sharedProps={sharedProps} />);
 if (!markup.includes("<h1")) markup = markup.replace(/<h2(\s[^>]*)?>/, "<h1$1>").replace("</h2>", "</h1>");
 return `<main>${markup}</main>`;
}
