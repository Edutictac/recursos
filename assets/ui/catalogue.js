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
var D = {}, O = [], k = () => {}, re = () => !1, A = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ie = (e) => e.startsWith("onUpdate:"), ae = Object.assign, oe = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, se = Object.prototype.hasOwnProperty, j = (e, t) => se.call(e, t), M = Array.isArray, N = (e) => fe(e) === "[object Map]", ce = (e) => fe(e) === "[object Set]", le = (e) => fe(e) === "[object Date]", P = (e) => typeof e == "function", F = (e) => typeof e == "string", I = (e) => typeof e == "symbol", L = (e) => typeof e == "object" && !!e, ue = (e) => (L(e) || P(e)) && P(e.then) && P(e.catch), de = Object.prototype.toString, fe = (e) => de.call(e), pe = (e) => fe(e).slice(8, -1), me = (e) => fe(e) === "[object Object]", he = (e) => F(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ge = /* @__PURE__ */ E(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), _e = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ve = /-\w/g, ye = _e((e) => e.replace(ve, (e) => e.slice(1).toUpperCase())), be = /\B([A-Z])/g, xe = _e((e) => e.replace(be, "-$1").toLowerCase()), Se = _e((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ce = _e((e) => e ? `on${Se(e)}` : ""), we = (e, t) => !Object.is(e, t), Te = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Ee = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, De = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Oe, ke = () => Oe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Ae(e) {
	if (M(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = F(r) ? Pe(r) : Ae(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (F(e) || L(e)) return e;
}
var je = /;(?![^(]*\))/g, Me = /:([^]+)/, Ne = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Pe(e) {
	let t = {};
	return e.replace(Ne, (e) => e.startsWith("/*") ? "" : e).split(je).forEach((e) => {
		if (e) {
			let n = e.split(Me);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Fe(e) {
	let t = "";
	if (F(e)) t = e;
	else if (M(e)) for (let n = 0; n < e.length; n++) {
		let r = Fe(e[n]);
		r && (t += r + " ");
	}
	else if (L(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Ie = /* @__PURE__ */ E("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Le(e) {
	return !!e || e === "";
}
function Re(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = He(e[i], t[i], n);
	return r;
}
function ze(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && He(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Be(e, t, n) {
	let r = N(e), i = N(t);
	if (r || i || (r = ce(e), i = ce(t), r || i)) return r && i ? ze(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !He(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Ve(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function He(e, t, n) {
	if (e === t) return !0;
	let r = le(e), i = le(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = I(e), i = I(t), r || i ? e === t : (r = M(e), i = M(t), r || i ? r && i ? Ve(e, t, n, Re) : !1 : (r = L(e), i = L(t), r || i ? !r || !i ? !1 : Ve(e, t, n, Be) : String(e) === String(t))));
}
function Ue(e, t) {
	return e.findIndex((e) => He(e, t));
}
var We = (e) => !!(e && e.__v_isRef === !0), R = (e) => F(e) ? e : e == null ? "" : M(e) || L(e) && (e.toString === de || !P(e.toString)) ? We(e) ? R(e.value) : JSON.stringify(e, Ge, 2) : String(e), Ge = (e, t) => We(t) ? Ge(e, t.value) : N(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ke(t, r) + " =>"] = n, e), {}) } : ce(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ke(e)) } : I(t) ? Ke(t) : L(t) && !M(t) && !me(t) ? String(t) : t, Ke = (e, t = "") => I(e) ? `Symbol(${e.description ?? t})` : e, z, qe = class {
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
function Je() {
	return z;
}
var B, Ye = /* @__PURE__ */ new WeakSet(), Xe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, z && (z.active ? z.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ye.has(this) && (Ye.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || et(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, pt(this), rt(this);
		let e = B, t = lt;
		B = this, lt = !0;
		try {
			return this.fn();
		} finally {
			it(this), B = e, lt = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) st(e);
			this.deps = this.depsTail = void 0, pt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ye.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		at(this) && this.run();
	}
	get dirty() {
		return at(this);
	}
}, Ze = 0, Qe, $e;
function et(e, t = !1) {
	e.flags |= 8, t ? (e.next = $e, $e = e) : (e.next = Qe, Qe = e);
}
function tt() {
	Ze++;
}
function nt() {
	if (--Ze > 0) return;
	if ($e) {
		let e = $e;
		for ($e = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Qe;) {
		let t = Qe;
		for (Qe = void 0; t;) {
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
function rt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function it(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), st(r), ct(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function at(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ot(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ot(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === mt) || (e.globalVersion = mt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !at(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = B, r = lt;
	B = e, lt = !0;
	try {
		rt(e);
		let n = e.fn(e._value);
		(t.version === 0 || we(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		B = n, lt = r, it(e), e.flags &= -3;
	}
}
function st(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) st(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ct(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var lt = !0, ut = [];
function dt() {
	ut.push(lt), lt = !1;
}
function ft() {
	let e = ut.pop();
	lt = e === void 0 || e;
}
function pt(e) {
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
var mt = 0, ht = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, gt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!B || !lt || B === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== B) t = this.activeLink = new ht(B, this), B.deps ? (t.prevDep = B.depsTail, B.depsTail.nextDep = t, B.depsTail = t) : B.deps = B.depsTail = t, _t(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = B.depsTail, t.nextDep = void 0, B.depsTail.nextDep = t, B.depsTail = t, B.deps === t && (B.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, mt++, this.notify(e);
	}
	notify(e) {
		tt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			nt();
		}
	}
};
function _t(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) _t(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var vt = /* @__PURE__ */ new WeakMap(), yt = /* @__PURE__ */ Symbol(""), bt = /* @__PURE__ */ Symbol(""), xt = /* @__PURE__ */ Symbol("");
function V(e, t, n) {
	if (lt && B) {
		let t = vt.get(e);
		t || vt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new gt()), r.map = t, r.key = n), r.track();
	}
}
function St(e, t, n, r, i, a) {
	let o = vt.get(e);
	if (!o) {
		mt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (tt(), t === "clear") o.forEach(s);
	else {
		let i = M(e), a = i && he(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === xt || !I(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(xt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(yt)), N(e) && s(o.get(bt)));
				break;
			case "delete":
				i || (s(o.get(yt)), N(e) && s(o.get(bt)));
				break;
			case "set": N(e) && s(o.get(yt));
		}
	}
	nt();
}
function Ct(e) {
	let t = /* @__PURE__ */ H(e);
	return t === e || (V(t, "iterate", xt), /* @__PURE__ */ un(e)) ? t : /* @__PURE__ */ ln(e) ? /* @__PURE__ */ cn(e) ? t.map((e) => mn(pn(e))) : t.map(mn) : t.map(pn);
}
function wt(e) {
	return V(e = /* @__PURE__ */ H(e), "iterate", xt), e;
}
function Tt(e, t) {
	return /* @__PURE__ */ ln(e) ? mn(/* @__PURE__ */ cn(e) ? pn(t) : t) : pn(t);
}
var Et = {
	__proto__: null,
	[Symbol.iterator]() {
		return Dt(this, Symbol.iterator, (e) => Tt(this, e));
	},
	concat(...e) {
		return Ct(this).concat(...e.map((e) => M(e) ? Ct(e) : e));
	},
	entries() {
		return Dt(this, "entries", (e) => (e[1] = Tt(this, e[1]), e));
	},
	every(e, t) {
		return At(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return At(this, "filter", e, t, (e) => e.map((e) => Tt(this, e)), arguments);
	},
	find(e, t) {
		return At(this, "find", e, t, (e) => Tt(this, e), arguments);
	},
	findIndex(e, t) {
		return At(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return At(this, "findLast", e, t, (e) => Tt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return At(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return At(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Mt(this, "includes", e);
	},
	indexOf(...e) {
		return Mt(this, "indexOf", e);
	},
	join(e) {
		return Ct(this).join(e);
	},
	lastIndexOf(...e) {
		return Mt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return At(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Nt(this, "pop");
	},
	push(...e) {
		return Nt(this, "push", e);
	},
	reduce(e, ...t) {
		return jt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return jt(this, "reduceRight", e, t);
	},
	shift() {
		return Nt(this, "shift");
	},
	some(e, t) {
		return At(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Nt(this, "splice", e);
	},
	toReversed() {
		return Ct(this).toReversed();
	},
	toSorted(e) {
		return Ct(this).toSorted(e);
	},
	toSpliced(...e) {
		return Ct(this).toSpliced(...e);
	},
	unshift(...e) {
		return Nt(this, "unshift", e);
	},
	values() {
		return Dt(this, "values", (e) => Tt(this, e));
	}
};
function Dt(e, t, n) {
	let r = wt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ un(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Ot(a.next(), n), i !== kt[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Ot(a._next(), n);
	}
	return a;
}
function Ot(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var kt = Array.prototype;
function At(e, t, n, r, i, a) {
	let o = wt(e), s = o !== e && !/* @__PURE__ */ un(e), c = o[t];
	if (c !== kt[t]) {
		let t = c.apply(e, a);
		return s ? pn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Tt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function jt(e, t, n, r) {
	let i = wt(e), a = i !== e && !/* @__PURE__ */ un(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Tt(e, t)), n.call(this, t, Tt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Tt(e, c) : c;
}
function Mt(e, t, n) {
	let r = /* @__PURE__ */ H(e);
	V(r, "iterate", xt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ dn(n[0]) ? (n[0] = /* @__PURE__ */ H(n[0]), r[t](...n)) : i;
}
function Nt(e, t, n = []) {
	dt(), tt();
	let r = (/* @__PURE__ */ H(e))[t].apply(e, n);
	return nt(), ft(), r;
}
var Pt = /* @__PURE__ */ E("__proto__,__v_isRef,__isVue"), Ft = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(I));
function It(e) {
	I(e) || (e = String(e));
	let t = /* @__PURE__ */ H(this);
	return V(t, "has", e), t.hasOwnProperty(e);
}
var Lt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? tn : en : i ? $t : Qt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = M(e);
		if (!r) {
			let e;
			if (a && (e = Et[t])) return e;
			if (t === "hasOwnProperty") return It;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ U(e) ? e : n);
		if ((I(t) ? Ft.has(t) : Pt(t)) || (r || V(e, "get", t), i)) return o;
		if (/* @__PURE__ */ U(o)) {
			let e = a && he(t) ? o : o.value;
			return r && L(e) ? /* @__PURE__ */ on(e) : e;
		}
		return L(o) ? r ? /* @__PURE__ */ on(o) : /* @__PURE__ */ rn(o) : o;
	}
}, Rt = class extends Lt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = M(e) && he(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ ln(i);
			if (!/* @__PURE__ */ un(n) && !/* @__PURE__ */ ln(n) && (i = /* @__PURE__ */ H(i), n = /* @__PURE__ */ H(n)), !a && /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : j(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ U(e) ? e : r);
		return e === /* @__PURE__ */ H(r) && s && (o ? we(n, i) && St(e, "set", t, n, i) : St(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = j(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && St(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return I(t) && Ft.has(t) || V(e, "has", t), n;
	}
	ownKeys(e) {
		return V(e, "iterate", M(e) ? "length" : yt), Reflect.ownKeys(e);
	}
}, zt = class extends Lt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Bt = /* @__PURE__ */ new Rt(), Vt = /* @__PURE__ */ new zt(), Ht = /* @__PURE__ */ new Rt(!0), Ut = (e) => e, Wt = (e) => Reflect.getPrototypeOf(e);
function Gt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ H(i), o = N(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Ut : t ? mn : pn;
		return !t && V(a, "iterate", c ? bt : yt), ae(Object.create(l), { next() {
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
function Kt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function qt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ H(r), a = /* @__PURE__ */ H(n);
			e || (we(n, a) && V(i, "get", n), V(i, "get", a));
			let { has: o } = Wt(i), s = t ? Ut : e ? mn : pn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && V(/* @__PURE__ */ H(t), "iterate", yt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ H(n), i = /* @__PURE__ */ H(t);
			return e || (we(t, i) && V(r, "has", t), V(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ H(a), s = t ? Ut : e ? mn : pn;
			return !e && V(o, "iterate", yt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return ae(n, e ? {
		add: Kt("add"),
		set: Kt("set"),
		delete: Kt("delete"),
		clear: Kt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ H(this), r = Wt(n), i = /* @__PURE__ */ H(e), a = !t && !/* @__PURE__ */ un(e) && !/* @__PURE__ */ ln(e) ? i : e;
			return r.has.call(n, a) || we(e, a) && r.has.call(n, e) || we(i, a) && r.has.call(n, i) || (n.add(a), St(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ un(n) || /* @__PURE__ */ ln(n) || (n = /* @__PURE__ */ H(n));
			let r = /* @__PURE__ */ H(this), { has: i, get: a } = Wt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ H(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? we(n, s) && St(r, "set", e, n, s) : St(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ H(this), { has: n, get: r } = Wt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ H(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && St(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ H(this), t = e.size !== 0, n = e.clear();
			return t && St(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Gt(r, e, t);
	}), n;
}
function Jt(e, t) {
	let n = qt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(j(n, i) && i in r ? n : r, i, a);
}
var Yt = { get: /* @__PURE__ */ Jt(!1, !1) }, Xt = { get: /* @__PURE__ */ Jt(!1, !0) }, Zt = { get: /* @__PURE__ */ Jt(!0, !1) }, Qt = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap();
function nn(e) {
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
function rn(e) {
	return /* @__PURE__ */ ln(e) ? e : sn(e, !1, Bt, Yt, Qt);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	return sn(e, !1, Ht, Xt, $t);
}
// @__NO_SIDE_EFFECTS__
function on(e) {
	return sn(e, !0, Vt, Zt, en);
}
function sn(e, t, n, r, i) {
	if (!L(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = nn(pe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function cn(e) {
	return /* @__PURE__ */ ln(e) ? /* @__PURE__ */ cn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function un(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function dn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function H(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ H(t) : e;
}
function fn(e) {
	return !j(e, "__v_skip") && Object.isExtensible(e) && Ee(e, "__v_skip", !0), e;
}
var pn = (e) => L(e) ? /* @__PURE__ */ rn(e) : e, mn = (e) => L(e) ? /* @__PURE__ */ on(e) : e;
// @__NO_SIDE_EFFECTS__
function U(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
	return gn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function hn(e) {
	return gn(e, !0);
}
function gn(e, t) {
	return /* @__PURE__ */ U(e) ? e : new _n(e, t);
}
var _n = class {
	constructor(e, t) {
		this.dep = new gt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ H(e), this._value = t ? e : pn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ un(e) || /* @__PURE__ */ ln(e);
		e = n ? e : /* @__PURE__ */ H(e), we(e, t) && (this._rawValue = e, this._value = n ? e : pn(e), this.dep.trigger());
	}
};
function G(e) {
	return /* @__PURE__ */ U(e) ? e.value : e;
}
var vn = {
	get: (e, t, n) => t === "__v_raw" ? e : G(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ U(i) && !/* @__PURE__ */ U(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function yn(e) {
	return /* @__PURE__ */ cn(e) ? e : new Proxy(e, vn);
}
var bn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new gt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = mt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && B !== this) return et(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ot(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function xn(e, t, n = !1) {
	let r, i;
	return P(e) ? r = e : (r = e.get, i = e.set), new bn(r, i, n);
}
var Sn = {}, Cn = /* @__PURE__ */ new WeakMap(), wn = void 0;
function Tn(e, t = !1, n = wn) {
	if (n) {
		let t = Cn.get(n);
		t || Cn.set(n, t = []), t.push(e);
	}
}
function En(e, t, n = D) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ un(e) || i === !1 || i === 0 ? Dn(e, 1) : Dn(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ U(e) ? (d = () => e.value, m = /* @__PURE__ */ un(e)) : /* @__PURE__ */ cn(e) ? (d = () => l(e), m = !0) : M(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ cn(e) || /* @__PURE__ */ un(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ U(e)) return e.value;
		if (/* @__PURE__ */ cn(e)) return l(e);
		if (P(e)) return c ? c(e, 2) : e();
	})) : d = P(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			dt();
			try {
				f();
			} finally {
				ft();
			}
		}
		let t = wn;
		wn = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			wn = t;
		}
	} : k, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => Dn(e(), t);
	}
	let g = Je(), _ = () => {
		u.stop(), g && g.active && oe(g.effects, u);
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
	let v = h ? Array(e.length).fill(Sn) : Sn, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => we(e, v[t])) : we(n, v))) {
					let e = wn;
					dt();
					try {
						f && f(), wn = u;
						let e = [
							n,
							v === Sn ? void 0 : h && v[0] === Sn ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						wn = e, ft();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Xe(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Tn(e, !1, u), f = u.onStop = () => {
		let e = Cn.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Cn.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Dn(e, t = Infinity, n) {
	if (t <= 0 || !L(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ U(e)) Dn(e.value, t, n);
	else if (M(e)) for (let r = 0; r < e.length; r++) Dn(e[r], t, n);
	else if (ce(e) || N(e)) e.forEach((e) => {
		Dn(e, t, n);
	});
	else if (me(e)) {
		for (let r in e) Dn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Dn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function On(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		An(e, t, n);
	}
}
function kn(e, t, n, r) {
	if (P(e)) {
		let i = On(e, t, n, r);
		return i && ue(i) && i.catch((e) => {
			An(e, t, n);
		}), i;
	}
	if (M(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(kn(e[a], t, n, r));
		return i;
	}
}
function An(e, t, n, r = !0) {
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
			dt(), On(a, null, 10, [
				e,
				i,
				o
			]), ft();
			return;
		}
	}
	jn(e, n, i, r, o);
}
function jn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Mn = [], Nn = -1, Pn = [], Fn = null, In = 0, Ln = /* @__PURE__ */ Promise.resolve(), Rn = null;
function zn(e) {
	let t = Rn || Ln;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Bn(e) {
	let t = Nn + 1, n = Mn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Mn[r], a = Jn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Vn(e) {
	if (!(e.flags & 1)) {
		let t = Jn(e), n = Mn[Mn.length - 1];
		!n || !(e.flags & 2) && t >= Jn(n) ? Mn.push(e) : Mn.splice(Bn(t), 0, e), e.flags |= 1, Hn();
	}
}
function Hn() {
	Rn ||= Ln.then(Yn);
}
function Un(e) {
	if (!M(e)) Fn && e.id === -1 ? Fn.splice(In + 1, 0, e) : e.flags & 1 || (Pn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Pn.push(e[t]);
	Hn();
}
function Wn(e, t, n, r = Nn + 1) {
	for (; r < Mn.length; r++) {
		let n = Mn[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Mn.splice(r, 1), r = e ? r - 1 : Nn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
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
		for (Nn = 0; Nn < Mn.length; Nn++) {
			let e = Mn[Nn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), On(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Nn < Mn.length; Nn++) {
			let e = Mn[Nn];
			e && (e.flags &= -2);
		}
		Nn = -1, Mn.length = 0, Gn(e), Rn = null, (Mn.length || Pn.length) && Yn(e);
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
		i && (P(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Dn(a), r.push({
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
		c && (dt(), kn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), ft());
	}
}
function tr(e, t, n = !1) {
	let r = ca();
	if (r || Wr) {
		let i = Wr ? Wr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && P(t) ? t.call(r && r.proxy) : t;
	}
}
var nr = /* @__PURE__ */ Symbol.for("v-scx"), rr = () => tr(nr);
function ir(e, t, n) {
	return ar(e, t, n);
}
function ar(e, t, n = D) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = ae({}, n), c = t && r || !t && a !== "post", l;
	if (ma) {
		if (a === "sync") {
			let e = rr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = k, e.resume = k, e.pause = k, e;
		}
	}
	let u = sa;
	s.call = (e, t, n) => kn(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, bi(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Vn(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = En(e, t, s);
	return ma && (l ? l.push(f) : c && f()), f;
}
var or = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ Symbol("_vte"), cr = (e) => e.__isTeleport, lr = (e) => e && (e.disabled || e.disabled === ""), ur = (e) => e && (e.defer || e.defer === ""), dr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, fr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, pr = (e, t) => {
	let n = e && e.to;
	return F(n) ? t ? t(n) : null : n;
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
		if (t & 32 && P(n.default)) return n.default();
	}
}
function Cr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Cr(cr(n.type) && Sr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === J && M(e.children)) {
		let n = Xr(e.children, !1);
		n && Cr(n, t);
	}
}
function wr(e) {
	if (e.component) return wr(e.component.subTree);
	if (e.type === J) {
		let t = M(e.children) && Xr(e.children, !1);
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
	if (M(e)) {
		e.forEach((e, a) => Or(e, t && (M(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Ar(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Or(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? xa(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === D ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ H(d), p = d === D ? re : (e) => !Er(u, e) && j(f, e), m = (e, t) => !(t && Er(u, t));
	if (l != null && l !== c) {
		if (kr(t), F(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ U(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (P(c)) On(c, s, 12, [o, u]);
	else {
		let t = F(c), r = /* @__PURE__ */ U(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) M(n) && oe(n, a);
					else if (M(n)) n.includes(a) || n.push(a);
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
ke().requestIdleCallback, ke().cancelIdleCallback;
var Ar = (e) => !!e.type.__asyncLoader, jr = (e) => e.type.__isKeepAlive;
function Mr(e, t, n = sa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			dt();
			let i = da(n), a = kn(t, n, e, r);
			return i(), ft(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Nr = (e) => (t, n = sa) => {
	ma && e !== "sp" || Mr(e, (...e) => t(...e), n);
}, Pr = Nr("m"), Fr = Nr("bum"), Ir = /* @__PURE__ */ Symbol.for("v-ndc");
function q(e, t, n, r) {
	let i, a = n && n[r], o = M(e);
	if (o || F(e)) {
		let n = o && /* @__PURE__ */ cn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ un(e), s = /* @__PURE__ */ ln(e), e = wt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? mn(pn(e[n])) : pn(e[n]) : e[n], n, void 0, a && a[n]);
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
var Lr = (e) => e ? pa(e) ? xa(e) : Lr(e.parent) : null, Rr = /* @__PURE__ */ ae(/* @__PURE__ */ Object.create(null), {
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
	$watch: (e) => k
}), zr = (e, t) => e !== D && !e.__isScriptSetup && j(e, t), Br = {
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
			else if (j(a, t)) return o[t] = 3, a[t];
			else if (n !== D && j(n, t)) return o[t] = 4, n[t];
			else o[t] = 0;
		}
		let l = Rr[t], u, d;
		if (l) return t === "$attrs" && V(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== D && j(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, j(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return zr(i, t) ? (i[t] = n, !0) : j(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || zr(t, s) || j(a, s) || j(r, s) || j(Rr, s) || j(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? j(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vr() {
	return {
		app: null,
		config: {
			isNativeTag: re,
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
		P(n) || (n = ae({}, n)), r != null && !L(r) && (r = null);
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
				return a.has(e) || (e && P(e.install) ? (a.add(e), e.install(c, ...t)) : P(e) && (a.add(e), e(c, ...t))), c;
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
				s && (kn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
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
var Wr = null, Gr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ye(t)}Modifiers`] || e[`${xe(t)}Modifiers`];
function Kr(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || D, i = n, a = t.startsWith("update:"), o = a && Gr(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => F(e) ? e.trim() : e)), o.number && (i = i.map(De)));
	let s, c = r[s = Ce(t)] || r[s = Ce(ye(t))];
	!c && a && (c = r[s = Ce(xe(t))]), c && kn(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, kn(l, e, 6, i);
	}
}
function qr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (M(a) ? a.forEach((e) => o[e] = null) : ae(o, a), L(e) && r.set(e, o), o) : (L(e) && r.set(e, null), null);
}
function Jr(e, t) {
	return !e || !A(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), j(e, t[0].toLowerCase() + t.slice(1)) || j(e, xe(t)) || j(e, t));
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
		Ii.length = 0, An(t, e, 1), _ = qi(Pi);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(ie) && (v = Qr(v, a)), y = Xi(y, v, !1, !0));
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
	for (let n in e) (n === "class" || n === "style" || A(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Qr = (e, t) => {
	let n = {};
	for (let r in e) ie(r) && r.slice(9) in t || (n[r] = e[r]);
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
		if (!j(e, a) || ti(t, e, a) && !Jr(n, a)) return !0;
	}
	return !1;
}
function ti(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && L(r) && L(i) ? !He(r, i) : r !== i;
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
	e.props = n ? r ? i : /* @__PURE__ */ an(i) : e.type.props ? i : a, e.attrs = a;
}
function si(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ H(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Jr(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (j(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ye(o);
						i[t] = li(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ci(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (j(t, a) || (r = xe(a)) !== a && j(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = li(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && j(t, e) || (delete a[e], l = !0);
	}
	l && St(e.attrs, "set", "");
}
function ci(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ge(c)) continue;
		let l = t[c], u;
		i && j(i, u = ye(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Jr(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ H(n), r = s || D;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = li(i, t, s, r[s], e, !j(r, s));
		}
	}
	return o;
}
function li(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = j(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && P(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = da(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === xe(n)) && (r = !0));
	}
	return r;
}
function ui(e, t, n = !1) {
	let r = t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [];
	if (!a) return L(e) && r.set(e, O), O;
	if (M(a)) for (let e = 0; e < a.length; e++) {
		let t = ye(a[e]);
		di(t) && (o[t] = D);
	}
	else if (a) for (let e in a) {
		let t = ye(e);
		if (di(t)) {
			let n = a[e], r = o[t] = M(n) || P(n) ? { type: n } : ae({}, n), i = r.type, c = !1, l = !0;
			if (M(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = P(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = P(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || j(r, "default")) && s.push(t);
		}
	}
	let c = [o, s];
	return L(e) && r.set(e, c), c;
}
function di(e) {
	return e[0] !== "$" && !ge(e);
}
var fi = (e) => e === "_" || e === "_ctx" || e === "$stable", pi = (e) => M(e) ? e.map(Qi) : [Qi(e)], mi = (e, t, n) => {
	if (t._n) return t;
	let r = $n((...e) => pi(t(...e)), n);
	return r._c = !1, r;
}, hi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (fi(n)) continue;
		let i = e[n];
		if (P(i)) t[n] = mi(n, i, r);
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
		e ? (_i(r, t, n), n && Ee(r, "_", e, !0)) : hi(t, r);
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
	let n = ke();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = k, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Wi(e, t) && (r = I(e), N(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === O && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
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
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? E(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ue);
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
			for (let e in m) e !== "value" && !ge(e) && a(f, e, null, m[e], c, i);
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
		if (n && wi(n, !1), (h = m.onVnodeBeforeUpdate) && na(h, n, t, e), f && er(t, e, n, "beforeUpdate"), n && wi(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? w(e.dynamicChildren, d, c, n, r, Ci(t, i), o) : s || oe(e, t, c, null, n, r, Ci(t, i), o, !1), l > 0) {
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
			if (t !== D) for (let o in t) !ge(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (ge(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ne = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), te(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ei(e, t, !0)) : oe(e, t, n, f, a, o, c, l, u);
	}, E = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : re(t, n, r, i, a, o, c) : A(e, t, c);
	}, re = (e, t, n, r, i, a, o) => {
		let s = e.component = oa(e, r, i);
		if (jr(e) && (s.ctx.renderer = ue), ha(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = qi(Pi);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, A = (e, t, n) => {
		let r = t.component = e.component;
		if ($r(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ae(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Oi(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							bi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				wi(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && Te(n), (f = t.props && t.props.onVnodeBeforeUpdate) && na(f, s, t, c), wi(e, !0);
				let p = Yr(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), I(m), e, i, a), t.el = p.el, u === null && ni(e, p.el), r && bi(r, i), (f = t.props && t.props.onVnodeUpdated) && bi(() => na(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ar(t);
				if (wi(e, !1), l && Te(l), !m && (o = c && c.onVnodeBeforeMount) && na(o, d, t), wi(e, !0), s && fe) {
					let t = () => {
						e.subTree = Yr(e), fe(s, e.subTree, e, i, null);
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
		let c = e.effect = new Xe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Vn(u), wi(e, !0), l();
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, si(e, t.props, r, n), yi(e, t.children, n), dt(), Wn(e), ft();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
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
		m & 8 ? (d & 16 && F(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? j(l, f, n, r, i, a, o, s, c) : F(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && te(f, n, r, i, a, o, s, c));
	}, se = (e, t, n, r, i, a, o, s, c) => {
		e ||= O, t ||= O;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? $i(t[f]) : Qi(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? F(e, i, a, !0, !1, d) : te(t, n, r, i, a, o, s, c, d);
	}, j = (e, t, n, r, i, a, o, s, c) => {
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
		} else if (l > f) for (; l <= d;) N(e[l], i, a, !0), l++;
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
					N(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (S[_ - m] === 0 && Wi(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? N(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let ee = b ? Di(S) : O;
			for (_ = ee.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ai(f) : r;
				S[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== ee[_] ? M(d, n, p, 2) : _--);
			}
		}
	}, M = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) M(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ue);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) M(u[e], t, n, a);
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
	}, N = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (dt(), Or(s, null, n, e, !0), ft()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ar(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && na(_, t, e), u & 6) P(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && er(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ue, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? F(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && F(c, t, n), r && ce(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && bi(() => {
			_ && na(_, t, e), h && er(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ce = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			le(n, r);
			return;
		}
		if (t === Fi) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? wr(e) : e, c = () => {
			o ? d(n) && le(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, le = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, P = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ki(c), ki(l), r && Te(r), i.stop(), a ? (a.flags |= 8, N(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, N(o, e, t, n)), s && bi(s, t), bi(() => {
			e.isUnmounted = !0;
		}, t);
	}, F = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) N(e[o], t, n, r, i);
	}, I = (e) => {
		if (e.shapeFlag & 6) return I(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[sr];
		return n ? f(n) : t;
	}, L = (e, t, n) => {
		qn(() => {
			e == null ? t._vnode && N(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : aa());
	}, ue = {
		p: h,
		um: N,
		m: M,
		r: ce,
		mt: re,
		mc: te,
		pc: oe,
		pbc: w,
		n: I,
		o: e
	}, de, fe;
	return t && ([de, fe] = t(ue)), {
		render: L,
		hydrate: de,
		createApp: Ur(L, de)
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
	if (M(r) && M(i)) for (let e = 0; e < r.length; e++) {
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
	t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : Un(e);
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
	return e.dynamicChildren = zi > 0 ? Li || O : null, Ri(), zi > 0 && Li && Li.push(e), e;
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
var Gi = ({ key: e }) => e ?? null, Ki = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : F(e) || /* @__PURE__ */ U(e) || P(e) ? {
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
	return s ? (ea(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= F(n) ? 8 : 16), zi > 0 && !o && Li && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Li.push(c), c;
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
		e && !F(e) && (t.class = Fe(e)), L(n) && (/* @__PURE__ */ dn(n) && !M(n) && (n = ae({}, n)), t.style = Ae(n));
	}
	let o = F(e) ? 1 : ji(e) ? 128 : cr(e) ? 64 : L(e) ? 4 : P(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Yi(e) {
	return e ? /* @__PURE__ */ dn(e) || ai(e) ? ae({}, e) : e : null;
}
function Xi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ta(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Gi(l),
		ref: t && t.ref ? n && a ? M(a) ? a.concat(Ki(t)) : [a, Ki(t)] : Ki(t) : a,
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
	return e == null || typeof e == "boolean" ? qi(Pi) : M(e) ? qi(J, null, e.slice()) : Ui(e) ? $i(e) : qi(Ni, null, String(e));
}
function $i(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xi(e);
}
function ea(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (M(t)) n = 16;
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
	} else if (P(t)) {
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
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Fe([t.class, r.class]));
		else if (e === "style") t.style = Ae([t.style, r.style]);
		else if (A(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(M(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !ie(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function na(e, t, n, r = null) {
	kn(e, t, 7, [n, r]);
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
		scope: new qe(!0),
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
	let e = ke(), t = (t, n) => {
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
		dt();
		let n = e.setupContext = r.length > 1 ? ba(e) : null, i = da(e), a = On(r, e, 0, [e.props, n]), o = ue(a);
		if (ft(), i(), (o || e.sp) && !Ar(e) && Tr(e), o) {
			if (a.then(fa, fa), t) return a.then((n) => {
				ua(!0);
				try {
					_a(e, n, t);
				} finally {
					ua(!1);
				}
			}).catch((t) => {
				An(t, e, 0);
			});
			e.asyncDep = a;
		} else _a(e, a, t);
	} else va(e, t);
}
function _a(e, t, n) {
	P(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : L(t) && (e.setupState = yn(t)), va(e, n);
}
function va(e, t, n) {
	let r = e.type;
	e.render ||= r.render || k;
}
var ya = { get(e, t) {
	return V(e, "get", ""), e[t];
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
	return e.exposed ? e.exposeProxy ||= new Proxy(yn(fn(e.exposed)), {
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
	return P(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ xn(e, t, ma), Ca = "3.5.44", wa = void 0, Ta = typeof window < "u" && window.trustedTypes;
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
	let r = e.style, i = F(n), a = !1;
	if (n && !i) {
		if (t) {
			if (F(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ba(r, t, "");
			}
			else for (let e in t) n[e] ?? Ba(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ba(r, i, "") : Wa(e, i, !F(t) && t ? t[i] : void 0, o) || Ba(r, i, o);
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
	if (M(n)) n.forEach((n) => Ba(e, t, n));
	else if (n ??= "", t.startsWith("--")) za.test(n) ? e.setProperty(t, n.replace(za, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ua(e, t);
		za.test(n) ? e.setProperty(xe(r), n.replace(za, ""), "important") : e[r] = n;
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
	let r = ye(t);
	if (r !== "filter" && r in e) return Ha[t] = r;
	r = Se(r);
	for (let n = 0; n < Va.length; n++) {
		let i = Va[n] + r;
		if (i in e) return Ha[t] = i;
	}
	return t;
}
function Wa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && F(r) && n === r;
}
var Ga = "http://www.w3.org/1999/xlink";
function Ka(e, t, n, r, i, a = Ie(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ga, t.slice(6, t.length)) : e.setAttributeNS(Ga, t, n) : n == null || a && !Le(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : I(n) ? String(n) : n);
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
		r === "boolean" ? n = Le(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	return [e[2] === ":" ? e.slice(3) : xe(e.slice(2)), t];
}
var to = 0, no = /* @__PURE__ */ Promise.resolve(), ro = () => to ||= (no.then(() => to = 0), Date.now());
function io(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (M(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && kn(e, t, 5, a);
			}
		} else kn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ro(), n;
}
var ao = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, oo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Na(e, r, o) : t === "style" ? Ra(e, n, r) : A(t) ? ie(t) || Za(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : so(e, t, r, o)) ? (qa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ka(e, t, r, o, a, t !== "value")) : e._isVueCE && (co(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !F(r))) ? qa(e, ye(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ka(e, t, r, o));
};
function so(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && ao(t) && P(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return ao(t) && F(n) ? !1 : t in e;
}
function co(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = ye(t);
	return Array.isArray(n) ? n.some((e) => ye(e) === r) : Object.keys(n).some((e) => ye(e) === r);
}
var lo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return M(t) ? (e) => Te(t, e) : t;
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
	return t && (e = e.trim()), n && (e = De(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? De(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, _o = {
	deep: !0,
	created(e, t, n) {
		e[po] = lo(n), Ja(e, "change", () => {
			let t = e._modelValue, n = Co(e), r = e.checked, i = e[po];
			if (M(t)) {
				let e = Ue(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (ce(t)) {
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
	if (M(t)) i = Ue(t, r.props.value) > -1;
	else if (ce(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = He(t, wo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var yo = {
	created(e, { value: t }, n) {
		e.checked = He(t, n.props.value), e[po] = lo(n), Ja(e, "change", () => {
			e[po](Co(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[po] = lo(r), t !== n && (e.checked = He(t, r.props.value));
	}
}, bo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ja(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? De(Co(e)) : Co(e)), r = e.multiple, i = r ? ce(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? M(i) ? t.slice() : t : i];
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
	if (!n || M(e)) return He(e, t);
	if (ce(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function So(e, t) {
	let n = e.multiple, r = M(t);
	if (!n || r || ce(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Co(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : Ue(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (He(Co(a), t)) {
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
}, Oo = /* @__PURE__ */ ae({ patchProp: oo }, ja), ko;
function Ao() {
	return ko ||= xi(Oo);
}
var jo = ((...e) => {
	let t = Ao().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = No(e);
		if (!r) return;
		let i = t._component;
		P(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Mo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Mo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function No(e) {
	return F(e) ? document.querySelector(e) : e;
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
	"title",
	"aria-label",
	"aria-pressed",
	"disabled"
], Ho = [
	"title",
	"aria-label",
	"disabled"
], Uo = [
	"title",
	"aria-label",
	"disabled"
], Wo = [
	"title",
	"aria-label",
	"disabled"
], Go = { class: "meta" }, Ko = {
	key: 0,
	class: "tag submission"
}, qo = { class: "tag" }, Jo = { class: "tag lang" }, Yo = {
	key: 1,
	class: "tag format"
}, Xo = {
	key: 2,
	class: "tag application"
}, Zo = {
	key: 3,
	class: "tag flash"
}, Qo = ["aria-label"], $o = { class: "rating-label" }, es = {
	key: 0,
	class: "rating-summary"
}, ts = { class: "stars" }, ns = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"onClick"
], rs = { class: "note" }, is = {
	key: 2,
	class: "health"
}, as = {
	key: 3,
	class: "note submission-by"
}, os = ["role"], ss = {
	__name: "ResourceCard",
	props: {
		game: Object,
		context: Object,
		onAction: Function
	},
	setup(r) {
		let o = r, u = /* @__PURE__ */ W(!1), d = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!1), m = /* @__PURE__ */ W(!1), v = $(() => s(o.game)), y = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.title_ca : e === "en" ? o.game.title_en : "") || o.game.title || n("no_title");
		}), b = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.notes_ca : e === "en" ? o.game.notes_en : "") || o.game.notes || n("no_notes");
		}), x = $(() => o.context.favorites.has(v.value)), S = $(() => o.context.userRatings.get(v.value) || 0), ee = $(() => o.context.ratingSummary.get(v.value)), te = $(() => o.context.brokenSummary.get(v.value)), C = $(() => o.context.userReports.has(v.value)), w = $(() => o.context.backendMode === "remote"), T = $(() => o.context.reportByUrl.get(l(o.game.url))), ne = $(() => T.value ? T.value.ok ? "" : n(T.value.severity === "warning" ? "link_warn" : "link_error", T.value.error || `HTTP ${T.value.httpStatus || "error"}`) : n("not_checked")), E = $(() => O(o.game.image) || p), D = $(() => O(o.game.url));
		function O(e) {
			if (!e) return "";
			try {
				let t = new URL(e, window.location.href);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password ? t.href : "";
			} catch {
				return "";
			}
		}
		let k = $(() => o.game.flash || o.game.provider === "teacher-package" || [
			"jclic",
			"eduhoot",
			"llibres",
			"educrea"
		].includes(o.game.format));
		function re() {
			D.value && (o.game.flash ? h(D.value, o.game.title) : o.game.format === "jclic" ? g(D.value, o.game.title) : _(D.value, o.game.title, o.game.format === "llibres"));
		}
		async function A(e, t) {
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
			class: Fe(["card", {
				submission: r.game._isSubmission,
				broken: T.value && !T.value.ok
			}]),
			"aria-busy": u.value
		}, [
			k.value ? (Y(), X("button", {
				key: 0,
				type: "button",
				class: "card-image-link",
				title: G(n)(r.game.flash ? "play_ruffle" : "open_game"),
				"aria-label": G(n)(r.game.flash ? "play_ruffle" : "open_game"),
				disabled: !D.value,
				onClick: re
			}, [Z("img", {
				class: "card-image",
				src: m.value ? G(p) : E.value,
				alt: r.game.title || G(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[0] ||= (e) => m.value = !0
			}, null, 40, Io)], 8, Fo)) : (Y(), X("a", {
				key: 1,
				class: "card-image-link",
				href: D.value || void 0,
				target: "_blank",
				rel: "noreferrer noopener",
				title: G(n)("open_game"),
				"aria-label": G(n)("open_game")
			}, [Z("img", {
				class: "card-image",
				src: m.value ? G(p) : E.value,
				alt: r.game.title || G(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[1] ||= (e) => m.value = !0
			}, null, 40, Ro)], 8, Lo)),
			Z("div", zo, [Z("h3", null, R(y.value), 1), Z("div", Bo, [
				Z("button", {
					type: "button",
					class: Fe(["fav-btn", { active: x.value }]),
					title: G(n)(x.value ? "favorite_remove" : "favorite_add"),
					"aria-label": G(n)(x.value ? "favorite_remove" : "favorite_add"),
					"aria-pressed": x.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: o[2] ||= (e) => A("favorite")
				}, "❤", 10, Vo),
				w.value ? (Y(), X("button", {
					key: 0,
					type: "button",
					class: Fe(["report-btn", { active: C.value }]),
					title: G(n)(C.value ? "report_broken_active" : "report_broken"),
					"aria-label": G(n)(C.value ? "report_broken_active" : "report_broken"),
					disabled: r.context.sessionChanging || u.value || C.value,
					onClick: o[3] ||= (e) => A("report")
				}, "⚠", 10, Ho)) : Q("", !0),
				w.value && r.context.isAdmin ? (Y(), X("button", {
					key: 1,
					type: "button",
					class: "admin-hide-btn",
					title: G(n)("admin_hide_resource"),
					"aria-label": G(n)("admin_hide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[4] ||= (e) => A("hide")
				}, "×", 8, Uo)) : Q("", !0),
				w.value && r.context.isAdmin && te.value?.adminReported ? (Y(), X("button", {
					key: 2,
					type: "button",
					class: "admin-unhide-btn",
					title: G(n)("admin_unhide_resource"),
					"aria-label": G(n)("admin_unhide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[5] ||= (e) => A("unhide")
				}, "↩", 8, Wo)) : Q("", !0)
			])]),
			Z("div", Go, [
				r.game._isSubmission ? (Y(), X("span", Ko, R(G(n)("submission_badge")), 1)) : Q("", !0),
				Z("span", qo, R(G(e)(r.game.area || "General")), 1),
				(Y(!0), X(J, null, q(r.game.levels || (r.game.level ? [r.game.level] : [G(n)("no_level")]), (e) => (Y(), X("span", {
					key: e,
					class: "tag"
				}, R(G(i)(e)), 1))), 128)),
				Z("span", Jo, R(G(c)(r.game) || G(n)("catalogue_no_language")), 1),
				[
					"jclic",
					"h5p",
					"eduhoot",
					"scorm",
					"llibres",
					"educrea"
				].includes(r.game.format) || r.game.provider === "teacher-package" && r.game.format ? (Y(), X("span", Yo, R(r.game.format.toUpperCase()), 1)) : Q("", !0),
				G(a)(r.game) ? (Y(), X("span", Xo, R(G(a)(r.game)), 1)) : Q("", !0),
				r.game.flash ? (Y(), X("span", Zo, "Flash")) : Q("", !0)
			]),
			Z("div", {
				class: "rating",
				role: "group",
				"aria-label": G(n)("rating_group_label")
			}, [
				Z("span", $o, R(G(n)("rating_label")), 1),
				w.value ? (Y(), X("span", es, R(ee.value?.count ? G(n)("rating_avg", ee.value.avg.toFixed(1), ee.value.count) : G(n)("rating_no_votes")), 1)) : Q("", !0),
				Z("div", ts, [(Y(), X(J, null, q(5, (e) => Z("button", {
					key: e,
					class: Fe(["star-btn", { active: e <= S.value }]),
					type: "button",
					title: G(n)("rating_set", e),
					"aria-label": G(n)("rating_set", e),
					"aria-pressed": e <= S.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: (t) => A("rating", e)
				}, "★", 10, ns)), 64))])
			], 8, Qo),
			Z("p", rs, R(b.value), 1),
			ne.value ? (Y(), X("p", is, R(ne.value), 1)) : Q("", !0),
			r.game._isSubmission && r.game._submittedBy ? (Y(), X("p", as, R(G(n)("submission_by", r.game._submittedBy)), 1)) : Q("", !0),
			d.value ? (Y(), X("p", {
				key: 4,
				class: "report-feedback",
				role: f.value ? "alert" : "status"
			}, R(G(n)(d.value)), 9, os)) : Q("", !0)
		], 10, Po));
	}
}, cs = ["placeholder"], ls = ["id", "onUpdate:modelValue"], us = { value: "" }, ds = ["value"], fs = { value: 0 }, ps = ["value"], ms = { class: "check-wrap" }, hs = { class: "check-wrap" }, gs = {
	key: 0,
	id: "mineOnlyLabel",
	class: "check-wrap"
}, _s = {
	key: 1,
	id: "brokenOnlyLabel",
	class: "check-wrap"
}, vs = {
	key: 2,
	id: "reportedOnlyLabel",
	class: "check-wrap"
}, ys = { class: "results-head" }, bs = { id: "resultCount" }, xs = {
	key: 0,
	role: "alert"
}, Ss = {
	key: 1,
	role: "status"
}, Cs = ["aria-busy"], ws = { class: "load-more-wrap" }, Ts = {
	key: 2,
	id: "emptyState",
	class: "empty"
}, Es = {
	__name: "Catalogue",
	props: { onAction: Function },
	setup(c, { expose: l }) {
		let p = /* @__PURE__ */ hn({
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
		}), m = new URLSearchParams(location.search), h = /* @__PURE__ */ rn({
			term: m.get("q") || "",
			selectedLevel: m.get("level") || "",
			selectedLanguage: m.get("lang") || "",
			selectedArea: m.get("area") || "",
			selectedFormat: m.get("format") || "",
			selectedApplication: m.get("application") || "",
			minRating: Number(m.get("rating")) || 0,
			onlyFavorites: m.get("fav") === "1",
			onlySubmissions: m.get("submissions") === "1",
			onlyMine: m.get("mine") === "1",
			onlyBroken: !1,
			onlyReported: !1
		}), g = /* @__PURE__ */ W(48), _ = $(() => o(p.value.games, {
			...h,
			onlyMine: h.onlyMine && p.value.isTeacher
		}, p.value)), v = $(() => _.value.slice(0, g.value)), y = $(() => ({
			level: d(p.value.games),
			language: u(p.value.games),
			area: f(p.value.games, "area"),
			format: f(p.value.games, "format"),
			application: [...new Set(p.value.games.map(a).filter(Boolean))].sort()
		}));
		function b(e) {
			p.value = {
				...e,
				language: t()
			}, e.isAdmin || (h.onlyBroken = !1, h.onlyReported = !1);
		}
		function x() {
			let e = new URLSearchParams(), t = new URLSearchParams(location.search).get("ui_lang");
			[
				"es",
				"ca",
				"va",
				"en"
			].includes(t) && e.set("ui_lang", t);
			for (let [t, n] of Object.entries({
				q: h.term.trim(),
				level: h.selectedLevel,
				lang: h.selectedLanguage,
				area: h.selectedArea,
				format: h.selectedFormat,
				application: h.selectedApplication,
				rating: h.minRating || "",
				fav: h.onlyFavorites ? "1" : "",
				submissions: h.onlySubmissions ? "1" : "",
				mine: h.onlyMine ? "1" : ""
			})) n && e.set(t, n);
			let n = location.pathname + (e.size ? "?" + e : "") + location.hash;
			history.replaceState(null, "", n);
		}
		return ir(h, () => {
			g.value = 48, x();
		}), l({ setContext: b }), (t, a) => (Y(), X(J, null, [
			(Y(), Hi(_r, { to: "#catalogueFilters" }, [
				Z("label", null, [Z("span", null, R(G(n)("search_label")), 1), K(Z("input", {
					id: "searchInput",
					"onUpdate:modelValue": a[0] ||= (e) => h.term = e,
					type: "search",
					placeholder: G(n)("search_placeholder")
				}, null, 8, cs), [[go, h.term]])]),
				(Y(!0), X(J, null, q([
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
						id: "applicationFilter",
						field: "selectedApplication",
						options: "application",
						label: "application",
						format: (e) => e
					},
					{
						id: "formatFilter",
						field: "selectedFormat",
						options: "format",
						label: "format",
						format: (e) => e
					}
				], (e) => (Y(), X("label", { key: e.id }, [Z("span", null, R(G(n)(e.label + "_label")), 1), K(Z("select", {
					id: e.id,
					"onUpdate:modelValue": (t) => h[e.field] = t
				}, [Z("option", us, R(G(n)(e.label + "_all")), 1), (Y(!0), X(J, null, q(y.value[e.options], (t) => (Y(), X("option", {
					key: t,
					value: t
				}, R(e.format(t)), 9, ds))), 128))], 8, ls), [[bo, h[e.field]]])]))), 128)),
				Z("label", null, [Z("span", null, R(G(n)("rating_min_label")), 1), K(Z("select", {
					id: "ratingFilter",
					"onUpdate:modelValue": a[1] ||= (e) => h.minRating = e
				}, [Z("option", fs, R(G(n)("rating_all_filter")), 1), (Y(), X(J, null, q(5, (e) => Z("option", {
					key: e,
					value: e
				}, R(e) + "★" + R(e < 5 ? "+" : ""), 9, ps)), 64))], 512), [[
					bo,
					h.minRating,
					void 0,
					{ number: !0 }
				]])]),
				Z("label", ms, [K(Z("input", {
					id: "favoritesOnly",
					"onUpdate:modelValue": a[2] ||= (e) => h.onlyFavorites = e,
					type: "checkbox"
				}, null, 512), [[_o, h.onlyFavorites]]), Z("span", null, R(G(n)("favorites_only")), 1)]),
				Z("label", hs, [K(Z("input", {
					id: "submissionsOnly",
					"onUpdate:modelValue": a[3] ||= (e) => h.onlySubmissions = e,
					type: "checkbox"
				}, null, 512), [[_o, h.onlySubmissions]]), Z("span", null, R(G(n)("submissions_only")), 1)]),
				p.value.isTeacher ? (Y(), X("label", gs, [K(Z("input", {
					id: "mineOnly",
					"onUpdate:modelValue": a[4] ||= (e) => h.onlyMine = e,
					type: "checkbox"
				}, null, 512), [[_o, h.onlyMine]]), Z("span", null, R(G(n)("mine_only")), 1)])) : Q("", !0),
				p.value.isAdmin ? (Y(), X("label", _s, [K(Z("input", {
					id: "brokenOnly",
					"onUpdate:modelValue": a[5] ||= (e) => h.onlyBroken = e,
					type: "checkbox"
				}, null, 512), [[_o, h.onlyBroken]]), Z("span", null, R(G(n)("broken_only")), 1)])) : Q("", !0),
				p.value.isAdmin ? (Y(), X("label", vs, [K(Z("input", {
					id: "reportedOnly",
					"onUpdate:modelValue": a[6] ||= (e) => h.onlyReported = e,
					type: "checkbox"
				}, null, 512), [[_o, h.onlyReported]]), Z("span", null, R(G(n)("reported_only")), 1)])) : Q("", !0)
			])),
			Z("div", ys, [Z("h2", null, R(G(n)("section_title")), 1), Z("p", bs, R(G(n)("result_count", _.value.length, p.value.games.length)), 1)]),
			p.value.error ? (Y(), X("p", xs, R(G(n)("catalogue_load_error")), 1)) : Q("", !0),
			p.value.loading ? (Y(), X("p", Ss, R(G(n)("catalogue_loading")), 1)) : Q("", !0),
			Z("div", {
				id: "grid",
				class: "grid",
				"aria-live": "polite",
				"aria-busy": p.value.loading
			}, [(Y(!0), X(J, null, q(v.value, (e, t) => (Y(), Hi(ss, {
				key: p.value.epoch + ":" + G(s)(e) + ":" + t,
				game: e,
				context: p.value,
				"on-action": c.onAction
			}, null, 8, [
				"game",
				"context",
				"on-action"
			]))), 128))], 8, Cs),
			Z("div", ws, [_.value.length > v.value.length ? (Y(), X("button", {
				key: 0,
				id: "loadMoreBtn",
				class: "btn-load-more",
				type: "button",
				onClick: a[7] ||= (e) => g.value += 48
			}, R(G(n)("load_more", _.value.length - v.value.length)), 1)) : Q("", !0)]),
			!_.value.length && !p.value.loading ? (Y(), X("p", Ts, R(G(n)("empty")), 1)) : Q("", !0)
		], 64));
	}
}, Ds = {
	key: 0,
	id: "authPanel",
	class: "auth-panel",
	"aria-live": "polite"
}, Os = { class: "auth-actions" }, ks = ["aria-disabled", "href"], As = ["disabled"], js = ["disabled"], Ms = ["disabled"], Ns = ["disabled"], Ps = {
	key: 0,
	role: "alert"
}, Fs = {
	id: "studentDialogTitle",
	class: "submit-dialog-title"
}, Is = { class: "submit-fields" }, Ls = ["disabled"], Rs = ["disabled"], zs = ["role"], Bs = { class: "submit-actions" }, Vs = ["disabled"], Hs = {
	__name: "Access",
	props: {
		onSessionChange: Function,
		onPropose: Function,
		onPublishPackage: Function,
		onBusy: Function
	},
	setup(e, { expose: r }) {
		let i = e, a = /* @__PURE__ */ hn({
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
			(Y(), Hi(_r, { to: "#authMount" }, [a.value.backendMode === "remote" ? (Y(), X("div", Ds, [Z("div", Os, [
				!c.value && !o.value.central ? (Y(), X("a", {
					key: 0,
					id: "loginBtn",
					class: "btn-auth secondary",
					onClick: t[0] ||= (e) => {
						s.value && e.preventDefault();
					},
					"aria-disabled": s.value,
					href: o.value.logged_in ? "/api/auth/logout" : "/api/auth/login"
				}, R(v(o.value.logged_in ? "logout_btn" : "login_btn")), 9, ks)) : Q("", !0),
				!o.value.central && !o.value.student_logged_in ? (Y(), X("button", {
					key: 1,
					id: "studentLoginBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: te
				}, R(v("student_login_btn")), 9, As)) : o.value.central ? Q("", !0) : (Y(), X("button", {
					key: 2,
					id: "studentLogoutBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: ne
				}, R(v("student_logout_btn", o.value.student_code || "")), 9, js)),
				o.value.logged_in && !o.value.student_logged_in ? (Y(), X("button", {
					key: 3,
					id: "publishPackageBtn",
					class: "btn-auth",
					disabled: s.value || c.value,
					onClick: t[1] ||= (e) => i.onPublishPackage?.()
				}, R(v("package_btn")), 9, Ms)) : Q("", !0),
				Z("button", {
					id: "submitActivityBtn",
					class: "btn-auth secondary",
					disabled: s.value || c.value,
					onClick: t[2] ||= (e) => i.onPropose()
				}, R(v("submit_btn")), 9, Ns)
			]), l.value === "session_error" ? (Y(), X("p", Ps, R(v(l.value)), 1)) : Q("", !0)])) : Q("", !0)])),
			(Y(), Hi(_r, { to: "#prefsMount" }, [Z("p", {
				id: "personalPrefsNote",
				class: Fe(["personal-note", { remote: a.value.backendMode === "remote" }])
			}, R(v(a.value.backendMode === "remote" ? "personal_prefs_note_remote" : "personal_prefs_note_local")), 3)])),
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
			}, [Z("h2", Fs, R(v("student_dialog_title")), 1), Z("form", {
				id: "studentForm",
				onSubmit: Do(T, ["prevent"])
			}, [
				Z("div", Is, [Z("label", null, [Z("span", null, R(v("student_code_label")), 1), K(Z("input", {
					ref_key: "codeInput",
					ref: f,
					id: "studentCode",
					"onUpdate:modelValue": t[3] ||= (e) => p.value = e,
					type: "text",
					required: "",
					autocomplete: "off",
					maxlength: "12",
					disabled: s.value
				}, null, 8, Ls), [[go, p.value]])]), Z("label", null, [Z("span", null, R(v("student_pin_label")), 1), K(Z("input", {
					id: "studentPin",
					"onUpdate:modelValue": t[4] ||= (e) => h.value = e,
					type: "password",
					required: "",
					inputmode: "numeric",
					autocomplete: "off",
					disabled: s.value
				}, null, 8, Rs), [[go, h.value]])])]),
				l.value ? (Y(), X("p", {
					key: 0,
					id: "studentFeedback",
					class: Fe(["submit-feedback", { error: u.value }]),
					role: u.value ? "alert" : "status"
				}, R(v(l.value)), 11, zs)) : Q("", !0),
				Z("div", Bs, [Z("button", {
					id: "studentCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: x
				}, R(v("submit_cancel")), 1), Z("button", {
					id: "studentSendBtn",
					class: "btn-auth",
					disabled: s.value
				}, R(v("student_send")), 9, Vs)])
			], 32)], 544)
		], 64));
	}
}, Us = {
	id: "submitDialogTitle",
	class: "submit-dialog-title"
}, Ws = ["disabled"], Gs = ["value"], Ks = ["value"], qs = ["role"], Js = { class: "submit-actions" }, Ys = ["disabled"], Xs = {
	__name: "Proposal",
	props: { onSubmitted: Function },
	setup(i, { expose: a }) {
		let o = i, s = /* @__PURE__ */ hn({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), c = /* @__PURE__ */ W(), l = /* @__PURE__ */ W(), d = /* @__PURE__ */ W(!1), p = /* @__PURE__ */ W(!1), h = /* @__PURE__ */ W(""), g = /* @__PURE__ */ W(!1), _ = /* @__PURE__ */ rn({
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
		function O() {
			y = !0;
		}
		return Pr(() => {
			window.addEventListener("pagehide", D), window.addEventListener("pageshow", O);
		}), Fr(() => {
			D(), window.removeEventListener("pagehide", D), window.removeEventListener("pageshow", O);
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
		}, [Z("h2", Us, R(S("submit_dialog_title")), 1), Z("form", {
			id: "submitForm",
			onSubmit: Do(E, ["prevent"])
		}, [
			Z("fieldset", {
				class: "submit-fields",
				disabled: d.value || p.value
			}, [
				Z("label", null, [Z("span", null, R(S("submit_field_title")), 1), K(Z("input", {
					ref_key: "titleInput",
					ref: l,
					id: "submitTitle",
					"onUpdate:modelValue": n[0] ||= (e) => _.title = e,
					required: "",
					autocomplete: "off"
				}, null, 512), [[go, _.title]])]),
				Z("label", null, [Z("span", null, R(S("submit_field_url")), 1), K(Z("input", {
					id: "submitUrl",
					"onUpdate:modelValue": n[1] ||= (e) => _.url = e,
					type: "url",
					required: "",
					autocomplete: "off"
				}, null, 512), [[go, _.url]])]),
				Z("label", null, [Z("span", null, R(S("area_label")), 1), K(Z("select", {
					id: "submitArea",
					"onUpdate:modelValue": n[2] ||= (e) => _.area = e
				}, [n[7] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(b.value, (t) => (Y(), X("option", {
					key: t,
					value: t
				}, R(G(e)(t)), 9, Gs))), 128))], 512), [[bo, _.area]])]),
				Z("label", null, [Z("span", null, R(S("language_label")), 1), K(Z("select", {
					id: "submitLanguage",
					"onUpdate:modelValue": n[3] ||= (e) => _.language = e
				}, [n[8] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(x.value, (e) => (Y(), X("option", {
					key: e,
					value: e
				}, R(G(r)(e)), 9, Ks))), 128))], 512), [[bo, _.language]])]),
				Z("label", null, [Z("span", null, R(S("submit_field_notes")), 1), K(Z("textarea", {
					id: "submitNotes",
					"onUpdate:modelValue": n[4] ||= (e) => _.notes = e,
					rows: "3"
				}, null, 512), [[go, _.notes]])]),
				Z("label", null, [Z("span", null, R(S("submit_field_name")), 1), K(Z("input", {
					id: "submitName",
					"onUpdate:modelValue": n[5] ||= (e) => _.name = e,
					autocomplete: "off"
				}, null, 512), [[go, _.name]])])
			], 8, Ws),
			h.value ? (Y(), X("p", {
				key: 0,
				id: "submitFeedback",
				class: Fe(["submit-feedback", {
					error: g.value,
					ok: p.value
				}]),
				role: g.value ? "alert" : "status"
			}, R(S(h.value)), 11, qs)) : Q("", !0),
			Z("div", Js, [Z("button", {
				id: "submitCancelBtn",
				type: "button",
				class: "btn-auth secondary",
				onClick: te
			}, R(S(p.value ? "dialog_close" : "submit_cancel")), 1), Z("button", {
				id: "submitSendBtn",
				class: "btn-auth",
				disabled: d.value || p.value
			}, R(S("submit_send")), 9, Ys)])
		], 32)], 544));
	}
}, Zs = ["aria-busy"], Qs = { id: "sourcesTitle" }, $s = ["disabled"], ec = {
	key: 0,
	role: "status"
}, tc = {
	key: 1,
	role: "alert"
}, nc = {
	key: 2,
	role: "status"
}, rc = {
	id: "sourcesList",
	class: "sources-list"
}, ic = {
	__name: "Sources",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ hn({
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
			Z("h2", Qs, R(d("sources_title")), 1),
			Z("button", {
				id: "sourcesRefresh",
				class: "btn-auth secondary",
				disabled: o.value,
				onClick: p
			}, R(d("sources_refresh")), 9, $s),
			o.value ? (Y(), X("p", ec, R(d("sources_loading")), 1)) : s.value ? (Y(), X("p", tc, R(d("sources_error")), 1)) : a.value.length ? Q("", !0) : (Y(), X("p", nc, R(d("sources_empty")), 1)),
			Z("div", rc, [(Y(!0), X(J, null, q(a.value, (e, t) => (Y(), X("div", {
				key: e.provider + ":" + t,
				class: "source-row"
			}, [
				Z("strong", null, R(e.provider), 1),
				Z("span", null, R(d("sources_summary", e.resources ?? 0, e.last_sync?.status || "—", f(e.last_sync?.finished_at))), 1),
				Z("span", null, R(d("sources_counts", e.last_sync?.fetched ?? "—", e.last_sync?.created ?? "—", e.last_sync?.updated ?? "—", e.last_sync?.errors ?? "—")), 1)
			]))), 128))])
		], 8, Zs)) : Q("", !0);
	}
}, ac = ["aria-busy"], oc = { class: "review-toolbar" }, sc = ["aria-label"], cc = { value: "pending" }, lc = { value: "approved" }, uc = { value: "returned" }, dc = ["disabled"], fc = {
	key: 0,
	role: "status"
}, pc = {
	key: 1,
	role: "alert"
}, mc = {
	key: 2,
	role: "status"
}, hc = {
	key: 3,
	role: "status"
}, gc = { class: "sources-list" }, _c = { class: "review-actions" }, vc = ["href"], yc = ["disabled", "onClick"], bc = ["onUpdate:modelValue", "placeholder"], xc = ["disabled", "onClick"], Sc = {
	key: 0,
	class: "review-feedback",
	role: "alert"
}, Cc = {
	__name: "Reviews",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ hn({
			isAdmin: !1,
			backendMode: "local",
			epoch: -1,
			language: t()
		}), a = /* @__PURE__ */ W("pending"), o = /* @__PURE__ */ W([]), s = /* @__PURE__ */ W(!1), c = /* @__PURE__ */ W(!1), l = /* @__PURE__ */ W(""), u = /* @__PURE__ */ W({}), d = /* @__PURE__ */ W(""), f = /* @__PURE__ */ W(!0), p = 0;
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
			Z("h2", null, R(g("reviews_title")), 1),
			Z("div", oc, [K(Z("select", {
				"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
				"aria-label": g("reviews_status"),
				onChange: _
			}, [
				Z("option", cc, R(g("reviews_pending")), 1),
				Z("option", lc, R(g("reviews_approved")), 1),
				Z("option", uc, R(g("reviews_returned")), 1)
			], 40, sc), [[bo, a.value]]), Z("button", {
				class: "btn-auth secondary",
				disabled: s.value,
				onClick: _
			}, R(g("sources_refresh")), 9, dc)]),
			s.value ? (Y(), X("p", fc, R(g("reviews_loading")), 1)) : c.value ? (Y(), X("p", pc, R(g("reviews_error")), 1)) : o.value.length ? Q("", !0) : (Y(), X("p", mc, R(g("reviews_empty")), 1)),
			l.value ? (Y(), X("p", hc, R(l.value), 1)) : Q("", !0),
			Z("div", gc, [(Y(!0), X(J, null, q(o.value, (e) => (Y(), X("article", {
				key: e.id,
				class: "source-row review-row"
			}, [
				Z("strong", null, R(e.title), 1),
				Z("span", null, R(e.author) + " · " + R(e.license) + " · " + R(e.template) + " · r" + R(e.revision), 1),
				Z("span", null, [Zi(R(g("reviews_status")) + ": " + R(e.status), 1), e.feedback ? (Y(), X(J, { key: 0 }, [Zi(" · " + R(e.feedback), 1)], 64)) : Q("", !0)]),
				Z("div", _c, [Z("a", {
					class: "btn-auth secondary",
					href: "/api/admin/educrea/reviews/" + encodeURIComponent(e.id) + "/preview",
					target: "_blank",
					rel: "noopener"
				}, R(g("reviews_preview")), 9, vc), e.status === "pending" ? (Y(), X(J, { key: 0 }, [
					Z("button", {
						class: "btn-auth",
						type: "button",
						disabled: d.value === e.id,
						onClick: (t) => v(e, "approve")
					}, R(g("reviews_approve")), 9, yc),
					K(Z("input", {
						"onUpdate:modelValue": (t) => u.value[e.id] = t,
						placeholder: g("reviews_feedback"),
						maxlength: "1000"
					}, null, 8, bc), [[go, u.value[e.id]]]),
					Z("button", {
						class: "btn-auth secondary",
						type: "button",
						disabled: d.value === e.id,
						onClick: (t) => v(e, "return")
					}, R(g("reviews_return")), 9, xc)
				], 64)) : Q("", !0)]),
				e.feedbackRequired ? (Y(), X("p", Sc, R(g("reviews_feedback_required")), 1)) : Q("", !0)
			]))), 128))])
		], 8, ac)) : Q("", !0);
	}
}, wc = {
	id: "packageDialogTitle",
	class: "submit-dialog-title"
}, Tc = { class: "package-intro" }, Ec = ["disabled"], Dc = ["accept"], Oc = {
	id: "packageGuide",
	class: "package-guide"
}, kc = { class: "package-guide-subtitle" }, Ac = ["value"], jc = ["value"], Mc = ["value"], Nc = { class: "package-licenses" }, Pc = ["value", "onUpdate:modelValue"], Fc = { class: "package-confirm" }, Ic = ["role"], Lc = { class: "submit-actions" }, Rc = ["disabled"], zc = {
	class: "package-mine",
	"aria-labelledby": "packageMineTitle"
}, Bc = { id: "packageMineTitle" }, Vc = { key: 0 }, Hc = {
	key: 1,
	id: "packageMineEmpty"
}, Uc = {
	key: 2,
	id: "packageMineList"
}, Wc = { class: "package-mine-title" }, Gc = { class: "tag format" }, Kc = { class: "package-mine-size" }, qc = { class: "package-mine-actions" }, Jc = ["disabled", "onClick"], Yc = ["disabled", "onClick"], Xc = ["disabled", "onClick"], Zc = ["accept"], Qc = {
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
		]), h = /* @__PURE__ */ hn({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), g = /* @__PURE__ */ W(), b = /* @__PURE__ */ W(), ee = /* @__PURE__ */ W(), C = /* @__PURE__ */ W(!1), w = /* @__PURE__ */ W(""), T = /* @__PURE__ */ W(!1), E = /* @__PURE__ */ W([]), D = /* @__PURE__ */ W(!1), O = /* @__PURE__ */ W(""), k = /* @__PURE__ */ rn({
			title: "",
			description: "",
			area: "",
			stage: "",
			language: "",
			license: "CC BY-SA",
			author: "",
			confirm: !1
		}), re = /* @__PURE__ */ hn(null), A = 0, ie = !0, ae = $(() => f(h.value.games, "area")), oe = $(() => u(h.value.games)), se = v.join(",");
		function j(e, ...t) {
			return h.value.language, n(e, ...t);
		}
		function M(e) {
			return e >= 1048576 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
		}
		function N(e) {
			return p.has(e?.code) ? e.code : e?.status === 401 ? "package_error_session" : "package_error";
		}
		function ce(e) {
			if (!e) return "package_error_no_file";
			let t = e.name.toLowerCase();
			return v.some((e) => t.endsWith(e)) ? e.size > y ? "package_too_large" : e.size ? "" : "package_empty" : "package_extension_not_allowed";
		}
		function le() {
			Object.assign(k, {
				title: "",
				description: "",
				area: "",
				stage: "",
				language: "",
				license: "CC BY-SA",
				author: "",
				confirm: !1
			}), re.value = null, b.value && (b.value.value = ""), w.value = "", T.value = !1;
		}
		function P() {
			++A, g.value?.close(), le(), O.value = "";
		}
		function F(e) {
			(e.epoch !== h.value.epoch || e.backendMode !== h.value.backendMode) && P(), h.value = {
				...e,
				language: t()
			};
		}
		async function I() {
			let e = A;
			D.value = !0;
			try {
				let t = await S();
				e === A && (E.value = t);
			} catch {
				e === A && (E.value = []);
			} finally {
				e === A && (D.value = !1);
			}
		}
		async function L() {
			ie && h.value.backendMode === "remote" && h.value.epoch === m.preferenceEpoch && !C.value && (le(), ++A, g.value.showModal(), I(), await zn(), b.value?.focus());
		}
		function ue(e) {
			re.value = e.target.files?.[0] || null;
			let t = re.value ? ce(re.value) : "";
			w.value = t, T.value = !!t;
		}
		async function de() {
			try {
				await s.onChanged?.();
			} catch {}
		}
		async function fe() {
			if (C.value || !ie) return;
			let e = ce(re.value) || (k.confirm ? "" : "package_error_confirm");
			if (e) {
				w.value = e, T.value = !0;
				return;
			}
			let t = A;
			C.value = !0, T.value = !1, w.value = "package_uploading";
			try {
				if (await ne(re.value, {
					Title: k.title,
					Description: k.description,
					Subject: k.area,
					Stage: k.stage,
					Language: k.language,
					License: k.license,
					Author: k.author
				}), t !== A) return;
				le(), w.value = "package_published", await Promise.all([I(), de()]);
			} catch (e) {
				t === A && (w.value = N(e), T.value = !0);
			} finally {
				C.value = !1;
			}
		}
		function pe(e) {
			C.value || (O.value = e, ee.value.value = "", ee.value.click());
		}
		async function me(e) {
			let t = e.target.files?.[0], n = O.value;
			if (!t || !n) return;
			let r = ce(t);
			if (r) {
				w.value = r, T.value = !0;
				return;
			}
			let i = A;
			C.value = !0, T.value = !1, w.value = "package_uploading";
			try {
				if (await te(n, t), i !== A) return;
				w.value = "package_replaced", await Promise.all([I(), de()]);
			} catch (e) {
				i === A && (w.value = N(e), T.value = !0);
			} finally {
				C.value = !1, O.value = "";
			}
		}
		async function he(e) {
			if (C.value || !window.confirm(j("package_delete_confirm", e.title))) return;
			let t = A;
			C.value = !0, T.value = !1, w.value = "";
			try {
				if (await x(e.package_id), t !== A) return;
				w.value = "package_deleted", await Promise.all([I(), de()]);
			} catch (e) {
				t === A && (w.value = N(e), T.value = !0);
			} finally {
				C.value = !1;
			}
		}
		function ge(e) {
			_(e.play_url, e.title);
		}
		function _e() {
			ie = !1, P();
		}
		function ve() {
			ie = !0;
		}
		return Pr(() => {
			window.addEventListener("pagehide", _e), window.addEventListener("pageshow", ve);
		}), Fr(() => {
			_e(), window.removeEventListener("pagehide", _e), window.removeEventListener("pageshow", ve);
		}), o({
			setContext: F,
			open: L
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: g,
			id: "packageDialog",
			class: "submit-dialog package-dialog",
			"aria-labelledby": "packageDialogTitle",
			onCancel: n[7] ||= (e) => {
				e.target === g.value && P();
			},
			onClick: n[8] ||= (e) => {
				e.target === g.value && P();
			}
		}, [
			Z("h2", wc, R(j("package_dialog_title")), 1),
			Z("p", Tc, R(j("package_intro")), 1),
			Z("form", {
				id: "packageForm",
				onSubmit: Do(fe, ["prevent"])
			}, [
				Z("fieldset", {
					class: "submit-fields",
					disabled: C.value
				}, [
					Z("label", null, [
						Z("span", null, R(j("package_field_file")), 1),
						Z("input", {
							ref_key: "fileInput",
							ref: b,
							id: "packageFile",
							type: "file",
							accept: G(se),
							required: "",
							onChange: ue
						}, null, 40, Dc),
						Z("small", null, R(j("package_field_file_help")), 1)
					]),
					Z("details", Oc, [
						Z("summary", null, R(j("package_guide_title")), 1),
						Z("dl", null, [(Y(), X(J, null, q([
							"html",
							"zip",
							"scorm",
							"elpx",
							"h5p"
						], (e) => (Y(), X(J, { key: e }, [Z("dt", null, R(j("package_guide_" + e + "_name")), 1), Z("dd", null, R(j("package_guide_" + e)), 1)], 64))), 64))]),
						Z("p", kc, R(j("package_guide_tips_title")), 1),
						Z("ul", null, [(Y(), X(J, null, q([
							"index",
							"paths",
							"case",
							"browser",
							"external",
							"limits"
						], (e) => Z("li", { key: e }, R(j("package_guide_tip_" + e)), 1)), 64))])
					]),
					Z("label", null, [
						Z("span", null, R(j("package_field_title")), 1),
						K(Z("input", {
							id: "packageTitle",
							"onUpdate:modelValue": n[0] ||= (e) => k.title = e,
							maxlength: "200"
						}, null, 512), [[go, k.title]]),
						Z("small", null, R(j("package_field_title_help")), 1)
					]),
					Z("label", null, [Z("span", null, R(j("package_field_description")), 1), K(Z("textarea", {
						id: "packageDescription",
						"onUpdate:modelValue": n[1] ||= (e) => k.description = e,
						rows: "3",
						maxlength: "2000"
					}, null, 512), [[go, k.description]])]),
					Z("label", null, [Z("span", null, R(j("area_label")), 1), K(Z("select", {
						id: "packageArea",
						"onUpdate:modelValue": n[2] ||= (e) => k.area = e
					}, [n[9] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(ae.value, (t) => (Y(), X("option", {
						key: t,
						value: t
					}, R(G(e)(t)), 9, Ac))), 128))], 512), [[bo, k.area]])]),
					Z("label", null, [Z("span", null, R(j("level_label")), 1), K(Z("select", {
						id: "packageStage",
						"onUpdate:modelValue": n[3] ||= (e) => k.stage = e
					}, [n[10] ||= Z("option", { value: "" }, "—", -1), (Y(), X(J, null, q(c, (e) => Z("option", {
						key: e,
						value: e
					}, R(G(i)(e)), 9, jc)), 64))], 512), [[bo, k.stage]])]),
					Z("label", null, [Z("span", null, R(j("language_label")), 1), K(Z("select", {
						id: "packageLanguage",
						"onUpdate:modelValue": n[4] ||= (e) => k.language = e
					}, [n[11] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, q(oe.value, (e) => (Y(), X("option", {
						key: e,
						value: e
					}, R(G(r)(e)), 9, Mc))), 128))], 512), [[bo, k.language]])]),
					Z("fieldset", Nc, [Z("legend", null, R(j("package_field_license")), 1), (Y(), X(J, null, q(l, (e) => Z("label", {
						key: e,
						class: "package-license"
					}, [K(Z("input", {
						type: "radio",
						name: "packageLicense",
						value: e,
						"onUpdate:modelValue": (e) => k.license = e
					}, null, 8, Pc), [[yo, k.license]]), Z("span", null, [Z("strong", null, R(e), 1), Zi(" — " + R(j(d[e])), 1)])])), 64))]),
					Z("label", null, [
						Z("span", null, R(j("package_field_author")), 1),
						K(Z("input", {
							id: "packageAuthor",
							"onUpdate:modelValue": n[5] ||= (e) => k.author = e,
							maxlength: "120"
						}, null, 512), [[go, k.author]]),
						Z("small", null, R(j("package_field_author_help")), 1)
					]),
					Z("label", Fc, [K(Z("input", {
						id: "packageConfirm",
						type: "checkbox",
						"onUpdate:modelValue": n[6] ||= (e) => k.confirm = e
					}, null, 512), [[_o, k.confirm]]), Z("span", null, R(j("package_confirm")), 1)])
				], 8, Ec),
				w.value ? (Y(), X("p", {
					key: 0,
					id: "packageFeedback",
					class: Fe(["submit-feedback", {
						error: T.value,
						ok: !T.value && w.value !== "package_uploading"
					}]),
					role: T.value ? "alert" : "status"
				}, R(j(w.value)), 11, Ic)) : Q("", !0),
				Z("div", Lc, [Z("button", {
					id: "packageCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: P
				}, R(j("dialog_close")), 1), Z("button", {
					id: "packageSendBtn",
					class: "btn-auth",
					disabled: C.value
				}, R(j("package_send")), 9, Rc)])
			], 32),
			Z("section", zc, [
				Z("h3", Bc, R(j("package_mine_title")), 1),
				D.value && !E.value.length ? (Y(), X("p", Vc, R(j("catalogue_loading")), 1)) : E.value.length ? (Y(), X("ul", Uc, [(Y(!0), X(J, null, q(E.value, (e) => (Y(), X("li", { key: e.package_id }, [
					Z("span", Wc, R(e.title), 1),
					Z("span", Gc, R((e.format || "").toUpperCase()), 1),
					Z("span", Kc, R(M(e.metadata_json?.size || 0)), 1),
					Z("span", qc, [
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => ge(e)
						}, R(j("package_open")), 9, Jc),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => pe(e.package_id)
						}, R(j("package_replace")), 9, Yc),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: C.value,
							onClick: (t) => he(e)
						}, R(j("package_delete")), 9, Xc)
					])
				]))), 128))])) : (Y(), X("p", Hc, R(j("package_mine_empty")), 1)),
				Z("input", {
					ref_key: "replaceInput",
					ref: ee,
					id: "packageReplaceFile",
					type: "file",
					accept: G(se),
					hidden: "",
					onChange: me
				}, null, 40, Zc)
			])
		], 544));
	}
};
// src/catalogue/main.js
function $c(e, t) {
	return jo(Es, t).mount(e);
}
function el(e, t) {
	return jo(Hs, t).mount(e);
}
function tl(e, t) {
	return jo(Xs, t).mount(e);
}
function nl(e, t) {
	return jo(ic, t).mount(e);
}
function rl(e, t) {
	return jo(Cc, t).mount(e);
}
function il(e, t) {
	return jo(Qc, t).mount(e);
}
export { el as mountAccess, $c as mountCatalogue, il as mountPackageUpload, tl as mountProposal, rl as mountReviews, nl as mountSources };
