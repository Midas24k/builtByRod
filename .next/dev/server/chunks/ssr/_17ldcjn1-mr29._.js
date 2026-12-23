(()=>{"use strict";module.exports=["[project]/features/build-lab/BuildLab.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BuildLab",
    ()=>BuildLab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/build-lab/data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/project-brief.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function BuildLab() {
    const [industry, setIndustry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('studio');
    const [palette, setPalette] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('gold');
    const [layout, setLayout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('split');
    const [font, setFont] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('sans');
    const [mobile, setMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [compare, setCompare] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(50);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const content = __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["industries"][industry];
    const previewStyle = {
        "--d-bg": __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["palettes"][palette][0],
        "--d-fg": __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["palettes"][palette][1],
        "--d-accent": __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["palettes"][palette][2],
        "--d-muted": __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["palettes"][palette][3],
        "--d-font": __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fonts"][font]
    };
    function reset() {
        setIndustry('studio');
        setPalette('gold');
        setLayout('split');
        setFont('sans');
        setMobile(false);
    }
    function useConcept() {
        const brief = `Build Lab concept:\nIndustry: ${__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["industryLabels"][industry]}\nColors: ${__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["paletteLabels"][palette]}\nLayout: ${__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["layoutLabels"][layout]}\nTypography: ${__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$build$2d$lab$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fontLabels"][font]}`;
        const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveConcept"])(brief);
        router.push(saved ? '/start/#contact' : '/start/#contact?concept=' + encodeURIComponent(brief));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "lab",
        className: "section lab",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lab-shell",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lab-controls",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Design your concept"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 130
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "industry",
                                    children: "Industry"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 158
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    id: "industry",
                                    value: industry,
                                    onChange: (e)=>setIndustry(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "studio",
                                            children: "Creative studio"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 308
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "fitness",
                                            children: "Fitness & wellness"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 355
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "food",
                                            children: "Restaurant"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 406
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "service",
                                            children: "Home services"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 446
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 200
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "palette",
                                    children: "Color direction"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 501
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    id: "palette",
                                    value: palette,
                                    onChange: (e)=>setPalette(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "gold",
                                            children: "Obsidian & gold"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 652
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "terracotta",
                                            children: "Ivory & copper"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 697
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "forest",
                                            children: "Forest & cream"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 747
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "berry",
                                            children: "Plum & blush"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 793
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 549
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "layout",
                                    children: "Layout"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 845
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    id: "layout",
                                    value: layout,
                                    onChange: (e)=>setLayout(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "split",
                                            children: "Editorial split"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 987
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "center",
                                            children: "Centered statement"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1033
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "stack",
                                            children: "Feature-led"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1083
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 883
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "type",
                                    children: "Typography"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1134
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    id: "type",
                                    value: font,
                                    onChange: (e)=>setFont(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "sans",
                                            children: "Modern sans"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1265
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "serif",
                                            children: "Editorial serif"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1306
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "mono",
                                            children: "Technical mono"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1352
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1174
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn outline",
                                    id: "reset-lab",
                                    onClick: reset,
                                    children: "Reset concept"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1405
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 16,
                            columnNumber: 100
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lab-main",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lab-toolbar",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Live website preview"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1551
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "seg",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    id: "desktop-view",
                                                    "aria-pressed": !mobile,
                                                    onClick: ()=>setMobile(false),
                                                    children: "Desktop"
                                                }, void 0, false, {
                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 1605
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    id: "mobile-view",
                                                    "aria-pressed": mobile,
                                                    onClick: ()=>setMobile(true),
                                                    children: "Mobile"
                                                }, void 0, false, {
                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 1701
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 16,
                                            columnNumber: 1584
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1522
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "preview-area",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        id: "preview",
                                        className: `demo-site ${layout}${mobile ? " mobile" : ""}`,
                                        style: previewStyle,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "demo-nav",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        id: "demo-name",
                                                        children: content[0]
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 1956
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "About   Services"
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 1990
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                lineNumber: 16,
                                                columnNumber: 1930
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "demo-hero",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                id: "demo-tag",
                                                                children: content[1]
                                                            }, void 0, false, {
                                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2062
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                id: "demo-head",
                                                                children: content[2]
                                                            }, void 0, false, {
                                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2103
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                id: "demo-copy",
                                                                children: content[3]
                                                            }, void 0, false, {
                                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2139
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "demo-button",
                                                                id: "demo-button",
                                                                children: content[4]
                                                            }, void 0, false, {
                                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2173
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2057
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "demo-image",
                                                        id: "demo-image",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "abstract",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                    lineNumber: 16,
                                                                    columnNumber: 2315
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                    lineNumber: 16,
                                                                    columnNumber: 2322
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                                    lineNumber: 16,
                                                                    columnNumber: 2329
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                            lineNumber: 16,
                                                            columnNumber: 2289
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2245
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                lineNumber: 16,
                                                columnNumber: 2030
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "demo-bar",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Thoughtful design"
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2380
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Made for you"
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2410
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Built to last"
                                                    }, void 0, false, {
                                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2435
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                lineNumber: 16,
                                                columnNumber: 2354
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/features/build-lab/BuildLab.tsx",
                                        lineNumber: 16,
                                        columnNumber: 1835
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1805
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 16,
                            columnNumber: 1496
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                    lineNumber: 16,
                    columnNumber: 73
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lab-end",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Like what you created? Let's turn it into a real project."
                        }, void 0, false, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 16,
                            columnNumber: 2516
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn",
                            id: "use-concept",
                            onClick: useConcept,
                            children: "Use this concept"
                        }, void 0, false, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 16,
                            columnNumber: 2580
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                    lineNumber: 16,
                    columnNumber: 2491
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "transform",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "eyebrow",
                                    children: "The transformation"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Same business. Better first impression."
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 78
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Drag the control to compare an outdated sample homepage with a modern redesign."
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 126
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 17,
                            columnNumber: 28
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "comparison",
                            id: "comparison",
                            style: {
                                "--split": compare + "%"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "old-site",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            children: "OAK & STONE"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 337
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Welcome to our website!"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 357
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "old-img",
                                            children: "HOME IMPROVEMENT"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 387
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            children: "Click here for more info"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 434
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 311
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "new-site",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: "OAK & STONE / HOME SERVICES"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 497
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            children: [
                                                "Make home",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                                    lineNumber: 17,
                                                    columnNumber: 552
                                                }, this),
                                                "feel like you."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 539
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Thoughtful craftsmanship. Every detail."
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 577
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Request a quote"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 623
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "new-shape"
                                        }, void 0, false, {
                                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                                            lineNumber: 17,
                                            columnNumber: 651
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 471
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "compare-line"
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 690
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 17,
                            columnNumber: 218
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "compare-label",
                            htmlFor: "compare",
                            children: [
                                "Before ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "range",
                                    id: "compare",
                                    min: "0",
                                    max: "100",
                                    value: compare,
                                    onChange: (e)=>setCompare(Number(e.target.value))
                                }, void 0, false, {
                                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                                    lineNumber: 17,
                                    columnNumber: 790
                                }, this),
                                " After"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/build-lab/BuildLab.tsx",
                            lineNumber: 17,
                            columnNumber: 732
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/features/build-lab/BuildLab.tsx",
                    lineNumber: 17,
                    columnNumber: 1
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/features/build-lab/BuildLab.tsx",
            lineNumber: 16,
            columnNumber: 51
        }, this)
    }, void 0, false, {
        fileName: "[project]/features/build-lab/BuildLab.tsx",
        lineNumber: 16,
        columnNumber: 9
    }, this);
}
}),"[project]/features/build-lab/data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fontLabels",
    ()=>fontLabels,
    "fonts",
    ()=>fonts,
    "industries",
    ()=>industries,
    "industryLabels",
    ()=>industryLabels,
    "layoutLabels",
    ()=>layoutLabels,
    "paletteLabels",
    ()=>paletteLabels,
    "palettes",
    ()=>palettes
]);
const industries = {
    studio: [
        'FORM & FIELD',
        'INDEPENDENT CREATIVE STUDIO',
        'Make good things happen.',
        'Thoughtful design for ambitious ideas.',
        'Discover more'
    ],
    fitness: [
        'FORGE FITNESS',
        'TRAIN WITH PURPOSE',
        'Stronger starts here.',
        'Build habits. Find your strength.',
        'Explore coaching'
    ],
    food: [
        'THE GATHERING',
        'GOOD FOOD. GOOD COMPANY.',
        'A seat at our table.',
        'Fresh ingredients and unforgettable moments.',
        'Explore the menu'
    ],
    service: [
        'OAK & STONE',
        'HOME SERVICES',
        'Make home feel like you.',
        'Reliable service and thoughtful craftsmanship.',
        'Request a quote'
    ]
};
const palettes = {
    gold: [
        '#181916',
        '#f5f5f0',
        '#d9ae60',
        '#c9c7bf'
    ],
    terracotta: [
        '#f5ebe0',
        '#42271a',
        '#a75331',
        '#694b3d'
    ],
    forest: [
        '#182c24',
        '#f6f1de',
        '#b9cf9a',
        '#d0dbcc'
    ],
    berry: [
        '#352232',
        '#fff0e9',
        '#e9adbb',
        '#dfc2d0'
    ]
};
const fonts = {
    sans: 'Arial, sans-serif',
    serif: 'Georgia, serif',
    mono: 'monospace'
};
const industryLabels = {
    studio: "Creative studio",
    fitness: "Fitness & wellness",
    food: "Restaurant",
    service: "Home services"
};
const paletteLabels = {
    gold: "Obsidian & gold",
    terracotta: "Ivory & copper",
    forest: "Forest & cream",
    berry: "Plum & blush"
};
const layoutLabels = {
    split: "Editorial split",
    center: "Centered statement",
    stack: "Feature-led"
};
const fontLabels = {
    sans: "Modern sans",
    serif: "Editorial serif",
    mono: "Technical mono"
};
}),"[project]/lib/project-brief.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatMoney",
    ()=>formatMoney,
    "saveConcept",
    ()=>saveConcept,
    "takeConcept",
    ()=>takeConcept
]);
const key = 'rod-project-concept';
function saveConcept(text) {
    try {
        const prev = sessionStorage.getItem(key);
        sessionStorage.setItem(key, prev ? prev + '\n\n' + text : text);
        return true;
    } catch  {
        return false;
    }
}
function takeConcept() {
    try {
        const value = sessionStorage.getItem(key) || '';
        sessionStorage.removeItem(key);
        return value;
    } catch  {
        return '';
    }
}
function formatMoney(n) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(n);
}
})];})()

//# sourceMappingURL=_17ldcjn1-mr29._.js.map