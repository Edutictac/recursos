import { areaLabel as e, getLang as t, i18n as n, languageLabel as r, levelLabel as i } from "/scripts/i18n.js";
import { applicationLabel as a, computeFilteredGames as o, gameKey as s, gameLanguageText as c, normalizeUrl as l, uniqueLanguageValues as u, uniqueLevelValues as d, uniqueValues as f } from "/scripts/filters.js";
import { DEFAULT_GAME_IMAGE as p, state as m } from "/scripts/state.js";
import { openFlashDialog as h } from "/scripts/flash.js";
import { openJClicDialog as g } from "/scripts/jclic.js";
import { closeIframeDialog as _, openIframeDialog as v } from "/scripts/external.js";
import { PACKAGE_EXTENSIONS as y, PACKAGE_MAX_BYTES as b, authMe as ee, deletePackage as x, listMyPackages as te, loadSources as ne, replacePackageFile as re, studentLogin as S, studentLogout as C, submitActivity as ie, uploadPackage as ae } from "/scripts/api.js";
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function w(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var T = {}, oe = [], E = () => {}, D = () => !1, O = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), k = (e) => e.startsWith("onUpdate:"), A = Object.assign, j = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, se = Object.prototype.hasOwnProperty, M = (e, t) => se.call(e, t), N = Array.isArray, ce = (e) => pe(e) === "[object Map]", P = (e) => pe(e) === "[object Set]", le = (e) => pe(e) === "[object Date]", F = (e) => typeof e == "function", I = (e) => typeof e == "string", ue = (e) => typeof e == "symbol", L = (e) => typeof e == "object" && !!e, de = (e) => (L(e) || F(e)) && F(e.then) && F(e.catch), fe = Object.prototype.toString, pe = (e) => fe.call(e), me = (e) => pe(e).slice(8, -1), he = (e) => pe(e) === "[object Object]", ge = (e) => I(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _e = /* @__PURE__ */ w(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ve = (e) => {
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
			let r = e[n], i = I(r) ? Fe(r) : je(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (I(e) || L(e)) return e;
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
	if (I(e)) t = e;
	else if (N(e)) for (let n = 0; n < e.length; n++) {
		let r = Ie(e[n]);
		r && (t += r + " ");
	}
	else if (L(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Le = /* @__PURE__ */ w("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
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
	let r = ce(e), i = ce(t);
	if (r || i || (r = P(e), i = P(t), r || i)) return r && i ? Be(e, t, n) : !1;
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
	let r = le(e), i = le(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = ue(e), i = ue(t), r || i ? e === t : (r = N(e), i = N(t), r || i ? r && i ? He(e, t, n, ze) : !1 : (r = L(e), i = L(t), r || i ? !r || !i ? !1 : He(e, t, n, Ve) : String(e) === String(t))));
}
function We(e, t) {
	return e.findIndex((e) => Ue(e, t));
}
var Ge = (e) => !!(e && e.__v_isRef === !0), R = (e) => I(e) ? e : e == null ? "" : N(e) || L(e) && (e.toString === fe || !F(e.toString)) ? Ge(e) ? R(e.value) : JSON.stringify(e, Ke, 2) : String(e), Ke = (e, t) => Ge(t) ? Ke(e, t.value) : ce(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[qe(t, r) + " =>"] = n, e), {}) } : P(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => qe(e)) } : ue(t) ? qe(t) : L(t) && !N(t) && !he(t) ? String(t) : t, qe = (e, t = "") => ue(e) ? `Symbol(${e.description ?? t})` : e, z, Je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && z && (z.active ? (this.parent = z, this.index = (z.scopes || (z.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = z;
			try {
				return z = this, e();
			} finally {
				z = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = z, z = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (z === this) z = this.prevScope;
			else {
				let e = z;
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
	return z;
}
var B, Xe = /* @__PURE__ */ new WeakSet(), Ze = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, z && (z.active ? z.effects.push(this) : this.flags &= -2);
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
		let e = B, t = ut;
		B = this, ut = !0;
		try {
			return this.fn();
		} finally {
			at(this), B = e, ut = t, this.flags &= -3;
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
	let t = e.dep, n = B, r = ut;
	B = e, ut = !0;
	try {
		it(e);
		let n = e.fn(e._value);
		(t.version === 0 || Te(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		B = n, ut = r, at(e), e.flags &= -3;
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
		let e = B;
		B = void 0;
		try {
			t();
		} finally {
			B = e;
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
		if (!B || !ut || B === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== B) t = this.activeLink = new gt(B, this), B.deps ? (t.prevDep = B.depsTail, B.depsTail.nextDep = t, B.depsTail = t) : B.deps = B.depsTail = t, vt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = B.depsTail, t.nextDep = void 0, B.depsTail.nextDep = t, B.depsTail = t, B.deps === t && (B.deps = e);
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
function V(e, t, n) {
	if (ut && B) {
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
				(n === "length" || n === St || !ue(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(St)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(bt)), ce(e) && s(o.get(xt)));
				break;
			case "delete":
				i || (s(o.get(bt)), ce(e) && s(o.get(xt)));
				break;
			case "set": ce(e) && s(o.get(bt));
		}
	}
	rt();
}
function wt(e) {
	let t = /* @__PURE__ */ H(e);
	return t === e || (V(t, "iterate", St), /* @__PURE__ */ dn(e)) ? t : /* @__PURE__ */ un(e) ? /* @__PURE__ */ ln(e) ? t.map((e) => hn(mn(e))) : t.map(hn) : t.map(mn);
}
function Tt(e) {
	return V(e = /* @__PURE__ */ H(e), "iterate", St), e;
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
	let r = /* @__PURE__ */ H(e);
	V(r, "iterate", St);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ fn(n[0]) ? (n[0] = /* @__PURE__ */ H(n[0]), r[t](...n)) : i;
}
function Pt(e, t, n = []) {
	ft(), nt();
	let r = (/* @__PURE__ */ H(e))[t].apply(e, n);
	return rt(), pt(), r;
}
var Ft = /* @__PURE__ */ w("__proto__,__v_isRef,__isVue"), It = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ue));
function Lt(e) {
	ue(e) || (e = String(e));
	let t = /* @__PURE__ */ H(this);
	return V(t, "has", e), t.hasOwnProperty(e);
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
		let o = Reflect.get(e, t, /* @__PURE__ */ U(e) ? e : n);
		if ((ue(t) ? It.has(t) : Ft(t)) || (r || V(e, "get", t), i)) return o;
		if (/* @__PURE__ */ U(o)) {
			let e = a && ge(t) ? o : o.value;
			return r && L(e) ? /* @__PURE__ */ sn(e) : e;
		}
		return L(o) ? r ? /* @__PURE__ */ sn(o) : /* @__PURE__ */ an(o) : o;
	}
}, zt = class extends Rt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = N(e) && ge(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ un(i);
			if (!/* @__PURE__ */ dn(n) && !/* @__PURE__ */ un(n) && (i = /* @__PURE__ */ H(i), n = /* @__PURE__ */ H(n)), !a && /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : M(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ U(e) ? e : r);
		return e === /* @__PURE__ */ H(r) && s && (o ? Te(n, i) && Ct(e, "set", t, n, i) : Ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = M(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return ue(t) && It.has(t) || V(e, "has", t), n;
	}
	ownKeys(e) {
		return V(e, "iterate", N(e) ? "length" : bt), Reflect.ownKeys(e);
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
		let i = this.__v_raw, a = /* @__PURE__ */ H(i), o = ce(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Wt : t ? hn : mn;
		return !t && V(a, "iterate", c ? xt : bt), A(Object.create(l), { next() {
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
			let r = this.__v_raw, i = /* @__PURE__ */ H(r), a = /* @__PURE__ */ H(n);
			e || (Te(n, a) && V(i, "get", n), V(i, "get", a));
			let { has: o } = Gt(i), s = t ? Wt : e ? hn : mn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && V(/* @__PURE__ */ H(t), "iterate", bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ H(n), i = /* @__PURE__ */ H(t);
			return e || (Te(t, i) && V(r, "has", t), V(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ H(a), s = t ? Wt : e ? hn : mn;
			return !e && V(o, "iterate", bt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return A(n, e ? {
		add: qt("add"),
		set: qt("set"),
		delete: qt("delete"),
		clear: qt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ H(this), r = Gt(n), i = /* @__PURE__ */ H(e), a = !t && !/* @__PURE__ */ dn(e) && !/* @__PURE__ */ un(e) ? i : e;
			return r.has.call(n, a) || Te(e, a) && r.has.call(n, e) || Te(i, a) && r.has.call(n, i) || (n.add(a), Ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ dn(n) || /* @__PURE__ */ un(n) || (n = /* @__PURE__ */ H(n));
			let r = /* @__PURE__ */ H(this), { has: i, get: a } = Gt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ H(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Te(n, s) && Ct(r, "set", e, n, s) : Ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ H(this), { has: n, get: r } = Gt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ H(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ H(this), t = e.size !== 0, n = e.clear();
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
	if (!L(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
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
function H(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ H(t) : e;
}
function pn(e) {
	return !M(e, "__v_skip") && Object.isExtensible(e) && De(e, "__v_skip", !0), e;
}
var mn = (e) => L(e) ? /* @__PURE__ */ an(e) : e, hn = (e) => L(e) ? /* @__PURE__ */ sn(e) : e;
// @__NO_SIDE_EFFECTS__
function U(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
	return _n(e, !1);
}
// @__NO_SIDE_EFFECTS__
function gn(e) {
	return _n(e, !0);
}
function _n(e, t) {
	return /* @__PURE__ */ U(e) ? e : new vn(e, t);
}
var vn = class {
	constructor(e, t) {
		this.dep = new _t(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ H(e), this._value = t ? e : mn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ dn(e) || /* @__PURE__ */ un(e);
		e = n ? e : /* @__PURE__ */ H(e), Te(e, t) && (this._rawValue = e, this._value = n ? e : mn(e), this.dep.trigger());
	}
};
function G(e) {
	return /* @__PURE__ */ U(e) ? e.value : e;
}
var yn = {
	get: (e, t, n) => t === "__v_raw" ? e : G(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function bn(e) {
	return /* @__PURE__ */ ln(e) ? e : new Proxy(e, yn);
}
var xn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new _t(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ht - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && B !== this) return tt(this, !0), !0;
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
function Sn(e, t, n = !1) {
	let r, i;
	return F(e) ? r = e : (r = e.get, i = e.set), new xn(r, i, n);
}
var Cn = {}, wn = /* @__PURE__ */ new WeakMap(), Tn = void 0;
function En(e, t = !1, n = Tn) {
	if (n) {
		let t = wn.get(n);
		t || wn.set(n, t = []), t.push(e);
	}
}
function Dn(e, t, n = T) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ dn(e) || i === !1 || i === 0 ? On(e, 1) : On(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ U(e) ? (d = () => e.value, m = /* @__PURE__ */ dn(e)) : /* @__PURE__ */ ln(e) ? (d = () => l(e), m = !0) : N(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ ln(e) || /* @__PURE__ */ dn(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ U(e)) return e.value;
		if (/* @__PURE__ */ ln(e)) return l(e);
		if (F(e)) return c ? c(e, 2) : e();
	})) : d = F(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			ft();
			try {
				f();
			} finally {
				pt();
			}
		}
		let t = Tn;
		Tn = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Tn = t;
		}
	} : E, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => On(e(), t);
	}
	let g = Ye(), _ = () => {
		u.stop(), g && g.active && j(g.effects, u);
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
	let v = h ? Array(e.length).fill(Cn) : Cn, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Te(e, v[t])) : Te(n, v))) {
					let e = Tn;
					ft();
					try {
						f && f(), Tn = u;
						let e = [
							n,
							v === Cn ? void 0 : h && v[0] === Cn ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Tn = e, pt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Ze(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => En(e, !1, u), f = u.onStop = () => {
		let e = wn.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			wn.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function On(e, t = Infinity, n) {
	if (t <= 0 || !L(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ U(e)) On(e.value, t, n);
	else if (N(e)) for (let r = 0; r < e.length; r++) On(e[r], t, n);
	else if (P(e) || ce(e)) e.forEach((e) => {
		On(e, t, n);
	});
	else if (he(e)) {
		for (let r in e) On(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && On(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function kn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		jn(e, t, n);
	}
}
function An(e, t, n, r) {
	if (F(e)) {
		let i = kn(e, t, n, r);
		return i && de(i) && i.catch((e) => {
			jn(e, t, n);
		}), i;
	}
	if (N(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(An(e[a], t, n, r));
		return i;
	}
}
function jn(e, t, n, r = !0) {
	let i = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || T;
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
			ft(), kn(a, null, 10, [
				e,
				i,
				o
			]), pt();
			return;
		}
	}
	Mn(e, n, i, r, o);
}
function Mn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var K = [], Nn = -1, Pn = [], Fn = null, In = 0, Ln = /* @__PURE__ */ Promise.resolve(), Rn = null;
function zn(e) {
	let t = Rn || Ln;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Bn(e) {
	let t = Nn + 1, n = K.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = K[r], a = Jn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Vn(e) {
	if (!(e.flags & 1)) {
		let t = Jn(e), n = K[K.length - 1];
		!n || !(e.flags & 2) && t >= Jn(n) ? K.push(e) : K.splice(Bn(t), 0, e), e.flags |= 1, Hn();
	}
}
function Hn() {
	Rn ||= Ln.then(Yn);
}
function Un(e) {
	if (!N(e)) Fn && e.id === -1 ? Fn.splice(In + 1, 0, e) : e.flags & 1 || (Pn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Pn.push(e[t]);
	Hn();
}
function Wn(e, t, n, r = Nn + 1) {
	for (; r < K.length; r++) {
		let n = K[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			K.splice(r, 1), r = e ? r - 1 : Nn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Gn(e, t, n = 0) {
	if (Pn.length) {
		let e = Pn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Pn.length; i++) {
				let a = Pn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Pn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Jn(e) - Jn(t));
		if (Pn.length = r, Fn) {
			for (let e = 0; e < i.length; e++) Fn.push(i[e]);
			return;
		}
		for (Fn = i, In = 0; In < Fn.length; In++) {
			let e = Fn[In];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Fn = null, In = 0;
	}
}
var Kn = !1;
function qn(e, t) {
	if (Kn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Pn);
	e(), Kn = !0;
	try {
		Wn(void 0, t), Gn(void 0, n, t);
	} finally {
		Kn = !1;
	}
}
var Jn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Yn(e) {
	try {
		for (Nn = 0; Nn < K.length; Nn++) {
			let e = K[Nn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), kn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Nn < K.length; Nn++) {
			let e = K[Nn];
			e && (e.flags &= -2);
		}
		Nn = -1, K.length = 0, Gn(e), Rn = null, (K.length || Pn.length) && Yn(e);
	}
}
var Xn = null, Zn = null;
function Qn(e) {
	let t = Xn;
	return Xn = e, Zn = e && e.type.__scopeId || null, t;
}
function $n(e, t = Xn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Vi(-1);
		let i = Qn(t), a = Li.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Li.length; e > a; e--) zi();
			Qn(i), r._d && Vi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function q(e, t) {
	if (Xn === null) return e;
	let n = Sa(Xn), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = T] = t[e];
		i && (F(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && On(a), r.push({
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
function er(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (ft(), An(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), pt());
	}
}
function tr(e, t, n = !1) {
	let r = la();
	if (r || Gr) {
		let i = Gr ? Gr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && F(t) ? t.call(r && r.proxy) : t;
	}
}
var nr = /* @__PURE__ */ Symbol.for("v-scx"), rr = () => tr(nr);
function ir(e, t, n) {
	return ar(e, t, n);
}
function ar(e, t, n = T) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = A({}, n), c = t && r || !t && a !== "post", l;
	if (ha) {
		if (a === "sync") {
			let e = rr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = E, e.resume = E, e.pause = E, e;
		}
	}
	let u = ca;
	s.call = (e, t, n) => An(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, xi(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Vn(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Dn(e, t, s);
	return ha && (l ? l.push(f) : c && f()), f;
}
var or = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ Symbol("_vte"), cr = (e) => e.__isTeleport, lr = (e) => e && (e.disabled || e.disabled === ""), ur = (e) => e && (e.defer || e.defer === ""), dr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, fr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, pr = (e, t) => {
	let n = e && e.to;
	return I(n) ? t ? t(n) : null : n;
}, mr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = lr(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, ee = (e = t) => {
			let n = lr(e.props), r = e.target = pr(e.props, m), a = yr(r, e, h, p);
			r && (o !== "svg" && dr(r) ? o = "svg" : o !== "mathml" && fr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), vr(e, !1)));
		}, x = (e) => {
			let t = () => {
				if (or.get(e) === t) {
					if (or.delete(e), lr(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), vr(e, !0);
					}
					ee(e);
				}
			};
			or.set(e, t), xi(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), ur(t.props) || a && a.pendingBranch) {
				x(t);
				return;
			}
			v && (b(t, n, i), vr(t, !0)), ee();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = or.get(e);
			if (u) {
				u.flags |= 8, or.delete(e), x(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = lr(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || dr(p) ? o = "svg" : (o === "mathml" || fr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Di(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : hr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = pr(t.props, m);
				e && (t.target = e, hr(t, e, null, l, 0));
			} else g && hr(t, p, h, l, 1);
			vr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = lr(f), m = a || !p, h = or.get(e);
		if (h && (h.flags |= 8, or.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: hr,
	hydrate: gr
};
function hr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !or.has(e) && (!d || lr(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function gr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = pr(t.props, c), h = lr(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || yr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || yr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), vr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var _r = mr;
function vr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function yr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[sr] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var br = /* @__PURE__ */ Symbol("_leaveCb");
function xr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Fi) {
			t = n;
			break;
		}
	}
	return t;
}
function Sr(e) {
	if (!jr(e)) return cr(e.type) && e.children ? xr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && F(n.default)) return n.default();
	}
}
function Cr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Cr(cr(n.type) && Sr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === J && N(e.children)) {
		let n = Zr(e.children, !1);
		n && Cr(n, t);
	}
}
function wr(e) {
	if (e.component) return wr(e.component.subTree);
	if (e.type === J) {
		let t = N(e.children) && Zr(e.children, !1);
		return t ? wr(t) : void 0;
	}
	if (e.type !== Fi) return e;
}
function Tr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Er(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Dr = /* @__PURE__ */ new WeakMap();
function Or(e, t, n, r, i = !1) {
	if (N(e)) {
		e.forEach((e, a) => Or(e, t && (N(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Ar(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Or(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Sa(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === T ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ H(d), p = d === T ? D : (e) => !Er(u, e) && M(f, e), m = (e, t) => !(t && Er(u, t));
	if (l != null && l !== c) {
		if (kr(t), I(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ U(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (F(c)) kn(c, s, 12, [o, u]);
	else {
		let t = I(c), r = /* @__PURE__ */ U(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) N(n) && j(n, a);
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
					s(), Dr.delete(e);
				};
				t.id = -1, Dr.set(e, t), xi(t, n);
			} else kr(e), s();
		}
	}
}
function kr(e) {
	let t = Dr.get(e);
	t && (t.flags |= 8, Dr.delete(e));
}
Ae().requestIdleCallback, Ae().cancelIdleCallback;
var Ar = (e) => !!e.type.__asyncLoader, jr = (e) => e.type.__isKeepAlive;
function Mr(e, t, n = ca, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ft();
			let i = fa(n), a = An(t, n, e, r);
			return i(), pt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Nr = (e) => (t, n = ca) => {
	ha && e !== "sp" || Mr(e, (...e) => t(...e), n);
}, Pr = Nr("m"), Fr = Nr("bum"), Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function Lr(e, t, n, r) {
	let i, a = n && n[r], o = N(e);
	if (o || I(e)) {
		let n = o && /* @__PURE__ */ ln(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ dn(e), s = /* @__PURE__ */ un(e), e = Tt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? hn(mn(e[n])) : mn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (L(e)) {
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
var Rr = (e) => e ? ma(e) ? Sa(e) : Rr(e.parent) : null, zr = /* @__PURE__ */ A(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Rr(e.parent),
	$root: (e) => Rr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Vn(e.update);
	},
	$nextTick: (e) => e.n ||= zn.bind(e.proxy),
	$watch: (e) => E
}), Br = (e, t) => e !== T && !e.__isScriptSetup && M(e, t), Vr = {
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
			else if (Br(r, t)) return o[t] = 1, r[t];
			else if (M(a, t)) return o[t] = 3, a[t];
			else if (n !== T && M(n, t)) return o[t] = 4, n[t];
			else o[t] = 0;
		}
		let l = zr[t], u, d;
		if (l) return t === "$attrs" && V(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== T && M(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, M(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Br(i, t) ? (i[t] = n, !0) : M(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || Br(t, s) || M(a, s) || M(r, s) || M(zr, s) || M(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? M(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Hr() {
	return {
		app: null,
		config: {
			isNativeTag: D,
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
var Ur = 0;
function Wr(e, t) {
	return function(n, r = null) {
		F(n) || (n = A({}, n)), r != null && !L(r) && (r = null);
		let i = Hr(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Ur++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: wa,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && F(e.install) ? (a.add(e), e.install(c, ...t)) : F(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || Ji(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Sa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (An(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Gr;
				Gr = c;
				try {
					return e();
				} finally {
					Gr = t;
				}
			}
		};
		return c;
	};
}
var Gr = null, Kr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${be(t)}Modifiers`] || e[`${Se(t)}Modifiers`];
function qr(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || T, i = n, a = t.startsWith("update:"), o = a && Kr(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => I(e) ? e.trim() : e)), o.number && (i = i.map(Oe)));
	let s, c = r[s = we(t)] || r[s = we(be(t))];
	!c && a && (c = r[s = we(Se(t))]), c && An(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, An(l, e, 6, i);
	}
}
function Jr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (N(a) ? a.forEach((e) => o[e] = null) : A(o, a), L(e) && r.set(e, o), o) : (L(e) && r.set(e, null), null);
}
function Yr(e, t) {
	return !e || !O(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), M(e, t[0].toLowerCase() + t.slice(1)) || M(e, Se(t)) || M(e, t));
}
function Xr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Qn(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = $i(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = $i(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Qr(s);
		}
	} catch (t) {
		Li.length = 0, jn(t, e, 1), _ = Ji(Fi);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(k) && (v = $r(v, a)), y = Zi(y, v, !1, !0));
	}
	return n.dirs && (y = Zi(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Cr(cr(y.type) && Sr(y) || y, n.transition), _ = y, Qn(g), _;
}
function Zr(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Wi(r)) {
			if (r.type !== Fi || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Qr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || O(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, $r = (e, t) => {
	let n = {};
	for (let r in e) k(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ei(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ti(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ni(o, r, n) && !Yr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ti(r, o, l) : !!o;
	return !1;
}
function ti(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!M(e, a) || ni(t, e, a) && !Yr(n, a)) return !0;
	}
	return !1;
}
function ni(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && L(r) && L(i) ? !Ue(r, i) : r !== i;
}
function ri({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ii = {}, ai = () => Object.create(ii), oi = (e) => Object.getPrototypeOf(e) === ii;
function si(e, t, n, r = !1) {
	let i = {}, a = ai();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), li(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ on(i) : e.type.props ? i : a, e.attrs = a;
}
function ci(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ H(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Yr(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (M(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = be(o);
						i[t] = ui(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		li(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (M(t, a) || (r = Se(a)) !== a && M(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ui(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && M(t, e) || (delete a[e], l = !0);
	}
	l && Ct(e.attrs, "set", "");
}
function li(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (_e(c)) continue;
		let l = t[c], u;
		i && M(i, u = be(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Yr(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ H(n), r = s || T;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = ui(i, t, s, r[s], e, !M(r, s));
		}
	}
	return o;
}
function ui(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = M(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && F(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = fa(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Se(n)) && (r = !0));
	}
	return r;
}
function di(e, t, n = !1) {
	let r = t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [];
	if (!a) return L(e) && r.set(e, oe), oe;
	if (N(a)) for (let e = 0; e < a.length; e++) {
		let t = be(a[e]);
		fi(t) && (o[t] = T);
	}
	else if (a) for (let e in a) {
		let t = be(e);
		if (fi(t)) {
			let n = a[e], r = o[t] = N(n) || F(n) ? { type: n } : A({}, n), i = r.type, c = !1, l = !0;
			if (N(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = F(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = F(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || M(r, "default")) && s.push(t);
		}
	}
	let c = [o, s];
	return L(e) && r.set(e, c), c;
}
function fi(e) {
	return e[0] !== "$" && !_e(e);
}
var pi = (e) => e === "_" || e === "_ctx" || e === "$stable", mi = (e) => N(e) ? e.map($i) : [$i(e)], hi = (e, t, n) => {
	if (t._n) return t;
	let r = $n((...e) => mi(t(...e)), n);
	return r._c = !1, r;
}, gi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (pi(n)) continue;
		let i = e[n];
		if (F(i)) t[n] = hi(n, i, r);
		else if (i != null) {
			let e = mi(i);
			t[n] = () => e;
		}
	}
}, _i = (e, t) => {
	let n = mi(t);
	e.slots.default = () => n;
}, vi = (e, t, n) => {
	for (let r in t) (n || !pi(r)) && (e[r] = t[r]);
}, yi = (e, t, n) => {
	let r = e.slots = ai();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (vi(r, t, n), n && De(r, "_", e, !0)) : gi(t, r);
	} else t && _i(e, t);
}, bi = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = T;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : vi(i, t, n) : (a = !t.$stable, gi(t, i)), o = t;
	} else t && (_i(e, t), o = { default: 1 });
	if (a) for (let e in i) !pi(e) && o[e] == null && delete i[e];
}, xi = Ni;
function Si(e) {
	return Ci(e);
}
function Ci(e, t) {
	let n = Ae();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = E, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Gi(e, t) && (r = I(e), N(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === oe && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Pi:
				g(e, t, n, r);
				break;
			case Fi:
				_(e, t, n, r);
				break;
			case Ii:
				e ?? v(t, n, r, o);
				break;
			case J:
				ie(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? ae(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, L);
		}
		u != null && i ? Or(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Or(e.ref, null, a, e, !0);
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
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) x(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, x = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ne(e.children, f, null, i, s, wi(e, c), l, d), _ && er(e, null, i, "created"), te(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !_e(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && ra(p, i, e);
		}
		_ && er(e, null, i, "beforeMount");
		let v = Ei(s, g);
		v && g.beforeEnter(f), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && xi(() => {
			try {
				p && ra(p, i, e), v && g.enter(f), _ && er(e, null, i, "mounted");
			} finally {}
		}, s);
	}, te = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Mi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ea(e[l]) : $i(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || T, m = t.props || T, h;
		if (n && Ti(n, !1), (h = m.onVnodeBeforeUpdate) && ra(h, n, t, e), f && er(t, e, n, "beforeUpdate"), n && Ti(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? S(e.dynamicChildren, d, c, n, r, wi(t, i), o) : s || A(e, t, c, null, n, r, wi(t, i), o, !1), l > 0) {
			if (l & 16) C(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && C(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && xi(() => {
			h && ra(h, n, t, e), f && er(t, e, n, "updated");
		}, r);
	}, S = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ji(c), f = u && (c.type === J || !Gi(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, C = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== T) for (let o in t) !_e(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (_e(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ie = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ne(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (S(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Di(e, t, !0)) : A(e, t, n, f, a, o, c, l, u);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : w(t, n, r, i, a, o, c) : D(e, t, c);
	}, w = (e, t, n, r, i, a, o) => {
		let s = e.component = sa(e, r, i);
		if (jr(e) && (s.ctx.renderer = L), ga(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, O, o, a), !e.el) {
				let r = s.subTree = Ji(Fi);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else O(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (ei(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, k(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, O = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ki(e);
					if (n) {
						t && (t.el = c.el, k(e, t, o)), n.asyncDep.then(() => {
							xi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				Ti(e, !1), t ? (t.el = c.el, k(e, t, o)) : t = c, n && Ee(n), (f = t.props && t.props.onVnodeBeforeUpdate) && ra(f, s, t, c), Ti(e, !0);
				let p = Xr(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), I(m), e, i, a), t.el = p.el, u === null && ri(e, p.el), r && xi(r, i), (f = t.props && t.props.onVnodeUpdated) && xi(() => ra(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ar(t);
				if (Ti(e, !1), l && Ee(l), !m && (o = c && c.onVnodeBeforeMount) && ra(o, d, t), Ti(e, !0), s && fe) {
					let t = () => {
						e.subTree = Xr(e), fe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Xr(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && xi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					xi(() => ra(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ar(d.vnode) && d.vnode.shapeFlag & 256) && e.a && xi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ze(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Vn(u), Ti(e, !0), l();
	}, k = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ci(e, t.props, r, n), bi(e, t.children, n), ft(), Wn(e), pt();
	}, A = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				se(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				j(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && F(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? se(l, f, n, r, i, a, o, s, c) : F(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ne(f, n, r, i, a, o, s, c));
	}, j = (e, t, n, r, i, a, o, s, c) => {
		e ||= oe, t ||= oe;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? ea(t[f]) : $i(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? F(e, i, a, !0, !1, d) : ne(t, n, r, i, a, o, s, c, d);
	}, se = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? ea(t[l]) : $i(t[l]);
			if (Gi(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? ea(t[f]) : $i(t[f]);
			if (Gi(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? ea(t[l]) : $i(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) N(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? ea(t[l]) : $i(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, ee = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					N(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && Gi(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? N(r, i, a, !0) : (x[u - m] = l + 1, u >= ee ? ee = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let te = b ? Oi(x) : oe;
			for (_ = te.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || ji(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== te[_] ? M(d, n, p, 2) : _--);
			}
		}
	}, M = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) M(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, L);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) M(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Ii) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[br] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), xi(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[br];
					s._isLeaving && s[br](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, N = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ft(), Or(s, null, n, e, !0), pt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ar(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ra(_, t, e), u & 6) le(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && er(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, L, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? F(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && F(c, t, n), r && ce(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && xi(() => {
			_ && ra(_, t, e), h && er(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ce = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			P(n, r);
			return;
		}
		if (t === Ii) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? wr(e) : e, c = () => {
			o ? d(n) && P(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, P = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, le = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ai(c), Ai(l), r && Ee(r), i.stop(), a ? (a.flags |= 8, N(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, N(o, e, t, n)), s && xi(s, t), xi(() => {
			e.isUnmounted = !0;
		}, t);
	}, F = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) N(e[o], t, n, r, i);
	}, I = (e) => {
		if (e.shapeFlag & 6) return I(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[sr];
		return n ? f(n) : t;
	}, ue = (e, t, n) => {
		qn(() => {
			e == null ? t._vnode && N(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : oa());
	}, L = {
		p: h,
		um: N,
		m: M,
		r: ce,
		mt: w,
		mc: ne,
		pc: A,
		pbc: S,
		n: I,
		o: e
	}, de, fe;
	return t && ([de, fe] = t(L)), {
		render: ue,
		hydrate: de,
		createApp: Wr(ue, de)
	};
}
function wi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ti({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ei(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Di(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (N(r) && N(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ea(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Di(t, a)), a.type === Pi && (a.patchFlag === -1 && (a = i[e] = ea(a)), a.el = t.el), a.type === Fi && !a.el && (a.el = t.el);
	}
}
function Oi(e) {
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
function ki(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ki(t);
}
function Ai(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ji(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? ji(t.subTree) : null;
}
var Mi = (e) => e.__isSuspense;
function Ni(e, t) {
	t && t.pendingBranch ? N(e) ? t.effects.push(...e) : t.effects.push(e) : Un(e);
}
var J = /* @__PURE__ */ Symbol.for("v-fgt"), Pi = /* @__PURE__ */ Symbol.for("v-txt"), Fi = /* @__PURE__ */ Symbol.for("v-cmt"), Ii = /* @__PURE__ */ Symbol.for("v-stc"), Li = [], Ri = null;
function Y(e = !1) {
	Li.push(Ri = e ? null : []);
}
function zi() {
	Li.pop(), Ri = Li[Li.length - 1] || null;
}
var Bi = 1;
function Vi(e, t = !1) {
	Bi += e, e < 0 && Ri && t && (Ri.hasOnce = !0);
}
function Hi(e) {
	return e.dynamicChildren = Bi > 0 ? Ri || oe : null, zi(), Bi > 0 && Ri && Ri.push(e), e;
}
function X(e, t, n, r, i, a) {
	return Hi(Z(e, t, n, r, i, a, !0));
}
function Ui(e, t, n, r, i) {
	return Hi(Ji(e, t, n, r, i, !0));
}
function Wi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Gi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ki = ({ key: e }) => e ?? null, qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : I(e) || /* @__PURE__ */ U(e) || F(e) ? {
	i: Xn,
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
		key: t && Ki(t),
		ref: t && qi(t),
		scopeId: Zn,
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
		ctx: Xn
	};
	return s ? (ta(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= I(n) ? 8 : 16), Bi > 0 && !o && Ri && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Ri.push(c), c;
}
var Ji = Yi;
function Yi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ir || (e = Fi), Wi(e)) {
		let r = Zi(e, t, !0);
		return n && ta(r, n), Bi > 0 && !a && Ri && (r.shapeFlag & 6 ? Ri[Ri.indexOf(e)] = r : Ri.push(r)), r.patchFlag = -2, r;
	}
	if (Ca(e) && (e = e.__vccOpts), t) {
		t = Xi(t);
		let { class: e, style: n } = t;
		e && !I(e) && (t.class = Ie(e)), L(n) && (/* @__PURE__ */ fn(n) && !N(n) && (n = A({}, n)), t.style = je(n));
	}
	let o = I(e) ? 1 : Mi(e) ? 128 : cr(e) ? 64 : L(e) ? 4 : F(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Xi(e) {
	return e ? /* @__PURE__ */ fn(e) || oi(e) ? A({}, e) : e : null;
}
function Zi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? na(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ki(l),
		ref: t && t.ref ? n && a ? N(a) ? a.concat(qi(t)) : [a, qi(t)] : qi(t) : a,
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
		ssContent: e.ssContent && Zi(e.ssContent),
		ssFallback: e.ssFallback && Zi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Cr(u, c.clone(u)), u;
}
function Qi(e = " ", t = 0) {
	return Ji(Pi, null, e, t);
}
function Q(e = "", t = !1) {
	return t ? (Y(), Ui(Fi, null, e)) : Ji(Fi, null, e);
}
function $i(e) {
	return e == null || typeof e == "boolean" ? Ji(Fi) : N(e) ? Ji(J, null, e.slice()) : Wi(e) ? ea(e) : Ji(Pi, null, String(e));
}
function ea(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Zi(e);
}
function ta(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (N(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ta(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !oi(t) ? t._ctx = Xn : r === 3 && Xn && (Xn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (F(t)) {
		if (r & 65) {
			ta(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Xn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Qi(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function na(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ie([t.class, r.class]));
		else if (e === "style") t.style = je([t.style, r.style]);
		else if (O(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(N(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !k(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ra(e, t, n, r = null) {
	An(e, t, 7, [n, r]);
}
var ia = Hr(), aa = 0;
function oa() {
	return aa;
}
function sa(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || ia, a = {
		uid: aa++,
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
		propsOptions: di(r, i),
		emitsOptions: Jr(r, i),
		emit: null,
		emitted: null,
		propsDefaults: T,
		inheritAttrs: r.inheritAttrs,
		ctx: T,
		data: T,
		props: T,
		attrs: T,
		slots: T,
		refs: T,
		setupState: T,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = qr.bind(null, a), e.ce && e.ce(a), a;
}
var ca = null, la = () => ca || Xn, ua, da;
{
	let e = Ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ua = t("__VUE_INSTANCE_SETTERS__", (e) => ca = e), da = t("__VUE_SSR_SETTERS__", (e) => ha = e);
}
var fa = (e) => {
	let t = ca;
	return ua(e), e.scope.on(), () => {
		e.scope.off(), ua(t);
	};
}, pa = () => {
	ca && ca.scope.off(), ua(null);
};
function ma(e) {
	return e.vnode.shapeFlag & 4;
}
var ha = !1;
function ga(e, t = !1, n = !1) {
	t && da(t);
	let { props: r, children: i } = e.vnode, a = ma(e);
	si(e, r, a, t), yi(e, i, n || t);
	let o = a ? _a(e, t) : void 0;
	return t && da(!1), o;
}
function _a(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Vr);
	let { setup: r } = n;
	if (r) {
		ft();
		let n = e.setupContext = r.length > 1 ? xa(e) : null, i = fa(e), a = kn(r, e, 0, [e.props, n]), o = de(a);
		if (pt(), i(), (o || e.sp) && !Ar(e) && Tr(e), o) {
			if (a.then(pa, pa), t) return a.then((n) => {
				da(!0);
				try {
					va(e, n, t);
				} finally {
					da(!1);
				}
			}).catch((t) => {
				jn(t, e, 0);
			});
			e.asyncDep = a;
		} else va(e, a, t);
	} else ya(e, t);
}
function va(e, t, n) {
	F(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : L(t) && (e.setupState = bn(t)), ya(e, n);
}
function ya(e, t, n) {
	let r = e.type;
	e.render ||= r.render || E;
}
var ba = { get(e, t) {
	return V(e, "get", ""), e[t];
} };
function xa(e) {
	return {
		attrs: new Proxy(e.attrs, ba),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Sa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(bn(pn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in zr) return zr[n](e);
		},
		has(e, t) {
			return t in e || t in zr;
		}
	}) : e.proxy;
}
function Ca(e) {
	return F(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Sn(e, t, ha), wa = "3.5.44", Ta = void 0, Ea = typeof window < "u" && window.trustedTypes;
if (Ea) try {
	Ta = /* @__PURE__ */ Ea.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Da = Ta ? (e) => Ta.createHTML(e) : (e) => e, Oa = "http://www.w3.org/2000/svg", ka = "http://www.w3.org/1998/Math/MathML", Aa = typeof document < "u" ? document : null, ja = Aa && /* @__PURE__ */ Aa.createElement("template"), Ma = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Aa.createElementNS(Oa, e) : t === "mathml" ? Aa.createElementNS(ka, e) : n ? Aa.createElement(e, { is: n }) : Aa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Aa.createTextNode(e),
	createComment: (e) => Aa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Aa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ja.innerHTML = Da(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ja.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Na = /* @__PURE__ */ Symbol("_vtc");
function Pa(e, t, n) {
	let r = e[Na];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Fa = /* @__PURE__ */ Symbol("_vod"), Ia = /* @__PURE__ */ Symbol("_vsh"), La = /* @__PURE__ */ Symbol(""), Ra = /(?:^|;)\s*display\s*:/;
function za(e, t, n) {
	let r = e.style, i = I(n), a = !1;
	if (n && !i) {
		if (t) {
			if (I(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Va(r, t, "");
			}
			else for (let e in t) n[e] ?? Va(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Va(r, i, "") : Ga(e, i, !I(t) && t ? t[i] : void 0, o) || Va(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[La];
			e && (n += ";" + e), r.cssText = n, a = Ra.test(n);
		}
	} else t && e.removeAttribute("style");
	Fa in e && (i && t === n || (e[Fa] = a ? r.display : ""), e[Ia] && (r.display = "none"));
}
var Ba = /\s*!important$/;
function Va(e, t, n) {
	if (N(n)) n.forEach((n) => Va(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ba.test(n) ? e.setProperty(t, n.replace(Ba, ""), "important") : e.setProperty(t, n);
	else {
		let r = Wa(e, t);
		Ba.test(n) ? e.setProperty(Se(r), n.replace(Ba, ""), "important") : e[r] = n;
	}
}
var Ha = [
	"Webkit",
	"Moz",
	"ms"
], Ua = {};
function Wa(e, t) {
	let n = Ua[t];
	if (n) return n;
	let r = be(t);
	if (r !== "filter" && r in e) return Ua[t] = r;
	r = Ce(r);
	for (let n = 0; n < Ha.length; n++) {
		let i = Ha[n] + r;
		if (i in e) return Ua[t] = i;
	}
	return t;
}
function Ga(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && I(r) && n === r;
}
var Ka = "http://www.w3.org/1999/xlink";
function qa(e, t, n, r, i, a = Le(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ka, t.slice(6, t.length)) : e.setAttributeNS(Ka, t, n) : n == null || a && !Re(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : ue(n) ? String(n) : n);
}
function Ja(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Da(n) : n);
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
function Ya(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Xa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Za = /* @__PURE__ */ Symbol("_vei");
function Qa(e, t, n, r, i = null) {
	let a = e[Za] || (e[Za] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = to(t);
		r ? Ya(e, n, a[t] = ao(r, i), s) : o && (Xa(e, n, o, s), a[t] = void 0);
	}
}
var $a = /(Once|Passive|Capture)$/, eo = /^on:?(?:Once|Passive|Capture)$/;
function to(e) {
	let t, n;
	for (; (n = e.match($a)) && !eo.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Se(e.slice(2)), t];
}
var no = 0, ro = /* @__PURE__ */ Promise.resolve(), io = () => no ||= (ro.then(() => no = 0), Date.now());
function ao(e, t) {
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
				e && An(e, t, 5, a);
			}
		} else An(r, t, 5, [e]);
	};
	return n.value = e, n.attached = io(), n;
}
var oo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, so = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Pa(e, r, o) : t === "style" ? za(e, n, r) : O(t) ? k(t) || Qa(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : co(e, t, r, o)) ? (Ja(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || qa(e, t, r, o, a, t !== "value")) : e._isVueCE && (lo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !I(r))) ? Ja(e, be(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), qa(e, t, r, o));
};
function co(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && oo(t) && F(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return oo(t) && I(n) ? !1 : t in e;
}
function lo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = be(t);
	return Array.isArray(n) ? n.some((e) => be(e) === r) : Object.keys(n).some((e) => be(e) === r);
}
var uo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return N(t) ? (e) => Ee(t, e) : t;
};
function fo(e) {
	e.target.composing = !0;
}
function po(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var mo = /* @__PURE__ */ Symbol("_assign"), ho = /* @__PURE__ */ Symbol("_initialValue");
function go(e, t, n) {
	return t && (e = e.trim()), n && (e = Oe(e)), e;
}
var _o = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[ho] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ho] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[mo] = uo(i);
		let a = r || i.props && i.props.type === "number";
		Ya(e, t ? "change" : "input", (t) => {
			t.target.composing || e[mo](go(e.value, n, a));
		}), (n || a) && Ya(e, "change", () => {
			e.value = go(e.value, n, a);
		}), t || (Ya(e, "compositionstart", fo), Ya(e, "compositionend", po), Ya(e, "change", po));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[ho];
		delete e[ho], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[mo](go(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[mo] = uo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Oe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, vo = {
	deep: !0,
	created(e, t, n) {
		e[mo] = uo(n), Ya(e, "change", () => {
			let t = e._modelValue, n = wo(e), r = e.checked, i = e[mo];
			if (N(t)) {
				let e = We(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (P(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(To(e, r));
		});
	},
	mounted: yo,
	beforeUpdate(e, t, n) {
		e[mo] = uo(n), yo(e, t, n);
	}
};
function yo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (N(t)) i = We(t, r.props.value) > -1;
	else if (P(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ue(t, To(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var bo = {
	created(e, { value: t }, n) {
		e.checked = Ue(t, n.props.value), e[mo] = uo(n), Ya(e, "change", () => {
			e[mo](wo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[mo] = uo(r), t !== n && (e.checked = Ue(t, r.props.value));
	}
}, xo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ya(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? Oe(wo(e)) : wo(e)), r = e.multiple, i = r ? P(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? N(i) ? t.slice() : t : i];
			try {
				e[mo](i);
			} finally {
				zn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[mo] = uo(r);
	},
	mounted(e, { value: t }) {
		Co(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[mo] = uo(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && So(t, n[1], n[0]) || Co(e, t);
	}
};
function So(e, t, n) {
	if (!n || N(e)) return Ue(e, t);
	if (P(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Co(e, t) {
	let n = e.multiple, r = N(t);
	if (!n || r || P(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = wo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : We(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ue(wo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function wo(e) {
	return "_value" in e ? e._value : e.value;
}
function To(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Eo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Do = {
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
	exact: (e, t) => Eo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Oo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Do[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, ko = /* @__PURE__ */ A({ patchProp: so }, Ma), Ao;
function jo() {
	return Ao ||= Si(ko);
}
var Mo = ((...e) => {
	let t = jo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Po(e);
		if (!r) return;
		let i = t._component;
		F(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, No(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function No(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Po(e) {
	return I(e) ? document.querySelector(e) : e;
}
// src/catalogue/ResourceCard.vue
var Fo = ["aria-busy"], Io = [
	"title",
	"aria-label",
	"disabled"
], Lo = ["src", "alt"], Ro = [
	"href",
	"title",
	"aria-label"
], zo = ["src", "alt"], Bo = { class: "card-actions" }, Vo = [
	"href",
	"title",
	"aria-label"
], Ho = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled"
], Uo = [
	"title",
	"aria-label",
	"disabled"
], Wo = [
	"title",
	"aria-label",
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
], Jo = { class: "card-title" }, Yo = { key: 0 }, Xo = { class: "resource-edit-actions" }, Zo = ["disabled"], Qo = ["disabled"], $o = { class: "meta" }, es = {
	key: 0,
	class: "tag submission"
}, ts = {
	key: 1,
	class: "tag submission"
}, ns = { class: "tag" }, rs = { class: "tag level" }, is = ["title"], as = ["title"], os = {
	key: 3,
	class: "tag format"
}, ss = {
	key: 4,
	class: "tag application"
}, cs = {
	key: 5,
	class: "tag flash"
}, ls = ["title"], us = {
	key: 4,
	class: "health"
}, ds = ["aria-label"], fs = [
	"href",
	"title",
	"aria-label"
], ps = {
	key: 6,
	class: "note submission-by"
}, ms = { class: "card-foot" }, hs = ["aria-label"], gs = { class: "rating-label sr-only" }, _s = { class: "stars" }, vs = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"onClick"
], ys = ["title"], bs = ["role"], xs = {
	__name: "ResourceCard",
	props: {
		game: Object,
		context: Object,
		onAction: Function
	},
	setup(r) {
		let o = r, u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(!1), _ = /* @__PURE__ */ W(!1), y = /* @__PURE__ */ W({
			title: "",
			notes: "",
			url: "",
			area: "",
			language: ""
		}), b = $(() => o.context.backendMode === "remote" && ["teacher-link", "teacher-package"].includes(o.game.provider) && !!o.game.external_id && (o.context.isTeacher && o.game.owned === !0 || o.context.isAdmin)), ee = $(() => o.game.provider === "teacher-link");
		function x() {
			let e = Array.isArray(o.game.language) ? o.game.language[0] || "" : o.game.language || "";
			y.value = {
				title: o.game.title || "",
				notes: o.game.notes || "",
				url: o.game.url || "",
				area: o.game.area || "",
				language: e
			}, d.value = "", f.value = !1, _.value = !0;
		}
		async function te() {
			let e = {
				...y.value,
				title: y.value.title.trim(),
				url: y.value.url.trim()
			};
			!e.title || ee.value && !N(e.url) ? (f.value = !0, d.value = "resource_invalid") : (await I("edit", {
				resource: {
					provider: o.game.provider,
					external_id: o.game.external_id
				},
				fields: e
			}), f.value || (_.value = !1, d.value = "resource_saved"));
		}
		function ne() {
			window.confirm(n("resource_delete_confirm", S.value)) && I("delete", { resource: {
				provider: o.game.provider,
				external_id: o.game.external_id
			} });
		}
		let re = $(() => s(o.game)), S = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.title_ca : e === "en" ? o.game.title_en : "") || o.game.title || n("no_title");
		}), C = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.notes_ca : e === "en" ? o.game.notes_en : "") || o.game.notes || n("no_notes");
		}), ie = $(() => !!(o.game.notes || o.game.notes_ca || o.game.notes_en)), ae = $(() => o.context.favorites.has(re.value)), w = $(() => o.context.userRatings.get(re.value) || 0), T = $(() => o.context.ratingSummary.get(re.value)), oe = $(() => o.context.brokenSummary.get(re.value)), E = $(() => o.context.userReports.has(re.value)), D = $(() => o.context.backendMode === "remote"), O = $(() => o.context.reportByUrl.get(l(o.game.url))), k = $(() => O.value ? O.value.ok ? "" : n(O.value.severity === "warning" ? "link_warn" : "link_error", O.value.error || `HTTP ${O.value.httpStatus || "error"}`) : o.context.isAdmin ? n("not_checked") : ""), A = $(() => (o.context, (o.game.levels || (o.game.level ? [o.game.level] : [n("no_level")])).map(i))), j = $(() => m.value || se.value === p), se = $(() => N(o.game.image) || p), M = $(() => N(o.game.url));
		function N(e) {
			if (!e) return "";
			try {
				let t = new URL(e, window.location.href);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password ? t.href : "";
			} catch {
				return "";
			}
		}
		let ce = $(() => {
			if (!M.value) return "";
			if (!o.game.flash) return M.value;
			let e = new URL("/flash.html", window.location.origin);
			return e.searchParams.set("url", M.value), e.searchParams.set("title", o.game.title || ""), e.href;
		}), P = $(() => {
			o.context;
			let e = t() === "va" ? "ca" : t();
			return (o.game.downloads || []).map((t) => ({
				name: t.name,
				url: N(t.url),
				label: t.labels?.[e] || t.labels?.es || t.name
			})).filter((e) => e.url);
		}), le = $(() => o.game.flash || o.game.provider === "teacher-package" || [
			"jclic",
			"llibres",
			"educrea"
		].includes(o.game.format));
		function F() {
			M.value && (o.game.flash ? h(M.value, o.game.title) : o.game.format === "jclic" ? g(M.value, o.game.title) : v(M.value, o.game.title, o.game.format === "llibres"));
		}
		async function I(e, t) {
			if (u.value || o.context.sessionChanging || ["hide", "unhide"].includes(e) && !o.context.isAdmin) return;
			let r = e === "report" ? o.context.isAdmin ? "report_broken_confirm_admin" : "report_broken_confirm" : e === "hide" ? "admin_hide_confirm" : e === "unhide" ? "admin_unhide_confirm" : null;
			if (!r || window.confirm(n(r, S.value))) {
				u.value = !0, d.value = "", f.value = !1;
				try {
					await o.onAction(e, re.value, t, o.context.epoch), e === "report" && (d.value = "report_broken_feedback");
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
				broken: O.value && !O.value.ok
			}]),
			"aria-busy": u.value
		}, [
			le.value ? (Y(), X("button", {
				key: 0,
				type: "button",
				class: "card-image-link",
				title: G(n)(r.game.flash ? "play_ruffle" : "open_game"),
				"aria-label": G(n)(r.game.flash ? "play_ruffle" : "open_game"),
				disabled: !M.value,
				onClick: F
			}, [Z("img", {
				class: Ie(["card-image", { placeholder: j.value }]),
				src: m.value ? G(p) : se.value,
				alt: r.game.title || G(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: i[0] ||= (e) => m.value = !0
			}, null, 42, Lo)], 8, Io)) : (Y(), X("a", {
				key: 1,
				class: "card-image-link",
				href: M.value || void 0,
				target: "_blank",
				rel: "noreferrer noopener",
				title: G(n)("open_game"),
				"aria-label": G(n)("open_game")
			}, [Z("img", {
				class: Ie(["card-image", { placeholder: j.value }]),
				src: m.value ? G(p) : se.value,
				alt: r.game.title || G(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: i[1] ||= (e) => m.value = !0
			}, null, 42, zo)], 8, Ro)),
			Z("div", Bo, [
				ce.value ? (Y(), X("a", {
					key: 0,
					class: "activity-link",
					href: ce.value,
					target: "_blank",
					rel: "noreferrer noopener",
					title: G(n)("activity_link"),
					"aria-label": G(n)("activity_link")
				}, [...i[10] ||= [Z("svg", {
					"aria-hidden": "true",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, [Z("path", { d: "M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 3l-1.7 1.7" }), Z("path", { d: "M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21l1.7-1.7" })], -1)]], 8, Vo)) : Q("", !0),
				Z("button", {
					type: "button",
					class: Ie(["fav-btn", { active: ae.value }]),
					title: G(n)(ae.value ? "favorite_remove" : "favorite_add"),
					"aria-label": G(n)(ae.value ? "favorite_remove" : "favorite_add"),
					"aria-pressed": ae.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: i[2] ||= (e) => I("favorite")
				}, "❤", 10, Ho),
				D.value ? (Y(), X("button", {
					key: 1,
					type: "button",
					class: Ie(["report-btn", { active: E.value }]),
					title: G(n)(E.value ? "report_broken_active" : "report_broken"),
					"aria-label": G(n)(E.value ? "report_broken_active" : "report_broken"),
					disabled: r.context.sessionChanging || u.value || E.value,
					onClick: i[3] ||= (e) => I("report")
				}, "⚠", 10, Uo)) : Q("", !0),
				D.value && r.context.isAdmin ? (Y(), X("button", {
					key: 2,
					type: "button",
					class: "admin-hide-btn",
					title: G(n)("admin_hide_resource"),
					"aria-label": G(n)("admin_hide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: i[4] ||= (e) => I("hide")
				}, "×", 8, Wo)) : Q("", !0),
				D.value && r.context.isAdmin && oe.value?.adminReported ? (Y(), X("button", {
					key: 3,
					type: "button",
					class: "admin-unhide-btn",
					title: G(n)("admin_unhide_resource"),
					"aria-label": G(n)("admin_unhide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: i[5] ||= (e) => I("unhide")
				}, "↩", 8, Go)) : Q("", !0),
				b.value ? (Y(), X("button", {
					key: 4,
					type: "button",
					class: "owner-edit-btn",
					title: G(n)("resource_edit"),
					"aria-label": G(n)("resource_edit"),
					disabled: r.context.sessionChanging || u.value,
					onClick: x
				}, "✎", 8, Ko)) : Q("", !0),
				b.value ? (Y(), X("button", {
					key: 5,
					type: "button",
					class: "owner-delete-btn",
					title: G(n)("resource_delete"),
					"aria-label": G(n)("resource_delete"),
					disabled: r.context.sessionChanging || u.value,
					onClick: ne
				}, "🗑", 8, qo)) : Q("", !0)
			]),
			Z("h3", Jo, R(S.value), 1),
			_.value ? (Y(), X("form", {
				key: 2,
				class: "resource-edit",
				onSubmit: Oo(te, ["prevent"])
			}, [
				Z("label", null, [Z("span", null, R(G(n)("submit_field_title")), 1), q(Z("input", {
					"onUpdate:modelValue": i[6] ||= (e) => y.value.title = e,
					class: "resource-edit-title",
					required: "",
					maxlength: "200"
				}, null, 512), [[_o, y.value.title]])]),
				ee.value ? (Y(), X("label", Yo, [Z("span", null, R(G(n)("submit_field_url")), 1), q(Z("input", {
					"onUpdate:modelValue": i[7] ||= (e) => y.value.url = e,
					class: "resource-edit-url",
					type: "url",
					required: "",
					maxlength: "2048"
				}, null, 512), [[_o, y.value.url]])])) : Q("", !0),
				Z("label", null, [Z("span", null, R(G(n)("submit_field_notes")), 1), q(Z("textarea", {
					"onUpdate:modelValue": i[8] ||= (e) => y.value.notes = e,
					class: "resource-edit-notes",
					rows: "3",
					maxlength: "2000"
				}, null, 512), [[_o, y.value.notes]])]),
				Z("div", Xo, [Z("button", {
					type: "submit",
					class: "btn-auth",
					disabled: u.value
				}, R(G(n)("resource_save")), 9, Zo), Z("button", {
					type: "button",
					class: "btn-auth secondary",
					disabled: u.value,
					onClick: i[9] ||= (e) => _.value = !1
				}, R(G(n)("resource_cancel")), 9, Qo)])
			], 32)) : Q("", !0),
			Z("div", $o, [
				r.game._isSubmission ? (Y(), X("span", es, R(G(n)("submission_badge")), 1)) : Q("", !0),
				r.game.provider === "teacher-package" || r.game.provider === "teacher-link" ? (Y(), X("span", ts, R(G(n)("teacher_publication")), 1)) : Q("", !0),
				Z("span", ns, R(G(e)(r.game.area || "General")), 1),
				Z("span", rs, R(A.value[0]), 1),
				A.value.length > 1 ? (Y(), X("span", {
					key: 2,
					class: "tag more",
					title: A.value.slice(1).join(", ")
				}, "+" + R(A.value.length - 1), 9, is)) : Q("", !0),
				Z("span", {
					class: "tag lang",
					title: G(c)(r.game) || G(n)("catalogue_no_language")
				}, R(G(c)(r.game) || G(n)("catalogue_no_language")), 9, as),
				[
					"jclic",
					"h5p",
					"eduhoot",
					"scorm",
					"llibres",
					"educrea"
				].includes(r.game.format) || r.game.provider === "teacher-package" && r.game.format ? (Y(), X("span", os, R(r.game.format.toUpperCase()), 1)) : Q("", !0),
				G(a)(r.game) ? (Y(), X("span", ss, R(G(a)(r.game)), 1)) : Q("", !0),
				r.game.flash ? (Y(), X("span", cs, "Flash")) : Q("", !0)
			]),
			ie.value ? (Y(), X("p", {
				key: 3,
				class: "note",
				title: C.value
			}, R(C.value), 9, ls)) : Q("", !0),
			k.value ? (Y(), X("p", us, R(k.value), 1)) : Q("", !0),
			P.value.length ? (Y(), X("ul", {
				key: 5,
				class: "downloads",
				"aria-label": G(n)("download_formats")
			}, [(Y(!0), X(J, null, Lr(P.value, (e) => (Y(), X("li", { key: e.name }, [Z("a", {
				href: e.url,
				download: "",
				title: G(n)("download_format", e.label),
				"aria-label": G(n)("download_format", e.label)
			}, R(e.label), 9, fs)]))), 128))], 8, ds)) : Q("", !0),
			r.game._isSubmission && r.game._submittedBy ? (Y(), X("p", ps, R(G(n)("submission_by", r.game._submittedBy)), 1)) : Q("", !0),
			Z("div", ms, [Z("div", {
				class: "rating",
				role: "group",
				"aria-label": G(n)("rating_group_label")
			}, [
				Z("span", gs, R(G(n)("rating_label")), 1),
				Z("div", _s, [(Y(), X(J, null, Lr(5, (e) => Z("button", {
					key: e,
					class: Ie(["star-btn", { active: e <= w.value }]),
					type: "button",
					title: G(n)("rating_set", e),
					"aria-label": G(n)("rating_set", e),
					"aria-pressed": e <= w.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: (t) => I("rating", e)
				}, "★", 10, vs)), 64))]),
				D.value && T.value?.count ? (Y(), X("span", {
					key: 0,
					class: "rating-summary",
					title: G(n)("rating_avg", T.value.avg.toFixed(1), T.value.count)
				}, [Qi(R(T.value.avg.toFixed(1)) + " ", 1), Z("small", null, "(" + R(T.value.count) + ")", 1)], 8, ys)) : Q("", !0)
			], 8, hs)]),
			d.value ? (Y(), X("p", {
				key: 7,
				class: "report-feedback",
				role: f.value ? "alert" : "status"
			}, R(G(n)(d.value)), 9, bs)) : Q("", !0)
		], 10, Fo));
	}
}, Ss = { class: "filter-search" }, Cs = { class: "sr-only" }, ws = ["placeholder"], Ts = { class: "filter-bar" }, Es = ["aria-expanded"], Ds = {
	key: 0,
	class: "filters-count"
}, Os = { class: "filter-selects" }, ks = ["id", "onUpdate:modelValue"], As = { value: "" }, js = ["value"], Ms = ["aria-label", "title"], Ns = { value: "" }, Ps = { value: "recent" }, Fs = { key: 0 }, Is = { value: 0 }, Ls = ["value"], Rs = { class: "filter-checks" }, zs = { class: "check-wrap" }, Bs = { class: "check-wrap" }, Vs = {
	key: 0,
	id: "mineOnlyLabel",
	class: "check-wrap"
}, Hs = {
	key: 1,
	id: "brokenOnlyLabel",
	class: "check-wrap"
}, Us = {
	key: 2,
	id: "reportedOnlyLabel",
	class: "check-wrap"
}, Ws = { class: "results-head" }, Gs = { id: "resultCount" }, Ks = {
	key: 0,
	role: "alert"
}, qs = {
	key: 1,
	role: "status"
}, Js = ["aria-busy"], Ys = { class: "load-more-wrap" }, Xs = {
	key: 2,
	id: "emptyState",
	class: "empty"
}, Zs = {
	__name: "Catalogue",
	props: { onAction: Function },
	setup(a, { expose: c }) {
		let l = /* @__PURE__ */ gn({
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
		}), h = /* @__PURE__ */ W(48), g = $(() => [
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
		].filter((e) => m[e]).length), _ = /* @__PURE__ */ W(g.value > 0);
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
		}, l.value)), b = $(() => y.value.slice(0, h.value)), ee = $(() => ({
			level: d(l.value.games),
			language: u(l.value.games),
			area: f(l.value.games, "area"),
			format: f(l.value.games, "format")
		}));
		function x(e) {
			l.value = {
				...e,
				language: t()
			}, e.isAdmin || (m.onlyBroken = !1, m.onlyReported = !1);
		}
		function te() {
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
		return ir(m, () => {
			h.value = 48, te();
		}), c({ setContext: x }), (t, o) => (Y(), X(J, null, [
			(Y(), Ui(_r, { to: "#catalogueFilters" }, [
				Z("label", Ss, [Z("span", Cs, R(G(n)("search_label")), 1), q(Z("input", {
					id: "searchInput",
					"onUpdate:modelValue": o[0] ||= (e) => m.term = e,
					type: "search",
					autocomplete: "off",
					placeholder: G(n)("search_placeholder")
				}, null, 8, ws), [[_o, m.term]])]),
				Z("div", Ts, [Z("button", {
					id: "filtersToggle",
					type: "button",
					class: "filters-toggle",
					"aria-expanded": _.value,
					"aria-controls": "filterExtra",
					onClick: o[1] ||= (e) => _.value = !_.value
				}, [Qi(R(G(n)("filters_toggle")), 1), g.value ? (Y(), X("span", Ds, R(g.value), 1)) : Q("", !0)], 8, Es)]),
				Z("div", {
					id: "filterExtra",
					class: Ie(["filter-extra", { open: _.value }])
				}, [Z("div", Os, [
					(Y(!0), X(J, null, Lr([
						{
							id: "levelFilter",
							field: "selectedLevel",
							options: "level",
							label: "level",
							format: G(i)
						},
						{
							id: "languageFilter",
							field: "selectedLanguage",
							options: "language",
							label: "language",
							format: G(r)
						},
						{
							id: "areaFilter",
							field: "selectedArea",
							options: "area",
							label: "area",
							format: G(e)
						},
						{
							id: "formatFilter",
							field: "selectedFormat",
							options: "format",
							label: "format",
							format: (e) => e
						}
					], (e) => (Y(), X("label", { key: e.id }, [Z("span", null, R(G(n)(e.label + "_label")), 1), q(Z("select", {
						id: e.id,
						"onUpdate:modelValue": (t) => m[e.field] = t
					}, [Z("option", As, R(G(n)(e.label + "_all")), 1), (Y(!0), X(J, null, Lr(ee.value[e.options], (t) => (Y(), X("option", {
						key: t,
						value: t
					}, R(e.format(t)), 9, js))), 128))], 8, ks), [[xo, m[e.field]]])]))), 128)),
					Z("label", null, [
						Z("span", null, R(G(n)("sort_label")), 1),
						q(Z("select", {
							id: "sortFilter",
							"onUpdate:modelValue": o[2] ||= (e) => m.sort = e,
							"aria-label": G(n)("sort_label"),
							title: G(n)("sort_recent_help")
						}, [Z("option", Ns, R(G(n)("sort_default")), 1), Z("option", Ps, R(G(n)("sort_recent")), 1)], 8, Ms), [[xo, m.sort]]),
						m.sort === "recent" ? (Y(), X("small", Fs, R(G(n)("sort_recent_help")), 1)) : Q("", !0)
					]),
					Z("label", null, [Z("span", null, R(G(n)("rating_min_label")), 1), q(Z("select", {
						id: "ratingFilter",
						"onUpdate:modelValue": o[3] ||= (e) => m.minRating = e
					}, [Z("option", Is, R(G(n)("rating_all_filter")), 1), (Y(), X(J, null, Lr(5, (e) => Z("option", {
						key: e,
						value: e
					}, R(e) + "★" + R(e < 5 ? "+" : ""), 9, Ls)), 64))], 512), [[
						xo,
						m.minRating,
						void 0,
						{ number: !0 }
					]])])
				]), Z("div", Rs, [
					Z("label", zs, [q(Z("input", {
						id: "favoritesOnly",
						"onUpdate:modelValue": o[4] ||= (e) => m.onlyFavorites = e,
						type: "checkbox"
					}, null, 512), [[vo, m.onlyFavorites]]), Z("span", null, R(G(n)("favorites_only")), 1)]),
					Z("label", Bs, [q(Z("input", {
						id: "submissionsOnly",
						"onUpdate:modelValue": o[5] ||= (e) => m.onlySubmissions = e,
						type: "checkbox"
					}, null, 512), [[vo, m.onlySubmissions]]), Z("span", null, R(G(n)("submissions_only")), 1)]),
					l.value.isTeacher ? (Y(), X("label", Vs, [q(Z("input", {
						id: "mineOnly",
						"onUpdate:modelValue": o[6] ||= (e) => m.onlyMine = e,
						type: "checkbox"
					}, null, 512), [[vo, m.onlyMine]]), Z("span", null, R(G(n)("mine_only")), 1)])) : Q("", !0),
					l.value.isAdmin ? (Y(), X("label", Hs, [q(Z("input", {
						id: "brokenOnly",
						"onUpdate:modelValue": o[7] ||= (e) => m.onlyBroken = e,
						type: "checkbox"
					}, null, 512), [[vo, m.onlyBroken]]), Z("span", null, R(G(n)("broken_only")), 1)])) : Q("", !0),
					l.value.isAdmin ? (Y(), X("label", Us, [q(Z("input", {
						id: "reportedOnly",
						"onUpdate:modelValue": o[8] ||= (e) => m.onlyReported = e,
						type: "checkbox"
					}, null, 512), [[vo, m.onlyReported]]), Z("span", null, R(G(n)("reported_only")), 1)])) : Q("", !0),
					g.value ? (Y(), X("button", {
						key: 3,
						type: "button",
						id: "filtersClear",
						class: "filters-clear",
						onClick: v
					}, R(G(n)("filters_clear")), 1)) : Q("", !0)
				])], 2)
			])),
			Z("div", Ws, [Z("h2", null, R(G(n)("section_title")), 1), Z("p", Gs, R(G(n)("result_count", y.value.length, l.value.games.length)), 1)]),
			l.value.error ? (Y(), X("p", Ks, R(G(n)("catalogue_load_error")), 1)) : Q("", !0),
			l.value.loading ? (Y(), X("p", qs, R(G(n)("catalogue_loading")), 1)) : Q("", !0),
			Z("div", {
				id: "grid",
				class: "grid",
				"aria-live": "polite",
				"aria-busy": l.value.loading
			}, [(Y(!0), X(J, null, Lr(b.value, (e, t) => (Y(), Ui(xs, {
				key: l.value.epoch + ":" + G(s)(e) + ":" + t,
				game: e,
				context: l.value,
				"on-action": a.onAction
			}, null, 8, [
				"game",
				"context",
				"on-action"
			]))), 128))], 8, Js),
			Z("div", Ys, [y.value.length > b.value.length ? (Y(), X("button", {
				key: 0,
				id: "loadMoreBtn",
				class: "btn-load-more",
				type: "button",
				onClick: o[9] ||= (e) => h.value += 48
			}, R(G(n)("load_more", y.value.length - b.value.length)), 1)) : Q("", !0)]),
			!y.value.length && !l.value.loading ? (Y(), X("p", Xs, R(G(n)("empty")), 1)) : Q("", !0)
		], 64));
	}
}, Qs = {
	key: 0,
	id: "authPanel",
	class: "auth-panel",
	"aria-live": "polite"
}, $s = { class: "auth-actions" }, ec = ["aria-disabled", "href"], tc = ["disabled"], nc = ["disabled"], rc = ["disabled", "aria-expanded"], ic = {
	key: 0,
	id: "publishLoginNotice",
	class: "publish-login-notice",
	role: "status"
}, ac = ["href"], oc = {
	key: 1,
	role: "alert"
}, sc = {
	id: "studentDialogTitle",
	class: "submit-dialog-title"
}, cc = { class: "submit-fields" }, lc = ["disabled"], uc = ["disabled"], dc = ["role"], fc = { class: "submit-actions" }, pc = ["disabled"], mc = {
	__name: "Access",
	props: {
		onSessionChange: Function,
		onPublishPackage: Function,
		onBusy: Function,
		onIdentity: Function
	},
	setup(e, { expose: r }) {
		let i = e, a = /* @__PURE__ */ gn({
			backendMode: "local",
			epoch: -1,
			language: t()
		}), o = /* @__PURE__ */ W({}), s = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(!1), l = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(), f = /* @__PURE__ */ W(), p = /* @__PURE__ */ W(""), h = /* @__PURE__ */ W(""), g = 0, _ = !0;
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
		let x = /* @__PURE__ */ W(!1);
		function te() {
			return o.value.logged_in === !0 && !o.value.student_logged_in;
		}
		function ne() {
			s.value || c.value || (te() ? (x.value = !1, i.onPublishPackage?.()) : x.value = !0);
		}
		let re = typeof BroadcastChannel == "function" ? new BroadcastChannel("recursos-session") : null;
		re && (re.onmessage = () => {
			_ && i.onSessionChange();
		});
		function ie() {
			return re?.postMessage("changed"), i.onSessionChange();
		}
		async function ae() {
			if (!_ || s.value || c.value || !o.value.logged_in && !o.value.student_logged_in) return;
			let e = g, t = o.value, n = await ee();
			_ && e === g && !s.value && [
				"logged_in",
				"student_logged_in",
				"student_code",
				"sub",
				"admin"
			].some((e) => n[e] !== t[e]) && await i.onSessionChange();
		}
		function w() {
			return "/api/auth/login";
		}
		async function T() {
			let e = ++g, t = a.value.epoch;
			o.value = {}, c.value = !0;
			let n = await ee();
			_ && e === g && t === m.preferenceEpoch && (o.value = n, m.isTeacher = te(), c.value = !1, i.onIdentity());
		}
		function oe(e) {
			let n = e.epoch !== a.value.epoch || e.backendMode !== a.value.backendMode;
			a.value = {
				...e,
				language: t()
			}, n && (b(), x.value = !1, o.value = {}, c.value = !1, ++g, _ && e.backendMode === "remote" && T());
		}
		async function E() {
			s.value || (y(), d.value.showModal(), await zn(), f.value?.focus());
		}
		async function D() {
			if (s.value || !_ || a.value.epoch !== m.preferenceEpoch) return;
			let e = p.value.trim(), t = h.value.trim();
			if (h.value = "", !e || !t) l.value = "student_login_missing", u.value = !0;
			else {
				s.value = !0, i.onBusy(!0), l.value = "student_login_loading", u.value = !1;
				try {
					let n = S({
						publicCode: e,
						pin: t
					});
					if (t = "", await n, !_) return;
					b(), await ie();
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
					await C(), _ && await ie();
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
			e.persisted && (_ = !0, await i.onSessionChange(), T());
		}
		return Pr(() => {
			window.addEventListener("focus", ae), window.addEventListener("pagehide", k), window.addEventListener("pageshow", A);
		}), Fr(() => {
			k(), re?.close(), window.removeEventListener("focus", ae), window.removeEventListener("pagehide", k), window.removeEventListener("pageshow", A);
		}), r({ setContext: oe }), (e, t) => (Y(), X(J, null, [
			(Y(), Ui(_r, { to: "#authMount" }, [a.value.backendMode === "remote" ? (Y(), X("div", Qs, [
				Z("div", $s, [
					!c.value && !o.value.central ? (Y(), X("a", {
						key: 0,
						id: "loginBtn",
						class: "btn-auth secondary",
						onClick: t[0] ||= (e) => {
							s.value && e.preventDefault();
						},
						"aria-disabled": s.value,
						href: o.value.logged_in ? "/api/auth/logout" : "/api/auth/login"
					}, R(v(o.value.logged_in ? "logout_btn" : "login_btn")), 9, ec)) : Q("", !0),
					!o.value.central && !o.value.student_logged_in ? (Y(), X("button", {
						key: 1,
						id: "studentLoginBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: E
					}, R(v("student_login_btn")), 9, tc)) : o.value.central ? Q("", !0) : (Y(), X("button", {
						key: 2,
						id: "studentLogoutBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: O
					}, R(v("student_logout_btn", o.value.student_code || "")), 9, nc)),
					Z("button", {
						id: "publishPackageBtn",
						class: "btn-auth",
						disabled: s.value || c.value,
						"aria-expanded": x.value && !te(),
						onClick: ne
					}, R(v("package_btn")), 9, rc)
				]),
				x.value && !te() && !c.value ? (Y(), X("p", ic, [Qi(R(v(o.value.student_logged_in ? "publish_login_student" : "publish_login_required")) + " ", 1), Z("a", {
					id: "publishLoginLink",
					href: w()
				}, R(v("publish_login_link")), 9, ac)])) : Q("", !0),
				l.value === "session_error" ? (Y(), X("p", oc, R(v(l.value)), 1)) : Q("", !0)
			])) : Q("", !0)])),
			(Y(), Ui(_r, { to: "#prefsMount" }, [Z("p", {
				id: "personalPrefsNote",
				class: Ie(["personal-note", { remote: a.value.backendMode === "remote" }])
			}, R(v(a.value.backendMode === "remote" ? "personal_prefs_note_remote" : "personal_prefs_note_local")), 3)])),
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
			}, [Z("h2", sc, R(v("student_dialog_title")), 1), Z("form", {
				id: "studentForm",
				onSubmit: Oo(D, ["prevent"])
			}, [
				Z("div", cc, [Z("label", null, [Z("span", null, R(v("student_code_label")), 1), q(Z("input", {
					ref_key: "codeInput",
					ref: f,
					id: "studentCode",
					"onUpdate:modelValue": t[1] ||= (e) => p.value = e,
					type: "text",
					required: "",
					autocomplete: "off",
					maxlength: "12",
					disabled: s.value
				}, null, 8, lc), [[_o, p.value]])]), Z("label", null, [Z("span", null, R(v("student_pin_label")), 1), q(Z("input", {
					id: "studentPin",
					"onUpdate:modelValue": t[2] ||= (e) => h.value = e,
					type: "password",
					required: "",
					inputmode: "numeric",
					autocomplete: "off",
					disabled: s.value
				}, null, 8, uc), [[_o, h.value]])])]),
				l.value ? (Y(), X("p", {
					key: 0,
					id: "studentFeedback",
					class: Ie(["submit-feedback", { error: u.value }]),
					role: u.value ? "alert" : "status"
				}, R(v(l.value)), 11, dc)) : Q("", !0),
				Z("div", fc, [Z("button", {
					id: "studentCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: b
				}, R(v("submit_cancel")), 1), Z("button", {
					id: "studentSendBtn",
					class: "btn-auth",
					disabled: s.value
				}, R(v("student_send")), 9, pc)])
			], 32)], 544)
		], 64));
	}
}, hc = ["aria-busy"], gc = { id: "sourcesTitle" }, _c = ["disabled"], vc = {
	key: 0,
	role: "status"
}, yc = {
	key: 1,
	role: "alert"
}, bc = {
	key: 2,
	role: "status"
}, xc = {
	id: "sourcesList",
	class: "sources-list"
}, Sc = {
	__name: "Sources",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ gn({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), a = /* @__PURE__ */ W([]), o = /* @__PURE__ */ W(!1), s = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(!0), l = 0;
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
				let n = await ne();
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
		return Pr(() => {
			window.addEventListener("pagehide", g), window.addEventListener("pageshow", _);
		}), Fr(() => {
			g(), window.removeEventListener("pagehide", g), window.removeEventListener("pageshow", _);
		}), r({ setContext: h }), (e, t) => c.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" ? (Y(), X("section", {
			key: 0,
			id: "sourcesPanel",
			class: "sources-panel",
			"aria-labelledby": "sourcesTitle",
			"aria-busy": o.value
		}, [
			Z("h2", gc, R(d("sources_title")), 1),
			Z("button", {
				id: "sourcesRefresh",
				class: "btn-auth secondary",
				disabled: o.value,
				onClick: p
			}, R(d("sources_refresh")), 9, _c),
			o.value ? (Y(), X("p", vc, R(d("sources_loading")), 1)) : s.value ? (Y(), X("p", yc, R(d("sources_error")), 1)) : a.value.length ? Q("", !0) : (Y(), X("p", bc, R(d("sources_empty")), 1)),
			Z("div", xc, [(Y(!0), X(J, null, Lr(a.value, (e, t) => (Y(), X("div", {
				key: e.provider + ":" + t,
				class: "source-row"
			}, [
				Z("strong", null, R(e.provider), 1),
				Z("span", null, R(d("sources_summary", e.resources ?? 0, e.last_sync?.status || "—", f(e.last_sync?.finished_at))), 1),
				Z("span", null, R(d("sources_counts", e.last_sync?.fetched ?? "—", e.last_sync?.created ?? "—", e.last_sync?.updated ?? "—", e.last_sync?.errors ?? "—")), 1)
			]))), 128))])
		], 8, hc)) : Q("", !0);
	}
}, Cc = ["aria-busy"], wc = {
	key: 0,
	role: "alert"
}, Tc = {
	key: 1,
	role: "status"
}, Ec = { class: "sources-list" }, Dc = {
	key: 0,
	class: "proposal-notes"
}, Oc = ["href"], kc = {
	key: 2,
	class: "review-feedback"
}, Ac = { class: "review-actions" }, jc = ["disabled", "onClick"], Mc = ["disabled", "onClick"], Nc = {
	__name: "Reviews",
	props: { onChanged: {
		type: Function,
		default: null
	} },
	setup(r, { expose: i }) {
		let a = r, o = /* @__PURE__ */ gn({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), s = /* @__PURE__ */ W([]), c = /* @__PURE__ */ W(!1), l = /* @__PURE__ */ W(!1), u = /* @__PURE__ */ W(""), d = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!0), p = 0;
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
				s.value = Array.isArray(r) ? r : [], await zn(), e === p && h() && location.hash === "#reviewsApp" && document.querySelector("#reviewsApp")?.scrollIntoView({ block: "start" });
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
		function ee(e) {
			let n = e.epoch !== o.value.epoch || e.isAdmin !== o.value.isAdmin || e.backendMode !== o.value.backendMode || e.sessionChanging !== o.value.sessionChanging;
			o.value = {
				...e,
				language: t()
			}, n && (++p, s.value = [], u.value = "", l.value = !1, c.value = !1, h() && _());
		}
		function x() {
			f.value = !1, ++p, s.value = [], c.value = !1;
		}
		function te(e) {
			e.persisted && (f.value = !0, h() && _());
		}
		return Pr(() => {
			window.addEventListener("pagehide", x), window.addEventListener("pageshow", te);
		}), Fr(() => {
			x(), window.removeEventListener("pagehide", x), window.removeEventListener("pageshow", te);
		}), i({ setContext: ee }), (t, n) => f.value && !o.value.sessionChanging && o.value.isAdmin && o.value.backendMode === "remote" && (s.value.length || l.value || u.value) ? (Y(), X("section", {
			key: 0,
			id: "reviewsPanel",
			class: "sources-panel",
			"aria-busy": c.value
		}, [
			Z("h2", null, R(g("proposals_title")), 1),
			l.value ? (Y(), X("p", wc, R(g("proposals_error")), 1)) : Q("", !0),
			u.value ? (Y(), X("p", Tc, R(u.value), 1)) : Q("", !0),
			Z("div", Ec, [(Y(!0), X(J, null, Lr(s.value, (t) => (Y(), X("article", {
				key: t.id,
				class: "source-row review-row proposal-row"
			}, [
				Z("strong", null, R(t.title), 1),
				Z("span", null, [
					Qi(R(t.submitted_by || g("proposals_anonymous")), 1),
					t.area ? (Y(), X(J, { key: 0 }, [Qi(" · " + R(G(e)(t.area) || t.area), 1)], 64)) : Q("", !0),
					t.language ? (Y(), X(J, { key: 1 }, [Qi(" · " + R(t.language), 1)], 64)) : Q("", !0),
					y(t.created_at) ? (Y(), X(J, { key: 2 }, [Qi(" · " + R(y(t.created_at)), 1)], 64)) : Q("", !0)
				]),
				t.notes ? (Y(), X("span", Dc, R(t.notes), 1)) : Q("", !0),
				v(t.url) ? (Y(), X("a", {
					key: 1,
					class: "proposal-url",
					href: v(t.url),
					target: "_blank",
					rel: "noopener noreferrer"
				}, R(t.url), 9, Oc)) : (Y(), X("span", kc, R(g("proposals_bad_url")), 1)),
				Z("div", Ac, [Z("button", {
					class: "btn-auth",
					type: "button",
					disabled: d.value === t.id || !v(t.url),
					onClick: (e) => b(t, "approve")
				}, R(g("proposals_approve")), 9, jc), Z("button", {
					class: "btn-auth secondary",
					type: "button",
					disabled: d.value === t.id,
					onClick: (e) => b(t, "reject")
				}, R(g("proposals_reject")), 9, Mc)])
			]))), 128))])
		], 8, Cc)) : Q("", !0);
	}
}, Pc = {
	id: "packageDialogTitle",
	class: "submit-dialog-title"
}, Fc = ["aria-label"], Ic = ["checked", "disabled"], Lc = ["checked", "disabled"], Rc = { class: "package-intro" }, zc = ["disabled"], Bc = { key: 0 }, Vc = { key: 1 }, Hc = ["accept"], Uc = {
	key: 2,
	id: "packageGuide",
	class: "package-guide"
}, Wc = { class: "package-guide-subtitle" }, Gc = ["required"], Kc = { key: 0 }, qc = ["value"], Jc = { key: 3 }, Yc = ["value"], Xc = ["value"], Zc = {
	key: 4,
	class: "package-licenses"
}, Qc = ["value", "onUpdate:modelValue"], $c = { class: "package-confirm" }, el = ["role"], tl = { class: "submit-actions" }, nl = ["disabled"], rl = {
	class: "package-mine",
	"aria-labelledby": "packageMineTitle"
}, il = { id: "packageMineTitle" }, al = { key: 0 }, ol = {
	key: 1,
	id: "packageMineEmpty"
}, sl = {
	key: 2,
	id: "packageMineList"
}, cl = { class: "package-mine-title" }, ll = { class: "tag format" }, ul = { class: "package-mine-size" }, dl = { class: "package-mine-actions" }, fl = ["disabled", "onClick"], pl = ["disabled", "onClick"], ml = ["disabled", "onClick"], hl = ["accept"], gl = {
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
		]), h = /* @__PURE__ */ gn({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), g = /* @__PURE__ */ W(), ee = /* @__PURE__ */ W(), ne = /* @__PURE__ */ W(), S = /* @__PURE__ */ W(!1), C = /* @__PURE__ */ W(""), w = /* @__PURE__ */ W(!1), T = /* @__PURE__ */ W([]), oe = /* @__PURE__ */ W(!1), E = /* @__PURE__ */ W(""), D = /* @__PURE__ */ an({
			title: "",
			description: "",
			area: "",
			stage: "",
			language: "",
			license: "CC BY-SA",
			author: "",
			confirm: !1
		}), O = /* @__PURE__ */ gn(null), k = /* @__PURE__ */ W("file"), A = /* @__PURE__ */ W(""), j = 0, se = !0, M = $(() => f(h.value.games, "area")), N = $(() => u(h.value.games)), ce = y.join(",");
		function P(e, ...t) {
			return h.value.language, n(e, ...t);
		}
		function le(e) {
			return e >= 1048576 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
		}
		function F(e) {
			return p.has(e?.code) ? e.code : e?.status === 401 ? "package_error_session" : "package_error";
		}
		function I(e) {
			if (!e) return "package_error_no_file";
			let t = e.name.toLowerCase();
			return y.some((e) => t.endsWith(e)) ? e.size > b ? "package_too_large" : e.size ? "" : "package_empty" : "package_extension_not_allowed";
		}
		function ue(e) {
			try {
				let t = new URL(e);
				return t.hostname === "share.gemini.google" || t.hostname === "gemini.google.com" && t.pathname.startsWith("/share/") || t.hostname === "g.co" && t.pathname.startsWith("/gemini/share/");
			} catch {
				return !1;
			}
		}
		function L(e) {
			try {
				let t = new URL(e);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password;
			} catch {
				return !1;
			}
		}
		function de(e) {
			S.value || (k.value = e, C.value = "", w.value = !1);
		}
		function fe() {
			A.value = "", Object.assign(D, {
				title: "",
				description: "",
				area: "",
				stage: "",
				language: "",
				license: "CC BY-SA",
				author: "",
				confirm: !1
			}), O.value = null, ee.value && (ee.value.value = ""), C.value = "", w.value = !1;
		}
		function pe() {
			++j, g.value?.open && (_(), g.value.close()), fe(), E.value = "", T.value = [], oe.value = !1, ne.value && (ne.value.value = "");
		}
		function me(e) {
			(e.epoch !== h.value.epoch || e.backendMode !== h.value.backendMode) && pe(), h.value = {
				...e,
				language: t()
			};
		}
		async function he() {
			let e = j;
			oe.value = !0;
			try {
				let t = await te();
				e === j && (T.value = t);
			} catch {
				e === j && (T.value = []);
			} finally {
				e === j && (oe.value = !1);
			}
		}
		async function ge() {
			se && h.value.backendMode === "remote" && h.value.epoch === m.preferenceEpoch && !S.value && (fe(), ++j, g.value.showModal(), he(), await zn(), ee.value?.focus());
		}
		function _e(e) {
			O.value = e.target.files?.[0] || null;
			let t = O.value ? I(O.value) : "";
			C.value = t, w.value = !!t;
		}
		async function ve() {
			try {
				await s.onChanged?.();
			} catch {}
		}
		async function ye() {
			if (S.value || !se) return;
			let e = k.value === "link", t = (e ? D.title.trim() && L(A.value.trim()) ? "" : "resource_invalid" : I(O.value)) || (D.confirm ? "" : "package_error_confirm");
			if (t) {
				C.value = t, w.value = !0;
				return;
			}
			let n = j;
			S.value = !0, w.value = !1, C.value = e ? ue(A.value.trim()) ? "link_checking" : "link_publishing" : "package_uploading";
			try {
				if (e) {
					if (await ie({
						title: D.title.trim(),
						url: A.value.trim(),
						notes: D.description,
						area: D.area || "General",
						language: D.language,
						name: D.author
					}, !0), n !== j) return;
					fe(), C.value = "link_published", await ve();
					return;
				}
				if (await ae(O.value, {
					Title: D.title,
					Description: D.description,
					Subject: D.area,
					Stage: D.stage,
					Language: D.language,
					License: D.license,
					Author: D.author
				}), n !== j) return;
				fe(), C.value = "package_published", await Promise.all([he(), ve()]);
			} catch (e) {
				n === j && (C.value = e?.detail === "gemini_chat_not_resource" ? "link_gemini_chat" : k.value === "link" ? "link_publish_error" : F(e), w.value = !0);
			} finally {
				S.value = !1;
			}
		}
		function be(e) {
			S.value || (E.value = e, ne.value.value = "", ne.value.click());
		}
		async function xe(e) {
			let t = e.target.files?.[0], n = E.value;
			if (!t || !n) return;
			let r = I(t);
			if (r) {
				C.value = r, w.value = !0;
				return;
			}
			let i = j;
			S.value = !0, w.value = !1, C.value = "package_uploading";
			try {
				if (await re(n, t), i !== j) return;
				C.value = "package_replaced", await Promise.all([he(), ve()]);
			} catch (e) {
				i === j && (C.value = F(e), w.value = !0);
			} finally {
				S.value = !1, E.value = "";
			}
		}
		async function Se(e) {
			if (S.value || !window.confirm(P("package_delete_confirm", e.title))) return;
			let t = j;
			S.value = !0, w.value = !1, C.value = "";
			try {
				if (await x(e.package_id), t !== j) return;
				C.value = "package_deleted", await Promise.all([he(), ve()]);
			} catch (e) {
				t === j && (C.value = F(e), w.value = !0);
			} finally {
				S.value = !1;
			}
		}
		function Ce(e) {
			v(e.play_url, e.title);
		}
		function we() {
			se = !1, pe();
		}
		function Te() {
			se = !0;
		}
		return Pr(() => {
			window.addEventListener("pagehide", we), window.addEventListener("pageshow", Te);
		}), Fr(() => {
			we(), window.removeEventListener("pagehide", we), window.removeEventListener("pageshow", Te);
		}), o({
			setContext: me,
			open: ge
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: g,
			id: "packageDialog",
			class: "submit-dialog package-dialog",
			"aria-labelledby": "packageDialogTitle",
			onCancel: n[10] ||= (e) => {
				e.target === g.value && pe();
			},
			onClick: n[11] ||= (e) => {
				e.target === g.value && pe();
			}
		}, [
			Z("h2", Pc, R(P("package_dialog_title")), 1),
			Z("div", {
				class: "package-kind",
				role: "radiogroup",
				"aria-label": P("package_kind_label")
			}, [Z("label", null, [Z("input", {
				id: "packageKindFile",
				type: "radio",
				name: "packageKind",
				value: "file",
				checked: k.value === "file",
				disabled: S.value,
				onChange: n[0] ||= (e) => de("file")
			}, null, 40, Ic), Z("span", null, R(P("package_kind_file")), 1)]), Z("label", null, [Z("input", {
				id: "packageKindLink",
				type: "radio",
				name: "packageKind",
				value: "link",
				checked: k.value === "link",
				disabled: S.value,
				onChange: n[1] ||= (e) => de("link")
			}, null, 40, Lc), Z("span", null, R(P("package_kind_link")), 1)])], 8, Fc),
			Z("p", Rc, R(P(k.value === "link" ? "link_publish_intro" : "package_intro")), 1),
			Z("form", {
				id: "packageForm",
				onSubmit: Oo(ye, ["prevent"])
			}, [
				Z("fieldset", {
					class: "submit-fields",
					disabled: S.value
				}, [
					k.value === "link" ? (Y(), X("label", Bc, [Z("span", null, R(P("submit_field_url")), 1), q(Z("input", {
						id: "packageUrl",
						"onUpdate:modelValue": n[2] ||= (e) => A.value = e,
						type: "url",
						inputmode: "url",
						placeholder: "https://",
						maxlength: "2048",
						required: ""
					}, null, 512), [[_o, A.value]])])) : (Y(), X("label", Vc, [
						Z("span", null, R(P("package_field_file")), 1),
						Z("input", {
							ref_key: "fileInput",
							ref: ee,
							id: "packageFile",
							type: "file",
							accept: G(ce),
							required: "",
							onChange: _e
						}, null, 40, Hc),
						Z("small", null, R(P("package_field_file_help")), 1)
					])),
					k.value === "file" ? (Y(), X("details", Uc, [
						Z("summary", null, R(P("package_guide_title")), 1),
						Z("dl", null, [(Y(), X(J, null, Lr([
							"html",
							"zip",
							"scorm",
							"elpx",
							"h5p"
						], (e) => (Y(), X(J, { key: e }, [Z("dt", null, R(P("package_guide_" + e + "_name")), 1), Z("dd", null, R(P("package_guide_" + e)), 1)], 64))), 64))]),
						Z("p", Wc, R(P("package_guide_tips_title")), 1),
						Z("ul", null, [(Y(), X(J, null, Lr([
							"index",
							"paths",
							"case",
							"browser",
							"external",
							"limits"
						], (e) => Z("li", { key: e }, R(P("package_guide_tip_" + e)), 1)), 64))])
					])) : Q("", !0),
					Z("label", null, [
						Z("span", null, R(P("package_field_title")), 1),
						q(Z("input", {
							id: "packageTitle",
							"onUpdate:modelValue": n[3] ||= (e) => D.title = e,
							maxlength: "200",
							required: k.value === "link"
						}, null, 8, Gc), [[_o, D.title]]),
						k.value === "file" ? (Y(), X("small", Kc, R(P("package_field_title_help")), 1)) : Q("", !0)
					]),
					Z("label", null, [Z("span", null, R(P("package_field_description")), 1), q(Z("textarea", {
						id: "packageDescription",
						"onUpdate:modelValue": n[4] ||= (e) => D.description = e,
						rows: "3",
						maxlength: "2000"
					}, null, 512), [[_o, D.description]])]),
					Z("label", null, [Z("span", null, R(P("area_label")), 1), q(Z("select", {
						id: "packageArea",
						"onUpdate:modelValue": n[5] ||= (e) => D.area = e
					}, [n[12] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, Lr(M.value, (t) => (Y(), X("option", {
						key: t,
						value: t
					}, R(G(e)(t)), 9, qc))), 128))], 512), [[xo, D.area]])]),
					k.value === "file" ? (Y(), X("label", Jc, [Z("span", null, R(P("level_label")), 1), q(Z("select", {
						id: "packageStage",
						"onUpdate:modelValue": n[6] ||= (e) => D.stage = e
					}, [n[13] ||= Z("option", { value: "" }, "—", -1), (Y(), X(J, null, Lr(c, (e) => Z("option", {
						key: e,
						value: e
					}, R(G(i)(e)), 9, Yc)), 64))], 512), [[xo, D.stage]])])) : Q("", !0),
					Z("label", null, [Z("span", null, R(P("language_label")), 1), q(Z("select", {
						id: "packageLanguage",
						"onUpdate:modelValue": n[7] ||= (e) => D.language = e
					}, [n[14] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, Lr(N.value, (e) => (Y(), X("option", {
						key: e,
						value: e
					}, R(G(r)(e)), 9, Xc))), 128))], 512), [[xo, D.language]])]),
					k.value === "file" ? (Y(), X("fieldset", Zc, [Z("legend", null, R(P("package_field_license")), 1), (Y(), X(J, null, Lr(l, (e) => Z("label", {
						key: e,
						class: "package-license"
					}, [q(Z("input", {
						type: "radio",
						name: "packageLicense",
						value: e,
						"onUpdate:modelValue": (e) => D.license = e
					}, null, 8, Qc), [[bo, D.license]]), Z("span", null, [Z("strong", null, R(e), 1), Qi(" — " + R(P(d[e])), 1)])])), 64))])) : Q("", !0),
					Z("label", null, [
						Z("span", null, R(P("package_field_author")), 1),
						q(Z("input", {
							id: "packageAuthor",
							"onUpdate:modelValue": n[8] ||= (e) => D.author = e,
							maxlength: "120"
						}, null, 512), [[_o, D.author]]),
						Z("small", null, R(P("package_field_author_help")), 1)
					]),
					Z("label", $c, [q(Z("input", {
						id: "packageConfirm",
						type: "checkbox",
						"onUpdate:modelValue": n[9] ||= (e) => D.confirm = e
					}, null, 512), [[vo, D.confirm]]), Z("span", null, R(P("package_confirm")), 1)])
				], 8, zc),
				C.value ? (Y(), X("p", {
					key: 0,
					id: "packageFeedback",
					class: Ie(["submit-feedback", {
						error: w.value,
						ok: !w.value && ![
							"package_uploading",
							"link_publishing",
							"link_checking"
						].includes(C.value)
					}]),
					role: w.value ? "alert" : "status"
				}, R(P(C.value)), 11, el)) : Q("", !0),
				Z("div", tl, [Z("button", {
					id: "packageCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: pe
				}, R(P("dialog_close")), 1), Z("button", {
					id: "packageSendBtn",
					class: "btn-auth",
					disabled: S.value
				}, R(P("package_send")), 9, nl)])
			], 32),
			Z("section", rl, [
				Z("h3", il, R(P("package_mine_title")), 1),
				oe.value && !T.value.length ? (Y(), X("p", al, R(P("catalogue_loading")), 1)) : T.value.length ? (Y(), X("ul", sl, [(Y(!0), X(J, null, Lr(T.value, (e) => (Y(), X("li", { key: e.package_id }, [
					Z("span", cl, R(e.title), 1),
					Z("span", ll, R((e.format || "").toUpperCase()), 1),
					Z("span", ul, R(le(e.metadata_json?.size || 0)), 1),
					Z("span", dl, [
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => Ce(e)
						}, R(P("package_open")), 9, fl),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => be(e.package_id)
						}, R(P("package_replace")), 9, pl),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => Se(e)
						}, R(P("package_delete")), 9, ml)
					])
				]))), 128))])) : (Y(), X("p", ol, R(P("package_mine_empty")), 1)),
				Z("input", {
					ref_key: "replaceInput",
					ref: ne,
					id: "packageReplaceFile",
					type: "file",
					accept: G(ce),
					hidden: "",
					onChange: xe
				}, null, 40, hl)
			])
		], 544));
	}
};
// src/catalogue/main.js
function _l(e, t) {
	return Mo(Zs, t).mount(e);
}
function vl(e, t) {
	return Mo(mc, t).mount(e);
}
function yl(e, t) {
	return Mo(Sc, t).mount(e);
}
function bl(e, t) {
	return Mo(Nc, t).mount(e);
}
function xl(e, t) {
	return Mo(gl, t).mount(e);
}
export { vl as mountAccess, _l as mountCatalogue, xl as mountPackageUpload, bl as mountReviews, yl as mountSources };
