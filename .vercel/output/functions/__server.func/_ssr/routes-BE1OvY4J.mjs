import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as ArrowUpRight, i as Trash2, n as Volume2, o as Crown, s as Copy, t as VolumeX } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BE1OvY4J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var bg_desk_default = "/assets/bg-desk-Blq6nlF1.jpg";
var bg_phone_default = "/assets/bg-phone-CybcJ4O1.jpg";
var face_default = "/assets/face-D7VvqIYB.jpg";
var hub_myra_default = "/assets/hub-myra-rjuKsQW0.png";
var enter_default = "/assets/enter-DzncV6Lj.webp";
var low_default = "/assets/low-5pVDKFYG.webp";
var medium_default = "/assets/medium-3MtN4Pli.webp";
var high_default = "/assets/high-DPnXX3NE.webp";
var stained_glass_default = "/assets/stained-glass-CSkxh9-N.jpg";
function Dust() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const specks = Array.from({ length: 64 }, () => ({
			x: Math.random(),
			y: Math.random(),
			r: Math.random() * 1.7 + .35,
			speed: Math.random() * 11e-5 + 4e-5,
			drift: (Math.random() - .5) * 8e-5,
			alpha: Math.random() * .45 + .2,
			phase: Math.random() * Math.PI * 2
		}));
		let running = true;
		let frame = 0;
		const draw = (time) => {
			if (!running) return;
			frame = requestAnimationFrame(draw);
			const width = window.innerWidth;
			const height = window.innerHeight;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
				canvas.width = Math.floor(width * dpr);
				canvas.height = Math.floor(height * dpr);
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);
			for (const speck of specks) {
				if (!reduce) {
					speck.y -= speck.speed;
					speck.x += speck.drift + Math.sin(time / 4200 + speck.phase) * 12e-5;
					if (speck.y < -.03) speck.y = 1.03;
					if (speck.x < -.03) speck.x = 1.03;
					if (speck.x > 1.03) speck.x = -.03;
				}
				const alpha = speck.alpha * (.55 + .45 * Math.sin(time / 1800 + speck.phase));
				ctx.fillStyle = `rgba(255, 226, 186, ${alpha})`;
				ctx.beginPath();
				ctx.arc(speck.x * width, speck.y * height, speck.r, 0, Math.PI * 2);
				ctx.fill();
			}
		};
		frame = requestAnimationFrame(draw);
		return () => {
			running = false;
			cancelAnimationFrame(frame);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "stained-dust"
	});
}
function StainedGlass() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "stained-wall",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: stained_glass_default,
				alt: "",
				className: "stained-pane is-left"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: stained_glass_default,
				alt: "",
				className: "stained-pane"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: stained_glass_default,
				alt: "",
				className: "stained-pane is-right"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stained-glow" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dust, {})
		]
	});
}
var WISHLIST = "https://throne.com/officialgoddessmyra/wishlist";
var DEFAULT_TITLE = "Myra’s GACHA";
var DEFAULT_GODDESS = "Myra";
var DEFAULT_DEDICATION = "Tribute your goddess. Whatever pull you land on is the gift you send.";
var DEFAULT_SIGNOFF = "Make your goddess happy~";
function httpsMedia(value) {
	const trimmed = value.trim().slice(0, 500);
	if (!trimmed || /^javascript:/i.test(trimmed)) return "";
	const withScheme = /^https:\/\//i.test(trimmed) ? trimmed : /^http:\/\//i.test(trimmed) ? `https://${trimmed.slice(7)}` : `https://${trimmed.replace(/^\/+/, "")}`;
	try {
		const parsed = new URL(withScheme);
		return parsed.protocol === "https:" ? parsed.toString() : "";
	} catch {
		return "";
	}
}
function mediaSrc(url) {
	const absolute = httpsMedia(url);
	if (!absolute || typeof window === "undefined") return absolute;
	try {
		if (new URL(absolute).origin === window.location.origin) return absolute;
	} catch {
		return "";
	}
	return `${/^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i.exec(window.location.pathname)?.[0] ?? ""}/api/media?u=${encodeURIComponent(absolute)}`;
}
function isVideoMedia(url) {
	return /\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(url);
}
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
function blankSlice() {
	return {
		id: uid(),
		label: "Item",
		amount: 0,
		text: "Item",
		weight: 12,
		flavor: "",
		url: "",
		once: false
	};
}
function priced(amount, weight, flavor) {
	return {
		...blankSlice(),
		amount,
		text: money(amount),
		label: money(amount),
		weight,
		flavor
	};
}
function phrase(text, weight, flavor) {
	return {
		...blankSlice(),
		amount: 0,
		text,
		label: text,
		weight,
		flavor
	};
}
var shell = {
	title: DEFAULT_TITLE,
	goddess: DEFAULT_GODDESS,
	dedication: DEFAULT_DEDICATION,
	signoff: DEFAULT_SIGNOFF,
	wishlistUrl: WISHLIST,
	spinLimit: false,
	spins: 5,
	consume: false,
	background: "",
	backgroundUrl: ""
};
var LOW_STAKES_WHEEL = {
	...shell,
	background: "low",
	slices: [
		priced(5, 18, "A whisper. She noticed."),
		priced(10, 10, "A petal. Do not stop there."),
		priced(5, 18, "Again. She is still listening."),
		priced(20, 5, "Thorns. Now you have her attention."),
		priced(5, 18, "A small thing. Do not rush."),
		priced(10, 10, "A little louder."),
		priced(5, 18, "One more whisper."),
		priced(20, 5, "Thorns again.")
	]
};
var MEDIUM_STAKES_WHEEL = {
	...shell,
	background: "medium",
	slices: [
		priced(10, 18, "A petal. Do not stop there."),
		priced(20, 10, "Thorns. Now you have her attention."),
		priced(10, 18, "A little louder."),
		priced(50, 5, "Velvet. She might actually smile."),
		priced(10, 18, "She is still listening."),
		priced(20, 10, "Thorns again."),
		priced(10, 18, "Another petal."),
		priced(50, 5, "Velvet, once more.")
	]
};
var HIGH_STAKES_WHEEL = {
	...shell,
	background: "high",
	slices: [
		priced(20, 18, "Thorns. Now you have her attention."),
		priced(50, 10, "Velvet. She might actually smile."),
		priced(20, 18, "Thorns again."),
		priced(100, 5, "A crown. Send it without haggling."),
		priced(20, 18, "She expects this."),
		priced(50, 10, "Velvet, once more."),
		priced(20, 18, "Do not flinch."),
		priced(100, 5, "The crown, again.")
	]
};
var FATE_WHEEL = {
	...shell,
	slices: [
		phrase("Mercy", 28, "She lets this one pass."),
		phrase("Kneel", 14, "Down. She did not ask twice."),
		phrase("Praise", 26, "A kind word. Do not get used to it."),
		priced(20, 18, "A punishment. Send it."),
		phrase("A smile", 24, "Rare. She almost means it."),
		phrase("Beg", 10, "Use your words."),
		phrase("Forgiven", 22, "This once."),
		priced(50, 6, "She is not feeling kind.")
	]
};
var MENU_WHEELS = [
	{
		id: "low",
		name: "Low stakes"
	},
	{
		id: "medium",
		name: "Medium stakes"
	},
	{
		id: "high",
		name: "High stakes"
	},
	{
		id: "fate",
		name: "Reward / punishment"
	}
];
function menuWheel(id) {
	if (id === "medium") return MEDIUM_STAKES_WHEEL;
	if (id === "high") return HIGH_STAKES_WHEEL;
	if (id === "fate") return FATE_WHEEL;
	return LOW_STAKES_WHEEL;
}
function cloneWheel(wheel) {
	return {
		...wheel,
		slices: wheel.slices.map((slice) => ({ ...slice }))
	};
}
function money(amount) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(amount);
}
function sliceFace(slice) {
	const text = slice.text.trim();
	if (text) return text;
	return slice.label.trim() || "item";
}
function tributeAmount(slice) {
	const match = sliceFace(slice).match(/\$(\d{1,3}(?:,\d{3})*|\d+)/);
	if (!match) return null;
	const amount = Number(match[1].replace(/,/g, ""));
	return amount >= 1 && amount <= 1e5 ? amount : null;
}
function hitValue(face) {
	const match = face.match(/\$(\d{1,3}(?:,\d{3})*|\d+)/);
	if (!match) return 0;
	const amount = Number(match[1].replace(/,/g, ""));
	return amount >= 1 && amount <= 1e5 ? amount : 0;
}
function spinBonus(slice) {
	const match = sliceFace(slice).match(/\+(\d+)\s*spins?/i);
	if (!match) return 0;
	const count = Number(match[1]);
	return Number.isInteger(count) && count >= 1 && count <= 99 ? count : 0;
}
function sliceArcs(slices) {
	const total = slices.reduce((sum, slice) => sum + Math.max(1, slice.weight), 0) || 1;
	let cursor = 0;
	return slices.map((slice) => {
		const sweep = Math.max(1, slice.weight) / total * 360;
		const arc = {
			start: cursor,
			end: cursor + sweep,
			mid: cursor + sweep / 2
		};
		cursor += sweep;
		return arc;
	});
}
function pickSlice(wheel) {
	const total = wheel.slices.reduce((sum, slice) => sum + Math.max(1, slice.weight), 0) || 1;
	let roll = Math.random() * total;
	for (const slice of wheel.slices) {
		roll -= Math.max(1, slice.weight);
		if (roll < 0) return slice;
	}
	return wheel.slices[wheel.slices.length - 1];
}
function mixIn(base, extras) {
	if (!extras.length) return base;
	const gap = Math.max(1, Math.floor(base.length / extras.length));
	const result = [...base];
	extras.forEach((extra, index) => {
		result.splice(Math.min(result.length, 1 + index * gap), 0, extra);
	});
	return result;
}
function withSpinLimit(wheel, spins) {
	const have = wheel.slices.filter((slice) => /^\+1 spin/i.test(slice.text.trim())).length;
	const extras = [];
	for (let i = have; i < 3 && wheel.slices.length + extras.length < 20; i += 1) extras.push({
		...blankSlice(),
		text: "+1 spin + $5",
		label: "+1 spin + $5",
		amount: 5,
		weight: 16,
		flavor: "One more spin, and five dollars."
	});
	return {
		...wheel,
		spinLimit: true,
		spins,
		slices: mixIn(wheel.slices, extras)
	};
}
function limitSpins(wheel) {
	if (!wheel.consume || !wheel.spinLimit) return wheel;
	const spins = Math.min(Math.max(0, wheel.spins), wheel.slices.length);
	return spins === wheel.spins ? wheel : {
		...wheel,
		spins
	};
}
function normalize(wheel) {
	const slices = wheel.slices.map((slice) => ({
		...slice,
		text: (slice.text || slice.label).trim().slice(0, 32) || "Item",
		label: (slice.label || slice.text).trim().slice(0, 32) || "Item",
		weight: Math.max(1, Math.min(999, Math.round(slice.weight || 1))),
		flavor: slice.flavor.trim().slice(0, 140),
		url: slice.url.trim().slice(0, 300),
		once: Boolean(slice.once)
	})).slice(0, 20);
	return {
		title: (wheel.title.trim() || "Myra’s GACHA").slice(0, 48),
		goddess: DEFAULT_GODDESS,
		dedication: (wheel.dedication.trim() || "Tribute your goddess. Whatever pull you land on is the gift you send.").slice(0, 180),
		signoff: (wheel.signoff.trim() || "Make your goddess happy~").slice(0, 80),
		wishlistUrl: wheel.wishlistUrl.startsWith("https://") ? wheel.wishlistUrl : WISHLIST,
		spinLimit: Boolean(wheel.spinLimit),
		spins: Math.max(1, Math.min(999, Math.round(wheel.spins || 5))),
		consume: Boolean(wheel.consume),
		background: wheel.background === "low" || wheel.background === "medium" || wheel.background === "high" ? wheel.background : "",
		backgroundUrl: httpsMedia(wheel.backgroundUrl),
		slices: slices.length >= 2 ? slices : cloneWheel(LOW_STAKES_WHEEL).slices
	};
}
function wheelError(wheel) {
	if (wheel.slices.length < 2) return "Add at least two items.";
	if (wheel.slices.some((slice) => !slice.text.trim())) return "Every item needs a name.";
	return "";
}
function encodeWheel(wheel) {
	const clean = normalize(wheel);
	const payload = {
		t: clean.title,
		g: clean.goddess,
		d: clean.dedication,
		o: clean.signoff,
		u: clean.wishlistUrl,
		n: clean.spinLimit ? clean.spins : 0,
		c: clean.consume ? 1 : 0,
		b: clean.background,
		l: clean.backgroundUrl,
		s: clean.slices.map((slice) => [
			slice.label,
			tributeAmount(slice) ?? 0,
			slice.weight,
			slice.flavor,
			slice.url,
			slice.text,
			slice.once ? 1 : 0
		])
	};
	const bytes = new TextEncoder().encode(JSON.stringify(payload));
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function decodeWheel(token) {
	try {
		if (!token || token.length < 8 || token.length > 12e3) return null;
		let b64 = token.replace(/-/g, "+").replace(/_/g, "/");
		while (b64.length % 4) b64 += "=";
		const binary = atob(b64);
		const bytes = new Uint8Array(binary.length);
		for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
		const row = JSON.parse(new TextDecoder().decode(bytes));
		if (!Array.isArray(row.s) || row.s.length < 2) return null;
		const slices = [];
		for (const item of row.s) {
			if (!Array.isArray(item)) return null;
			const text = String(item[5] ?? item[0] ?? "").trim().slice(0, 32);
			if (!text) return null;
			slices.push({
				id: `s${slices.length}`,
				label: String(item[0] ?? text).trim().slice(0, 32),
				amount: 0,
				text,
				weight: Math.max(1, Math.min(999, Math.round(Number(item[2]) || 1))),
				flavor: String(item[3] ?? "").slice(0, 140),
				url: String(item[4] ?? "").startsWith("https://") ? String(item[4]) : "",
				once: item[6] === 1 || item[6] === true
			});
		}
		const starting = Math.round(Number(row.n));
		const spinLimit = Number.isFinite(starting) && starting >= 1;
		return normalize({
			title: String(row.t ?? "Myra’s GACHA"),
			goddess: DEFAULT_GODDESS,
			dedication: String(row.d ?? "Tribute your goddess. Whatever pull you land on is the gift you send."),
			signoff: String(row.o ?? "Make your goddess happy~"),
			wishlistUrl: String(row.u ?? "https://throne.com/officialgoddessmyra/wishlist"),
			slices,
			spinLimit,
			spins: spinLimit ? starting : 5,
			consume: row.c === 1 || row.c === true,
			background: row.b === "low" || row.b === "medium" || row.b === "high" ? row.b : "",
			backgroundUrl: httpsMedia(String(row.l ?? ""))
		});
	} catch {
		return null;
	}
}
function signature(wheel) {
	return [
		wheel.title,
		wheel.spinLimit ? String(wheel.spins) : "0",
		wheel.consume ? "1" : "0",
		wheel.background,
		wheel.backgroundUrl,
		...wheel.slices.map((slice) => `${sliceFace(slice)}:${slice.weight}:${slice.once ? 1 : 0}`)
	].join("|");
}
function readToken() {
	if (typeof window === "undefined") return null;
	const token = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("w");
	return token && token.length >= 8 ? token : null;
}
function writeHash(wheel) {
	const url = new URL(window.location.href);
	url.search = "";
	url.hash = `w=${encodeWheel(wheel)}`;
	window.history.replaceState(null, "", `${url.pathname}${url.hash}`);
}
function clearHash() {
	window.history.replaceState(null, "", window.location.pathname + window.location.search);
}
function devoteeLink(wheel) {
	const url = new URL(window.location.href);
	url.search = "";
	url.hash = `w=${encodeWheel(wheel)}`;
	return url.toString();
}
var LIB_KEY = "myra-wheels-v1";
function loadLibrary() {
	try {
		const raw = JSON.parse(localStorage.getItem(LIB_KEY) || "[]");
		return Array.isArray(raw) ? raw : [];
	} catch {
		return [];
	}
}
function saveToLibrary(wheel) {
	const saved = {
		id: uid(),
		name: wheel.title.trim().slice(0, 48) || "Untitled wheel",
		at: Date.now(),
		token: encodeWheel(wheel)
	};
	const next = [saved, ...loadLibrary()].slice(0, 24);
	localStorage.setItem(LIB_KEY, JSON.stringify(next));
	return saved;
}
function deleteSaved(id) {
	localStorage.setItem(LIB_KEY, JSON.stringify(loadLibrary().filter((item) => item.id !== id)));
}
function pullsKey(wheel) {
	let hash = 0;
	const sig = signature(wheel);
	for (let i = 0; i < sig.length; i++) hash = hash * 31 + sig.charCodeAt(i) >>> 0;
	return `myra-pulls-${hash.toString(16)}`;
}
function loadPulls(wheel) {
	try {
		const raw = JSON.parse(localStorage.getItem(pullsKey(wheel)) || "{}");
		return {
			hits: Array.isArray(raw.hits) ? raw.hits : [],
			gone: Array.isArray(raw.gone) ? raw.gone : [],
			left: typeof raw.left === "number" ? raw.left : void 0
		};
	} catch {
		return {
			hits: [],
			gone: []
		};
	}
}
function savePulls(wheel, data) {
	localStorage.setItem(pullsKey(wheel), JSON.stringify(data));
}
function clearPulls(wheel) {
	localStorage.removeItem(pullsKey(wheel));
}
function oddsOf(wheel) {
	const total = wheel.slices.reduce((sum, slice) => sum + Math.max(1, slice.weight), 0) || 1;
	return wheel.slices.map((slice) => ({
		slice,
		pct: Math.max(1, slice.weight) / total * 100
	}));
}
function formatPct(pct) {
	return pct < 10 ? `${pct.toFixed(1)}%` : `${Math.round(pct)}%`;
}
var WHEEL_ART = {
	low: low_default,
	medium: medium_default,
	high: high_default
};
var PRELOAD = [
	enter_default,
	low_default,
	medium_default,
	high_default,
	face_default,
	hub_myra_default,
	bg_desk_default,
	bg_phone_default
];
if (typeof window !== "undefined") for (const src of PRELOAD) {
	const img = new Image();
	img.src = src;
	img.decode?.().catch(() => void 0);
}
function useReadySrc(src) {
	const [shown, setShown] = (0, import_react.useState)(src);
	if (!src && shown) setShown("");
	(0, import_react.useEffect)(() => {
		if (!src || src === shown) return;
		let cancelled = false;
		const img = new Image();
		img.src = src;
		const finish = () => {
			if (!cancelled) setShown(src);
		};
		if (img.complete && img.naturalWidth > 0) finish();
		else {
			img.onload = finish;
			img.onerror = finish;
		}
		return () => {
			cancelled = true;
		};
	}, [src, shown]);
	return shown;
}
function Atmosphere({ scene, wheelBg = "", wheelBgUrl = "", glass = false }) {
	const sway = scene === "hub" || scene === "enter" || scene === "wheel";
	const mediaUrl = httpsMedia(wheelBgUrl);
	const video = scene === "wheel" && mediaUrl && isVideoMedia(mediaUrl) ? mediaSrc(mediaUrl) : "";
	const shown = useReadySrc(video ? "" : scene === "wheel" && mediaUrl ? mediaSrc(mediaUrl) : scene === "enter" ? enter_default : scene === "wheel" && wheelBg ? WHEEL_ART[wheelBg] : "");
	(0, import_react.useEffect)(() => {
		if (!sway) return;
		const stage = document.querySelector(".stage");
		if (!stage) return;
		const onMove = (event) => {
			const x = event.clientX / window.innerWidth - .5;
			const y = event.clientY / window.innerHeight - .5;
			stage.style.setProperty("--sway-x", `${(x * 24).toFixed(2)}px`);
			stage.style.setProperty("--sway-y", `${(y * 15).toFixed(2)}px`);
		};
		window.addEventListener("mousemove", onMove);
		return () => {
			window.removeEventListener("mousemove", onMove);
			stage.style.removeProperty("--sway-x");
			stage.style.removeProperty("--sway-y");
		};
	}, [sway]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-field",
		"aria-hidden": "true",
		children: [
			glass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StainedGlass, {}) : null,
			shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: shown,
				alt: "",
				className: "bg-photo is-cover"
			}) : null,
			video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				className: "bg-photo is-cover",
				src: video,
				autoPlay: true,
				loop: true,
				playsInline: true,
				preload: "auto",
				ref: (node) => {
					if (!node) return;
					node.muted = true;
					node.play().catch(() => void 0);
				}
			}, video) : null,
			!shown && !video && scene === "hub" && !glass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hub_myra_default,
				alt: "",
				className: "bg-photo is-face is-hub-portrait"
			}) : null,
			!shown && !video && scene === "face" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: face_default,
				alt: "",
				className: "bg-photo is-face"
			}) : null,
			!shown && !video && scene === "altar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: bg_phone_default,
				alt: "",
				className: "bg-photo md:hidden"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: bg_desk_default,
				alt: "",
				className: "bg-photo hidden md:block"
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: scene === "hub" || scene === "face" ? "scrim is-face" : shown || video ? "scrim is-photo" : "scrim" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "crt",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-scan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-rgb" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-roll" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-vignette" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-flicker" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "crt-tear" })
				]
			})
		]
	});
}
var LINES = [
	"COM1  9600  8N1",
	"LINK  THRONE",
	"MYRA  //  HUB",
	"GATE  READY"
];
function Boot({ onDone }) {
	const [count, setCount] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (count >= LINES.length) {
			const id = window.setTimeout(onDone, 420);
			return () => window.clearTimeout(id);
		}
		const id = window.setTimeout(() => setCount((n) => n + 1), 280);
		return () => window.clearTimeout(id);
	}, [count, onDone]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "boot",
		"aria-label": "Opening",
		children: [LINES.slice(0, count).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "boot-line",
			children: line
		}, line)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "boot-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "cursor" })
		})]
	});
}
var KEY$1 = "myra-sound";
var VOL_KEY = "myra-volume";
var listeners = /* @__PURE__ */ new Set();
var soundListeners = /* @__PURE__ */ new Set();
var ctx = null;
var tickToken = 0;
function ensure() {
	try {
		const AC = window.AudioContext || window.webkitAudioContext;
		if (!AC) return null;
		if (!ctx) ctx = new AC();
		if (ctx.state === "suspended") ctx.resume();
		return ctx;
	} catch {
		return null;
	}
}
function wantsSound() {
	try {
		return localStorage.getItem(KEY$1) !== "0";
	} catch {
		return true;
	}
}
function setSoundPref(on) {
	try {
		localStorage.setItem(KEY$1, on ? "1" : "0");
	} catch {}
	if (!on) {
		stopTicks();
		stopMusic();
	} else {
		ensure()?.resume();
		startMusic();
	}
	listeners.forEach((fn) => fn(on ? readStored() : 0));
	soundListeners.forEach((fn) => fn(on));
}
function armCasino() {
	if (!wantsSound()) return;
	try {
		localStorage.setItem(KEY$1, "1");
	} catch {}
	ensure()?.resume();
	startMusic();
}
function blip(freq, dur = .06, gain = .03, type = "triangle") {
	const scaled = gain * (getVolume() / .42);
	if (scaled <= 1e-4) return;
	try {
		const audio = ensure();
		if (!audio) return;
		const t = audio.currentTime;
		const osc = audio.createOscillator();
		const amp = audio.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t);
		amp.gain.setValueAtTime(scaled, t);
		amp.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		osc.connect(amp);
		amp.connect(audio.destination);
		osc.start(t);
		osc.stop(t + dur + .02);
	} catch {}
}
function stopTicks() {
	tickToken += 1;
}
function wheelTicks(ms) {
	const token = ++tickToken;
	const start = performance.now();
	const tick = () => {
		if (token !== tickToken) return;
		const elapsed = performance.now() - start;
		if (elapsed >= ms) return;
		const p = elapsed / ms;
		blip(520 + p * 640, .02, .02, "square");
		window.setTimeout(tick, 36 + p * p * 210);
	};
	blip(98, .08, .05, "sine");
	tick();
}
function winChime() {
	[
		76,
		79,
		84,
		88
	].forEach((note, index) => {
		const freq = 440 * 2 ** ((note - 69) / 12);
		window.setTimeout(() => blip(freq, .22, .05, "square"), index * 80);
	});
}
var bed = null;
var bedOn = false;
function getVolume() {
	return wantsSound() ? readStored() : 0;
}
function readStored() {
	try {
		const raw = localStorage.getItem(VOL_KEY);
		if (raw == null) return .42;
		const n = Number(raw);
		if (!Number.isFinite(n)) return .42;
		return Math.min(1, Math.max(0, n));
	} catch {
		return .42;
	}
}
function setVolume(value) {
	const v = Math.min(1, Math.max(0, value));
	if (!wantsSound()) {
		if (v <= 0) return;
		try {
			localStorage.setItem(KEY$1, "1");
		} catch {}
		soundListeners.forEach((fn) => fn(true));
		ensure()?.resume();
	}
	try {
		localStorage.setItem(VOL_KEY, String(v));
	} catch {}
	if (bed) bed.volume = v;
	if (wantsSound() && !bedOn) startMusic();
	listeners.forEach((fn) => fn(wantsSound() ? v : 0));
}
function onSound(fn) {
	soundListeners.add(fn);
	return () => {
		soundListeners.delete(fn);
	};
}
function onVolume(fn) {
	listeners.add(fn);
	return () => {
		listeners.delete(fn);
	};
}
function bedEl() {
	if (typeof Audio === "undefined") return null;
	if (!bed) {
		bed = new Audio("/music.mp3?v=20");
		bed.loop = true;
		bed.preload = "auto";
		bed.volume = getVolume();
	}
	return bed;
}
function startMusic() {
	if (!wantsSound() || bedOn) return;
	const audio = bedEl();
	if (!audio) return;
	bedOn = true;
	audio.volume = getVolume();
	audio.play().catch(() => {
		bedOn = false;
	});
}
function stopMusic() {
	bedOn = false;
	if (!bed) return;
	bed.pause();
}
function VolumeSlider() {
	const [level, setLevel] = (0, import_react.useState)(42);
	(0, import_react.useEffect)(() => {
		setLevel(Math.round(getVolume() * 100));
		return onVolume((value) => setLevel(Math.round(value * 100)));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "vol",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min: 0,
			max: 100,
			value: level,
			"aria-label": "Volume",
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": level,
			style: { background: `linear-gradient(90deg, var(--vol-fill) ${level}%, var(--vol-track) ${level}%)` },
			onChange: (event) => setVolume(Number(event.target.value) / 100)
		})
	});
}
var SPIN_MS = 6600;
var COLORS = [
	"#3a1468",
	"#4a1878",
	"#2c1058",
	"#5a2088",
	"#34145e",
	"#461870"
];
function useReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
	}, []);
	return reduced;
}
function wedge(cx, cy, r, start, end) {
	const rad = (deg) => deg * Math.PI / 180;
	const large = end - start > 180 ? 1 : 0;
	return `M ${cx} ${cy} L ${cx + r * Math.cos(rad(start))} ${cy + r * Math.sin(rad(start))} A ${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(rad(end))} ${cy + r * Math.sin(rad(end))} Z`;
}
function nextRotation(current, arc) {
	const span = Math.max(arc.end - arc.start, .01);
	const pad = Math.min(span * .12, Math.max(1.4, span * .07));
	const reach = Math.max((span - pad * 2) / 2, span * .08);
	const offset = pad + Math.random() ** 2 * reach;
	const landing = -(Math.random() < .5 ? arc.start + offset : arc.end - offset);
	const mod = (current % 360 + 360) % 360;
	let delta = (landing % 360 + 360) % 360 - mod;
	if (delta <= 0) delta += 360;
	return current + 1800 + delta;
}
function PrizeWheel({ slices, rotation, animate, spinning, winnerId, held, onSpin, canSpin }) {
	const arcs = sliceArcs(slices);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "dial",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "dial-pointer",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `dial-rotor${spinning ? " is-spinning" : ""}${held ? " is-held" : ""}`,
				style: {
					transform: `rotate(${rotation}deg)`,
					transition: animate ? `transform ${SPIN_MS}ms cubic-bezier(0.07, 0.82, 0.02, 1)` : "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "dial-idle",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 200 200",
						className: "dial-svg",
						"aria-hidden": "true",
						children: [slices.map((slice, index) => {
							const arc = arcs[index] ?? {
								start: 0,
								end: 0,
								mid: 0
							};
							const sweep = arc.end - arc.start;
							const mid = (arc.mid - 90) * Math.PI / 180;
							const labelR = sweep < 24 ? 70 : 64;
							const lx = 100 + labelR * Math.cos(mid);
							const ly = 100 + labelR * Math.sin(mid);
							const face = sliceFace(slice);
							const hit = winnerId === slice.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: wedge(100, 100, 94, arc.start - 90, arc.end - 90),
								fill: hit ? "#9a4ee0" : COLORS[index % COLORS.length],
								stroke: hit ? "#f0dc9a" : "#d4af37",
								strokeWidth: hit ? 1.6 : .7
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: lx,
								y: ly,
								fill: "#f6eefc",
								fontSize: sweep < 18 ? 5.2 : face.length > 12 ? 6.4 : 8.4,
								fontFamily: "Cormorant Garamond, Palatino, serif",
								fontWeight: 600,
								textAnchor: "middle",
								dominantBaseline: "middle",
								transform: `rotate(${arc.mid}, ${lx}, ${ly})`,
								children: face
							})] }, slice.id);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "100",
							cy: "100",
							r: "94",
							fill: "none",
							stroke: "#d4af37",
							strokeWidth: "2.4"
						})]
					})
				})
			}),
			onSpin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "dial-hub",
				onClick: onSpin,
				disabled: !canSpin,
				children: "Spin"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "dial-hub",
				children: "Myra"
			})
		]
	});
}
function Machine({ wheel, source, onForge, onHub, presetId, spinOn, spins, onPreset, onSpin, onReroll, onConsume }) {
	const reduced = useReducedMotion();
	const saved = (0, import_react.useRef)(loadPulls(wheel)).current;
	const goneRef = (0, import_react.useRef)(saved.gone);
	const [board, setBoard] = (0, import_react.useState)(() => wheel.slices.filter((slice) => !goneRef.current.includes(slice.id)));
	const [hits, setHits] = (0, import_react.useState)(saved.hits);
	const [spinsLeft, setSpinsLeft] = (0, import_react.useState)(() => typeof saved.left === "number" ? saved.left : Math.max(0, wheel.spins || 0));
	const spinsRef = (0, import_react.useRef)(spinsLeft);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [rotation, setRotation] = (0, import_react.useState)(() => -(sliceArcs(board)[0]?.mid ?? 0));
	const [animate, setAnimate] = (0, import_react.useState)(false);
	const [landed, setLanded] = (0, import_react.useState)(null);
	const [flash, setFlash] = (0, import_react.useState)(false);
	const [oddsOpen, setOddsOpen] = (0, import_react.useState)(false);
	const [sound, setSound] = (0, import_react.useState)(false);
	const tokenRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		setSound(wantsSound());
		return onSound(setSound);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!spinning || !sound || reduced) return;
		wheelTicks(SPIN_MS);
		return () => stopTicks();
	}, [
		spinning,
		sound,
		reduced
	]);
	const canSpin = board.length > 0 && !spinning && !(wheel.spinLimit && spinsLeft <= 0);
	const total = hits.reduce((sum, hit) => sum + hitValue(hit.face), 0);
	const settled = wheel.spinLimit && spinsLeft === 0 && !spinning && hits.length > 0;
	function spin() {
		if (!canSpin) return;
		if (wheel.spinLimit) {
			spinsRef.current -= 1;
			setSpinsLeft(spinsRef.current);
		}
		const result = pickSlice({
			...wheel,
			slices: board
		});
		const bonus = wheel.spinLimit ? spinBonus(result) : 0;
		const index = Math.max(0, board.findIndex((slice) => slice.id === result.id));
		const base = -(sliceArcs(board)[0]?.mid ?? 0);
		const final = nextRotation(base, sliceArcs(board)[index] ?? {
			start: 0,
			end: 0,
			mid: 0
		});
		const token = ++tokenRef.current;
		setLanded(null);
		setSpinning(true);
		setAnimate(false);
		setRotation(base);
		const finish = () => {
			if (tokenRef.current !== token) return;
			setSpinning(false);
			if (bonus) spinsRef.current += bonus;
			if (wheel.spinLimit && wheel.consume) {
				const removed = !goneRef.current.includes(result.id);
				spinsRef.current = Math.min(spinsRef.current, Math.max(0, board.length - (removed ? 1 : 0)));
			}
			if (wheel.spinLimit) setSpinsLeft(spinsRef.current);
			if ((wheel.consume || result.once) && !goneRef.current.includes(result.id)) {
				goneRef.current = [...goneRef.current, result.id];
				setBoard((slices) => slices.filter((slice) => slice.id !== result.id));
			}
			const next = [{
				face: sliceFace(result),
				at: Date.now()
			}, ...hits].slice(0, 100);
			setHits(next);
			savePulls(wheel, {
				hits: next,
				gone: goneRef.current,
				...wheel.spinLimit ? { left: spinsRef.current } : {}
			});
			const done = wheel.spinLimit && spinsRef.current <= 0;
			setLanded(done ? {
				...result,
				id: "total"
			} : result);
			setFlash(true);
			window.setTimeout(() => setFlash(false), 720);
			if (!done && sound && !reduced) winChime();
		};
		if (reduced) {
			setRotation(final);
			finish();
			return;
		}
		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => {
				setAnimate(true);
				setRotation(final);
				window.setTimeout(finish, SPIN_MS);
			});
		});
	}
	const showTotal = settled && landed?.id === "total";
	const due = landed && landed.id !== "total" ? tributeAmount(landed) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "play-stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mono-label basis-full",
					children: "COM1  9600  8N1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "btn btn-ghost",
					"aria-pressed": sound,
					onClick: () => {
						const next = !sound;
						setSound(next);
						setSoundPref(next);
					},
					children: [sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "icon" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "icon" }), sound ? "Sound" : "Muted"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeSlider, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-text",
					onClick: onHub,
					children: "Hub"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-text",
					onClick: onForge,
					children: "Forge"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "play-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "play-main",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "play-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "altar-title",
							children: wheel.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hint mb-3",
							children: "Spin. The gift under the pointer is the tribute you send."
						}),
						source === "default" && onPreset && onSpin && onReroll && presetId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "menu-picks",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "menu-grid",
								children: MENU_WHEELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `btn btn-ghost menu-pick${presetId === item.id ? " is-on" : ""}`,
									"aria-pressed": presetId === item.id,
									onClick: () => onPreset(item.id),
									children: item.name
								}, item.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "menu-toggles",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "once-toggle",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: Boolean(spinOn),
											onChange: (event) => onSpin(event.target.checked)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Spin limit" })]
									}),
									onConsume ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "once-toggle",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: wheel.consume,
											onChange: (event) => onConsume(event.target.checked)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove when hit" })]
									}) : null,
									spinOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "btn btn-text",
										onClick: onReroll,
										children: [
											"d8+2 · ",
											spins,
											" ",
											spins === 1 ? "spin" : "spins"
										]
									}) : null
								]
							})]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cabinet",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono-label mb-2 text-center",
							children: "The wheel"
						}),
						board.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dial-slot",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrizeWheel, {
								slices: board,
								rotation,
								animate,
								spinning,
								held: Boolean(landed),
								winnerId: landed && landed.id !== "total" ? landed.id : null,
								onSpin: spin,
								canSpin: canSpin && !landed
							}), landed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "result-pop is-on-wheel",
								role: "dialog",
								"aria-modal": "true",
								"aria-label": "Pull result",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "result-pop-back",
									"aria-label": "Close",
									onClick: () => {
										setLanded(null);
										setFlash(false);
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: `result-card${flash && !reduced ? " is-flash" : ""}${showTotal ? " is-total" : ""}`,
									children: [
										flash && !reduced ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "result-flash",
											"aria-hidden": "true"
										}) : null,
										showTotal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mono-label",
												children: "Grand total"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "amount glisten",
												children: money(total)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "total-spins",
												children: [
													hits.length,
													" ",
													hits.length === 1 ? "spin" : "spins"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "flavor",
												children: "The spins are spent. Send the whole tribute."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												className: "btn btn-rose btn-lg mt-4",
												href: WISHLIST,
												target: "_blank",
												rel: "noreferrer noopener",
												children: [
													"Send ",
													money(total),
													" on Throne",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "result-share",
														"aria-hidden": "true",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "icon" })
													})
												]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mono-label",
												children: "The gift"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `amount glisten${due == null ? " is-words" : ""}`,
												children: sliceFace(landed)
											}),
											landed.flavor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "flavor",
												children: landed.flavor
											}) : null,
											due != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												className: "btn btn-rose btn-lg mt-4",
												href: WISHLIST,
												target: "_blank",
												rel: "noreferrer noopener",
												children: [
													"Send ",
													money(due),
													" on Throne",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "result-share",
														"aria-hidden": "true",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "icon" })
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "hint mt-3",
												children: "No tribute on this pull. The wheel said what it said."
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn btn-text mt-2",
											onClick: () => {
												setLanded(null);
												setFlash(false);
											},
											children: "Close"
										})
									]
								})]
							}) : null]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hint text-center",
							children: "The wheel is empty."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel odds-panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-text w-full",
								"aria-expanded": oddsOpen,
								onClick: () => setOddsOpen((open) => !open),
								children: oddsOpen ? "Hide the odds" : "See the odds"
							}), oddsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 stack",
								children: oddsOf({
									...wheel,
									slices: board.length ? board : wheel.slices
								}).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "bar-row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sliceFace(row.slice) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "bar",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${row.pct}%` } })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "muted",
											children: formatPct(row.pct)
										})
									]
								}, row.slice.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hint",
								children: "A smaller weight lands less often. The odds are public."
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "play-side",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rules-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mono-label",
						children: "The rules"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "18+ only. Minors do not interact." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A tribute is voluntary. It is not a purchase." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Whatever the wheel lands on is the gift you send." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Send that exact amount on her Throne." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lower gifts land more often." })
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "hit-log",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hit-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mono-label",
								children: "Hits"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-text",
								onClick: () => {
									setHits([]);
									goneRef.current = [];
									setBoard(wheel.slices);
									setSpinsLeft(wheel.spins);
									spinsRef.current = wheel.spins;
									clearPulls(wheel);
								},
								children: "Clear"
							})]
						}),
						hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hint",
							children: "Nothing yet."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: hit.face }, hit.at)) }),
						wheel.spinLimit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mono-label mt-3",
							children: [
								spinsLeft,
								" ",
								spinsLeft === 1 ? "spin" : "spins"
							]
						}) : null
					]
				})]
			})]
		})]
	});
}
function Forge({ draft, onChange, onBack, onPlay }) {
	const [library, setLibrary] = (0, import_react.useState)(() => loadLibrary());
	const [note, setNote] = (0, import_react.useState)("");
	const [link, setLink] = (0, import_react.useState)("");
	const error = wheelError(draft);
	function patch(partial) {
		onChange(limitSpins({
			...draft,
			...partial
		}));
	}
	function patchSlice(id, partial) {
		onChange({
			...draft,
			slices: draft.slices.map((slice) => slice.id === id ? {
				...slice,
				...partial,
				label: partial.text ?? slice.label
			} : slice)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "forge",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "altar-title",
				children: "Seal a wheel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-text",
				onClick: onBack,
				children: "Back"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "forge-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "forge-preview",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mono-label",
						children: "Preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrizeWheel, {
						slices: draft.slices,
						rotation: -(sliceArcs(draft.slices)[0]?.mid ?? 0),
						animate: false,
						spinning: false,
						winnerId: null
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "once-toggle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: draft.spinLimit,
							onChange: (event) => {
								if (!event.target.checked) patch({ spinLimit: false });
								else patch(withSpinLimit(draft, draft.spins || 6));
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Spin limit" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "once-toggle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: draft.consume,
							onChange: (event) => patch({ consume: event.target.checked })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove when hit" })]
					}),
					draft.spinLimit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "hint",
						children: [
							"Starts with ",
							draft.spins,
							" spins."
						]
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wheel title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.title,
						onChange: (event) => patch({ title: event.target.value })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Background" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: draft.background,
						onChange: (event) => patch({ background: event.target.value }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "None"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "low",
								children: "Low stakes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "medium",
								children: "Medium stakes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "high",
								children: "High stakes"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Background link" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.backgroundUrl,
						placeholder: "https://… picture, mp4, or webm",
						onChange: (event) => patch({ backgroundUrl: event.target.value })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hint",
					children: "A direct image or video link. Video plays on a loop. This replaces the preset picture."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "item-list",
					children: draft.slices.map((slice, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "item-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: slice.text,
								"aria-label": `Item ${index + 1}`,
								onChange: (event) => patchSlice(slice.id, { text: event.target.value })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "weight",
								type: "number",
								min: 1,
								max: 999,
								value: slice.weight,
								"aria-label": "Chance",
								onChange: (event) => patchSlice(slice.id, { weight: Number(event.target.value) || 1 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "once-toggle",
								title: "Remove once hit",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: slice.once,
									onChange: (event) => patchSlice(slice.id, { once: event.target.checked })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-text",
								"aria-label": "Remove item",
								disabled: draft.slices.length <= 2,
								onClick: () => patch({ slices: draft.slices.filter((item) => item.id !== slice.id) }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "icon" })
							})
						]
					}, slice.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "btn btn-ghost mt-2",
					disabled: draft.slices.length >= 20,
					onClick: () => patch({ slices: [...draft.slices, blankSlice()] }),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "icon" }), " Add item"]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hint",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-gold",
							disabled: Boolean(error),
							onClick: () => {
								const href = devoteeLink(draft);
								setLink(href);
								navigator.clipboard.writeText(href).then(() => setNote("Devotee link copied."));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "icon" }), " Copy devotee link"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-ghost",
							disabled: Boolean(error),
							onClick: () => {
								saveToLibrary(draft);
								setLibrary(loadLibrary());
								setNote("Saved on this device.");
							},
							children: "Save on this device"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => onChange(cloneWheel(LOW_STAKES_WHEEL)),
							children: "Low stakes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => onChange(cloneWheel(MEDIUM_STAKES_WHEEL)),
							children: "Medium stakes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => onChange(cloneWheel(HIGH_STAKES_WHEEL)),
							children: "High stakes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => onChange(cloneWheel(FATE_WHEEL)),
							children: "Reward / punishment"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-gold",
							disabled: Boolean(error),
							onClick: () => onPlay(draft),
							children: "Play this wheel"
						})
					]
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hint mt-2",
					children: note
				}) : null,
				link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "forge-input mt-2",
					readOnly: true,
					value: link,
					rows: 3
				}) : null,
				library.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mono-label",
						children: "Saved wheels"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "saved-list",
						children: library.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => {
								const next = decodeWheel(item.token);
								if (next) onChange(next);
							},
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-text",
							onClick: () => {
								deleteSaved(item.id);
								setLibrary(loadLibrary());
							},
							children: "Delete"
						})] }, item.id))
					})]
				}) : null
			] })]
		})]
	});
}
var KEY = "myra-forge";
function forgeStatus() {
	if (typeof document === "undefined") return Promise.resolve({ unlocked: false });
	return Promise.resolve({ unlocked: document.cookie.split("; ").includes(`${KEY}=1`) });
}
function unlockForge() {
	document.cookie = `${KEY}=1; Max-Age=2592000; Path=/; SameSite=Lax`;
}
function ForgeLock({ onCancel, onUnlocked }) {
	const [value, setValue] = (0, import_react.useState)("");
	const [bad, setBad] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "gate",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mono-label",
				children: "FORGE"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "altar-title mt-4",
				children: "The forge is sealed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint",
				children: "The word stays on this device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 w-full max-w-xs",
				onSubmit: (event) => {
					event.preventDefault();
					if (value.trim() !== "lovegoddessmyra") {
						setBad(true);
						return;
					}
					unlockForge();
					onUnlocked();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "forge-input",
						type: "password",
						autoComplete: "current-password",
						value,
						"aria-label": "Forge password",
						onChange: (event) => {
							setValue(event.target.value);
							setBad(false);
						}
					}),
					bad ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hint",
						children: "That is not the word."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "btn btn-gold mt-3 w-full",
						children: "Unlock"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-text mt-2",
				onClick: onCancel,
				children: "Back"
			})
		]
	});
}
var emblem_default = "/assets/emblem-XxwCBY1C.jpg";
function Gate({ wheel, source, sealError, onEnter, onForge }) {
	const [checked, setChecked] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "gate",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mono-label",
				children: "18+ / MDNI"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint",
				children: "Minors do not interact."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: emblem_default,
				alt: "",
				className: "emblem mt-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "gate-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block",
					children: "Myra’s"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block",
					children: "Hub"
				})]
			}),
			source === "sealed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mono-label mt-4",
				children: ["Sealed · ", wheel.title]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "dedication",
				children: wheel.dedication
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "signoff",
				children: source === "sealed" ? wheel.signoff : "Enter. The wheel is waiting inside."
			}),
			sealError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint mt-3",
				children: "That seal could not be read. This is the low stakes wheel."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "check-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked,
					onChange: (event) => setChecked(event.target.checked)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I am 18 or older. This is a voluntary tribute, not a purchase." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-gold btn-lg mt-5 w-full max-w-xs",
				disabled: !checked,
				onClick: onEnter,
				children: "Enter"
			}),
			!checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint",
				children: "Confirm you are 18+ to enter."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "btn btn-text mt-2",
				disabled: !checked,
				onClick: onForge,
				children: source === "sealed" ? "Forge your own" : "Forge a wheel"
			})
		]
	});
}
var wine_light_default = "/assets/wine-light--EzcrmXU.png";
var NODES = 48;
function Wine() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const nodes = Array.from({ length: NODES }, () => ({
			y: 0,
			vy: 0
		}));
		const light = new Image();
		light.src = wine_light_default;
		const pointer = {
			x: window.innerWidth * .5,
			y: window.innerHeight * .7,
			vx: 0,
			vy: 0
		};
		let frame = 0;
		let running = true;
		let ready = false;
		const onMove = (event) => {
			pointer.vx = event.clientX - pointer.x;
			pointer.vy = event.clientY - pointer.y;
			pointer.x = event.clientX;
			pointer.y = event.clientY;
		};
		window.addEventListener("mousemove", onMove);
		const rest = (i, height, time) => {
			const n = i / 47;
			const idle = reduce ? 0 : Math.sin(time * .35 + n * 3.2) * height * .012;
			const swell = Math.sin(n * Math.PI) * height * .028;
			return height * .57 + swell + idle;
		};
		const draw = (time) => {
			if (!running) return;
			frame = requestAnimationFrame(draw);
			const width = window.innerWidth;
			const height = window.innerHeight;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
				canvas.width = Math.floor(width * dpr);
				canvas.height = Math.floor(height * dpr);
				ready = false;
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);
			if (!ready) {
				for (let i = 0; i < NODES; i++) nodes[i].y = rest(i, height, time / 1e3);
				ready = true;
			}
			const sway = Math.max(-8, Math.min(8, pointer.vy));
			for (let i = 0; i < NODES; i++) {
				const node = nodes[i];
				const x = i / 47 * width;
				const target = rest(i, height, time / 1e3);
				const dx = (x - pointer.x) / width;
				const near = Math.exp(-(dx * dx) * 8);
				node.vy += sway * .012 * near;
				node.vy += (target - node.y) * .018;
				const left = nodes[i - 1]?.y ?? node.y;
				const right = nodes[i + 1]?.y ?? node.y;
				node.vy += ((left + right) / 2 - node.y) * .03;
				node.vy *= .94;
				node.y += node.vy;
			}
			pointer.vx *= .85;
			pointer.vy *= .85;
			const yAt = (i) => nodes[i].y;
			const surfacePath = () => {
				ctx.moveTo(0, yAt(0));
				for (let i = 1; i < NODES; i++) {
					const x = i / 47 * width;
					const px = (i - 1) / 47 * width;
					ctx.quadraticCurveTo(px, yAt(i - 1), (px + x) / 2, (yAt(i - 1) + yAt(i)) / 2);
				}
				ctx.lineTo(width, yAt(47));
			};
			ctx.beginPath();
			surfacePath();
			ctx.lineTo(width, height + 40);
			ctx.lineTo(0, height + 40);
			ctx.closePath();
			const surface = Math.min(...nodes.map((node) => node.y));
			const body = ctx.createLinearGradient(0, surface, 0, height);
			body.addColorStop(0, "rgba(120, 18, 36, 0.42)");
			body.addColorStop(.18, "rgba(72, 8, 22, 0.58)");
			body.addColorStop(.5, "rgba(32, 3, 10, 0.74)");
			body.addColorStop(1, "rgba(6, 0, 2, 0.88)");
			ctx.fillStyle = body;
			ctx.fill();
			ctx.save();
			ctx.clip();
			if (light.complete && light.naturalWidth) {
				const drift = reduce ? 0 : Math.sin(time / 6e3) * 30;
				ctx.globalAlpha = .28;
				ctx.drawImage(light, -80 + drift, surface - 30, width + 160, height - surface + 80);
				ctx.globalAlpha = 1;
			}
			const depth = ctx.createLinearGradient(0, surface, 0, height);
			depth.addColorStop(0, "rgba(0, 0, 0, 0)");
			depth.addColorStop(.45, "rgba(8, 0, 2, 0.18)");
			depth.addColorStop(1, "rgba(0, 0, 0, 0.45)");
			ctx.fillStyle = depth;
			ctx.fillRect(0, surface, width, height - surface + 40);
			const along = Math.max(0, Math.min(47, pointer.x / width * 47));
			const left = Math.floor(along);
			const mix = along - left;
			const surfaceAt = nodes[left].y * (1 - mix) + nodes[Math.min(47, left + 1)].y * mix;
			if (pointer.y > surfaceAt) {
				const pulse = .3 + .7 * (.5 + .5 * Math.sin(time / 318));
				ctx.globalCompositeOperation = "screen";
				const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 130);
				glow.addColorStop(0, `rgba(255, 46, 52, ${.42 * pulse})`);
				glow.addColorStop(.38, `rgba(176, 16, 32, ${.2 * pulse})`);
				glow.addColorStop(1, "rgba(120, 0, 12, 0)");
				ctx.fillStyle = glow;
				ctx.beginPath();
				ctx.arc(pointer.x, pointer.y, 130, 0, Math.PI * 2);
				ctx.fill();
				ctx.globalCompositeOperation = "source-over";
			}
			ctx.beginPath();
			surfacePath();
			ctx.strokeStyle = "rgba(255, 220, 214, 0.28)";
			ctx.lineWidth = 1.25;
			ctx.stroke();
			ctx.restore();
		};
		frame = requestAnimationFrame(draw);
		return () => {
			running = false;
			cancelAnimationFrame(frame);
			window.removeEventListener("mousemove", onMove);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "wine-glass",
		"aria-hidden": "true"
	});
}
function Hub({ wheel, source, onWheel, onLegal }) {
	const sealed = source === "sealed";
	const [sound, setSound] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSound(wantsSound());
		return onSound(setSound);
	}, []);
	(0, import_react.useEffect)(() => {
		const cursor = document.createElement("span");
		cursor.className = "hub-cursor";
		cursor.setAttribute("aria-hidden", "true");
		document.body.appendChild(cursor);
		const onMove = (event) => {
			cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
		};
		window.addEventListener("mousemove", onMove);
		return () => {
			window.removeEventListener("mousemove", onMove);
			cursor.remove();
		};
	}, []);
	function trackGlow(event) {
		const root = event.currentTarget;
		root.classList.add("is-glow");
		root.querySelectorAll("a, button").forEach((card) => {
			const rect = card.getBoundingClientRect();
			card.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
			card.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "hub",
		onMouseMove: trackGlow,
		onMouseLeave: (event) => event.currentTarget.classList.remove("is-glow"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wine, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hub_myra_default,
				alt: "",
				className: "bg-photo is-face is-hub-portrait"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "portrait-light",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "hub-intro",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Welcome, Loser" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "hub-throne",
				href: WISHLIST,
				target: "_blank",
				rel: "noreferrer noopener",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-crown",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "icon" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hub-rank",
							children: "Throne"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hub-card-title",
							children: "Wishlist"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hub-card-desc",
							children: "Tribute your goddess."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "icon hub-arrow" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hub-links",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "hub-link",
					href: "https://x.com/WorshipMyra_?s=20",
					target: "_blank",
					rel: "noreferrer noopener",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-link-mark",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 24 24",
							className: "icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								fill: "currentColor",
								d: "M18.2 2H21l-6.5 7.4L22 22h-6.8l-4.7-6.2L5.7 22H3l7-8L2 2h7l4.3 5.7L18.2 2Zm-1.2 18h1.9L7.1 3.9H5.1L17 20Z"
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-link-name",
						children: "Twitter / X"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "hub-link",
					href: "https://t.co/up7uKq83b0",
					target: "_blank",
					rel: "noreferrer noopener",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-link-mark is-discord",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 24 24",
							className: "icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								fill: "currentColor",
								d: "M19.3 5.2A17 17 0 0 0 15 4l-.4.8a15 15 0 0 1 3.7 1.4 14 14 0 0 0-13.6 0A15 15 0 0 1 8.4 4L8 4a17 17 0 0 0-4.3 1.2C1.2 8.7.4 12.1.6 15.5A17.2 17.2 0 0 0 6 18l.8-1.1a11 11 0 0 1-1.6-.8l.4-.3c3.2 1.5 6.6 1.5 9.8 0l.4.3c-.5.3-1 .6-1.6.8l.8 1.1a17.2 17.2 0 0 0 5.4-2.5c.5-4-.8-7.4-2.1-10.3ZM8.8 13.7c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.9.9 1.8 2-.8 2-1.8 2Zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.9.9 1.8 2-.8 2-1.8 2Z"
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-link-name",
						children: "Discord"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "hub-dest hub-dest-wheel",
				onClick: onWheel,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-dest-glow",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-dest-title",
						children: sealed ? "Sealed" : "The wheel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-card-desc",
						children: sealed ? wheel.title : "Gacha · spin a gift"
					})] }),
					sealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-stamp",
						children: "Sent"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-dest-go",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "icon" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "hub-foot",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hub-age",
						children: "18+"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `hub-sound${sound ? " is-on" : ""}`,
						"aria-pressed": sound,
						"aria-label": sound ? "Sound on" : "Sound off",
						onClick: () => {
							const next = !sound;
							setSound(next);
							setSoundPref(next);
						},
						children: sound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "icon" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "icon" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeSlider, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hub-legal",
						"aria-label": "Legal",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onLegal("privacy"),
							children: "Privacy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onLegal("terms"),
							children: "Terms"
						})]
					})
				]
			})
		]
	});
}
var DISCORD = "https://t.co/up7uKq83b0";
var PRIVACY = [
	{
		id: "01",
		kicker: "This website",
		title: "When you visit",
		body: [
			"Myra’s Hub has no visitor accounts, contact forms, or checkout. Fonts and pictures on the hub are served with the site.",
			"Nothing you type into a wheel is sent to a server of ours, except a custom background link, which this site fetches so it can be shown.",
			"The host that delivers these pages processes technical information, including IP addresses and requests, to show the site and limit abuse."
		]
	},
	{
		id: "02",
		kicker: "Your browser",
		title: "The 18+ choice",
		body: [
			"The age gate is a choice you make before you enter. Only that you continued is remembered for the visit. No name, birth date, or identity document is saved. You can remove anything this site stored by clearing this site’s browser data.",
			"If you turn sound on or off, that choice stays on this device until you clear the site’s data. A saved wheel library and a hit list, if you use them, stay in this browser the same way.",
			"Unlocking the forge stores a cookie on this device for about 30 days so the forge does not ask again. The password itself is not written into that cookie.",
			"A sealed wheel is carried in the page link. Anyone with that link can open that wheel. Reading this page does not confirm your age."
		]
	},
	{
		id: "03",
		kicker: "External links",
		title: "Outside the hub",
		body: ["X, Discord, and Throne are separate services with their own privacy policies. Payments take place on those services. This website does not receive your card details."],
		links: [{
			href: "https://x.com/en/privacy",
			label: "X privacy"
		}, {
			href: "https://discord.com/privacy",
			label: "Discord privacy"
		}]
	},
	{
		id: "04",
		kicker: "Contact",
		title: "A question about this site?",
		body: ["Contact Myra on Discord for questions about this website’s privacy."]
	}
];
var TERMS = [
	{
		id: "01",
		kicker: "Who it is for",
		title: "Adults only",
		body: ["Myra’s Hub is an adult space. It is only for people who are 18 or older, and of legal age to view this where they live. If that is not you, leave.", "Everything here is play between consenting adults. Nothing on this site is a promise, a piece of advice, or a service you can claim."]
	},
	{
		id: "02",
		kicker: "Gifts",
		title: "Gifts and tributes",
		body: [
			"Tributes and gifts are voluntary. They do not buy content, attention, a reply, or any service, unless that was agreed with Myra beforehand.",
			"Payments take place on other services, such as Throne, under their own terms. Once sent, a gift is final: this website does not refund it.",
			"Only send what you can afford. You are responsible for your own spending."
		]
	},
	{
		id: "03",
		kicker: "The wheel",
		title: "Spins and sealed links",
		body: ["A pull is part of the play. Landing on an amount does not create a debt, and it does not buy a reply.", "A sealed link is a wheel someone chose to send. Opening it does not oblige you to pay. Forging a wheel builds a link. It does not take money on this site."]
	},
	{
		id: "04",
		kicker: "Other services",
		title: "Outside the hub",
		body: ["X, Discord, and Throne are separate services with their own terms. Myra does not run them and is not responsible for them."],
		links: [{
			href: "https://x.com/en/tos",
			label: "X terms"
		}, {
			href: "https://discord.com/terms",
			label: "Discord terms"
		}]
	},
	{
		id: "05",
		kicker: "Myra’s work",
		title: "Her words and pictures",
		body: ["The words, name, and pictures of this hub are Myra’s. Share links to the hub freely. Do not pass her work off as yours or sell it."]
	},
	{
		id: "06",
		kicker: "The small print",
		title: "Changes and contact",
		body: ["As far as the law allows, Myra is not liable for any loss caused by using this website, its wheel, or its links.", "These terms can change. The date at the top shows the current version, and using the site after a change means you accept it."]
	}
];
var CARDS = {
	privacy: [
		{
			id: "01",
			kicker: "This website",
			line: "No account or checkout"
		},
		{
			id: "02",
			kicker: "Your browser",
			line: "What this device remembers"
		},
		{
			id: "04",
			kicker: "Questions",
			line: "Contact Myra on Discord"
		}
	],
	terms: [
		{
			id: "01",
			kicker: "Who it is for",
			line: "Adults only, 18 and over"
		},
		{
			id: "02",
			kicker: "Gifts",
			line: "Voluntary and final"
		},
		{
			id: "03",
			kicker: "The wheel",
			line: "A pull is not a debt"
		}
	]
};
function Legal({ page, onBack, onSwitch }) {
	const privacy = page === "privacy";
	const sections = privacy ? PRIVACY : TERMS;
	const cards = CARDS[page];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "legal",
		id: "legal-top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "legal-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mono-label",
					children: ["Myra’s Hub / ", privacy ? "Privacy" : "Terms"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-text",
					onClick: onBack,
					children: "Back to the hub"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "legal-cards",
				children: cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "legal-card",
					href: `#${page}-${card.id}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						card.id,
						" / ",
						card.kicker
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: card.line })]
				}, card.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "legal-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "legal-index",
					"aria-label": "In this file",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "In this file" }), sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `#${page}-${section.id}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: section.id }), section.title]
					}, section.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "legal-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mono-label",
							children: privacy ? "The hub files / 01" : "The hub files / 02"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: privacy ? "Privacy" : "Terms" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "legal-lead",
							children: privacy ? "A few words about privacy on this site." : "The rules of the hub, in plain words."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hint",
							children: "Last updated 29 October 2026"
						}),
						sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							id: `${page}-${section.id}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mono-label",
									children: [
										section.id,
										" / ",
										section.kicker
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: section.title }),
								section.body.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph)),
								section.links ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "legal-links",
									children: section.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: link.href,
										target: "_blank",
										rel: "noreferrer noopener",
										children: link.label
									}, link.href))
								}) : null
							]
						}, section.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "legal-discord",
							href: DISCORD,
							target: "_blank",
							rel: "noreferrer noopener",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "legal-discord-mark",
									"aria-hidden": "true",
									children: "D"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mono-label",
										children: "Myra / Discord"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "goddess_myra" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: privacy ? "Send a message about privacy." : "Send a message about these terms." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "legal-discord-go",
									children: "Open Discord"
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "legal-foot",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Myra’s Hub" }),
						" ",
						privacy ? "the details, in plain sight." : "play has manners."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn btn-text",
						onClick: () => onSwitch(privacy ? "terms" : "privacy"),
						children: privacy ? "Terms" : "Privacy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#legal-top",
						children: "Back to top"
					})
				]
			})
		]
	});
}
function GachaApp() {
	const [screen, setScreen] = (0, import_react.useState)("boot");
	const [wheel, setWheel] = (0, import_react.useState)(LOW_STAKES_WHEEL);
	const [source, setSource] = (0, import_react.useState)("default");
	const [draft, setDraft] = (0, import_react.useState)(LOW_STAKES_WHEEL);
	const [sealError, setSealError] = (0, import_react.useState)(false);
	const [unlocked, setUnlocked] = (0, import_react.useState)(false);
	const [presetId, setPresetId] = (0, import_react.useState)("low");
	const [spinOn, setSpinOn] = (0, import_react.useState)(false);
	const [consumeOn, setConsumeOn] = (0, import_react.useState)(false);
	const [spins, setSpins] = (0, import_react.useState)(5);
	const [legalPage, setLegalPage] = (0, import_react.useState)("privacy");
	const origin = (0, import_react.useRef)("gate");
	(0, import_react.useEffect)(() => {
		const token = readToken();
		if (!token) return;
		const sealed = decodeWheel(token);
		if (!sealed) {
			setSealError(true);
			return;
		}
		setWheel(sealed);
		setSource("sealed");
	}, []);
	(0, import_react.useEffect)(() => {
		forgeStatus().then((result) => {
			if (result.unlocked) setUnlocked(true);
		});
	}, []);
	function showPreset(id, limit, count) {
		const base = cloneWheel(menuWheel(id));
		setPresetId(id);
		setSpinOn(limit);
		setSpins(count);
		const next = limitSpins({
			...limit ? withSpinLimit(base, count) : {
				...base,
				spinLimit: false
			},
			consume: consumeOn
		});
		setSpins(next.spins);
		setWheel(next);
		setSource("default");
		setSealError(false);
		clearHash();
	}
	function rollStart() {
		return 1 + Math.floor(Math.random() * 8) + 2;
	}
	function openForge(from) {
		origin.current = from;
		if (!unlocked) {
			setScreen("lock");
			return;
		}
		setDraft(cloneWheel(source === "sealed" ? LOW_STAKES_WHEEL : wheel));
		setScreen("forge");
	}
	const art = screen === "forge" ? draft : wheel;
	const scene = screen === "hub" || screen === "legal" ? "hub" : screen === "gate" ? "enter" : (screen === "play" || screen === "forge") && (art.background || art.backgroundUrl) ? "wheel" : screen === "play" ? "face" : "altar";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: screen === "hub" || screen === "legal" ? `stage is-hub${screen === "hub" ? " is-wine" : ""}` : "stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atmosphere, {
			scene,
			wheelBg: art.background,
			wheelBgUrl: art.backgroundUrl,
			glass: screen === "hub"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "sheet",
			children: [
				screen === "boot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boot, { onDone: () => setScreen((current) => current === "boot" ? "gate" : current) }) : null,
				screen === "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, {
					wheel,
					source,
					sealError,
					onEnter: () => {
						armCasino();
						setScreen("hub");
					},
					onForge: () => openForge("gate")
				}) : null,
				screen === "hub" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hub, {
					wheel,
					source,
					onWheel: () => {
						armCasino();
						setScreen("play");
					},
					onLegal: (page) => {
						setLegalPage(page);
						setScreen("legal");
					}
				}) : null,
				screen === "legal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legal, {
					page: legalPage,
					onBack: () => setScreen("hub"),
					onSwitch: setLegalPage
				}) : null,
				screen === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Machine, {
					wheel,
					source,
					onForge: () => openForge("play"),
					onHub: () => setScreen("hub"),
					presetId,
					spinOn,
					spins,
					onPreset: (id) => showPreset(id, spinOn, spinOn ? spins : 5),
					onSpin: (on) => showPreset(presetId, on, on ? rollStart() : spins),
					onReroll: () => showPreset(presetId, true, rollStart()),
					onConsume: (on) => {
						setConsumeOn(on);
						const next = limitSpins({
							...wheel,
							consume: on
						});
						setSpins(next.spins);
						setWheel(next);
					}
				}, signature(wheel)) : null,
				screen === "lock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForgeLock, {
					onCancel: () => setScreen(origin.current),
					onUnlocked: () => {
						setUnlocked(true);
						setDraft(cloneWheel(source === "sealed" ? LOW_STAKES_WHEEL : wheel));
						setScreen("forge");
					}
				}) : null,
				screen === "forge" && unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forge, {
					draft,
					onChange: setDraft,
					onBack: () => setScreen(origin.current),
					onPlay: (next) => {
						armCasino();
						writeHash(next);
						setWheel(next);
						setSource("sealed");
						setScreen("play");
					}
				}) : null
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GachaApp, {});
}
//#endregion
export { Home as component };
