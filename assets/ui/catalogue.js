import { areaLabel as e, getLang as t, i18n as n, languageLabel as r, levelLabel as i } from "/scripts/i18n.js";
import { applicationLabel as a, computeFilteredGames as o, gameKey as s, gameLanguageText as c, normalizeUrl as l, uniqueLanguageValues as u, uniqueLevelValues as d, uniqueValues as f } from "/scripts/filters.js";
import { DEFAULT_GAME_IMAGE as p, state as m } from "/scripts/state.js";
import { openFlashDialog as h } from "/scripts/flash.js";
import { openJClicDialog as g } from "/scripts/jclic.js";
import { openIframeDialog as _ } from "/scripts/external.js";
import { PACKAGE_EXTENSIONS as v, PACKAGE_MAX_BYTES as y, authMe as b, deletePackage as ee, listMyPackages as x, loadSources as te, replacePackageFile as ne, studentLogin as S, studentLogout as C, submitActivity as re, uploadPackage as ie } from "/scripts/api.js";
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function w(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var T = {}, ae = [], E = () => {}, D = () => !1, O = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), k = (e) => e.startsWith("onUpdate:"), A = Object.assign, j = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, oe = Object.prototype.hasOwnProperty, M = (e, t) => oe.call(e, t), N = Array.isArray, P = (e) => de(e) === "[object Map]", F = (e) => de(e) === "[object Set]", se = (e) => de(e) === "[object Date]", I = (e) => typeof e == "function", L = (e) => typeof e == "string", ce = (e) => typeof e == "symbol", R = (e) => typeof e == "object" && !!e, le = (e) => (R(e) || I(e)) && I(e.then) && I(e.catch), ue = Object.prototype.toString, de = (e) => ue.call(e), fe = (e) => de(e).slice(8, -1), pe = (e) => de(e) === "[object Object]", me = (e) => L(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, he = /* @__PURE__ */ w(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ge = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, _e = /-\w/g, ve = ge((e) => e.replace(_e, (e) => e.slice(1).toUpperCase())), ye = /\B([A-Z])/g, be = ge((e) => e.replace(ye, "-$1").toLowerCase()), xe = ge((e) => e.charAt(0).toUpperCase() + e.slice(1)), Se = ge((e) => e ? `on${xe(e)}` : ""), Ce = (e, t) => !Object.is(e, t), we = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Te = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Ee = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, De, Oe = () => De ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ke(e) {
	if (N(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = L(r) ? Ne(r) : ke(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (L(e) || R(e)) return e;
}
var Ae = /;(?![^(]*\))/g, je = /:([^]+)/, Me = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ne(e) {
	let t = {};
	return e.replace(Me, (e) => e.startsWith("/*") ? "" : e).split(Ae).forEach((e) => {
		if (e) {
			let n = e.split(je);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Pe(e) {
	let t = "";
	if (L(e)) t = e;
	else if (N(e)) for (let n = 0; n < e.length; n++) {
		let r = Pe(e[n]);
		r && (t += r + " ");
	}
	else if (R(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Fe = /* @__PURE__ */ w("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function Ie(e) {
	return !!e || e === "";
}
function Le(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ve(e[i], t[i], n);
	return r;
}
function Re(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ve(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ze(e, t, n) {
	let r = P(e), i = P(t);
	if (r || i || (r = F(e), i = F(t), r || i)) return r && i ? Re(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Ve(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Be(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ve(e, t, n) {
	if (e === t) return !0;
	let r = se(e), i = se(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = ce(e), i = ce(t), r || i ? e === t : (r = N(e), i = N(t), r || i ? r && i ? Be(e, t, n, Le) : !1 : (r = R(e), i = R(t), r || i ? !r || !i ? !1 : Be(e, t, n, ze) : String(e) === String(t))));
}
function He(e, t) {
	return e.findIndex((e) => Ve(e, t));
}
var Ue = (e) => !!(e && e.__v_isRef === !0), z = (e) => L(e) ? e : e == null ? "" : N(e) || R(e) && (e.toString === ue || !I(e.toString)) ? Ue(e) ? z(e.value) : JSON.stringify(e, We, 2) : String(e), We = (e, t) => Ue(t) ? We(e, t.value) : P(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ge(t, r) + " =>"] = n, e), {}) } : F(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ge(e)) } : ce(t) ? Ge(t) : R(t) && !N(t) && !pe(t) ? String(t) : t, Ge = (e, t = "") => ce(e) ? `Symbol(${e.description ?? t})` : e, B, Ke = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && B && (B.active ? (this.parent = B, this.index = (B.scopes || (B.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = B;
			try {
				return B = this, e();
			} finally {
				B = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = B, B = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (B === this) B = this.prevScope;
			else {
				let e = B;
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
function qe() {
	return B;
}
var V, Je = /* @__PURE__ */ new WeakSet(), Ye = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, B && (B.active ? B.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Je.has(this) && (Je.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || $e(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, ft(this), nt(this);
		let e = V, t = ct;
		V = this, ct = !0;
		try {
			return this.fn();
		} finally {
			rt(this), V = e, ct = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ot(e);
			this.deps = this.depsTail = void 0, ft(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Je.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		it(this) && this.run();
	}
	get dirty() {
		return it(this);
	}
}, Xe = 0, Ze, Qe;
function $e(e, t = !1) {
	e.flags |= 8, t ? (e.next = Qe, Qe = e) : (e.next = Ze, Ze = e);
}
function et() {
	Xe++;
}
function tt() {
	if (--Xe > 0) return;
	if (Qe) {
		let e = Qe;
		for (Qe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ze;) {
		let t = Ze;
		for (Ze = void 0; t;) {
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
function nt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ot(r), st(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function it(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (at(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function at(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pt) || (e.globalVersion = pt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !it(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = V, r = ct;
	V = e, ct = !0;
	try {
		nt(e);
		let n = e.fn(e._value);
		(t.version === 0 || Ce(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		V = n, ct = r, rt(e), e.flags &= -3;
	}
}
function ot(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ot(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function st(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ct = !0, lt = [];
function ut() {
	lt.push(ct), ct = !1;
}
function dt() {
	let e = lt.pop();
	ct = e === void 0 || e;
}
function ft(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = V;
		V = void 0;
		try {
			t();
		} finally {
			V = e;
		}
	}
}
var pt = 0, mt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ht = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!V || !ct || V === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== V) t = this.activeLink = new mt(V, this), V.deps ? (t.prevDep = V.depsTail, V.depsTail.nextDep = t, V.depsTail = t) : V.deps = V.depsTail = t, gt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = V.depsTail, t.nextDep = void 0, V.depsTail.nextDep = t, V.depsTail = t, V.deps === t && (V.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, pt++, this.notify(e);
	}
	notify(e) {
		et();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			tt();
		}
	}
};
function gt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) gt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var _t = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ Symbol(""), yt = /* @__PURE__ */ Symbol(""), bt = /* @__PURE__ */ Symbol("");
function H(e, t, n) {
	if (ct && V) {
		let t = _t.get(e);
		t || _t.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ht()), r.map = t, r.key = n), r.track();
	}
}
function xt(e, t, n, r, i, a) {
	let o = _t.get(e);
	if (!o) {
		pt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (et(), t === "clear") o.forEach(s);
	else {
		let i = N(e), a = i && me(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === bt || !ce(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(bt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(vt)), P(e) && s(o.get(yt)));
				break;
			case "delete":
				i || (s(o.get(vt)), P(e) && s(o.get(yt)));
				break;
			case "set": P(e) && s(o.get(vt));
		}
	}
	tt();
}
function St(e) {
	let t = /* @__PURE__ */ U(e);
	return t === e || (H(t, "iterate", bt), /* @__PURE__ */ ln(e)) ? t : /* @__PURE__ */ cn(e) ? /* @__PURE__ */ sn(e) ? t.map((e) => pn(fn(e))) : t.map(pn) : t.map(fn);
}
function Ct(e) {
	return H(e = /* @__PURE__ */ U(e), "iterate", bt), e;
}
function wt(e, t) {
	return /* @__PURE__ */ cn(e) ? pn(/* @__PURE__ */ sn(e) ? fn(t) : t) : fn(t);
}
var Tt = {
	__proto__: null,
	[Symbol.iterator]() {
		return Et(this, Symbol.iterator, (e) => wt(this, e));
	},
	concat(...e) {
		return St(this).concat(...e.map((e) => N(e) ? St(e) : e));
	},
	entries() {
		return Et(this, "entries", (e) => (e[1] = wt(this, e[1]), e));
	},
	every(e, t) {
		return kt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return kt(this, "filter", e, t, (e) => e.map((e) => wt(this, e)), arguments);
	},
	find(e, t) {
		return kt(this, "find", e, t, (e) => wt(this, e), arguments);
	},
	findIndex(e, t) {
		return kt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return kt(this, "findLast", e, t, (e) => wt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return kt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return kt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return jt(this, "includes", e);
	},
	indexOf(...e) {
		return jt(this, "indexOf", e);
	},
	join(e) {
		return St(this).join(e);
	},
	lastIndexOf(...e) {
		return jt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return kt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Mt(this, "pop");
	},
	push(...e) {
		return Mt(this, "push", e);
	},
	reduce(e, ...t) {
		return At(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return At(this, "reduceRight", e, t);
	},
	shift() {
		return Mt(this, "shift");
	},
	some(e, t) {
		return kt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Mt(this, "splice", e);
	},
	toReversed() {
		return St(this).toReversed();
	},
	toSorted(e) {
		return St(this).toSorted(e);
	},
	toSpliced(...e) {
		return St(this).toSpliced(...e);
	},
	unshift(...e) {
		return Mt(this, "unshift", e);
	},
	values() {
		return Et(this, "values", (e) => wt(this, e));
	}
};
function Et(e, t, n) {
	let r = Ct(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ ln(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Dt(a.next(), n), i !== Ot[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Dt(a._next(), n);
	}
	return a;
}
function Dt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Ot = Array.prototype;
function kt(e, t, n, r, i, a) {
	let o = Ct(e), s = o !== e && !/* @__PURE__ */ ln(e), c = o[t];
	if (c !== Ot[t]) {
		let t = c.apply(e, a);
		return s ? fn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, wt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function At(e, t, n, r) {
	let i = Ct(e), a = i !== e && !/* @__PURE__ */ ln(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = wt(e, t)), n.call(this, t, wt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? wt(e, c) : c;
}
function jt(e, t, n) {
	let r = /* @__PURE__ */ U(e);
	H(r, "iterate", bt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ un(n[0]) ? (n[0] = /* @__PURE__ */ U(n[0]), r[t](...n)) : i;
}
function Mt(e, t, n = []) {
	ut(), et();
	let r = (/* @__PURE__ */ U(e))[t].apply(e, n);
	return tt(), dt(), r;
}
var Nt = /* @__PURE__ */ w("__proto__,__v_isRef,__isVue"), Pt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ce));
function Ft(e) {
	ce(e) || (e = String(e));
	let t = /* @__PURE__ */ U(this);
	return H(t, "has", e), t.hasOwnProperty(e);
}
var It = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? en : $t : i ? Qt : Zt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = N(e);
		if (!r) {
			let e;
			if (a && (e = Tt[t])) return e;
			if (t === "hasOwnProperty") return Ft;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ W(e) ? e : n);
		if ((ce(t) ? Pt.has(t) : Nt(t)) || (r || H(e, "get", t), i)) return o;
		if (/* @__PURE__ */ W(o)) {
			let e = a && me(t) ? o : o.value;
			return r && R(e) ? /* @__PURE__ */ an(e) : e;
		}
		return R(o) ? r ? /* @__PURE__ */ an(o) : /* @__PURE__ */ nn(o) : o;
	}
}, Lt = class extends It {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = N(e) && me(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ cn(i);
			if (!/* @__PURE__ */ ln(n) && !/* @__PURE__ */ cn(n) && (i = /* @__PURE__ */ U(i), n = /* @__PURE__ */ U(n)), !a && /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : M(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ W(e) ? e : r);
		return e === /* @__PURE__ */ U(r) && s && (o ? Ce(n, i) && xt(e, "set", t, n, i) : xt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = M(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && xt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return ce(t) && Pt.has(t) || H(e, "has", t), n;
	}
	ownKeys(e) {
		return H(e, "iterate", N(e) ? "length" : vt), Reflect.ownKeys(e);
	}
}, Rt = class extends It {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, zt = /* @__PURE__ */ new Lt(), Bt = /* @__PURE__ */ new Rt(), Vt = /* @__PURE__ */ new Lt(!0), Ht = (e) => e, Ut = (e) => Reflect.getPrototypeOf(e);
function Wt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ U(i), o = P(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Ht : t ? pn : fn;
		return !t && H(a, "iterate", c ? yt : vt), A(Object.create(l), { next() {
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
function Gt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Kt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ U(r), a = /* @__PURE__ */ U(n);
			e || (Ce(n, a) && H(i, "get", n), H(i, "get", a));
			let { has: o } = Ut(i), s = t ? Ht : e ? pn : fn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && H(/* @__PURE__ */ U(t), "iterate", vt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ U(n), i = /* @__PURE__ */ U(t);
			return e || (Ce(t, i) && H(r, "has", t), H(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ U(a), s = t ? Ht : e ? pn : fn;
			return !e && H(o, "iterate", vt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return A(n, e ? {
		add: Gt("add"),
		set: Gt("set"),
		delete: Gt("delete"),
		clear: Gt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ U(this), r = Ut(n), i = /* @__PURE__ */ U(e), a = !t && !/* @__PURE__ */ ln(e) && !/* @__PURE__ */ cn(e) ? i : e;
			return r.has.call(n, a) || Ce(e, a) && r.has.call(n, e) || Ce(i, a) && r.has.call(n, i) || (n.add(a), xt(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ ln(n) || /* @__PURE__ */ cn(n) || (n = /* @__PURE__ */ U(n));
			let r = /* @__PURE__ */ U(this), { has: i, get: a } = Ut(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ U(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Ce(n, s) && xt(r, "set", e, n, s) : xt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ U(this), { has: n, get: r } = Ut(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ U(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && xt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ U(this), t = e.size !== 0, n = e.clear();
			return t && xt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Wt(r, e, t);
	}), n;
}
function qt(e, t) {
	let n = Kt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(M(n, i) && i in r ? n : r, i, a);
}
var Jt = { get: /* @__PURE__ */ qt(!1, !1) }, Yt = { get: /* @__PURE__ */ qt(!1, !0) }, Xt = { get: /* @__PURE__ */ qt(!0, !1) }, Zt = /* @__PURE__ */ new WeakMap(), Qt = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ new WeakMap(), en = /* @__PURE__ */ new WeakMap();
function tn(e) {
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
function nn(e) {
	return /* @__PURE__ */ cn(e) ? e : on(e, !1, zt, Jt, Zt);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
	return on(e, !1, Vt, Yt, Qt);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	return on(e, !0, Bt, Xt, $t);
}
function on(e, t, n, r, i) {
	if (!R(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = tn(fe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
	return /* @__PURE__ */ cn(e) ? /* @__PURE__ */ sn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function cn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function un(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function U(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ U(t) : e;
}
function dn(e) {
	return !M(e, "__v_skip") && Object.isExtensible(e) && Te(e, "__v_skip", !0), e;
}
var fn = (e) => R(e) ? /* @__PURE__ */ nn(e) : e, pn = (e) => R(e) ? /* @__PURE__ */ an(e) : e;
// @__NO_SIDE_EFFECTS__
function W(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function G(e) {
	return hn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function mn(e) {
	return hn(e, !0);
}
function hn(e, t) {
	return /* @__PURE__ */ W(e) ? e : new gn(e, t);
}
var gn = class {
	constructor(e, t) {
		this.dep = new ht(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ U(e), this._value = t ? e : fn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ ln(e) || /* @__PURE__ */ cn(e);
		e = n ? e : /* @__PURE__ */ U(e), Ce(e, t) && (this._rawValue = e, this._value = n ? e : fn(e), this.dep.trigger());
	}
};
function K(e) {
	return /* @__PURE__ */ W(e) ? e.value : e;
}
var _n = {
	get: (e, t, n) => t === "__v_raw" ? e : K(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ W(i) && !/* @__PURE__ */ W(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function vn(e) {
	return /* @__PURE__ */ sn(e) ? e : new Proxy(e, _n);
}
var yn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ht(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && V !== this) return $e(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return at(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function bn(e, t, n = !1) {
	let r, i;
	return I(e) ? r = e : (r = e.get, i = e.set), new yn(r, i, n);
}
var xn = {}, Sn = /* @__PURE__ */ new WeakMap(), Cn = void 0;
function wn(e, t = !1, n = Cn) {
	if (n) {
		let t = Sn.get(n);
		t || Sn.set(n, t = []), t.push(e);
	}
}
function Tn(e, t, n = T) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ ln(e) || i === !1 || i === 0 ? En(e, 1) : En(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ W(e) ? (d = () => e.value, m = /* @__PURE__ */ ln(e)) : /* @__PURE__ */ sn(e) ? (d = () => l(e), m = !0) : N(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ sn(e) || /* @__PURE__ */ ln(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ W(e)) return e.value;
		if (/* @__PURE__ */ sn(e)) return l(e);
		if (I(e)) return c ? c(e, 2) : e();
	})) : d = I(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			ut();
			try {
				f();
			} finally {
				dt();
			}
		}
		let t = Cn;
		Cn = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Cn = t;
		}
	} : E, t && i) {
		let e = d, t = i === !0 ? Infinity : i;
		d = () => En(e(), t);
	}
	let g = qe(), _ = () => {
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
	let v = h ? Array(e.length).fill(xn) : xn, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Ce(e, v[t])) : Ce(n, v))) {
					let e = Cn;
					ut();
					try {
						f && f(), Cn = u;
						let e = [
							n,
							v === xn ? void 0 : h && v[0] === xn ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Cn = e, dt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Ye(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => wn(e, !1, u), f = u.onStop = () => {
		let e = Sn.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Sn.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function En(e, t = Infinity, n) {
	if (t <= 0 || !R(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ W(e)) En(e.value, t, n);
	else if (N(e)) for (let r = 0; r < e.length; r++) En(e[r], t, n);
	else if (F(e) || P(e)) e.forEach((e) => {
		En(e, t, n);
	});
	else if (pe(e)) {
		for (let r in e) En(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && En(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Dn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		kn(e, t, n);
	}
}
function On(e, t, n, r) {
	if (I(e)) {
		let i = Dn(e, t, n, r);
		return i && le(i) && i.catch((e) => {
			kn(e, t, n);
		}), i;
	}
	if (N(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(On(e[a], t, n, r));
		return i;
	}
}
function kn(e, t, n, r = !0) {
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
			ut(), Dn(a, null, 10, [
				e,
				i,
				o
			]), dt();
			return;
		}
	}
	An(e, n, i, r, o);
}
function An(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var jn = [], Mn = -1, Nn = [], Pn = null, Fn = 0, In = /* @__PURE__ */ Promise.resolve(), Ln = null;
function Rn(e) {
	let t = Ln || In;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function zn(e) {
	let t = Mn + 1, n = jn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = jn[r], a = qn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Bn(e) {
	if (!(e.flags & 1)) {
		let t = qn(e), n = jn[jn.length - 1];
		!n || !(e.flags & 2) && t >= qn(n) ? jn.push(e) : jn.splice(zn(t), 0, e), e.flags |= 1, Vn();
	}
}
function Vn() {
	Ln ||= In.then(Jn);
}
function Hn(e) {
	if (!N(e)) Pn && e.id === -1 ? Pn.splice(Fn + 1, 0, e) : e.flags & 1 || (Nn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Nn.push(e[t]);
	Vn();
}
function Un(e, t, n, r = Mn + 1) {
	for (; r < jn.length; r++) {
		let n = jn[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			jn.splice(r, 1), r = e ? r - 1 : Mn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Wn(e, t, n = 0) {
	if (Nn.length) {
		let e = Nn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Nn.length; i++) {
				let a = Nn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Nn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => qn(e) - qn(t));
		if (Nn.length = r, Pn) {
			for (let e = 0; e < i.length; e++) Pn.push(i[e]);
			return;
		}
		for (Pn = i, Fn = 0; Fn < Pn.length; Fn++) {
			let e = Pn[Fn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Pn = null, Fn = 0;
	}
}
var Gn = !1;
function Kn(e, t) {
	if (Gn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Nn);
	e(), Gn = !0;
	try {
		Un(void 0, t), Wn(void 0, n, t);
	} finally {
		Gn = !1;
	}
}
var qn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Jn(e) {
	try {
		for (Mn = 0; Mn < jn.length; Mn++) {
			let e = jn[Mn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Dn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Mn < jn.length; Mn++) {
			let e = jn[Mn];
			e && (e.flags &= -2);
		}
		Mn = -1, jn.length = 0, Wn(e), Ln = null, (jn.length || Nn.length) && Jn(e);
	}
}
var Yn = null, Xn = null;
function Zn(e) {
	let t = Yn;
	return Yn = e, Xn = e && e.type.__scopeId || null, t;
}
function Qn(e, t = Yn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Bi(-1);
		let i = Zn(t), a = Ii.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ii.length; e > a; e--) Ri();
			Zn(i), r._d && Bi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function q(e, t) {
	if (Yn === null) return e;
	let n = xa(Yn), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = T] = t[e];
		i && (I(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && En(a), r.push({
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
function $n(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (ut(), On(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), dt());
	}
}
function er(e, t, n = !1) {
	let r = ca();
	if (r || Wr) {
		let i = Wr ? Wr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && I(t) ? t.call(r && r.proxy) : t;
	}
}
var tr = /* @__PURE__ */ Symbol.for("v-scx"), nr = () => er(tr);
function rr(e, t, n) {
	return ir(e, t, n);
}
function ir(e, t, n = T) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = A({}, n), c = t && r || !t && a !== "post", l;
	if (ma) {
		if (a === "sync") {
			let e = nr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = E, e.resume = E, e.pause = E, e;
		}
	}
	let u = sa;
	s.call = (e, t, n) => On(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, bi(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Bn(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Tn(e, t, s);
	return ma && (l ? l.push(f) : c && f()), f;
}
var ar = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ Symbol("_vte"), sr = (e) => e.__isTeleport, cr = (e) => e && (e.disabled || e.disabled === ""), lr = (e) => e && (e.defer || e.defer === ""), ur = (e) => typeof SVGElement < "u" && e instanceof SVGElement, dr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, fr = (e, t) => {
	let n = e && e.to;
	return L(n) ? t ? t(n) : null : n;
}, pr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = cr(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, ee = (e = t) => {
			let n = cr(e.props), r = e.target = fr(e.props, m), a = vr(r, e, h, p);
			r && (o !== "svg" && ur(r) ? o = "svg" : o !== "mathml" && dr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), _r(e, !1)));
		}, x = (e) => {
			let t = () => {
				if (ar.get(e) === t) {
					if (ar.delete(e), cr(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), _r(e, !0);
					}
					ee(e);
				}
			};
			ar.set(e, t), bi(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), lr(t.props) || a && a.pendingBranch) {
				x(t);
				return;
			}
			v && (b(t, n, i), _r(t, !0)), ee();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = ar.get(e);
			if (u) {
				u.flags |= 8, ar.delete(e), x(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = cr(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || ur(p) ? o = "svg" : (o === "mathml" || dr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Ei(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : mr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = fr(t.props, m);
				e && (t.target = e, mr(t, e, null, l, 0));
			} else g && mr(t, p, h, l, 1);
			_r(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = cr(f), m = a || !p, h = ar.get(e);
		if (h && (h.flags |= 8, ar.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: mr,
	hydrate: hr
};
function mr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !ar.has(e) && (!d || cr(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function hr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = fr(t.props, c), h = cr(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || vr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || vr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), _r(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var gr = pr;
function _r(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function vr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[or] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var yr = /* @__PURE__ */ Symbol("_leaveCb");
function br(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Pi) {
			t = n;
			break;
		}
	}
	return t;
}
function xr(e) {
	if (!Ar(e)) return sr(e.type) && e.children ? br(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && I(n.default)) return n.default();
	}
}
function Sr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Sr(sr(n.type) && xr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === J && N(e.children)) {
		let n = Xr(e.children, !1);
		n && Sr(n, t);
	}
}
function Cr(e) {
	if (e.component) return Cr(e.component.subTree);
	if (e.type === J) {
		let t = N(e.children) && Xr(e.children, !1);
		return t ? Cr(t) : void 0;
	}
	if (e.type !== Pi) return e;
}
function wr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Tr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Er = /* @__PURE__ */ new WeakMap();
function Dr(e, t, n, r, i = !1) {
	if (N(e)) {
		e.forEach((e, a) => Dr(e, t && (N(t) ? t[a] : t), n, r, i));
		return;
	}
	if (kr(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Dr(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? xa(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === T ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ U(d), p = d === T ? D : (e) => !Tr(u, e) && M(f, e), m = (e, t) => !(t && Tr(u, t));
	if (l != null && l !== c) {
		if (Or(t), L(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ W(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (I(c)) Dn(c, s, 12, [o, u]);
	else {
		let t = L(c), r = /* @__PURE__ */ W(c);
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
					s(), Er.delete(e);
				};
				t.id = -1, Er.set(e, t), bi(t, n);
			} else Or(e), s();
		}
	}
}
function Or(e) {
	let t = Er.get(e);
	t && (t.flags |= 8, Er.delete(e));
}
Oe().requestIdleCallback, Oe().cancelIdleCallback;
var kr = (e) => !!e.type.__asyncLoader, Ar = (e) => e.type.__isKeepAlive;
function jr(e, t, n = sa, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			ut();
			let i = da(n), a = On(t, n, e, r);
			return i(), dt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Mr = (e) => (t, n = sa) => {
	ma && e !== "sp" || jr(e, (...e) => t(...e), n);
}, Nr = Mr("m"), Pr = Mr("bum"), Fr = /* @__PURE__ */ Symbol.for("v-ndc");
function Ir(e, t, n, r) {
	let i, a = n && n[r], o = N(e);
	if (o || L(e)) {
		let n = o && /* @__PURE__ */ sn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ ln(e), s = /* @__PURE__ */ cn(e), e = Ct(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? pn(fn(e[n])) : fn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (R(e)) {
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
var Lr = (e) => e ? pa(e) ? xa(e) : Lr(e.parent) : null, Rr = /* @__PURE__ */ A(/* @__PURE__ */ Object.create(null), {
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
		Bn(e.update);
	},
	$nextTick: (e) => e.n ||= Rn.bind(e.proxy),
	$watch: (e) => E
}), zr = (e, t) => e !== T && !e.__isScriptSetup && M(e, t), Br = {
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
			else if (M(a, t)) return o[t] = 3, a[t];
			else if (n !== T && M(n, t)) return o[t] = 4, n[t];
			else o[t] = 0;
		}
		let l = Rr[t], u, d;
		if (l) return t === "$attrs" && H(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== T && M(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, M(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return zr(i, t) ? (i[t] = n, !0) : M(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || zr(t, s) || M(a, s) || M(r, s) || M(Rr, s) || M(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? M(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vr() {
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
var Hr = 0;
function Ur(e, t) {
	return function(n, r = null) {
		I(n) || (n = A({}, n)), r != null && !R(r) && (r = null);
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
					let u = c._ceVNode || qi(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, xa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (On(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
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
var Wr = null, Gr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ve(t)}Modifiers`] || e[`${be(t)}Modifiers`];
function Kr(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || T, i = n, a = t.startsWith("update:"), o = a && Gr(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => L(e) ? e.trim() : e)), o.number && (i = i.map(Ee)));
	let s, c = r[s = Se(t)] || r[s = Se(ve(t))];
	!c && a && (c = r[s = Se(be(t))]), c && On(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, On(l, e, 6, i);
	}
}
function qr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (N(a) ? a.forEach((e) => o[e] = null) : A(o, a), R(e) && r.set(e, o), o) : (R(e) && r.set(e, null), null);
}
function Jr(e, t) {
	return !e || !O(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), M(e, t[0].toLowerCase() + t.slice(1)) || M(e, be(t)) || M(e, t));
}
function Yr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Zn(e), _, v;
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
		Ii.length = 0, kn(t, e, 1), _ = qi(Pi);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(k) && (v = Qr(v, a)), y = Xi(y, v, !1, !0));
	}
	return n.dirs && (y = Xi(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Sr(sr(y.type) && xr(y) || y, n.transition), _ = y, Zn(g), _;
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
	for (let n in e) (n === "class" || n === "style" || O(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Qr = (e, t) => {
	let n = {};
	for (let r in e) k(r) && r.slice(9) in t || (n[r] = e[r]);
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
		if (!M(e, a) || ti(t, e, a) && !Jr(n, a)) return !0;
	}
	return !1;
}
function ti(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && R(r) && R(i) ? !Ve(r, i) : r !== i;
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
	e.props = n ? r ? i : /* @__PURE__ */ rn(i) : e.type.props ? i : a, e.attrs = a;
}
function si(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ U(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Jr(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (M(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = ve(o);
						i[t] = li(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		ci(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (M(t, a) || (r = be(a)) !== a && M(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = li(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && M(t, e) || (delete a[e], l = !0);
	}
	l && xt(e.attrs, "set", "");
}
function ci(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (he(c)) continue;
		let l = t[c], u;
		i && M(i, u = ve(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Jr(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ U(n), r = s || T;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = li(i, t, s, r[s], e, !M(r, s));
		}
	}
	return o;
}
function li(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = M(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && I(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = da(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === be(n)) && (r = !0));
	}
	return r;
}
function ui(e, t, n = !1) {
	let r = t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [];
	if (!a) return R(e) && r.set(e, ae), ae;
	if (N(a)) for (let e = 0; e < a.length; e++) {
		let t = ve(a[e]);
		di(t) && (o[t] = T);
	}
	else if (a) for (let e in a) {
		let t = ve(e);
		if (di(t)) {
			let n = a[e], r = o[t] = N(n) || I(n) ? { type: n } : A({}, n), i = r.type, c = !1, l = !0;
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
	return R(e) && r.set(e, c), c;
}
function di(e) {
	return e[0] !== "$" && !he(e);
}
var fi = (e) => e === "_" || e === "_ctx" || e === "$stable", pi = (e) => N(e) ? e.map(Qi) : [Qi(e)], mi = (e, t, n) => {
	if (t._n) return t;
	let r = Qn((...e) => pi(t(...e)), n);
	return r._c = !1, r;
}, hi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (fi(n)) continue;
		let i = e[n];
		if (I(i)) t[n] = mi(n, i, r);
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
		e ? (_i(r, t, n), n && Te(r, "_", e, !0)) : hi(t, r);
	} else t && gi(e, t);
}, yi = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = T;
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
	let n = Oe();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = E, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Wi(e, t) && (r = ce(e), P(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === ae && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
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
				ie(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? w(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, le);
		}
		u != null && i ? Dr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Dr(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), S(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, x = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ne(e.children, f, null, i, s, Ci(e, c), l, d), _ && $n(e, null, i, "created"), te(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !he(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && na(p, i, e);
		}
		_ && $n(e, null, i, "beforeMount");
		let v = Ti(s, g);
		v && g.beforeEnter(f), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && bi(() => {
			try {
				p && na(p, i, e), v && g.enter(f), _ && $n(e, null, i, "mounted");
			} finally {}
		}, s);
	}, te = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ji(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? $i(e[l]) : Qi(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, S = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || T, m = t.props || T, h;
		if (n && wi(n, !1), (h = m.onVnodeBeforeUpdate) && na(h, n, t, e), f && $n(t, e, n, "beforeUpdate"), n && wi(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? C(e.dynamicChildren, d, c, n, r, Ci(t, i), o) : s || j(e, t, c, null, n, r, Ci(t, i), o, !1), l > 0) {
			if (l & 16) re(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && re(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && bi(() => {
			h && na(h, n, t, e), f && $n(t, e, n, "updated");
		}, r);
	}, C = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ai(c), f = u && (c.type === J || !Wi(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, re = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== T) for (let o in t) !he(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (he(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ie = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ne(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (C(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ei(e, t, !0)) : j(e, t, n, f, a, o, c, l, u);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : D(t, n, r, i, a, o, c) : O(e, t, c);
	}, D = (e, t, n, r, i, a, o) => {
		let s = e.component = oa(e, r, i);
		if (Ar(e) && (s.ctx.renderer = le), ha(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, k, o, a), !e.el) {
				let r = s.subTree = qi(Pi);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else k(s, e, t, n, i, a, o);
	}, O = (e, t, n) => {
		let r = t.component = e.component;
		if ($r(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, A(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, k = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Oi(e);
					if (n) {
						t && (t.el = c.el, A(e, t, o)), n.asyncDep.then(() => {
							bi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				wi(e, !1), t ? (t.el = c.el, A(e, t, o)) : t = c, n && we(n), (f = t.props && t.props.onVnodeBeforeUpdate) && na(f, s, t, c), wi(e, !0);
				let p = Yr(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), ce(m), e, i, a), t.el = p.el, u === null && ni(e, p.el), r && bi(r, i), (f = t.props && t.props.onVnodeUpdated) && bi(() => na(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = kr(t);
				if (wi(e, !1), l && we(l), !m && (o = c && c.onVnodeBeforeMount) && na(o, d, t), wi(e, !0), s && de) {
					let t = () => {
						e.subTree = Yr(e), de(s, e.subTree, e, i, null);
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
				(t.shapeFlag & 256 || d && kr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && bi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ye(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Bn(u), wi(e, !0), l();
	}, A = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, si(e, t.props, r, n), yi(e, t.children, n), ut(), Un(e), dt();
	}, j = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				M(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				oe(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && L(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? M(l, f, n, r, i, a, o, s, c) : L(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ne(f, n, r, i, a, o, s, c));
	}, oe = (e, t, n, r, i, a, o, s, c) => {
		e ||= ae, t ||= ae;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? $i(t[f]) : Qi(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? L(e, i, a, !0, !1, d) : ne(t, n, r, i, a, o, s, c, d);
	}, M = (e, t, n, r, i, a, o, s, c) => {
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
		} else if (l > f) for (; l <= d;) P(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? $i(t[l]) : Qi(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, ee = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					P(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && Wi(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? P(r, i, a, !0) : (x[u - m] = l + 1, u >= ee ? ee = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let te = b ? Di(x) : ae;
			for (_ = te.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ai(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== te[_] ? N(d, n, p, 2) : _--);
			}
		}
	}, N = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) N(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, le);
		else if (c === J) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) N(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Fi) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[yr] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), bi(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[yr];
					s._isLeaving && s[yr](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, P = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (ut(), Dr(s, null, n, e, !0), dt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !kr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && na(_, t, e), u & 6) I(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && $n(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, le, r) : l && !l.hasOnce && (a !== J || d > 0 && d & 64) ? L(l, t, n, !1, !0) : (a === J && d & 384 || !i && u & 16) && L(c, t, n), r && F(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && bi(() => {
			_ && na(_, t, e), h && $n(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, F = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === J;
		if (o && !a) {
			se(n, r);
			return;
		}
		if (t === Fi) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Cr(e) : e, c = () => {
			o ? d(n) && se(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, se = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, I = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ki(c), ki(l), r && we(r), i.stop(), a ? (a.flags |= 8, P(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, P(o, e, t, n)), s && bi(s, t), bi(() => {
			e.isUnmounted = !0;
		}, t);
	}, L = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) P(e[o], t, n, r, i);
	}, ce = (e) => {
		if (e.shapeFlag & 6) return ce(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[or];
		return n ? f(n) : t;
	}, R = (e, t, n) => {
		Kn(() => {
			e == null ? t._vnode && P(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : aa());
	}, le = {
		p: h,
		um: P,
		m: N,
		r: F,
		mt: D,
		mc: ne,
		pc: j,
		pbc: C,
		n: ce,
		o: e
	}, ue, de;
	return t && ([ue, de] = t(le)), {
		render: R,
		hydrate: ue,
		createApp: Ur(R, ue)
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
	if (N(r) && N(i)) for (let e = 0; e < r.length; e++) {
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
	t && t.pendingBranch ? N(e) ? t.effects.push(...e) : t.effects.push(e) : Hn(e);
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
	return e.dynamicChildren = zi > 0 ? Li || ae : null, Ri(), zi > 0 && Li && Li.push(e), e;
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
var Gi = ({ key: e }) => e ?? null, Ki = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : L(e) || /* @__PURE__ */ W(e) || I(e) ? {
	i: Yn,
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
		scopeId: Xn,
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
		ctx: Yn
	};
	return s ? (ea(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= L(n) ? 8 : 16), zi > 0 && !o && Li && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Li.push(c), c;
}
var qi = Ji;
function Ji(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Fr || (e = Pi), Ui(e)) {
		let r = Xi(e, t, !0);
		return n && ea(r, n), zi > 0 && !a && Li && (r.shapeFlag & 6 ? Li[Li.indexOf(e)] = r : Li.push(r)), r.patchFlag = -2, r;
	}
	if (Sa(e) && (e = e.__vccOpts), t) {
		t = Yi(t);
		let { class: e, style: n } = t;
		e && !L(e) && (t.class = Pe(e)), R(n) && (/* @__PURE__ */ un(n) && !N(n) && (n = A({}, n)), t.style = ke(n));
	}
	let o = L(e) ? 1 : ji(e) ? 128 : sr(e) ? 64 : R(e) ? 4 : I(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Yi(e) {
	return e ? /* @__PURE__ */ un(e) || ai(e) ? A({}, e) : e : null;
}
function Xi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ta(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Gi(l),
		ref: t && t.ref ? n && a ? N(a) ? a.concat(Ki(t)) : [a, Ki(t)] : Ki(t) : a,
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
	return c && r && Sr(u, c.clone(u)), u;
}
function Zi(e = " ", t = 0) {
	return qi(Ni, null, e, t);
}
function Q(e = "", t = !1) {
	return t ? (Y(), Hi(Pi, null, e)) : qi(Pi, null, e);
}
function Qi(e) {
	return e == null || typeof e == "boolean" ? qi(Pi) : N(e) ? qi(J, null, e.slice()) : Ui(e) ? $i(e) : qi(Ni, null, String(e));
}
function $i(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xi(e);
}
function ea(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (N(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ea(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ai(t) ? t._ctx = Yn : r === 3 && Yn && (Yn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (I(t)) {
		if (r & 65) {
			ea(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Yn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Zi(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ta(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Pe([t.class, r.class]));
		else if (e === "style") t.style = ke([t.style, r.style]);
		else if (O(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(N(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !k(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function na(e, t, n, r = null) {
	On(e, t, 7, [n, r]);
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
		scope: new Ke(!0),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Kr.bind(null, a), e.ce && e.ce(a), a;
}
var sa = null, ca = () => sa || Yn, la, ua;
{
	let e = Oe(), t = (t, n) => {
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
		ut();
		let n = e.setupContext = r.length > 1 ? ba(e) : null, i = da(e), a = Dn(r, e, 0, [e.props, n]), o = le(a);
		if (dt(), i(), (o || e.sp) && !kr(e) && wr(e), o) {
			if (a.then(fa, fa), t) return a.then((n) => {
				ua(!0);
				try {
					_a(e, n, t);
				} finally {
					ua(!1);
				}
			}).catch((t) => {
				kn(t, e, 0);
			});
			e.asyncDep = a;
		} else _a(e, a, t);
	} else va(e, t);
}
function _a(e, t, n) {
	I(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : R(t) && (e.setupState = vn(t)), va(e, n);
}
function va(e, t, n) {
	let r = e.type;
	e.render ||= r.render || E;
}
var ya = { get(e, t) {
	return H(e, "get", ""), e[t];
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
	return e.exposed ? e.exposeProxy ||= new Proxy(vn(dn(e.exposed)), {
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
	return I(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ bn(e, t, ma), Ca = "3.5.44", wa = void 0, Ta = typeof window < "u" && window.trustedTypes;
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
	let r = e.style, i = L(n), a = !1;
	if (n && !i) {
		if (t) {
			if (L(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ba(r, t, "");
			}
			else for (let e in t) n[e] ?? Ba(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ba(r, i, "") : Wa(e, i, !L(t) && t ? t[i] : void 0, o) || Ba(r, i, o);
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
	if (N(n)) n.forEach((n) => Ba(e, t, n));
	else if (n ??= "", t.startsWith("--")) za.test(n) ? e.setProperty(t, n.replace(za, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ua(e, t);
		za.test(n) ? e.setProperty(be(r), n.replace(za, ""), "important") : e[r] = n;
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
	let r = ve(t);
	if (r !== "filter" && r in e) return Ha[t] = r;
	r = xe(r);
	for (let n = 0; n < Va.length; n++) {
		let i = Va[n] + r;
		if (i in e) return Ha[t] = i;
	}
	return t;
}
function Wa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && L(r) && n === r;
}
var Ga = "http://www.w3.org/1999/xlink";
function Ka(e, t, n, r, i, a = Fe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ga, t.slice(6, t.length)) : e.setAttributeNS(Ga, t, n) : n == null || a && !Ie(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : ce(n) ? String(n) : n);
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
		r === "boolean" ? n = Ie(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
	return [e[2] === ":" ? e.slice(3) : be(e.slice(2)), t];
}
var to = 0, no = /* @__PURE__ */ Promise.resolve(), ro = () => to ||= (no.then(() => to = 0), Date.now());
function io(e, t) {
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
				e && On(e, t, 5, a);
			}
		} else On(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ro(), n;
}
var ao = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, oo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Na(e, r, o) : t === "style" ? Ra(e, n, r) : O(t) ? k(t) || Za(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : so(e, t, r, o)) ? (qa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ka(e, t, r, o, a, t !== "value")) : e._isVueCE && (co(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !L(r))) ? qa(e, ve(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ka(e, t, r, o));
};
function so(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && ao(t) && I(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return ao(t) && L(n) ? !1 : t in e;
}
function co(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = ve(t);
	return Array.isArray(n) ? n.some((e) => ve(e) === r) : Object.keys(n).some((e) => ve(e) === r);
}
var lo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return N(t) ? (e) => we(t, e) : t;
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
	return t && (e = e.trim()), n && (e = Ee(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Ee(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, _o = {
	deep: !0,
	created(e, t, n) {
		e[po] = lo(n), Ja(e, "change", () => {
			let t = e._modelValue, n = Co(e), r = e.checked, i = e[po];
			if (N(t)) {
				let e = He(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (F(t)) {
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
	if (N(t)) i = He(t, r.props.value) > -1;
	else if (F(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ve(t, wo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var yo = {
	created(e, { value: t }, n) {
		e.checked = Ve(t, n.props.value), e[po] = lo(n), Ja(e, "change", () => {
			e[po](Co(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[po] = lo(r), t !== n && (e.checked = Ve(t, r.props.value));
	}
}, bo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ja(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? Ee(Co(e)) : Co(e)), r = e.multiple, i = r ? F(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? N(i) ? t.slice() : t : i];
			try {
				e[po](i);
			} finally {
				Rn(() => {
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
	if (!n || N(e)) return Ve(e, t);
	if (F(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function So(e, t) {
	let n = e.multiple, r = N(t);
	if (!n || r || F(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Co(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : He(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ve(Co(a), t)) {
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
}, Oo = /* @__PURE__ */ A({ patchProp: oo }, ja), ko;
function Ao() {
	return ko ||= xi(Oo);
}
var jo = ((...e) => {
	let t = Ao().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = No(e);
		if (!r) return;
		let i = t._component;
		I(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Mo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Mo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function No(e) {
	return L(e) ? document.querySelector(e) : e;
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
], Ko = [
	"title",
	"aria-label",
	"disabled"
], qo = [
	"title",
	"aria-label",
	"disabled"
], Jo = { key: 0 }, Yo = { class: "resource-edit-actions" }, Xo = ["disabled"], Zo = ["disabled"], Qo = { class: "meta" }, $o = {
	key: 0,
	class: "tag submission"
}, es = {
	key: 1,
	class: "tag submission"
}, ts = { class: "tag" }, ns = { class: "tag lang" }, rs = {
	key: 2,
	class: "tag format"
}, is = {
	key: 3,
	class: "tag application"
}, as = {
	key: 4,
	class: "tag flash"
}, os = ["aria-label"], ss = { class: "rating-label" }, cs = {
	key: 0,
	class: "rating-summary"
}, ls = { class: "stars" }, us = [
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"onClick"
], ds = { class: "note" }, fs = {
	key: 3,
	class: "health"
}, ps = {
	key: 4,
	class: "note submission-by"
}, ms = ["role"], hs = {
	__name: "ResourceCard",
	props: {
		game: Object,
		context: Object,
		onAction: Function
	},
	setup(r) {
		let o = r, u = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(""), f = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(!1), v = /* @__PURE__ */ G(!1), y = /* @__PURE__ */ G({
			title: "",
			notes: "",
			url: "",
			area: "",
			language: ""
		}), b = $(() => o.context.backendMode === "remote" && ["teacher-link", "teacher-package"].includes(o.game.provider) && !!o.game.external_id && (o.game.owned === !0 || o.context.isAdmin)), ee = $(() => o.game.provider === "teacher-link");
		function x() {
			let e = Array.isArray(o.game.language) ? o.game.language[0] || "" : o.game.language || "";
			y.value = {
				title: o.game.title || "",
				notes: o.game.notes || "",
				url: o.game.url || "",
				area: o.game.area || "",
				language: e
			}, d.value = "", f.value = !1, v.value = !0;
		}
		async function te() {
			let e = {
				...y.value,
				title: y.value.title.trim(),
				url: y.value.url.trim()
			};
			!e.title || ee.value && !oe(e.url) ? (f.value = !0, d.value = "resource_invalid") : (await F("edit", {
				resource: {
					provider: o.game.provider,
					external_id: o.game.external_id
				},
				fields: e
			}), f.value || (v.value = !1, d.value = "resource_saved"));
		}
		function ne() {
			window.confirm(n("resource_delete_confirm", C.value)) && F("delete", { resource: {
				provider: o.game.provider,
				external_id: o.game.external_id
			} });
		}
		let S = $(() => s(o.game)), C = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.title_ca : e === "en" ? o.game.title_en : "") || o.game.title || n("no_title");
		}), re = $(() => {
			o.context;
			let e = t();
			return (e === "va" || e === "ca" ? o.game.notes_ca : e === "en" ? o.game.notes_en : "") || o.game.notes || n("no_notes");
		}), ie = $(() => o.context.favorites.has(S.value)), w = $(() => o.context.userRatings.get(S.value) || 0), T = $(() => o.context.ratingSummary.get(S.value)), ae = $(() => o.context.brokenSummary.get(S.value)), E = $(() => o.context.userReports.has(S.value)), D = $(() => o.context.backendMode === "remote"), O = $(() => o.context.reportByUrl.get(l(o.game.url))), k = $(() => O.value ? O.value.ok ? "" : n(O.value.severity === "warning" ? "link_warn" : "link_error", O.value.error || `HTTP ${O.value.httpStatus || "error"}`) : n("not_checked")), A = $(() => oe(o.game.image) || p), j = $(() => oe(o.game.url));
		function oe(e) {
			if (!e) return "";
			try {
				let t = new URL(e, window.location.href);
				return ["http:", "https:"].includes(t.protocol) && !t.username && !t.password ? t.href : "";
			} catch {
				return "";
			}
		}
		let M = $(() => {
			if (!j.value) return "";
			if (!o.game.flash) return j.value;
			let e = new URL("/flash.html", window.location.origin);
			return e.searchParams.set("url", j.value), e.searchParams.set("title", o.game.title || ""), e.href;
		}), N = $(() => o.game.flash || o.game.provider === "teacher-package" || [
			"jclic",
			"llibres",
			"educrea"
		].includes(o.game.format));
		function P() {
			j.value && (o.game.flash ? h(j.value, o.game.title) : o.game.format === "jclic" ? g(j.value, o.game.title) : _(j.value, o.game.title, o.game.format === "llibres"));
		}
		async function F(e, t) {
			if (u.value || o.context.sessionChanging || ["hide", "unhide"].includes(e) && !o.context.isAdmin) return;
			let r = e === "report" ? o.context.isAdmin ? "report_broken_confirm_admin" : "report_broken_confirm" : e === "hide" ? "admin_hide_confirm" : e === "unhide" ? "admin_unhide_confirm" : null;
			if (!r || window.confirm(n(r, C.value))) {
				u.value = !0, d.value = "", f.value = !1;
				try {
					await o.onAction(e, S.value, t, o.context.epoch), e === "report" && (d.value = "report_broken_feedback");
				} catch (e) {
					f.value = !0, d.value = e?.detail === "gemini_chat_not_resource" ? "link_gemini_chat" : "catalogue_action_error";
				} finally {
					u.value = !1;
				}
			}
		}
		return (t, o) => (Y(), X("article", {
			class: Pe(["card", {
				submission: r.game._isSubmission,
				broken: O.value && !O.value.ok
			}]),
			"aria-busy": u.value
		}, [
			N.value ? (Y(), X("button", {
				key: 0,
				type: "button",
				class: "card-image-link",
				title: K(n)(r.game.flash ? "play_ruffle" : "open_game"),
				"aria-label": K(n)(r.game.flash ? "play_ruffle" : "open_game"),
				disabled: !j.value,
				onClick: P
			}, [Z("img", {
				class: "card-image",
				src: m.value ? K(p) : A.value,
				alt: r.game.title || K(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[0] ||= (e) => m.value = !0
			}, null, 40, Io)], 8, Fo)) : (Y(), X("a", {
				key: 1,
				class: "card-image-link",
				href: j.value || void 0,
				target: "_blank",
				rel: "noreferrer noopener",
				title: K(n)("open_game"),
				"aria-label": K(n)("open_game")
			}, [Z("img", {
				class: "card-image",
				src: m.value ? K(p) : A.value,
				alt: r.game.title || K(n)("no_title"),
				loading: "lazy",
				decoding: "async",
				onError: o[1] ||= (e) => m.value = !0
			}, null, 40, Ro)], 8, Lo)),
			Z("div", zo, [Z("h3", null, z(C.value), 1), Z("div", Bo, [
				M.value ? (Y(), X("a", {
					key: 0,
					class: "activity-link",
					href: M.value,
					target: "_blank",
					rel: "noreferrer noopener",
					title: K(n)("activity_link"),
					"aria-label": K(n)("activity_link")
				}, [...o[10] ||= [Z("svg", {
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
					class: Pe(["fav-btn", { active: ie.value }]),
					title: K(n)(ie.value ? "favorite_remove" : "favorite_add"),
					"aria-label": K(n)(ie.value ? "favorite_remove" : "favorite_add"),
					"aria-pressed": ie.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: o[2] ||= (e) => F("favorite")
				}, "❤", 10, Ho),
				D.value ? (Y(), X("button", {
					key: 1,
					type: "button",
					class: Pe(["report-btn", { active: E.value }]),
					title: K(n)(E.value ? "report_broken_active" : "report_broken"),
					"aria-label": K(n)(E.value ? "report_broken_active" : "report_broken"),
					disabled: r.context.sessionChanging || u.value || E.value,
					onClick: o[3] ||= (e) => F("report")
				}, "⚠", 10, Uo)) : Q("", !0),
				D.value && r.context.isAdmin ? (Y(), X("button", {
					key: 2,
					type: "button",
					class: "admin-hide-btn",
					title: K(n)("admin_hide_resource"),
					"aria-label": K(n)("admin_hide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[4] ||= (e) => F("hide")
				}, "×", 8, Wo)) : Q("", !0),
				D.value && r.context.isAdmin && ae.value?.adminReported ? (Y(), X("button", {
					key: 3,
					type: "button",
					class: "admin-unhide-btn",
					title: K(n)("admin_unhide_resource"),
					"aria-label": K(n)("admin_unhide_resource"),
					disabled: r.context.sessionChanging || u.value,
					onClick: o[5] ||= (e) => F("unhide")
				}, "↩", 8, Go)) : Q("", !0),
				b.value ? (Y(), X("button", {
					key: 4,
					type: "button",
					class: "owner-edit-btn",
					title: K(n)("resource_edit"),
					"aria-label": K(n)("resource_edit"),
					disabled: r.context.sessionChanging || u.value,
					onClick: x
				}, "✎", 8, Ko)) : Q("", !0),
				b.value ? (Y(), X("button", {
					key: 5,
					type: "button",
					class: "owner-delete-btn",
					title: K(n)("resource_delete"),
					"aria-label": K(n)("resource_delete"),
					disabled: r.context.sessionChanging || u.value,
					onClick: ne
				}, "🗑", 8, qo)) : Q("", !0)
			])]),
			v.value ? (Y(), X("form", {
				key: 2,
				class: "resource-edit",
				onSubmit: Do(te, ["prevent"])
			}, [
				Z("label", null, [Z("span", null, z(K(n)("submit_field_title")), 1), q(Z("input", {
					"onUpdate:modelValue": o[6] ||= (e) => y.value.title = e,
					class: "resource-edit-title",
					required: "",
					maxlength: "200"
				}, null, 512), [[go, y.value.title]])]),
				ee.value ? (Y(), X("label", Jo, [Z("span", null, z(K(n)("submit_field_url")), 1), q(Z("input", {
					"onUpdate:modelValue": o[7] ||= (e) => y.value.url = e,
					class: "resource-edit-url",
					type: "url",
					required: "",
					maxlength: "2048"
				}, null, 512), [[go, y.value.url]])])) : Q("", !0),
				Z("label", null, [Z("span", null, z(K(n)("submit_field_notes")), 1), q(Z("textarea", {
					"onUpdate:modelValue": o[8] ||= (e) => y.value.notes = e,
					class: "resource-edit-notes",
					rows: "3",
					maxlength: "2000"
				}, null, 512), [[go, y.value.notes]])]),
				Z("div", Yo, [Z("button", {
					type: "submit",
					class: "btn-auth",
					disabled: u.value
				}, z(K(n)("resource_save")), 9, Xo), Z("button", {
					type: "button",
					class: "btn-auth secondary",
					disabled: u.value,
					onClick: o[9] ||= (e) => v.value = !1
				}, z(K(n)("resource_cancel")), 9, Zo)])
			], 32)) : Q("", !0),
			Z("div", Qo, [
				r.game._isSubmission ? (Y(), X("span", $o, z(K(n)("submission_badge")), 1)) : Q("", !0),
				r.game.provider === "teacher-package" || r.game.provider === "teacher-link" ? (Y(), X("span", es, z(K(n)("teacher_publication")), 1)) : Q("", !0),
				Z("span", ts, z(K(e)(r.game.area || "General")), 1),
				(Y(!0), X(J, null, Ir(r.game.levels || (r.game.level ? [r.game.level] : [K(n)("no_level")]), (e) => (Y(), X("span", {
					key: e,
					class: "tag"
				}, z(K(i)(e)), 1))), 128)),
				Z("span", ns, z(K(c)(r.game) || K(n)("catalogue_no_language")), 1),
				[
					"jclic",
					"h5p",
					"eduhoot",
					"scorm",
					"llibres",
					"educrea"
				].includes(r.game.format) || r.game.provider === "teacher-package" && r.game.format ? (Y(), X("span", rs, z(r.game.format.toUpperCase()), 1)) : Q("", !0),
				K(a)(r.game) ? (Y(), X("span", is, z(K(a)(r.game)), 1)) : Q("", !0),
				r.game.flash ? (Y(), X("span", as, "Flash")) : Q("", !0)
			]),
			Z("div", {
				class: "rating",
				role: "group",
				"aria-label": K(n)("rating_group_label")
			}, [
				Z("span", ss, z(K(n)("rating_label")), 1),
				D.value ? (Y(), X("span", cs, z(T.value?.count ? K(n)("rating_avg", T.value.avg.toFixed(1), T.value.count) : K(n)("rating_no_votes")), 1)) : Q("", !0),
				Z("div", ls, [(Y(), X(J, null, Ir(5, (e) => Z("button", {
					key: e,
					class: Pe(["star-btn", { active: e <= w.value }]),
					type: "button",
					title: K(n)("rating_set", e),
					"aria-label": K(n)("rating_set", e),
					"aria-pressed": e <= w.value,
					disabled: r.context.sessionChanging || u.value,
					onClick: (t) => F("rating", e)
				}, "★", 10, us)), 64))])
			], 8, os),
			Z("p", ds, z(re.value), 1),
			k.value ? (Y(), X("p", fs, z(k.value), 1)) : Q("", !0),
			r.game._isSubmission && r.game._submittedBy ? (Y(), X("p", ps, z(K(n)("submission_by", r.game._submittedBy)), 1)) : Q("", !0),
			d.value ? (Y(), X("p", {
				key: 5,
				class: "report-feedback",
				role: f.value ? "alert" : "status"
			}, z(K(n)(d.value)), 9, ms)) : Q("", !0)
		], 10, Po));
	}
}, gs = ["placeholder"], _s = ["id", "onUpdate:modelValue"], vs = { value: "" }, ys = ["value"], bs = ["aria-label", "title"], xs = { value: "" }, Ss = { value: "recent" }, Cs = { key: 0 }, ws = { value: 0 }, Ts = ["value"], Es = { class: "check-wrap" }, Ds = { class: "check-wrap" }, Os = {
	key: 0,
	id: "mineOnlyLabel",
	class: "check-wrap"
}, ks = {
	key: 1,
	id: "brokenOnlyLabel",
	class: "check-wrap"
}, As = {
	key: 2,
	id: "reportedOnlyLabel",
	class: "check-wrap"
}, js = { class: "results-head" }, Ms = { id: "resultCount" }, Ns = {
	key: 0,
	role: "alert"
}, Ps = {
	key: 1,
	role: "status"
}, Fs = ["aria-busy"], Is = { class: "load-more-wrap" }, Ls = {
	key: 2,
	id: "emptyState",
	class: "empty"
}, Rs = {
	__name: "Catalogue",
	props: { onAction: Function },
	setup(a, { expose: c }) {
		let l = /* @__PURE__ */ mn({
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
		}), p = new URLSearchParams(location.search), m = /* @__PURE__ */ nn({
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
		}), h = /* @__PURE__ */ G(48), g = $(() => o(l.value.games, {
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
		return rr(m, () => {
			h.value = 48, b();
		}), c({ setContext: y }), (t, o) => (Y(), X(J, null, [
			(Y(), Hi(gr, { to: "#catalogueFilters" }, [
				Z("label", null, [Z("span", null, z(K(n)("search_label")), 1), q(Z("input", {
					id: "searchInput",
					"onUpdate:modelValue": o[0] ||= (e) => m.term = e,
					type: "search",
					placeholder: K(n)("search_placeholder")
				}, null, 8, gs), [[go, m.term]])]),
				(Y(!0), X(J, null, Ir([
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
				], (e) => (Y(), X("label", { key: e.id }, [Z("span", null, z(K(n)(e.label + "_label")), 1), q(Z("select", {
					id: e.id,
					"onUpdate:modelValue": (t) => m[e.field] = t
				}, [Z("option", vs, z(K(n)(e.label + "_all")), 1), (Y(!0), X(J, null, Ir(v.value[e.options], (t) => (Y(), X("option", {
					key: t,
					value: t
				}, z(e.format(t)), 9, ys))), 128))], 8, _s), [[bo, m[e.field]]])]))), 128)),
				Z("label", null, [
					Z("span", null, z(K(n)("sort_label")), 1),
					q(Z("select", {
						id: "sortFilter",
						"onUpdate:modelValue": o[1] ||= (e) => m.sort = e,
						"aria-label": K(n)("sort_label"),
						title: K(n)("sort_recent_help")
					}, [Z("option", xs, z(K(n)("sort_default")), 1), Z("option", Ss, z(K(n)("sort_recent")), 1)], 8, bs), [[bo, m.sort]]),
					m.sort === "recent" ? (Y(), X("small", Cs, z(K(n)("sort_recent_help")), 1)) : Q("", !0)
				]),
				Z("label", null, [Z("span", null, z(K(n)("rating_min_label")), 1), q(Z("select", {
					id: "ratingFilter",
					"onUpdate:modelValue": o[2] ||= (e) => m.minRating = e
				}, [Z("option", ws, z(K(n)("rating_all_filter")), 1), (Y(), X(J, null, Ir(5, (e) => Z("option", {
					key: e,
					value: e
				}, z(e) + "★" + z(e < 5 ? "+" : ""), 9, Ts)), 64))], 512), [[
					bo,
					m.minRating,
					void 0,
					{ number: !0 }
				]])]),
				Z("label", Es, [q(Z("input", {
					id: "favoritesOnly",
					"onUpdate:modelValue": o[3] ||= (e) => m.onlyFavorites = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyFavorites]]), Z("span", null, z(K(n)("favorites_only")), 1)]),
				Z("label", Ds, [q(Z("input", {
					id: "submissionsOnly",
					"onUpdate:modelValue": o[4] ||= (e) => m.onlySubmissions = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlySubmissions]]), Z("span", null, z(K(n)("submissions_only")), 1)]),
				l.value.isTeacher ? (Y(), X("label", Os, [q(Z("input", {
					id: "mineOnly",
					"onUpdate:modelValue": o[5] ||= (e) => m.onlyMine = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyMine]]), Z("span", null, z(K(n)("mine_only")), 1)])) : Q("", !0),
				l.value.isAdmin ? (Y(), X("label", ks, [q(Z("input", {
					id: "brokenOnly",
					"onUpdate:modelValue": o[6] ||= (e) => m.onlyBroken = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyBroken]]), Z("span", null, z(K(n)("broken_only")), 1)])) : Q("", !0),
				l.value.isAdmin ? (Y(), X("label", As, [q(Z("input", {
					id: "reportedOnly",
					"onUpdate:modelValue": o[7] ||= (e) => m.onlyReported = e,
					type: "checkbox"
				}, null, 512), [[_o, m.onlyReported]]), Z("span", null, z(K(n)("reported_only")), 1)])) : Q("", !0)
			])),
			Z("div", js, [Z("h2", null, z(K(n)("section_title")), 1), Z("p", Ms, z(K(n)("result_count", g.value.length, l.value.games.length)), 1)]),
			l.value.error ? (Y(), X("p", Ns, z(K(n)("catalogue_load_error")), 1)) : Q("", !0),
			l.value.loading ? (Y(), X("p", Ps, z(K(n)("catalogue_loading")), 1)) : Q("", !0),
			Z("div", {
				id: "grid",
				class: "grid",
				"aria-live": "polite",
				"aria-busy": l.value.loading
			}, [(Y(!0), X(J, null, Ir(_.value, (e, t) => (Y(), Hi(hs, {
				key: l.value.epoch + ":" + K(s)(e) + ":" + t,
				game: e,
				context: l.value,
				"on-action": a.onAction
			}, null, 8, [
				"game",
				"context",
				"on-action"
			]))), 128))], 8, Fs),
			Z("div", Is, [g.value.length > _.value.length ? (Y(), X("button", {
				key: 0,
				id: "loadMoreBtn",
				class: "btn-load-more",
				type: "button",
				onClick: o[8] ||= (e) => h.value += 48
			}, z(K(n)("load_more", g.value.length - _.value.length)), 1)) : Q("", !0)]),
			!g.value.length && !l.value.loading ? (Y(), X("p", Ls, z(K(n)("empty")), 1)) : Q("", !0)
		], 64));
	}
}, zs = {
	key: 0,
	id: "authPanel",
	class: "auth-panel",
	"aria-live": "polite"
}, Bs = { class: "auth-actions" }, Vs = ["aria-disabled", "href"], Hs = ["disabled"], Us = ["disabled"], Ws = ["disabled", "aria-expanded"], Gs = {
	key: 0,
	id: "publishLoginNotice",
	class: "publish-login-notice",
	role: "status"
}, Ks = ["href"], qs = {
	key: 1,
	role: "alert"
}, Js = {
	id: "studentDialogTitle",
	class: "submit-dialog-title"
}, Ys = { class: "submit-fields" }, Xs = ["disabled"], Zs = ["disabled"], Qs = ["role"], $s = { class: "submit-actions" }, ec = ["disabled"], tc = {
	__name: "Access",
	props: {
		onSessionChange: Function,
		onPublishPackage: Function,
		onBusy: Function
	},
	setup(e, { expose: r }) {
		let i = e, a = /* @__PURE__ */ mn({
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
		function ee() {
			d.value?.close(), y();
		}
		let x = /* @__PURE__ */ G(!1);
		function te() {
			return !(!o.value.logged_in || o.value.student_logged_in);
		}
		function ne() {
			s.value || c.value || (te() ? (x.value = !1, i.onPublishPackage?.()) : x.value = !0);
		}
		function re() {
			return "/api/auth/login";
		}
		async function ie() {
			let e = ++g, t = a.value.epoch;
			o.value = {}, c.value = !0;
			let n = await b();
			_ && e === g && t === m.preferenceEpoch && (o.value = n, m.isTeacher = !!n.logged_in, c.value = !1);
		}
		function w(e) {
			let n = e.epoch !== a.value.epoch || e.backendMode !== a.value.backendMode;
			a.value = {
				...e,
				language: t()
			}, n && (ee(), x.value = !1, o.value = {}, c.value = !1, ++g, _ && e.backendMode === "remote" && ie());
		}
		async function T() {
			s.value || (y(), d.value.showModal(), await Rn(), f.value?.focus());
		}
		async function ae() {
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
					ee(), await i.onSessionChange();
				} catch {
					_ && d.value?.open && (l.value = "student_login_error", u.value = !0);
				} finally {
					t = "", s.value = !1, i.onBusy(!1);
				}
			}
		}
		async function E() {
			if (!s.value && _ && a.value.epoch === m.preferenceEpoch) {
				s.value = !0, i.onBusy(!0), l.value = "";
				try {
					await C(), _ && await i.onSessionChange();
				} catch {
					_ && (l.value = "session_error", u.value = !0);
				} finally {
					s.value = !1, i.onBusy(!1);
				}
			}
		}
		function D() {
			_ = !1, ++g, ee(), o.value = {}, c.value = !0;
		}
		async function O(e) {
			e.persisted && (_ = !0, await i.onSessionChange(), ie());
		}
		return Nr(() => {
			window.addEventListener("pagehide", D), window.addEventListener("pageshow", O);
		}), Pr(() => {
			D(), window.removeEventListener("pagehide", D), window.removeEventListener("pageshow", O);
		}), r({ setContext: w }), (e, t) => (Y(), X(J, null, [
			(Y(), Hi(gr, { to: "#authMount" }, [a.value.backendMode === "remote" ? (Y(), X("div", zs, [
				Z("div", Bs, [
					!c.value && !o.value.central ? (Y(), X("a", {
						key: 0,
						id: "loginBtn",
						class: "btn-auth secondary",
						onClick: t[0] ||= (e) => {
							s.value && e.preventDefault();
						},
						"aria-disabled": s.value,
						href: o.value.logged_in ? "/api/auth/logout" : "/api/auth/login"
					}, z(v(o.value.logged_in ? "logout_btn" : "login_btn")), 9, Vs)) : Q("", !0),
					!o.value.central && !o.value.student_logged_in ? (Y(), X("button", {
						key: 1,
						id: "studentLoginBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: T
					}, z(v("student_login_btn")), 9, Hs)) : o.value.central ? Q("", !0) : (Y(), X("button", {
						key: 2,
						id: "studentLogoutBtn",
						class: "btn-auth secondary",
						disabled: s.value || c.value,
						onClick: E
					}, z(v("student_logout_btn", o.value.student_code || "")), 9, Us)),
					Z("button", {
						id: "publishPackageBtn",
						class: "btn-auth",
						disabled: s.value || c.value,
						"aria-expanded": x.value && !te(),
						onClick: ne
					}, z(v("package_btn")), 9, Ws)
				]),
				x.value && !te() && !c.value ? (Y(), X("p", Gs, [Zi(z(v(o.value.student_logged_in ? "publish_login_student" : "publish_login_required")) + " ", 1), Z("a", {
					id: "publishLoginLink",
					href: re()
				}, z(v("publish_login_link")), 9, Ks)])) : Q("", !0),
				l.value === "session_error" ? (Y(), X("p", qs, z(v(l.value)), 1)) : Q("", !0)
			])) : Q("", !0)])),
			(Y(), Hi(gr, { to: "#prefsMount" }, [Z("p", {
				id: "personalPrefsNote",
				class: Pe(["personal-note", { remote: a.value.backendMode === "remote" }])
			}, z(v(a.value.backendMode === "remote" ? "personal_prefs_note_remote" : "personal_prefs_note_local")), 3)])),
			Z("dialog", {
				ref_key: "dialog",
				ref: d,
				id: "studentDialog",
				class: "submit-dialog",
				"aria-labelledby": "studentDialogTitle",
				onClose: y,
				onCancel: y,
				onClick: t[3] ||= (e) => {
					e.target === d.value && ee();
				}
			}, [Z("h2", Js, z(v("student_dialog_title")), 1), Z("form", {
				id: "studentForm",
				onSubmit: Do(ae, ["prevent"])
			}, [
				Z("div", Ys, [Z("label", null, [Z("span", null, z(v("student_code_label")), 1), q(Z("input", {
					ref_key: "codeInput",
					ref: f,
					id: "studentCode",
					"onUpdate:modelValue": t[1] ||= (e) => p.value = e,
					type: "text",
					required: "",
					autocomplete: "off",
					maxlength: "12",
					disabled: s.value
				}, null, 8, Xs), [[go, p.value]])]), Z("label", null, [Z("span", null, z(v("student_pin_label")), 1), q(Z("input", {
					id: "studentPin",
					"onUpdate:modelValue": t[2] ||= (e) => h.value = e,
					type: "password",
					required: "",
					inputmode: "numeric",
					autocomplete: "off",
					disabled: s.value
				}, null, 8, Zs), [[go, h.value]])])]),
				l.value ? (Y(), X("p", {
					key: 0,
					id: "studentFeedback",
					class: Pe(["submit-feedback", { error: u.value }]),
					role: u.value ? "alert" : "status"
				}, z(v(l.value)), 11, Qs)) : Q("", !0),
				Z("div", $s, [Z("button", {
					id: "studentCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: ee
				}, z(v("submit_cancel")), 1), Z("button", {
					id: "studentSendBtn",
					class: "btn-auth",
					disabled: s.value
				}, z(v("student_send")), 9, ec)])
			], 32)], 544)
		], 64));
	}
}, nc = ["aria-busy"], rc = { id: "sourcesTitle" }, ic = ["disabled"], ac = {
	key: 0,
	role: "status"
}, oc = {
	key: 1,
	role: "alert"
}, sc = {
	key: 2,
	role: "status"
}, cc = {
	id: "sourcesList",
	class: "sources-list"
}, lc = {
	__name: "Sources",
	setup(e, { expose: r }) {
		let i = /* @__PURE__ */ mn({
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
				let n = await te();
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
		return Nr(() => {
			window.addEventListener("pagehide", g), window.addEventListener("pageshow", _);
		}), Pr(() => {
			g(), window.removeEventListener("pagehide", g), window.removeEventListener("pageshow", _);
		}), r({ setContext: h }), (e, t) => c.value && !i.value.sessionChanging && i.value.isAdmin && i.value.backendMode === "remote" ? (Y(), X("section", {
			key: 0,
			id: "sourcesPanel",
			class: "sources-panel",
			"aria-labelledby": "sourcesTitle",
			"aria-busy": o.value
		}, [
			Z("h2", rc, z(d("sources_title")), 1),
			Z("button", {
				id: "sourcesRefresh",
				class: "btn-auth secondary",
				disabled: o.value,
				onClick: p
			}, z(d("sources_refresh")), 9, ic),
			o.value ? (Y(), X("p", ac, z(d("sources_loading")), 1)) : s.value ? (Y(), X("p", oc, z(d("sources_error")), 1)) : a.value.length ? Q("", !0) : (Y(), X("p", sc, z(d("sources_empty")), 1)),
			Z("div", cc, [(Y(!0), X(J, null, Ir(a.value, (e, t) => (Y(), X("div", {
				key: e.provider + ":" + t,
				class: "source-row"
			}, [
				Z("strong", null, z(e.provider), 1),
				Z("span", null, z(d("sources_summary", e.resources ?? 0, e.last_sync?.status || "—", f(e.last_sync?.finished_at))), 1),
				Z("span", null, z(d("sources_counts", e.last_sync?.fetched ?? "—", e.last_sync?.created ?? "—", e.last_sync?.updated ?? "—", e.last_sync?.errors ?? "—")), 1)
			]))), 128))])
		], 8, nc)) : Q("", !0);
	}
}, uc = ["aria-busy"], dc = {
	key: 0,
	role: "alert"
}, fc = {
	key: 1,
	role: "status"
}, pc = { class: "sources-list" }, mc = {
	key: 0,
	class: "proposal-notes"
}, hc = ["href"], gc = {
	key: 2,
	class: "review-feedback"
}, _c = { class: "review-actions" }, vc = ["disabled", "onClick"], yc = ["disabled", "onClick"], bc = {
	__name: "Reviews",
	props: { onChanged: {
		type: Function,
		default: null
	} },
	setup(r, { expose: i }) {
		let a = r, o = /* @__PURE__ */ mn({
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
				s.value = Array.isArray(r) ? r : [], await Rn(), e === p && h() && location.hash === "#reviewsApp" && document.querySelector("#reviewsApp")?.scrollIntoView({ block: "start" });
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
		return Nr(() => {
			window.addEventListener("pagehide", x), window.addEventListener("pageshow", te);
		}), Pr(() => {
			x(), window.removeEventListener("pagehide", x), window.removeEventListener("pageshow", te);
		}), i({ setContext: ee }), (t, n) => f.value && !o.value.sessionChanging && o.value.isAdmin && o.value.backendMode === "remote" && (s.value.length || l.value || u.value) ? (Y(), X("section", {
			key: 0,
			id: "reviewsPanel",
			class: "sources-panel",
			"aria-busy": c.value
		}, [
			Z("h2", null, z(g("proposals_title")), 1),
			l.value ? (Y(), X("p", dc, z(g("proposals_error")), 1)) : Q("", !0),
			u.value ? (Y(), X("p", fc, z(u.value), 1)) : Q("", !0),
			Z("div", pc, [(Y(!0), X(J, null, Ir(s.value, (t) => (Y(), X("article", {
				key: t.id,
				class: "source-row review-row proposal-row"
			}, [
				Z("strong", null, z(t.title), 1),
				Z("span", null, [
					Zi(z(t.submitted_by || g("proposals_anonymous")), 1),
					t.area ? (Y(), X(J, { key: 0 }, [Zi(" · " + z(K(e)(t.area) || t.area), 1)], 64)) : Q("", !0),
					t.language ? (Y(), X(J, { key: 1 }, [Zi(" · " + z(t.language), 1)], 64)) : Q("", !0),
					y(t.created_at) ? (Y(), X(J, { key: 2 }, [Zi(" · " + z(y(t.created_at)), 1)], 64)) : Q("", !0)
				]),
				t.notes ? (Y(), X("span", mc, z(t.notes), 1)) : Q("", !0),
				v(t.url) ? (Y(), X("a", {
					key: 1,
					class: "proposal-url",
					href: v(t.url),
					target: "_blank",
					rel: "noopener noreferrer"
				}, z(t.url), 9, hc)) : (Y(), X("span", gc, z(g("proposals_bad_url")), 1)),
				Z("div", _c, [Z("button", {
					class: "btn-auth",
					type: "button",
					disabled: d.value === t.id || !v(t.url),
					onClick: (e) => b(t, "approve")
				}, z(g("proposals_approve")), 9, vc), Z("button", {
					class: "btn-auth secondary",
					type: "button",
					disabled: d.value === t.id,
					onClick: (e) => b(t, "reject")
				}, z(g("proposals_reject")), 9, yc)])
			]))), 128))])
		], 8, uc)) : Q("", !0);
	}
}, xc = {
	id: "packageDialogTitle",
	class: "submit-dialog-title"
}, Sc = ["aria-label"], Cc = ["checked", "disabled"], wc = ["checked", "disabled"], Tc = { class: "package-intro" }, Ec = ["disabled"], Dc = { key: 0 }, Oc = { key: 1 }, kc = ["accept"], Ac = {
	key: 2,
	id: "packageGuide",
	class: "package-guide"
}, jc = { class: "package-guide-subtitle" }, Mc = ["required"], Nc = { key: 0 }, Pc = ["value"], Fc = { key: 3 }, Ic = ["value"], Lc = ["value"], Rc = {
	key: 4,
	class: "package-licenses"
}, zc = ["value", "onUpdate:modelValue"], Bc = { class: "package-confirm" }, Vc = ["role"], Hc = { class: "submit-actions" }, Uc = ["disabled"], Wc = {
	class: "package-mine",
	"aria-labelledby": "packageMineTitle"
}, Gc = { id: "packageMineTitle" }, Kc = { key: 0 }, qc = {
	key: 1,
	id: "packageMineEmpty"
}, Jc = {
	key: 2,
	id: "packageMineList"
}, Yc = { class: "package-mine-title" }, Xc = { class: "tag format" }, Zc = { class: "package-mine-size" }, Qc = { class: "package-mine-actions" }, $c = ["disabled", "onClick"], el = ["disabled", "onClick"], tl = ["disabled", "onClick"], nl = ["accept"], rl = {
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
		]), h = /* @__PURE__ */ mn({
			epoch: -1,
			backendMode: "local",
			games: [],
			language: t()
		}), g = /* @__PURE__ */ G(), b = /* @__PURE__ */ G(), te = /* @__PURE__ */ G(), S = /* @__PURE__ */ G(!1), C = /* @__PURE__ */ G(""), w = /* @__PURE__ */ G(!1), T = /* @__PURE__ */ G([]), ae = /* @__PURE__ */ G(!1), E = /* @__PURE__ */ G(""), D = /* @__PURE__ */ nn({
			title: "",
			description: "",
			area: "",
			stage: "",
			language: "",
			license: "CC BY-SA",
			author: "",
			confirm: !1
		}), O = /* @__PURE__ */ mn(null), k = /* @__PURE__ */ G("file"), A = /* @__PURE__ */ G(""), j = 0, oe = !0, M = $(() => f(h.value.games, "area")), N = $(() => u(h.value.games)), P = v.join(",");
		function F(e, ...t) {
			return h.value.language, n(e, ...t);
		}
		function se(e) {
			return e >= 1048576 ? `${(e / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
		}
		function I(e) {
			return p.has(e?.code) ? e.code : e?.status === 401 ? "package_error_session" : "package_error";
		}
		function L(e) {
			if (!e) return "package_error_no_file";
			let t = e.name.toLowerCase();
			return v.some((e) => t.endsWith(e)) ? e.size > y ? "package_too_large" : e.size ? "" : "package_empty" : "package_extension_not_allowed";
		}
		function ce(e) {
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
		function le(e) {
			S.value || (k.value = e, C.value = "", w.value = !1);
		}
		function ue() {
			A.value = "", Object.assign(D, {
				title: "",
				description: "",
				area: "",
				stage: "",
				language: "",
				license: "CC BY-SA",
				author: "",
				confirm: !1
			}), O.value = null, b.value && (b.value.value = ""), C.value = "", w.value = !1;
		}
		function de() {
			++j, g.value?.close(), ue(), E.value = "";
		}
		function fe(e) {
			(e.epoch !== h.value.epoch || e.backendMode !== h.value.backendMode) && de(), h.value = {
				...e,
				language: t()
			};
		}
		async function pe() {
			let e = j;
			ae.value = !0;
			try {
				let t = await x();
				e === j && (T.value = t);
			} catch {
				e === j && (T.value = []);
			} finally {
				e === j && (ae.value = !1);
			}
		}
		async function me() {
			oe && h.value.backendMode === "remote" && h.value.epoch === m.preferenceEpoch && !S.value && (ue(), ++j, g.value.showModal(), pe(), await Rn(), b.value?.focus());
		}
		function he(e) {
			O.value = e.target.files?.[0] || null;
			let t = O.value ? L(O.value) : "";
			C.value = t, w.value = !!t;
		}
		async function ge() {
			try {
				await s.onChanged?.();
			} catch {}
		}
		async function _e() {
			if (S.value || !oe) return;
			let e = k.value === "link", t = (e ? D.title.trim() && R(A.value.trim()) ? "" : "resource_invalid" : L(O.value)) || (D.confirm ? "" : "package_error_confirm");
			if (t) {
				C.value = t, w.value = !0;
				return;
			}
			let n = j;
			S.value = !0, w.value = !1, C.value = e ? ce(A.value.trim()) ? "link_checking" : "link_publishing" : "package_uploading";
			try {
				if (e) {
					if (await re({
						title: D.title.trim(),
						url: A.value.trim(),
						notes: D.description,
						area: D.area || "General",
						language: D.language,
						name: D.author
					}, !0), n !== j) return;
					ue(), C.value = "link_published", await ge();
					return;
				}
				if (await ie(O.value, {
					Title: D.title,
					Description: D.description,
					Subject: D.area,
					Stage: D.stage,
					Language: D.language,
					License: D.license,
					Author: D.author
				}), n !== j) return;
				ue(), C.value = "package_published", await Promise.all([pe(), ge()]);
			} catch (e) {
				n === j && (C.value = e?.detail === "gemini_chat_not_resource" ? "link_gemini_chat" : k.value === "link" ? "link_publish_error" : I(e), w.value = !0);
			} finally {
				S.value = !1;
			}
		}
		function ve(e) {
			S.value || (E.value = e, te.value.value = "", te.value.click());
		}
		async function ye(e) {
			let t = e.target.files?.[0], n = E.value;
			if (!t || !n) return;
			let r = L(t);
			if (r) {
				C.value = r, w.value = !0;
				return;
			}
			let i = j;
			S.value = !0, w.value = !1, C.value = "package_uploading";
			try {
				if (await ne(n, t), i !== j) return;
				C.value = "package_replaced", await Promise.all([pe(), ge()]);
			} catch (e) {
				i === j && (C.value = I(e), w.value = !0);
			} finally {
				S.value = !1, E.value = "";
			}
		}
		async function be(e) {
			if (S.value || !window.confirm(F("package_delete_confirm", e.title))) return;
			let t = j;
			S.value = !0, w.value = !1, C.value = "";
			try {
				if (await ee(e.package_id), t !== j) return;
				C.value = "package_deleted", await Promise.all([pe(), ge()]);
			} catch (e) {
				t === j && (C.value = I(e), w.value = !0);
			} finally {
				S.value = !1;
			}
		}
		function xe(e) {
			_(e.play_url, e.title);
		}
		function Se() {
			oe = !1, de();
		}
		function Ce() {
			oe = !0;
		}
		return Nr(() => {
			window.addEventListener("pagehide", Se), window.addEventListener("pageshow", Ce);
		}), Pr(() => {
			Se(), window.removeEventListener("pagehide", Se), window.removeEventListener("pageshow", Ce);
		}), o({
			setContext: fe,
			open: me
		}), (t, n) => (Y(), X("dialog", {
			ref_key: "dialog",
			ref: g,
			id: "packageDialog",
			class: "submit-dialog package-dialog",
			"aria-labelledby": "packageDialogTitle",
			onCancel: n[10] ||= (e) => {
				e.target === g.value && de();
			},
			onClick: n[11] ||= (e) => {
				e.target === g.value && de();
			}
		}, [
			Z("h2", xc, z(F("package_dialog_title")), 1),
			Z("div", {
				class: "package-kind",
				role: "radiogroup",
				"aria-label": F("package_kind_label")
			}, [Z("label", null, [Z("input", {
				id: "packageKindFile",
				type: "radio",
				name: "packageKind",
				value: "file",
				checked: k.value === "file",
				disabled: S.value,
				onChange: n[0] ||= (e) => le("file")
			}, null, 40, Cc), Z("span", null, z(F("package_kind_file")), 1)]), Z("label", null, [Z("input", {
				id: "packageKindLink",
				type: "radio",
				name: "packageKind",
				value: "link",
				checked: k.value === "link",
				disabled: S.value,
				onChange: n[1] ||= (e) => le("link")
			}, null, 40, wc), Z("span", null, z(F("package_kind_link")), 1)])], 8, Sc),
			Z("p", Tc, z(F(k.value === "link" ? "link_publish_intro" : "package_intro")), 1),
			Z("form", {
				id: "packageForm",
				onSubmit: Do(_e, ["prevent"])
			}, [
				Z("fieldset", {
					class: "submit-fields",
					disabled: S.value
				}, [
					k.value === "link" ? (Y(), X("label", Dc, [Z("span", null, z(F("submit_field_url")), 1), q(Z("input", {
						id: "packageUrl",
						"onUpdate:modelValue": n[2] ||= (e) => A.value = e,
						type: "url",
						inputmode: "url",
						placeholder: "https://",
						maxlength: "2048",
						required: ""
					}, null, 512), [[go, A.value]])])) : (Y(), X("label", Oc, [
						Z("span", null, z(F("package_field_file")), 1),
						Z("input", {
							ref_key: "fileInput",
							ref: b,
							id: "packageFile",
							type: "file",
							accept: K(P),
							required: "",
							onChange: he
						}, null, 40, kc),
						Z("small", null, z(F("package_field_file_help")), 1)
					])),
					k.value === "file" ? (Y(), X("details", Ac, [
						Z("summary", null, z(F("package_guide_title")), 1),
						Z("dl", null, [(Y(), X(J, null, Ir([
							"html",
							"zip",
							"scorm",
							"elpx",
							"h5p"
						], (e) => (Y(), X(J, { key: e }, [Z("dt", null, z(F("package_guide_" + e + "_name")), 1), Z("dd", null, z(F("package_guide_" + e)), 1)], 64))), 64))]),
						Z("p", jc, z(F("package_guide_tips_title")), 1),
						Z("ul", null, [(Y(), X(J, null, Ir([
							"index",
							"paths",
							"case",
							"browser",
							"external",
							"limits"
						], (e) => Z("li", { key: e }, z(F("package_guide_tip_" + e)), 1)), 64))])
					])) : Q("", !0),
					Z("label", null, [
						Z("span", null, z(F("package_field_title")), 1),
						q(Z("input", {
							id: "packageTitle",
							"onUpdate:modelValue": n[3] ||= (e) => D.title = e,
							maxlength: "200",
							required: k.value === "link"
						}, null, 8, Mc), [[go, D.title]]),
						k.value === "file" ? (Y(), X("small", Nc, z(F("package_field_title_help")), 1)) : Q("", !0)
					]),
					Z("label", null, [Z("span", null, z(F("package_field_description")), 1), q(Z("textarea", {
						id: "packageDescription",
						"onUpdate:modelValue": n[4] ||= (e) => D.description = e,
						rows: "3",
						maxlength: "2000"
					}, null, 512), [[go, D.description]])]),
					Z("label", null, [Z("span", null, z(F("area_label")), 1), q(Z("select", {
						id: "packageArea",
						"onUpdate:modelValue": n[5] ||= (e) => D.area = e
					}, [n[12] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, Ir(M.value, (t) => (Y(), X("option", {
						key: t,
						value: t
					}, z(K(e)(t)), 9, Pc))), 128))], 512), [[bo, D.area]])]),
					k.value === "file" ? (Y(), X("label", Fc, [Z("span", null, z(F("level_label")), 1), q(Z("select", {
						id: "packageStage",
						"onUpdate:modelValue": n[6] ||= (e) => D.stage = e
					}, [n[13] ||= Z("option", { value: "" }, "—", -1), (Y(), X(J, null, Ir(c, (e) => Z("option", {
						key: e,
						value: e
					}, z(K(i)(e)), 9, Ic)), 64))], 512), [[bo, D.stage]])])) : Q("", !0),
					Z("label", null, [Z("span", null, z(F("language_label")), 1), q(Z("select", {
						id: "packageLanguage",
						"onUpdate:modelValue": n[7] ||= (e) => D.language = e
					}, [n[14] ||= Z("option", { value: "" }, "—", -1), (Y(!0), X(J, null, Ir(N.value, (e) => (Y(), X("option", {
						key: e,
						value: e
					}, z(K(r)(e)), 9, Lc))), 128))], 512), [[bo, D.language]])]),
					k.value === "file" ? (Y(), X("fieldset", Rc, [Z("legend", null, z(F("package_field_license")), 1), (Y(), X(J, null, Ir(l, (e) => Z("label", {
						key: e,
						class: "package-license"
					}, [q(Z("input", {
						type: "radio",
						name: "packageLicense",
						value: e,
						"onUpdate:modelValue": (e) => D.license = e
					}, null, 8, zc), [[yo, D.license]]), Z("span", null, [Z("strong", null, z(e), 1), Zi(" — " + z(F(d[e])), 1)])])), 64))])) : Q("", !0),
					Z("label", null, [
						Z("span", null, z(F("package_field_author")), 1),
						q(Z("input", {
							id: "packageAuthor",
							"onUpdate:modelValue": n[8] ||= (e) => D.author = e,
							maxlength: "120"
						}, null, 512), [[go, D.author]]),
						Z("small", null, z(F("package_field_author_help")), 1)
					]),
					Z("label", Bc, [q(Z("input", {
						id: "packageConfirm",
						type: "checkbox",
						"onUpdate:modelValue": n[9] ||= (e) => D.confirm = e
					}, null, 512), [[_o, D.confirm]]), Z("span", null, z(F("package_confirm")), 1)])
				], 8, Ec),
				C.value ? (Y(), X("p", {
					key: 0,
					id: "packageFeedback",
					class: Pe(["submit-feedback", {
						error: w.value,
						ok: !w.value && ![
							"package_uploading",
							"link_publishing",
							"link_checking"
						].includes(C.value)
					}]),
					role: w.value ? "alert" : "status"
				}, z(F(C.value)), 11, Vc)) : Q("", !0),
				Z("div", Hc, [Z("button", {
					id: "packageCancelBtn",
					type: "button",
					class: "btn-auth secondary",
					onClick: de
				}, z(F("dialog_close")), 1), Z("button", {
					id: "packageSendBtn",
					class: "btn-auth",
					disabled: S.value
				}, z(F("package_send")), 9, Uc)])
			], 32),
			Z("section", Wc, [
				Z("h3", Gc, z(F("package_mine_title")), 1),
				ae.value && !T.value.length ? (Y(), X("p", Kc, z(F("catalogue_loading")), 1)) : T.value.length ? (Y(), X("ul", Jc, [(Y(!0), X(J, null, Ir(T.value, (e) => (Y(), X("li", { key: e.package_id }, [
					Z("span", Yc, z(e.title), 1),
					Z("span", Xc, z((e.format || "").toUpperCase()), 1),
					Z("span", Zc, z(se(e.metadata_json?.size || 0)), 1),
					Z("span", Qc, [
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => xe(e)
						}, z(F("package_open")), 9, $c),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => ve(e.package_id)
						}, z(F("package_replace")), 9, el),
						Z("button", {
							type: "button",
							class: "btn-auth secondary",
							disabled: S.value,
							onClick: (t) => be(e)
						}, z(F("package_delete")), 9, tl)
					])
				]))), 128))])) : (Y(), X("p", qc, z(F("package_mine_empty")), 1)),
				Z("input", {
					ref_key: "replaceInput",
					ref: te,
					id: "packageReplaceFile",
					type: "file",
					accept: K(P),
					hidden: "",
					onChange: ye
				}, null, 40, nl)
			])
		], 544));
	}
};
// src/catalogue/main.js
function il(e, t) {
	return jo(Rs, t).mount(e);
}
function al(e, t) {
	return jo(tc, t).mount(e);
}
function ol(e, t) {
	return jo(lc, t).mount(e);
}
function sl(e, t) {
	return jo(bc, t).mount(e);
}
function cl(e, t) {
	return jo(rl, t).mount(e);
}
export { al as mountAccess, il as mountCatalogue, cl as mountPackageUpload, sl as mountReviews, ol as mountSources };
