import { areaLabel as e, getLang as t, i18n as n, languageLabel as r, levelLabel as i } from "/scripts/i18n.js";
import { applicationLabel as a, computeFilteredGames as o, gameKey as s, gameLanguageText as c, normalizeUrl as l, uniqueLanguageValues as u, uniqueLevelValues as d, uniqueValues as f } from "/scripts/filters.js";
import { DEFAULT_GAME_IMAGE as p, state as m } from "/scripts/state.js";
import { openFlashDialog as h } from "/scripts/flash.js";
import { openJClicDialog as g } from "/scripts/jclic.js";
import { openIframeDialog as _ } from "/scripts/external.js";
import { PACKAGE_EXTENSIONS as v, PACKAGE_MAX_BYTES as y, authMe as b, deletePackage as x, listMyPackages as S, loadSources as ee, replacePackageFile as te, studentLogin as C, studentLogout as w, submitActivity as T, uploadPackage as ne } from "/scripts/api.js";
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function E(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var D = {}, re = [], O = () => {}, ie = () => !1, k = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ae = (e) => e.startsWith("onUpdate:"), oe = Object.assign, se = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, ce = Object.prototype.hasOwnProperty, A = (e, t) => ce.call(e, t), j = Array.isArray, M = (e) => pe(e) === "[object Map]", le = (e) => pe(e) === "[object Set]", ue = (e) => pe(e) === "[object Date]", N = (e) => typeof e == "function", P = (e) => typeof e == "string", F = (e) => typeof e == "symbol", I = (e) => typeof e == "object" && !!e, de = (e) => (I(e) || N(e)) && N(e.then) && N(e.catch), fe = Object.prototype.toString, pe = (e) => fe.call(e), me = (e) => pe(e).slice(8, -1), he = (e) => pe(e) === "[object Object]", ge = (e) => P(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, _e = /* @__PURE__ */ E(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ve = (e) => {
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
	if (j(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = P(r) ? Fe(r) : je(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (P(e) || I(e)) return e;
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
	if (P(e)) t = e;
	else if (j(e)) for (let n = 0; n < e.length; n++) {
		let r = Ie(e[n]);
		r && (t += r + " ");
	}
	else if (I(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Le = /* @__PURE__ */ E("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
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
	let r = M(e), i = M(t);
	if (r || i || (r = le(e), i = le(t), r || i)) return r && i ? Be(e, t, n) : !1;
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
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = F(e), i = F(t), r || i ? e === t : (r = j(e), i = j(t), r || i ? r && i ? He(e, t, n, ze) : !1 : (r = I(e), i = I(t), r || i ? !r || !i ? !1 : He(e, t, n, Ve) : String(e) === String(t))));
}
function We(e, t) {
	return e.findIndex((e) => Ue(e, t));
}
var Ge = (e) => !!(e && e.__v_isRef === !0), L = (e) => P(e) ? e : e == null ? "" : j(e) || I(e) && (e.toString === fe || !N(e.toString)) ? Ge(e) ? L(e.value) : JSON.stringify(e, Ke, 2) : String(e), Ke = (e, t) => Ge(t) ? Ke(e, t.value) : M(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[qe(t, r) + " =>"] = n, e), {}) } : le(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => qe(e)) } : F(t) ? qe(t) : I(t) && !j(t) && !he(t) ? String(t) : t, qe = (e, t = "") => F(e) ? `Symbol(${e.description ?? t})` : e, R, Je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && R && (R.active ? (this.parent = R, this.index = (R.scopes || (R.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = R;
			try {
				return R = this, e();
			} finally {
				R = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = R, R = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (R === this) R = this.prevScope;
			else {
				let e = R;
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
	return R;
}
var z, Xe = /* @__PURE__ */ new WeakSet(), Ze = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, R && (R.active ? R.effects.push(this) : this.flags &= -2);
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
		let e = z, t = ut;
		z = this, ut = !0;
		try {
			return this.fn();
		} finally {
			at(this), z = e, ut = t, this.flags &= -3;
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
	let t = e.dep, n = z, r = ut;
	z = e, ut = !0;
	try {
		it(e);
		let n = e.fn(e._value);
		(t.version === 0 || Te(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		z = n, ut = r, at(e), e.flags &= -3;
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
		let e = z;
		z = void 0;
		try {
			t();
		} finally {
			z = e;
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
		if (!z || !ut || z === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== z) t = this.activeLink = new gt(z, this), z.deps ? (t.prevDep = z.depsTail, z.depsTail.nextDep = t, z.depsTail = t) : z.deps = z.depsTail = t, vt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = z.depsTail, t.nextDep = void 0, z.depsTail.nextDep = t, z.depsTail = t, z.deps === t && (z.deps = e);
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
function B(e, t, n) {
	if (ut && z) {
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
		let i = j(e), a = i && ge(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === St || !F(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(St)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(bt)), M(e) && s(o.get(xt)));
				break;
			case "delete":
				i || (s(o.get(bt)), M(e) && s(o.get(xt)));
				break;
			case "set": M(e) && s(o.get(bt));
		}
	}
	rt();
}
function wt(e) {
	let t = /* @__PURE__ */ V(e);
	return t === e || (B(t, "iterate", St), /* @__PURE__ */ dn(e)) ? t : /* @__PURE__ */ un(e) ? /* @__PURE__ */ ln(e) ? t.map((e) => hn(mn(e))) : t.map(hn) : t.map(mn);
}
function Tt(e) {
	return B(e = /* @__PURE__ */ V(e), "iterate", St), e;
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
		return wt(this).concat(...e.map((e) => j(e) ? wt(e) : e));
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
	let r = /* @__PURE__ */ V(e);
	B(r, "iterate", St);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ fn(n[0]) ? (n[0] = /* @__PURE__ */ V(n[0]), r[t](...n)) : i;
}
function Pt(e, t, n = []) {
	ft(), nt();
	let r = (/* @__PURE__ */ V(e))[t].apply(e, n);
	return rt(), pt(), r;
}
var Ft = /* @__PURE__ */ E("__proto__,__v_isRef,__isVue"), It = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(F));
function Lt(e) {
	F(e) || (e = String(e));
	let t = /* @__PURE__ */ V(this);
	return B(t, "has", e), t.hasOwnProperty(e);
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
		let a = j(e);
		if (!r) {
			let e;
			if (a && (e = Dt[t])) return e;
			if (t === "hasOwnProperty") return Lt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ H(e) ? e : n);
		if ((F(t) ? It.has(t) : Ft(t)) || (r || B(e, "get", t), i)) return o;
		if (/* @__PURE__ */ H(o)) {
			let e = a && ge(t) ? o : o.value;
			return r && I(e) ? /* @__PURE__ */ sn(e) : e;
		}
		return I(o) ? r ? /* @__PURE__ */ sn(o) : /* @__PURE__ */ an(o) : o;
	}
}, zt = class extends Rt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = j(e) && ge(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ un(i);
			if (!/* @__PURE__ */ dn(n) && !/* @__PURE__ */ un(n) && (i = /* @__PURE__ */ V(i), n = /* @__PURE__ */ V(n)), !a && /* @__PURE__ */ H(i) && !/* @__PURE__ */ H(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : A(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ H(e) ? e : r);
		return e === /* @__PURE__ */ V(r) && s && (o ? Te(n, i) && Ct(e, "set", t, n, i) : Ct(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = A(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ct(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return F(t) && It.has(t) || B(e, "has", t), n;
	}
	ownKeys(e) {
		return B(e, "iterate", j(e) ? "length" : bt), Reflect.ownKeys(e);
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
		let i = this.__v_raw, a = /* @__PURE__ */ V(i), o = M(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Wt : t ? hn : mn;
		return !t && B(a, "iterate", c ? xt : bt), oe(Object.create(l), { next() {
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
			let r = this.__v_raw, i = /* @__PURE__ */ V(r), a = /* @__PURE__ */ V(n);
			e || (Te(n, a) && B(i, "get", n), B(i, "get", a));
			let { has: o } = Gt(i), s = t ? Wt : e ? hn : mn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && B(/* @__PURE__ */ V(t), "iterate", bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ V(n), i = /* @__PURE__ */ V(t);
			return e || (Te(t, i) && B(r, "has", t), B(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ V(a), s = t ? Wt : e ? hn : mn;
			return !e && B(o, "iterate", bt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return oe(n, e ? {
		add: qt("add"),
		set: qt("set"),
		delete: qt("delete"),
		clear: qt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ V(this), r = Gt(n), i = /* @__PURE__ */ V(e), a = !t && !/* @__PURE__ */ dn(e) && !/* @__PURE__ */ un(e) ? i : e;
			return r.has.call(n, a) || Te(e, a) && r.has.call(n, e) || Te(i, a) && r.has.call(n, i) || (n.add(a), Ct(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ dn(n) || /* @__PURE__ */ un(n) || (n = /* @__PURE__ */ V(n));
			let r = /* @__PURE__ */ V(this), { has: i, get: a } = Gt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ V(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Te(n, s) && Ct(r, "set", e, n, s) : Ct(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ V(this), { has: n, get: r } = Gt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ V(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ct(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ V(this), t = e.size !== 0, n = e.clear();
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
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(A(n, i) && i in r ? n : r, i, a);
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
	if (!I(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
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
function V(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ V(t) : e;
}
function pn(e) {
	return !A(e, "__v_skip") && Object.isExtensible(e) && De(e, "__v_skip", !0), e;
}
var mn = (e) => I(e) ? /* @__PURE__ */ an(e) : e, hn = (e) => I(e) ? /* @__PURE__ */ sn(e) : e;
// @__NO_SIDE_EFFECTS__
function H(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	return _n(e, !1);
}
// @__NO_SIDE_EFFECTS__
function gn(e) {
	return _n(e, !0);
}
function _n(e, t) {
	return /* @__PURE__ */ H(e) ? e : new vn(e, t);
}
var vn = class {
	constructor(e, t) {
		this.dep = new _t(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ V(e), this._value = t ? e : mn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ dn(e) || /* @__PURE__ */ un(e);
		e = n ? e : /* @__PURE__ */ V(e), Te(e, t) && (this._rawValue = e, this._value = n ? e : mn(e), this.dep.trigger());
	}
};
function W(e) {
	return /* @__PURE__ */ H(e) ? e.value : e;
}
var yn = {
	get: (e, t, n) => t === "__v_raw" ? e : W(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ H(i) && !/* @__PURE__ */ H(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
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
		if (this.flags |= 16, !(this.flags & 8) && z !== this) return tt(this, !0), !0;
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
	return N(e) ? r = e : (r = e.get, i = e.set), new xn(r, i, n);
}
var Cn = {}, wn = /* @__PURE__ */ new WeakMap(), Tn = void 0;
function En(e, t = !1, n = Tn) {
	if (n) {
		let t = wn.get(n);
		t || wn.set(n, t = []), t.push(e);
	}
}
function Dn(e, t, n = D) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ dn(e) || i === !1 || i === 0 ? On(e, 1) : On(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ H(e) ? (d = () => e.value, m = /* @__PURE__ */ dn(e)) : /* @__PURE__ */ ln(e) ? (d = () => l(e), m = !0) : j(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ ln(e) || /* @__PURE__ */ dn(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ H(e)) return e.value;
		if (/* @__PURE__ */ ln(e)) return l(e);
		if (N(e)) return c ? c(e, 2) : e();
	})) : d = N(e) ? t ? c ? () => c(e, 2) : e : () => {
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
	} : O, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => On(e(), t);
	}
	let g = Ye(), _ = () => {
		u.stop(), g && g.active && se(g.effects, u);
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
	if (t <= 0 || !I(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ H(e)) On(e.value, t, n);
	else if (j(e)) for (let r = 0; r < e.length; r++) On(e[r], t, n);
	else if (le(e) || M(e)) e.forEach((e) => {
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
	if (N(e)) {
		let i = kn(e, t, n, r);
		return i && de(i) && i.catch((e) => {
			jn(e, t, n);
		}), i;
	}
	if (j(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(An(e[a], t, n, r));
		return i;
	}
}
function jn(e, t, n, r = !0) {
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
var G = [], Nn = -1, Pn = [], Fn = null, In = 0, Ln = /* @__PURE__ */ Promise.resolve(), Rn = null;
function zn(e) {
	let t = Rn || Ln;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Bn(e) {
	let t = Nn + 1, n = G.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = G[r], a = Jn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Vn(e) {
	if (!(e.flags & 1)) {
		let t = Jn(e), n = G[G.length - 1];
		!n || !(e.flags & 2) && t >= Jn(n) ? G.push(e) : G.splice(Bn(t), 0, e), e.flags |= 1, Hn();
	}
}
function Hn() {
	Rn ||= Ln.then(Yn);
}
function Un(e) {
	if (!j(e)) Fn && e.id === -1 ? Fn.splice(In + 1, 0, e) : e.flags & 1 || (Pn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Pn.push(e[t]);
	Hn();
}
function Wn(e, t, n, r = Nn + 1) {
	for (; r < G.length; r++) {
		let n = G[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			G.splice(r, 1), r = e ? r - 1 : Nn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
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
		for (Nn = 0; Nn < G.length; Nn++) {
			let e = G[Nn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), kn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Nn < G.length; Nn++) {
			let e = G[Nn];
			e && (e.flags &= -2);
		}
		Nn = -1, G.length = 0, Gn(e), Rn = null, (G.length || Pn.length) && Yn(e);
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
		r._d && Bi(-1);
		let i = Qn(t), a = Ii.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ii.length; e > a; e--) Ri();
			Qn(i), r._d && Bi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function K(e, t) {
	if (Xn === null) return e;
	let n = xa(Xn), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = D] = t[e];
		i && (N(i) && (i = {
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
	let r = ca();
	if (r || Wr) {
		let i = Wr ? Wr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && N(t) ? t.call(r && r.proxy) : t;
	}
}
var nr = /* @__PURE__ */ Symbol.for("v-scx"), rr = () => tr(nr);
function ir(e, t, n) {
	return ar(e, t, n);
}
function ar(e, t, n = D) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = oe({}, n), c = t && r || !t && a !== "post", l;
	if (ma) {
		if (a === "sync") {
			let e = rr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = O, e.resume = O, e.pause = O, e;
		}
	}
	let u = sa;
	s.call = (e, t, n) => An(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, bi(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Vn(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Dn(e, t, s);
	return ma && (l ? l.push(f) : c && f()), f;
}
var or = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ Symbol("_vte"), cr = (e) => e.__isTeleport, lr = (e) => e && (e.disabled || e.disabled === ""), ur = (e) => e && (e.defer || e.defer === ""), dr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, fr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, pr = (e, t) => {
	let n = e && e.to;
	return P(n) ? t ? t(n) : null : n;
}, mr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = lr(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = lr(e.props), r = e.target = pr(e.props, m), a = yr(r, e, h, p);
			r && (o !== "svg" && dr(r) ? o = "svg" : o !== "mathml" && fr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), vr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (or.get(e) === t) {
					if (or.delete(e), lr(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), vr(e, !0);
					}
					x(e);
				}
			};
			or.set(e, t), bi(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), ur(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), vr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = or.get(e);
			if (u) {
				u.flags |= 8, or.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = lr(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || dr(p) ? o = "svg" : (o === "mathml" || fr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Ei(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : hr(t, n, r, l, 1);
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
		for (let n of e) if (n.type !== Pi) {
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
		if (t & 32 && N(n.default)) return n.default();
	}
}
function Cr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Cr(cr(n.type) && Sr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === J && j(e.children)) {
		let n = Xr(e.children, !1);
		n && Cr(n, t);
	}
}
function wr(e) {
	if (e.component) return wr(e.component.subTree);
	if (e.type === J) {
		let t = j(e.children) && Xr(e.children, !1);
		return t ? wr(t) : void 0;
	}
	if (e.type !== Pi) return e;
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
	if (j(e)) {
		e.forEach((e, a) => Or(e, t && (j(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Ar(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Or(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? xa(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === D ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ V(d), p = d === D ? ie : (e) => !Er(u, e) && A(f, e), m = (e, t) => !(t && Er(u, t));
	if (l != null && l !== c) {
		if (kr(t), P(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ H(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (N(c)) kn(c, s, 12, [o, u]);
	else {
		let t = P(c), r = /* @__PURE__ */ H(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) j(n) && se(n, a);
					else if (j(n)) n.includes(a) || n.push(a);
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
				t.id = -1, Dr.set(e, t), bi(t, n);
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
function Mr(e, t, n = sa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ft();
			let i = da(n), a = An(t, n, e, r);
			return i(), pt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Nr = (e) => (t, n = sa) => {
	ma && e !== "sp" || Mr(e, (...e) => t(...e), n);
}, Pr = Nr("m"), Fr = Nr("bum"), Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function q(e, t, n, r) {
	let i, a = n && n[r], o = j(e);
	if (o || P(e)) {
		let n = o && /* @__PURE__ */ ln(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ dn(e), s = /* @__PURE__ */ un(e), e = Tt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? hn(mn(e[n])) : mn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (I(e)) {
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
var Lr = (e) => e ? pa(e) ? xa(e) : Lr(e.parent) : null, Rr = /* @__PURE__ */ oe(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Lr(e.parent),
	$root: (e) => Lr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Vn(e.update);
	},
	$nextTick: (e) => e.n ||= zn.bind(e.proxy),
	$watch: (e) => O
}), zr = (e, t) => e !== D && !e.__isScriptSetup && A(e, t), Br = {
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
			else if (zr(r, t)) return o[t] = 1, r[t];
			else if (A(a, t)) return o[t] = 3, a[t];
			else if (n !== D && A(n, t)) return o[t] = 4, n[t];
			else o[t] = 0;
		}
		let l = Rr[t], u, d;
		if (l) return t === "$attrs" && B(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== D && A(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, A(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return zr(i, t) ? (i[t] = n, !0) : A(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || zr(t, s) || A(a, s) || A(r, s) || A(Rr, s) || A(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? A(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vr() {
	return {
		app: null,
		config: {
			isNativeTag: ie,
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
var Hr = 0;
function Ur(e, t) {
	return function(n, r = null) {
		N(n) || (n = oe({}, n)), r != null && !I(r) && (r = null);
		let i = Vr(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Hr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ca,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && N(e.install) ? (a.add(e), e.install(c, ...t)) : N(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || qi(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, xa(u.component);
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
				let t = Wr;
				Wr = c;
				try {
					return e();
				} finally {
					Wr = t;
				}
			}
		};
		return c;
	};
}
var Wr = null, Gr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${be(t)}Modifiers`] || e[`${Se(t)}Modifiers`];
function Kr(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || D, i = n, a = t.startsWith("update:"), o = a && Gr(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => P(e) ? e.trim() : e)), o.number && (i = i.map(Oe)));
	let s, c = r[s = we(t)] || r[s = we(be(t))];
	!c && a && (c = r[s = we(Se(t))]), c && An(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, An(l, e, 6, i);
	}
}
function qr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (j(a) ? a.forEach((e) => o[e] = null) : oe(o, a), I(e) && r.set(e, o), o) : (I(e) && r.set(e, null), null);
}
function Jr(e, t) {
	return !e || !k(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), A(e, t[0].toLowerCase() + t.slice(1)) || A(e, Se(t)) || A(e, t));
}
function Yr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Qn(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = Qi(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = Qi(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Zr(s);
		}
	} catch (t) {
		Ii.length = 0, jn(t, e, 1), _ = qi(Pi);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(ae) && (v = Qr(v, a)), y = Xi(y, v, !1, !0));
	}
	return n.dirs && (y = Xi(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Cr(cr(y.type) && Sr(y) || y, n.transition), _ = y, Qn(g), _;
}
function Xr(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ui(r)) {
			if (r.type !== Pi || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Zr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || k(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Qr = (e, t) => {
	let n = {};
	for (let r in e) ae(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function $r(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ei(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ti(o, r, n) && !Jr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ei(r, o, l) : !!o;
	return !1;
}
function ei(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!A(e, a) || ti(t, e, a) && !Jr(n, a)) return !0;
	}
	return !1;
}
function ti(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && I(r) && I(i) ? !Ue(r, i) : r !== i;
}
function ni({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ri = {}, ii = () => Object.create(ri), ai = (e) => Object.getPrototypeOf(e) === ri;
function oi(e, t, n, r = !1) {
	let i = {}, a = ii();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ci(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ on(i) : e.type.props ? i : a, e.attrs = a;
}
function si(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ V(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Jr(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (A(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = be(o);
						i[t] = li(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ci(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (A(t, a) || (r = Se(a)) !== a && A(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = li(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && A(t, e) || (delete a[e], l = !0);
	}
	l && Ct(e.attrs, "set", "");
}
function ci(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (_e(c)) continue;
		let l = t[c], u;
		i && A(i, u = be(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Jr(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ V(n), r = s || D;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = li(i, t, s, r[s], e, !A(r, s));
		}
	}
	return o;
}
function li(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = A(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && N(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = da(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Se(n)) && (r = !0));
	}
	return r;
}
function ui(e, t, n = !1) {
	let r = t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [];
	if (!a) return I(e) && r.set(e, re), re;
	if (j(a)) for (let e = 0; e < a.length; e++) {
		let t = be(a[e]);
		di(t) && (o[t] = D);
	}
	else if (a) for (let e in a) {
		let t = be(e);
		if (di(t)) {
			let n = a[e], r = o[t] = j(n) || N(n) ? { type: n } : oe({}, n), i = r.type, c = !1, l = !0;
			if (j(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = N(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = N(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || A(r, "default")) && s.push(t);
		}
	}
	let c = [o, s];
	return I(e) && r.set(e, c), c;
}
function di(e) {
	return e[0] !== "$" && !_e(e);
}
var fi = (e) => e === "_" || e === "_ctx" || e === "$stable", pi = (e) => j(e) ? e.map(Qi) : [Qi(e)], mi = (e, t, n) => {
	if (t._n) return t;
	let r = $n((...e) => pi(t(...e)), n);
	return r._c = !1, r;
}, hi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (fi(n)) continue;
		let i = e[n];
		if (N(i)) t[n] = mi(n, i, r);
		else if (i != null) {
			let e = pi(i);
			t[n] = () => e;
		}
	}
}, gi = (e, t) => {
	let n = pi(t);
	e.slots.default = () => n;
}, _i = (e, t, n) => {
	for (let r in t) (n || !fi(r)) && (e[r] = t[r]);
}, vi = (e, t, n) => {
	let r = e.slots = ii();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (_i(r, t, n), n && De(r, "_", e, !0)) : hi(t, r);
	} else t && gi(e, t);
}, yi = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = D;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : _i(i, t, n) : (a = !t.$stable, hi(t, i)), o = t;
	} else t && (gi(e, t), o = { default: 1 });
	if (a) for (let e in i) !fi(e) && o[e] == null && delete i[e];
}, bi = Mi;
function xi(e) {
	return Si(e);
}
function Si(e, t) {
	let n = Ae();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = O, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Wi(e, t) && (r = F(e), M(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === re && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Ni:
				g(e, t, n, r);
				break;
			case Pi:
				_(e, t, n, r);
				break;
			case Fi:
				e ?? v(t, n, r, o);
				break;
			case J:
				ne(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? E(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, de);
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
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) S(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), C(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, S = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && te(e.children, f, null, i, s, Ci(e, c), l, d), _ && er(e, null, i, "created"), ee(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !_e(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && na(p, i, e);
		}
		_ && er(e, null, i, "beforeMount");
		let v = Ti(s, g);
		v && g.beforeEnter(f), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && bi(() => {
			try {
				p && na(p, i, e), v && g.enter(f), _ && er(e, null, i, "mounted");
			} finally {}
		}, s);
	}, ee = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ji(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? $i(e[l]) : Qi(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, C = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || D, m = t.props || D, h;
		if (n && wi(n, !1), (h = m.onVnodeBeforeUpdate) && na(h, n, t, e), f && er(t, e, n, "beforeUpdate"), n && wi(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Ci(t, i), o) : s || se(e, t, c, null, n, r, Ci(t, i), o, !1), l > 0) {
			if (l & 16) T(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && T(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && bi(() => {
			h && na(h, n, t, e), f && er(t, e, n, "updated");
		}, r);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ai(c), f = u && (c.type === J || !Wi(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, T = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== D) for (let o in t) !_e(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (_e(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ne = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), te(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ei(e, t, !0)) : se(e, t, n, f, a, o, c, l, u);
	}, E = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ie(t, n, r, i, a, o, c) : k(e, t, c);
	}, ie = (e, t, n, r, i, a, o) => {
		let s = e.component = oa(e, r, i);
		if (jr(e) && (s.ctx.renderer = de), ha(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ae, o, a), !e.el) {
				let r = s.subTree = qi(Pi);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ae(s, e, t, n, i, a, o);
	}, k = (e, t, n) => {
		let r = t.component = e.component;
		if ($r(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, oe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ae = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Oi(e);
					if (n) {
						t && (t.el = c.el, oe(e, t, o)), n.asyncDep.then(() => {
							bi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				wi(e, !1), t ? (t.el = c.el, oe(e, t, o)) : t = c, n && Ee(n), (f = t.props && t.props.onVnodeBeforeUpdate) && na(f, s, t, c), wi(e, !0);
				let p = Yr(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), F(m), e, i, a), t.el = p.el, u === null && ni(e, p.el), r && bi(r, i), (f = t.props && t.props.onVnodeUpdated) && bi(() => na(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ar(t);
				if (wi(e, !1), l && Ee(l), !m && (o = c && c.onVnodeBeforeMount) && na(o, d, t), wi(e, !0), s && pe) {
					let t = () => {
						e.subTree = Yr(e), pe(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Yr(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && bi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					bi(() => na(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ar(d.vnode) && d.vnode.shapeFlag & 256) && e.a && bi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ze(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Vn(u), wi(e, !0), l();
	}, oe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, si(e, t.props, r, n), yi(e, t.children, n), ft(), Wn(e), pt();
	}, se = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				A(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				ce(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && P(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? A(l, f, n, r, i, a, o, s, c) : P(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && te(f, n, r, i, a, o, s, c));
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		e ||= re, t ||= re;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? $i(t[f]) : Qi(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? P(e, i, a, !0, !1, d) : te(t, n, r, i, a, o, s, c, d);
	}, A = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? $i(t[l]) : Qi(t[l]);
			if (Wi(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? $i(t[f]) : Qi(t[f]);
			if (Wi(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? $i(t[l]) : Qi(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) M(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? $i(t[l]) : Qi(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, S = Array(y);
			for (l = 0; l < y; l++) S[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					M(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && Wi(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? M(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let ee = b ? Di(S) : re;
			for (_ = ee.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ai(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== ee[_] ? j(d, n, p, 2) : _--);
			}
		}
	}, j = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) j(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, de);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) j(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Fi) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[br] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), bi(() => l.enter(s), o));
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
	}, M = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ft(), Or(s, null, n, e, !0), pt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ar(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && na(_, t, e), u & 6) N(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && er(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, de, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? P(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && P(c, t, n), r && le(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && bi(() => {
			_ && na(_, t, e), h && er(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, le = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			ue(n, r);
			return;
		}
		if (t === Fi) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? wr(e) : e, c = () => {
			o ? d(n) && ue(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ue = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, N = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ki(c), ki(l), r && Ee(r), i.stop(), a ? (a.flags |= 8, M(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, M(o, e, t, n)), s && bi(s, t), bi(() => {
			e.isUnmounted = !0;
		}, t);
	}, P = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) M(e[o], t, n, r, i);
	}, F = (e) => {
		if (e.shapeFlag & 6) return F(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[sr];
		return n ? f(n) : t;
	}, I = (e, t, n) => {
		qn(() => {
			e == null ? t._vnode && M(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : aa());
	}, de = {
		p: h,
		um: M,
		m: j,
		r: le,
		mt: ie,
		mc: te,
		pc: se,
		pbc: w,
		n: F,
		o: e
	}, fe, pe;
	return t && ([fe, pe] = t(de)), {
		render: I,
		hydrate: fe,
		createApp: Ur(I, fe)
	};
}
function Ci({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function wi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ti(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ei(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (j(r) && j(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = $i(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ei(t, a)), a.type === Ni && (a.patchFlag === -1 && (a = i[e] = $i(a)), a.el = t.el), a.type === Pi && !a.el && (a.el = t.el);
	}
}
function Di(e) {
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
function Oi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Oi(t);
}
function ki(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ai(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ai(t.subTree) : null;
}
var ji = (e) => e.__isSuspense;
function Mi(e, t) {
	t && t.pendingBranch ? j(e) ? t.effects.push(...e) : t.effects.push(e) : Un(e);
}
var J = /* @__PURE__ */ Symbol.for("v-fgt"), Ni = /* @__PURE__ */ Symbol.for("v-txt"), Pi = /* @__PURE__ */ Symbol.for("v-cmt"), Fi = /* @__PURE__ */ Symbol.for("v-stc"), Ii = [], Li = null;
function Y(e = !1) {
	Ii.push(Li = e ? null : []);
}
function Ri() {
	Ii.pop(), Li = Ii[Ii.length - 1] || null;
}
var zi = 1;
function Bi(e, t = !1) {
	zi += e, e < 0 && Li && t && (Li.hasOnce = !0);
}
function Vi(e) {
	return e.dynamicChildren = zi > 0 ? Li || re : null, Ri(), zi > 0 && Li && Li.push(e), e;
}
function X(e, t, n, r, i, a) {
	return Vi(Z(e, t, n, r, i, a, !0));
}
function Hi(e, t, n, r, i) {
	return Vi(qi(e, t, n, r, i, !0));
}
function Ui(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Wi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Gi = ({ key: e }) => e ?? null, Ki = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : P(e) || /* @__PURE__ */ H(e) || N(e) ? {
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
		key: t && Gi(t),
		ref: t && Ki(t),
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
	return s ? (ea(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= P(n) ? 8 : 16), zi > 0 && !o && Li && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Li.push(c), c;
}
var qi = Ji;
function Ji(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ir || (e = Pi), Ui(e)) {
		let r = Xi(e, t, !0);
		return n && ea(r, n), zi > 0 && !a && Li && (r.shapeFlag & 6 ? Li[Li.indexOf(e)] = r : Li.push(r)), r.patchFlag = -2, r;
	}
	if (Sa(e) && (e = e.__vccOpts), t) {
		t = Yi(t);
		let { class: e, style: n } = t;
		e && !P(e) && (t.class = Ie(e)), I(n) && (/* @__PURE__ */ fn(n) && !j(n) && (n = oe({}, n)), t.style = je(n));
	}
	let o = P(e) ? 1 : ji(e) ? 128 : cr(e) ? 64 : I(e) ? 4 : N(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Yi(e) {
	return e ? /* @__PURE__ */ fn(e) || ai(e) ? oe({}, e) : e : null;
}
function Xi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ta(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Gi(l),
		ref: t && t.ref ? n && a ? j(a) ? a.concat(Ki(t)) : [a, Ki(t)] : Ki(t) : a,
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
		ssContent: e.ssContent && Xi(e.ssContent),
		ssFallback: e.ssFallback && Xi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Cr(u, c.clone(u)), u;
}
function Zi(e = " ", t = 0) {
	return qi(Ni, null, e, t);
}
function Q(e = "", t = !1) {
	return t ? (Y(), Hi(Pi, null, e)) : qi(Pi, null, e);
}
function Qi(e) {
	return e == null || typeof e == "boolean" ? qi(Pi) : j(e) ? qi(J, null, e.slice()) : Ui(e) ? $i(e) : qi(Ni, null, String(e));
}
function $i(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xi(e);
}
function ea(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (j(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ea(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ai(t) ? t._ctx = Xn : r === 3 && Xn && (Xn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (N(t)) {
		if (r & 65) {
			ea(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Xn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Zi(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ta(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ie([t.class, r.class]));
		else if (e === "style") t.style = je([t.style, r.style]);
		else if (k(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(j(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !ae(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function na(e, t, n, r = null) {
	An(e, t, 7, [n, r]);
}
var ra = Vr(), ia = 0;
function aa() {
	return ia;
}
function oa(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || ra, a = {
		uid: ia++,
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
		propsOptions: ui(r, i),
		emitsOptions: qr(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Kr.bind(null, a), e.ce && e.ce(a), a;
}
var sa = null, ca = () => sa || Xn, la, ua;
{
	let e = Ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	la = t("__VUE_INSTANCE_SETTERS__", (e) => sa = e), ua = t("__VUE_SSR_SETTERS__", (e) => ma = e);
}
var da = (e) => {
	let t = sa;
	return la(e), e.scope.on(), () => {
		e.scope.off(), la(t);
	};
}, fa = () => {
	sa && sa.scope.off(), la(null);
};
function pa(e) {
	return e.vnode.shapeFlag & 4;
}
var ma = !1;
function ha(e, t = !1, n = !1) {
	t && ua(t);
	let { props: r, children: i } = e.vnode, a = pa(e);
	oi(e, r, a, t), vi(e, i, n || t);
	let o = a ? ga(e, t) : void 0;
	return t && ua(!1), o;
}
function ga(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Br);
	let { setup: r } = n;
	if (r) {
		ft();
		let n = e.setupContext = r.length > 1 ? ba(e) : null, i = da(e), a = kn(r, e, 0, [e.props, n]), o = de(a);
		if (pt(), i(), (o || e.sp) && !Ar(e) && Tr(e), o) {
			if (a.then(fa, fa), t) return a.then((n) => {
				ua(!0);
				try {
					_a(e, n, t);
				} finally {
					ua(!1);
				}
			}).catch((t) => {
				jn(t, e, 0);
			});
			e.asyncDep = a;
		} else _a(e, a, t);
	} else va(e, t);
}
function _a(e, t, n) {
	N(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : I(t) && (e.setupState = bn(t)), va(e, n);
}
function va(e, t, n) {
	let r = e.type;
	e.render ||= r.render || O;
}
var ya = { get(e, t) {
	return B(e, "get", ""), e[t];
} };
function ba(e) {
	return {
		attrs: new Proxy(e.attrs, ya),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function xa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(bn(pn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Rr) return Rr[n](e);
		},
		has(e, t) {
			return t in e || t in Rr;
		}
	}) : e.proxy;
}
function Sa(e) {
	return N(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Sn(e, t, ma), Ca = "3.5.44", wa = void 0, Ta = typeof window < "u" && window.trustedTypes;
if (Ta) try {
	wa = /* @__PURE__ */ Ta.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ea = wa ? (e) => wa.createHTML(e) : (e) => e, Da = "http://www.w3.org/2000/svg", Oa = "http://www.w3.org/1998/Math/MathML", ka = typeof document < "u" ? document : null, Aa = ka && /* @__PURE__ */ ka.createElement("template"), ja = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ka.createElementNS(Da, e) : t === "mathml" ? ka.createElementNS(Oa, e) : n ? ka.createElement(e, { is: n }) : ka.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ka.createTextNode(e),
	createComment: (e) => ka.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ka.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Aa.innerHTML = Ea(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Aa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ma = /* @__PURE__ */ Symbol("_vtc");
function Na(e, t, n) {
	let r = e[Ma];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Pa = /* @__PURE__ */ Symbol("_vod"), Fa = /* @__PURE__ */ Symbol("_vsh"), Ia = /* @__PURE__ */ Symbol(""), La = /(?:^|;)\s*display\s*:/;
function Ra(e, t, n) {
	let r = e.style, i = P(n), a = !1;
	if (n && !i) {
		if (t) {
			if (P(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ba(r, t, "");
			}
			else for (let e in t) n[e] ?? Ba(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ba(r, i, "") : Wa(e, i, !P(t) && t ? t[i] : void 0, o) || Ba(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ia];
			e && (n += ";" + e), r.cssText = n, a = La.test(n);
		}
	} else t && e.removeAttribute("style");
	Pa in e && (i && t === n || (e[Pa] = a ? r.display : ""), e[Fa] && (r.display = "none"));
}
var za = /\s*!important$/;
function Ba(e, t, n) {
	if (j(n)) n.forEach((n) => Ba(e, t, n));
	else if (n ??= "", t.startsWith("--")) za.test(n) ? e.setProperty(t, n.replace(za, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ua(e, t);
		za.test(n) ? e.setProperty(Se(r), n.replace(za, ""), "important") : e[r] = n;
	}
}
var Va = [
	"Webkit",
	"Moz",
	"ms"
], Ha = {};
function Ua(e, t) {
	let n = Ha[t];
	if (n) return n;
	let r = be(t);
	if (r !== "filter" && r in e) return Ha[t] = r;
	r = Ce(r);
	for (let n = 0; n < Va.length; n++) {
		let i = Va[n] + r;
		if (i in e) return Ha[t] = i;
	}
	return t;
}
function Wa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && P(r) && n === r;
}
var Ga = "http://www.w3.org/1999/xlink";
function Ka(e, t, n, r, i, a = Le(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ga, t.slice(6, t.length)) : e.setAttributeNS(Ga, t, n) : n == null || a && !Re(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : F(n) ? String(n) : n);
}
function qa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ea(n) : n);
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
function Ja(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ya(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Xa = /* @__PURE__ */ Symbol("_vei");
function Za(e, t, n, r, i = null) {
	let a = e[Xa] || (e[Xa] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = eo(t);
		r ? Ja(e, n, a[t] = io(r, i), s) : o && (Ya(e, n, o, s), a[t] = void 0);
	}
}
var Qa = /(Once|Passive|Capture)$/, $a = /^on:?(?:Once|Passive|Capture)$/;
function eo(e) {
	let t, n;
	for (; (n = e.match(Qa)) && !$a.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Se(e.slice(2)), t];
}
var to = 0, no = /* @__PURE__ */ Promise.resolve(), ro = () => to ||= (no.then(() => to = 0), Date.now());
function io(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (j(r)) {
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
	return n.value = e, n.attached = ro(), n;
}
var ao = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, oo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Na(e, r, o) : t === "style" ? Ra(e, n, r) : k(t) ? ae(t) || Za(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : so(e, t, r, o)) ? (qa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ka(e, t, r, o, a, t !== "value")) : e._isVueCE && (co(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !P(r))) ? qa(e, be(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ka(e, t, r, o));
};
function so(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && ao(t) && N(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return ao(t) && P(n) ? !1 : t in e;
}
function co(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = be(t);
	return Array.isArray(n) ? n.some((e) => be(e) === r) : Object.keys(n).some((e) => be(e) === r);
}
var lo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return j(t) ? (e) => Ee(t, e) : t;
};
function uo(e) {
	e.target.composing = !0;
}
function fo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var po = /* @__PURE__ */ Symbol("_assign"), mo = /* @__PURE__ */ Symbol("_initialValue");
function ho(e, t, n) {
	return t && (e = e.trim()), n && (e = Oe(e)), e;
}
var go = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[mo] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[mo] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[po] = lo(i);
		let a = r || i.props && i.props.type === "number";
		Ja(e, t ? "change" : "input", (t) => {
			t.target.composing || e[po](ho(e.value, n, a));
		}), (n || a) && Ja(e, "change", () => {
			e.value = ho(e.value, n, a);
		}), t || (Ja(e, "compositionstart", uo), Ja(e, "compositionend", fo), Ja(e, "change", fo));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[mo];
		delete e[mo], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[po](ho(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[po] = lo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Oe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, _o = {
	deep: !0,
	created(e, t, n) {
		e[po] = lo(n), Ja(e, "change", () => {
			let t = e._modelValue, n = Co(e), r = e.checked, i = e[po];
			if (j(t)) {
				let e = We(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (le(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(wo(e, r));
		});
	},
	mounted: vo,
	beforeUpdate(e, t, n) {
		e[po] = lo(n), vo(e, t, n);
	}
};
function vo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (j(t)) i = We(t, r.props.value) > -1;
	else if (le(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ue(t, wo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var yo = {
	created(e, { value: t }, n) {
		e.checked = Ue(t, n.props.value), e[po] = lo(n), Ja(e, "change", () => {
			e[po](Co(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[po] = lo(r), t !== n && (e.checked = Ue(t, r.props.value));
	}
}, bo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ja(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? Oe(Co(e)) : Co(e)), r = e.multiple, i = r ? le(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? j(i) ? t.slice() : t : i];
			try {
				e[po](i);
			} finally {
				zn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[po] = lo(r);
	},
	mounted(e, { value: t }) {
		So(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[po] = lo(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && xo(t, n[1], n[0]) || So(e, t);
	}
};
function xo(e, t, n) {
	if (!n || j(e)) return Ue(e, t);
	if (le(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function So(e, t) {
	let n = e.multiple, r = j(t);
	if (!n || r || le(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Co(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : We(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ue(Co(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Co(e) {
	return "_value" in e ? e._value : e.value;
}
function wo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var To = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Eo = {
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
	exact: (e, t) => To.some((n) => e[`${n}Key`] && !t.includes(n))
}, Do = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Eo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Oo = /* @__PURE__ */ oe({ patchProp: oo }, ja), ko;
function Ao() {
	return ko ||= xi(Oo);
}
var jo = ((...e) => {
	let t = Ao().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = No(e);
		if (!r) return;
		let i = t._component;
		N(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Mo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Mo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function No(e) {
	return P(e) ? document.querySelector(e) : e;
}
// src/catalogue/ResourceCard.vue
var Po = ["aria-busy"], Fo = [
	"title",
	"aria-label",
	"disabled"
], Io = ["src", "alt"], Lo = [
	"href",
	"title",
	"aria-label"
], Ro = ["src", "alt"], zo = { class: "card-head" }, Bo = { class: "card-actions" }, Vo = [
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
], Ko = { class: "meta" }, qo = {
	key: 0,
	class: "tag submission"
}, Jo = {
	key: 1,
	class: "tag submission"
}, Yo = { class: "tag" }, Xo = { class: "tag lang" }, Zo = {
	key: 2,
	class: "tag format"
}, Qo = {
	key: 3,
	class: "tag application"
}, $o = {
	key: 4,
	class: "tag flash"
}, es = ["aria-label"], ts = { class: "rating-label" }, ns = {
	key: 0,
	class: "rating-summary"
}, rs = { class: "stars" }, is = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"onClick"
], as = { class: "note" }, os = {
	key: 2,
	class: "health"
}, ss = {
	key: 3,
	class: "note submission-by"
}, cs = ["role"], ls = {
	__name: "ResourceCard",
	props: {
		game: Object,
		context: Object,
		onAction: Function
	},
	setup(r) {
		let o = r, u = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(!1), v = $(() => s(o.game)), y = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.title_ca : e === "en" ? o.game.title_en : "") || o.game.title || n("no_title");
		}), b = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.notes_ca : e === "en" ? o.game.notes_en : "") || o.game.notes || n("no_notes");
		}), x = $(() => o.context.favorites.has(v.value)), S = $(() => o.context.userRatings.get(v.value) || 0), ee = $(() => o.context.ratingSummary.get(v.value)), te = $(() => o.context.brokenSummary.get(v.value)), C = $(() => o.context.userReports.has(v.value)), w = $(() => o.context.backendMode === "remote"), T = $(() => o.context.reportByUrl.get(l(o.game.url))), ne = $(() => T.value ? T.value.ok ? "" : n(T.value.severity === "warning" ? "link_warn" : "link_error", T.value.error || `HTTP ${T.value.httpStatus || "error"}`) : n("not_checked")), E = $(() => re(o.game.image) || p), D = $(() => re(o.game.url));
		function re(e) {
			if (!e) return "";
			try {
				let t = new URL(e, window.location.href);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password ? t.href : "";
			} catch {
				return "";
			}
		}
		let O = $(() => {
			if (!D.value) return "";
			if (!o.game.flash) return D.value;
			let e = new URL("/flash.html", window.location.origin);
			return e.searchParams.set("url", D.value), e.searchParams.set("title", o.game.title || ""), e.href;
		}), ie = $(() => o.game.flash || o.game.provider === "teacher-package" || [
			"jclic",
			"eduhoot",
			"llibres",
			"educrea"
		].includes(o.game.format));
		function k() {
			D.value && (o.game.flash ? h(D.value, o.game.title) : o.game.format === "jclic" ? g(D.value, o.game.title) : _(D.value, o.game.title, o.game.format === "llibres"));
		}
		async function ae(e, t) {
			if (u.value || o.context.sessionChanging || ["hide", "unhide"].includes(e) && !o.context.isAdmin) return;
			let r = e === "report" ? o.context.isAdmin ? "report_broken_confirm_admin" : "report_broken_confirm" : e === "hide" ? "admin_hide_confirm" : e === "unhide" ? "admin_unhide_confirm" : null;
			if (!r || window.confirm(n(r, y.value))) {
				u.value = !0, d.value = "", f.value = !1;
				try {
					await o.onAction(e, v.value, t, o.context.epoch), e === "report" && (d.value = "report_broken_feedback");
				} catch {
					f.value = !0, d.value = "catalogue_action_error";
				} finally {
					u.value = !1;
				}
			}
		}
		return (t, o) => (Y(), X("article", {
			class: Ie(["card", {
				submission: r.game._isSubmission,
				broken: T.value && !T.value.ok
			}]),
			"aria-busy": u.value
		}, [
			ie.value ? (Y(), X("button", {
				key: 0,
				type: "button",
				class: "card-image-link",
				title: W(n)(r.game.flash ? "play_ruffle" : "open_game"),
				"aria-label": W(n)(r.game.flash ? "play_ruffle" : "open_game"),
				disabled: !D.value,
				onClick: k
			}, [Z("img", {
				class: "card-image",
				src: m.value ? W(p) : E.value,
				alt: r.game.title || W(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[0] ||= (e) => m.value = !0
			}, null, 40, Io)], 8, Fo)) : (Y(), X("a", {
				key: 1,
				class: "card-image-link",
				href: D.value || void 0,
				target: "_blank",
				rel: "noreferrer noopener",
				title: W(n)("open_game"),
				"aria-label": W(n)("open_game")
			}, [Z("img", {
				class: "card-image",
				src: m.value ? W(p) : E.value,
				alt: r.game.title || W(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[1] ||= (e) => m.value = !0
			}, null, 40, Ro)], 8, Lo)),
			Z("div", zo, [Z("h3", null, L(y.value), 1), Z("div", Bo, [
				O.value ? (Y(), X("a", {
					key: 0,
					class: "activity-link",
					href: O.value,
					target: "_blank",
					rel: "noreferrer noopener",
					title: W(n)("activity_link"),
					"aria-label": W(n)("activity_link")
				}, [...o[6] ||= [Z("svg", {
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
					class: Ie(["fav-btn", { active: x.value }]),
					title: W(n)(x.value ? "favorite_remove" : "favorite_add"),
					"aria-label": W(n)(x.value ? "favorite_remove" : "favorite_add"),
					"aria-pressed": x.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: o[2] ||= (e) => ae("favorite")
				}, "❤", 10, Ho),
				w.value ? (Y(), X("button", {
					key: 1,
					type: "button",
					class: Ie(["report-btn", { active: C.value }]),
					title: W(n)(C.value ? "report_broken_active" : "report_broken"),
					"aria-label": W(n)(C.value ? "report_broken_active" : "report_broken"),
					disabled: r.context.sessionChanging || u.value || C.value,
					onClick: o[3] ||= (e) => ae("report")
				}, "⚠", 10, Uo)) : Q("", !0),
				w.value && r.context.isAdmin ? (Y(), X("button", {
					key: 2,
					type: "button",
					class: "admin-hide-btn",
					title: W(n)("admin_hide_resource"),
					"aria-label": W(n)("admin_hide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[4] ||= (e) => ae("hide")
				}, "×", 8, Wo)) : Q("", !0),
				w.value && r.context.isAdmin && te.value?.adminReported ? (Y(), X("button", {
					key: 3,
					type: "button",
					class: "admin-unhide-btn",
					title: W(n)("admin_unhide_resource"),
					"aria-label": W(n)("admin_unhide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[5] ||= (e) => ae("unhide")
				}, "↩", 8, Go)) : Q("", !0)
			])]),
			Z("div", Ko, [
				r.game._isSubmission ? (Y(), X("span", qo, L(W(n)("submission_badge")), 1)) : Q("", !0),
				r.game.provider === "teacher-package" ? (Y(), X("span", Jo, L(W(n)("teacher_publication")), 1)) : Q("", !0),
				Z("span", Yo, L(W(e)(r.game.area || "General")), 1),
				(Y(!0), X(J, null, q(r.game.levels || (r.game.level ? [r.game.level] : [W(n)("no_level")]), (e) => (Y(), X("span", {
					key: e,
					class: "tag"
				}, L(W(i)(e)), 1))), 128)),
				Z("span", Xo, L(W(c)(r.game) || W(n)("catalogue_no_language")), 1),
				[
					"jclic",
					"h5p",
					"eduhoot",
					"scorm",
					"llibres",
					"educrea"
				].includes(r.game.format) || r.game.provider === "teacher-package" && r.game.format ? (Y(), X("span", Zo, L(r.game.format.toUpperCase()), 1)) : Q("", !0),
				W(a)(r.game) ? (Y(), X("span", Qo, L(W(a)(r.game)), 1)) : Q("", !0),
				r.game.flash ? (Y(), X("span", $o, "Flash")) : Q("", !0)
			]),
			Z("div", {
				class: "rating",
				role: "group",
				"aria-label": W(n)("rating_group_label")
			}, [
				Z("span", ts, L(W(n)("rating_label")), 1),
				w.value ? (Y(), X("span", ns, L(ee.value?.count ? W(n)("rating_avg", ee.value.avg.toFixed(1), ee.value.count) : W(n)("rating_no_votes")), 1)) : Q("", !0),
				Z("div", rs, [(Y(), X(J, null, q(5, (e) => Z("button", {
					key: e,
					class: Ie(["star-btn", { active: e <= S.value }]),
					type: "button",
					title: W(n)("rating_set", e),
					"aria-label": W(n)("rating_set", e),
					"aria-pressed": e <= S.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: (t) => ae("rating", e)
				}, "★", 10, is)), 64))])
			], 8, es),
			Z("p", as, L(b.value), 1),
			ne.value ? (Y(), X("p", os, L(ne.value), 1)) : Q("", !0),
			r.game._isSubmission && r.game._submittedBy ? (Y(), X("p", ss, L(W(n)("submission_by", r.game._submittedBy)), 1)) : Q("", !0),
			d.value ? (Y(), X("p", {
				key: 4,
				class: "report-feedback",
				role: f.value ? "alert" : "status"
			}, L(W(n)(d.value)), 9, cs)) : Q("", !0)
		], 10, Po));
	}
}, us = ["placeholder"], ds = ["id", "onUpdate:modelValue"], fs = { value: "" }, ps = ["value"], ms = ["aria-label", "title"], hs = { value: "" }, gs = { value: "recent" }, _s = { key: 0 }, vs = { value: 0 }, ys = ["value"], bs = { class: "check-wrap" }, xs = { class: "check-wrap" }, Ss = {
	key: 0,
	id: "mineOnlyLabel",
	class: "check-wrap"
}, Cs = {
	key: 1,
	id: "brokenOnlyLabel",
	class: "check-wrap"
}, ws = {
	key: 2,
	id: "reportedOnlyLabel",
	class: "check-wrap"
}, Ts = { class: "results-head" }, Es = { id: "resultCount" }, Ds = {
	key: 0,
	role: "alert"
}, Os = {
	key: 1,
	role: "status"
}, ks = ["aria-busy"], As = { class: "load-more-wrap" }, js = {
	key: 2,
	id: "emptyState",
	class: "empty"
}, Ms = {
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
		}), h = /* @__PURE__ */ U(48), g = $(() => o(l.value.games, {
			...m,
			onlyMine: m.onlyMine && l.value.isTeacher
		}, l.value)), _ = $(() => g.value.slice(0, h.value)), v = $(() => ({
			level: d(l.value.games),
			language: u(l.value.games),
			area: f(l.value.games, "area"),
			format: f(l.value.games, "format")
		}));
		function y(e) {
			l.value = {
				...e,
				language: t()
			}, e.isAdmin || (m.onlyBroken = !1, m.onlyReported = !1);
		}
		function b() {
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
			h.value = 48, b();
		}), c({ setContext: y }), (t, o) => (Y(), X(J, null, [
			(Y(), Hi(_r, { to: "#catalogueFilters" }, [
				Z("label", null, [Z("span", null, L(W(n)("search_label")), 1), K(Z("input", {
					id: "searchInput",
					"onUpdate:modelValue": o[0] ||= (e) => m.term = e,
					type: "search",
					placeholder: W(n)("search_placeholder")
				}, null, 8, us), [[go, m.term]])]),
				(Y(!0), X(J, null, q([
					{
						id: "levelFilter",
						field: "selectedLevel",
						options: "level",
						label: "level",
						format: W(i)
					},
					{
						id: "languageFilter",
						field: "selectedLanguage",
						options: "language",
						label: "language",
						format: W(r)
					},
					{
						id: "areaFilter",
						field: "selectedArea",
						options: "area",
						label: "area",
						format: W(e)
					},
					{
						id: "formatFilter",
						field: "selectedFormat",
						options: "format",
						label: "format",
						format: (e) => e
					}
				], (e) => (Y(), X("label", { key: e.id }, [Z("span", null, L(W(n)(e.label + "_label")), 1), K(Z("select", {
					id: e.id,
					"onUpdate:modelValue": (t) => m[e.field] = t
				}, [Z("option", fs, L(W(n)(e.label + "_all")), 1), (Y(!0), X(J, null, q(v.value[e.options], (t) => (Y(), X("option", {
					key: t,
					value: t
				}, L(e.format(t)), 9, ps))), 128))], 8, ds), [[bo, m[e.field]]])]))), 128)),
				Z("label", null, [
					Z("span", null, L(W(n)("sort_label")), 1),
					K(Z("select", {
						id: "sortFilter",
						"onUpdate:modelValue": o[1] ||= (e) => m.sort = e,
						"aria-label": W(n)("sort_label"),
						title: W(n)("sort_recent_help")
					}, [Z("option", hs, L(W(n)("sort_default")), 1), Z("option", gs, L(W(n)("sort_recent")), 1)], 8, ms), [[bo, m.sort]]),
					m.sort === "recent" ? (Y(), X("small", _s, L(W(n)("sort_recent_help")), 1)) : Q("", !0)
				]),
				Z("label", null, [Z("span", null, L(W(n)("rating_min_label")), 1), K(Z("select", {
					id: "ratingFilter",
					"onUpdate:modelValue": o[2] ||= (e) => m.minRating = e
				}, [Z("option", vs, L(W(n)("rating_all_filter")), 1), (Y(), X(J, null, q(5, (e) => Z("option", {
					key: e,
					value: e
				}, L(e) + "★" + L(e < 5 ? "+" : ""), 9, ys)), 64))], 512), [[
					bo,
					m.minRating,
					void 0,
					{ number: !0 }
				]])]),
				Z("label", bs, [K(Z("input", {
					id: "favoritesOnly",
					"onUpdate:modelValue": o[3] ||= (e) => m.onlyFavorites = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyFavorites]]), Z("span", null, L(W(n)("favorites_only")), 1)]),
				Z("label", xs, [K(Z("input", {
					id: "submissionsOnly",
					"onUpdate:modelValue": o[4] ||= (e) => m.onlySubmissions = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlySubmissions]]), Z("span", null, L(W(n)("submissions_only")), 1)]),
				l.value.isTeacher ? (Y(), X("label", Ss, [K(Z("input", {
					id: "mineOnly",
					"onUpdate:modelValue": o[5] ||= (e) => m.onlyMine = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyMine]]), Z("span", null, L(W(n)("mine_only")), 1)])) : Q("", !0),
				l.value.isAdmin ? (Y(), X("label", Cs, [K(Z("input", {
					id: "brokenOnly",
					"onUpdate:modelValue": o[6] ||= (e) => m.onlyBroken = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyBroken]]), Z("span", null, L(W(n)("broken_only")), 1)])) : Q("", !0),
				l.value.isAdmin ? (Y(), X("label", ws, [K(Z("input", {
					id: "reportedOnly",
					"onUpdate:modelValue": o[7] ||= (e) => m.onlyReported = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyReported]]), Z("span", null, L(W(n)("reported_only")), 1)])) : Q("", !0)
			])),
			Z("div", Ts, [Z("h2", null, L(W(n)("section_title")), 1), Z("p", Es, L(W(n)("result_count", g.value.length, l.value.games.length)), 1)]),
			l.value.error ? (Y(), X("p", Ds, L(W(n)("catalogue_load_error")), 1)) : Q("", !0),
			l.value.loading ? (Y(), X("p", Os, L(W(n)("catalogue_loading")), 1)) : Q("", !0),
			Z("div", {
				id: "grid",
				class: "grid",
				"aria-live": "polite",
				"aria-busy": l.value.loading
			}, [(Y(!0), X(J, null, q(_.value, (e, t) => (Y(), Hi(ls, {
				key: l.value.epoch + ":" + W(s)(e) + ":" + t,
				game: e,
				context: l.value,
				"on-action": a.onAction
			}, null, 8, [
				"game",
				"context",
				"on-action"
			]))), 128))], 8, ks),
			Z("div", As, [g.value.length > _.value.length ? (Y(), X("button", {
				key: 0,
				id: "loadMoreBtn",
				class: "btn-load-more",
				type: "button",
				onClick: o[8] ||= (e) => h.value += 48
			}, L(W(n)("load_more", g.value.length - _.value.length)), 1)) : Q("", !0)]),
			!g.value.length && !l.value.loading ? (Y(), X("p", js, L(W(n)("empty")), 1)) : Q("", !0)
		], 64));
	}
}, Ns = {
	key: 0,
	id: "authPanel",
	class: "auth-panel",
	"aria-live": "polite"
}, Ps = { class: "auth-actions" }, Fs = ["aria-disabled", "href"], Is = ["disabled"], Ls = ["disabled"], Rs = ["disabled"], zs = ["disabled"], Bs = {
	key: 0,
	role: "alert"
}, Vs = {
	id: "studentDialogTitle",
	class: "submit-dialog-title"
}, Hs = { class: "submit-fields" }, Us = ["disabled"], Ws = ["disabled"], Gs = ["role"], Ks = { class: "submit-actions" }, qs = ["disabled"], Js = {
	__name: "Access",
	props: {
		onSessionChange: Function,
		onPropose: Function,
		onPublishPackage: Function,
		onBusy: Function
	},
	setup(e, { expose: r }) {
		let i = e, a = /* @__PURE__ */ gn({
			backendMode: "local",
			epoch: -1,
			language: t()
		}), o = /* @__PURE__ */ U({}), s = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(!1), l = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(), f = /* @__PURE__ */ U(), p = /* @__PURE__ */ U(""), h = /* @__PURE__ */ U(""), g = 0, _ = !0;
		function v(e, ...t) {
			return a.value.language, n(e, ...t);
		}
		function y() {
			p.value = "", h.value = "", l.value = "", u.value = !1, f.value && (f.value.value = "");
			let e = d.value?.querySelector("#studentPin");
			e && (e.value = "");
		}
		function x() {
			d.value?.close(), y();
		}
		async function S() {
			let e = ++g, t = a.value.epoch;
			o.value = {}, c.value = !0;
			let n = await b();
			_ && e === g && t === m.preferenceEpoch && (o.value = n, m.isTeacher = !!n.logged_in, c.value = !1);
		}
		function ee(e) {
			let n = e.epoch !== a.value.epoch || e.backendMode !== a.value.backendMode;
			a.value = {
				...e,
				language: t()
			}, n && (x(), o.value = {}, c.value = !1, ++g, _ && e.backendMode === "remote" && S());
		}
		async function te() {
			s.value || (y(), d.value.showModal(), await zn(), f.value?.focus());
		}
		async function T() {
			if (s.value || !_ || a.value.epoch !== m.preferenceEpoch) return;
			let e = p.value.trim(), t = h.value.trim();
			if (h.value = "", !e || !t) l.value = "student_login_missing", u.value = !0;
			else {
				s.value = !0, i.onBusy(!0), l.value = "student_login_loading", u.value = !1;
				try {
					let n = C({
						publicCode: e,
						pin: t
					});
					if (t = "", await n, !_) return;
					x(), await i.onSessionChange();
				} catch {
					_ && d.value?.open && (l.value = "student_login_error", u.value = !0);
				} finally {
					t = "", s.value = !1, i.onBusy(!1);
				}
			}
		}
		async function ne() {
			if (!s.value && _ && a.value.epoch === m.preferenceEpoch) {
				s.value = !0, i.onBusy(!0), l.value = "";
				try {
					await w(), _ && await i.onSessionChange();
				} catch {
					_ && (l.value = "session_error", u.value = !0);
				} finally {
					s.value = !1, i.onBusy(!1);
				}
			}
		}
		function E() {
			_ = !1, ++g, x(), o.value = {}, c.value = !0;
		}
		async function D(e) {
			e.persisted && (_ = !0, await i.onSessionChange(), S());
		}
		return Pr(() => {
			window.addEventListener("pagehide", E), window.addEventListener("pageshow", D);
		}), Fr(() => {
			E(), window.removeEventListener("pagehide", E), window.removeEventListener("pageshow", D);
		}), r({ setContext: ee }), (e, t) => (Y(), X(J, null, [
			(Y(), Hi(_r, { to: "#authMount" }, [a.value.backendMode === "remote" ? (Y(), X("div", Ns, [Z("div", Ps, [
				!c.value && !o.value.central ? (Y(), X("a", {
					key: 0,
					id: "loginBtn",
					class: "btn-auth secondary",
					onClick: t[0] ||= (e) => {
						s.value && e.preventDefault();
					},
					"aria-disabled": s.value,
					href: o.value.logged_in ? "/api/auth/logout" : "/api/auth/login"
				}, L(v(o.value.logged_in ? "logout_btn" : "login_btn")), 9, Fs)) : Q("", !0),
				!o.value.central && !o.value.student_logged_in ? (Y(), X("button", {
					key: 1,
					id: "studentLoginBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: te
				}, L(v("student_login_btn")), 9, Is)) : o.value.central ? Q("", !0) : (Y(), X("button", {
					key: 2,
					id: "studentLogoutBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: ne
				}, L(v("student_logout_btn", o.value.student_code || "")), 9, Ls)),
				o.value.logged_in && !o.value.student_logged_in ? (Y(), X("button", {
					key: 3,
					id: "publishPackageBtn",
					class: "btn-auth",
					disabled: s.value || c.value,
					onClick: t[1] ||= (e) => i.onPublishPackage?.()
				}, L(v("package_btn")), 9, Rs)) : Q("", !0),
				Z("button", {
					id: "submitActivityBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: t[2] ||= (e) => i.onPropose()
				}, L(v("submit_btn")), 9, zs)
			]), l.value === "session_error" ? (Y(), X("p", Bs, L(v(l.value)), 1)) : Q("", !0)])) : Q("", !0)])),
			(Y(), Hi(_r, { to: "#prefsMount" }, [Z("p", {
				id: "personalPrefsNote",
				class: Ie(["personal-note", { remote: a.value.backendMode === "remote" }])
			}, L(v(a.value.backendMode === "remote" ? "personal_prefs_note_remote" : "personal_prefs_note_local")), 3)])),
			Z("dialog", {
				ref_key: "dialog",
				ref: d,
				id: "studentDialog",
				class: "submit-dialog",
				"aria-labelledby": "studentDialogTitle",
				onClose: y,
				onCancel: y,
				onClick: t[5] ||= (e) => {
					e.target === d.value && x();
				}
			}, [Z("h2", Vs, L(v("student_dialog_title")), 1), Z("form", {
				id: "studentForm",
				onSubmit: Do(T, ["prevent"])
			}, [
				Z("div", Hs, [Z("label", null, [Z("span", null, L(v("student_code_label")), 1), K(Z("input", {
					ref_key: "codeInput",
					ref: f,
					id: "studentCode",
					"onUpdate:modelValue": t[3] ||= (e) => p.value = e,
					type: "text",
					required: "",
					autocomplete: "off",
					maxlength: "12",
					disabled: s.value
				}, null, 8, Us), [[go, p.value]])]), Z("label", null, [Z("span", null, L(v("student_pin_label")), 1), K(Z("input", {
					id: "studentPin",
					"onUpdate:modelValue": t[4] ||= (e) => h.value = e,
					type: "password",
					required: "",
					inputmode: "numeric",
					autocomplete: "off",
					disabled: s.value
				}, null, 8, Ws), [[go, h.value]])])]),
				l.value ? (Y(), X("p", {
					key: 0,
					id: "studentFeedback",
					class: Ie(["submit-feedback", { error: u.value }]),
					role: u.value ? "alert" : "status"
				}, L(v(l.value)), 11, Gs)) : Q("", !0),
				Z("div", Ks, [Z("button", {
					id: "studentCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: x
				}, L(v("submit_cancel")), 1), Z("button", {
					id: "studentSendBtn",
					class: "btn-auth",
					disabled: s.value
				}, L(v("student_send")), 9, qs)])
			], 32)], 544)
		], 64));
	}
}, Ys = {
	id: "submitDialogTitle",
	class: "submit-dialog-title"
}, Xs = ["disabled"], Zs = ["value"], Qs = ["value"], $s = ["role"], ec = { class: "submit-actions" }, tc = ["disabled"], nc = {
	__name: "Proposal",
	props: { onSubmitted: Function },
	setup(i, { expose: a }) {
		let o = i, s = /* @__PURE__ */ gn({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), c = /* @__PURE__ */ U(), l = /* @__PURE__ */ U(), d = /* @__PURE__ */ U(!1), p = /* @__PURE__ */ U(!1), h = /* @__PURE__ */ U(""), g = /* @__PURE__ */ U(!1), _ = /* @__PURE__ */ an({
			title: "",
			url: "",
			notes: "",
			name: "",
			area: "",
			language: ""
		}), v = 0, y = !0, b = $(() => f(s.value.games, "area")), x = $(() => u(s.value.games));
		function S(e) {
			return s.value.language, n(e);
		}
		function ee() {
			Object.keys(_).forEach((e) => _[e] = ""), h.value = "", g.value = !1, p.value = !1;
		}
		function te() {
			++v, c.value?.close(), ee();
		}
		function C(e) {
			(e.epoch !== s.value.epoch || e.backendMode !== s.value.backendMode) && te(), s.value = {
				...e,
				language: t()
			};
		}
		async function w() {
			y && s.value.backendMode === "remote" && s.value.epoch === m.preferenceEpoch && !d.value && (ee(), ++v, c.value.showModal(), await zn(), l.value?.focus());
		}
		function ne(e) {
			try {
				let t = new URL(e);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password;
			} catch {
				return !1;
			}
		}
		async function E() {
			if (d.value || p.value || !y || s.value.backendMode !== "remote" || s.value.epoch !== m.preferenceEpoch) return;
			let e = Object.fromEntries(Object.entries(_).map(([e, t]) => [e, t.trim()]));
			if (!e.title || !ne(e.url)) {
				h.value = "submit_invalid", g.value = !0;
				return;
			}
			e.area = e.area || "General";
			let t = v, n = s.value.epoch, r = () => y && t === v && n === m.preferenceEpoch;
			d.value = !0, g.value = !1, h.value = "submit_loading";
			try {
				if (await T(e), !r()) return;
				ee(), p.value = !0, h.value = "submit_success";
				try {
					await o.onSubmitted();
				} catch {
					r() && (h.value = "submit_refresh_error");
				}
			} catch {
				r() && (h.value = "submit_error", g.value = !0);
			} finally {
				d.value = !1;
			}
		}
		function D() {
			y = !1, te(), c.value?.querySelector("form")?.reset();
		}
		function re() {
			y = !0;
		}
		return Pr(() => {
			window.addEventListener("pagehide", D), window.addEventListener("pageshow", re);
		}), Fr(() => {
			D(), window.removeEventListener("pagehide", D), window.removeEventListener("pageshow", re);
		}), a({
			setContext: C,
			open: w
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: c,
			id: "submitDialog",
			class: "submit-dialog",
			"aria-labelledby": "submitDialogTitle",
			onCancel: te,
			onClick: n[6] ||= (e) => {
				e.target === c.value && te();
			}
		}, [Z("h2", Ys, L(S("submit_dialog_title")), 1), Z("form", {
			id: "submitForm",
			onSubmit: Do(E, ["prevent"])
		}, [
			Z("fieldset", {
				class: "submit-fields",
				disabled: d.value || p.value
			}, [
				Z("label", null, [Z("span", null, L(S("submit_field_title")), 1), K(Z("input", {
					ref_key: "titleInput",
					ref: l,
					id: "submitTitle",
					"onUpdate:modelValue": n[0] ||= (e) => _.title = e,
					required: "",
					autocomplete: "off"
				}, null, 512), [[go, _.title]])]),
				Z("label", null, [Z("span", null, L(S("submit_field_url")), 1), K(Z("input", {
					id: "submitUrl",
					"onUpdate:modelValue": n[1] ||= (e) => _.url = e,
					type: "url",
					required: "",
					autocomplete: "off"
				}, null, 512), [[go, _.url]])]),
				Z("label", null, [Z("span", null, L(S("area_label")), 1), K(Z("select", {
					id: "submitArea",
					"onUpdate:modelValue": n[2] ||= (e) => _.area = e
				}, [n[7] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(b.value, (t) => (Y(), X("option", {
					key: t,
					value: t
				}, L(W(e)(t)), 9, Zs))), 128))], 512), [[bo, _.area]])]),
				Z("label", null, [Z("span", null, L(S("language_label")), 1), K(Z("select", {
					id: "submitLanguage",
					"onUpdate:modelValue": n[3] ||= (e) => _.language = e
				}, [n[8] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(x.value, (e) => (Y(), X("option", {
					key: e,
					value: e
				}, L(W(r)(e)), 9, Qs))), 128))], 512), [[bo, _.language]])]),
				Z("label", null, [Z("span", null, L(S("submit_field_notes")), 1), K(Z("textarea", {
					id: "submitNotes",
					"onUpdate:modelValue": n[4] ||= (e) => _.notes = e,
					rows: "3"
				}, null, 512), [[go, _.notes]])]),
				Z("label", null, [Z("span", null, L(S("submit_field_name")), 1), K(Z("input", {
					id: "submitName",
					"onUpdate:modelValue": n[5] ||= (e) => _.name = e,
					autocomplete: "off"
				}, null, 512), [[go, _.name]])])
			], 8, Xs),
			h.value ? (Y(), X("p", {
				key: 0,
				id: "submitFeedback",
				class: Ie(["submit-feedback", {
					error: g.value,
					ok: p.value
				}]),
				role: g.value ? "alert" : "status"
			}, L(S(h.value)), 11, $s)) : Q("", !0),
			Z("div", ec, [Z("button", {
				id: "submitCancelBtn",
				type: "button",
				class: "btn-auth secondary",
				onClick: te
			}, L(S(p.value ? "dialog_close" : "submit_cancel")), 1), Z("button", {
				id: "submitSendBtn",
				class: "btn-auth",
				disabled: d.value || p.value
			}, L(S("submit_send")), 9, tc)])
		], 32)], 544));
	}
}, rc = ["aria-busy"], ic = { id: "sourcesTitle" }, ac = ["disabled"], oc = {
	key: 0,
	role: "status"
}, sc = {
	key: 1,
	role: "alert"
}, cc = {
	key: 2,
	role: "status"
}, lc = {
	id: "sourcesList",
	class: "sources-list"
}, uc = {
	__name: "Sources",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ gn({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), a = /* @__PURE__ */ U([]), o = /* @__PURE__ */ U(!1), s = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(!0), l = 0;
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
				let n = await ee();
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
			Z("h2", ic, L(d("sources_title")), 1),
			Z("button", {
				id: "sourcesRefresh",
				class: "btn-auth secondary",
				disabled: o.value,
				onClick: p
			}, L(d("sources_refresh")), 9, ac),
			o.value ? (Y(), X("p", oc, L(d("sources_loading")), 1)) : s.value ? (Y(), X("p", sc, L(d("sources_error")), 1)) : a.value.length ? Q("", !0) : (Y(), X("p", cc, L(d("sources_empty")), 1)),
			Z("div", lc, [(Y(!0), X(J, null, q(a.value, (e, t) => (Y(), X("div", {
				key: e.provider + ":" + t,
				class: "source-row"
			}, [
				Z("strong", null, L(e.provider), 1),
				Z("span", null, L(d("sources_summary", e.resources ?? 0, e.last_sync?.status || "—", f(e.last_sync?.finished_at))), 1),
				Z("span", null, L(d("sources_counts", e.last_sync?.fetched ?? "—", e.last_sync?.created ?? "—", e.last_sync?.updated ?? "—", e.last_sync?.errors ?? "—")), 1)
			]))), 128))])
		], 8, rc)) : Q("", !0);
	}
}, dc = ["aria-busy"], fc = { class: "review-toolbar" }, pc = ["aria-label"], mc = { value: "pending" }, hc = { value: "approved" }, gc = { value: "returned" }, _c = ["disabled"], vc = {
	key: 0,
	role: "status"
}, yc = {
	key: 1,
	role: "alert"
}, bc = {
	key: 2,
	role: "status"
}, xc = {
	key: 3,
	role: "status"
}, Sc = { class: "sources-list" }, Cc = { class: "review-actions" }, wc = ["href"], Tc = ["disabled", "onClick"], Ec = ["onUpdate:modelValue", "placeholder"], Dc = ["disabled", "onClick"], Oc = {
	key: 0,
	class: "review-feedback",
	role: "alert"
}, kc = {
	__name: "Reviews",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ gn({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), a = /* @__PURE__ */ U("pending"), o = /* @__PURE__ */ U([]), s = /* @__PURE__ */ U(!1), c = /* @__PURE__ */ U(!1), l = /* @__PURE__ */ U(""), u = /* @__PURE__ */ U({}), d = /* @__PURE__ */ U(""), f = /* @__PURE__ */ U(!0), p = 0;
		function h() {
			return f.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" && i.value.epoch === m.preferenceEpoch;
		}
		function g(e, ...t) {
			return i.value.language, n(e, ...t);
		}
		async function _() {
			if (!h() || s.value) return;
			let e = ++p, t = i.value.epoch;
			s.value = !0, c.value = !1, l.value = "", o.value = [];
			try {
				let n = await fetch("/api/admin/educrea/reviews?status=" + encodeURIComponent(a.value), {
					credentials: "same-origin",
					cache: "no-store"
				});
				if (!n.ok) throw Error(String(n.status));
				let r = await n.json();
				if (e !== p || !h() || t !== m.preferenceEpoch) return;
				o.value = Array.isArray(r.items) ? r.items : [], await zn(), e === p && h() && location.hash === "#reviewsApp" && document.querySelector("#reviewsApp")?.scrollIntoView({ block: "start" });
			} catch {
				e === p && h() && (c.value = !0);
			} finally {
				e === p && (s.value = !1);
			}
		}
		async function v(e, t) {
			if (!d.value) {
				if (t === "return" && !(u.value[e.id] || "").trim()) c.value = !1, l.value = "", e.feedbackRequired = !0;
				else if (t !== "approve" || confirm(g("reviews_confirm_approve"))) {
					d.value = e.id, c.value = !1, l.value = "";
					try {
						let n = await fetch("/api/admin/educrea/reviews/" + encodeURIComponent(e.id), {
							method: "POST",
							credentials: "same-origin",
							cache: "no-store",
							headers: {
								"Content-Type": "application/json",
								"If-Match": "\"" + e.revision + "\""
							},
							body: JSON.stringify({
								decision: t,
								feedback: u.value[e.id] || ""
							})
						});
						if (!n.ok) throw Error(String(n.status));
						l.value = g("reviews_saved"), await _();
					} catch {
						c.value = !0;
					} finally {
						d.value = "";
					}
				}
			}
		}
		function y(e) {
			let n = e.epoch !== i.value.epoch || e.isAdmin !== i.value.isAdmin || e.backendMode !== i.value.backendMode || e.sessionChanging !== i.value.sessionChanging;
			i.value = {
				...e,
				language: t()
			}, n && (++p, o.value = [], c.value = !1, s.value = !1, h() && _());
		}
		function b() {
			f.value = !1, ++p, o.value = [], s.value = !1;
		}
		function x(e) {
			e.persisted && (f.value = !0, h() && _());
		}
		return Pr(() => {
			window.addEventListener("pagehide", b), window.addEventListener("pageshow", x);
		}), Fr(() => {
			b(), window.removeEventListener("pagehide", b), window.removeEventListener("pageshow", x);
		}), r({ setContext: y }), (e, t) => f.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" ? (Y(), X("section", {
			key: 0,
			id: "reviewsPanel",
			class: "sources-panel",
			"aria-busy": s.value
		}, [
			Z("h2", null, L(g("reviews_title")), 1),
			Z("div", fc, [K(Z("select", {
				"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
				"aria-label": g("reviews_status"),
				onChange: _
			}, [
				Z("option", mc, L(g("reviews_pending")), 1),
				Z("option", hc, L(g("reviews_approved")), 1),
				Z("option", gc, L(g("reviews_returned")), 1)
			], 40, pc), [[bo, a.value]]), Z("button", {
				class: "btn-auth secondary",
				disabled: s.value,
				onClick: _
			}, L(g("sources_refresh")), 9, _c)]),
			s.value ? (Y(), X("p", vc, L(g("reviews_loading")), 1)) : c.value ? (Y(), X("p", yc, L(g("reviews_error")), 1)) : o.value.length ? Q("", !0) : (Y(), X("p", bc, L(g("reviews_empty")), 1)),
			l.value ? (Y(), X("p", xc, L(l.value), 1)) : Q("", !0),
			Z("div", Sc, [(Y(!0), X(J, null, q(o.value, (e) => (Y(), X("article", {
				key: e.id,
				class: "source-row review-row"
			}, [
				Z("strong", null, L(e.title), 1),
				Z("span", null, L(e.author) + " · " + L(e.license) + " · " + L(e.template) + " · r" + L(e.revision), 1),
				Z("span", null, [Zi(L(g("reviews_status")) + ": " + L(e.status), 1), e.feedback ? (Y(), X(J, { key: 0 }, [Zi(" · " + L(e.feedback), 1)], 64)) : Q("", !0)]),
				Z("div", Cc, [Z("a", {
					class: "btn-auth secondary",
					href: "/api/admin/educrea/reviews/" + encodeURIComponent(e.id) + "/preview",
					target: "_blank",
					rel: "noopener"
				}, L(g("reviews_preview")), 9, wc), e.status === "pending" ? (Y(), X(J, { key: 0 }, [
					Z("button", {
						class: "btn-auth",
						type: "button",
						disabled: d.value === e.id,
						onClick: (t) => v(e, "approve")
					}, L(g("reviews_approve")), 9, Tc),
					K(Z("input", {
						"onUpdate:modelValue": (t) => u.value[e.id] = t,
						placeholder: g("reviews_feedback"),
						maxlength: "1000"
					}, null, 8, Ec), [[go, u.value[e.id]]]),
					Z("button", {
						class: "btn-auth secondary",
						type: "button",
						disabled: d.value === e.id,
						onClick: (t) => v(e, "return")
					}, L(g("reviews_return")), 9, Dc)
				], 64)) : Q("", !0)]),
				e.feedbackRequired ? (Y(), X("p", Oc, L(g("reviews_feedback_required")), 1)) : Q("", !0)
			]))), 128))])
		], 8, dc)) : Q("", !0);
	}
}, Ac = {
	id: "packageDialogTitle",
	class: "submit-dialog-title"
}, jc = { class: "package-intro" }, Mc = ["disabled"], Nc = ["accept"], Pc = {
	id: "packageGuide",
	class: "package-guide"
}, Fc = { class: "package-guide-subtitle" }, Ic = ["value"], Lc = ["value"], Rc = ["value"], zc = { class: "package-licenses" }, Bc = ["value", "onUpdate:modelValue"], Vc = { class: "package-confirm" }, Hc = ["role"], Uc = { class: "submit-actions" }, Wc = ["disabled"], Gc = {
	class: "package-mine",
	"aria-labelledby": "packageMineTitle"
}, Kc = { id: "packageMineTitle" }, qc = { key: 0 }, Jc = {
	key: 1,
	id: "packageMineEmpty"
}, Yc = {
	key: 2,
	id: "packageMineList"
}, Xc = { class: "package-mine-title" }, Zc = { class: "tag format" }, Qc = { class: "package-mine-size" }, $c = { class: "package-mine-actions" }, el = ["disabled", "onClick"], tl = ["disabled", "onClick"], nl = ["disabled", "onClick"], rl = ["accept"], il = {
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
		}), g = /* @__PURE__ */ U(), b = /* @__PURE__ */ U(), ee = /* @__PURE__ */ U(), C = /* @__PURE__ */ U(!1), w = /* @__PURE__ */ U(""), T = /* @__PURE__ */ U(!1), E = /* @__PURE__ */ U([]), D = /* @__PURE__ */ U(!1), re = /* @__PURE__ */ U(""), O = /* @__PURE__ */ an({
			title: "",
			description: "",
			area: "",
			stage: "",
			language: "",
			license: "CC BY-SA",
			author: "",
			confirm: !1
		}), ie = /* @__PURE__ */ gn(null), k = 0, ae = !0, oe = $(() => f(h.value.games, "area")), se = $(() => u(h.value.games)), ce = v.join(",");
		function A(e, ...t) {
			return h.value.language, n(e, ...t);
		}
		function j(e) {
			return e >= 1048576 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
		}
		function M(e) {
			return p.has(e?.code) ? e.code : e?.status === 401 ? "package_error_session" : "package_error";
		}
		function le(e) {
			if (!e) return "package_error_no_file";
			let t = e.name.toLowerCase();
			return v.some((e) => t.endsWith(e)) ? e.size > y ? "package_too_large" : e.size ? "" : "package_empty" : "package_extension_not_allowed";
		}
		function ue() {
			Object.assign(O, {
				title: "",
				description: "",
				area: "",
				stage: "",
				language: "",
				license: "CC BY-SA",
				author: "",
				confirm: !1
			}), ie.value = null, b.value && (b.value.value = ""), w.value = "", T.value = !1;
		}
		function N() {
			++k, g.value?.close(), ue(), re.value = "";
		}
		function P(e) {
			(e.epoch !== h.value.epoch || e.backendMode !== h.value.backendMode) && N(), h.value = {
				...e,
				language: t()
			};
		}
		async function F() {
			let e = k;
			D.value = !0;
			try {
				let t = await S();
				e === k && (E.value = t);
			} catch {
				e === k && (E.value = []);
			} finally {
				e === k && (D.value = !1);
			}
		}
		async function I() {
			ae && h.value.backendMode === "remote" && h.value.epoch === m.preferenceEpoch && !C.value && (ue(), ++k, g.value.showModal(), F(), await zn(), b.value?.focus());
		}
		function de(e) {
			ie.value = e.target.files?.[0] || null;
			let t = ie.value ? le(ie.value) : "";
			w.value = t, T.value = !!t;
		}
		async function fe() {
			try {
				await s.onChanged?.();
			} catch {}
		}
		async function pe() {
			if (C.value || !ae) return;
			let e = le(ie.value) || (O.confirm ? "" : "package_error_confirm");
			if (e) {
				w.value = e, T.value = !0;
				return;
			}
			let t = k;
			C.value = !0, T.value = !1, w.value = "package_uploading";
			try {
				if (await ne(ie.value, {
					Title: O.title,
					Description: O.description,
					Subject: O.area,
					Stage: O.stage,
					Language: O.language,
					License: O.license,
					Author: O.author
				}), t !== k) return;
				ue(), w.value = "package_published", await Promise.all([F(), fe()]);
			} catch (e) {
				t === k && (w.value = M(e), T.value = !0);
			} finally {
				C.value = !1;
			}
		}
		function me(e) {
			C.value || (re.value = e, ee.value.value = "", ee.value.click());
		}
		async function he(e) {
			let t = e.target.files?.[0], n = re.value;
			if (!t || !n) return;
			let r = le(t);
			if (r) {
				w.value = r, T.value = !0;
				return;
			}
			let i = k;
			C.value = !0, T.value = !1, w.value = "package_uploading";
			try {
				if (await te(n, t), i !== k) return;
				w.value = "package_replaced", await Promise.all([F(), fe()]);
			} catch (e) {
				i === k && (w.value = M(e), T.value = !0);
			} finally {
				C.value = !1, re.value = "";
			}
		}
		async function ge(e) {
			if (C.value || !window.confirm(A("package_delete_confirm", e.title))) return;
			let t = k;
			C.value = !0, T.value = !1, w.value = "";
			try {
				if (await x(e.package_id), t !== k) return;
				w.value = "package_deleted", await Promise.all([F(), fe()]);
			} catch (e) {
				t === k && (w.value = M(e), T.value = !0);
			} finally {
				C.value = !1;
			}
		}
		function _e(e) {
			_(e.play_url, e.title);
		}
		function ve() {
			ae = !1, N();
		}
		function ye() {
			ae = !0;
		}
		return Pr(() => {
			window.addEventListener("pagehide", ve), window.addEventListener("pageshow", ye);
		}), Fr(() => {
			ve(), window.removeEventListener("pagehide", ve), window.removeEventListener("pageshow", ye);
		}), o({
			setContext: P,
			open: I
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: g,
			id: "packageDialog",
			class: "submit-dialog package-dialog",
			"aria-labelledby": "packageDialogTitle",
			onCancel: n[7] ||= (e) => {
				e.target === g.value && N();
			},
			onClick: n[8] ||= (e) => {
				e.target === g.value && N();
			}
		}, [
			Z("h2", Ac, L(A("package_dialog_title")), 1),
			Z("p", jc, L(A("package_intro")), 1),
			Z("form", {
				id: "packageForm",
				onSubmit: Do(pe, ["prevent"])
			}, [
				Z("fieldset", {
					class: "submit-fields",
					disabled: C.value
				}, [
					Z("label", null, [
						Z("span", null, L(A("package_field_file")), 1),
						Z("input", {
							ref_key: "fileInput",
							ref: b,
							id: "packageFile",
							type: "file",
							accept: W(ce),
							required: "",
							onChange: de
						}, null, 40, Nc),
						Z("small", null, L(A("package_field_file_help")), 1)
					]),
					Z("details", Pc, [
						Z("summary", null, L(A("package_guide_title")), 1),
						Z("dl", null, [(Y(), X(J, null, q([
							"html",
							"zip",
							"scorm",
							"elpx",
							"h5p"
						], (e) => (Y(), X(J, { key: e }, [Z("dt", null, L(A("package_guide_" + e + "_name")), 1), Z("dd", null, L(A("package_guide_" + e)), 1)], 64))), 64))]),
						Z("p", Fc, L(A("package_guide_tips_title")), 1),
						Z("ul", null, [(Y(), X(J, null, q([
							"index",
							"paths",
							"case",
							"browser",
							"external",
							"limits"
						], (e) => Z("li", { key: e }, L(A("package_guide_tip_" + e)), 1)), 64))])
					]),
					Z("label", null, [
						Z("span", null, L(A("package_field_title")), 1),
						K(Z("input", {
							id: "packageTitle",
							"onUpdate:modelValue": n[0] ||= (e) => O.title = e,
							maxlength: "200"
						}, null, 512), [[go, O.title]]),
						Z("small", null, L(A("package_field_title_help")), 1)
					]),
					Z("label", null, [Z("span", null, L(A("package_field_description")), 1), K(Z("textarea", {
						id: "packageDescription",
						"onUpdate:modelValue": n[1] ||= (e) => O.description = e,
						rows: "3",
						maxlength: "2000"
					}, null, 512), [[go, O.description]])]),
					Z("label", null, [Z("span", null, L(A("area_label")), 1), K(Z("select", {
						id: "packageArea",
						"onUpdate:modelValue": n[2] ||= (e) => O.area = e
					}, [n[9] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(oe.value, (t) => (Y(), X("option", {
						key: t,
						value: t
					}, L(W(e)(t)), 9, Ic))), 128))], 512), [[bo, O.area]])]),
					Z("label", null, [Z("span", null, L(A("level_label")), 1), K(Z("select", {
						id: "packageStage",
						"onUpdate:modelValue": n[3] ||= (e) => O.stage = e
					}, [n[10] ||= Z("option", { value: "" }, "—", -1), (Y(), X(J, null, q(c, (e) => Z("option", {
						key: e,
						value: e
					}, L(W(i)(e)), 9, Lc)), 64))], 512), [[bo, O.stage]])]),
					Z("label", null, [Z("span", null, L(A("language_label")), 1), K(Z("select", {
						id: "packageLanguage",
						"onUpdate:modelValue": n[4] ||= (e) => O.language = e
					}, [n[11] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(se.value, (e) => (Y(), X("option", {
						key: e,
						value: e
					}, L(W(r)(e)), 9, Rc))), 128))], 512), [[bo, O.language]])]),
					Z("fieldset", zc, [Z("legend", null, L(A("package_field_license")), 1), (Y(), X(J, null, q(l, (e) => Z("label", {
						key: e,
						class: "package-license"
					}, [K(Z("input", {
						type: "radio",
						name: "packageLicense",
						value: e,
						"onUpdate:modelValue": (e) => O.license = e
					}, null, 8, Bc), [[yo, O.license]]), Z("span", null, [Z("strong", null, L(e), 1), Zi(" — " + L(A(d[e])), 1)])])), 64))]),
					Z("label", null, [
						Z("span", null, L(A("package_field_author")), 1),
						K(Z("input", {
							id: "packageAuthor",
							"onUpdate:modelValue": n[5] ||= (e) => O.author = e,
							maxlength: "120"
						}, null, 512), [[go, O.author]]),
						Z("small", null, L(A("package_field_author_help")), 1)
					]),
					Z("label", Vc, [K(Z("input", {
						id: "packageConfirm",
						type: "checkbox",
						"onUpdate:modelValue": n[6] ||= (e) => O.confirm = e
					}, null, 512), [[_o, O.confirm]]), Z("span", null, L(A("package_confirm")), 1)])
				], 8, Mc),
				w.value ? (Y(), X("p", {
					key: 0,
					id: "packageFeedback",
					class: Ie(["submit-feedback", {
						error: T.value,
						ok: !T.value && w.value !== "package_uploading"
					}]),
					role: T.value ? "alert" : "status"
				}, L(A(w.value)), 11, Hc)) : Q("", !0),
				Z("div", Uc, [Z("button", {
					id: "packageCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: N
				}, L(A("dialog_close")), 1), Z("button", {
					id: "packageSendBtn",
					class: "btn-auth",
					disabled: C.value
				}, L(A("package_send")), 9, Wc)])
			], 32),
			Z("section", Gc, [
				Z("h3", Kc, L(A("package_mine_title")), 1),
				D.value && !E.value.length ? (Y(), X("p", qc, L(A("catalogue_loading")), 1)) : E.value.length ? (Y(), X("ul", Yc, [(Y(!0), X(J, null, q(E.value, (e) => (Y(), X("li", { key: e.package_id }, [
					Z("span", Xc, L(e.title), 1),
					Z("span", Zc, L((e.format || "").toUpperCase()), 1),
					Z("span", Qc, L(j(e.metadata_json?.size || 0)), 1),
					Z("span", $c, [
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => _e(e)
						}, L(A("package_open")), 9, el),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => me(e.package_id)
						}, L(A("package_replace")), 9, tl),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => ge(e)
						}, L(A("package_delete")), 9, nl)
					])
				]))), 128))])) : (Y(), X("p", Jc, L(A("package_mine_empty")), 1)),
				Z("input", {
					ref_key: "replaceInput",
					ref: ee,
					id: "packageReplaceFile",
					type: "file",
					accept: W(ce),
					hidden: "",
					onChange: he
				}, null, 40, rl)
			])
		], 544));
	}
};
// src/catalogue/main.js
function al(e, t) {
	return jo(Ms, t).mount(e);
}
function ol(e, t) {
	return jo(Js, t).mount(e);
}
function sl(e, t) {
	return jo(nc, t).mount(e);
}
function cl(e, t) {
	return jo(uc, t).mount(e);
}
function ll(e, t) {
	return jo(kc, t).mount(e);
}
function ul(e, t) {
	return jo(il, t).mount(e);
}
export { ol as mountAccess, al as mountCatalogue, ul as mountPackageUpload, sl as mountProposal, ll as mountReviews, cl as mountSources };
