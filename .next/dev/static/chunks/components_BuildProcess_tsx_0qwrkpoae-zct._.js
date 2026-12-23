(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/BuildProcess.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BuildProcess",
    ()=>BuildProcess
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function BuildProcess() {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BuildProcess.useEffect": ()=>{
            const el = root.current;
            if (!el || !('IntersectionObserver' in window)) return;
            const observer = new IntersectionObserver({
                "BuildProcess.useEffect": (entries)=>{
                    for (const entry of entries){
                        if (entry.isIntersecting) setStage(Number(entry.target.dataset.stage));
                    }
                }
            }["BuildProcess.useEffect"], {
                rootMargin: "-25% 0px -35% 0px",
                threshold: .3
            });
            el.querySelectorAll("[data-stage]").forEach({
                "BuildProcess.useEffect": (e)=>observer.observe(e)
            }["BuildProcess.useEffect"]);
            return ({
                "BuildProcess.useEffect": ()=>observer.disconnect()
            })["BuildProcess.useEffect"];
        }
    }["BuildProcess.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: root,
        className: "process section wrap",
        id: "process",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-head reveal",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "eyebrow",
                                children: "From idea to reality"
                            }, void 0, false, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 109
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: [
                                    "Every detail ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "has a purpose."
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 173
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 156
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BuildProcess.tsx",
                        lineNumber: 6,
                        columnNumber: 104
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Watch a digital experience take shape, one layer at a time."
                    }, void 0, false, {
                        fileName: "[project]/components/BuildProcess.tsx",
                        lineNumber: 6,
                        columnNumber: 207
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/BuildProcess.tsx",
                lineNumber: 6,
                columnNumber: 67
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "process-layout",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "process-visual",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `build-frame stage-${stage}`,
                                id: "build-frame",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "build-top",
                                        children: [
                                            "● ● ● ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 459
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 426
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "build-content",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/BuildProcess.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 514
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/BuildProcess.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 521
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                        fileName: "[project]/components/BuildProcess.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 528
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {}, void 0, false, {
                                                        fileName: "[project]/components/BuildProcess.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 535
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 509
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "build-image",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                                                    fileName: "[project]/components/BuildProcess.tsx",
                                                    lineNumber: 6,
                                                    columnNumber: 577
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 548
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 478
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "build-foot",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 630
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 637
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/components/BuildProcess.tsx",
                                                lineNumber: 6,
                                                columnNumber: 644
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 602
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 362
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stage-label",
                                id: "stage-label",
                                children: [
                                    String(stage + 1).padStart(2, "0"),
                                    " / ",
                                    [
                                        "Imagine",
                                        "Design",
                                        "Develop",
                                        "Deliver"
                                    ][stage]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 663
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BuildProcess.tsx",
                        lineNumber: 6,
                        columnNumber: 311
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "steps",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: stage === 0 ? "step active" : "step",
                                "data-stage": "0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Imagine"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 896
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "We start with your goals, your audience and the problem worth solving."
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 912
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 829
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: stage === 1 ? "step active" : "step",
                                "data-stage": "1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Design"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1066
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Give the idea structure, personality and an intuitive experience."
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1081
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 999
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: stage === 2 ? "step active" : "step",
                                "data-stage": "2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Develop"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1230
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Turn the design into responsive, reliable, thoughtfully engineered code."
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1246
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 1163
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: stage === 3 ? "step active" : "step",
                                "data-stage": "3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Deliver"
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1402
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Launch with confidence, then keep improving as your business grows."
                                    }, void 0, false, {
                                        fileName: "[project]/components/BuildProcess.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1418
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/BuildProcess.tsx",
                                lineNumber: 6,
                                columnNumber: 1335
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/BuildProcess.tsx",
                        lineNumber: 6,
                        columnNumber: 806
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/BuildProcess.tsx",
                lineNumber: 6,
                columnNumber: 279
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/BuildProcess.tsx",
        lineNumber: 6,
        columnNumber: 1
    }, this);
}
_s(BuildProcess, "3x2NYcDIbDY9iXX01KdXzCEnAOM=");
_c = BuildProcess;
var _c;
__turbopack_context__.k.register(_c, "BuildProcess");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=components_BuildProcess_tsx_0qwrkpoae-zct._.js.map