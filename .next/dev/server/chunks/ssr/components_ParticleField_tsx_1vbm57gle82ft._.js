module.exports=["[project]/components/ParticleField.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ParticleField",
    ()=>ParticleField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function ParticleField() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = ref.current;
        const hero = canvas?.closest('section');
        if (!canvas || !hero) return;
        const rawContext = canvas.getContext('2d');
        if (!rawContext) return;
        const ctx = rawContext;
        const surface = canvas;
        const parent = hero;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let width = 0, height = 0, dpr = 1, raf = 0, visible = true, last = 0;
        let pointer = {
            x: -10000,
            y: -10000,
            active: false
        }, smooth = {
            x: 0,
            y: 0,
            strength: 0
        };
        const tau = Math.PI * 2;
        const hash = (a, b)=>{
            const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
            return x - Math.floor(x);
        };
        function resize() {
            const rect = parent.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            dpr = Math.min(window.devicePixelRatio || 1, 1.6);
            surface.width = Math.round(width * dpr);
            surface.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (motion.matches || !visible) draw(0);
        }
        function draw(time) {
            if (!width || !height) return;
            ctx.clearRect(0, 0, width, height);
            const mobile = width < 730, columns = mobile ? 67 : 108, rows = mobile ? 26 : 40;
            const centerX = mobile ? width * .69 : width * .77, centerY = mobile ? height * .79 : height * .53;
            const spreadX = mobile ? width * .84 : width * .55, spreadY = mobile ? height * .32 : height * .65;
            const t = time * .00032;
            smooth.strength += (Number(pointer.active) - smooth.strength) * .055;
            if (pointer.active) {
                smooth.x += (pointer.x - smooth.x) * .1;
                smooth.y += (pointer.y - smooth.y) * .1;
            }
            for(let j = 0; j < rows; j++){
                const v = j / (rows - 1), edge = Math.sin(Math.PI * v);
                for(let i = 0; i < columns; i++){
                    const u = i / (columns - 1), r = hash(i, j);
                    const phase = u * 8.2 + v * 3.9 + t;
                    let x = centerX + (u - .5) * spreadX + (v - .5) * spreadX * .27 + Math.sin(phase * .78) * spreadX * .085;
                    let y = centerY + (v - .5) * spreadY * .53 + Math.sin(phase) * spreadY * .24 + Math.cos(u * 4.9 - v * 5.8 + t * .78) * spreadY * .14;
                    const dx = x - smooth.x, dy = y - smooth.y, dist = Math.hypot(dx, dy);
                    const force = Math.exp(-dist * dist / (2 * 135 * 135)) * smooth.strength;
                    if (dist > 1) {
                        x += dx / dist * force * 40;
                        y += dy / dist * force * 40;
                    }
                    const envelope = Math.pow(Math.sin(Math.PI * u) * edge, .55);
                    const glimmer = .57 + .43 * Math.sin(phase * 1.22 + r * tau);
                    const alpha = envelope * (.15 + .58 * glimmer) * (r > .83 ? 1 : .72);
                    const dot = (.58 + r * 1.07) * (mobile ? .85 : 1);
                    if (alpha < .025) continue;
                    ctx.fillStyle = r > .86 ? 'rgba(255,221,159,' + alpha + ')' : r > .52 ? 'rgba(217,174,96,' + alpha + ')' : 'rgba(184,115,51,' + alpha + ')';
                    ctx.beginPath();
                    ctx.arc(x, y, dot, 0, tau);
                    ctx.fill();
                    if (r > .985 && envelope > .4) {
                        ctx.fillStyle = 'rgba(255,222,160,' + alpha * .15 + ')';
                        ctx.beginPath();
                        ctx.arc(x, y, dot * 3.1, 0, tau);
                        ctx.fill();
                    }
                }
            }
        }
        function frame(time) {
            raf = 0;
            if (!visible || document.hidden || motion.matches) return;
            if (time - last >= 32) {
                draw(time);
                last = time;
            }
            raf = requestAnimationFrame(frame);
        }
        function sync() {
            if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
            if (visible && !document.hidden && !motion.matches) {
                raf = requestAnimationFrame(frame);
            } else if (motion.matches) draw(0);
        }
        const pointerMove = (e)=>{
            if (motion.matches || e.pointerType === 'touch') return;
            const r = parent.getBoundingClientRect();
            pointer.x = e.clientX - r.left;
            pointer.y = e.clientY - r.top;
            if (!pointer.active) {
                smooth.x = pointer.x;
                smooth.y = pointer.y;
            }
            pointer.active = true;
        };
        const pointerLeave = ()=>{
            pointer.active = false;
        };
        parent.addEventListener('pointermove', pointerMove, {
            passive: true
        });
        parent.addEventListener('pointerleave', pointerLeave);
        const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry])=>{
            visible = entry.isIntersecting;
            sync();
        }, {
            threshold: 0
        }) : null;
        observer?.observe(parent);
        const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
        if (resizeObserver) resizeObserver.observe(parent);
        else window.addEventListener('resize', resize, {
            passive: true
        });
        motion.addEventListener('change', sync);
        document.addEventListener('visibilitychange', sync);
        resize();
        draw(0);
        sync();
        return ()=>{
            cancelAnimationFrame(raf);
            observer?.disconnect();
            resizeObserver?.disconnect();
            window.removeEventListener('resize', resize);
            parent.removeEventListener('pointermove', pointerMove);
            parent.removeEventListener('pointerleave', pointerLeave);
            motion.removeEventListener('change', sync);
            document.removeEventListener('visibilitychange', sync);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        id: "particle-field"
    }, void 0, false, {
        fileName: "[project]/components/ParticleField.tsx",
        lineNumber: 79,
        columnNumber: 8
    }, this);
}
})];

//# sourceMappingURL=components_ParticleField_tsx_1vbm57gle82ft._.js.map