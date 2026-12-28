import { areaLabel as e, getLang as t, i18n as n, languageLabel as r, levelLabel as i } from "/scripts/i18n.js";
import { applicationLabel as a, computeFilteredGames as o, gameKey as s, gameLanguageText as c, normalizeUrl as l, uniqueLanguageValues as u, uniqueLevelValues as d, uniqueValues as f } from "/scripts/filters.js";
import { DEFAULT_GAME_IMAGE as p, state as m } from "/scripts/state.js";
import { openFlashDialog as h } from "/scripts/flash.js";
import { openJClicDialog as g } from "/scripts/jclic.js";
import { webUrl as _ } from "/scripts/web-url.js";
import { closeIframeDialog as v, openIframeDialog as y, packageViewerUrl as b } from "/scripts/external.js";
import { PACKAGE_EXTENSIONS as x, PACKAGE_MAX_BYTES as S, authMe as C, deletePackage as ee, listMyPackages as te, loadSources as w, replacePackageFile as ne, studentLogin as T, studentLogout as E, submitActivity as re, uploadPackage as ie } from "/scripts/api.js";
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ae(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var D = {}, oe = [], O = () => {}, k = () => !1, A = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), se = (e) => e.startsWith("onUpdate:"), j = Object.assign, ce = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, le = Object.prototype.hasOwnProperty, M = (e, t) => le.call(e, t), N = Array.isArray, P = (e) => pe(e) === "[object Map]", F = (e) => pe(e) === "[object Set]", ue = (e) => pe(e) === "[object Date]", I = (e) => typeof e == "function", L = (e) => typeof e == "string", R = (e) => typeof e == "symbol", z = (e) => typeof e == "object" && !!e, de = (e) => (z(e) || I(e)) && I(e.then) && I(e.catch), fe = Object.prototype.toString, pe = (e) => fe.call(e), me = (e) => pe(e).slice(8, -1), he = (e) => pe(e) === "[object Object]", ge = (e) => L(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _e = /* @__PURE__ */ ae(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ve = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ye = /-\w/g, be = ve((e) => e.replace(ye, (e) => e.slice(1).toUpperCase())), xe = /\B([A-Z])/g, Se = ve((e) => e.replace(xe, "-$1").toLowerCase()), Ce = ve((e) => e.charAt(0).toUpperCase() + e.slice(1)), we = ve((e) => e ? `on${Ce(e)}` : ""), Te = (e, t) => !Object.is(e, t), Ee = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, De = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Oe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ke, Ae = () => ke ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function je(e) {
	if (N(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = L(r) ? Fe(r) : je(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (L(e) || z(e)) return e;
}
var Me = /;(?![^(]*\))/g, Ne = /:([^]+)/, Pe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Fe(e) {
	let t = {};
	return e.replace(Pe, (e) => e.startsWith("/*") ? "" : e).split(Me).forEach((e) => {
		if (e) {
			let n = e.split(Ne);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ie(e) {
	let t = "";
	if (L(e)) t = e;
	else if (N(e)) for (let n = 0; n < e.length; n++) {
		let r = Ie(e[n]);
		r && (t += r + " ");
	}
	else if (z(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Le = /* @__PURE__ */ ae("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Re(e) {
	return !!e || e === "";
}
function ze(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ue(e[i], t[i], n);
	return r;
}
function Be(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ue(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ve(e, t, n) {
	let r = P(e), i = P(t);
	if (r || i || (r = F(e), i = F(t), r || i)) return r && i ? Be(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Ue(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function He(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ue(e, t, n) {
	if (e === t) return !0;
	let r = ue(e), i = ue(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = R(e), i = R(t), r || i ? e === t : (r = N(e), i = N(t), r || i ? r && i ? He(e, t, n, ze) : !1 : (r = z(e), i = z(t), r || i ? !r || !i ? !1 : He(e, t, n, Ve) : String(e) === String(t))));
}
function We(e, t) {
	return e.findIndex((e) => Ue(e, t));
}
var Ge = (e) => !!(e && e.__v_isRef === !0), B = (e) => L(e) ? e : e == null ? "" : N(e) || z(e) && (e.toString === fe || !I(e.toString)) ? Ge(e) ? B(e.value) : JSON.stringify(e, Ke, 2) : String(e), Ke = (e, t) => Ge(t) ? Ke(e, t.value) : P(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[qe(t, r) + " =>"] = n, e), {}) } : F(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => qe(e)) } : R(t) ? qe(t) : z(t) && !N(t) && !he(t) ? String(t) : t, qe = (e, t = "") => R(e) ? `Symbol(${e.description ?? t})` : e, V, Je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && V && (V.active ? (this.parent = V, this.index = (V.scopes || (V.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = V;
			try {
				return V = this, e();
			} finally {
				V = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = V, V = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (V === this) V = this.prevScope;
			else {
				let e = V;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ye() {
	return V;
}
var H, Xe = /* @__PURE__ */ new WeakSet(), Ze = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, V && (V.active ? V.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Xe.has(this) && (Xe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || tt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, mt(this), it(this);
		let e = H, t = ut;
		H = this, ut = !0;
		try {
			return this.fn();
		} finally {
			at(this), H = e, ut = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ct(e);
			this.deps = this.depsTail = void 0, mt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Xe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ot(this) && this.run();
	}
	get dirty() {
		return ot(this);
	}
}, Qe = 0, $e, et;
function tt(e, t = !1) {
	e.flags |= 8, t ? (e.next = et, et = e) : (e.next = $e, $e = e);
}
function nt() {
	Qe++;
}
function rt() {
	if (--Qe > 0) return;
	if (et) {
		let e = et;
		for (et = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; $e;) {
		let t = $e;
		for ($e = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function it(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function at(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ct(r), lt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ot(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (st(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function st(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ht) || (e.globalVersion = ht, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ot(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = H, r = ut;
	H = e, ut = !0;
	try {
		it(e);
		let n = e.fn(e._value);
		(t.version === 0 || Te(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		H = n, ut = r, at(e), e.flags &= -3;
	}
}
function ct(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ct(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function lt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ut = !0, dt = [];
function ft() {
	dt.push(ut), ut = !1;
}
function pt() {
	let e = dt.pop();
	ut = e === void 0 || e;
}
function mt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = H;
		H = void 0;
		try {
			t();
		} finally {
			H = e;
		}
	}
}
var ht = 0, gt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, _t = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!H || !ut || H === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== H) t = this.activeLink = new gt(H, this), H.deps ? (t.prevDep = H.depsTail, H.depsTail.nextDep = t, H.depsTail = t) : H.deps = H.depsTail = t, vt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = H.depsTail, t.nextDep = void 0, H.depsTail.nextDep = t, H.depsTail = t, H.deps === t && (H.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, ht++, this.notify(e);
	}
	notify(e) {
		nt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			rt();
		}
	}
};
function vt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) vt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var yt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ Symbol(""), xt = /* @__PURE__ */ Symbol(""), St = /* @__PURE__ */ Symbol("");
function U(e, t, n) {
	if (ut && H) {
		let t = yt.get(e);
		t || yt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new _t()), r.map = t, r.key = n), r.track();
	}
}
function Ct(e, t, n, r, i, a) {
	let o = yt.get(e);
	if (!o) {
		ht++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (nt(), t === "clear") o.forEach(s);
	else {
		let i = N(e), a = i && ge(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === St || !R(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(St)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(bt)), P(e) && s(o.get(xt)));
				break;
			case "delete":
				i || (s(o.get(bt)), P(e) && s(o.get(xt)));
				break;
			case "set": P(e) && s(o.get(bt));
		}
	}
	rt();
}
function wt(e) {
	let t = /* @__PURE__ */ W(e);
	return t === e || (U(t, "iterate", St), /* @__PURE__ */ dn(e)) ? t : /* @__PURE__ */ un(e) ? /* @__PURE__ */ ln(e) ? t.map((e) => hn(mn(e))) : t.map(hn) : t.map(mn);
}
function Tt(e) {
	return U(e = /* @__PURE__ */ W(e), "iterate", St), e;
}
function Et(e, t) {
	return /* @__PURE__ */ un(e) ? hn(/* @__PURE__ */ ln(e) ? mn(t) : t) : mn(t);
}
var Dt = {
	__proto__: null,
	[Symbol.iterator]() {
		return Ot(this, Symbol.iterator, (e) => Et(this, e));
	},
	concat(...e) {
		return wt(this).concat(...e.map((e) => N(e) ? wt(e) : e));
	},
	entries() {
		return Ot(this, "entries", (e) => (e[1] = Et(this, e[1]), e));
	},
	every(e, t) {
		return jt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return jt(this, "filter", e, t, (e) => e.map((e) => Et(this, e)), arguments);
	},
	find(e, t) {
		return jt(this, "find", e, t, (e) => Et(this, e), arguments);
	},
	findIndex(e, t) {
		return jt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return jt(this, "findLast", e, t, (e) => Et(this, e), arguments);
	},
	findLastIndex(e, t) {
		return jt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return jt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Nt(this, "includes", e);
	},
	indexOf(...e) {
		return Nt(this, "indexOf", e);
	},
	join(e) {
		return wt(this).join(e);
	},
	lastIndexOf(...e) {
		return Nt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return jt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Pt(this, "pop");
	},
	push(...e) {
		return Pt(this, "push", e);
	},
	reduce(e, ...t) {
		return Mt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Mt(this, "reduceRight", e, t);
	},
	shift() {
		return Pt(this, "shift");
	},
	some(e, t) {
		return jt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Pt(this, "splice", e);
	},
	toReversed() {
		return wt(this).toReversed();
	},
	toSorted(e) {
		return wt(this).toSorted(e);
	},
	toSpliced(...e) {
		return wt(this).toSpliced(...e);
	},
	unshift(...e) {
		return Pt(this, "unshift", e);
	},
	values() {
		return Ot(this, "values", (e) => Et(this, e));
	}
};
function Ot(e, t, n) {
	let r = Tt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ dn(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => kt(a.next(), n), i !== At[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => kt(a._next(), n);
	}
	return a;
}
function kt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var At = Array.prototype;
function jt(e, t, n, r, i, a) {
	let o = Tt(e), s = o !== e && !/* @__PURE__ */ dn(e), c = o[t];
	if (c !== At[t]) {
		let t = c.apply(e, a);
		return s ? mn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Et(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Mt(e, t, n, r) {
	let i = Tt(e), a = i !== e && !/* @__PURE__ */ dn(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Et(e, t)), n.call(this, t, Et(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Et(e, c) : c;
}
function Nt(e, t, n) {
	let r = /* @__PURE__ */ W(e);
	U(r, "iterate", St);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ fn(n[0]) ? (n[0] = /* @__PURE__ */ W(n[0]), r[t](...n)) : i;
}
function Pt(e, t, n = []) {
	ft(), nt();
	let r = (/* @__PURE__ */ W(e))[t].apply(e, n);
	return rt(), pt(), r;
}
var Ft = /* @__PURE__ */ ae("__proto__,__v_isRef,__isVue"), It = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(R));
function Lt(e) {
	R(e) || (e = String(e));
	let t = /* @__PURE__ */ W(this);
	return U(t, "has", e), t.hasOwnProperty(e);
}
var Rt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? nn : tn : i ? en : $t).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = N(e);
		if (!r) {
			let e;
			if (a && (e = Dt[t])) return e;
			if (t === "hasOwnProperty") return Lt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ gn(e) ? e : n);
		if ((R(t) ? It.has(t) : Ft(t)) || (r || U(e, "get", t), i)) return o;
		if (/* @__PURE__ */ gn(o)) {
			let e = a && ge(t) ? o : o.value;
			return r && z(e) ? /* @__PURE__ */ sn(e) : e;
		}
		return z(o) ? r ? /* @__PURE__ */ sn(o) : /* @__PURE__ */ an(o) : o;
	}
}, zt = class extends Rt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = N(e) && ge(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ un(i);
			if (!/* @__PURE__ */ dn(n) && !/* @__PURE__ */ un(n) && (i = /* @__PURE__ */ W(i), n = /* @__PURE__ */ W(n)), !a && /* @__PURE__ */ gn(i) && !/* @__PURE__ */ gn(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : M(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ gn(e) ? e : r);
		return e === /* @__PURE__ */ W(r) && s && (o ? Te(n, i) && Ct(e, "set", t, n, i) : Ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = M(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return R(t) && It.has(t) || U(e, "has", t), n;
	}
	ownKeys(e) {
		return U(e, "iterate", N(e) ? "length" : bt), Reflect.ownKeys(e);
	}
}, Bt = class extends Rt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Vt = /* @__PURE__ */ new zt(), Ht = /* @__PURE__ */ new Bt(), Ut = /* @__PURE__ */ new zt(!0), Wt = (e) => e, Gt = (e) => Reflect.getPrototypeOf(e);
function Kt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ W(i), o = P(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Wt : t ? hn : mn;
		return !t && U(a, "iterate", c ? xt : bt), j(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function qt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Jt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ W(r), a = /* @__PURE__ */ W(n);
			e || (Te(n, a) && U(i, "get", n), U(i, "get", a));
			let { has: o } = Gt(i), s = t ? Wt : e ? hn : mn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && U(/* @__PURE__ */ W(t), "iterate", bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ W(n), i = /* @__PURE__ */ W(t);
			return e || (Te(t, i) && U(r, "has", t), U(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ W(a), s = t ? Wt : e ? hn : mn;
			return !e && U(o, "iterate", bt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return j(n, e ? {
		add: qt("add"),
		set: qt("set"),
		delete: qt("delete"),
		clear: qt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ W(this), r = Gt(n), i = /* @__PURE__ */ W(e), a = !t && !/* @__PURE__ */ dn(e) && !/* @__PURE__ */ un(e) ? i : e;
			return r.has.call(n, a) || Te(e, a) && r.has.call(n, e) || Te(i, a) && r.has.call(n, i) || (n.add(a), Ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ dn(n) || /* @__PURE__ */ un(n) || (n = /* @__PURE__ */ W(n));
			let r = /* @__PURE__ */ W(this), { has: i, get: a } = Gt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ W(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Te(n, s) && Ct(r, "set", e, n, s) : Ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ W(this), { has: n, get: r } = Gt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ W(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ W(this), t = e.size !== 0, n = e.clear();
			return t && Ct(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Kt(r, e, t);
	}), n;
}
function Yt(e, t) {
	let n = Jt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(M(n, i) && i in r ? n : r, i, a);
}
var Xt = { get: /* @__PURE__ */ Yt(!1, !1) }, Zt = { get: /* @__PURE__ */ Yt(!1, !0) }, Qt = { get: /* @__PURE__ */ Yt(!0, !1) }, $t = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap();
function rn(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	return /* @__PURE__ */ un(e) ? e : cn(e, !1, Vt, Xt, $t);
}
// @__NO_SIDE_EFFECTS__
function on(e) {
	return cn(e, !1, Ut, Zt, en);
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
	return cn(e, !0, Ht, Qt, tn);
}
function cn(e, t, n, r, i) {
	if (!z(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = rn(me(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
	return /* @__PURE__ */ un(e) ? /* @__PURE__ */ ln(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function un(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function dn(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function fn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ W(t) : e;
}
function pn(e) {
	return !M(e, "__v_skip") && Object.isExtensible(e) && De(e, "__v_skip", !0), e;
}
var mn = (e) => z(e) ? /* @__PURE__ */ an(e) : e, hn = (e) => z(e) ? /* @__PURE__ */ sn(e) : e;
// @__NO_SIDE_EFFECTS__
function gn(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function G(e) {
	return vn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function _n(e) {
	return vn(e, !0);
}
function vn(e, t) {
	return /* @__PURE__ */ gn(e) ? e : new yn(e, t);
}
var yn = class {
	constructor(e, t) {
		this.dep = new _t(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ W(e), this._value = t ? e : mn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ dn(e) || /* @__PURE__ */ un(e);
		e = n ? e : /* @__PURE__ */ W(e), Te(e, t) && (this._rawValue = e, this._value = n ? e : mn(e), this.dep.trigger());
	}
};
function K(e) {
	return /* @__PURE__ */ gn(e) ? e.value : e;
}
var bn = {
	get: (e, t, n) => t === "__v_raw" ? e : K(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ gn(i) && !/* @__PURE__ */ gn(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function xn(e) {
	return /* @__PURE__ */ ln(e) ? e : new Proxy(e, bn);
}
var Sn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new _t(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ht - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && H !== this) return tt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return st(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Cn(e, t, n = !1) {
	let r, i;
	return I(e) ? r = e : (r = e.get, i = e.set), new Sn(r, i, n);
}
var wn = {}, Tn = /* @__PURE__ */ new WeakMap(), En = void 0;
function Dn(e, t = !1, n = En) {
	if (n) {
		let t = Tn.get(n);
		t || Tn.set(n, t = []), t.push(e);
	}
}
function On(e, t, n = D) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ dn(e) || i === !1 || i === 0 ? kn(e, 1) : kn(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ gn(e) ? (d = () => e.value, m = /* @__PURE__ */ dn(e)) : /* @__PURE__ */ ln(e) ? (d = () => l(e), m = !0) : N(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ ln(e) || /* @__PURE__ */ dn(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ gn(e)) return e.value;
		if (/* @__PURE__ */ ln(e)) return l(e);
		if (I(e)) return c ? c(e, 2) : e();
	})) : d = I(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			ft();
			try {
				f();
			} finally {
				pt();
			}
		}
		let t = En;
		En = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			En = t;
		}
	} : O, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => kn(e(), t);
	}
	let g = Ye(), _ = () => {
		u.stop(), g && g.active && ce(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(wn) : wn, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Te(e, v[t])) : Te(n, v))) {
					let e = En;
					ft();
					try {
						f && f(), En = u;
						let e = [
							n,
							v === wn ? void 0 : h && v[0] === wn ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						En = e, pt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Ze(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Dn(e, !1, u), f = u.onStop = () => {
		let e = Tn.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Tn.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function kn(e, t = Infinity, n) {
	if (t <= 0 || !z(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ gn(e)) kn(e.value, t, n);
	else if (N(e)) for (let r = 0; r < e.length; r++) kn(e[r], t, n);
	else if (F(e) || P(e)) e.forEach((e) => {
		kn(e, t, n);
	});
	else if (he(e)) {
		for (let r in e) kn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && kn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function An(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Mn(e, t, n);
	}
}
function jn(e, t, n, r) {
	if (I(e)) {
		let i = An(e, t, n, r);
		return i && de(i) && i.catch((e) => {
			Mn(e, t, n);
		}), i;
	}
	if (N(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(jn(e[a], t, n, r));
		return i;
	}
}
function Mn(e, t, n, r = !0) {
	let i = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || D;
	if (t) {
		let r = t.parent, i = t.proxy, o = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, o) === !1) return;
			}
			r = r.parent;
		}
		if (a) {
			ft(), An(a, null, 10, [
				e,
				i,
				o
			]), pt();
			return;
		}
	}
	Nn(e, n, i, r, o);
}
function Nn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Pn = [], Fn = -1, In = [], Ln = null, Rn = 0, zn = /* @__PURE__ */ Promise.resolve(), Bn = null;
function Vn(e) {
	let t = Bn || zn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Hn(e) {
	let t = Fn + 1, n = Pn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Pn[r], a = Xn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Un(e) {
	if (!(e.flags & 1)) {
		let t = Xn(e), n = Pn[Pn.length - 1];
		!n || !(e.flags & 2) && t >= Xn(n) ? Pn.push(e) : Pn.splice(Hn(t), 0, e), e.flags |= 1, Wn();
	}
}
function Wn() {
	Bn ||= zn.then(Zn);
}
function Gn(e) {
	if (!N(e)) Ln && e.id === -1 ? Ln.splice(Rn + 1, 0, e) : e.flags & 1 || (In.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) In.push(e[t]);
	Wn();
}
function Kn(e, t, n, r = Fn + 1) {
	for (; r < Pn.length; r++) {
		let n = Pn[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Pn.splice(r, 1), r = e ? r - 1 : Fn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function qn(e, t, n = 0) {
	if (In.length) {
		let e = In, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < In.length; i++) {
				let a = In[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? In[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Xn(e) - Xn(t));
		if (In.length = r, Ln) {
			for (let e = 0; e < i.length; e++) Ln.push(i[e]);
			return;
		}
		for (Ln = i, Rn = 0; Rn < Ln.length; Rn++) {
			let e = Ln[Rn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Ln = null, Rn = 0;
	}
}
var Jn = !1;
function Yn(e, t) {
	if (Jn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(In);
	e(), Jn = !0;
	try {
		Kn(void 0, t), qn(void 0, n, t);
	} finally {
		Jn = !1;
	}
}
var Xn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Zn(e) {
	try {
		for (Fn = 0; Fn < Pn.length; Fn++) {
			let e = Pn[Fn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), An(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Fn < Pn.length; Fn++) {
			let e = Pn[Fn];
			e && (e.flags &= -2);
		}
		Fn = -1, Pn.length = 0, qn(e), Bn = null, (Pn.length || In.length) && Zn(e);
	}
}
var Qn = null, $n = null;
function er(e) {
	let t = Qn;
	return Qn = e, $n = e && e.type.__scopeId || null, t;
}
function tr(e, t = Qn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ui(-1);
		let i = er(t), a = zi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = zi.length; e > a; e--) Vi();
			er(i), r._d && Ui(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function q(e, t) {
	if (Qn === null) return e;
	let n = wa(Qn), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = D] = t[e];
		i && (I(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && kn(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function nr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (ft(), jn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), pt());
	}
}
function rr(e, t, n = !1) {
	let r = da();
	if (r || qr) {
		let i = qr ? qr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && I(t) ? t.call(r && r.proxy) : t;
	}
}
var ir = /* @__PURE__ */ Symbol.for("v-scx"), ar = () => rr(ir);
function or(e, t, n) {
	return sr(e, t, n);
}
function sr(e, t, n = D) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = j({}, n), c = t && r || !t && a !== "post", l;
	if (_a) {
		if (a === "sync") {
			let e = ar();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = O, e.resume = O, e.pause = O, e;
		}
	}
	let u = ua;
	s.call = (e, t, n) => jn(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Ci(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Un(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = On(e, t, s);
	return _a && (l ? l.push(f) : c && f()), f;
}
var cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ Symbol("_vte"), ur = (e) => e.__isTeleport, dr = (e) => e && (e.disabled || e.disabled === ""), fr = (e) => e && (e.defer || e.defer === ""), pr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, mr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, hr = (e, t) => {
	let n = e && e.to;
	return L(n) ? t ? t(n) : null : n;
}, gr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = dr(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = dr(e.props), r = e.target = hr(e.props, m), a = xr(r, e, h, p);
			r && (o !== "svg" && pr(r) ? o = "svg" : o !== "mathml" && mr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), br(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (cr.get(e) === t) {
					if (cr.delete(e), dr(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), br(e, !0);
					}
					x(e);
				}
			};
			cr.set(e, t), Ci(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), fr(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), br(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = cr.get(e);
			if (u) {
				u.flags |= 8, cr.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = dr(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || pr(p) ? o = "svg" : (o === "mathml" || mr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), ki(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : _r(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = hr(t.props, m);
				e && (t.target = e, _r(t, e, null, l, 0));
			} else g && _r(t, p, h, l, 1);
			br(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = dr(f), m = a || !p, h = cr.get(e);
		if (h && (h.flags |= 8, cr.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: _r,
	hydrate: vr
};
function _r(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !cr.has(e) && (!d || dr(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function vr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = hr(t.props, c), h = dr(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || xr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || xr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), br(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var yr = gr;
function br(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function xr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[lr] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Sr = /* @__PURE__ */ Symbol("_leaveCb");
function Cr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Li) {
			t = n;
			break;
		}
	}
	return t;
}
function wr(e) {
	if (!Nr(e)) return ur(e.type) && e.children ? Cr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && I(n.default)) return n.default();
	}
}
function Tr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Tr(ur(n.type) && wr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === J && N(e.children)) {
		let n = $r(e.children, !1);
		n && Tr(n, t);
	}
}
function Er(e) {
	if (e.component) return Er(e.component.subTree);
	if (e.type === J) {
		let t = N(e.children) && $r(e.children, !1);
		return t ? Er(t) : void 0;
	}
	if (e.type !== Li) return e;
}
function Dr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Or(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var kr = /* @__PURE__ */ new WeakMap();
function Ar(e, t, n, r, i = !1) {
	if (N(e)) {
		e.forEach((e, a) => Ar(e, t && (N(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Mr(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Ar(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? wa(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === D ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ W(d), p = d === D ? k : (e) => !Or(u, e) && M(f, e), m = (e, t) => !(t && Or(u, t));
	if (l != null && l !== c) {
		if (jr(t), L(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ gn(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (I(c)) An(c, s, 12, [o, u]);
	else {
		let t = L(c), r = /* @__PURE__ */ gn(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) N(n) && ce(n, a);
					else if (N(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), kr.delete(e);
				};
				t.id = -1, kr.set(e, t), Ci(t, n);
			} else jr(e), s();
		}
	}
}
function jr(e) {
	let t = kr.get(e);
	t && (t.flags |= 8, kr.delete(e));
}
Ae().requestIdleCallback, Ae().cancelIdleCallback;
var Mr = (e) => !!e.type.__asyncLoader, Nr = (e) => e.type.__isKeepAlive;
function Pr(e, t, n = ua, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ft();
			let i = ma(n), a = jn(t, n, e, r);
			return i(), pt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Fr = (e) => (t, n = ua) => {
	_a && e !== "sp" || Pr(e, (...e) => t(...e), n);
}, Ir = Fr("m"), Lr = Fr("bum"), Rr = /* @__PURE__ */ Symbol.for("v-ndc");
function zr(e, t, n, r) {
	let i, a = n && n[r], o = N(e);
	if (o || L(e)) {
		let n = o && /* @__PURE__ */ ln(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ dn(e), s = /* @__PURE__ */ un(e), e = Tt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? hn(mn(e[n])) : mn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (z(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var Br = (e) => e ? ga(e) ? wa(e) : Br(e.parent) : null, Vr = /* @__PURE__ */ j(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Br(e.parent),
	$root: (e) => Br(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Un(e.update);
	},
	$nextTick: (e) => e.n ||= Vn.bind(e.proxy),
	$watch: (e) => O
}), Hr = (e, t) => e !== D && !e.__isScriptSetup && M(e, t), Ur = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (Hr(r, t)) return o[t] = 1, r[t];
			else if (M(a, t)) return o[t] = 3, a[t];
			else if (n !== D && M(n, t)) return o[t] = 4, n[t];
			else o[t] = 0;
		}
		let l = Vr[t], u, d;
		if (l) return t === "$attrs" && U(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== D && M(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, M(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Hr(i, t) ? (i[t] = n, !0) : M(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || Hr(t, s) || M(a, s) || M(r, s) || M(Vr, s) || M(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? M(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Wr() {
	return {
		app: null,
		config: {
			isNativeTag: k,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Gr = 0;
function Kr(e, t) {
	return function(n, r = null) {
		I(n) || (n = j({}, n)), r != null && !z(r) && (r = null);
		let i = Wr(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Gr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ea,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && I(e.install) ? (a.add(e), e.install(c, ...t)) : I(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Xi(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, wa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (jn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = qr;
				qr = c;
				try {
					return e();
				} finally {
					qr = t;
				}
			}
		};
		return c;
	};
}
var qr = null, Jr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${be(t)}Modifiers`] || e[`${Se(t)}Modifiers`];
function Yr(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || D, i = n, a = t.startsWith("update:"), o = a && Jr(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => L(e) ? e.trim() : e)), o.number && (i = i.map(Oe)));
	let s, c = r[s = we(t)] || r[s = we(be(t))];
	!c && a && (c = r[s = we(Se(t))]), c && jn(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, jn(l, e, 6, i);
	}
}
function Xr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (N(a) ? a.forEach((e) => o[e] = null) : j(o, a), z(e) && r.set(e, o), o) : (z(e) && r.set(e, null), null);
}
function Zr(e, t) {
	return !e || !A(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), M(e, t[0].toLowerCase() + t.slice(1)) || M(e, Se(t)) || M(e, t));
}
function Qr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = er(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = ta(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = ta(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : ei(s);
		}
	} catch (t) {
		zi.length = 0, Mn(t, e, 1), _ = Xi(Li);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(se) && (v = ti(v, a)), y = $i(y, v, !1, !0));
	}
	return n.dirs && (y = $i(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Tr(ur(y.type) && wr(y) || y, n.transition), _ = y, er(g), _;
}
function $r(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ki(r)) {
			if (r.type !== Li || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ei = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || A(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ti = (e, t) => {
	let n = {};
	for (let r in e) se(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ni(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ri(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ii(o, r, n) && !Zr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ri(r, o, l) : !!o;
	return !1;
}
function ri(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!M(e, a) || ii(t, e, a) && !Zr(n, a)) return !0;
	}
	return !1;
}
function ii(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && z(r) && z(i) ? !Ue(r, i) : r !== i;
}
function ai({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var oi = {}, si = () => Object.create(oi), ci = (e) => Object.getPrototypeOf(e) === oi;
function li(e, t, n, r = !1) {
	let i = {}, a = si();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), di(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ on(i) : e.type.props ? i : a, e.attrs = a;
}
function ui(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ W(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Zr(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (M(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = be(o);
						i[t] = fi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		di(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (M(t, a) || (r = Se(a)) !== a && M(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = fi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && M(t, e) || (delete a[e], l = !0);
	}
	l && Ct(e.attrs, "set", "");
}
function di(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (_e(c)) continue;
		let l = t[c], u;
		i && M(i, u = be(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Zr(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ W(n), r = s || D;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = fi(i, t, s, r[s], e, !M(r, s));
		}
	}
	return o;
}
function fi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = M(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && I(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ma(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Se(n)) && (r = !0));
	}
	return r;
}
function pi(e, t, n = !1) {
	let r = t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [];
	if (!a) return z(e) && r.set(e, oe), oe;
	if (N(a)) for (let e = 0; e < a.length; e++) {
		let t = be(a[e]);
		mi(t) && (o[t] = D);
	}
	else if (a) for (let e in a) {
		let t = be(e);
		if (mi(t)) {
			let n = a[e], r = o[t] = N(n) || I(n) ? { type: n } : j({}, n), i = r.type, c = !1, l = !0;
			if (N(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = I(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = I(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || M(r, "default")) && s.push(t);
		}
	}
	let c = [o, s];
	return z(e) && r.set(e, c), c;
}
function mi(e) {
	return e[0] !== "$" && !_e(e);
}
var hi = (e) => e === "_" || e === "_ctx" || e === "$stable", gi = (e) => N(e) ? e.map(ta) : [ta(e)], _i = (e, t, n) => {
	if (t._n) return t;
	let r = tr((...e) => gi(t(...e)), n);
	return r._c = !1, r;
}, vi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (hi(n)) continue;
		let i = e[n];
		if (I(i)) t[n] = _i(n, i, r);
		else if (i != null) {
			let e = gi(i);
			t[n] = () => e;
		}
	}
}, yi = (e, t) => {
	let n = gi(t);
	e.slots.default = () => n;
}, bi = (e, t, n) => {
	for (let r in t) (n || !hi(r)) && (e[r] = t[r]);
}, xi = (e, t, n) => {
	let r = e.slots = si();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (bi(r, t, n), n && De(r, "_", e, !0)) : vi(t, r);
	} else t && yi(e, t);
}, Si = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = D;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : bi(i, t, n) : (a = !t.$stable, vi(t, i)), o = t;
	} else t && (yi(e, t), o = { default: 1 });
	if (a) for (let e in i) !hi(e) && o[e] == null && delete i[e];
}, Ci = Fi;
function wi(e) {
	return Ti(e);
}
function Ti(e, t) {
	let n = Ae();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = O, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !qi(e, t) && (r = ue(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === oe && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Ii:
				g(e, t, n, r);
				break;
			case Li:
				_(e, t, n, r);
				break;
			case Ri:
				e ?? v(t, n, r, o);
				break;
			case J:
				T(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? E(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, L);
		}
		u != null && i ? Ar(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Ar(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), te(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ee(e.children, f, null, i, s, Ei(e, c), l, d), _ && nr(e, null, i, "created"), C(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !_e(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && aa(p, i, e);
		}
		_ && nr(e, null, i, "beforeMount");
		let v = Oi(s, g);
		v && g.beforeEnter(f), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Ci(() => {
			try {
				p && aa(p, i, e), v && g.enter(f), _ && nr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, C = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Pi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				C(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ee = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? na(e[l]) : ta(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, te = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || D, m = t.props || D, h;
		if (n && Di(n, !1), (h = m.onVnodeBeforeUpdate) && aa(h, n, t, e), f && nr(t, e, n, "beforeUpdate"), n && Di(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Ei(t, i), o) : s || A(e, t, c, null, n, r, Ei(t, i), o, !1), l > 0) {
			if (l & 16) ne(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && ne(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Ci(() => {
			h && aa(h, n, t, e), f && nr(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ni(c), f = u && (c.type === J || !qi(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ne = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== D) for (let o in t) !_e(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (_e(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, T = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ee(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && ki(e, t, !0)) : A(e, t, n, f, a, o, c, l, u);
	}, E = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : re(t, n, r, i, a, o, c) : ie(e, t, c);
	}, re = (e, t, n, r, i, a, o) => {
		let s = e.component = la(e, r, i);
		if (Nr(e) && (s.ctx.renderer = L), va(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ae, o, a), !e.el) {
				let r = s.subTree = Xi(Li);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ae(s, e, t, n, i, a, o);
	}, ie = (e, t, n) => {
		let r = t.component = e.component;
		if (ni(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, k(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ae = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ji(e);
					if (n) {
						t && (t.el = c.el, k(e, t, o)), n.asyncDep.then(() => {
							Ci(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				Di(e, !1), t ? (t.el = c.el, k(e, t, o)) : t = c, n && Ee(n), (f = t.props && t.props.onVnodeBeforeUpdate) && aa(f, s, t, c), Di(e, !0);
				let p = Qr(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), ue(m), e, i, a), t.el = p.el, u === null && ai(e, p.el), r && Ci(r, i), (f = t.props && t.props.onVnodeUpdated) && Ci(() => aa(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Mr(t);
				if (Di(e, !1), l && Ee(l), !m && (o = c && c.onVnodeBeforeMount) && aa(o, d, t), Di(e, !0), s && z) {
					let t = () => {
						e.subTree = Qr(e), z(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Qr(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Ci(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ci(() => aa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Mr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ci(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ze(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Un(u), Di(e, !0), l();
	}, k = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ui(e, t.props, r, n), Si(e, t.children, n), ft(), Kn(e), pt();
	}, A = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				j(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				se(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && F(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? j(l, f, n, r, i, a, o, s, c) : F(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ee(f, n, r, i, a, o, s, c));
	}, se = (e, t, n, r, i, a, o, s, c) => {
		e ||= oe, t ||= oe;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? na(t[f]) : ta(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? F(e, i, a, !0, !1, d) : ee(t, n, r, i, a, o, s, c, d);
	}, j = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? na(t[l]) : ta(t[l]);
			if (qi(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? na(t[f]) : ta(t[f]);
			if (qi(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? na(t[l]) : ta(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) le(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? na(t[l]) : ta(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					le(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && qi(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? le(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let C = b ? Ai(S) : oe;
			for (_ = C.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ni(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== C[_] ? ce(d, n, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ce(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, L);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Ri) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[Sr] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Ci(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[Sr];
					s._isLeaving && s[Sr](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ft(), Ar(s, null, n, e, !0), pt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Mr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && aa(_, t, e), u & 6) P(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && nr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, L, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? F(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && F(c, t, n), r && M(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ci(() => {
			_ && aa(_, t, e), h && nr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, M = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			N(n, r);
			return;
		}
		if (t === Ri) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Er(e) : e, c = () => {
			o ? d(n) && N(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, N = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, P = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Mi(c), Mi(l), r && Ee(r), i.stop(), a ? (a.flags |= 8, le(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, le(o, e, t, n)), s && Ci(s, t), Ci(() => {
			e.isUnmounted = !0;
		}, t);
	}, F = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, ue = (e) => {
		if (e.shapeFlag & 6) return ue(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[lr];
		return n ? f(n) : t;
	}, I = (e, t, n) => {
		Yn(() => {
			e == null ? t._vnode && le(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ca());
	}, L = {
		p: h,
		um: le,
		m: ce,
		r: M,
		mt: re,
		mc: ee,
		pc: A,
		pbc: w,
		n: ue,
		o: e
	}, R, z;
	return t && ([R, z] = t(L)), {
		render: I,
		hydrate: R,
		createApp: Kr(I, R)
	};
}
function Ei({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Di({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Oi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ki(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (N(r) && N(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = na(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ki(t, a)), a.type === Ii && (a.patchFlag === -1 && (a = i[e] = na(a)), a.el = t.el), a.type === Li && !a.el && (a.el = t.el);
	}
}
function Ai(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function ji(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ji(t);
}
function Mi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ni(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ni(t.subTree) : null;
}
var Pi = (e) => e.__isSuspense;
function Fi(e, t) {
	t && t.pendingBranch ? N(e) ? t.effects.push(...e) : t.effects.push(e) : Gn(e);
}
var J = /* @__PURE__ */ Symbol.for("v-fgt"), Ii = /* @__PURE__ */ Symbol.for("v-txt"), Li = /* @__PURE__ */ Symbol.for("v-cmt"), Ri = /* @__PURE__ */ Symbol.for("v-stc"), zi = [], Bi = null;
function Y(e = !1) {
	zi.push(Bi = e ? null : []);
}
function Vi() {
	zi.pop(), Bi = zi[zi.length - 1] || null;
}
var Hi = 1;
function Ui(e, t = !1) {
	Hi += e, e < 0 && Bi && t && (Bi.hasOnce = !0);
}
function Wi(e) {
	return e.dynamicChildren = Hi > 0 ? Bi || oe : null, Vi(), Hi > 0 && Bi && Bi.push(e), e;
}
function X(e, t, n, r, i, a) {
	return Wi(Z(e, t, n, r, i, a, !0));
}
function Gi(e, t, n, r, i) {
	return Wi(Xi(e, t, n, r, i, !0));
}
function Ki(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function qi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ji = ({ key: e }) => e ?? null, Yi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : L(e) || /* @__PURE__ */ gn(e) || I(e) ? {
	i: Qn,
	r: e,
	k: t,
	f: !!n
} : e);
function Z(e, t = null, n = null, r = 0, i = null, a = e === J ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ji(t),
		ref: t && Yi(t),
		scopeId: $n,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: Qn
	};
	return s ? (ra(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= L(n) ? 8 : 16), Hi > 0 && !o && Bi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Bi.push(c), c;
}
var Xi = Zi;
function Zi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Rr || (e = Li), Ki(e)) {
		let r = $i(e, t, !0);
		return n && ra(r, n), Hi > 0 && !a && Bi && (r.shapeFlag & 6 ? Bi[Bi.indexOf(e)] = r : Bi.push(r)), r.patchFlag = -2, r;
	}
	if (Ta(e) && (e = e.__vccOpts), t) {
		t = Qi(t);
		let { class: e, style: n } = t;
		e && !L(e) && (t.class = Ie(e)), z(n) && (/* @__PURE__ */ fn(n) && !N(n) && (n = j({}, n)), t.style = je(n));
	}
	let o = L(e) ? 1 : Pi(e) ? 128 : ur(e) ? 64 : z(e) ? 4 : I(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Qi(e) {
	return e ? /* @__PURE__ */ fn(e) || ci(e) ? j({}, e) : e : null;
}
function $i(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ia(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ji(l),
		ref: t && t.ref ? n && a ? N(a) ? a.concat(Yi(t)) : [a, Yi(t)] : Yi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== J ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && $i(e.ssContent),
		ssFallback: e.ssFallback && $i(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Tr(u, c.clone(u)), u;
}
function ea(e = " ", t = 0) {
	return Xi(Ii, null, e, t);
}
function Q(e = "", t = !1) {
	return t ? (Y(), Gi(Li, null, e)) : Xi(Li, null, e);
}
function ta(e) {
	return e == null || typeof e == "boolean" ? Xi(Li) : N(e) ? Xi(J, null, e.slice()) : Ki(e) ? na(e) : Xi(Ii, null, String(e));
}
function na(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : $i(e);
}
function ra(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (N(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ra(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ci(t) ? t._ctx = Qn : r === 3 && Qn && (Qn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (I(t)) {
		if (r & 65) {
			ra(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Qn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [ea(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ia(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ie([t.class, r.class]));
		else if (e === "style") t.style = je([t.style, r.style]);
		else if (A(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(N(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !se(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function aa(e, t, n, r = null) {
	jn(e, t, 7, [n, r]);
}
var oa = Wr(), sa = 0;
function ca() {
	return sa;
}
function la(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || oa, a = {
		uid: sa++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Je(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: pi(r, i),
		emitsOptions: Xr(r, i),
		emit: null,
		emitted: null,
		propsDefaults: D,
		inheritAttrs: r.inheritAttrs,
		ctx: D,
		data: D,
		props: D,
		attrs: D,
		slots: D,
		refs: D,
		setupState: D,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Yr.bind(null, a), e.ce && e.ce(a), a;
}
var ua = null, da = () => ua || Qn, fa, pa;
{
	let e = Ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	fa = t("__VUE_INSTANCE_SETTERS__", (e) => ua = e), pa = t("__VUE_SSR_SETTERS__", (e) => _a = e);
}
var ma = (e) => {
	let t = ua;
	return fa(e), e.scope.on(), () => {
		e.scope.off(), fa(t);
	};
}, ha = () => {
	ua && ua.scope.off(), fa(null);
};
function ga(e) {
	return e.vnode.shapeFlag & 4;
}
var _a = !1;
function va(e, t = !1, n = !1) {
	t && pa(t);
	let { props: r, children: i } = e.vnode, a = ga(e);
	li(e, r, a, t), xi(e, i, n || t);
	let o = a ? ya(e, t) : void 0;
	return t && pa(!1), o;
}
function ya(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ur);
	let { setup: r } = n;
	if (r) {
		ft();
		let n = e.setupContext = r.length > 1 ? Ca(e) : null, i = ma(e), a = An(r, e, 0, [e.props, n]), o = de(a);
		if (pt(), i(), (o || e.sp) && !Mr(e) && Dr(e), o) {
			if (a.then(ha, ha), t) return a.then((n) => {
				pa(!0);
				try {
					ba(e, n, t);
				} finally {
					pa(!1);
				}
			}).catch((t) => {
				Mn(t, e, 0);
			});
			e.asyncDep = a;
		} else ba(e, a, t);
	} else xa(e, t);
}
function ba(e, t, n) {
	I(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : z(t) && (e.setupState = xn(t)), xa(e, n);
}
function xa(e, t, n) {
	let r = e.type;
	e.render ||= r.render || O;
}
var Sa = { get(e, t) {
	return U(e, "get", ""), e[t];
} };
function Ca(e) {
	return {
		attrs: new Proxy(e.attrs, Sa),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function wa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(xn(pn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Vr) return Vr[n](e);
		},
		has(e, t) {
			return t in e || t in Vr;
		}
	}) : e.proxy;
}
function Ta(e) {
	return I(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Cn(e, t, _a), Ea = "3.5.44", Da = void 0, Oa = typeof window < "u" && window.trustedTypes;
if (Oa) try {
	Da = /* @__PURE__ */ Oa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ka = Da ? (e) => Da.createHTML(e) : (e) => e, Aa = "http://www.w3.org/2000/svg", ja = "http://www.w3.org/1998/Math/MathML", Ma = typeof document < "u" ? document : null, Na = Ma && /* @__PURE__ */ Ma.createElement("template"), Pa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Ma.createElementNS(Aa, e) : t === "mathml" ? Ma.createElementNS(ja, e) : n ? Ma.createElement(e, { is: n }) : Ma.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Ma.createTextNode(e),
	createComment: (e) => Ma.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Ma.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Na.innerHTML = ka(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Na.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Fa = /* @__PURE__ */ Symbol("_vtc");
function Ia(e, t, n) {
	let r = e[Fa];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var La = /* @__PURE__ */ Symbol("_vod"), Ra = /* @__PURE__ */ Symbol("_vsh"), za = /* @__PURE__ */ Symbol(""), Ba = /(?:^|;)\s*display\s*:/;
function Va(e, t, n) {
	let r = e.style, i = L(n), a = !1;
	if (n && !i) {
		if (t) {
			if (L(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ua(r, t, "");
			}
			else for (let e in t) n[e] ?? Ua(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ua(r, i, "") : qa(e, i, !L(t) && t ? t[i] : void 0, o) || Ua(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[za];
			e && (n += ";" + e), r.cssText = n, a = Ba.test(n);
		}
	} else t && e.removeAttribute("style");
	La in e && (i && t === n || (e[La] = a ? r.display : ""), e[Ra] && (r.display = "none"));
}
var Ha = /\s*!important$/;
function Ua(e, t, n) {
	if (N(n)) n.forEach((n) => Ua(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ha.test(n) ? e.setProperty(t, n.replace(Ha, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ka(e, t);
		Ha.test(n) ? e.setProperty(Se(r), n.replace(Ha, ""), "important") : e[r] = n;
	}
}
var Wa = [
	"Webkit",
	"Moz",
	"ms"
], Ga = {};
function Ka(e, t) {
	let n = Ga[t];
	if (n) return n;
	let r = be(t);
	if (r !== "filter" && r in e) return Ga[t] = r;
	r = Ce(r);
	for (let n = 0; n < Wa.length; n++) {
		let i = Wa[n] + r;
		if (i in e) return Ga[t] = i;
	}
	return t;
}
function qa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && L(r) && n === r;
}
var Ja = "http://www.w3.org/1999/xlink";
function Ya(e, t, n, r, i, a = Le(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ja, t.slice(6, t.length)) : e.setAttributeNS(Ja, t, n) : n == null || a && !Re(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : R(n) ? String(n) : n);
}
function Xa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ka(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Re(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Za(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Qa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var $a = /* @__PURE__ */ Symbol("_vei");
function eo(e, t, n, r, i = null) {
	let a = e[$a] || (e[$a] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = ro(t);
		r ? Za(e, n, a[t] = so(r, i), s) : o && (Qa(e, n, o, s), a[t] = void 0);
	}
}
var to = /(Once|Passive|Capture)$/, no = /^on:?(?:Once|Passive|Capture)$/;
function ro(e) {
	let t, n;
	for (; (n = e.match(to)) && !no.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Se(e.slice(2)), t];
}
var io = 0, ao = /* @__PURE__ */ Promise.resolve(), oo = () => io ||= (ao.then(() => io = 0), Date.now());
function so(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (N(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && jn(e, t, 5, a);
			}
		} else jn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = oo(), n;
}
var co = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, lo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Ia(e, r, o) : t === "style" ? Va(e, n, r) : A(t) ? se(t) || eo(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : uo(e, t, r, o)) ? (Xa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ya(e, t, r, o, a, t !== "value")) : e._isVueCE && (fo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !L(r))) ? Xa(e, be(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ya(e, t, r, o));
};
function uo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && co(t) && I(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return co(t) && L(n) ? !1 : t in e;
}
function fo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = be(t);
	return Array.isArray(n) ? n.some((e) => be(e) === r) : Object.keys(n).some((e) => be(e) === r);
}
var po = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return N(t) ? (e) => Ee(t, e) : t;
};
function mo(e) {
	e.target.composing = !0;
}
function ho(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var go = /* @__PURE__ */ Symbol("_assign"), _o = /* @__PURE__ */ Symbol("_initialValue");
function vo(e, t, n) {
	return t && (e = e.trim()), n && (e = Oe(e)), e;
}
var yo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[_o] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[_o] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[go] = po(i);
		let a = r || i.props && i.props.type === "number";
		Za(e, t ? "change" : "input", (t) => {
			t.target.composing || e[go](vo(e.value, n, a));
		}), (n || a) && Za(e, "change", () => {
			e.value = vo(e.value, n, a);
		}), t || (Za(e, "compositionstart", mo), Za(e, "compositionend", ho), Za(e, "change", ho));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[_o];
		delete e[_o], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[go](vo(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[go] = po(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Oe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, bo = {
	deep: !0,
	created(e, t, n) {
		e[go] = po(n), Za(e, "change", () => {
			let t = e._modelValue, n = Eo(e), r = e.checked, i = e[go];
			if (N(t)) {
				let e = We(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (F(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Do(e, r));
		});
	},
	mounted: xo,
	beforeUpdate(e, t, n) {
		e[go] = po(n), xo(e, t, n);
	}
};
function xo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (N(t)) i = We(t, r.props.value) > -1;
	else if (F(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ue(t, Do(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var So = {
	created(e, { value: t }, n) {
		e.checked = Ue(t, n.props.value), e[go] = po(n), Za(e, "change", () => {
			e[go](Eo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[go] = po(r), t !== n && (e.checked = Ue(t, r.props.value));
	}
}, Co = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Za(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? Oe(Eo(e)) : Eo(e)), r = e.multiple, i = r ? F(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? N(i) ? t.slice() : t : i];
			try {
				e[go](i);
			} finally {
				Vn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[go] = po(r);
	},
	mounted(e, { value: t }) {
		To(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[go] = po(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && wo(t, n[1], n[0]) || To(e, t);
	}
};
function wo(e, t, n) {
	if (!n || N(e)) return Ue(e, t);
	if (F(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function To(e, t) {
	let n = e.multiple, r = N(t);
	if (!n || r || F(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Eo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : We(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ue(Eo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Eo(e) {
	return "_value" in e ? e._value : e.value;
}
function Do(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Oo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ko = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => Oo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ao = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ko[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, jo = /* @__PURE__ */ j({ patchProp: lo }, Pa), Mo;
function No() {
	return Mo ||= wi(jo);
}
var Po = ((...e) => {
	let t = No().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Io(e);
		if (!r) return;
		let i = t._component;
		I(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Fo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Fo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Io(e) {
	return L(e) ? document.querySelector(e) : e;
}
// src/catalogue/ResourceCard.vue
var Lo = ["aria-busy"], Ro = [
	"title",
	"aria-label",
	"disabled"
], zo = ["src", "alt"], Bo = [
	"href",
	"title",
	"aria-label"
], Vo = ["src", "alt"], Ho = { class: "card-actions" }, Uo = [
	"href",
	"title",
	"aria-label"
], Wo = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled"
], Go = [
	"title",
	"aria-label",
	"disabled"
], Ko = [
	"title",
	"aria-label",
	"disabled"
], qo = [
	"title",
	"aria-label",
	"disabled"
], Jo = [
	"title",
	"aria-label",
	"disabled"
], Yo = [
	"title",
	"aria-label",
	"disabled"
], Xo = { class: "card-title" }, Zo = { key: 0 }, Qo = { class: "resource-edit-actions" }, $o = ["disabled"], es = ["disabled"], ts = { class: "meta" }, ns = {
	key: 0,
	class: "tag submission"
}, rs = {
	key: 1,
	class: "tag submission"
}, is = { class: "tag" }, as = { class: "tag level" }, os = ["title"], ss = ["title"], cs = {
	key: 3,
	class: "tag format"
}, ls = {
	key: 4,
	class: "tag application"
}, us = {
	key: 5,
	class: "tag flash"
}, ds = ["title"], fs = {
	key: 4,
	class: "health"
}, ps = ["aria-label"], ms = [
	"href",
	"title",
	"aria-label"
], hs = {
	key: 6,
	class: "note submission-by"
}, gs = { class: "card-foot" }, _s = ["aria-label"], vs = { class: "rating-label sr-only" }, ys = { class: "stars" }, bs = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"onClick"
], xs = ["title"], Ss = ["role"], Cs = {
	__name: "ResourceCard",
	props: {
		game: Object,
		context: Object,
		onAction: Function
	},
	setup(r) {
		let o = r, u = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(""), f = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(!1), v = /* @__PURE__ */ G(!1), x = /* @__PURE__ */ G({
			title: "",
			notes: "",
			url: "",
			area: "",
			language: ""
		}), S = $(() => o.context.backendMode === "remote" && ["teacher-link", "teacher-package"].includes(o.game.provider) && !!o.game.external_id && (o.context.isTeacher && o.game.owned === !0 || o.context.isAdmin)), C = $(() => o.game.provider === "teacher-link");
		function ee() {
			let e = Array.isArray(o.game.language) ? o.game.language[0] || "" : o.game.language || "";
			x.value = {
				title: o.game.title || "",
				notes: o.game.notes || "",
				url: o.game.url || "",
				area: o.game.area || "",
				language: e
			}, d.value = "", f.value = !1, v.value = !0;
		}
		async function te() {
			let e = {
				...x.value,
				title: x.value.title.trim(),
				url: x.value.url.trim()
			};
			!e.title || C.value && !P(e.url) ? (f.value = !0, d.value = "resource_invalid") : (await R("edit", {
				resource: {
					provider: o.game.provider,
					external_id: o.game.external_id
				},
				fields: e
			}), f.value || (v.value = !1, d.value = "resource_saved"));
		}
		function w() {
			window.confirm(n("resource_delete_confirm", T.value)) && R("delete", { resource: {
				provider: o.game.provider,
				external_id: o.game.external_id
			} });
		}
		let ne = $(() => s(o.game)), T = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.title_ca : e === "en" ? o.game.title_en : "") || o.game.title || n("no_title");
		}), E = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.notes_ca : e === "en" ? o.game.notes_en : "") || o.game.notes || n("no_notes");
		}), re = $(() => !!(o.game.notes || o.game.notes_ca || o.game.notes_en)), ie = $(() => o.context.favorites.has(ne.value)), ae = $(() => o.context.userRatings.get(ne.value) || 0), D = $(() => o.context.ratingSummary.get(ne.value)), oe = $(() => o.context.brokenSummary.get(ne.value)), O = $(() => o.context.userReports.has(ne.value)), k = $(() => o.context.backendMode === "remote"), A = $(() => o.context.reportByUrl.get(l(o.game.url))), se = $(() => A.value ? A.value.ok ? "" : n(A.value.severity === "warning" ? "link_warn" : "link_error", A.value.error || `HTTP ${A.value.httpStatus || "error"}`) : o.context.isAdmin ? n("not_checked") : ""), j = $(() => (o.context, (o.game.levels || (o.game.level ? [o.game.level] : [n("no_level")])).map(i))), ce = $(() => m.value || le.value === p), le = $(() => P(o.game.image) || p), M = $(() => o.game.provider === "teacher-package"), N = $(() => M.value ? b(o.game.url) : P(o.game.url));
		function P(e) {
			return _(e, window.location.href);
		}
		let F = $(() => {
			if (!N.value) return "";
			if (!o.game.flash) return N.value;
			let e = new URL("/flash.html", window.location.origin);
			return e.searchParams.set("url", N.value), e.searchParams.set("title", o.game.title || ""), e.href;
		}), ue = $(() => {
			o.context;
			let e = t() === "va" ? "ca" : t();
			return (o.game.downloads || []).map((t) => ({
				name: t.name,
				url: P(t.url),
				label: t.labels?.[e] || t.labels?.es || t.name
			})).filter((e) => e.url);
		}), I = $(() => o.game.flash || o.game.provider === "teacher-package" || [
			"jclic",
			"llibres",
			"educrea"
		].includes(o.game.format));
		function L() {
			N.value && (M.value ? y(N.value, o.game.title, "package") : o.game.flash ? h(N.value, o.game.title) : o.game.format === "jclic" ? g(N.value, o.game.title) : y(N.value, o.game.title, o.game.format === "llibres" ? "book" : "educrea"));
		}
		async function R(e, t) {
			if (u.value || o.context.sessionChanging || ["hide", "unhide"].includes(e) && !o.context.isAdmin) return;
			let r = e === "report" ? o.context.isAdmin ? "report_broken_confirm_admin" : "report_broken_confirm" : e === "hide" ? "admin_hide_confirm" : e === "unhide" ? "admin_unhide_confirm" : null;
			if (!r || window.confirm(n(r, T.value))) {
				u.value = !0, d.value = "", f.value = !1;
				try {
					await o.onAction(e, ne.value, t, o.context.epoch), e === "report" && (d.value = "report_broken_feedback");
				} catch (e) {
					f.value = !0, d.value = e?.detail === "gemini_chat_not_resource" ? "link_gemini_chat" : "catalogue_action_error";
				} finally {
					u.value = !1;
				}
			}
		}
		return (t, i) => (Y(), X("article", {
			class: Ie(["card", {
				submission: r.game._isSubmission,
				broken: A.value && !A.value.ok
			}]),
			"aria-busy": u.value
		}, [
			I.value ? (Y(), X("button", {
				key: 0,
				type: "button",
				class: "card-image-link",
				title: K(n)(r.game.flash ? "play_ruffle" : "open_game"),
				"aria-label": K(n)(r.game.flash ? "play_ruffle" : "open_game"),
				disabled: !N.value,
				onClick: L
			}, [Z("img", {
				class: Ie(["card-image", { placeholder: ce.value }]),
				src: m.value ? K(p) : le.value,
				alt: r.game.title || K(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: i[0] ||= (e) => m.value = !0
			}, null, 42, zo)], 8, Ro)) : (Y(), X("a", {
				key: 1,
				class: "card-image-link",
				href: N.value || void 0,
				target: "_blank",
				rel: "noreferrer noopener",
				title: K(n)("open_game"),
				"aria-label": K(n)("open_game")
			}, [Z("img", {
				class: Ie(["card-image", { placeholder: ce.value }]),
				src: m.value ? K(p) : le.value,
				alt: r.game.title || K(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: i[1] ||= (e) => m.value = !0
			}, null, 42, Vo)], 8, Bo)),
			Z("div", Ho, [
				F.value ? (Y(), X("a", {
					key: 0,
					class: "activity-link",
					href: F.value,
					target: "_blank",
					rel: "noreferrer noopener",
					title: K(n)("activity_link"),
					"aria-label": K(n)("activity_link")
				}, [...i[10] ||= [Z("svg", {
					"aria-hidden": "true",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, [Z("path", { d: "M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3l-1.7 1.7" }), Z("path", { d: "M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21l1.7-1.7" })], -1)]], 8, Uo)) : Q("", !0),
				Z("button", {
					type: "button",
					class: Ie(["fav-btn", { active: ie.value }]),
					title: K(n)(ie.value ? "favorite_remove" : "favorite_add"),
					"aria-label": K(n)(ie.value ? "favorite_remove" : "favorite_add"),
					"aria-pressed": ie.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: i[2] ||= (e) => R("favorite")
				}, "❤", 10, Wo),
				k.value ? (Y(), X("button", {
					key: 1,
					type: "button",
					class: Ie(["report-btn", { active: O.value }]),
					title: K(n)(O.value ? "report_broken_active" : "report_broken"),
					"aria-label": K(n)(O.value ? "report_broken_active" : "report_broken"),
					disabled: r.context.sessionChanging || u.value || O.value,
					onClick: i[3] ||= (e) => R("report")
				}, "⚠", 10, Go)) : Q("", !0),
				k.value && r.context.isAdmin ? (Y(), X("button", {
					key: 2,
					type: "button",
					class: "admin-hide-btn",
					title: K(n)("admin_hide_resource"),
					"aria-label": K(n)("admin_hide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: i[4] ||= (e) => R("hide")
				}, "×", 8, Ko)) : Q("", !0),
				k.value && r.context.isAdmin && oe.value?.adminReported ? (Y(), X("button", {
					key: 3,
					type: "button",
					class: "admin-unhide-btn",
					title: K(n)("admin_unhide_resource"),
					"aria-label": K(n)("admin_unhide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: i[5] ||= (e) => R("unhide")
				}, "↩", 8, qo)) : Q("", !0),
				S.value ? (Y(), X("button", {
					key: 4,
					type: "button",
					class: "owner-edit-btn",
					title: K(n)("resource_edit"),
					"aria-label": K(n)("resource_edit"),
					disabled: r.context.sessionChanging || u.value,
					onClick: ee
				}, "✎", 8, Jo)) : Q("", !0),
				S.value ? (Y(), X("button", {
					key: 5,
					type: "button",
					class: "owner-delete-btn",
					title: K(n)("resource_delete"),
					"aria-label": K(n)("resource_delete"),
					disabled: r.context.sessionChanging || u.value,
					onClick: w
				}, "🗑", 8, Yo)) : Q("", !0)
			]),
			Z("h3", Xo, B(T.value), 1),
			v.value ? (Y(), X("form", {
				key: 2,
				class: "resource-edit",
				onSubmit: Ao(te, ["prevent"])
			}, [
				Z("label", null, [Z("span", null, B(K(n)("submit_field_title")), 1), q(Z("input", {
					"onUpdate:modelValue": i[6] ||= (e) => x.value.title = e,
					class: "resource-edit-title",
					required: "",
					maxlength: "200"
				}, null, 512), [[yo, x.value.title]])]),
				C.value ? (Y(), X("label", Zo, [Z("span", null, B(K(n)("submit_field_url")), 1), q(Z("input", {
					"onUpdate:modelValue": i[7] ||= (e) => x.value.url = e,
					class: "resource-edit-url",
					type: "url",
					required: "",
					maxlength: "2048"
				}, null, 512), [[yo, x.value.url]])])) : Q("", !0),
				Z("label", null, [Z("span", null, B(K(n)("submit_field_notes")), 1), q(Z("textarea", {
					"onUpdate:modelValue": i[8] ||= (e) => x.value.notes = e,
					class: "resource-edit-notes",
					rows: "3",
					maxlength: "2000"
				}, null, 512), [[yo, x.value.notes]])]),
				Z("div", Qo, [Z("button", {
					type: "submit",
					class: "btn-auth",
					disabled: u.value
				}, B(K(n)("resource_save")), 9, $o), Z("button", {
					type: "button",
					class: "btn-auth secondary",
					disabled: u.value,
					onClick: i[9] ||= (e) => v.value = !1
				}, B(K(n)("resource_cancel")), 9, es)])
			], 32)) : Q("", !0),
			Z("div", ts, [
				r.game._isSubmission ? (Y(), X("span", ns, B(K(n)("submission_badge")), 1)) : Q("", !0),
				r.game.provider === "teacher-package" || r.game.provider === "teacher-link" ? (Y(), X("span", rs, B(K(n)("teacher_publication")), 1)) : Q("", !0),
				Z("span", is, B(K(e)(r.game.area || "General")), 1),
				Z("span", as, B(j.value[0]), 1),
				j.value.length > 1 ? (Y(), X("span", {
					key: 2,
					class: "tag more",
					title: j.value.slice(1).join(", ")
				}, "+" + B(j.value.length - 1), 9, os)) : Q("", !0),
				Z("span", {
					class: "tag lang",
					title: K(c)(r.game) || K(n)("catalogue_no_language")
				}, B(K(c)(r.game) || K(n)("catalogue_no_language")), 9, ss),
				[
					"jclic",
					"h5p",
					"eduhoot",
					"scorm",
					"llibres",
					"educrea"
				].includes(r.game.format) || r.game.provider === "teacher-package" && r.game.format ? (Y(), X("span", cs, B(r.game.format.toUpperCase()), 1)) : Q("", !0),
				K(a)(r.game) ? (Y(), X("span", ls, B(K(a)(r.game)), 1)) : Q("", !0),
				r.game.flash ? (Y(), X("span", us, "Flash")) : Q("", !0)
			]),
			re.value ? (Y(), X("p", {
				key: 3,
				class: "note",
				title: E.value
			}, B(E.value), 9, ds)) : Q("", !0),
			se.value ? (Y(), X("p", fs, B(se.value), 1)) : Q("", !0),
			ue.value.length ? (Y(), X("ul", {
				key: 5,
				class: "downloads",
				"aria-label": K(n)("download_formats")
			}, [(Y(!0), X(J, null, zr(ue.value, (e) => (Y(), X("li", { key: e.name }, [Z("a", {
				href: e.url,
				download: "",
				title: K(n)("download_format", e.label),
				"aria-label": K(n)("download_format", e.label)
			}, B(e.label), 9, ms)]))), 128))], 8, ps)) : Q("", !0),
			r.game._isSubmission && r.game._submittedBy ? (Y(), X("p", hs, B(K(n)("submission_by", r.game._submittedBy)), 1)) : Q("", !0),
			Z("div", gs, [Z("div", {
				class: "rating",
				role: "group",
				"aria-label": K(n)("rating_group_label")
			}, [
				Z("span", vs, B(K(n)("rating_label")), 1),
				Z("div", ys, [(Y(), X(J, null, zr(5, (e) => Z("button", {
					key: e,
					class: Ie(["star-btn", { active: e <= ae.value }]),
					type: "button",
					title: K(n)("rating_set", e),
					"aria-label": K(n)("rating_set", e),
					"aria-pressed": e <= ae.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: (t) => R("rating", e)
				}, "★", 10, bs)), 64))]),
				k.value && D.value?.count ? (Y(), X("span", {
					key: 0,
					class: "rating-summary",
					title: K(n)("rating_avg", D.value.avg.toFixed(1), D.value.count)
				}, [ea(B(D.value.avg.toFixed(1)) + " ", 1), Z("small", null, "(" + B(D.value.count) + ")", 1)], 8, xs)) : Q("", !0)
			], 8, _s)]),
			d.value ? (Y(), X("p", {
				key: 7,
				class: "report-feedback",
				role: f.value ? "alert" : "status"
			}, B(K(n)(d.value)), 9, Ss)) : Q("", !0)
		], 10, Lo));
	}
}, ws = { class: "filter-search" }, Ts = { class: "sr-only" }, Es = ["placeholder"], Ds = { class: "filter-bar" }, Os = ["aria-expanded"], ks = {
	key: 0,
	class: "filters-count"
}, As = { class: "filter-selects" }, js = ["id", "onUpdate:modelValue"], Ms = { value: "" }, Ns = ["value"], Ps = ["aria-label", "title"], Fs = { value: "" }, Is = { value: "recent" }, Ls = { key: 0 }, Rs = { value: 0 }, zs = ["value"], Bs = { class: "filter-checks" }, Vs = { class: "check-wrap" }, Hs = { class: "check-wrap" }, Us = {
	key: 0,
	id: "mineOnlyLabel",
	class: "check-wrap"
}, Ws = {
	key: 1,
	id: "brokenOnlyLabel",
	class: "check-wrap"
}, Gs = {
	key: 2,
	id: "reportedOnlyLabel",
	class: "check-wrap"
}, Ks = { class: "results-head" }, qs = { id: "resultCount" }, Js = {
	key: 0,
	role: "alert"
}, Ys = {
	key: 1,
	role: "status"
}, Xs = ["aria-busy"], Zs = { class: "load-more-wrap" }, Qs = {
	key: 2,
	id: "emptyState",
	class: "empty"
}, $s = {
	__name: "Catalogue",
	props: { onAction: Function },
	setup(a, { expose: c }) {
		let l = /* @__PURE__ */ _n({
			games: [],
			favorites: /* @__PURE__ */ new Set(),
			userRatings: /* @__PURE__ */ new Map(),
			ratingSummary: /* @__PURE__ */ new Map(),
			userReports: /* @__PURE__ */ new Set(),
			brokenSummary: /* @__PURE__ */ new Map(),
			reportByUrl: /* @__PURE__ */ new Map(),
			backendMode: "local",
			isAdmin: !1,
			isTeacher: !1,
			epoch: 0,
			loading: !0
		}), p = new URLSearchParams(location.search), m = /* @__PURE__ */ an({
			term: p.get("q") || "",
			selectedLevel: p.get("level") || "",
			selectedLanguage: p.get("lang") || "",
			selectedArea: p.get("area") || "",
			selectedFormat: p.get("format") || "",
			sort: p.get("sort") === "recent" ? "recent" : "",
			minRating: Number(p.get("rating")) || 0,
			onlyFavorites: p.get("fav") === "1",
			onlySubmissions: p.get("submissions") === "1",
			onlyMine: p.get("mine") === "1",
			onlyBroken: !1,
			onlyReported: !1
		}), h = /* @__PURE__ */ G(48), g = $(() => [
			"selectedLevel",
			"selectedLanguage",
			"selectedArea",
			"selectedFormat",
			"sort",
			"minRating",
			"onlyFavorites",
			"onlySubmissions",
			"onlyMine",
			"onlyBroken",
			"onlyReported"
		].filter((e) => m[e]).length), _ = /* @__PURE__ */ G(g.value > 0);
		function v() {
			Object.assign(m, {
				selectedLevel: "",
				selectedLanguage: "",
				selectedArea: "",
				selectedFormat: "",
				sort: "",
				minRating: 0,
				onlyFavorites: !1,
				onlySubmissions: !1,
				onlyMine: !1,
				onlyBroken: !1,
				onlyReported: !1
			});
		}
		let y = $(() => o(l.value.games, {
			...m,
			onlyMine: m.onlyMine && l.value.isTeacher
		}, l.value)), b = $(() => y.value.slice(0, h.value)), x = $(() => ({
			level: d(l.value.games),
			language: u(l.value.games),
			area: f(l.value.games, "area"),
			format: f(l.value.games, "format")
		}));
		function S(e) {
			l.value = {
				...e,
				language: t()
			}, e.isAdmin || (m.onlyBroken = !1, m.onlyReported = !1);
		}
		function C() {
			let e = new URLSearchParams(), t = new URLSearchParams(location.search).get("ui_lang");
			[
				"es",
				"ca",
				"va",
				"en"
			].includes(t) && e.set("ui_lang", t);
			for (let [t, n] of Object.entries({
				q: m.term.trim(),
				level: m.selectedLevel,
				lang: m.selectedLanguage,
				area: m.selectedArea,
				format: m.selectedFormat,
				sort: m.sort,
				rating: m.minRating || "",
				fav: m.onlyFavorites ? "1" : "",
				submissions: m.onlySubmissions ? "1" : "",
				mine: m.onlyMine ? "1" : ""
			})) n && e.set(t, n);
			let n = location.pathname + (e.size ? "?" + e : "") + location.hash;
			history.replaceState(null, "", n);
		}
		return or(m, () => {
			h.value = 48, C();
		}), c({ setContext: S }), (t, o) => (Y(), X(J, null, [
			(Y(), Gi(yr, { to: "#catalogueFilters" }, [
				Z("label", ws, [Z("span", Ts, B(K(n)("search_label")), 1), q(Z("input", {
					id: "searchInput",
					"onUpdate:modelValue": o[0] ||= (e) => m.term = e,
					type: "search",
					autocomplete: "off",
					placeholder: K(n)("search_placeholder")
				}, null, 8, Es), [[yo, m.term]])]),
				Z("div", Ds, [Z("button", {
					id: "filtersToggle",
					type: "button",
					class: "filters-toggle",
					"aria-expanded": _.value,
					"aria-controls": "filterExtra",
					onClick: o[1] ||= (e) => _.value = !_.value
				}, [ea(B(K(n)("filters_toggle")), 1), g.value ? (Y(), X("span", ks, B(g.value), 1)) : Q("", !0)], 8, Os)]),
				Z("div", {
					id: "filterExtra",
					class: Ie(["filter-extra", { open: _.value }])
				}, [Z("div", As, [
					(Y(!0), X(J, null, zr([
						{
							id: "levelFilter",
							field: "selectedLevel",
							options: "level",
							label: "level",
							format: K(i)
						},
						{
							id: "languageFilter",
							field: "selectedLanguage",
							options: "language",
							label: "language",
							format: K(r)
						},
						{
							id: "areaFilter",
							field: "selectedArea",
							options: "area",
							label: "area",
							format: K(e)
						},
						{
							id: "formatFilter",
							field: "selectedFormat",
							options: "format",
							label: "format",
							format: (e) => e
						}
					], (e) => (Y(), X("label", { key: e.id }, [Z("span", null, B(K(n)(e.label + "_label")), 1), q(Z("select", {
						id: e.id,
						"onUpdate:modelValue": (t) => m[e.field] = t
					}, [Z("option", Ms, B(K(n)(e.label + "_all")), 1), (Y(!0), X(J, null, zr(x.value[e.options], (t) => (Y(), X("option", {
						key: t,
						value: t
					}, B(e.format(t)), 9, Ns))), 128))], 8, js), [[Co, m[e.field]]])]))), 128)),
					Z("label", null, [
						Z("span", null, B(K(n)("sort_label")), 1),
						q(Z("select", {
							id: "sortFilter",
							"onUpdate:modelValue": o[2] ||= (e) => m.sort = e,
							"aria-label": K(n)("sort_label"),
							title: K(n)("sort_recent_help")
						}, [Z("option", Fs, B(K(n)("sort_default")), 1), Z("option", Is, B(K(n)("sort_recent")), 1)], 8, Ps), [[Co, m.sort]]),
						m.sort === "recent" ? (Y(), X("small", Ls, B(K(n)("sort_recent_help")), 1)) : Q("", !0)
					]),
					Z("label", null, [Z("span", null, B(K(n)("rating_min_label")), 1), q(Z("select", {
						id: "ratingFilter",
						"onUpdate:modelValue": o[3] ||= (e) => m.minRating = e
					}, [Z("option", Rs, B(K(n)("rating_all_filter")), 1), (Y(), X(J, null, zr(5, (e) => Z("option", {
						key: e,
						value: e
					}, B(e) + "★" + B(e < 5 ? "+" : ""), 9, zs)), 64))], 512), [[
						Co,
						m.minRating,
						void 0,
						{ number: !0 }
					]])])
				]), Z("div", Bs, [
					Z("label", Vs, [q(Z("input", {
						id: "favoritesOnly",
						"onUpdate:modelValue": o[4] ||= (e) => m.onlyFavorites = e,
						type: "checkbox"
					}, null, 512), [[bo, m.onlyFavorites]]), Z("span", null, B(K(n)("favorites_only")), 1)]),
					Z("label", Hs, [q(Z("input", {
						id: "submissionsOnly",
						"onUpdate:modelValue": o[5] ||= (e) => m.onlySubmissions = e,
						type: "checkbox"
					}, null, 512), [[bo, m.onlySubmissions]]), Z("span", null, B(K(n)("submissions_only")), 1)]),
					l.value.isTeacher ? (Y(), X("label", Us, [q(Z("input", {
						id: "mineOnly",
						"onUpdate:modelValue": o[6] ||= (e) => m.onlyMine = e,
						type: "checkbox"
					}, null, 512), [[bo, m.onlyMine]]), Z("span", null, B(K(n)("mine_only")), 1)])) : Q("", !0),
					l.value.isAdmin ? (Y(), X("label", Ws, [q(Z("input", {
						id: "brokenOnly",
						"onUpdate:modelValue": o[7] ||= (e) => m.onlyBroken = e,
						type: "checkbox"
					}, null, 512), [[bo, m.onlyBroken]]), Z("span", null, B(K(n)("broken_only")), 1)])) : Q("", !0),
					l.value.isAdmin ? (Y(), X("label", Gs, [q(Z("input", {
						id: "reportedOnly",
						"onUpdate:modelValue": o[8] ||= (e) => m.onlyReported = e,
						type: "checkbox"
					}, null, 512), [[bo, m.onlyReported]]), Z("span", null, B(K(n)("reported_only")), 1)])) : Q("", !0),
					g.value ? (Y(), X("button", {
						key: 3,
						type: "button",
						id: "filtersClear",
						class: "filters-clear",
						onClick: v
					}, B(K(n)("filters_clear")), 1)) : Q("", !0)
				])], 2)
			])),
			Z("div", Ks, [Z("h2", null, B(K(n)("section_title")), 1), Z("p", qs, B(K(n)("result_count", y.value.length, l.value.games.length)), 1)]),
			l.value.error ? (Y(), X("p", Js, B(K(n)("catalogue_load_error")), 1)) : Q("", !0),
			l.value.loading ? (Y(), X("p", Ys, B(K(n)("catalogue_loading")), 1)) : Q("", !0),
			Z("div", {
				id: "grid",
				class: "grid",
				"aria-live": "polite",
				"aria-busy": l.value.loading
			}, [(Y(!0), X(J, null, zr(b.value, (e, t) => (Y(), Gi(Cs, {
				key: l.value.epoch + ":" + K(s)(e) + ":" + t,
				game: e,
				context: l.value,
				"on-action": a.onAction
			}, null, 8, [
				"game",
				"context",
				"on-action"
			]))), 128))], 8, Xs),
			Z("div", Zs, [y.value.length > b.value.length ? (Y(), X("button", {
				key: 0,
				id: "loadMoreBtn",
				class: "btn-load-more",
				type: "button",
				onClick: o[9] ||= (e) => h.value += 48
			}, B(K(n)("load_more", y.value.length - b.value.length)), 1)) : Q("", !0)]),
			!y.value.length && !l.value.loading ? (Y(), X("p", Qs, B(K(n)("empty")), 1)) : Q("", !0)
		], 64));
	}
}, ec = {
	key: 0,
	id: "authPanel",
	class: "auth-panel",
	"aria-live": "polite"
}, tc = { class: "auth-actions" }, nc = ["aria-disabled", "href"], rc = ["disabled"], ic = ["disabled"], ac = ["disabled", "aria-expanded"], oc = {
	key: 0,
	id: "publishLoginNotice",
	class: "publish-login-notice",
	role: "status"
}, sc = ["href"], cc = {
	key: 1,
	role: "alert"
}, lc = {
	id: "studentDialogTitle",
	class: "submit-dialog-title"
}, uc = { class: "submit-fields" }, dc = ["disabled"], fc = ["disabled"], pc = ["role"], mc = { class: "submit-actions" }, hc = ["disabled"], gc = {
	__name: "Access",
	props: {
		onSessionChange: Function,
		onPublishPackage: Function,
		onBusy: Function,
		onIdentity: Function
	},
	setup(e, { expose: r }) {
		let i = e, a = /* @__PURE__ */ _n({
			backendMode: "local",
			epoch: -1,
			language: t()
		}), o = /* @__PURE__ */ G({}), s = /* @__PURE__ */ G(!1), c = /* @__PURE__ */ G(!1), l = /* @__PURE__ */ G(""), u = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(), f = /* @__PURE__ */ G(), p = /* @__PURE__ */ G(""), h = /* @__PURE__ */ G(""), g = 0, _ = !0;
		function v(e, ...t) {
			return a.value.language, n(e, ...t);
		}
		function y() {
			p.value = "", h.value = "", l.value = "", u.value = !1, f.value && (f.value.value = "");
			let e = d.value?.querySelector("#studentPin");
			e && (e.value = "");
		}
		function b() {
			d.value?.close(), y();
		}
		let x = /* @__PURE__ */ G(!1);
		function S() {
			return o.value.logged_in === !0 && !o.value.student_logged_in;
		}
		function ee() {
			s.value || c.value || (S() ? (x.value = !1, i.onPublishPackage?.()) : x.value = !0);
		}
		let te = typeof BroadcastChannel == "function" ? new BroadcastChannel("recursos-session") : null;
		te && (te.onmessage = () => {
			_ && i.onSessionChange();
		});
		function w() {
			return te?.postMessage("changed"), i.onSessionChange();
		}
		async function ne() {
			if (!_ || s.value || c.value || !o.value.logged_in && !o.value.student_logged_in) return;
			let e = g, t = o.value, n = await C();
			_ && e === g && !s.value && [
				"logged_in",
				"student_logged_in",
				"student_code",
				"sub",
				"admin"
			].some((e) => n[e] !== t[e]) && await i.onSessionChange();
		}
		function re() {
			return "/api/auth/login";
		}
		async function ie() {
			let e = ++g, t = a.value.epoch;
			o.value = {}, c.value = !0;
			let n = await C();
			_ && e === g && t === m.preferenceEpoch && (o.value = n, m.isTeacher = S(), c.value = !1, i.onIdentity());
		}
		function ae(e) {
			let n = e.epoch !== a.value.epoch || e.backendMode !== a.value.backendMode;
			a.value = {
				...e,
				language: t()
			}, n && (b(), x.value = !1, o.value = {}, c.value = !1, ++g, _ && e.backendMode === "remote" && ie());
		}
		async function D() {
			s.value || (y(), d.value.showModal(), await Vn(), f.value?.focus());
		}
		async function oe() {
			if (s.value || !_ || a.value.epoch !== m.preferenceEpoch) return;
			let e = p.value.trim(), t = h.value.trim();
			if (h.value = "", !e || !t) l.value = "student_login_missing", u.value = !0;
			else {
				s.value = !0, i.onBusy(!0), l.value = "student_login_loading", u.value = !1;
				try {
					let n = T({
						publicCode: e,
						pin: t
					});
					if (t = "", await n, !_) return;
					b(), await w();
				} catch {
					_ && d.value?.open && (l.value = "student_login_error", u.value = !0);
				} finally {
					t = "", s.value = !1, i.onBusy(!1);
				}
			}
		}
		async function O() {
			if (!s.value && _ && a.value.epoch === m.preferenceEpoch) {
				s.value = !0, i.onBusy(!0), l.value = "";
				try {
					await E(), _ && await w();
				} catch {
					_ && (l.value = "session_error", u.value = !0);
				} finally {
					s.value = !1, i.onBusy(!1);
				}
			}
		}
		function k() {
			_ = !1, ++g, b(), o.value = {}, c.value = !0;
		}
		async function A(e) {
			e.persisted && (_ = !0, await i.onSessionChange(), ie());
		}
		return Ir(() => {
			window.addEventListener("focus", ne), window.addEventListener("pagehide", k), window.addEventListener("pageshow", A);
		}), Lr(() => {
			k(), te?.close(), window.removeEventListener("focus", ne), window.removeEventListener("pagehide", k), window.removeEventListener("pageshow", A);
		}), r({ setContext: ae }), (e, t) => (Y(), X(J, null, [
			(Y(), Gi(yr, { to: "#authMount" }, [a.value.backendMode === "remote" ? (Y(), X("div", ec, [
				Z("div", tc, [
					!c.value && !o.value.central ? (Y(), X("a", {
						key: 0,
						id: "loginBtn",
						class: "btn-auth secondary",
						onClick: t[0] ||= (e) => {
							s.value && e.preventDefault();
						},
						"aria-disabled": s.value,
						href: o.value.logged_in ? "/api/auth/logout" : "/api/auth/login"
					}, B(v(o.value.logged_in ? "logout_btn" : "login_btn")), 9, nc)) : Q("", !0),
					!o.value.central && !o.value.student_logged_in ? (Y(), X("button", {
						key: 1,
						id: "studentLoginBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: D
					}, B(v("student_login_btn")), 9, rc)) : o.value.central ? Q("", !0) : (Y(), X("button", {
						key: 2,
						id: "studentLogoutBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: O
					}, B(v("student_logout_btn", o.value.student_code || "")), 9, ic)),
					Z("button", {
						id: "publishPackageBtn",
						class: "btn-auth",
						disabled: s.value || c.value,
						"aria-expanded": x.value && !S(),
						onClick: ee
					}, B(v("package_btn")), 9, ac)
				]),
				x.value && !S() && !c.value ? (Y(), X("p", oc, [ea(B(v(o.value.student_logged_in ? "publish_login_student" : "publish_login_required")) + " ", 1), Z("a", {
					id: "publishLoginLink",
					href: re()
				}, B(v("publish_login_link")), 9, sc)])) : Q("", !0),
				l.value === "session_error" ? (Y(), X("p", cc, B(v(l.value)), 1)) : Q("", !0)
			])) : Q("", !0)])),
			(Y(), Gi(yr, { to: "#prefsMount" }, [Z("p", {
				id: "personalPrefsNote",
				class: Ie(["personal-note", { remote: a.value.backendMode === "remote" }])
			}, B(v(a.value.backendMode === "remote" ? "personal_prefs_note_remote" : "personal_prefs_note_local")), 3)])),
			Z("dialog", {
				ref_key: "dialog",
				ref: d,
				id: "studentDialog",
				class: "submit-dialog",
				"aria-labelledby": "studentDialogTitle",
				onClose: y,
				onCancel: y,
				onClick: t[3] ||= (e) => {
					e.target === d.value && b();
				}
			}, [Z("h2", lc, B(v("student_dialog_title")), 1), Z("form", {
				id: "studentForm",
				onSubmit: Ao(oe, ["prevent"])
			}, [
				Z("div", uc, [Z("label", null, [Z("span", null, B(v("student_code_label")), 1), q(Z("input", {
					ref_key: "codeInput",
					ref: f,
					id: "studentCode",
					"onUpdate:modelValue": t[1] ||= (e) => p.value = e,
					type: "text",
					required: "",
					autocomplete: "off",
					maxlength: "12",
					disabled: s.value
				}, null, 8, dc), [[yo, p.value]])]), Z("label", null, [Z("span", null, B(v("student_pin_label")), 1), q(Z("input", {
					id: "studentPin",
					"onUpdate:modelValue": t[2] ||= (e) => h.value = e,
					type: "password",
					required: "",
					inputmode: "numeric",
					autocomplete: "off",
					disabled: s.value
				}, null, 8, fc), [[yo, h.value]])])]),
				l.value ? (Y(), X("p", {
					key: 0,
					id: "studentFeedback",
					class: Ie(["submit-feedback", { error: u.value }]),
					role: u.value ? "alert" : "status"
				}, B(v(l.value)), 11, pc)) : Q("", !0),
				Z("div", mc, [Z("button", {
					id: "studentCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: b
				}, B(v("submit_cancel")), 1), Z("button", {
					id: "studentSendBtn",
					class: "btn-auth",
					disabled: s.value
				}, B(v("student_send")), 9, hc)])
			], 32)], 544)
		], 64));
	}
}, _c = ["aria-busy"], vc = { id: "sourcesTitle" }, yc = ["disabled"], bc = {
	key: 0,
	role: "status"
}, xc = {
	key: 1,
	role: "alert"
}, Sc = {
	key: 2,
	role: "status"
}, Cc = {
	id: "sourcesList",
	class: "sources-list"
}, wc = {
	__name: "Sources",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ _n({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), a = /* @__PURE__ */ G([]), o = /* @__PURE__ */ G(!1), s = /* @__PURE__ */ G(!1), c = /* @__PURE__ */ G(!0), l = 0;
		function u() {
			return c.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" && i.value.epoch === m.preferenceEpoch;
		}
		function d(e, ...t) {
			return i.value.language, n(e, ...t);
		}
		function f(e) {
			let t = new Date(e);
			return e && Number.isFinite(t.getTime()) ? t.toLocaleString(i.value.language === "va" ? "ca-ES-valencia" : i.value.language) : d("sources_never");
		}
		async function p() {
			if (!u() || o.value) return;
			let e = ++l, t = i.value.epoch;
			o.value = !0, s.value = !1, a.value = [];
			try {
				let n = await w();
				if (e !== l || !u() || t !== m.preferenceEpoch) return;
				a.value = n || [];
			} catch {
				e === l && u() && (s.value = !0);
			} finally {
				e === l && (o.value = !1);
			}
		}
		function h(e) {
			let n = e.epoch !== i.value.epoch || e.isAdmin !== i.value.isAdmin || e.backendMode !== i.value.backendMode || e.sessionChanging !== i.value.sessionChanging;
			i.value = {
				...e,
				language: t()
			}, n && (++l, a.value = [], s.value = !1, o.value = !1, u() && p());
		}
		function g() {
			c.value = !1, ++l, a.value = [], o.value = !1, s.value = !1;
		}
		function _(e) {
			e.persisted && (c.value = !0);
		}
		return Ir(() => {
			window.addEventListener("pagehide", g), window.addEventListener("pageshow", _);
		}), Lr(() => {
			g(), window.removeEventListener("pagehide", g), window.removeEventListener("pageshow", _);
		}), r({ setContext: h }), (e, t) => c.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" ? (Y(), X("section", {
			key: 0,
			id: "sourcesPanel",
			class: "sources-panel",
			"aria-labelledby": "sourcesTitle",
			"aria-busy": o.value
		}, [
			Z("h2", vc, B(d("sources_title")), 1),
			Z("button", {
				id: "sourcesRefresh",
				class: "btn-auth secondary",
				disabled: o.value,
				onClick: p
			}, B(d("sources_refresh")), 9, yc),
			o.value ? (Y(), X("p", bc, B(d("sources_loading")), 1)) : s.value ? (Y(), X("p", xc, B(d("sources_error")), 1)) : a.value.length ? Q("", !0) : (Y(), X("p", Sc, B(d("sources_empty")), 1)),
			Z("div", Cc, [(Y(!0), X(J, null, zr(a.value, (e, t) => (Y(), X("div", {
				key: e.provider + ":" + t,
				class: "source-row"
			}, [
				Z("strong", null, B(e.provider), 1),
				Z("span", null, B(d("sources_summary", e.resources ?? 0, e.last_sync?.status || "—", f(e.last_sync?.finished_at))), 1),
				Z("span", null, B(d("sources_counts", e.last_sync?.fetched ?? "—", e.last_sync?.created ?? "—", e.last_sync?.updated ?? "—", e.last_sync?.errors ?? "—")), 1)
			]))), 128))])
		], 8, _c)) : Q("", !0);
	}
}, Tc = ["aria-busy"], Ec = {
	key: 0,
	role: "alert"
}, Dc = {
	key: 1,
	role: "status"
}, Oc = { class: "sources-list" }, kc = {
	key: 0,
	class: "proposal-notes"
}, Ac = ["href"], jc = {
	key: 2,
	class: "review-feedback"
}, Mc = { class: "review-actions" }, Nc = ["disabled", "onClick"], Pc = ["disabled", "onClick"], Fc = {
	__name: "Reviews",
	props: { onChanged: {
		type: Function,
		default: null
	} },
	setup(r, { expose: i }) {
		let a = r, o = /* @__PURE__ */ _n({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), s = /* @__PURE__ */ G([]), c = /* @__PURE__ */ G(!1), l = /* @__PURE__ */ G(!1), u = /* @__PURE__ */ G(""), d = /* @__PURE__ */ G(""), f = /* @__PURE__ */ G(!0), p = 0;
		function h() {
			return f.value && !o.value.sessionChanging && o.value.isAdmin && o.value.backendMode === "remote" && o.value.epoch === m.preferenceEpoch;
		}
		function g(e, ...t) {
			return o.value.language, n(e, ...t);
		}
		async function _() {
			if (!h() || c.value) return;
			let e = ++p, t = o.value.epoch;
			c.value = !0, l.value = !1;
			try {
				let n = await fetch("/api/submissions", {
					credentials: "same-origin",
					cache: "no-store"
				});
				if (!n.ok) throw Error(String(n.status));
				let r = await n.json();
				if (e !== p || !h() || t !== m.preferenceEpoch) return;
				s.value = Array.isArray(r) ? r : [], await Vn(), e === p && h() && location.hash === "#reviewsApp" && document.querySelector("#reviewsApp")?.scrollIntoView({ block: "start" });
			} catch {
				e === p && h() && (l.value = !0);
			} finally {
				e === p && (c.value = !1);
			}
		}
		function v(e) {
			try {
				let t = new URL(e);
				return t.protocol === "https:" || t.protocol === "http:" ? t.href : "";
			} catch {
				return "";
			}
		}
		function y(e) {
			let n = new Date(e || "");
			return Number.isNaN(n.getTime()) ? "" : n.toLocaleDateString(t() === "en" ? "en" : t() === "es" ? "es" : "ca");
		}
		async function b(e, t) {
			if (!d.value && confirm(g(t === "approve" ? "proposals_confirm_approve" : "proposals_confirm_reject", e.title))) {
				d.value = e.id, l.value = !1, u.value = "";
				try {
					let n = await fetch("/api/admin/submissions/" + encodeURIComponent(e.id), {
						method: "POST",
						credentials: "same-origin",
						cache: "no-store",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ decision: t })
					});
					if (!n.ok && n.status !== 404) throw Error(String(n.status));
					await _(), u.value = g(t === "approve" ? "proposals_approved" : "proposals_rejected"), a.onChanged && await a.onChanged();
				} catch {
					l.value = !0;
				} finally {
					d.value = "";
				}
			}
		}
		function x(e) {
			let n = e.epoch !== o.value.epoch || e.isAdmin !== o.value.isAdmin || e.backendMode !== o.value.backendMode || e.sessionChanging !== o.value.sessionChanging;
			o.value = {
				...e,
				language: t()
			}, n && (++p, s.value = [], u.value = "", l.value = !1, c.value = !1, h() && _());
		}
		function S() {
			f.value = !1, ++p, s.value = [], c.value = !1;
		}
		function C(e) {
			e.persisted && (f.value = !0, h() && _());
		}
		return Ir(() => {
			window.addEventListener("pagehide", S), window.addEventListener("pageshow", C);
		}), Lr(() => {
			S(), window.removeEventListener("pagehide", S), window.removeEventListener("pageshow", C);
		}), i({ setContext: x }), (t, n) => f.value && !o.value.sessionChanging && o.value.isAdmin && o.value.backendMode === "remote" && (s.value.length || l.value || u.value) ? (Y(), X("section", {
			key: 0,
			id: "reviewsPanel",
			class: "sources-panel",
			"aria-busy": c.value
		}, [
			Z("h2", null, B(g("proposals_title")), 1),
			l.value ? (Y(), X("p", Ec, B(g("proposals_error")), 1)) : Q("", !0),
			u.value ? (Y(), X("p", Dc, B(u.value), 1)) : Q("", !0),
			Z("div", Oc, [(Y(!0), X(J, null, zr(s.value, (t) => (Y(), X("article", {
				key: t.id,
				class: "source-row review-row proposal-row"
			}, [
				Z("strong", null, B(t.title), 1),
				Z("span", null, [
					ea(B(t.submitted_by || g("proposals_anonymous")), 1),
					t.area ? (Y(), X(J, { key: 0 }, [ea(" · " + B(K(e)(t.area) || t.area), 1)], 64)) : Q("", !0),
					t.language ? (Y(), X(J, { key: 1 }, [ea(" · " + B(t.language), 1)], 64)) : Q("", !0),
					y(t.created_at) ? (Y(), X(J, { key: 2 }, [ea(" · " + B(y(t.created_at)), 1)], 64)) : Q("", !0)
				]),
				t.notes ? (Y(), X("span", kc, B(t.notes), 1)) : Q("", !0),
				v(t.url) ? (Y(), X("a", {
					key: 1,
					class: "proposal-url",
					href: v(t.url),
					target: "_blank",
					rel: "noopener noreferrer"
				}, B(t.url), 9, Ac)) : (Y(), X("span", jc, B(g("proposals_bad_url")), 1)),
				Z("div", Mc, [Z("button", {
					class: "btn-auth",
					type: "button",
					disabled: d.value === t.id || !v(t.url),
					onClick: (e) => b(t, "approve")
				}, B(g("proposals_approve")), 9, Nc), Z("button", {
					class: "btn-auth secondary",
					type: "button",
					disabled: d.value === t.id,
					onClick: (e) => b(t, "reject")
				}, B(g("proposals_reject")), 9, Pc)])
			]))), 128))])
		], 8, Tc)) : Q("", !0);
	}
}, Ic = {
	id: "packageDialogTitle",
	class: "submit-dialog-title"
}, Lc = ["aria-label"], Rc = ["checked", "disabled"], zc = ["checked", "disabled"], Bc = { class: "package-intro" }, Vc = ["disabled"], Hc = { key: 0 }, Uc = { key: 1 }, Wc = ["accept"], Gc = {
	key: 2,
	id: "packageGuide",
	class: "package-guide"
}, Kc = { class: "package-guide-subtitle" }, qc = ["required"], Jc = { key: 0 }, Yc = ["value"], Xc = { key: 3 }, Zc = ["value"], Qc = ["value"], $c = {
	key: 4,
	class: "package-licenses"
}, el = ["value", "onUpdate:modelValue"], tl = { class: "package-confirm" }, nl = ["role"], rl = { class: "submit-actions" }, il = ["disabled"], al = {
	class: "package-mine",
	"aria-labelledby": "packageMineTitle"
}, ol = { id: "packageMineTitle" }, sl = { key: 0 }, cl = {
	key: 1,
	id: "packageMineEmpty"
}, ll = {
	key: 2,
	id: "packageMineList"
}, ul = { class: "package-mine-title" }, dl = { class: "tag format" }, fl = { class: "package-mine-size" }, pl = { class: "package-mine-actions" }, ml = ["disabled", "onClick"], hl = ["disabled", "onClick"], gl = ["disabled", "onClick"], _l = ["accept"], vl = {
	__name: "PackageUpload",
	props: { onChanged: Function },
	setup(a, { expose: o }) {
		let s = a, c = [
			"Infantil",
			"Primaria",
			"Secundaria"
		], l = [
			"CC BY-SA",
			"CC BY",
			"CC BY-NC-SA",
			"CC BY-NC",
			"CC0"
		], d = {
			"CC BY-SA": "package_license_by_sa",
			"CC BY": "package_license_by",
			"CC BY-NC-SA": "package_license_by_nc_sa",
			"CC BY-NC": "package_license_by_nc",
			CC0: "package_license_cc0"
		}, p = /* @__PURE__ */ new Set([
			"package_extension_not_allowed",
			"package_not_zip",
			"package_unsafe_zip",
			"package_without_html",
			"package_too_large",
			"package_empty",
			"h5p_without_manifest",
			"h5p_invalid_manifest",
			"h5p_missing_libraries",
			"html_not_utf8",
			"html_invalid",
			"license_not_allowed"
		]), h = /* @__PURE__ */ _n({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), g = /* @__PURE__ */ G(), _ = /* @__PURE__ */ G(), C = /* @__PURE__ */ G(), w = /* @__PURE__ */ G(!1), T = /* @__PURE__ */ G(""), E = /* @__PURE__ */ G(!1), ae = /* @__PURE__ */ G([]), D = /* @__PURE__ */ G(!1), oe = /* @__PURE__ */ G(""), O = /* @__PURE__ */ an({
			title: "",
			description: "",
			area: "",
			stage: "",
			language: "",
			license: "CC BY-SA",
			author: "",
			confirm: !1
		}), k = /* @__PURE__ */ _n(null), A = /* @__PURE__ */ G("file"), se = /* @__PURE__ */ G(""), j = 0, ce = !0, le = $(() => f(h.value.games, "area")), M = $(() => u(h.value.games)), N = x.join(",");
		function P(e, ...t) {
			return h.value.language, n(e, ...t);
		}
		function F(e) {
			return e >= 1048576 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
		}
		function ue(e) {
			return p.has(e?.code) ? e.code : e?.status === 401 ? "package_error_session" : "package_error";
		}
		function I(e) {
			if (!e) return "package_error_no_file";
			let t = e.name.toLowerCase();
			return x.some((e) => t.endsWith(e)) ? e.size > S ? "package_too_large" : e.size ? "" : "package_empty" : "package_extension_not_allowed";
		}
		function L(e) {
			try {
				let t = new URL(e);
				return t.hostname === "share.gemini.google" || t.hostname === "gemini.google.com" && t.pathname.startsWith("/share/") || t.hostname === "g.co" && t.pathname.startsWith("/gemini/share/");
			} catch {
				return !1;
			}
		}
		function R(e) {
			try {
				let t = new URL(e);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password;
			} catch {
				return !1;
			}
		}
		function z(e) {
			w.value || (A.value = e, T.value = "", E.value = !1);
		}
		function de() {
			se.value = "", Object.assign(O, {
				title: "",
				description: "",
				area: "",
				stage: "",
				language: "",
				license: "CC BY-SA",
				author: "",
				confirm: !1
			}), k.value = null, _.value && (_.value.value = ""), T.value = "", E.value = !1;
		}
		function fe() {
			++j, g.value?.open && (v(), g.value.close()), de(), oe.value = "", ae.value = [], D.value = !1, C.value && (C.value.value = "");
		}
		function pe(e) {
			(e.epoch !== h.value.epoch || e.backendMode !== h.value.backendMode) && fe(), h.value = {
				...e,
				language: t()
			};
		}
		async function me() {
			let e = j;
			D.value = !0;
			try {
				let t = await te();
				e === j && (ae.value = t);
			} catch {
				e === j && (ae.value = []);
			} finally {
				e === j && (D.value = !1);
			}
		}
		async function he() {
			ce && h.value.backendMode === "remote" && h.value.epoch === m.preferenceEpoch && !w.value && (de(), ++j, g.value.showModal(), me(), await Vn(), _.value?.focus());
		}
		function ge(e) {
			k.value = e.target.files?.[0] || null;
			let t = k.value ? I(k.value) : "";
			T.value = t, E.value = !!t;
		}
		async function _e() {
			try {
				await s.onChanged?.();
			} catch {}
		}
		async function ve() {
			if (w.value || !ce) return;
			let e = A.value === "link", t = (e ? O.title.trim() && R(se.value.trim()) ? "" : "resource_invalid" : I(k.value)) || (O.confirm ? "" : "package_error_confirm");
			if (t) {
				T.value = t, E.value = !0;
				return;
			}
			let n = j;
			w.value = !0, E.value = !1, T.value = e ? L(se.value.trim()) ? "link_checking" : "link_publishing" : "package_uploading";
			try {
				if (e) {
					if (await re({
						title: O.title.trim(),
						url: se.value.trim(),
						notes: O.description,
						area: O.area || "General",
						language: O.language,
						name: O.author
					}, !0), n !== j) return;
					de(), T.value = "link_published", await _e();
					return;
				}
				if (await ie(k.value, {
					Title: O.title,
					Description: O.description,
					Subject: O.area,
					Stage: O.stage,
					Language: O.language,
					License: O.license,
					Author: O.author
				}), n !== j) return;
				de(), T.value = "package_published", await Promise.all([me(), _e()]);
			} catch (e) {
				n === j && (T.value = e?.detail === "gemini_chat_not_resource" ? "link_gemini_chat" : A.value === "link" ? "link_publish_error" : ue(e), E.value = !0);
			} finally {
				w.value = !1;
			}
		}
		function ye(e) {
			w.value || (oe.value = e, C.value.value = "", C.value.click());
		}
		async function be(e) {
			let t = e.target.files?.[0], n = oe.value;
			if (!t || !n) return;
			let r = I(t);
			if (r) {
				T.value = r, E.value = !0;
				return;
			}
			let i = j;
			w.value = !0, E.value = !1, T.value = "package_uploading";
			try {
				if (await ne(n, t), i !== j) return;
				T.value = "package_replaced", await Promise.all([me(), _e()]);
			} catch (e) {
				i === j && (T.value = ue(e), E.value = !0);
			} finally {
				w.value = !1, oe.value = "";
			}
		}
		async function xe(e) {
			if (w.value || !window.confirm(P("package_delete_confirm", e.title))) return;
			let t = j;
			w.value = !0, E.value = !1, T.value = "";
			try {
				if (await ee(e.package_id), t !== j) return;
				T.value = "package_deleted", await Promise.all([me(), _e()]);
			} catch (e) {
				t === j && (T.value = ue(e), E.value = !0);
			} finally {
				w.value = !1;
			}
		}
		function Se(e) {
			y(e.play_url, e.title, "package");
		}
		function Ce() {
			ce = !1, fe();
		}
		function we() {
			ce = !0;
		}
		return Ir(() => {
			window.addEventListener("pagehide", Ce), window.addEventListener("pageshow", we);
		}), Lr(() => {
			Ce(), window.removeEventListener("pagehide", Ce), window.removeEventListener("pageshow", we);
		}), o({
			setContext: pe,
			open: he
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: g,
			id: "packageDialog",
			class: "submit-dialog package-dialog",
			"aria-labelledby": "packageDialogTitle",
			onCancel: n[10] ||= (e) => {
				e.target === g.value && fe();
			},
			onClick: n[11] ||= (e) => {
				e.target === g.value && fe();
			}
		}, [
			Z("h2", Ic, B(P("package_dialog_title")), 1),
			Z("div", {
				class: "package-kind",
				role: "radiogroup",
				"aria-label": P("package_kind_label")
			}, [Z("label", null, [Z("input", {
				id: "packageKindFile",
				type: "radio",
				name: "packageKind",
				value: "file",
				checked: A.value === "file",
				disabled: w.value,
				onChange: n[0] ||= (e) => z("file")
			}, null, 40, Rc), Z("span", null, B(P("package_kind_file")), 1)]), Z("label", null, [Z("input", {
				id: "packageKindLink",
				type: "radio",
				name: "packageKind",
				value: "link",
				checked: A.value === "link",
				disabled: w.value,
				onChange: n[1] ||= (e) => z("link")
			}, null, 40, zc), Z("span", null, B(P("package_kind_link")), 1)])], 8, Lc),
			Z("p", Bc, B(P(A.value === "link" ? "link_publish_intro" : "package_intro")), 1),
			Z("form", {
				id: "packageForm",
				onSubmit: Ao(ve, ["prevent"])
			}, [
				Z("fieldset", {
					class: "submit-fields",
					disabled: w.value
				}, [
					A.value === "link" ? (Y(), X("label", Hc, [Z("span", null, B(P("submit_field_url")), 1), q(Z("input", {
						id: "packageUrl",
						"onUpdate:modelValue": n[2] ||= (e) => se.value = e,
						type: "url",
						inputmode: "url",
						placeholder: "https://",
						maxlength: "2048",
						required: ""
					}, null, 512), [[yo, se.value]])])) : (Y(), X("label", Uc, [
						Z("span", null, B(P("package_field_file")), 1),
						Z("input", {
							ref_key: "fileInput",
							ref: _,
							id: "packageFile",
							type: "file",
							accept: K(N),
							required: "",
							onChange: ge
						}, null, 40, Wc),
						Z("small", null, B(P("package_field_file_help")), 1)
					])),
					A.value === "file" ? (Y(), X("details", Gc, [
						Z("summary", null, B(P("package_guide_title")), 1),
						Z("dl", null, [(Y(), X(J, null, zr([
							"html",
							"zip",
							"scorm",
							"elpx",
							"h5p"
						], (e) => (Y(), X(J, { key: e }, [Z("dt", null, B(P("package_guide_" + e + "_name")), 1), Z("dd", null, B(P("package_guide_" + e)), 1)], 64))), 64))]),
						Z("p", Kc, B(P("package_guide_tips_title")), 1),
						Z("ul", null, [(Y(), X(J, null, zr([
							"index",
							"paths",
							"case",
							"browser",
							"external",
							"limits"
						], (e) => Z("li", { key: e }, B(P("package_guide_tip_" + e)), 1)), 64))])
					])) : Q("", !0),
					Z("label", null, [
						Z("span", null, B(P("package_field_title")), 1),
						q(Z("input", {
							id: "packageTitle",
							"onUpdate:modelValue": n[3] ||= (e) => O.title = e,
							maxlength: "200",
							required: A.value === "link"
						}, null, 8, qc), [[yo, O.title]]),
						A.value === "file" ? (Y(), X("small", Jc, B(P("package_field_title_help")), 1)) : Q("", !0)
					]),
					Z("label", null, [Z("span", null, B(P("package_field_description")), 1), q(Z("textarea", {
						id: "packageDescription",
						"onUpdate:modelValue": n[4] ||= (e) => O.description = e,
						rows: "3",
						maxlength: "2000"
					}, null, 512), [[yo, O.description]])]),
					Z("label", null, [Z("span", null, B(P("area_label")), 1), q(Z("select", {
						id: "packageArea",
						"onUpdate:modelValue": n[5] ||= (e) => O.area = e
					}, [n[12] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, zr(le.value, (t) => (Y(), X("option", {
						key: t,
						value: t
					}, B(K(e)(t)), 9, Yc))), 128))], 512), [[Co, O.area]])]),
					A.value === "file" ? (Y(), X("label", Xc, [Z("span", null, B(P("level_label")), 1), q(Z("select", {
						id: "packageStage",
						"onUpdate:modelValue": n[6] ||= (e) => O.stage = e
					}, [n[13] ||= Z("option", { value: "" }, "—", -1), (Y(), X(J, null, zr(c, (e) => Z("option", {
						key: e,
						value: e
					}, B(K(i)(e)), 9, Zc)), 64))], 512), [[Co, O.stage]])])) : Q("", !0),
					Z("label", null, [Z("span", null, B(P("language_label")), 1), q(Z("select", {
						id: "packageLanguage",
						"onUpdate:modelValue": n[7] ||= (e) => O.language = e
					}, [n[14] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, zr(M.value, (e) => (Y(), X("option", {
						key: e,
						value: e
					}, B(K(r)(e)), 9, Qc))), 128))], 512), [[Co, O.language]])]),
					A.value === "file" ? (Y(), X("fieldset", $c, [Z("legend", null, B(P("package_field_license")), 1), (Y(), X(J, null, zr(l, (e) => Z("label", {
						key: e,
						class: "package-license"
					}, [q(Z("input", {
						type: "radio",
						name: "packageLicense",
						value: e,
						"onUpdate:modelValue": (e) => O.license = e
					}, null, 8, el), [[So, O.license]]), Z("span", null, [Z("strong", null, B(e), 1), ea(" — " + B(P(d[e])), 1)])])), 64))])) : Q("", !0),
					Z("label", null, [
						Z("span", null, B(P("package_field_author")), 1),
						q(Z("input", {
							id: "packageAuthor",
							"onUpdate:modelValue": n[8] ||= (e) => O.author = e,
							maxlength: "120"
						}, null, 512), [[yo, O.author]]),
						Z("small", null, B(P("package_field_author_help")), 1)
					]),
					Z("label", tl, [q(Z("input", {
						id: "packageConfirm",
						type: "checkbox",
						"onUpdate:modelValue": n[9] ||= (e) => O.confirm = e
					}, null, 512), [[bo, O.confirm]]), Z("span", null, B(P("package_confirm")), 1)])
				], 8, Vc),
				T.value ? (Y(), X("p", {
					key: 0,
					id: "packageFeedback",
					class: Ie(["submit-feedback", {
						error: E.value,
						ok: !E.value && ![
							"package_uploading",
							"link_publishing",
							"link_checking"
						].includes(T.value)
					}]),
					role: E.value ? "alert" : "status"
				}, B(P(T.value)), 11, nl)) : Q("", !0),
				Z("div", rl, [Z("button", {
					id: "packageCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: fe
				}, B(P("dialog_close")), 1), Z("button", {
					id: "packageSendBtn",
					class: "btn-auth",
					disabled: w.value
				}, B(P("package_send")), 9, il)])
			], 32),
			Z("section", al, [
				Z("h3", ol, B(P("package_mine_title")), 1),
				D.value && !ae.value.length ? (Y(), X("p", sl, B(P("catalogue_loading")), 1)) : ae.value.length ? (Y(), X("ul", ll, [(Y(!0), X(J, null, zr(ae.value, (e) => (Y(), X("li", { key: e.package_id }, [
					Z("span", ul, B(e.title), 1),
					Z("span", dl, B((e.format || "").toUpperCase()), 1),
					Z("span", fl, B(F(e.metadata_json?.size || 0)), 1),
					Z("span", pl, [
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: w.value || !K(b)(e.play_url),
							onClick: (t) => Se(e)
						}, B(P("package_open")), 9, ml),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: w.value,
							onClick: (t) => ye(e.package_id)
						}, B(P("package_replace")), 9, hl),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: w.value,
							onClick: (t) => xe(e)
						}, B(P("package_delete")), 9, gl)
					])
				]))), 128))])) : (Y(), X("p", cl, B(P("package_mine_empty")), 1)),
				Z("input", {
					ref_key: "replaceInput",
					ref: C,
					id: "packageReplaceFile",
					type: "file",
					accept: K(N),
					hidden: "",
					onChange: be
				}, null, 40, _l)
			])
		], 544));
	}
};
// src/catalogue/main.js
function yl(e, t) {
	return Po($s, t).mount(e);
}
function bl(e, t) {
	return Po(gc, t).mount(e);
}
function xl(e, t) {
	return Po(wc, t).mount(e);
}
function Sl(e, t) {
	return Po(Fc, t).mount(e);
}
function Cl(e, t) {
	return Po(vl, t).mount(e);
}
export { bl as mountAccess, yl as mountCatalogue, Cl as mountPackageUpload, Sl as mountReviews, xl as mountSources };
