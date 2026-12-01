import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RouteContent } from "./pages/route-content.jsx";
// Core pages use exactly the same components as client navigation. Static HTML
// contains the complete answer before scripts run; no hand-maintained summary.
export function renderCorePage(routeInfo) {
 const navigate = () => {};
 let markup = renderToStaticMarkup(<RouteContent routeInfo={routeInfo} path={routeInfo.path} detail={routeInfo.detail} regionDetail={routeInfo.regionDetail} navigate={navigate} sharedProps={{navigate}} />);
 if (!markup.includes("<h1")) markup = markup.replace(/<h2(\s[^>]*)?>/, "<h1$1>").replace("</h2>", "</h1>");
 return `<main>${markup}</main>`;
}
