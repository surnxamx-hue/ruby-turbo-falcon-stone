import { r as __toESM } from "../_runtime.mjs";
import { a as LayoutDashboard, i as Plus, n as Server, o as HardDrive, r as Receipt, s as Globe } from "../_libs/lucide-react.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Div-rpZX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLANS = [
	{
		id: "free",
		name: "Free",
		tagline: "ทดลองเว็บเล็ก",
		monthly: 0,
		diskMb: 1024,
		sites: 1
	},
	{
		id: "starter",
		name: "Starter",
		tagline: "บล็อกส่วนตัว",
		monthly: 99,
		diskMb: 5120,
		sites: 3
	},
	{
		id: "business",
		name: "Business",
		tagline: "ร้านและธุรกิจ",
		monthly: 299,
		diskMb: 20480,
		sites: 10
	},
	{
		id: "premium",
		name: "Premium",
		tagline: "พื้นที่สูง",
		monthly: 599,
		diskMb: 51200,
		sites: 25
	}
];
var KEY = "nova-panel-v1";
var SEED = [{
	id: "s1",
	domain: "aurora.example",
	plan: "starter",
	status: "active",
	diskMb: 820
}, {
	id: "s2",
	domain: "menu.cafe",
	plan: "business",
	status: "provisioning",
	diskMb: 40
}];
function loadState() {
	if (typeof window === "undefined") return { sites: SEED };
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return { sites: SEED };
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed.sites)) return { sites: SEED };
		return parsed;
	} catch {
		return { sites: SEED };
	}
}
function saveState(state) {
	localStorage.setItem(KEY, JSON.stringify(state));
}
function planOf(id) {
	return PLANS.find((p) => p.id === id) ?? PLANS[0];
}
function Home() {
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [sites, setSites] = (0, import_react.useState)(SEED);
	const [domain, setDomain] = (0, import_react.useState)("");
	const [plan, setPlan] = (0, import_react.useState)("starter");
	const [ready, setReady] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setSites(loadState().sites);
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) saveState({ sites });
	}, [sites, ready]);
	const used = (0, import_react.useMemo)(() => sites.reduce((n, s) => n + s.diskMb, 0), [sites]);
	const quota = (0, import_react.useMemo)(() => {
		const top = sites.reduce((max, s) => Math.max(max, planOf(s.plan).diskMb), 1024);
		return Math.max(top, 1024);
	}, [sites]);
	function addSite() {
		const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
		if (!/^[a-z0-9][a-z0-9.-]{1,60}$/.test(clean)) {
			setNotice("ใส่โดเมนแบบ aurora.example");
			return;
		}
		if (sites.some((s) => s.domain === clean)) {
			setNotice("โดเมนนี้มีอยู่แล้ว");
			return;
		}
		const next = {
			id: crypto.randomUUID(),
			domain: clean,
			plan,
			status: "provisioning",
			diskMb: 12
		};
		setSites((list) => [next, ...list]);
		setDomain("");
		setNotice("บันทึกคำสั่งสร้างเว็บแล้ว (เดโมในเครื่องนี้ ไม่ได้เปิดเซิร์ฟเวอร์จริง)");
		setTab("sites");
		window.setTimeout(() => {
			setSites((list) => list.map((s) => s.id === next.id ? {
				...s,
				status: "active"
			} : s));
		}, 900);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-screen max-w-6xl flex-col md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden w-56 shrink-0 flex-col border-r border-line bg-paper-2 px-4 py-6 md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "mt-8 flex flex-col gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
								tab,
								id: "overview",
								label: "ภาพรวม",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "size-4" }),
								onPick: setTab
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
								tab,
								id: "sites",
								label: "เว็บไซต์",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "size-4" }),
								onPick: setTab
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
								tab,
								id: "plans",
								label: "แพ็กเกจ",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "size-4" }),
								onPick: setTab
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
								tab,
								id: "billing",
								label: "การเงิน",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }),
								onPick: setTab
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-auto pt-8 text-xs text-muted",
						children: "เดโมแผงควบคุม · ข้อมูลอยู่ในเบราว์เซอร์นี้เท่านั้น"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex-1 px-4 pb-24 pt-5 md:px-8 md:pb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-6 flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-wide text-copper",
							children: "Nova Hosting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "display text-3xl font-medium text-ink md:text-4xl",
							children: "แผงควบคุม"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-line bg-paper-2 px-3 py-1 text-xs text-muted",
							children: "log-only"
						})]
					}),
					notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 rounded-lg border border-line bg-paper-2 px-3 py-2 text-sm text-ink",
						children: notice
					}) : null,
					tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {
						sites,
						used,
						quota
					}) : null,
					tab === "sites" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sites, {
						sites,
						domain,
						plan,
						setDomain,
						setPlan,
						onAdd: addSite,
						onStatus: (id, status) => setSites((list) => list.map((s) => s.id === id ? {
							...s,
							status
						} : s))
					}) : null,
					tab === "plans" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plans, { current: sites[0]?.plan ?? "free" }) : null,
					tab === "billing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Billing, { sites }) : null
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "fixed inset-x-0 bottom-0 grid grid-cols-4 border-t border-line bg-paper md:hidden",
			children: [
				[
					"overview",
					"ภาพรวม",
					LayoutDashboard
				],
				[
					"sites",
					"เว็บ",
					Globe
				],
				[
					"plans",
					"แพ็ก",
					Server
				],
				[
					"billing",
					"บิล",
					Receipt
				]
			].map(([id, label, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setTab(id),
				className: `flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs ${tab === id ? "text-copper" : "text-muted"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), label]
			}, id))
		})]
	});
}
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 place-items-center rounded-lg bg-ink text-sm font-semibold text-paper",
			children: "N"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold",
			children: "Nova"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: "Bangkok node"
		})] })]
	});
}
function Nav({ tab, id, label, icon, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onPick(id),
		className: `flex min-h-11 items-center gap-2 rounded-lg px-3 text-left text-sm ${tab === id ? "bg-ink text-paper" : "text-ink hover:bg-paper"}`,
		children: [icon, label]
	});
}
function Overview({ sites, used, quota }) {
	const pct = Math.min(100, Math.round(used / quota * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-4 md:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-paper-2 p-4 md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center gap-2 text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "size-4" }), "พื้นที่รวมบนเครื่องนี้"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "display text-4xl",
						children: [used.toLocaleString("th-TH"), " MB"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"จากโควตาแพ็กเกจสูงสุด ",
							quota.toLocaleString("th-TH"),
							" MB"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-2 overflow-hidden rounded-full bg-paper",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-copper",
							style: { width: `${pct}%` }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "เว็บที่ดูแล"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-4xl",
						children: sites.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [sites.filter((s) => s.status === "active").length, " ออนไลน์"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "md:col-span-3 divide-y divide-line rounded-2xl border border-line",
				children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: s.domain
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: planOf(s.plan).name
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { status: s.status })]
				}, s.id))
			})
		]
	});
}
function Sites({ sites, domain, plan, setDomain, setPlan, onAdd, onStatus }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3 rounded-2xl border border-line bg-paper-2 p-4 md:grid-cols-[1fr_auto_auto]",
			onSubmit: (e) => {
				e.preventDefault();
				onAdd();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-sm",
					children: ["โดเมนใหม่", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: domain,
						onChange: (e) => setDomain(e.target.value),
						placeholder: "shop.example",
						className: "min-h-11 rounded-lg border border-line bg-paper px-3"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-sm",
					children: ["แพ็กเกจ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: plan,
						onChange: (e) => setPlan(e.target.value),
						className: "min-h-11 rounded-lg border border-line bg-paper px-3",
						children: PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: p.id,
							children: p.name
						}, p.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					className: "mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-copper px-4 text-sm font-medium text-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "สร้าง"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line rounded-2xl border border-line",
			children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: s.domain
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						planOf(s.plan).name,
						" · ",
						s.diskMb,
						" MB"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, { status: s.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-lg border border-line px-3 text-sm",
						onClick: () => onStatus(s.id, s.status === "suspended" ? "active" : "suspended"),
						children: s.status === "suspended" ? "เปิดใช้" : "ระงับ"
					})]
				})]
			}, s.id))
		})]
	});
}
function Plans({ current }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "grid gap-3 md:grid-cols-2",
		children: PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: `rounded-2xl border p-4 ${p.id === current ? "border-copper bg-paper-2" : "border-line"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: p.tagline
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display text-2xl",
					children: p.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-lg",
					children: p.monthly === 0 ? "ฟรี" : `${p.monthly.toLocaleString("th-TH")} บาท/เดือน`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						p.diskMb.toLocaleString("th-TH"),
						" MB · ",
						p.sites,
						" เว็บ"
					]
				})
			]
		}, p.id))
	});
}
function Billing({ sites }) {
	const monthly = sites.reduce((n, s) => n + planOf(s.plan).monthly, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-2xl border border-line p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "ยอดเดโมเดือนนี้"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "display text-4xl",
					children: [monthly.toLocaleString("th-TH"), " บาท"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "ยังไม่เรียกเก็บจริง และไม่ส่งอีเมล"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line rounded-2xl border border-line",
			children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex justify-between px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.domain }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: planOf(s.plan).monthly === 0 ? "ฟรี" : `${planOf(s.plan).monthly} บาท` })]
			}, s.id))
		})]
	});
}
function Status({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-sm font-medium ${status === "active" ? "text-ok" : status === "provisioning" ? "text-warn" : "text-muted"}`,
		children: status === "active" ? "ใช้งาน" : status === "provisioning" ? "กำลังสร้าง" : "ระงับ"
	});
}
export { Home as component };
