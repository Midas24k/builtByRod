(()=>{"use strict";module.exports=["[project]/features/inquiries/Estimator.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Estimator",
    ()=>Estimator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/inquiries/estimate.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function Estimator({ onUse }) {
    const [projectType, setProjectType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('business');
    const [pages, setPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(5);
    const [features, setFeatures] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [care, setCare] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const estimate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateEstimate"])(projectType, pages, features);
    function useEstimate() {
        onUse(`Preliminary project estimate:\nType: ${__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectTypes"][projectType].label}\nPages: ${pages}\nFeatures: ${features.map((i)=>__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extras"][i].label).join(', ') || 'Standard'}\nIllustrative estimate: ${estimate.range}\nWebsite care: ${care ? 'Yes' : 'No'}`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "estimate",
        className: "section wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-head reveal",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "eyebrow",
                                children: "Build your project"
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 99
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: [
                                    "Built for ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "you."
                                    }, void 0, false, {
                                        fileName: "[project]/features/inquiries/Estimator.tsx",
                                        lineNumber: 8,
                                        columnNumber: 158
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 144
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/features/inquiries/Estimator.tsx",
                        lineNumber: 8,
                        columnNumber: 94
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Tell me what you're imagining and explore a preliminary investment range."
                    }, void 0, false, {
                        fileName: "[project]/features/inquiries/Estimator.tsx",
                        lineNumber: 8,
                        columnNumber: 182
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/features/inquiries/Estimator.tsx",
                lineNumber: 8,
                columnNumber: 57
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "estimator",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        id: "estimate-form",
                        onSubmit: (e)=>e.preventDefault(),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "project-type",
                                children: "Project type"
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 353
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                id: "project-type",
                                value: projectType,
                                onChange: (e)=>setProjectType(e.target.value),
                                children: Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projectTypes"]).map(([value, kind])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: value,
                                        children: kind.label
                                    }, value, false, {
                                        fileName: "[project]/features/inquiries/Estimator.tsx",
                                        lineNumber: 8,
                                        columnNumber: 559
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 403
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "pages",
                                children: [
                                    "Number of pages ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                                        id: "pages-out",
                                        children: pages
                                    }, void 0, false, {
                                        fileName: "[project]/features/inquiries/Estimator.tsx",
                                        lineNumber: 8,
                                        columnNumber: 664
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 625
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "pages",
                                type: "range",
                                min: "1",
                                max: "15",
                                value: pages,
                                onChange: (e)=>setPages(Number(e.target.value))
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 711
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                        children: "Additional features"
                                    }, void 0, false, {
                                        fileName: "[project]/features/inquiries/Estimator.tsx",
                                        lineNumber: 8,
                                        columnNumber: 831
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extras"].map((extra, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "check",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "checkbox",
                                                    checked: features.includes(i),
                                                    onChange: (e)=>setFeatures((old)=>e.target.checked ? [
                                                                ...old,
                                                                i
                                                            ] : old.filter((x)=>x !== i))
                                                }, void 0, false, {
                                                    fileName: "[project]/features/inquiries/Estimator.tsx",
                                                    lineNumber: 8,
                                                    columnNumber: 933
                                                }, this),
                                                " ",
                                                extra.label
                                            ]
                                        }, extra.label, true, {
                                            fileName: "[project]/features/inquiries/Estimator.tsx",
                                            lineNumber: 8,
                                            columnNumber: 890
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 821
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "check",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "care",
                                        type: "checkbox",
                                        checked: care,
                                        onChange: (e)=>setCare(e.target.checked)
                                    }, void 0, false, {
                                        fileName: "[project]/features/inquiries/Estimator.tsx",
                                        lineNumber: 8,
                                        columnNumber: 1129
                                    }, this),
                                    " Ongoing website care"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1104
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/features/inquiries/Estimator.tsx",
                        lineNumber: 8,
                        columnNumber: 295
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "estimate-result",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow",
                                children: "Estimated investment"
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1287
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: "total",
                                "aria-live": "polite",
                                children: estimate.range
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1340
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                id: "care-price",
                                children: care ? '+ $79/month care plan' : 'No ongoing care selected'
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1397
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "muted",
                                children: "Illustrative prototype prices only. A final quote depends on scope, requirements and timeline."
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1477
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn",
                                id: "use-estimate",
                                onClick: useEstimate,
                                children: "Continue with this estimate"
                            }, void 0, false, {
                                fileName: "[project]/features/inquiries/Estimator.tsx",
                                lineNumber: 8,
                                columnNumber: 1596
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/features/inquiries/Estimator.tsx",
                        lineNumber: 8,
                        columnNumber: 1254
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/features/inquiries/Estimator.tsx",
                lineNumber: 8,
                columnNumber: 268
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/features/inquiries/Estimator.tsx",
        lineNumber: 8,
        columnNumber: 9
    }, this);
}
}),"[project]/features/inquiries/ProjectInquiry.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProjectInquiry",
    ()=>ProjectInquiry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/project-brief.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$Estimator$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/features/inquiries/Estimator.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function ProjectInquiry() {
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [brief, setBrief] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const messageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const concept = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["takeConcept"])();
        if (concept) setMessage(concept);
        if (location.hash.startsWith('#contact?concept=')) {
            try {
                setMessage(decodeURIComponent(location.hash.split('?concept=')[1]));
                history.replaceState(null, '', '#contact');
            } catch  {}
        }
    }, []);
    function clear() {
        setBrief('');
        setStatus('');
    }
    function useEstimate(text) {
        setMessage((old)=>(old.trim() ? old.trim() + '\n\n' : '') + text);
        clear();
        location.hash = 'contact';
        messageRef.current?.focus({
            preventScroll: true
        });
    }
    function submit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = `BUILT BY ROD | CONSULTATION REQUEST\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nWebsite: ${data.get('website') || 'Not provided'}\n\nProject details:\n${message}\n\nPrototype only. This brief has not been sent.`;
        setBrief(text);
        setStatus('Your brief is ready. Copy or download it. Nothing has been sent.');
    }
    async function copy() {
        try {
            await navigator.clipboard.writeText(brief);
            setStatus('Brief copied to clipboard.');
        } catch  {
            setStatus('Clipboard unavailable. Download your brief instead.');
        }
    }
    function download() {
        const url = URL.createObjectURL(new Blob([
            brief
        ], {
            type: 'text/plain'
        }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'builtbyrod-project-brief.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(url), 1000);
        setStatus('Brief download started. Nothing has been sent.');
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "contact",
                className: "section contact",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap contact-layout",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "reveal",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "eyebrow",
                                    children: "Your next move"
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 123
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: [
                                        "Tell me about ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            children: "your idea."
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 182
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 164
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Tell me a little about your business, your goals and what you want to create."
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 206
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "contact-note",
                                    children: "Prototype inquiry form: prepare a project brief to download or copy. No information is sent."
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 290
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        className: "text-button",
                                        href: "#estimate",
                                        children: "Need a ballpark price? Try the estimator."
                                    }, void 0, false, {
                                        fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                        lineNumber: 14,
                                        columnNumber: 417
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 414
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mini-audit",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: "Already have a website?"
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 538
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: "Include its URL in your inquiry to request a website health check."
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 570
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 510
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                            lineNumber: 14,
                            columnNumber: 99
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            id: "contact-form",
                            onSubmit: submit,
                            onChange: clear,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "form-grid",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Name",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: "name",
                                                    name: "name",
                                                    required: true,
                                                    autoComplete: "name",
                                                    placeholder: "Your name"
                                                }, void 0, false, {
                                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 752
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 741
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            children: [
                                                "Email",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: "email",
                                                    name: "email",
                                                    type: "email",
                                                    required: true,
                                                    autoComplete: "email",
                                                    placeholder: "you@example.com"
                                                }, void 0, false, {
                                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                                    lineNumber: 14,
                                                    columnNumber: 856
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 844
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 714
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "Existing website (optional)",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "website",
                                            name: "website",
                                            type: "url",
                                            placeholder: "https://yourwebsite.com"
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 1010
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 976
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    children: [
                                        "What are we building?",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            id: "message",
                                            name: "message",
                                            ref: messageRef,
                                            value: message,
                                            onChange: (e)=>setMessage(e.target.value),
                                            rows: 5,
                                            required: true,
                                            placeholder: "Tell me about your project..."
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 1132
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1104
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "btn",
                                    children: "Prepare consultation request"
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1325
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    id: "contact-status",
                                    role: "status",
                                    children: status
                                }, void 0, false, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1400
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    id: "brief-actions",
                                    hidden: !brief,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn outline",
                                            id: "copy-brief",
                                            onClick: copy,
                                            children: "Copy brief"
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 1493
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn outline",
                                            id: "download-brief",
                                            onClick: download,
                                            children: "Download brief"
                                        }, void 0, false, {
                                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                            lineNumber: 14,
                                            columnNumber: 1589
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                                    lineNumber: 14,
                                    columnNumber: 1453
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                            lineNumber: 14,
                            columnNumber: 655
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                    lineNumber: 14,
                    columnNumber: 62
                }, this)
            }, void 0, false, {
                fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                lineNumber: 14,
                columnNumber: 12
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$features$2f$inquiries$2f$Estimator$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Estimator"], {
                onUse: useEstimate
            }, void 0, false, {
                fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
                lineNumber: 14,
                columnNumber: 1726
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/features/inquiries/ProjectInquiry.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
}),"[project]/features/inquiries/estimate.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "calculateEstimate",
    ()=>calculateEstimate,
    "extras",
    ()=>extras,
    "projectTypes",
    ()=>projectTypes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/project-brief.ts [app-ssr] (ecmascript)");
;
const projectTypes = {
    landing: {
        label: 'Landing page',
        base: 350
    },
    business: {
        label: 'Business website',
        base: 650
    },
    store: {
        label: 'Online storefront',
        base: 1200
    },
    custom: {
        label: 'Custom web application',
        base: 2000
    }
};
const extras = [
    {
        label: 'Appointment booking',
        price: 200
    },
    {
        label: 'E-commerce functionality',
        price: 450
    },
    {
        label: 'Custom animation',
        price: 150
    },
    {
        label: 'Advanced forms',
        price: 100
    }
];
function calculateEstimate(type, pages, features) {
    const min = projectTypes[type].base + (Math.max(1, Math.min(15, pages)) - 1) * 75 + features.reduce((sum, i)=>sum + (extras[i]?.price || 0), 0);
    const max = Math.ceil(min * 1.3 / 50) * 50;
    return {
        min,
        max,
        range: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatMoney"])(min) + ' – ' + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$project$2d$brief$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatMoney"])(max)
    };
}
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

//# sourceMappingURL=_0fololgkfnl60._.js.map