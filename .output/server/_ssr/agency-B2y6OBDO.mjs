import { t as AgencyPanel } from "./agency-panel-BKXIm6cM.mjs";
import { v as ScreenHeader } from "./router-CoSCa8V5.mjs";
import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/agency-B2y6OBDO.js
var import_jsx_runtime = require_jsx_runtime();
function AgencyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenHeader, { title: "Falcon Agency" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyPanel, {})
		})]
	});
}
export { AgencyPage as component };
