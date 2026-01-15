var Nv = Object.defineProperty;
var Rv = (e, t, r) => t in e ? Nv(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : e[t] = r;
var Sr = (e, t, r) => Rv(e, typeof t != "symbol" ? t + "" : t, r);
function Ov(e, t) {
    for (var r = 0; r < t.length; r++) {
        const n = t[r];
        if (typeof n != "string" && !Array.isArray(n)) {
            for (const s in n)
                if (s !== "default" && !(s in e)) {
                    const o = Object.getOwnPropertyDescriptor(n, s);
                    o && Object.defineProperty(e, s, o.get ? o : {
                        enumerable: !0,
                        get: () => n[s]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]'))
        n(s);
    new MutationObserver(s => {
        for (const o of s)
            if (o.type === "childList")
                for (const i of o.addedNodes)
                    i.tagName === "LINK" && i.rel === "modulepreload" && n(i)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(s) {
        const o = {};
        return s.integrity && (o.integrity = s.integrity),
        s.referrerPolicy && (o.referrerPolicy = s.referrerPolicy),
        s.crossOrigin === "use-credentials" ? o.credentials = "include" : s.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin",
        o
    }
    function n(s) {
        if (s.ep)
            return;
        s.ep = !0;
        const o = r(s);
        fetch(s.href, o)
    }
}
)();
function th(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
function rh(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == "function") {
        var r = function n() {
            return this instanceof n ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        r.prototype = t.prototype
    } else
        r = {};
    return Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(n) {
        var s = Object.getOwnPropertyDescriptor(e, n);
        Object.defineProperty(r, n, s.get ? s : {
            enumerable: !0,
            get: function() {
                return e[n]
            }
        })
    }),
    r
}
var nh = {
    exports: {}
}
  , zi = {}
  , sh = {
    exports: {}
}
  , z = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gs = Symbol.for("react.element")
  , Av = Symbol.for("react.portal")
  , Iv = Symbol.for("react.fragment")
  , $v = Symbol.for("react.strict_mode")
  , Lv = Symbol.for("react.profiler")
  , Dv = Symbol.for("react.provider")
  , Uv = Symbol.for("react.context")
  , Mv = Symbol.for("react.forward_ref")
  , Fv = Symbol.for("react.suspense")
  , zv = Symbol.for("react.memo")
  , Bv = Symbol.for("react.lazy")
  , Hc = Symbol.iterator;
function Vv(e) {
    return e === null || typeof e != "object" ? null : (e = Hc && e[Hc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var oh = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , ih = Object.assign
  , ah = {};
function Dn(e, t, r) {
    this.props = e,
    this.context = t,
    this.refs = ah,
    this.updater = r || oh
}
Dn.prototype.isReactComponent = {};
Dn.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Dn.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function lh() {}
lh.prototype = Dn.prototype;
function Su(e, t, r) {
    this.props = e,
    this.context = t,
    this.refs = ah,
    this.updater = r || oh
}
var Cu = Su.prototype = new lh;
Cu.constructor = Su;
ih(Cu, Dn.prototype);
Cu.isPureReactComponent = !0;
var Kc = Array.isArray
  , uh = Object.prototype.hasOwnProperty
  , Tu = {
    current: null
}
  , ch = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function dh(e, t, r) {
    var n, s = {}, o = null, i = null;
    if (t != null)
        for (n in t.ref !== void 0 && (i = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t)
            uh.call(t, n) && !ch.hasOwnProperty(n) && (s[n] = t[n]);
    var a = arguments.length - 2;
    if (a === 1)
        s.children = r;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        s.children = l
    }
    if (e && e.defaultProps)
        for (n in a = e.defaultProps,
        a)
            s[n] === void 0 && (s[n] = a[n]);
    return {
        $$typeof: Gs,
        type: e,
        key: o,
        ref: i,
        props: s,
        _owner: Tu.current
    }
}
function Wv(e, t) {
    return {
        $$typeof: Gs,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function ju(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Gs
}
function Hv(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(r) {
        return t[r]
    })
}
var qc = /\/+/g;
function da(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Hv("" + e.key) : t.toString(36)
}
function Vo(e, t, r, n, s) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var i = !1;
    if (e === null)
        i = !0;
    else
        switch (o) {
        case "string":
        case "number":
            i = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case Gs:
            case Av:
                i = !0
            }
        }
    if (i)
        return i = e,
        s = s(i),
        e = n === "" ? "." + da(i, 0) : n,
        Kc(s) ? (r = "",
        e != null && (r = e.replace(qc, "$&/") + "/"),
        Vo(s, t, r, "", function(u) {
            return u
        })) : s != null && (ju(s) && (s = Wv(s, r + (!s.key || i && i.key === s.key ? "" : ("" + s.key).replace(qc, "$&/") + "/") + e)),
        t.push(s)),
        1;
    if (i = 0,
    n = n === "" ? "." : n + ":",
    Kc(e))
        for (var a = 0; a < e.length; a++) {
            o = e[a];
            var l = n + da(o, a);
            i += Vo(o, t, r, l, s)
        }
    else if (l = Vv(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(o = e.next()).done; )
            o = o.value,
            l = n + da(o, a++),
            i += Vo(o, t, r, l, s);
    else if (o === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return i
}
function lo(e, t, r) {
    if (e == null)
        return e;
    var n = []
      , s = 0;
    return Vo(e, n, "", "", function(o) {
        return t.call(r, o, s++)
    }),
    n
}
function Kv(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(r) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = r)
        }, function(r) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = r)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Ie = {
    current: null
}
  , Wo = {
    transition: null
}
  , qv = {
    ReactCurrentDispatcher: Ie,
    ReactCurrentBatchConfig: Wo,
    ReactCurrentOwner: Tu
};
function fh() {
    throw Error("act(...) is not supported in production builds of React.")
}
z.Children = {
    map: lo,
    forEach: function(e, t, r) {
        lo(e, function() {
            t.apply(this, arguments)
        }, r)
    },
    count: function(e) {
        var t = 0;
        return lo(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return lo(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!ju(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
z.Component = Dn;
z.Fragment = Iv;
z.Profiler = Lv;
z.PureComponent = Su;
z.StrictMode = $v;
z.Suspense = Fv;
z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qv;
z.act = fh;
z.cloneElement = function(e, t, r) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var n = ih({}, e.props)
      , s = e.key
      , o = e.ref
      , i = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref,
        i = Tu.current),
        t.key !== void 0 && (s = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            uh.call(t, l) && !ch.hasOwnProperty(l) && (n[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        n.children = r;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        n.children = a
    }
    return {
        $$typeof: Gs,
        type: e.type,
        key: s,
        ref: o,
        props: n,
        _owner: i
    }
}
;
z.createContext = function(e) {
    return e = {
        $$typeof: Uv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: Dv,
        _context: e
    },
    e.Consumer = e
}
;
z.createElement = dh;
z.createFactory = function(e) {
    var t = dh.bind(null, e);
    return t.type = e,
    t
}
;
z.createRef = function() {
    return {
        current: null
    }
}
;
z.forwardRef = function(e) {
    return {
        $$typeof: Mv,
        render: e
    }
}
;
z.isValidElement = ju;
z.lazy = function(e) {
    return {
        $$typeof: Bv,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Kv
    }
}
;
z.memo = function(e, t) {
    return {
        $$typeof: zv,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
z.startTransition = function(e) {
    var t = Wo.transition;
    Wo.transition = {};
    try {
        e()
    } finally {
        Wo.transition = t
    }
}
;
z.unstable_act = fh;
z.useCallback = function(e, t) {
    return Ie.current.useCallback(e, t)
}
;
z.useContext = function(e) {
    return Ie.current.useContext(e)
}
;
z.useDebugValue = function() {}
;
z.useDeferredValue = function(e) {
    return Ie.current.useDeferredValue(e)
}
;
z.useEffect = function(e, t) {
    return Ie.current.useEffect(e, t)
}
;
z.useId = function() {
    return Ie.current.useId()
}
;
z.useImperativeHandle = function(e, t, r) {
    return Ie.current.useImperativeHandle(e, t, r)
}
;
z.useInsertionEffect = function(e, t) {
    return Ie.current.useInsertionEffect(e, t)
}
;
z.useLayoutEffect = function(e, t) {
    return Ie.current.useLayoutEffect(e, t)
}
;
z.useMemo = function(e, t) {
    return Ie.current.useMemo(e, t)
}
;
z.useReducer = function(e, t, r) {
    return Ie.current.useReducer(e, t, r)
}
;
z.useRef = function(e) {
    return Ie.current.useRef(e)
}
;
z.useState = function(e) {
    return Ie.current.useState(e)
}
;
z.useSyncExternalStore = function(e, t, r) {
    return Ie.current.useSyncExternalStore(e, t, r)
}
;
z.useTransition = function() {
    return Ie.current.useTransition()
}
;
z.version = "18.3.1";
sh.exports = z;
var y = sh.exports;
const Ee = th(y)
  , Gv = Ov({
    __proto__: null,
    default: Ee
}, [y]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jv = y
  , Yv = Symbol.for("react.element")
  , Qv = Symbol.for("react.fragment")
  , Xv = Object.prototype.hasOwnProperty
  , Zv = Jv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , ey = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function hh(e, t, r) {
    var n, s = {}, o = null, i = null;
    r !== void 0 && (o = "" + r),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
    for (n in t)
        Xv.call(t, n) && !ey.hasOwnProperty(n) && (s[n] = t[n]);
    if (e && e.defaultProps)
        for (n in t = e.defaultProps,
        t)
            s[n] === void 0 && (s[n] = t[n]);
    return {
        $$typeof: Yv,
        type: e,
        key: o,
        ref: i,
        props: s,
        _owner: Zv.current
    }
}
zi.Fragment = Qv;
zi.jsx = hh;
zi.jsxs = hh;
nh.exports = zi;
var d = nh.exports
  , ph = {
    exports: {}
}
  , et = {}
  , mh = {
    exports: {}
}
  , gh = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(T, L) {
        var U = T.length;
        T.push(L);
        e: for (; 0 < U; ) {
            var W = U - 1 >>> 1
              , H = T[W];
            if (0 < s(H, L))
                T[W] = L,
                T[U] = H,
                U = W;
            else
                break e
        }
    }
    function r(T) {
        return T.length === 0 ? null : T[0]
    }
    function n(T) {
        if (T.length === 0)
            return null;
        var L = T[0]
          , U = T.pop();
        if (U !== L) {
            T[0] = U;
            e: for (var W = 0, H = T.length, G = H >>> 1; W < G; ) {
                var Z = 2 * (W + 1) - 1
                  , Qt = T[Z]
                  , St = Z + 1
                  , re = T[St];
                if (0 > s(Qt, U))
                    St < H && 0 > s(re, Qt) ? (T[W] = re,
                    T[St] = U,
                    W = St) : (T[W] = Qt,
                    T[Z] = U,
                    W = Z);
                else if (St < H && 0 > s(re, U))
                    T[W] = re,
                    T[St] = U,
                    W = St;
                else
                    break e
            }
        }
        return L
    }
    function s(T, L) {
        var U = T.sortIndex - L.sortIndex;
        return U !== 0 ? U : T.id - L.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var i = Date
          , a = i.now();
        e.unstable_now = function() {
            return i.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , f = null
      , h = 3
      , g = !1
      , x = !1
      , w = !1
      , b = typeof setTimeout == "function" ? setTimeout : null
      , v = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function m(T) {
        for (var L = r(u); L !== null; ) {
            if (L.callback === null)
                n(u);
            else if (L.startTime <= T)
                n(u),
                L.sortIndex = L.expirationTime,
                t(l, L);
            else
                break;
            L = r(u)
        }
    }
    function _(T) {
        if (w = !1,
        m(T),
        !x)
            if (r(l) !== null)
                x = !0,
                le(k);
            else {
                var L = r(u);
                L !== null && be(_, L.startTime - T)
            }
    }
    function k(T, L) {
        x = !1,
        w && (w = !1,
        v(S),
        S = -1),
        g = !0;
        var U = h;
        try {
            for (m(L),
            f = r(l); f !== null && (!(f.expirationTime > L) || T && !X()); ) {
                var W = f.callback;
                if (typeof W == "function") {
                    f.callback = null,
                    h = f.priorityLevel;
                    var H = W(f.expirationTime <= L);
                    L = e.unstable_now(),
                    typeof H == "function" ? f.callback = H : f === r(l) && n(l),
                    m(L)
                } else
                    n(l);
                f = r(l)
            }
            if (f !== null)
                var G = !0;
            else {
                var Z = r(u);
                Z !== null && be(_, Z.startTime - L),
                G = !1
            }
            return G
        } finally {
            f = null,
            h = U,
            g = !1
        }
    }
    var E = !1
      , C = null
      , S = -1
      , O = 5
      , I = -1;
    function X() {
        return !(e.unstable_now() - I < O)
    }
    function we() {
        if (C !== null) {
            var T = e.unstable_now();
            I = T;
            var L = !0;
            try {
                L = C(!0, T)
            } finally {
                L ? Be() : (E = !1,
                C = null)
            }
        } else
            E = !1
    }
    var Be;
    if (typeof p == "function")
        Be = function() {
            p(we)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var M = new MessageChannel
          , ce = M.port2;
        M.port1.onmessage = we,
        Be = function() {
            ce.postMessage(null)
        }
    } else
        Be = function() {
            b(we, 0)
        }
        ;
    function le(T) {
        C = T,
        E || (E = !0,
        Be())
    }
    function be(T, L) {
        S = b(function() {
            T(e.unstable_now())
        }, L)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(T) {
        T.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        x || g || (x = !0,
        le(k))
    }
    ,
    e.unstable_forceFrameRate = function(T) {
        0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : O = 0 < T ? Math.floor(1e3 / T) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return h
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return r(l)
    }
    ,
    e.unstable_next = function(T) {
        switch (h) {
        case 1:
        case 2:
        case 3:
            var L = 3;
            break;
        default:
            L = h
        }
        var U = h;
        h = L;
        try {
            return T()
        } finally {
            h = U
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(T, L) {
        switch (T) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            T = 3
        }
        var U = h;
        h = T;
        try {
            return L()
        } finally {
            h = U
        }
    }
    ,
    e.unstable_scheduleCallback = function(T, L, U) {
        var W = e.unstable_now();
        switch (typeof U == "object" && U !== null ? (U = U.delay,
        U = typeof U == "number" && 0 < U ? W + U : W) : U = W,
        T) {
        case 1:
            var H = -1;
            break;
        case 2:
            H = 250;
            break;
        case 5:
            H = 1073741823;
            break;
        case 4:
            H = 1e4;
            break;
        default:
            H = 5e3
        }
        return H = U + H,
        T = {
            id: c++,
            callback: L,
            priorityLevel: T,
            startTime: U,
            expirationTime: H,
            sortIndex: -1
        },
        U > W ? (T.sortIndex = U,
        t(u, T),
        r(l) === null && T === r(u) && (w ? (v(S),
        S = -1) : w = !0,
        be(_, U - W))) : (T.sortIndex = H,
        t(l, T),
        x || g || (x = !0,
        le(k))),
        T
    }
    ,
    e.unstable_shouldYield = X,
    e.unstable_wrapCallback = function(T) {
        var L = h;
        return function() {
            var U = h;
            h = L;
            try {
                return T.apply(this, arguments)
            } finally {
                h = U
            }
        }
    }
}
)(gh);
mh.exports = gh;
var ty = mh.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ry = y
  , Ze = ty;
function j(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, r = 1; r < arguments.length; r++)
        t += "&args[]=" + encodeURIComponent(arguments[r]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var vh = new Set
  , Ss = {};
function Jr(e, t) {
    jn(e, t),
    jn(e + "Capture", t)
}
function jn(e, t) {
    for (Ss[e] = t,
    e = 0; e < t.length; e++)
        vh.add(t[e])
}
var Wt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , sl = Object.prototype.hasOwnProperty
  , ny = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Gc = {}
  , Jc = {};
function sy(e) {
    return sl.call(Jc, e) ? !0 : sl.call(Gc, e) ? !1 : ny.test(e) ? Jc[e] = !0 : (Gc[e] = !0,
    !1)
}
function oy(e, t, r, n) {
    if (r !== null && r.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return n ? !1 : r !== null ? !r.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function iy(e, t, r, n) {
    if (t === null || typeof t > "u" || oy(e, t, r, n))
        return !0;
    if (n)
        return !1;
    if (r !== null)
        switch (r.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function $e(e, t, r, n, s, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = n,
    this.attributeNamespace = s,
    this.mustUseProperty = r,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = o,
    this.removeEmptyString = i
}
var Te = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Te[e] = new $e(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Te[t] = new $e(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Te[e] = new $e(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Te[e] = new $e(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Te[e] = new $e(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Te[e] = new $e(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Te[e] = new $e(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Te[e] = new $e(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Te[e] = new $e(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Pu = /[\-:]([a-z])/g;
function Nu(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Pu, Nu);
    Te[t] = new $e(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Pu, Nu);
    Te[t] = new $e(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Pu, Nu);
    Te[t] = new $e(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Te[e] = new $e(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Te.xlinkHref = new $e("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Te[e] = new $e(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Ru(e, t, r, n) {
    var s = Te.hasOwnProperty(t) ? Te[t] : null;
    (s !== null ? s.type !== 0 : n || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (iy(t, r, s, n) && (r = null),
    n || s === null ? sy(t) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, "" + r)) : s.mustUseProperty ? e[s.propertyName] = r === null ? s.type === 3 ? !1 : "" : r : (t = s.attributeName,
    n = s.attributeNamespace,
    r === null ? e.removeAttribute(t) : (s = s.type,
    r = s === 3 || s === 4 && r === !0 ? "" : "" + r,
    n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r))))
}
var Yt = ry.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , uo = Symbol.for("react.element")
  , ln = Symbol.for("react.portal")
  , un = Symbol.for("react.fragment")
  , Ou = Symbol.for("react.strict_mode")
  , ol = Symbol.for("react.profiler")
  , yh = Symbol.for("react.provider")
  , wh = Symbol.for("react.context")
  , Au = Symbol.for("react.forward_ref")
  , il = Symbol.for("react.suspense")
  , al = Symbol.for("react.suspense_list")
  , Iu = Symbol.for("react.memo")
  , rr = Symbol.for("react.lazy")
  , xh = Symbol.for("react.offscreen")
  , Yc = Symbol.iterator;
function Jn(e) {
    return e === null || typeof e != "object" ? null : (e = Yc && e[Yc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ie = Object.assign, fa;
function as(e) {
    if (fa === void 0)
        try {
            throw Error()
        } catch (r) {
            var t = r.stack.trim().match(/\n( *(at )?)/);
            fa = t && t[1] || ""
        }
    return `
` + fa + e
}
var ha = !1;
function pa(e, t) {
    if (!e || ha)
        return "";
    ha = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var n = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    n = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                n = u
            }
            e()
        }
    } catch (u) {
        if (u && n && typeof u.stack == "string") {
            for (var s = u.stack.split(`
`), o = n.stack.split(`
`), i = s.length - 1, a = o.length - 1; 1 <= i && 0 <= a && s[i] !== o[a]; )
                a--;
            for (; 1 <= i && 0 <= a; i--,
            a--)
                if (s[i] !== o[a]) {
                    if (i !== 1 || a !== 1)
                        do
                            if (i--,
                            a--,
                            0 > a || s[i] !== o[a]) {
                                var l = `
` + s[i].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= i && 0 <= a);
                    break
                }
        }
    } finally {
        ha = !1,
        Error.prepareStackTrace = r
    }
    return (e = e ? e.displayName || e.name : "") ? as(e) : ""
}
function ay(e) {
    switch (e.tag) {
    case 5:
        return as(e.type);
    case 16:
        return as("Lazy");
    case 13:
        return as("Suspense");
    case 19:
        return as("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = pa(e.type, !1),
        e;
    case 11:
        return e = pa(e.type.render, !1),
        e;
    case 1:
        return e = pa(e.type, !0),
        e;
    default:
        return ""
    }
}
function ll(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case un:
        return "Fragment";
    case ln:
        return "Portal";
    case ol:
        return "Profiler";
    case Ou:
        return "StrictMode";
    case il:
        return "Suspense";
    case al:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case wh:
            return (e.displayName || "Context") + ".Consumer";
        case yh:
            return (e._context.displayName || "Context") + ".Provider";
        case Au:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Iu:
            return t = e.displayName || null,
            t !== null ? t : ll(e.type) || "Memo";
        case rr:
            t = e._payload,
            e = e._init;
            try {
                return ll(e(t))
            } catch {}
        }
    return null
}
function ly(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return ll(t);
    case 8:
        return t === Ou ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function vr(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function _h(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function uy(e) {
    var t = _h(e) ? "checked" : "value"
      , r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , n = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
        var s = r.get
          , o = r.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(i) {
                n = "" + i,
                o.call(this, i)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: r.enumerable
        }),
        {
            getValue: function() {
                return n
            },
            setValue: function(i) {
                n = "" + i
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function co(e) {
    e._valueTracker || (e._valueTracker = uy(e))
}
function bh(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var r = t.getValue()
      , n = "";
    return e && (n = _h(e) ? e.checked ? "true" : "false" : e.value),
    e = n,
    e !== r ? (t.setValue(e),
    !0) : !1
}
function ai(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function ul(e, t) {
    var r = t.checked;
    return ie({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: r ?? e._wrapperState.initialChecked
    })
}
function Qc(e, t) {
    var r = t.defaultValue == null ? "" : t.defaultValue
      , n = t.checked != null ? t.checked : t.defaultChecked;
    r = vr(t.value != null ? t.value : r),
    e._wrapperState = {
        initialChecked: n,
        initialValue: r,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function kh(e, t) {
    t = t.checked,
    t != null && Ru(e, "checked", t, !1)
}
function cl(e, t) {
    kh(e, t);
    var r = vr(t.value)
      , n = t.type;
    if (r != null)
        n === "number" ? (r === 0 && e.value === "" || e.value != r) && (e.value = "" + r) : e.value !== "" + r && (e.value = "" + r);
    else if (n === "submit" || n === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? dl(e, t.type, r) : t.hasOwnProperty("defaultValue") && dl(e, t.type, vr(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function Xc(e, t, r) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var n = t.type;
        if (!(n !== "submit" && n !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        r || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    r = e.name,
    r !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    r !== "" && (e.name = r)
}
function dl(e, t, r) {
    (t !== "number" || ai(e.ownerDocument) !== e) && (r == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + r && (e.defaultValue = "" + r))
}
var ls = Array.isArray;
function xn(e, t, r, n) {
    if (e = e.options,
    t) {
        t = {};
        for (var s = 0; s < r.length; s++)
            t["$" + r[s]] = !0;
        for (r = 0; r < e.length; r++)
            s = t.hasOwnProperty("$" + e[r].value),
            e[r].selected !== s && (e[r].selected = s),
            s && n && (e[r].defaultSelected = !0)
    } else {
        for (r = "" + vr(r),
        t = null,
        s = 0; s < e.length; s++) {
            if (e[s].value === r) {
                e[s].selected = !0,
                n && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}
function fl(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(j(91));
    return ie({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Zc(e, t) {
    var r = t.value;
    if (r == null) {
        if (r = t.children,
        t = t.defaultValue,
        r != null) {
            if (t != null)
                throw Error(j(92));
            if (ls(r)) {
                if (1 < r.length)
                    throw Error(j(93));
                r = r[0]
            }
            t = r
        }
        t == null && (t = ""),
        r = t
    }
    e._wrapperState = {
        initialValue: vr(r)
    }
}
function Eh(e, t) {
    var r = vr(t.value)
      , n = vr(t.defaultValue);
    r != null && (r = "" + r,
    r !== e.value && (e.value = r),
    t.defaultValue == null && e.defaultValue !== r && (e.defaultValue = r)),
    n != null && (e.defaultValue = "" + n)
}
function ed(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function Sh(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function hl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Sh(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var fo, Ch = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, r, n, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, r, n, s)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (fo = fo || document.createElement("div"),
        fo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = fo.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Cs(e, t) {
    if (t) {
        var r = e.firstChild;
        if (r && r === e.lastChild && r.nodeType === 3) {
            r.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var fs = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , cy = ["Webkit", "ms", "Moz", "O"];
Object.keys(fs).forEach(function(e) {
    cy.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        fs[t] = fs[e]
    })
});
function Th(e, t, r) {
    return t == null || typeof t == "boolean" || t === "" ? "" : r || typeof t != "number" || t === 0 || fs.hasOwnProperty(e) && fs[e] ? ("" + t).trim() : t + "px"
}
function jh(e, t) {
    e = e.style;
    for (var r in t)
        if (t.hasOwnProperty(r)) {
            var n = r.indexOf("--") === 0
              , s = Th(r, t[r], n);
            r === "float" && (r = "cssFloat"),
            n ? e.setProperty(r, s) : e[r] = s
        }
}
var dy = ie({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function pl(e, t) {
    if (t) {
        if (dy[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(j(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(j(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(j(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(j(62))
    }
}
function ml(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var gl = null;
function $u(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var vl = null
  , _n = null
  , bn = null;
function td(e) {
    if (e = Qs(e)) {
        if (typeof vl != "function")
            throw Error(j(280));
        var t = e.stateNode;
        t && (t = Ki(t),
        vl(e.stateNode, e.type, t))
    }
}
function Ph(e) {
    _n ? bn ? bn.push(e) : bn = [e] : _n = e
}
function Nh() {
    if (_n) {
        var e = _n
          , t = bn;
        if (bn = _n = null,
        td(e),
        t)
            for (e = 0; e < t.length; e++)
                td(t[e])
    }
}
function Rh(e, t) {
    return e(t)
}
function Oh() {}
var ma = !1;
function Ah(e, t, r) {
    if (ma)
        return e(t, r);
    ma = !0;
    try {
        return Rh(e, t, r)
    } finally {
        ma = !1,
        (_n !== null || bn !== null) && (Oh(),
        Nh())
    }
}
function Ts(e, t) {
    var r = e.stateNode;
    if (r === null)
        return null;
    var n = Ki(r);
    if (n === null)
        return null;
    r = n[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (n = !n.disabled) || (e = e.type,
        n = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !n;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (r && typeof r != "function")
        throw Error(j(231, t, typeof r));
    return r
}
var yl = !1;
if (Wt)
    try {
        var Yn = {};
        Object.defineProperty(Yn, "passive", {
            get: function() {
                yl = !0
            }
        }),
        window.addEventListener("test", Yn, Yn),
        window.removeEventListener("test", Yn, Yn)
    } catch {
        yl = !1
    }
function fy(e, t, r, n, s, o, i, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(r, u)
    } catch (c) {
        this.onError(c)
    }
}
var hs = !1
  , li = null
  , ui = !1
  , wl = null
  , hy = {
    onError: function(e) {
        hs = !0,
        li = e
    }
};
function py(e, t, r, n, s, o, i, a, l) {
    hs = !1,
    li = null,
    fy.apply(hy, arguments)
}
function my(e, t, r, n, s, o, i, a, l) {
    if (py.apply(this, arguments),
    hs) {
        if (hs) {
            var u = li;
            hs = !1,
            li = null
        } else
            throw Error(j(198));
        ui || (ui = !0,
        wl = u)
    }
}
function Yr(e) {
    var t = e
      , r = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (r = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? r : null
}
function Ih(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function rd(e) {
    if (Yr(e) !== e)
        throw Error(j(188))
}
function gy(e) {
    var t = e.alternate;
    if (!t) {
        if (t = Yr(e),
        t === null)
            throw Error(j(188));
        return t !== e ? null : e
    }
    for (var r = e, n = t; ; ) {
        var s = r.return;
        if (s === null)
            break;
        var o = s.alternate;
        if (o === null) {
            if (n = s.return,
            n !== null) {
                r = n;
                continue
            }
            break
        }
        if (s.child === o.child) {
            for (o = s.child; o; ) {
                if (o === r)
                    return rd(s),
                    e;
                if (o === n)
                    return rd(s),
                    t;
                o = o.sibling
            }
            throw Error(j(188))
        }
        if (r.return !== n.return)
            r = s,
            n = o;
        else {
            for (var i = !1, a = s.child; a; ) {
                if (a === r) {
                    i = !0,
                    r = s,
                    n = o;
                    break
                }
                if (a === n) {
                    i = !0,
                    n = s,
                    r = o;
                    break
                }
                a = a.sibling
            }
            if (!i) {
                for (a = o.child; a; ) {
                    if (a === r) {
                        i = !0,
                        r = o,
                        n = s;
                        break
                    }
                    if (a === n) {
                        i = !0,
                        n = o,
                        r = s;
                        break
                    }
                    a = a.sibling
                }
                if (!i)
                    throw Error(j(189))
            }
        }
        if (r.alternate !== n)
            throw Error(j(190))
    }
    if (r.tag !== 3)
        throw Error(j(188));
    return r.stateNode.current === r ? e : t
}
function $h(e) {
    return e = gy(e),
    e !== null ? Lh(e) : null
}
function Lh(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Lh(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Dh = Ze.unstable_scheduleCallback
  , nd = Ze.unstable_cancelCallback
  , vy = Ze.unstable_shouldYield
  , yy = Ze.unstable_requestPaint
  , de = Ze.unstable_now
  , wy = Ze.unstable_getCurrentPriorityLevel
  , Lu = Ze.unstable_ImmediatePriority
  , Uh = Ze.unstable_UserBlockingPriority
  , ci = Ze.unstable_NormalPriority
  , xy = Ze.unstable_LowPriority
  , Mh = Ze.unstable_IdlePriority
  , Bi = null
  , Pt = null;
function _y(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
            Pt.onCommitFiberRoot(Bi, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var yt = Math.clz32 ? Math.clz32 : Ey
  , by = Math.log
  , ky = Math.LN2;
function Ey(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (by(e) / ky | 0) | 0
}
var ho = 64
  , po = 4194304;
function us(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function di(e, t) {
    var r = e.pendingLanes;
    if (r === 0)
        return 0;
    var n = 0
      , s = e.suspendedLanes
      , o = e.pingedLanes
      , i = r & 268435455;
    if (i !== 0) {
        var a = i & ~s;
        a !== 0 ? n = us(a) : (o &= i,
        o !== 0 && (n = us(o)))
    } else
        i = r & ~s,
        i !== 0 ? n = us(i) : o !== 0 && (n = us(o));
    if (n === 0)
        return 0;
    if (t !== 0 && t !== n && !(t & s) && (s = n & -n,
    o = t & -t,
    s >= o || s === 16 && (o & 4194240) !== 0))
        return t;
    if (n & 4 && (n |= r & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= n; 0 < t; )
            r = 31 - yt(t),
            s = 1 << r,
            n |= e[r],
            t &= ~s;
    return n
}
function Sy(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function Cy(e, t) {
    for (var r = e.suspendedLanes, n = e.pingedLanes, s = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
        var i = 31 - yt(o)
          , a = 1 << i
          , l = s[i];
        l === -1 ? (!(a & r) || a & n) && (s[i] = Sy(a, t)) : l <= t && (e.expiredLanes |= a),
        o &= ~a
    }
}
function xl(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Fh() {
    var e = ho;
    return ho <<= 1,
    !(ho & 4194240) && (ho = 64),
    e
}
function ga(e) {
    for (var t = [], r = 0; 31 > r; r++)
        t.push(e);
    return t
}
function Js(e, t, r) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - yt(t),
    e[t] = r
}
function Ty(e, t) {
    var r = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var n = e.eventTimes;
    for (e = e.expirationTimes; 0 < r; ) {
        var s = 31 - yt(r)
          , o = 1 << s;
        t[s] = 0,
        n[s] = -1,
        e[s] = -1,
        r &= ~o
    }
}
function Du(e, t) {
    var r = e.entangledLanes |= t;
    for (e = e.entanglements; r; ) {
        var n = 31 - yt(r)
          , s = 1 << n;
        s & t | e[n] & t && (e[n] |= t),
        r &= ~s
    }
}
var V = 0;
function zh(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Bh, Uu, Vh, Wh, Hh, _l = !1, mo = [], ur = null, cr = null, dr = null, js = new Map, Ps = new Map, sr = [], jy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function sd(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        ur = null;
        break;
    case "dragenter":
    case "dragleave":
        cr = null;
        break;
    case "mouseover":
    case "mouseout":
        dr = null;
        break;
    case "pointerover":
    case "pointerout":
        js.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Ps.delete(t.pointerId)
    }
}
function Qn(e, t, r, n, s, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: r,
        eventSystemFlags: n,
        nativeEvent: o,
        targetContainers: [s]
    },
    t !== null && (t = Qs(t),
    t !== null && Uu(t)),
    e) : (e.eventSystemFlags |= n,
    t = e.targetContainers,
    s !== null && t.indexOf(s) === -1 && t.push(s),
    e)
}
function Py(e, t, r, n, s) {
    switch (t) {
    case "focusin":
        return ur = Qn(ur, e, t, r, n, s),
        !0;
    case "dragenter":
        return cr = Qn(cr, e, t, r, n, s),
        !0;
    case "mouseover":
        return dr = Qn(dr, e, t, r, n, s),
        !0;
    case "pointerover":
        var o = s.pointerId;
        return js.set(o, Qn(js.get(o) || null, e, t, r, n, s)),
        !0;
    case "gotpointercapture":
        return o = s.pointerId,
        Ps.set(o, Qn(Ps.get(o) || null, e, t, r, n, s)),
        !0
    }
    return !1
}
function Kh(e) {
    var t = Ir(e.target);
    if (t !== null) {
        var r = Yr(t);
        if (r !== null) {
            if (t = r.tag,
            t === 13) {
                if (t = Ih(r),
                t !== null) {
                    e.blockedOn = t,
                    Hh(e.priority, function() {
                        Vh(r)
                    });
                    return
                }
            } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ho(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var r = bl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (r === null) {
            r = e.nativeEvent;
            var n = new r.constructor(r.type,r);
            gl = n,
            r.target.dispatchEvent(n),
            gl = null
        } else
            return t = Qs(r),
            t !== null && Uu(t),
            e.blockedOn = r,
            !1;
        t.shift()
    }
    return !0
}
function od(e, t, r) {
    Ho(e) && r.delete(t)
}
function Ny() {
    _l = !1,
    ur !== null && Ho(ur) && (ur = null),
    cr !== null && Ho(cr) && (cr = null),
    dr !== null && Ho(dr) && (dr = null),
    js.forEach(od),
    Ps.forEach(od)
}
function Xn(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    _l || (_l = !0,
    Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, Ny)))
}
function Ns(e) {
    function t(s) {
        return Xn(s, e)
    }
    if (0 < mo.length) {
        Xn(mo[0], e);
        for (var r = 1; r < mo.length; r++) {
            var n = mo[r];
            n.blockedOn === e && (n.blockedOn = null)
        }
    }
    for (ur !== null && Xn(ur, e),
    cr !== null && Xn(cr, e),
    dr !== null && Xn(dr, e),
    js.forEach(t),
    Ps.forEach(t),
    r = 0; r < sr.length; r++)
        n = sr[r],
        n.blockedOn === e && (n.blockedOn = null);
    for (; 0 < sr.length && (r = sr[0],
    r.blockedOn === null); )
        Kh(r),
        r.blockedOn === null && sr.shift()
}
var kn = Yt.ReactCurrentBatchConfig
  , fi = !0;
function Ry(e, t, r, n) {
    var s = V
      , o = kn.transition;
    kn.transition = null;
    try {
        V = 1,
        Mu(e, t, r, n)
    } finally {
        V = s,
        kn.transition = o
    }
}
function Oy(e, t, r, n) {
    var s = V
      , o = kn.transition;
    kn.transition = null;
    try {
        V = 4,
        Mu(e, t, r, n)
    } finally {
        V = s,
        kn.transition = o
    }
}
function Mu(e, t, r, n) {
    if (fi) {
        var s = bl(e, t, r, n);
        if (s === null)
            Ca(e, t, n, hi, r),
            sd(e, n);
        else if (Py(s, e, t, r, n))
            n.stopPropagation();
        else if (sd(e, n),
        t & 4 && -1 < jy.indexOf(e)) {
            for (; s !== null; ) {
                var o = Qs(s);
                if (o !== null && Bh(o),
                o = bl(e, t, r, n),
                o === null && Ca(e, t, n, hi, r),
                o === s)
                    break;
                s = o
            }
            s !== null && n.stopPropagation()
        } else
            Ca(e, t, n, null, r)
    }
}
var hi = null;
function bl(e, t, r, n) {
    if (hi = null,
    e = $u(n),
    e = Ir(e),
    e !== null)
        if (t = Yr(e),
        t === null)
            e = null;
        else if (r = t.tag,
        r === 13) {
            if (e = Ih(t),
            e !== null)
                return e;
            e = null
        } else if (r === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return hi = e,
    null
}
function qh(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (wy()) {
        case Lu:
            return 1;
        case Uh:
            return 4;
        case ci:
        case xy:
            return 16;
        case Mh:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var ar = null
  , Fu = null
  , Ko = null;
function Gh() {
    if (Ko)
        return Ko;
    var e, t = Fu, r = t.length, n, s = "value"in ar ? ar.value : ar.textContent, o = s.length;
    for (e = 0; e < r && t[e] === s[e]; e++)
        ;
    var i = r - e;
    for (n = 1; n <= i && t[r - n] === s[o - n]; n++)
        ;
    return Ko = s.slice(e, 1 < n ? 1 - n : void 0)
}
function qo(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function go() {
    return !0
}
function id() {
    return !1
}
function tt(e) {
    function t(r, n, s, o, i) {
        this._reactName = r,
        this._targetInst = s,
        this.type = n,
        this.nativeEvent = o,
        this.target = i,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (r = e[a],
            this[a] = r ? r(o) : o[a]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? go : id,
        this.isPropagationStopped = id,
        this
    }
    return ie(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var r = this.nativeEvent;
            r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = !1),
            this.isDefaultPrevented = go)
        },
        stopPropagation: function() {
            var r = this.nativeEvent;
            r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0),
            this.isPropagationStopped = go)
        },
        persist: function() {},
        isPersistent: go
    }),
    t
}
var Un = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, zu = tt(Un), Ys = ie({}, Un, {
    view: 0,
    detail: 0
}), Ay = tt(Ys), va, ya, Zn, Vi = ie({}, Ys, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Bu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== Zn && (Zn && e.type === "mousemove" ? (va = e.screenX - Zn.screenX,
        ya = e.screenY - Zn.screenY) : ya = va = 0,
        Zn = e),
        va)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : ya
    }
}), ad = tt(Vi), Iy = ie({}, Vi, {
    dataTransfer: 0
}), $y = tt(Iy), Ly = ie({}, Ys, {
    relatedTarget: 0
}), wa = tt(Ly), Dy = ie({}, Un, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Uy = tt(Dy), My = ie({}, Un, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), Fy = tt(My), zy = ie({}, Un, {
    data: 0
}), ld = tt(zy), By = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Vy = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, Wy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Hy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wy[e]) ? !!t[e] : !1
}
function Bu() {
    return Hy
}
var Ky = ie({}, Ys, {
    key: function(e) {
        if (e.key) {
            var t = By[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = qo(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vy[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Bu,
    charCode: function(e) {
        return e.type === "keypress" ? qo(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? qo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , qy = tt(Ky)
  , Gy = ie({}, Vi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , ud = tt(Gy)
  , Jy = ie({}, Ys, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Bu
})
  , Yy = tt(Jy)
  , Qy = ie({}, Un, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Xy = tt(Qy)
  , Zy = ie({}, Vi, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , ew = tt(Zy)
  , tw = [9, 13, 27, 32]
  , Vu = Wt && "CompositionEvent"in window
  , ps = null;
Wt && "documentMode"in document && (ps = document.documentMode);
var rw = Wt && "TextEvent"in window && !ps
  , Jh = Wt && (!Vu || ps && 8 < ps && 11 >= ps)
  , cd = " "
  , dd = !1;
function Yh(e, t) {
    switch (e) {
    case "keyup":
        return tw.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Qh(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var cn = !1;
function nw(e, t) {
    switch (e) {
    case "compositionend":
        return Qh(t);
    case "keypress":
        return t.which !== 32 ? null : (dd = !0,
        cd);
    case "textInput":
        return e = t.data,
        e === cd && dd ? null : e;
    default:
        return null
    }
}
function sw(e, t) {
    if (cn)
        return e === "compositionend" || !Vu && Yh(e, t) ? (e = Gh(),
        Ko = Fu = ar = null,
        cn = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Jh && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var ow = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function fd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ow[e.type] : t === "textarea"
}
function Xh(e, t, r, n) {
    Ph(n),
    t = pi(t, "onChange"),
    0 < t.length && (r = new zu("onChange","change",null,r,n),
    e.push({
        event: r,
        listeners: t
    }))
}
var ms = null
  , Rs = null;
function iw(e) {
    up(e, 0)
}
function Wi(e) {
    var t = hn(e);
    if (bh(t))
        return e
}
function aw(e, t) {
    if (e === "change")
        return t
}
var Zh = !1;
if (Wt) {
    var xa;
    if (Wt) {
        var _a = "oninput"in document;
        if (!_a) {
            var hd = document.createElement("div");
            hd.setAttribute("oninput", "return;"),
            _a = typeof hd.oninput == "function"
        }
        xa = _a
    } else
        xa = !1;
    Zh = xa && (!document.documentMode || 9 < document.documentMode)
}
function pd() {
    ms && (ms.detachEvent("onpropertychange", ep),
    Rs = ms = null)
}
function ep(e) {
    if (e.propertyName === "value" && Wi(Rs)) {
        var t = [];
        Xh(t, Rs, e, $u(e)),
        Ah(iw, t)
    }
}
function lw(e, t, r) {
    e === "focusin" ? (pd(),
    ms = t,
    Rs = r,
    ms.attachEvent("onpropertychange", ep)) : e === "focusout" && pd()
}
function uw(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Wi(Rs)
}
function cw(e, t) {
    if (e === "click")
        return Wi(t)
}
function dw(e, t) {
    if (e === "input" || e === "change")
        return Wi(t)
}
function fw(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var xt = typeof Object.is == "function" ? Object.is : fw;
function Os(e, t) {
    if (xt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var r = Object.keys(e)
      , n = Object.keys(t);
    if (r.length !== n.length)
        return !1;
    for (n = 0; n < r.length; n++) {
        var s = r[n];
        if (!sl.call(t, s) || !xt(e[s], t[s]))
            return !1
    }
    return !0
}
function md(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function gd(e, t) {
    var r = md(e);
    e = 0;
    for (var n; r; ) {
        if (r.nodeType === 3) {
            if (n = e + r.textContent.length,
            e <= t && n >= t)
                return {
                    node: r,
                    offset: t - e
                };
            e = n
        }
        e: {
            for (; r; ) {
                if (r.nextSibling) {
                    r = r.nextSibling;
                    break e
                }
                r = r.parentNode
            }
            r = void 0
        }
        r = md(r)
    }
}
function tp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tp(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function rp() {
    for (var e = window, t = ai(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var r = typeof t.contentWindow.location.href == "string"
        } catch {
            r = !1
        }
        if (r)
            e = t.contentWindow;
        else
            break;
        t = ai(e.document)
    }
    return t
}
function Wu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function hw(e) {
    var t = rp()
      , r = e.focusedElem
      , n = e.selectionRange;
    if (t !== r && r && r.ownerDocument && tp(r.ownerDocument.documentElement, r)) {
        if (n !== null && Wu(r)) {
            if (t = n.start,
            e = n.end,
            e === void 0 && (e = t),
            "selectionStart"in r)
                r.selectionStart = t,
                r.selectionEnd = Math.min(e, r.value.length);
            else if (e = (t = r.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var s = r.textContent.length
                  , o = Math.min(n.start, s);
                n = n.end === void 0 ? o : Math.min(n.end, s),
                !e.extend && o > n && (s = n,
                n = o,
                o = s),
                s = gd(r, o);
                var i = gd(r, n);
                s && i && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(),
                t.setStart(s.node, s.offset),
                e.removeAllRanges(),
                o > n ? (e.addRange(t),
                e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = r; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof r.focus == "function" && r.focus(),
        r = 0; r < t.length; r++)
            e = t[r],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var pw = Wt && "documentMode"in document && 11 >= document.documentMode
  , dn = null
  , kl = null
  , gs = null
  , El = !1;
function vd(e, t, r) {
    var n = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    El || dn == null || dn !== ai(n) || (n = dn,
    "selectionStart"in n && Wu(n) ? n = {
        start: n.selectionStart,
        end: n.selectionEnd
    } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(),
    n = {
        anchorNode: n.anchorNode,
        anchorOffset: n.anchorOffset,
        focusNode: n.focusNode,
        focusOffset: n.focusOffset
    }),
    gs && Os(gs, n) || (gs = n,
    n = pi(kl, "onSelect"),
    0 < n.length && (t = new zu("onSelect","select",null,t,r),
    e.push({
        event: t,
        listeners: n
    }),
    t.target = dn)))
}
function vo(e, t) {
    var r = {};
    return r[e.toLowerCase()] = t.toLowerCase(),
    r["Webkit" + e] = "webkit" + t,
    r["Moz" + e] = "moz" + t,
    r
}
var fn = {
    animationend: vo("Animation", "AnimationEnd"),
    animationiteration: vo("Animation", "AnimationIteration"),
    animationstart: vo("Animation", "AnimationStart"),
    transitionend: vo("Transition", "TransitionEnd")
}
  , ba = {}
  , np = {};
Wt && (np = document.createElement("div").style,
"AnimationEvent"in window || (delete fn.animationend.animation,
delete fn.animationiteration.animation,
delete fn.animationstart.animation),
"TransitionEvent"in window || delete fn.transitionend.transition);
function Hi(e) {
    if (ba[e])
        return ba[e];
    if (!fn[e])
        return e;
    var t = fn[e], r;
    for (r in t)
        if (t.hasOwnProperty(r) && r in np)
            return ba[e] = t[r];
    return e
}
var sp = Hi("animationend")
  , op = Hi("animationiteration")
  , ip = Hi("animationstart")
  , ap = Hi("transitionend")
  , lp = new Map
  , yd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function wr(e, t) {
    lp.set(e, t),
    Jr(t, [e])
}
for (var ka = 0; ka < yd.length; ka++) {
    var Ea = yd[ka]
      , mw = Ea.toLowerCase()
      , gw = Ea[0].toUpperCase() + Ea.slice(1);
    wr(mw, "on" + gw)
}
wr(sp, "onAnimationEnd");
wr(op, "onAnimationIteration");
wr(ip, "onAnimationStart");
wr("dblclick", "onDoubleClick");
wr("focusin", "onFocus");
wr("focusout", "onBlur");
wr(ap, "onTransitionEnd");
jn("onMouseEnter", ["mouseout", "mouseover"]);
jn("onMouseLeave", ["mouseout", "mouseover"]);
jn("onPointerEnter", ["pointerout", "pointerover"]);
jn("onPointerLeave", ["pointerout", "pointerover"]);
Jr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Jr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Jr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Jr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Jr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Jr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var cs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , vw = new Set("cancel close invalid load scroll toggle".split(" ").concat(cs));
function wd(e, t, r) {
    var n = e.type || "unknown-event";
    e.currentTarget = r,
    my(n, t, void 0, e),
    e.currentTarget = null
}
function up(e, t) {
    t = (t & 4) !== 0;
    for (var r = 0; r < e.length; r++) {
        var n = e[r]
          , s = n.event;
        n = n.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var i = n.length - 1; 0 <= i; i--) {
                    var a = n[i]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== o && s.isPropagationStopped())
                        break e;
                    wd(s, a, u),
                    o = l
                }
            else
                for (i = 0; i < n.length; i++) {
                    if (a = n[i],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== o && s.isPropagationStopped())
                        break e;
                    wd(s, a, u),
                    o = l
                }
        }
    }
    if (ui)
        throw e = wl,
        ui = !1,
        wl = null,
        e
}
function J(e, t) {
    var r = t[Pl];
    r === void 0 && (r = t[Pl] = new Set);
    var n = e + "__bubble";
    r.has(n) || (cp(t, e, 2, !1),
    r.add(n))
}
function Sa(e, t, r) {
    var n = 0;
    t && (n |= 4),
    cp(r, e, n, t)
}
var yo = "_reactListening" + Math.random().toString(36).slice(2);
function As(e) {
    if (!e[yo]) {
        e[yo] = !0,
        vh.forEach(function(r) {
            r !== "selectionchange" && (vw.has(r) || Sa(r, !1, e),
            Sa(r, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[yo] || (t[yo] = !0,
        Sa("selectionchange", !1, t))
    }
}
function cp(e, t, r, n) {
    switch (qh(t)) {
    case 1:
        var s = Ry;
        break;
    case 4:
        s = Oy;
        break;
    default:
        s = Mu
    }
    r = s.bind(null, t, r, e),
    s = void 0,
    !yl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0),
    n ? s !== void 0 ? e.addEventListener(t, r, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, r, !0) : s !== void 0 ? e.addEventListener(t, r, {
        passive: s
    }) : e.addEventListener(t, r, !1)
}
function Ca(e, t, r, n, s) {
    var o = n;
    if (!(t & 1) && !(t & 2) && n !== null)
        e: for (; ; ) {
            if (n === null)
                return;
            var i = n.tag;
            if (i === 3 || i === 4) {
                var a = n.stateNode.containerInfo;
                if (a === s || a.nodeType === 8 && a.parentNode === s)
                    break;
                if (i === 4)
                    for (i = n.return; i !== null; ) {
                        var l = i.tag;
                        if ((l === 3 || l === 4) && (l = i.stateNode.containerInfo,
                        l === s || l.nodeType === 8 && l.parentNode === s))
                            return;
                        i = i.return
                    }
                for (; a !== null; ) {
                    if (i = Ir(a),
                    i === null)
                        return;
                    if (l = i.tag,
                    l === 5 || l === 6) {
                        n = o = i;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            n = n.return
        }
    Ah(function() {
        var u = o
          , c = $u(r)
          , f = [];
        e: {
            var h = lp.get(e);
            if (h !== void 0) {
                var g = zu
                  , x = e;
                switch (e) {
                case "keypress":
                    if (qo(r) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    g = qy;
                    break;
                case "focusin":
                    x = "focus",
                    g = wa;
                    break;
                case "focusout":
                    x = "blur",
                    g = wa;
                    break;
                case "beforeblur":
                case "afterblur":
                    g = wa;
                    break;
                case "click":
                    if (r.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    g = ad;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    g = $y;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    g = Yy;
                    break;
                case sp:
                case op:
                case ip:
                    g = Uy;
                    break;
                case ap:
                    g = Xy;
                    break;
                case "scroll":
                    g = Ay;
                    break;
                case "wheel":
                    g = ew;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    g = Fy;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    g = ud
                }
                var w = (t & 4) !== 0
                  , b = !w && e === "scroll"
                  , v = w ? h !== null ? h + "Capture" : null : h;
                w = [];
                for (var p = u, m; p !== null; ) {
                    m = p;
                    var _ = m.stateNode;
                    if (m.tag === 5 && _ !== null && (m = _,
                    v !== null && (_ = Ts(p, v),
                    _ != null && w.push(Is(p, _, m)))),
                    b)
                        break;
                    p = p.return
                }
                0 < w.length && (h = new g(h,x,null,r,c),
                f.push({
                    event: h,
                    listeners: w
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover",
                g = e === "mouseout" || e === "pointerout",
                h && r !== gl && (x = r.relatedTarget || r.fromElement) && (Ir(x) || x[Ht]))
                    break e;
                if ((g || h) && (h = c.window === c ? c : (h = c.ownerDocument) ? h.defaultView || h.parentWindow : window,
                g ? (x = r.relatedTarget || r.toElement,
                g = u,
                x = x ? Ir(x) : null,
                x !== null && (b = Yr(x),
                x !== b || x.tag !== 5 && x.tag !== 6) && (x = null)) : (g = null,
                x = u),
                g !== x)) {
                    if (w = ad,
                    _ = "onMouseLeave",
                    v = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (w = ud,
                    _ = "onPointerLeave",
                    v = "onPointerEnter",
                    p = "pointer"),
                    b = g == null ? h : hn(g),
                    m = x == null ? h : hn(x),
                    h = new w(_,p + "leave",g,r,c),
                    h.target = b,
                    h.relatedTarget = m,
                    _ = null,
                    Ir(c) === u && (w = new w(v,p + "enter",x,r,c),
                    w.target = m,
                    w.relatedTarget = b,
                    _ = w),
                    b = _,
                    g && x)
                        t: {
                            for (w = g,
                            v = x,
                            p = 0,
                            m = w; m; m = Xr(m))
                                p++;
                            for (m = 0,
                            _ = v; _; _ = Xr(_))
                                m++;
                            for (; 0 < p - m; )
                                w = Xr(w),
                                p--;
                            for (; 0 < m - p; )
                                v = Xr(v),
                                m--;
                            for (; p--; ) {
                                if (w === v || v !== null && w === v.alternate)
                                    break t;
                                w = Xr(w),
                                v = Xr(v)
                            }
                            w = null
                        }
                    else
                        w = null;
                    g !== null && xd(f, h, g, w, !1),
                    x !== null && b !== null && xd(f, b, x, w, !0)
                }
            }
            e: {
                if (h = u ? hn(u) : window,
                g = h.nodeName && h.nodeName.toLowerCase(),
                g === "select" || g === "input" && h.type === "file")
                    var k = aw;
                else if (fd(h))
                    if (Zh)
                        k = dw;
                    else {
                        k = uw;
                        var E = lw
                    }
                else
                    (g = h.nodeName) && g.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (k = cw);
                if (k && (k = k(e, u))) {
                    Xh(f, k, r, c);
                    break e
                }
                E && E(e, h, u),
                e === "focusout" && (E = h._wrapperState) && E.controlled && h.type === "number" && dl(h, "number", h.value)
            }
            switch (E = u ? hn(u) : window,
            e) {
            case "focusin":
                (fd(E) || E.contentEditable === "true") && (dn = E,
                kl = u,
                gs = null);
                break;
            case "focusout":
                gs = kl = dn = null;
                break;
            case "mousedown":
                El = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                El = !1,
                vd(f, r, c);
                break;
            case "selectionchange":
                if (pw)
                    break;
            case "keydown":
            case "keyup":
                vd(f, r, c)
            }
            var C;
            if (Vu)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var S = "onCompositionStart";
                        break e;
                    case "compositionend":
                        S = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        S = "onCompositionUpdate";
                        break e
                    }
                    S = void 0
                }
            else
                cn ? Yh(e, r) && (S = "onCompositionEnd") : e === "keydown" && r.keyCode === 229 && (S = "onCompositionStart");
            S && (Jh && r.locale !== "ko" && (cn || S !== "onCompositionStart" ? S === "onCompositionEnd" && cn && (C = Gh()) : (ar = c,
            Fu = "value"in ar ? ar.value : ar.textContent,
            cn = !0)),
            E = pi(u, S),
            0 < E.length && (S = new ld(S,e,null,r,c),
            f.push({
                event: S,
                listeners: E
            }),
            C ? S.data = C : (C = Qh(r),
            C !== null && (S.data = C)))),
            (C = rw ? nw(e, r) : sw(e, r)) && (u = pi(u, "onBeforeInput"),
            0 < u.length && (c = new ld("onBeforeInput","beforeinput",null,r,c),
            f.push({
                event: c,
                listeners: u
            }),
            c.data = C))
        }
        up(f, t)
    })
}
function Is(e, t, r) {
    return {
        instance: e,
        listener: t,
        currentTarget: r
    }
}
function pi(e, t) {
    for (var r = t + "Capture", n = []; e !== null; ) {
        var s = e
          , o = s.stateNode;
        s.tag === 5 && o !== null && (s = o,
        o = Ts(e, r),
        o != null && n.unshift(Is(e, o, s)),
        o = Ts(e, t),
        o != null && n.push(Is(e, o, s))),
        e = e.return
    }
    return n
}
function Xr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function xd(e, t, r, n, s) {
    for (var o = t._reactName, i = []; r !== null && r !== n; ) {
        var a = r
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === n)
            break;
        a.tag === 5 && u !== null && (a = u,
        s ? (l = Ts(r, o),
        l != null && i.unshift(Is(r, l, a))) : s || (l = Ts(r, o),
        l != null && i.push(Is(r, l, a)))),
        r = r.return
    }
    i.length !== 0 && e.push({
        event: t,
        listeners: i
    })
}
var yw = /\r\n?/g
  , ww = /\u0000|\uFFFD/g;
function _d(e) {
    return (typeof e == "string" ? e : "" + e).replace(yw, `
`).replace(ww, "")
}
function wo(e, t, r) {
    if (t = _d(t),
    _d(e) !== t && r)
        throw Error(j(425))
}
function mi() {}
var Sl = null
  , Cl = null;
function Tl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var jl = typeof setTimeout == "function" ? setTimeout : void 0
  , xw = typeof clearTimeout == "function" ? clearTimeout : void 0
  , bd = typeof Promise == "function" ? Promise : void 0
  , _w = typeof queueMicrotask == "function" ? queueMicrotask : typeof bd < "u" ? function(e) {
    return bd.resolve(null).then(e).catch(bw)
}
: jl;
function bw(e) {
    setTimeout(function() {
        throw e
    })
}
function Ta(e, t) {
    var r = t
      , n = 0;
    do {
        var s = r.nextSibling;
        if (e.removeChild(r),
        s && s.nodeType === 8)
            if (r = s.data,
            r === "/$") {
                if (n === 0) {
                    e.removeChild(s),
                    Ns(t);
                    return
                }
                n--
            } else
                r !== "$" && r !== "$?" && r !== "$!" || n++;
        r = s
    } while (r);
    Ns(t)
}
function fr(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function kd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var r = e.data;
            if (r === "$" || r === "$!" || r === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                r === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Mn = Math.random().toString(36).slice(2)
  , jt = "__reactFiber$" + Mn
  , $s = "__reactProps$" + Mn
  , Ht = "__reactContainer$" + Mn
  , Pl = "__reactEvents$" + Mn
  , kw = "__reactListeners$" + Mn
  , Ew = "__reactHandles$" + Mn;
function Ir(e) {
    var t = e[jt];
    if (t)
        return t;
    for (var r = e.parentNode; r; ) {
        if (t = r[Ht] || r[jt]) {
            if (r = t.alternate,
            t.child !== null || r !== null && r.child !== null)
                for (e = kd(e); e !== null; ) {
                    if (r = e[jt])
                        return r;
                    e = kd(e)
                }
            return t
        }
        e = r,
        r = e.parentNode
    }
    return null
}
function Qs(e) {
    return e = e[jt] || e[Ht],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function hn(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(j(33))
}
function Ki(e) {
    return e[$s] || null
}
var Nl = []
  , pn = -1;
function xr(e) {
    return {
        current: e
    }
}
function Y(e) {
    0 > pn || (e.current = Nl[pn],
    Nl[pn] = null,
    pn--)
}
function q(e, t) {
    pn++,
    Nl[pn] = e.current,
    e.current = t
}
var yr = {}
  , Re = xr(yr)
  , Me = xr(!1)
  , Br = yr;
function Pn(e, t) {
    var r = e.type.contextTypes;
    if (!r)
        return yr;
    var n = e.stateNode;
    if (n && n.__reactInternalMemoizedUnmaskedChildContext === t)
        return n.__reactInternalMemoizedMaskedChildContext;
    var s = {}, o;
    for (o in r)
        s[o] = t[o];
    return n && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = s),
    s
}
function Fe(e) {
    return e = e.childContextTypes,
    e != null
}
function gi() {
    Y(Me),
    Y(Re)
}
function Ed(e, t, r) {
    if (Re.current !== yr)
        throw Error(j(168));
    q(Re, t),
    q(Me, r)
}
function dp(e, t, r) {
    var n = e.stateNode;
    if (t = t.childContextTypes,
    typeof n.getChildContext != "function")
        return r;
    n = n.getChildContext();
    for (var s in n)
        if (!(s in t))
            throw Error(j(108, ly(e) || "Unknown", s));
    return ie({}, r, n)
}
function vi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || yr,
    Br = Re.current,
    q(Re, e),
    q(Me, Me.current),
    !0
}
function Sd(e, t, r) {
    var n = e.stateNode;
    if (!n)
        throw Error(j(169));
    r ? (e = dp(e, t, Br),
    n.__reactInternalMemoizedMergedChildContext = e,
    Y(Me),
    Y(Re),
    q(Re, e)) : Y(Me),
    q(Me, r)
}
var Dt = null
  , qi = !1
  , ja = !1;
function fp(e) {
    Dt === null ? Dt = [e] : Dt.push(e)
}
function Sw(e) {
    qi = !0,
    fp(e)
}
function _r() {
    if (!ja && Dt !== null) {
        ja = !0;
        var e = 0
          , t = V;
        try {
            var r = Dt;
            for (V = 1; e < r.length; e++) {
                var n = r[e];
                do
                    n = n(!0);
                while (n !== null)
            }
            Dt = null,
            qi = !1
        } catch (s) {
            throw Dt !== null && (Dt = Dt.slice(e + 1)),
            Dh(Lu, _r),
            s
        } finally {
            V = t,
            ja = !1
        }
    }
    return null
}
var mn = []
  , gn = 0
  , yi = null
  , wi = 0
  , st = []
  , ot = 0
  , Vr = null
  , Ut = 1
  , Mt = "";
function Pr(e, t) {
    mn[gn++] = wi,
    mn[gn++] = yi,
    yi = e,
    wi = t
}
function hp(e, t, r) {
    st[ot++] = Ut,
    st[ot++] = Mt,
    st[ot++] = Vr,
    Vr = e;
    var n = Ut;
    e = Mt;
    var s = 32 - yt(n) - 1;
    n &= ~(1 << s),
    r += 1;
    var o = 32 - yt(t) + s;
    if (30 < o) {
        var i = s - s % 5;
        o = (n & (1 << i) - 1).toString(32),
        n >>= i,
        s -= i,
        Ut = 1 << 32 - yt(t) + s | r << s | n,
        Mt = o + e
    } else
        Ut = 1 << o | r << s | n,
        Mt = e
}
function Hu(e) {
    e.return !== null && (Pr(e, 1),
    hp(e, 1, 0))
}
function Ku(e) {
    for (; e === yi; )
        yi = mn[--gn],
        mn[gn] = null,
        wi = mn[--gn],
        mn[gn] = null;
    for (; e === Vr; )
        Vr = st[--ot],
        st[ot] = null,
        Mt = st[--ot],
        st[ot] = null,
        Ut = st[--ot],
        st[ot] = null
}
var Xe = null
  , Qe = null
  , ee = !1
  , vt = null;
function pp(e, t) {
    var r = at(5, null, null, 0);
    r.elementType = "DELETED",
    r.stateNode = t,
    r.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [r],
    e.flags |= 16) : t.push(r)
}
function Cd(e, t) {
    switch (e.tag) {
    case 5:
        var r = e.type;
        return t = t.nodeType !== 1 || r.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        Xe = e,
        Qe = fr(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        Xe = e,
        Qe = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (r = Vr !== null ? {
            id: Ut,
            overflow: Mt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: r,
            retryLane: 1073741824
        },
        r = at(18, null, null, 0),
        r.stateNode = t,
        r.return = e,
        e.child = r,
        Xe = e,
        Qe = null,
        !0) : !1;
    default:
        return !1
    }
}
function Rl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Ol(e) {
    if (ee) {
        var t = Qe;
        if (t) {
            var r = t;
            if (!Cd(e, t)) {
                if (Rl(e))
                    throw Error(j(418));
                t = fr(r.nextSibling);
                var n = Xe;
                t && Cd(e, t) ? pp(n, r) : (e.flags = e.flags & -4097 | 2,
                ee = !1,
                Xe = e)
            }
        } else {
            if (Rl(e))
                throw Error(j(418));
            e.flags = e.flags & -4097 | 2,
            ee = !1,
            Xe = e
        }
    }
}
function Td(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    Xe = e
}
function xo(e) {
    if (e !== Xe)
        return !1;
    if (!ee)
        return Td(e),
        ee = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Tl(e.type, e.memoizedProps)),
    t && (t = Qe)) {
        if (Rl(e))
            throw mp(),
            Error(j(418));
        for (; t; )
            pp(e, t),
            t = fr(t.nextSibling)
    }
    if (Td(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(j(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var r = e.data;
                    if (r === "/$") {
                        if (t === 0) {
                            Qe = fr(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        r !== "$" && r !== "$!" && r !== "$?" || t++
                }
                e = e.nextSibling
            }
            Qe = null
        }
    } else
        Qe = Xe ? fr(e.stateNode.nextSibling) : null;
    return !0
}
function mp() {
    for (var e = Qe; e; )
        e = fr(e.nextSibling)
}
function Nn() {
    Qe = Xe = null,
    ee = !1
}
function qu(e) {
    vt === null ? vt = [e] : vt.push(e)
}
var Cw = Yt.ReactCurrentBatchConfig;
function es(e, t, r) {
    if (e = r.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (r._owner) {
            if (r = r._owner,
            r) {
                if (r.tag !== 1)
                    throw Error(j(309));
                var n = r.stateNode
            }
            if (!n)
                throw Error(j(147, e));
            var s = n
              , o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
                var a = s.refs;
                i === null ? delete a[o] : a[o] = i
            }
            ,
            t._stringRef = o,
            t)
        }
        if (typeof e != "string")
            throw Error(j(284));
        if (!r._owner)
            throw Error(j(290, e))
    }
    return e
}
function _o(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(j(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function jd(e) {
    var t = e._init;
    return t(e._payload)
}
function gp(e) {
    function t(v, p) {
        if (e) {
            var m = v.deletions;
            m === null ? (v.deletions = [p],
            v.flags |= 16) : m.push(p)
        }
    }
    function r(v, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(v, p),
            p = p.sibling;
        return null
    }
    function n(v, p) {
        for (v = new Map; p !== null; )
            p.key !== null ? v.set(p.key, p) : v.set(p.index, p),
            p = p.sibling;
        return v
    }
    function s(v, p) {
        return v = gr(v, p),
        v.index = 0,
        v.sibling = null,
        v
    }
    function o(v, p, m) {
        return v.index = m,
        e ? (m = v.alternate,
        m !== null ? (m = m.index,
        m < p ? (v.flags |= 2,
        p) : m) : (v.flags |= 2,
        p)) : (v.flags |= 1048576,
        p)
    }
    function i(v) {
        return e && v.alternate === null && (v.flags |= 2),
        v
    }
    function a(v, p, m, _) {
        return p === null || p.tag !== 6 ? (p = $a(m, v.mode, _),
        p.return = v,
        p) : (p = s(p, m),
        p.return = v,
        p)
    }
    function l(v, p, m, _) {
        var k = m.type;
        return k === un ? c(v, p, m.props.children, _, m.key) : p !== null && (p.elementType === k || typeof k == "object" && k !== null && k.$$typeof === rr && jd(k) === p.type) ? (_ = s(p, m.props),
        _.ref = es(v, p, m),
        _.return = v,
        _) : (_ = ei(m.type, m.key, m.props, null, v.mode, _),
        _.ref = es(v, p, m),
        _.return = v,
        _)
    }
    function u(v, p, m, _) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== m.containerInfo || p.stateNode.implementation !== m.implementation ? (p = La(m, v.mode, _),
        p.return = v,
        p) : (p = s(p, m.children || []),
        p.return = v,
        p)
    }
    function c(v, p, m, _, k) {
        return p === null || p.tag !== 7 ? (p = Fr(m, v.mode, _, k),
        p.return = v,
        p) : (p = s(p, m),
        p.return = v,
        p)
    }
    function f(v, p, m) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = $a("" + p, v.mode, m),
            p.return = v,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case uo:
                return m = ei(p.type, p.key, p.props, null, v.mode, m),
                m.ref = es(v, null, p),
                m.return = v,
                m;
            case ln:
                return p = La(p, v.mode, m),
                p.return = v,
                p;
            case rr:
                var _ = p._init;
                return f(v, _(p._payload), m)
            }
            if (ls(p) || Jn(p))
                return p = Fr(p, v.mode, m, null),
                p.return = v,
                p;
            _o(v, p)
        }
        return null
    }
    function h(v, p, m, _) {
        var k = p !== null ? p.key : null;
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return k !== null ? null : a(v, p, "" + m, _);
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case uo:
                return m.key === k ? l(v, p, m, _) : null;
            case ln:
                return m.key === k ? u(v, p, m, _) : null;
            case rr:
                return k = m._init,
                h(v, p, k(m._payload), _)
            }
            if (ls(m) || Jn(m))
                return k !== null ? null : c(v, p, m, _, null);
            _o(v, m)
        }
        return null
    }
    function g(v, p, m, _, k) {
        if (typeof _ == "string" && _ !== "" || typeof _ == "number")
            return v = v.get(m) || null,
            a(p, v, "" + _, k);
        if (typeof _ == "object" && _ !== null) {
            switch (_.$$typeof) {
            case uo:
                return v = v.get(_.key === null ? m : _.key) || null,
                l(p, v, _, k);
            case ln:
                return v = v.get(_.key === null ? m : _.key) || null,
                u(p, v, _, k);
            case rr:
                var E = _._init;
                return g(v, p, m, E(_._payload), k)
            }
            if (ls(_) || Jn(_))
                return v = v.get(m) || null,
                c(p, v, _, k, null);
            _o(p, _)
        }
        return null
    }
    function x(v, p, m, _) {
        for (var k = null, E = null, C = p, S = p = 0, O = null; C !== null && S < m.length; S++) {
            C.index > S ? (O = C,
            C = null) : O = C.sibling;
            var I = h(v, C, m[S], _);
            if (I === null) {
                C === null && (C = O);
                break
            }
            e && C && I.alternate === null && t(v, C),
            p = o(I, p, S),
            E === null ? k = I : E.sibling = I,
            E = I,
            C = O
        }
        if (S === m.length)
            return r(v, C),
            ee && Pr(v, S),
            k;
        if (C === null) {
            for (; S < m.length; S++)
                C = f(v, m[S], _),
                C !== null && (p = o(C, p, S),
                E === null ? k = C : E.sibling = C,
                E = C);
            return ee && Pr(v, S),
            k
        }
        for (C = n(v, C); S < m.length; S++)
            O = g(C, v, S, m[S], _),
            O !== null && (e && O.alternate !== null && C.delete(O.key === null ? S : O.key),
            p = o(O, p, S),
            E === null ? k = O : E.sibling = O,
            E = O);
        return e && C.forEach(function(X) {
            return t(v, X)
        }),
        ee && Pr(v, S),
        k
    }
    function w(v, p, m, _) {
        var k = Jn(m);
        if (typeof k != "function")
            throw Error(j(150));
        if (m = k.call(m),
        m == null)
            throw Error(j(151));
        for (var E = k = null, C = p, S = p = 0, O = null, I = m.next(); C !== null && !I.done; S++,
        I = m.next()) {
            C.index > S ? (O = C,
            C = null) : O = C.sibling;
            var X = h(v, C, I.value, _);
            if (X === null) {
                C === null && (C = O);
                break
            }
            e && C && X.alternate === null && t(v, C),
            p = o(X, p, S),
            E === null ? k = X : E.sibling = X,
            E = X,
            C = O
        }
        if (I.done)
            return r(v, C),
            ee && Pr(v, S),
            k;
        if (C === null) {
            for (; !I.done; S++,
            I = m.next())
                I = f(v, I.value, _),
                I !== null && (p = o(I, p, S),
                E === null ? k = I : E.sibling = I,
                E = I);
            return ee && Pr(v, S),
            k
        }
        for (C = n(v, C); !I.done; S++,
        I = m.next())
            I = g(C, v, S, I.value, _),
            I !== null && (e && I.alternate !== null && C.delete(I.key === null ? S : I.key),
            p = o(I, p, S),
            E === null ? k = I : E.sibling = I,
            E = I);
        return e && C.forEach(function(we) {
            return t(v, we)
        }),
        ee && Pr(v, S),
        k
    }
    function b(v, p, m, _) {
        if (typeof m == "object" && m !== null && m.type === un && m.key === null && (m = m.props.children),
        typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case uo:
                e: {
                    for (var k = m.key, E = p; E !== null; ) {
                        if (E.key === k) {
                            if (k = m.type,
                            k === un) {
                                if (E.tag === 7) {
                                    r(v, E.sibling),
                                    p = s(E, m.props.children),
                                    p.return = v,
                                    v = p;
                                    break e
                                }
                            } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === rr && jd(k) === E.type) {
                                r(v, E.sibling),
                                p = s(E, m.props),
                                p.ref = es(v, E, m),
                                p.return = v,
                                v = p;
                                break e
                            }
                            r(v, E);
                            break
                        } else
                            t(v, E);
                        E = E.sibling
                    }
                    m.type === un ? (p = Fr(m.props.children, v.mode, _, m.key),
                    p.return = v,
                    v = p) : (_ = ei(m.type, m.key, m.props, null, v.mode, _),
                    _.ref = es(v, p, m),
                    _.return = v,
                    v = _)
                }
                return i(v);
            case ln:
                e: {
                    for (E = m.key; p !== null; ) {
                        if (p.key === E)
                            if (p.tag === 4 && p.stateNode.containerInfo === m.containerInfo && p.stateNode.implementation === m.implementation) {
                                r(v, p.sibling),
                                p = s(p, m.children || []),
                                p.return = v,
                                v = p;
                                break e
                            } else {
                                r(v, p);
                                break
                            }
                        else
                            t(v, p);
                        p = p.sibling
                    }
                    p = La(m, v.mode, _),
                    p.return = v,
                    v = p
                }
                return i(v);
            case rr:
                return E = m._init,
                b(v, p, E(m._payload), _)
            }
            if (ls(m))
                return x(v, p, m, _);
            if (Jn(m))
                return w(v, p, m, _);
            _o(v, m)
        }
        return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m,
        p !== null && p.tag === 6 ? (r(v, p.sibling),
        p = s(p, m),
        p.return = v,
        v = p) : (r(v, p),
        p = $a(m, v.mode, _),
        p.return = v,
        v = p),
        i(v)) : r(v, p)
    }
    return b
}
var Rn = gp(!0)
  , vp = gp(!1)
  , xi = xr(null)
  , _i = null
  , vn = null
  , Gu = null;
function Ju() {
    Gu = vn = _i = null
}
function Yu(e) {
    var t = xi.current;
    Y(xi),
    e._currentValue = t
}
function Al(e, t, r) {
    for (; e !== null; ) {
        var n = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === r)
            break;
        e = e.return
    }
}
function En(e, t) {
    _i = e,
    Gu = vn = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Ue = !0),
    e.firstContext = null)
}
function ut(e) {
    var t = e._currentValue;
    if (Gu !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        vn === null) {
            if (_i === null)
                throw Error(j(308));
            vn = e,
            _i.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            vn = vn.next = e;
    return t
}
var $r = null;
function Qu(e) {
    $r === null ? $r = [e] : $r.push(e)
}
function yp(e, t, r, n) {
    var s = t.interleaved;
    return s === null ? (r.next = r,
    Qu(t)) : (r.next = s.next,
    s.next = r),
    t.interleaved = r,
    Kt(e, n)
}
function Kt(e, t) {
    e.lanes |= t;
    var r = e.alternate;
    for (r !== null && (r.lanes |= t),
    r = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        r = e.alternate,
        r !== null && (r.childLanes |= t),
        r = e,
        e = e.return;
    return r.tag === 3 ? r.stateNode : null
}
var nr = !1;
function Xu(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function wp(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Ft(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function hr(e, t, r) {
    var n = e.updateQueue;
    if (n === null)
        return null;
    if (n = n.shared,
    B & 2) {
        var s = n.pending;
        return s === null ? t.next = t : (t.next = s.next,
        s.next = t),
        n.pending = t,
        Kt(e, r)
    }
    return s = n.interleaved,
    s === null ? (t.next = t,
    Qu(n)) : (t.next = s.next,
    s.next = t),
    n.interleaved = t,
    Kt(e, r)
}
function Go(e, t, r) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (r & 4194240) !== 0)) {
        var n = t.lanes;
        n &= e.pendingLanes,
        r |= n,
        t.lanes = r,
        Du(e, r)
    }
}
function Pd(e, t) {
    var r = e.updateQueue
      , n = e.alternate;
    if (n !== null && (n = n.updateQueue,
    r === n)) {
        var s = null
          , o = null;
        if (r = r.firstBaseUpdate,
        r !== null) {
            do {
                var i = {
                    eventTime: r.eventTime,
                    lane: r.lane,
                    tag: r.tag,
                    payload: r.payload,
                    callback: r.callback,
                    next: null
                };
                o === null ? s = o = i : o = o.next = i,
                r = r.next
            } while (r !== null);
            o === null ? s = o = t : o = o.next = t
        } else
            s = o = t;
        r = {
            baseState: n.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: o,
            shared: n.shared,
            effects: n.effects
        },
        e.updateQueue = r;
        return
    }
    e = r.lastBaseUpdate,
    e === null ? r.firstBaseUpdate = t : e.next = t,
    r.lastBaseUpdate = t
}
function bi(e, t, r, n) {
    var s = e.updateQueue;
    nr = !1;
    var o = s.firstBaseUpdate
      , i = s.lastBaseUpdate
      , a = s.shared.pending;
    if (a !== null) {
        s.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        i === null ? o = u : i.next = u,
        i = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== i && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (o !== null) {
        var f = s.baseState;
        i = 0,
        c = u = l = null,
        a = o;
        do {
            var h = a.lane
              , g = a.eventTime;
            if ((n & h) === h) {
                c !== null && (c = c.next = {
                    eventTime: g,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var x = e
                      , w = a;
                    switch (h = t,
                    g = r,
                    w.tag) {
                    case 1:
                        if (x = w.payload,
                        typeof x == "function") {
                            f = x.call(g, f, h);
                            break e
                        }
                        f = x;
                        break e;
                    case 3:
                        x.flags = x.flags & -65537 | 128;
                    case 0:
                        if (x = w.payload,
                        h = typeof x == "function" ? x.call(g, f, h) : x,
                        h == null)
                            break e;
                        f = ie({}, f, h);
                        break e;
                    case 2:
                        nr = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                h = s.effects,
                h === null ? s.effects = [a] : h.push(a))
            } else
                g = {
                    eventTime: g,
                    lane: h,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = g,
                l = f) : c = c.next = g,
                i |= h;
            if (a = a.next,
            a === null) {
                if (a = s.shared.pending,
                a === null)
                    break;
                h = a,
                a = h.next,
                h.next = null,
                s.lastBaseUpdate = h,
                s.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = f),
        s.baseState = l,
        s.firstBaseUpdate = u,
        s.lastBaseUpdate = c,
        t = s.shared.interleaved,
        t !== null) {
            s = t;
            do
                i |= s.lane,
                s = s.next;
            while (s !== t)
        } else
            o === null && (s.shared.lanes = 0);
        Hr |= i,
        e.lanes = i,
        e.memoizedState = f
    }
}
function Nd(e, t, r) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var n = e[t]
              , s = n.callback;
            if (s !== null) {
                if (n.callback = null,
                n = r,
                typeof s != "function")
                    throw Error(j(191, s));
                s.call(n)
            }
        }
}
var Xs = {}
  , Nt = xr(Xs)
  , Ls = xr(Xs)
  , Ds = xr(Xs);
function Lr(e) {
    if (e === Xs)
        throw Error(j(174));
    return e
}
function Zu(e, t) {
    switch (q(Ds, t),
    q(Ls, e),
    q(Nt, Xs),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : hl(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = hl(t, e)
    }
    Y(Nt),
    q(Nt, t)
}
function On() {
    Y(Nt),
    Y(Ls),
    Y(Ds)
}
function xp(e) {
    Lr(Ds.current);
    var t = Lr(Nt.current)
      , r = hl(t, e.type);
    t !== r && (q(Ls, e),
    q(Nt, r))
}
function ec(e) {
    Ls.current === e && (Y(Nt),
    Y(Ls))
}
var se = xr(0);
function ki(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var r = t.memoizedState;
            if (r !== null && (r = r.dehydrated,
            r === null || r.data === "$?" || r.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Pa = [];
function tc() {
    for (var e = 0; e < Pa.length; e++)
        Pa[e]._workInProgressVersionPrimary = null;
    Pa.length = 0
}
var Jo = Yt.ReactCurrentDispatcher
  , Na = Yt.ReactCurrentBatchConfig
  , Wr = 0
  , oe = null
  , ge = null
  , xe = null
  , Ei = !1
  , vs = !1
  , Us = 0
  , Tw = 0;
function je() {
    throw Error(j(321))
}
function rc(e, t) {
    if (t === null)
        return !1;
    for (var r = 0; r < t.length && r < e.length; r++)
        if (!xt(e[r], t[r]))
            return !1;
    return !0
}
function nc(e, t, r, n, s, o) {
    if (Wr = o,
    oe = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Jo.current = e === null || e.memoizedState === null ? Rw : Ow,
    e = r(n, s),
    vs) {
        o = 0;
        do {
            if (vs = !1,
            Us = 0,
            25 <= o)
                throw Error(j(301));
            o += 1,
            xe = ge = null,
            t.updateQueue = null,
            Jo.current = Aw,
            e = r(n, s)
        } while (vs)
    }
    if (Jo.current = Si,
    t = ge !== null && ge.next !== null,
    Wr = 0,
    xe = ge = oe = null,
    Ei = !1,
    t)
        throw Error(j(300));
    return e
}
function sc() {
    var e = Us !== 0;
    return Us = 0,
    e
}
function Tt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return xe === null ? oe.memoizedState = xe = e : xe = xe.next = e,
    xe
}
function ct() {
    if (ge === null) {
        var e = oe.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ge.next;
    var t = xe === null ? oe.memoizedState : xe.next;
    if (t !== null)
        xe = t,
        ge = e;
    else {
        if (e === null)
            throw Error(j(310));
        ge = e,
        e = {
            memoizedState: ge.memoizedState,
            baseState: ge.baseState,
            baseQueue: ge.baseQueue,
            queue: ge.queue,
            next: null
        },
        xe === null ? oe.memoizedState = xe = e : xe = xe.next = e
    }
    return xe
}
function Ms(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Ra(e) {
    var t = ct()
      , r = t.queue;
    if (r === null)
        throw Error(j(311));
    r.lastRenderedReducer = e;
    var n = ge
      , s = n.baseQueue
      , o = r.pending;
    if (o !== null) {
        if (s !== null) {
            var i = s.next;
            s.next = o.next,
            o.next = i
        }
        n.baseQueue = s = o,
        r.pending = null
    }
    if (s !== null) {
        o = s.next,
        n = n.baseState;
        var a = i = null
          , l = null
          , u = o;
        do {
            var c = u.lane;
            if ((Wr & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                n = u.hasEagerState ? u.eagerState : e(n, u.action);
            else {
                var f = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = f,
                i = n) : l = l.next = f,
                oe.lanes |= c,
                Hr |= c
            }
            u = u.next
        } while (u !== null && u !== o);
        l === null ? i = n : l.next = a,
        xt(n, t.memoizedState) || (Ue = !0),
        t.memoizedState = n,
        t.baseState = i,
        t.baseQueue = l,
        r.lastRenderedState = n
    }
    if (e = r.interleaved,
    e !== null) {
        s = e;
        do
            o = s.lane,
            oe.lanes |= o,
            Hr |= o,
            s = s.next;
        while (s !== e)
    } else
        s === null && (r.lanes = 0);
    return [t.memoizedState, r.dispatch]
}
function Oa(e) {
    var t = ct()
      , r = t.queue;
    if (r === null)
        throw Error(j(311));
    r.lastRenderedReducer = e;
    var n = r.dispatch
      , s = r.pending
      , o = t.memoizedState;
    if (s !== null) {
        r.pending = null;
        var i = s = s.next;
        do
            o = e(o, i.action),
            i = i.next;
        while (i !== s);
        xt(o, t.memoizedState) || (Ue = !0),
        t.memoizedState = o,
        t.baseQueue === null && (t.baseState = o),
        r.lastRenderedState = o
    }
    return [o, n]
}
function _p() {}
function bp(e, t) {
    var r = oe
      , n = ct()
      , s = t()
      , o = !xt(n.memoizedState, s);
    if (o && (n.memoizedState = s,
    Ue = !0),
    n = n.queue,
    oc(Sp.bind(null, r, n, e), [e]),
    n.getSnapshot !== t || o || xe !== null && xe.memoizedState.tag & 1) {
        if (r.flags |= 2048,
        Fs(9, Ep.bind(null, r, n, s, t), void 0, null),
        _e === null)
            throw Error(j(349));
        Wr & 30 || kp(r, t, s)
    }
    return s
}
function kp(e, t, r) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: r
    },
    t = oe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    oe.updateQueue = t,
    t.stores = [e]) : (r = t.stores,
    r === null ? t.stores = [e] : r.push(e))
}
function Ep(e, t, r, n) {
    t.value = r,
    t.getSnapshot = n,
    Cp(t) && Tp(e)
}
function Sp(e, t, r) {
    return r(function() {
        Cp(t) && Tp(e)
    })
}
function Cp(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var r = t();
        return !xt(e, r)
    } catch {
        return !0
    }
}
function Tp(e) {
    var t = Kt(e, 1);
    t !== null && wt(t, e, 1, -1)
}
function Rd(e) {
    var t = Tt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ms,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Nw.bind(null, oe, e),
    [t.memoizedState, e]
}
function Fs(e, t, r, n) {
    return e = {
        tag: e,
        create: t,
        destroy: r,
        deps: n,
        next: null
    },
    t = oe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    oe.updateQueue = t,
    t.lastEffect = e.next = e) : (r = t.lastEffect,
    r === null ? t.lastEffect = e.next = e : (n = r.next,
    r.next = e,
    e.next = n,
    t.lastEffect = e)),
    e
}
function jp() {
    return ct().memoizedState
}
function Yo(e, t, r, n) {
    var s = Tt();
    oe.flags |= e,
    s.memoizedState = Fs(1 | t, r, void 0, n === void 0 ? null : n)
}
function Gi(e, t, r, n) {
    var s = ct();
    n = n === void 0 ? null : n;
    var o = void 0;
    if (ge !== null) {
        var i = ge.memoizedState;
        if (o = i.destroy,
        n !== null && rc(n, i.deps)) {
            s.memoizedState = Fs(t, r, o, n);
            return
        }
    }
    oe.flags |= e,
    s.memoizedState = Fs(1 | t, r, o, n)
}
function Od(e, t) {
    return Yo(8390656, 8, e, t)
}
function oc(e, t) {
    return Gi(2048, 8, e, t)
}
function Pp(e, t) {
    return Gi(4, 2, e, t)
}
function Np(e, t) {
    return Gi(4, 4, e, t)
}
function Rp(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function Op(e, t, r) {
    return r = r != null ? r.concat([e]) : null,
    Gi(4, 4, Rp.bind(null, t, e), r)
}
function ic() {}
function Ap(e, t) {
    var r = ct();
    t = t === void 0 ? null : t;
    var n = r.memoizedState;
    return n !== null && t !== null && rc(t, n[1]) ? n[0] : (r.memoizedState = [e, t],
    e)
}
function Ip(e, t) {
    var r = ct();
    t = t === void 0 ? null : t;
    var n = r.memoizedState;
    return n !== null && t !== null && rc(t, n[1]) ? n[0] : (e = e(),
    r.memoizedState = [e, t],
    e)
}
function $p(e, t, r) {
    return Wr & 21 ? (xt(r, t) || (r = Fh(),
    oe.lanes |= r,
    Hr |= r,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Ue = !0),
    e.memoizedState = r)
}
function jw(e, t) {
    var r = V;
    V = r !== 0 && 4 > r ? r : 4,
    e(!0);
    var n = Na.transition;
    Na.transition = {};
    try {
        e(!1),
        t()
    } finally {
        V = r,
        Na.transition = n
    }
}
function Lp() {
    return ct().memoizedState
}
function Pw(e, t, r) {
    var n = mr(e);
    if (r = {
        lane: n,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    Dp(e))
        Up(t, r);
    else if (r = yp(e, t, r, n),
    r !== null) {
        var s = Ae();
        wt(r, e, n, s),
        Mp(r, t, n)
    }
}
function Nw(e, t, r) {
    var n = mr(e)
      , s = {
        lane: n,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (Dp(e))
        Up(t, s);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer,
        o !== null))
            try {
                var i = t.lastRenderedState
                  , a = o(i, r);
                if (s.hasEagerState = !0,
                s.eagerState = a,
                xt(a, i)) {
                    var l = t.interleaved;
                    l === null ? (s.next = s,
                    Qu(t)) : (s.next = l.next,
                    l.next = s),
                    t.interleaved = s;
                    return
                }
            } catch {} finally {}
        r = yp(e, t, s, n),
        r !== null && (s = Ae(),
        wt(r, e, n, s),
        Mp(r, t, n))
    }
}
function Dp(e) {
    var t = e.alternate;
    return e === oe || t !== null && t === oe
}
function Up(e, t) {
    vs = Ei = !0;
    var r = e.pending;
    r === null ? t.next = t : (t.next = r.next,
    r.next = t),
    e.pending = t
}
function Mp(e, t, r) {
    if (r & 4194240) {
        var n = t.lanes;
        n &= e.pendingLanes,
        r |= n,
        t.lanes = r,
        Du(e, r)
    }
}
var Si = {
    readContext: ut,
    useCallback: je,
    useContext: je,
    useEffect: je,
    useImperativeHandle: je,
    useInsertionEffect: je,
    useLayoutEffect: je,
    useMemo: je,
    useReducer: je,
    useRef: je,
    useState: je,
    useDebugValue: je,
    useDeferredValue: je,
    useTransition: je,
    useMutableSource: je,
    useSyncExternalStore: je,
    useId: je,
    unstable_isNewReconciler: !1
}
  , Rw = {
    readContext: ut,
    useCallback: function(e, t) {
        return Tt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: ut,
    useEffect: Od,
    useImperativeHandle: function(e, t, r) {
        return r = r != null ? r.concat([e]) : null,
        Yo(4194308, 4, Rp.bind(null, t, e), r)
    },
    useLayoutEffect: function(e, t) {
        return Yo(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Yo(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var r = Tt();
        return t = t === void 0 ? null : t,
        e = e(),
        r.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, r) {
        var n = Tt();
        return t = r !== void 0 ? r(t) : t,
        n.memoizedState = n.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        n.queue = e,
        e = e.dispatch = Pw.bind(null, oe, e),
        [n.memoizedState, e]
    },
    useRef: function(e) {
        var t = Tt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Rd,
    useDebugValue: ic,
    useDeferredValue: function(e) {
        return Tt().memoizedState = e
    },
    useTransition: function() {
        var e = Rd(!1)
          , t = e[0];
        return e = jw.bind(null, e[1]),
        Tt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, r) {
        var n = oe
          , s = Tt();
        if (ee) {
            if (r === void 0)
                throw Error(j(407));
            r = r()
        } else {
            if (r = t(),
            _e === null)
                throw Error(j(349));
            Wr & 30 || kp(n, t, r)
        }
        s.memoizedState = r;
        var o = {
            value: r,
            getSnapshot: t
        };
        return s.queue = o,
        Od(Sp.bind(null, n, o, e), [e]),
        n.flags |= 2048,
        Fs(9, Ep.bind(null, n, o, r, t), void 0, null),
        r
    },
    useId: function() {
        var e = Tt()
          , t = _e.identifierPrefix;
        if (ee) {
            var r = Mt
              , n = Ut;
            r = (n & ~(1 << 32 - yt(n) - 1)).toString(32) + r,
            t = ":" + t + "R" + r,
            r = Us++,
            0 < r && (t += "H" + r.toString(32)),
            t += ":"
        } else
            r = Tw++,
            t = ":" + t + "r" + r.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , Ow = {
    readContext: ut,
    useCallback: Ap,
    useContext: ut,
    useEffect: oc,
    useImperativeHandle: Op,
    useInsertionEffect: Pp,
    useLayoutEffect: Np,
    useMemo: Ip,
    useReducer: Ra,
    useRef: jp,
    useState: function() {
        return Ra(Ms)
    },
    useDebugValue: ic,
    useDeferredValue: function(e) {
        var t = ct();
        return $p(t, ge.memoizedState, e)
    },
    useTransition: function() {
        var e = Ra(Ms)[0]
          , t = ct().memoizedState;
        return [e, t]
    },
    useMutableSource: _p,
    useSyncExternalStore: bp,
    useId: Lp,
    unstable_isNewReconciler: !1
}
  , Aw = {
    readContext: ut,
    useCallback: Ap,
    useContext: ut,
    useEffect: oc,
    useImperativeHandle: Op,
    useInsertionEffect: Pp,
    useLayoutEffect: Np,
    useMemo: Ip,
    useReducer: Oa,
    useRef: jp,
    useState: function() {
        return Oa(Ms)
    },
    useDebugValue: ic,
    useDeferredValue: function(e) {
        var t = ct();
        return ge === null ? t.memoizedState = e : $p(t, ge.memoizedState, e)
    },
    useTransition: function() {
        var e = Oa(Ms)[0]
          , t = ct().memoizedState;
        return [e, t]
    },
    useMutableSource: _p,
    useSyncExternalStore: bp,
    useId: Lp,
    unstable_isNewReconciler: !1
};
function ht(e, t) {
    if (e && e.defaultProps) {
        t = ie({}, t),
        e = e.defaultProps;
        for (var r in e)
            t[r] === void 0 && (t[r] = e[r]);
        return t
    }
    return t
}
function Il(e, t, r, n) {
    t = e.memoizedState,
    r = r(n, t),
    r = r == null ? t : ie({}, t, r),
    e.memoizedState = r,
    e.lanes === 0 && (e.updateQueue.baseState = r)
}
var Ji = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? Yr(e) === e : !1
    },
    enqueueSetState: function(e, t, r) {
        e = e._reactInternals;
        var n = Ae()
          , s = mr(e)
          , o = Ft(n, s);
        o.payload = t,
        r != null && (o.callback = r),
        t = hr(e, o, s),
        t !== null && (wt(t, e, s, n),
        Go(t, e, s))
    },
    enqueueReplaceState: function(e, t, r) {
        e = e._reactInternals;
        var n = Ae()
          , s = mr(e)
          , o = Ft(n, s);
        o.tag = 1,
        o.payload = t,
        r != null && (o.callback = r),
        t = hr(e, o, s),
        t !== null && (wt(t, e, s, n),
        Go(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var r = Ae()
          , n = mr(e)
          , s = Ft(r, n);
        s.tag = 2,
        t != null && (s.callback = t),
        t = hr(e, s, n),
        t !== null && (wt(t, e, n, r),
        Go(t, e, n))
    }
};
function Ad(e, t, r, n, s, o, i) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Os(r, n) || !Os(s, o) : !0
}
function Fp(e, t, r) {
    var n = !1
      , s = yr
      , o = t.contextType;
    return typeof o == "object" && o !== null ? o = ut(o) : (s = Fe(t) ? Br : Re.current,
    n = t.contextTypes,
    o = (n = n != null) ? Pn(e, s) : yr),
    t = new t(r,o),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = Ji,
    e.stateNode = t,
    t._reactInternals = e,
    n && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = s,
    e.__reactInternalMemoizedMaskedChildContext = o),
    t
}
function Id(e, t, r, n) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(r, n),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(r, n),
    t.state !== e && Ji.enqueueReplaceState(t, t.state, null)
}
function $l(e, t, r, n) {
    var s = e.stateNode;
    s.props = r,
    s.state = e.memoizedState,
    s.refs = {},
    Xu(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? s.context = ut(o) : (o = Fe(t) ? Br : Re.current,
    s.context = Pn(e, o)),
    s.state = e.memoizedState,
    o = t.getDerivedStateFromProps,
    typeof o == "function" && (Il(e, t, o, r),
    s.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state,
    typeof s.componentWillMount == "function" && s.componentWillMount(),
    typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
    t !== s.state && Ji.enqueueReplaceState(s, s.state, null),
    bi(e, r, s, n),
    s.state = e.memoizedState),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}
function An(e, t) {
    try {
        var r = ""
          , n = t;
        do
            r += ay(n),
            n = n.return;
        while (n);
        var s = r
    } catch (o) {
        s = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}
function Aa(e, t, r) {
    return {
        value: e,
        source: null,
        stack: r ?? null,
        digest: t ?? null
    }
}
function Ll(e, t) {
    try {
        console.error(t.value)
    } catch (r) {
        setTimeout(function() {
            throw r
        })
    }
}
var Iw = typeof WeakMap == "function" ? WeakMap : Map;
function zp(e, t, r) {
    r = Ft(-1, r),
    r.tag = 3,
    r.payload = {
        element: null
    };
    var n = t.value;
    return r.callback = function() {
        Ti || (Ti = !0,
        Kl = n),
        Ll(e, t)
    }
    ,
    r
}
function Bp(e, t, r) {
    r = Ft(-1, r),
    r.tag = 3;
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
        var s = t.value;
        r.payload = function() {
            return n(s)
        }
        ,
        r.callback = function() {
            Ll(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (r.callback = function() {
        Ll(e, t),
        typeof n != "function" && (pr === null ? pr = new Set([this]) : pr.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: i !== null ? i : ""
        })
    }
    ),
    r
}
function $d(e, t, r) {
    var n = e.pingCache;
    if (n === null) {
        n = e.pingCache = new Iw;
        var s = new Set;
        n.set(t, s)
    } else
        s = n.get(t),
        s === void 0 && (s = new Set,
        n.set(t, s));
    s.has(r) || (s.add(r),
    e = Gw.bind(null, e, t, r),
    t.then(e, e))
}
function Ld(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Dd(e, t, r, n, s) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = s,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    r.flags |= 131072,
    r.flags &= -52805,
    r.tag === 1 && (r.alternate === null ? r.tag = 17 : (t = Ft(-1, 1),
    t.tag = 2,
    hr(r, t, 1))),
    r.lanes |= 1),
    e)
}
var $w = Yt.ReactCurrentOwner
  , Ue = !1;
function Oe(e, t, r, n) {
    t.child = e === null ? vp(t, null, r, n) : Rn(t, e.child, r, n)
}
function Ud(e, t, r, n, s) {
    r = r.render;
    var o = t.ref;
    return En(t, s),
    n = nc(e, t, r, n, o, s),
    r = sc(),
    e !== null && !Ue ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    qt(e, t, s)) : (ee && r && Hu(t),
    t.flags |= 1,
    Oe(e, t, n, s),
    t.child)
}
function Md(e, t, r, n, s) {
    if (e === null) {
        var o = r.type;
        return typeof o == "function" && !pc(o) && o.defaultProps === void 0 && r.compare === null && r.defaultProps === void 0 ? (t.tag = 15,
        t.type = o,
        Vp(e, t, o, n, s)) : (e = ei(r.type, null, n, t, t.mode, s),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (o = e.child,
    !(e.lanes & s)) {
        var i = o.memoizedProps;
        if (r = r.compare,
        r = r !== null ? r : Os,
        r(i, n) && e.ref === t.ref)
            return qt(e, t, s)
    }
    return t.flags |= 1,
    e = gr(o, n),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Vp(e, t, r, n, s) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (Os(o, n) && e.ref === t.ref)
            if (Ue = !1,
            t.pendingProps = n = o,
            (e.lanes & s) !== 0)
                e.flags & 131072 && (Ue = !0);
            else
                return t.lanes = e.lanes,
                qt(e, t, s)
    }
    return Dl(e, t, r, n, s)
}
function Wp(e, t, r) {
    var n = t.pendingProps
      , s = n.children
      , o = e !== null ? e.memoizedState : null;
    if (n.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            q(wn, We),
            We |= r;
        else {
            if (!(r & 1073741824))
                return e = o !== null ? o.baseLanes | r : r,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                q(wn, We),
                We |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            n = o !== null ? o.baseLanes : r,
            q(wn, We),
            We |= n
        }
    else
        o !== null ? (n = o.baseLanes | r,
        t.memoizedState = null) : n = r,
        q(wn, We),
        We |= n;
    return Oe(e, t, s, r),
    t.child
}
function Hp(e, t) {
    var r = t.ref;
    (e === null && r !== null || e !== null && e.ref !== r) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Dl(e, t, r, n, s) {
    var o = Fe(r) ? Br : Re.current;
    return o = Pn(t, o),
    En(t, s),
    r = nc(e, t, r, n, o, s),
    n = sc(),
    e !== null && !Ue ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    qt(e, t, s)) : (ee && n && Hu(t),
    t.flags |= 1,
    Oe(e, t, r, s),
    t.child)
}
function Fd(e, t, r, n, s) {
    if (Fe(r)) {
        var o = !0;
        vi(t)
    } else
        o = !1;
    if (En(t, s),
    t.stateNode === null)
        Qo(e, t),
        Fp(t, r, n),
        $l(t, r, n, s),
        n = !0;
    else if (e === null) {
        var i = t.stateNode
          , a = t.memoizedProps;
        i.props = a;
        var l = i.context
          , u = r.contextType;
        typeof u == "object" && u !== null ? u = ut(u) : (u = Fe(r) ? Br : Re.current,
        u = Pn(t, u));
        var c = r.getDerivedStateFromProps
          , f = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function";
        f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== n || l !== u) && Id(t, i, n, u),
        nr = !1;
        var h = t.memoizedState;
        i.state = h,
        bi(t, n, i, s),
        l = t.memoizedState,
        a !== n || h !== l || Me.current || nr ? (typeof c == "function" && (Il(t, r, c, n),
        l = t.memoizedState),
        (a = nr || Ad(t, r, a, n, h, l, u)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = n,
        t.memoizedState = l),
        i.props = n,
        i.state = l,
        i.context = u,
        n = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        n = !1)
    } else {
        i = t.stateNode,
        wp(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : ht(t.type, a),
        i.props = u,
        f = t.pendingProps,
        h = i.context,
        l = r.contextType,
        typeof l == "object" && l !== null ? l = ut(l) : (l = Fe(r) ? Br : Re.current,
        l = Pn(t, l));
        var g = r.getDerivedStateFromProps;
        (c = typeof g == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== f || h !== l) && Id(t, i, n, l),
        nr = !1,
        h = t.memoizedState,
        i.state = h,
        bi(t, n, i, s);
        var x = t.memoizedState;
        a !== f || h !== x || Me.current || nr ? (typeof g == "function" && (Il(t, r, g, n),
        x = t.memoizedState),
        (u = nr || Ad(t, r, u, n, h, x, l) || !1) ? (c || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, x, l),
        typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(n, x, l)),
        typeof i.componentDidUpdate == "function" && (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = n,
        t.memoizedState = x),
        i.props = n,
        i.state = x,
        i.context = l,
        n = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        n = !1)
    }
    return Ul(e, t, r, n, o, s)
}
function Ul(e, t, r, n, s, o) {
    Hp(e, t);
    var i = (t.flags & 128) !== 0;
    if (!n && !i)
        return s && Sd(t, r, !1),
        qt(e, t, o);
    n = t.stateNode,
    $w.current = t;
    var a = i && typeof r.getDerivedStateFromError != "function" ? null : n.render();
    return t.flags |= 1,
    e !== null && i ? (t.child = Rn(t, e.child, null, o),
    t.child = Rn(t, null, a, o)) : Oe(e, t, a, o),
    t.memoizedState = n.state,
    s && Sd(t, r, !0),
    t.child
}
function Kp(e) {
    var t = e.stateNode;
    t.pendingContext ? Ed(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ed(e, t.context, !1),
    Zu(e, t.containerInfo)
}
function zd(e, t, r, n, s) {
    return Nn(),
    qu(s),
    t.flags |= 256,
    Oe(e, t, r, n),
    t.child
}
var Ml = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Fl(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function qp(e, t, r) {
    var n = t.pendingProps, s = se.current, o = !1, i = (t.flags & 128) !== 0, a;
    if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a ? (o = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1),
    q(se, s & 1),
    e === null)
        return Ol(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (i = n.children,
        e = n.fallback,
        o ? (n = t.mode,
        o = t.child,
        i = {
            mode: "hidden",
            children: i
        },
        !(n & 1) && o !== null ? (o.childLanes = 0,
        o.pendingProps = i) : o = Xi(i, n, 0, null),
        e = Fr(e, n, r, null),
        o.return = t,
        e.return = t,
        o.sibling = e,
        t.child = o,
        t.child.memoizedState = Fl(r),
        t.memoizedState = Ml,
        e) : ac(t, i));
    if (s = e.memoizedState,
    s !== null && (a = s.dehydrated,
    a !== null))
        return Lw(e, t, i, n, a, s, r);
    if (o) {
        o = n.fallback,
        i = t.mode,
        s = e.child,
        a = s.sibling;
        var l = {
            mode: "hidden",
            children: n.children
        };
        return !(i & 1) && t.child !== s ? (n = t.child,
        n.childLanes = 0,
        n.pendingProps = l,
        t.deletions = null) : (n = gr(s, l),
        n.subtreeFlags = s.subtreeFlags & 14680064),
        a !== null ? o = gr(a, o) : (o = Fr(o, i, r, null),
        o.flags |= 2),
        o.return = t,
        n.return = t,
        n.sibling = o,
        t.child = n,
        n = o,
        o = t.child,
        i = e.child.memoizedState,
        i = i === null ? Fl(r) : {
            baseLanes: i.baseLanes | r,
            cachePool: null,
            transitions: i.transitions
        },
        o.memoizedState = i,
        o.childLanes = e.childLanes & ~r,
        t.memoizedState = Ml,
        n
    }
    return o = e.child,
    e = o.sibling,
    n = gr(o, {
        mode: "visible",
        children: n.children
    }),
    !(t.mode & 1) && (n.lanes = r),
    n.return = t,
    n.sibling = null,
    e !== null && (r = t.deletions,
    r === null ? (t.deletions = [e],
    t.flags |= 16) : r.push(e)),
    t.child = n,
    t.memoizedState = null,
    n
}
function ac(e, t) {
    return t = Xi({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function bo(e, t, r, n) {
    return n !== null && qu(n),
    Rn(t, e.child, null, r),
    e = ac(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function Lw(e, t, r, n, s, o, i) {
    if (r)
        return t.flags & 256 ? (t.flags &= -257,
        n = Aa(Error(j(422))),
        bo(e, t, i, n)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (o = n.fallback,
        s = t.mode,
        n = Xi({
            mode: "visible",
            children: n.children
        }, s, 0, null),
        o = Fr(o, s, i, null),
        o.flags |= 2,
        n.return = t,
        o.return = t,
        n.sibling = o,
        t.child = n,
        t.mode & 1 && Rn(t, e.child, null, i),
        t.child.memoizedState = Fl(i),
        t.memoizedState = Ml,
        o);
    if (!(t.mode & 1))
        return bo(e, t, i, null);
    if (s.data === "$!") {
        if (n = s.nextSibling && s.nextSibling.dataset,
        n)
            var a = n.dgst;
        return n = a,
        o = Error(j(419)),
        n = Aa(o, n, void 0),
        bo(e, t, i, n)
    }
    if (a = (i & e.childLanes) !== 0,
    Ue || a) {
        if (n = _e,
        n !== null) {
            switch (i & -i) {
            case 4:
                s = 2;
                break;
            case 16:
                s = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                s = 32;
                break;
            case 536870912:
                s = 268435456;
                break;
            default:
                s = 0
            }
            s = s & (n.suspendedLanes | i) ? 0 : s,
            s !== 0 && s !== o.retryLane && (o.retryLane = s,
            Kt(e, s),
            wt(n, e, s, -1))
        }
        return hc(),
        n = Aa(Error(j(421))),
        bo(e, t, i, n)
    }
    return s.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = Jw.bind(null, e),
    s._reactRetry = t,
    null) : (e = o.treeContext,
    Qe = fr(s.nextSibling),
    Xe = t,
    ee = !0,
    vt = null,
    e !== null && (st[ot++] = Ut,
    st[ot++] = Mt,
    st[ot++] = Vr,
    Ut = e.id,
    Mt = e.overflow,
    Vr = t),
    t = ac(t, n.children),
    t.flags |= 4096,
    t)
}
function Bd(e, t, r) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t),
    Al(e.return, t, r)
}
function Ia(e, t, r, n, s) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: n,
        tail: r,
        tailMode: s
    } : (o.isBackwards = t,
    o.rendering = null,
    o.renderingStartTime = 0,
    o.last = n,
    o.tail = r,
    o.tailMode = s)
}
function Gp(e, t, r) {
    var n = t.pendingProps
      , s = n.revealOrder
      , o = n.tail;
    if (Oe(e, t, n.children, r),
    n = se.current,
    n & 2)
        n = n & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Bd(e, r, t);
                else if (e.tag === 19)
                    Bd(e, r, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        n &= 1
    }
    if (q(se, n),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (s) {
        case "forwards":
            for (r = t.child,
            s = null; r !== null; )
                e = r.alternate,
                e !== null && ki(e) === null && (s = r),
                r = r.sibling;
            r = s,
            r === null ? (s = t.child,
            t.child = null) : (s = r.sibling,
            r.sibling = null),
            Ia(t, !1, s, r, o);
            break;
        case "backwards":
            for (r = null,
            s = t.child,
            t.child = null; s !== null; ) {
                if (e = s.alternate,
                e !== null && ki(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling,
                s.sibling = r,
                r = s,
                s = e
            }
            Ia(t, !0, r, null, o);
            break;
        case "together":
            Ia(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Qo(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function qt(e, t, r) {
    if (e !== null && (t.dependencies = e.dependencies),
    Hr |= t.lanes,
    !(r & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(j(153));
    if (t.child !== null) {
        for (e = t.child,
        r = gr(e, e.pendingProps),
        t.child = r,
        r.return = t; e.sibling !== null; )
            e = e.sibling,
            r = r.sibling = gr(e, e.pendingProps),
            r.return = t;
        r.sibling = null
    }
    return t.child
}
function Dw(e, t, r) {
    switch (t.tag) {
    case 3:
        Kp(t),
        Nn();
        break;
    case 5:
        xp(t);
        break;
    case 1:
        Fe(t.type) && vi(t);
        break;
    case 4:
        Zu(t, t.stateNode.containerInfo);
        break;
    case 10:
        var n = t.type._context
          , s = t.memoizedProps.value;
        q(xi, n._currentValue),
        n._currentValue = s;
        break;
    case 13:
        if (n = t.memoizedState,
        n !== null)
            return n.dehydrated !== null ? (q(se, se.current & 1),
            t.flags |= 128,
            null) : r & t.child.childLanes ? qp(e, t, r) : (q(se, se.current & 1),
            e = qt(e, t, r),
            e !== null ? e.sibling : null);
        q(se, se.current & 1);
        break;
    case 19:
        if (n = (r & t.childLanes) !== 0,
        e.flags & 128) {
            if (n)
                return Gp(e, t, r);
            t.flags |= 128
        }
        if (s = t.memoizedState,
        s !== null && (s.rendering = null,
        s.tail = null,
        s.lastEffect = null),
        q(se, se.current),
        n)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        Wp(e, t, r)
    }
    return qt(e, t, r)
}
var Jp, zl, Yp, Qp;
Jp = function(e, t) {
    for (var r = t.child; r !== null; ) {
        if (r.tag === 5 || r.tag === 6)
            e.appendChild(r.stateNode);
        else if (r.tag !== 4 && r.child !== null) {
            r.child.return = r,
            r = r.child;
            continue
        }
        if (r === t)
            break;
        for (; r.sibling === null; ) {
            if (r.return === null || r.return === t)
                return;
            r = r.return
        }
        r.sibling.return = r.return,
        r = r.sibling
    }
}
;
zl = function() {}
;
Yp = function(e, t, r, n) {
    var s = e.memoizedProps;
    if (s !== n) {
        e = t.stateNode,
        Lr(Nt.current);
        var o = null;
        switch (r) {
        case "input":
            s = ul(e, s),
            n = ul(e, n),
            o = [];
            break;
        case "select":
            s = ie({}, s, {
                value: void 0
            }),
            n = ie({}, n, {
                value: void 0
            }),
            o = [];
            break;
        case "textarea":
            s = fl(e, s),
            n = fl(e, n),
            o = [];
            break;
        default:
            typeof s.onClick != "function" && typeof n.onClick == "function" && (e.onclick = mi)
        }
        pl(r, n);
        var i;
        r = null;
        for (u in s)
            if (!n.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null)
                if (u === "style") {
                    var a = s[u];
                    for (i in a)
                        a.hasOwnProperty(i) && (r || (r = {}),
                        r[i] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Ss.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
        for (u in n) {
            var l = n[u];
            if (a = s != null ? s[u] : void 0,
            n.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (i in a)
                            !a.hasOwnProperty(i) || l && l.hasOwnProperty(i) || (r || (r = {}),
                            r[i] = "");
                        for (i in l)
                            l.hasOwnProperty(i) && a[i] !== l[i] && (r || (r = {}),
                            r[i] = l[i])
                    } else
                        r || (o || (o = []),
                        o.push(u, r)),
                        r = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (o = o || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (o = o || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Ss.hasOwnProperty(u) ? (l != null && u === "onScroll" && J("scroll", e),
                    o || a === l || (o = [])) : (o = o || []).push(u, l))
        }
        r && (o = o || []).push("style", r);
        var u = o;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
Qp = function(e, t, r, n) {
    r !== n && (t.flags |= 4)
}
;
function ts(e, t) {
    if (!ee)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var r = null; t !== null; )
                t.alternate !== null && (r = t),
                t = t.sibling;
            r === null ? e.tail = null : r.sibling = null;
            break;
        case "collapsed":
            r = e.tail;
            for (var n = null; r !== null; )
                r.alternate !== null && (n = r),
                r = r.sibling;
            n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null
        }
}
function Pe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , r = 0
      , n = 0;
    if (t)
        for (var s = e.child; s !== null; )
            r |= s.lanes | s.childLanes,
            n |= s.subtreeFlags & 14680064,
            n |= s.flags & 14680064,
            s.return = e,
            s = s.sibling;
    else
        for (s = e.child; s !== null; )
            r |= s.lanes | s.childLanes,
            n |= s.subtreeFlags,
            n |= s.flags,
            s.return = e,
            s = s.sibling;
    return e.subtreeFlags |= n,
    e.childLanes = r,
    t
}
function Uw(e, t, r) {
    var n = t.pendingProps;
    switch (Ku(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return Pe(t),
        null;
    case 1:
        return Fe(t.type) && gi(),
        Pe(t),
        null;
    case 3:
        return n = t.stateNode,
        On(),
        Y(Me),
        Y(Re),
        tc(),
        n.pendingContext && (n.context = n.pendingContext,
        n.pendingContext = null),
        (e === null || e.child === null) && (xo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        vt !== null && (Jl(vt),
        vt = null))),
        zl(e, t),
        Pe(t),
        null;
    case 5:
        ec(t);
        var s = Lr(Ds.current);
        if (r = t.type,
        e !== null && t.stateNode != null)
            Yp(e, t, r, n, s),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!n) {
                if (t.stateNode === null)
                    throw Error(j(166));
                return Pe(t),
                null
            }
            if (e = Lr(Nt.current),
            xo(t)) {
                n = t.stateNode,
                r = t.type;
                var o = t.memoizedProps;
                switch (n[jt] = t,
                n[$s] = o,
                e = (t.mode & 1) !== 0,
                r) {
                case "dialog":
                    J("cancel", n),
                    J("close", n);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    J("load", n);
                    break;
                case "video":
                case "audio":
                    for (s = 0; s < cs.length; s++)
                        J(cs[s], n);
                    break;
                case "source":
                    J("error", n);
                    break;
                case "img":
                case "image":
                case "link":
                    J("error", n),
                    J("load", n);
                    break;
                case "details":
                    J("toggle", n);
                    break;
                case "input":
                    Qc(n, o),
                    J("invalid", n);
                    break;
                case "select":
                    n._wrapperState = {
                        wasMultiple: !!o.multiple
                    },
                    J("invalid", n);
                    break;
                case "textarea":
                    Zc(n, o),
                    J("invalid", n)
                }
                pl(r, o),
                s = null;
                for (var i in o)
                    if (o.hasOwnProperty(i)) {
                        var a = o[i];
                        i === "children" ? typeof a == "string" ? n.textContent !== a && (o.suppressHydrationWarning !== !0 && wo(n.textContent, a, e),
                        s = ["children", a]) : typeof a == "number" && n.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && wo(n.textContent, a, e),
                        s = ["children", "" + a]) : Ss.hasOwnProperty(i) && a != null && i === "onScroll" && J("scroll", n)
                    }
                switch (r) {
                case "input":
                    co(n),
                    Xc(n, o, !0);
                    break;
                case "textarea":
                    co(n),
                    ed(n);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof o.onClick == "function" && (n.onclick = mi)
                }
                n = s,
                t.updateQueue = n,
                n !== null && (t.flags |= 4)
            } else {
                i = s.nodeType === 9 ? s : s.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = Sh(r)),
                e === "http://www.w3.org/1999/xhtml" ? r === "script" ? (e = i.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof n.is == "string" ? e = i.createElement(r, {
                    is: n.is
                }) : (e = i.createElement(r),
                r === "select" && (i = e,
                n.multiple ? i.multiple = !0 : n.size && (i.size = n.size))) : e = i.createElementNS(e, r),
                e[jt] = t,
                e[$s] = n,
                Jp(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (i = ml(r, n),
                    r) {
                    case "dialog":
                        J("cancel", e),
                        J("close", e),
                        s = n;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        J("load", e),
                        s = n;
                        break;
                    case "video":
                    case "audio":
                        for (s = 0; s < cs.length; s++)
                            J(cs[s], e);
                        s = n;
                        break;
                    case "source":
                        J("error", e),
                        s = n;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        J("error", e),
                        J("load", e),
                        s = n;
                        break;
                    case "details":
                        J("toggle", e),
                        s = n;
                        break;
                    case "input":
                        Qc(e, n),
                        s = ul(e, n),
                        J("invalid", e);
                        break;
                    case "option":
                        s = n;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!n.multiple
                        },
                        s = ie({}, n, {
                            value: void 0
                        }),
                        J("invalid", e);
                        break;
                    case "textarea":
                        Zc(e, n),
                        s = fl(e, n),
                        J("invalid", e);
                        break;
                    default:
                        s = n
                    }
                    pl(r, s),
                    a = s;
                    for (o in a)
                        if (a.hasOwnProperty(o)) {
                            var l = a[o];
                            o === "style" ? jh(e, l) : o === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && Ch(e, l)) : o === "children" ? typeof l == "string" ? (r !== "textarea" || l !== "") && Cs(e, l) : typeof l == "number" && Cs(e, "" + l) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Ss.hasOwnProperty(o) ? l != null && o === "onScroll" && J("scroll", e) : l != null && Ru(e, o, l, i))
                        }
                    switch (r) {
                    case "input":
                        co(e),
                        Xc(e, n, !1);
                        break;
                    case "textarea":
                        co(e),
                        ed(e);
                        break;
                    case "option":
                        n.value != null && e.setAttribute("value", "" + vr(n.value));
                        break;
                    case "select":
                        e.multiple = !!n.multiple,
                        o = n.value,
                        o != null ? xn(e, !!n.multiple, o, !1) : n.defaultValue != null && xn(e, !!n.multiple, n.defaultValue, !0);
                        break;
                    default:
                        typeof s.onClick == "function" && (e.onclick = mi)
                    }
                    switch (r) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        n = !!n.autoFocus;
                        break e;
                    case "img":
                        n = !0;
                        break e;
                    default:
                        n = !1
                    }
                }
                n && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return Pe(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Qp(e, t, e.memoizedProps, n);
        else {
            if (typeof n != "string" && t.stateNode === null)
                throw Error(j(166));
            if (r = Lr(Ds.current),
            Lr(Nt.current),
            xo(t)) {
                if (n = t.stateNode,
                r = t.memoizedProps,
                n[jt] = t,
                (o = n.nodeValue !== r) && (e = Xe,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        wo(n.nodeValue, r, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && wo(n.nodeValue, r, (e.mode & 1) !== 0)
                    }
                o && (t.flags |= 4)
            } else
                n = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(n),
                n[jt] = t,
                t.stateNode = n
        }
        return Pe(t),
        null;
    case 13:
        if (Y(se),
        n = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ee && Qe !== null && t.mode & 1 && !(t.flags & 128))
                mp(),
                Nn(),
                t.flags |= 98560,
                o = !1;
            else if (o = xo(t),
            n !== null && n.dehydrated !== null) {
                if (e === null) {
                    if (!o)
                        throw Error(j(318));
                    if (o = t.memoizedState,
                    o = o !== null ? o.dehydrated : null,
                    !o)
                        throw Error(j(317));
                    o[jt] = t
                } else
                    Nn(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Pe(t),
                o = !1
            } else
                vt !== null && (Jl(vt),
                vt = null),
                o = !0;
            if (!o)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = r,
        t) : (n = n !== null,
        n !== (e !== null && e.memoizedState !== null) && n && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || se.current & 1 ? ye === 0 && (ye = 3) : hc())),
        t.updateQueue !== null && (t.flags |= 4),
        Pe(t),
        null);
    case 4:
        return On(),
        zl(e, t),
        e === null && As(t.stateNode.containerInfo),
        Pe(t),
        null;
    case 10:
        return Yu(t.type._context),
        Pe(t),
        null;
    case 17:
        return Fe(t.type) && gi(),
        Pe(t),
        null;
    case 19:
        if (Y(se),
        o = t.memoizedState,
        o === null)
            return Pe(t),
            null;
        if (n = (t.flags & 128) !== 0,
        i = o.rendering,
        i === null)
            if (n)
                ts(o, !1);
            else {
                if (ye !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (i = ki(e),
                        i !== null) {
                            for (t.flags |= 128,
                            ts(o, !1),
                            n = i.updateQueue,
                            n !== null && (t.updateQueue = n,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            n = r,
                            r = t.child; r !== null; )
                                o = r,
                                e = n,
                                o.flags &= 14680066,
                                i = o.alternate,
                                i === null ? (o.childLanes = 0,
                                o.lanes = e,
                                o.child = null,
                                o.subtreeFlags = 0,
                                o.memoizedProps = null,
                                o.memoizedState = null,
                                o.updateQueue = null,
                                o.dependencies = null,
                                o.stateNode = null) : (o.childLanes = i.childLanes,
                                o.lanes = i.lanes,
                                o.child = i.child,
                                o.subtreeFlags = 0,
                                o.deletions = null,
                                o.memoizedProps = i.memoizedProps,
                                o.memoizedState = i.memoizedState,
                                o.updateQueue = i.updateQueue,
                                o.type = i.type,
                                e = i.dependencies,
                                o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                r = r.sibling;
                            return q(se, se.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                o.tail !== null && de() > In && (t.flags |= 128,
                n = !0,
                ts(o, !1),
                t.lanes = 4194304)
            }
        else {
            if (!n)
                if (e = ki(i),
                e !== null) {
                    if (t.flags |= 128,
                    n = !0,
                    r = e.updateQueue,
                    r !== null && (t.updateQueue = r,
                    t.flags |= 4),
                    ts(o, !0),
                    o.tail === null && o.tailMode === "hidden" && !i.alternate && !ee)
                        return Pe(t),
                        null
                } else
                    2 * de() - o.renderingStartTime > In && r !== 1073741824 && (t.flags |= 128,
                    n = !0,
                    ts(o, !1),
                    t.lanes = 4194304);
            o.isBackwards ? (i.sibling = t.child,
            t.child = i) : (r = o.last,
            r !== null ? r.sibling = i : t.child = i,
            o.last = i)
        }
        return o.tail !== null ? (t = o.tail,
        o.rendering = t,
        o.tail = t.sibling,
        o.renderingStartTime = de(),
        t.sibling = null,
        r = se.current,
        q(se, n ? r & 1 | 2 : r & 1),
        t) : (Pe(t),
        null);
    case 22:
    case 23:
        return fc(),
        n = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== n && (t.flags |= 8192),
        n && t.mode & 1 ? We & 1073741824 && (Pe(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Pe(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(j(156, t.tag))
}
function Mw(e, t) {
    switch (Ku(t),
    t.tag) {
    case 1:
        return Fe(t.type) && gi(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return On(),
        Y(Me),
        Y(Re),
        tc(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return ec(t),
        null;
    case 13:
        if (Y(se),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(j(340));
            Nn()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return Y(se),
        null;
    case 4:
        return On(),
        null;
    case 10:
        return Yu(t.type._context),
        null;
    case 22:
    case 23:
        return fc(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var ko = !1
  , Ne = !1
  , Fw = typeof WeakSet == "function" ? WeakSet : Set
  , P = null;
function yn(e, t) {
    var r = e.ref;
    if (r !== null)
        if (typeof r == "function")
            try {
                r(null)
            } catch (n) {
                ue(e, t, n)
            }
        else
            r.current = null
}
function Bl(e, t, r) {
    try {
        r()
    } catch (n) {
        ue(e, t, n)
    }
}
var Vd = !1;
function zw(e, t) {
    if (Sl = fi,
    e = rp(),
    Wu(e)) {
        if ("selectionStart"in e)
            var r = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                r = (r = e.ownerDocument) && r.defaultView || window;
                var n = r.getSelection && r.getSelection();
                if (n && n.rangeCount !== 0) {
                    r = n.anchorNode;
                    var s = n.anchorOffset
                      , o = n.focusNode;
                    n = n.focusOffset;
                    try {
                        r.nodeType,
                        o.nodeType
                    } catch {
                        r = null;
                        break e
                    }
                    var i = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , f = e
                      , h = null;
                    t: for (; ; ) {
                        for (var g; f !== r || s !== 0 && f.nodeType !== 3 || (a = i + s),
                        f !== o || n !== 0 && f.nodeType !== 3 || (l = i + n),
                        f.nodeType === 3 && (i += f.nodeValue.length),
                        (g = f.firstChild) !== null; )
                            h = f,
                            f = g;
                        for (; ; ) {
                            if (f === e)
                                break t;
                            if (h === r && ++u === s && (a = i),
                            h === o && ++c === n && (l = i),
                            (g = f.nextSibling) !== null)
                                break;
                            f = h,
                            h = f.parentNode
                        }
                        f = g
                    }
                    r = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    r = null
            }
        r = r || {
            start: 0,
            end: 0
        }
    } else
        r = null;
    for (Cl = {
        focusedElem: e,
        selectionRange: r
    },
    fi = !1,
    P = t; P !== null; )
        if (t = P,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            P = e;
        else
            for (; P !== null; ) {
                t = P;
                try {
                    var x = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (x !== null) {
                                var w = x.memoizedProps
                                  , b = x.memoizedState
                                  , v = t.stateNode
                                  , p = v.getSnapshotBeforeUpdate(t.elementType === t.type ? w : ht(t.type, w), b);
                                v.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var m = t.stateNode.containerInfo;
                            m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(j(163))
                        }
                } catch (_) {
                    ue(t, t.return, _)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    P = e;
                    break
                }
                P = t.return
            }
    return x = Vd,
    Vd = !1,
    x
}
function ys(e, t, r) {
    var n = t.updateQueue;
    if (n = n !== null ? n.lastEffect : null,
    n !== null) {
        var s = n = n.next;
        do {
            if ((s.tag & e) === e) {
                var o = s.destroy;
                s.destroy = void 0,
                o !== void 0 && Bl(t, r, o)
            }
            s = s.next
        } while (s !== n)
    }
}
function Yi(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var r = t = t.next;
        do {
            if ((r.tag & e) === e) {
                var n = r.create;
                r.destroy = n()
            }
            r = r.next
        } while (r !== t)
    }
}
function Vl(e) {
    var t = e.ref;
    if (t !== null) {
        var r = e.stateNode;
        switch (e.tag) {
        case 5:
            e = r;
            break;
        default:
            e = r
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Xp(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Xp(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[jt],
    delete t[$s],
    delete t[Pl],
    delete t[kw],
    delete t[Ew])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Zp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Wd(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || Zp(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Wl(e, t, r) {
    var n = e.tag;
    if (n === 5 || n === 6)
        e = e.stateNode,
        t ? r.nodeType === 8 ? r.parentNode.insertBefore(e, t) : r.insertBefore(e, t) : (r.nodeType === 8 ? (t = r.parentNode,
        t.insertBefore(e, r)) : (t = r,
        t.appendChild(e)),
        r = r._reactRootContainer,
        r != null || t.onclick !== null || (t.onclick = mi));
    else if (n !== 4 && (e = e.child,
    e !== null))
        for (Wl(e, t, r),
        e = e.sibling; e !== null; )
            Wl(e, t, r),
            e = e.sibling
}
function Hl(e, t, r) {
    var n = e.tag;
    if (n === 5 || n === 6)
        e = e.stateNode,
        t ? r.insertBefore(e, t) : r.appendChild(e);
    else if (n !== 4 && (e = e.child,
    e !== null))
        for (Hl(e, t, r),
        e = e.sibling; e !== null; )
            Hl(e, t, r),
            e = e.sibling
}
var ke = null
  , mt = !1;
function Xt(e, t, r) {
    for (r = r.child; r !== null; )
        em(e, t, r),
        r = r.sibling
}
function em(e, t, r) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
        try {
            Pt.onCommitFiberUnmount(Bi, r)
        } catch {}
    switch (r.tag) {
    case 5:
        Ne || yn(r, t);
    case 6:
        var n = ke
          , s = mt;
        ke = null,
        Xt(e, t, r),
        ke = n,
        mt = s,
        ke !== null && (mt ? (e = ke,
        r = r.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(r) : e.removeChild(r)) : ke.removeChild(r.stateNode));
        break;
    case 18:
        ke !== null && (mt ? (e = ke,
        r = r.stateNode,
        e.nodeType === 8 ? Ta(e.parentNode, r) : e.nodeType === 1 && Ta(e, r),
        Ns(e)) : Ta(ke, r.stateNode));
        break;
    case 4:
        n = ke,
        s = mt,
        ke = r.stateNode.containerInfo,
        mt = !0,
        Xt(e, t, r),
        ke = n,
        mt = s;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ne && (n = r.updateQueue,
        n !== null && (n = n.lastEffect,
        n !== null))) {
            s = n = n.next;
            do {
                var o = s
                  , i = o.destroy;
                o = o.tag,
                i !== void 0 && (o & 2 || o & 4) && Bl(r, t, i),
                s = s.next
            } while (s !== n)
        }
        Xt(e, t, r);
        break;
    case 1:
        if (!Ne && (yn(r, t),
        n = r.stateNode,
        typeof n.componentWillUnmount == "function"))
            try {
                n.props = r.memoizedProps,
                n.state = r.memoizedState,
                n.componentWillUnmount()
            } catch (a) {
                ue(r, t, a)
            }
        Xt(e, t, r);
        break;
    case 21:
        Xt(e, t, r);
        break;
    case 22:
        r.mode & 1 ? (Ne = (n = Ne) || r.memoizedState !== null,
        Xt(e, t, r),
        Ne = n) : Xt(e, t, r);
        break;
    default:
        Xt(e, t, r)
    }
}
function Hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var r = e.stateNode;
        r === null && (r = e.stateNode = new Fw),
        t.forEach(function(n) {
            var s = Yw.bind(null, e, n);
            r.has(n) || (r.add(n),
            n.then(s, s))
        })
    }
}
function dt(e, t) {
    var r = t.deletions;
    if (r !== null)
        for (var n = 0; n < r.length; n++) {
            var s = r[n];
            try {
                var o = e
                  , i = t
                  , a = i;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        ke = a.stateNode,
                        mt = !1;
                        break e;
                    case 3:
                        ke = a.stateNode.containerInfo,
                        mt = !0;
                        break e;
                    case 4:
                        ke = a.stateNode.containerInfo,
                        mt = !0;
                        break e
                    }
                    a = a.return
                }
                if (ke === null)
                    throw Error(j(160));
                em(o, i, s),
                ke = null,
                mt = !1;
                var l = s.alternate;
                l !== null && (l.return = null),
                s.return = null
            } catch (u) {
                ue(s, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            tm(t, e),
            t = t.sibling
}
function tm(e, t) {
    var r = e.alternate
      , n = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (dt(t, e),
        Ct(e),
        n & 4) {
            try {
                ys(3, e, e.return),
                Yi(3, e)
            } catch (w) {
                ue(e, e.return, w)
            }
            try {
                ys(5, e, e.return)
            } catch (w) {
                ue(e, e.return, w)
            }
        }
        break;
    case 1:
        dt(t, e),
        Ct(e),
        n & 512 && r !== null && yn(r, r.return);
        break;
    case 5:
        if (dt(t, e),
        Ct(e),
        n & 512 && r !== null && yn(r, r.return),
        e.flags & 32) {
            var s = e.stateNode;
            try {
                Cs(s, "")
            } catch (w) {
                ue(e, e.return, w)
            }
        }
        if (n & 4 && (s = e.stateNode,
        s != null)) {
            var o = e.memoizedProps
              , i = r !== null ? r.memoizedProps : o
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && o.type === "radio" && o.name != null && kh(s, o),
                    ml(a, i);
                    var u = ml(a, o);
                    for (i = 0; i < l.length; i += 2) {
                        var c = l[i]
                          , f = l[i + 1];
                        c === "style" ? jh(s, f) : c === "dangerouslySetInnerHTML" ? Ch(s, f) : c === "children" ? Cs(s, f) : Ru(s, c, f, u)
                    }
                    switch (a) {
                    case "input":
                        cl(s, o);
                        break;
                    case "textarea":
                        Eh(s, o);
                        break;
                    case "select":
                        var h = s._wrapperState.wasMultiple;
                        s._wrapperState.wasMultiple = !!o.multiple;
                        var g = o.value;
                        g != null ? xn(s, !!o.multiple, g, !1) : h !== !!o.multiple && (o.defaultValue != null ? xn(s, !!o.multiple, o.defaultValue, !0) : xn(s, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    s[$s] = o
                } catch (w) {
                    ue(e, e.return, w)
                }
        }
        break;
    case 6:
        if (dt(t, e),
        Ct(e),
        n & 4) {
            if (e.stateNode === null)
                throw Error(j(162));
            s = e.stateNode,
            o = e.memoizedProps;
            try {
                s.nodeValue = o
            } catch (w) {
                ue(e, e.return, w)
            }
        }
        break;
    case 3:
        if (dt(t, e),
        Ct(e),
        n & 4 && r !== null && r.memoizedState.isDehydrated)
            try {
                Ns(t.containerInfo)
            } catch (w) {
                ue(e, e.return, w)
            }
        break;
    case 4:
        dt(t, e),
        Ct(e);
        break;
    case 13:
        dt(t, e),
        Ct(e),
        s = e.child,
        s.flags & 8192 && (o = s.memoizedState !== null,
        s.stateNode.isHidden = o,
        !o || s.alternate !== null && s.alternate.memoizedState !== null || (cc = de())),
        n & 4 && Hd(e);
        break;
    case 22:
        if (c = r !== null && r.memoizedState !== null,
        e.mode & 1 ? (Ne = (u = Ne) || c,
        dt(t, e),
        Ne = u) : dt(t, e),
        Ct(e),
        n & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (P = e,
                c = e.child; c !== null; ) {
                    for (f = P = c; P !== null; ) {
                        switch (h = P,
                        g = h.child,
                        h.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            ys(4, h, h.return);
                            break;
                        case 1:
                            yn(h, h.return);
                            var x = h.stateNode;
                            if (typeof x.componentWillUnmount == "function") {
                                n = h,
                                r = h.return;
                                try {
                                    t = n,
                                    x.props = t.memoizedProps,
                                    x.state = t.memoizedState,
                                    x.componentWillUnmount()
                                } catch (w) {
                                    ue(n, r, w)
                                }
                            }
                            break;
                        case 5:
                            yn(h, h.return);
                            break;
                        case 22:
                            if (h.memoizedState !== null) {
                                qd(f);
                                continue
                            }
                        }
                        g !== null ? (g.return = h,
                        P = g) : qd(f)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            f = e; ; ) {
                if (f.tag === 5) {
                    if (c === null) {
                        c = f;
                        try {
                            s = f.stateNode,
                            u ? (o = s.style,
                            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = f.stateNode,
                            l = f.memoizedProps.style,
                            i = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = Th("display", i))
                        } catch (w) {
                            ue(e, e.return, w)
                        }
                    }
                } else if (f.tag === 6) {
                    if (c === null)
                        try {
                            f.stateNode.nodeValue = u ? "" : f.memoizedProps
                        } catch (w) {
                            ue(e, e.return, w)
                        }
                } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                    f.child.return = f,
                    f = f.child;
                    continue
                }
                if (f === e)
                    break e;
                for (; f.sibling === null; ) {
                    if (f.return === null || f.return === e)
                        break e;
                    c === f && (c = null),
                    f = f.return
                }
                c === f && (c = null),
                f.sibling.return = f.return,
                f = f.sibling
            }
        }
        break;
    case 19:
        dt(t, e),
        Ct(e),
        n & 4 && Hd(e);
        break;
    case 21:
        break;
    default:
        dt(t, e),
        Ct(e)
    }
}
function Ct(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var r = e.return; r !== null; ) {
                    if (Zp(r)) {
                        var n = r;
                        break e
                    }
                    r = r.return
                }
                throw Error(j(160))
            }
            switch (n.tag) {
            case 5:
                var s = n.stateNode;
                n.flags & 32 && (Cs(s, ""),
                n.flags &= -33);
                var o = Wd(e);
                Hl(e, o, s);
                break;
            case 3:
            case 4:
                var i = n.stateNode.containerInfo
                  , a = Wd(e);
                Wl(e, a, i);
                break;
            default:
                throw Error(j(161))
            }
        } catch (l) {
            ue(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function Bw(e, t, r) {
    P = e,
    rm(e)
}
function rm(e, t, r) {
    for (var n = (e.mode & 1) !== 0; P !== null; ) {
        var s = P
          , o = s.child;
        if (s.tag === 22 && n) {
            var i = s.memoizedState !== null || ko;
            if (!i) {
                var a = s.alternate
                  , l = a !== null && a.memoizedState !== null || Ne;
                a = ko;
                var u = Ne;
                if (ko = i,
                (Ne = l) && !u)
                    for (P = s; P !== null; )
                        i = P,
                        l = i.child,
                        i.tag === 22 && i.memoizedState !== null ? Gd(s) : l !== null ? (l.return = i,
                        P = l) : Gd(s);
                for (; o !== null; )
                    P = o,
                    rm(o),
                    o = o.sibling;
                P = s,
                ko = a,
                Ne = u
            }
            Kd(e)
        } else
            s.subtreeFlags & 8772 && o !== null ? (o.return = s,
            P = o) : Kd(e)
    }
}
function Kd(e) {
    for (; P !== null; ) {
        var t = P;
        if (t.flags & 8772) {
            var r = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ne || Yi(5, t);
                        break;
                    case 1:
                        var n = t.stateNode;
                        if (t.flags & 4 && !Ne)
                            if (r === null)
                                n.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? r.memoizedProps : ht(t.type, r.memoizedProps);
                                n.componentDidUpdate(s, r.memoizedState, n.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && Nd(t, o, n);
                        break;
                    case 3:
                        var i = t.updateQueue;
                        if (i !== null) {
                            if (r = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    r = t.child.stateNode;
                                    break;
                                case 1:
                                    r = t.child.stateNode
                                }
                            Nd(t, i, r)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (r === null && t.flags & 4) {
                            r = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && r.focus();
                                break;
                            case "img":
                                l.src && (r.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var f = c.dehydrated;
                                    f !== null && Ns(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(j(163))
                    }
                Ne || t.flags & 512 && Vl(t)
            } catch (h) {
                ue(t, t.return, h)
            }
        }
        if (t === e) {
            P = null;
            break
        }
        if (r = t.sibling,
        r !== null) {
            r.return = t.return,
            P = r;
            break
        }
        P = t.return
    }
}
function qd(e) {
    for (; P !== null; ) {
        var t = P;
        if (t === e) {
            P = null;
            break
        }
        var r = t.sibling;
        if (r !== null) {
            r.return = t.return,
            P = r;
            break
        }
        P = t.return
    }
}
function Gd(e) {
    for (; P !== null; ) {
        var t = P;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var r = t.return;
                try {
                    Yi(4, t)
                } catch (l) {
                    ue(t, r, l)
                }
                break;
            case 1:
                var n = t.stateNode;
                if (typeof n.componentDidMount == "function") {
                    var s = t.return;
                    try {
                        n.componentDidMount()
                    } catch (l) {
                        ue(t, s, l)
                    }
                }
                var o = t.return;
                try {
                    Vl(t)
                } catch (l) {
                    ue(t, o, l)
                }
                break;
            case 5:
                var i = t.return;
                try {
                    Vl(t)
                } catch (l) {
                    ue(t, i, l)
                }
            }
        } catch (l) {
            ue(t, t.return, l)
        }
        if (t === e) {
            P = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            P = a;
            break
        }
        P = t.return
    }
}
var Vw = Math.ceil
  , Ci = Yt.ReactCurrentDispatcher
  , lc = Yt.ReactCurrentOwner
  , lt = Yt.ReactCurrentBatchConfig
  , B = 0
  , _e = null
  , he = null
  , Ce = 0
  , We = 0
  , wn = xr(0)
  , ye = 0
  , zs = null
  , Hr = 0
  , Qi = 0
  , uc = 0
  , ws = null
  , Le = null
  , cc = 0
  , In = 1 / 0
  , $t = null
  , Ti = !1
  , Kl = null
  , pr = null
  , Eo = !1
  , lr = null
  , ji = 0
  , xs = 0
  , ql = null
  , Xo = -1
  , Zo = 0;
function Ae() {
    return B & 6 ? de() : Xo !== -1 ? Xo : Xo = de()
}
function mr(e) {
    return e.mode & 1 ? B & 2 && Ce !== 0 ? Ce & -Ce : Cw.transition !== null ? (Zo === 0 && (Zo = Fh()),
    Zo) : (e = V,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : qh(e.type)),
    e) : 1
}
function wt(e, t, r, n) {
    if (50 < xs)
        throw xs = 0,
        ql = null,
        Error(j(185));
    Js(e, r, n),
    (!(B & 2) || e !== _e) && (e === _e && (!(B & 2) && (Qi |= r),
    ye === 4 && or(e, Ce)),
    ze(e, n),
    r === 1 && B === 0 && !(t.mode & 1) && (In = de() + 500,
    qi && _r()))
}
function ze(e, t) {
    var r = e.callbackNode;
    Cy(e, t);
    var n = di(e, e === _e ? Ce : 0);
    if (n === 0)
        r !== null && nd(r),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = n & -n,
    e.callbackPriority !== t) {
        if (r != null && nd(r),
        t === 1)
            e.tag === 0 ? Sw(Jd.bind(null, e)) : fp(Jd.bind(null, e)),
            _w(function() {
                !(B & 6) && _r()
            }),
            r = null;
        else {
            switch (zh(n)) {
            case 1:
                r = Lu;
                break;
            case 4:
                r = Uh;
                break;
            case 16:
                r = ci;
                break;
            case 536870912:
                r = Mh;
                break;
            default:
                r = ci
            }
            r = cm(r, nm.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = r
    }
}
function nm(e, t) {
    if (Xo = -1,
    Zo = 0,
    B & 6)
        throw Error(j(327));
    var r = e.callbackNode;
    if (Sn() && e.callbackNode !== r)
        return null;
    var n = di(e, e === _e ? Ce : 0);
    if (n === 0)
        return null;
    if (n & 30 || n & e.expiredLanes || t)
        t = Pi(e, n);
    else {
        t = n;
        var s = B;
        B |= 2;
        var o = om();
        (_e !== e || Ce !== t) && ($t = null,
        In = de() + 500,
        Mr(e, t));
        do
            try {
                Kw();
                break
            } catch (a) {
                sm(e, a)
            }
        while (!0);
        Ju(),
        Ci.current = o,
        B = s,
        he !== null ? t = 0 : (_e = null,
        Ce = 0,
        t = ye)
    }
    if (t !== 0) {
        if (t === 2 && (s = xl(e),
        s !== 0 && (n = s,
        t = Gl(e, s))),
        t === 1)
            throw r = zs,
            Mr(e, 0),
            or(e, n),
            ze(e, de()),
            r;
        if (t === 6)
            or(e, n);
        else {
            if (s = e.current.alternate,
            !(n & 30) && !Ww(s) && (t = Pi(e, n),
            t === 2 && (o = xl(e),
            o !== 0 && (n = o,
            t = Gl(e, o))),
            t === 1))
                throw r = zs,
                Mr(e, 0),
                or(e, n),
                ze(e, de()),
                r;
            switch (e.finishedWork = s,
            e.finishedLanes = n,
            t) {
            case 0:
            case 1:
                throw Error(j(345));
            case 2:
                Nr(e, Le, $t);
                break;
            case 3:
                if (or(e, n),
                (n & 130023424) === n && (t = cc + 500 - de(),
                10 < t)) {
                    if (di(e, 0) !== 0)
                        break;
                    if (s = e.suspendedLanes,
                    (s & n) !== n) {
                        Ae(),
                        e.pingedLanes |= e.suspendedLanes & s;
                        break
                    }
                    e.timeoutHandle = jl(Nr.bind(null, e, Le, $t), t);
                    break
                }
                Nr(e, Le, $t);
                break;
            case 4:
                if (or(e, n),
                (n & 4194240) === n)
                    break;
                for (t = e.eventTimes,
                s = -1; 0 < n; ) {
                    var i = 31 - yt(n);
                    o = 1 << i,
                    i = t[i],
                    i > s && (s = i),
                    n &= ~o
                }
                if (n = s,
                n = de() - n,
                n = (120 > n ? 120 : 480 > n ? 480 : 1080 > n ? 1080 : 1920 > n ? 1920 : 3e3 > n ? 3e3 : 4320 > n ? 4320 : 1960 * Vw(n / 1960)) - n,
                10 < n) {
                    e.timeoutHandle = jl(Nr.bind(null, e, Le, $t), n);
                    break
                }
                Nr(e, Le, $t);
                break;
            case 5:
                Nr(e, Le, $t);
                break;
            default:
                throw Error(j(329))
            }
        }
    }
    return ze(e, de()),
    e.callbackNode === r ? nm.bind(null, e) : null
}
function Gl(e, t) {
    var r = ws;
    return e.current.memoizedState.isDehydrated && (Mr(e, t).flags |= 256),
    e = Pi(e, t),
    e !== 2 && (t = Le,
    Le = r,
    t !== null && Jl(t)),
    e
}
function Jl(e) {
    Le === null ? Le = e : Le.push.apply(Le, e)
}
function Ww(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var r = t.updateQueue;
            if (r !== null && (r = r.stores,
            r !== null))
                for (var n = 0; n < r.length; n++) {
                    var s = r[n]
                      , o = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!xt(o(), s))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (r = t.child,
        t.subtreeFlags & 16384 && r !== null)
            r.return = t,
            t = r;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function or(e, t) {
    for (t &= ~uc,
    t &= ~Qi,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var r = 31 - yt(t)
          , n = 1 << r;
        e[r] = -1,
        t &= ~n
    }
}
function Jd(e) {
    if (B & 6)
        throw Error(j(327));
    Sn();
    var t = di(e, 0);
    if (!(t & 1))
        return ze(e, de()),
        null;
    var r = Pi(e, t);
    if (e.tag !== 0 && r === 2) {
        var n = xl(e);
        n !== 0 && (t = n,
        r = Gl(e, n))
    }
    if (r === 1)
        throw r = zs,
        Mr(e, 0),
        or(e, t),
        ze(e, de()),
        r;
    if (r === 6)
        throw Error(j(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Nr(e, Le, $t),
    ze(e, de()),
    null
}
function dc(e, t) {
    var r = B;
    B |= 1;
    try {
        return e(t)
    } finally {
        B = r,
        B === 0 && (In = de() + 500,
        qi && _r())
    }
}
function Kr(e) {
    lr !== null && lr.tag === 0 && !(B & 6) && Sn();
    var t = B;
    B |= 1;
    var r = lt.transition
      , n = V;
    try {
        if (lt.transition = null,
        V = 1,
        e)
            return e()
    } finally {
        V = n,
        lt.transition = r,
        B = t,
        !(B & 6) && _r()
    }
}
function fc() {
    We = wn.current,
    Y(wn)
}
function Mr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var r = e.timeoutHandle;
    if (r !== -1 && (e.timeoutHandle = -1,
    xw(r)),
    he !== null)
        for (r = he.return; r !== null; ) {
            var n = r;
            switch (Ku(n),
            n.tag) {
            case 1:
                n = n.type.childContextTypes,
                n != null && gi();
                break;
            case 3:
                On(),
                Y(Me),
                Y(Re),
                tc();
                break;
            case 5:
                ec(n);
                break;
            case 4:
                On();
                break;
            case 13:
                Y(se);
                break;
            case 19:
                Y(se);
                break;
            case 10:
                Yu(n.type._context);
                break;
            case 22:
            case 23:
                fc()
            }
            r = r.return
        }
    if (_e = e,
    he = e = gr(e.current, null),
    Ce = We = t,
    ye = 0,
    zs = null,
    uc = Qi = Hr = 0,
    Le = ws = null,
    $r !== null) {
        for (t = 0; t < $r.length; t++)
            if (r = $r[t],
            n = r.interleaved,
            n !== null) {
                r.interleaved = null;
                var s = n.next
                  , o = r.pending;
                if (o !== null) {
                    var i = o.next;
                    o.next = s,
                    n.next = i
                }
                r.pending = n
            }
        $r = null
    }
    return e
}
function sm(e, t) {
    do {
        var r = he;
        try {
            if (Ju(),
            Jo.current = Si,
            Ei) {
                for (var n = oe.memoizedState; n !== null; ) {
                    var s = n.queue;
                    s !== null && (s.pending = null),
                    n = n.next
                }
                Ei = !1
            }
            if (Wr = 0,
            xe = ge = oe = null,
            vs = !1,
            Us = 0,
            lc.current = null,
            r === null || r.return === null) {
                ye = 1,
                zs = t,
                he = null;
                break
            }
            e: {
                var o = e
                  , i = r.return
                  , a = r
                  , l = t;
                if (t = Ce,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , f = c.tag;
                    if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var h = c.alternate;
                        h ? (c.updateQueue = h.updateQueue,
                        c.memoizedState = h.memoizedState,
                        c.lanes = h.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var g = Ld(i);
                    if (g !== null) {
                        g.flags &= -257,
                        Dd(g, i, a, o, t),
                        g.mode & 1 && $d(o, u, t),
                        t = g,
                        l = u;
                        var x = t.updateQueue;
                        if (x === null) {
                            var w = new Set;
                            w.add(l),
                            t.updateQueue = w
                        } else
                            x.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            $d(o, u, t),
                            hc();
                            break e
                        }
                        l = Error(j(426))
                    }
                } else if (ee && a.mode & 1) {
                    var b = Ld(i);
                    if (b !== null) {
                        !(b.flags & 65536) && (b.flags |= 256),
                        Dd(b, i, a, o, t),
                        qu(An(l, a));
                        break e
                    }
                }
                o = l = An(l, a),
                ye !== 4 && (ye = 2),
                ws === null ? ws = [o] : ws.push(o),
                o = i;
                do {
                    switch (o.tag) {
                    case 3:
                        o.flags |= 65536,
                        t &= -t,
                        o.lanes |= t;
                        var v = zp(o, l, t);
                        Pd(o, v);
                        break e;
                    case 1:
                        a = l;
                        var p = o.type
                          , m = o.stateNode;
                        if (!(o.flags & 128) && (typeof p.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (pr === null || !pr.has(m)))) {
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var _ = Bp(o, a, t);
                            Pd(o, _);
                            break e
                        }
                    }
                    o = o.return
                } while (o !== null)
            }
            am(r)
        } catch (k) {
            t = k,
            he === r && r !== null && (he = r = r.return);
            continue
        }
        break
    } while (!0)
}
function om() {
    var e = Ci.current;
    return Ci.current = Si,
    e === null ? Si : e
}
function hc() {
    (ye === 0 || ye === 3 || ye === 2) && (ye = 4),
    _e === null || !(Hr & 268435455) && !(Qi & 268435455) || or(_e, Ce)
}
function Pi(e, t) {
    var r = B;
    B |= 2;
    var n = om();
    (_e !== e || Ce !== t) && ($t = null,
    Mr(e, t));
    do
        try {
            Hw();
            break
        } catch (s) {
            sm(e, s)
        }
    while (!0);
    if (Ju(),
    B = r,
    Ci.current = n,
    he !== null)
        throw Error(j(261));
    return _e = null,
    Ce = 0,
    ye
}
function Hw() {
    for (; he !== null; )
        im(he)
}
function Kw() {
    for (; he !== null && !vy(); )
        im(he)
}
function im(e) {
    var t = um(e.alternate, e, We);
    e.memoizedProps = e.pendingProps,
    t === null ? am(e) : he = t,
    lc.current = null
}
function am(e) {
    var t = e;
    do {
        var r = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (r = Mw(r, t),
            r !== null) {
                r.flags &= 32767,
                he = r;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                ye = 6,
                he = null;
                return
            }
        } else if (r = Uw(r, t, We),
        r !== null) {
            he = r;
            return
        }
        if (t = t.sibling,
        t !== null) {
            he = t;
            return
        }
        he = t = e
    } while (t !== null);
    ye === 0 && (ye = 5)
}
function Nr(e, t, r) {
    var n = V
      , s = lt.transition;
    try {
        lt.transition = null,
        V = 1,
        qw(e, t, r, n)
    } finally {
        lt.transition = s,
        V = n
    }
    return null
}
function qw(e, t, r, n) {
    do
        Sn();
    while (lr !== null);
    if (B & 6)
        throw Error(j(327));
    r = e.finishedWork;
    var s = e.finishedLanes;
    if (r === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    r === e.current)
        throw Error(j(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var o = r.lanes | r.childLanes;
    if (Ty(e, o),
    e === _e && (he = _e = null,
    Ce = 0),
    !(r.subtreeFlags & 2064) && !(r.flags & 2064) || Eo || (Eo = !0,
    cm(ci, function() {
        return Sn(),
        null
    })),
    o = (r.flags & 15990) !== 0,
    r.subtreeFlags & 15990 || o) {
        o = lt.transition,
        lt.transition = null;
        var i = V;
        V = 1;
        var a = B;
        B |= 4,
        lc.current = null,
        zw(e, r),
        tm(r, e),
        hw(Cl),
        fi = !!Sl,
        Cl = Sl = null,
        e.current = r,
        Bw(r),
        yy(),
        B = a,
        V = i,
        lt.transition = o
    } else
        e.current = r;
    if (Eo && (Eo = !1,
    lr = e,
    ji = s),
    o = e.pendingLanes,
    o === 0 && (pr = null),
    _y(r.stateNode),
    ze(e, de()),
    t !== null)
        for (n = e.onRecoverableError,
        r = 0; r < t.length; r++)
            s = t[r],
            n(s.value, {
                componentStack: s.stack,
                digest: s.digest
            });
    if (Ti)
        throw Ti = !1,
        e = Kl,
        Kl = null,
        e;
    return ji & 1 && e.tag !== 0 && Sn(),
    o = e.pendingLanes,
    o & 1 ? e === ql ? xs++ : (xs = 0,
    ql = e) : xs = 0,
    _r(),
    null
}
function Sn() {
    if (lr !== null) {
        var e = zh(ji)
          , t = lt.transition
          , r = V;
        try {
            if (lt.transition = null,
            V = 16 > e ? 16 : e,
            lr === null)
                var n = !1;
            else {
                if (e = lr,
                lr = null,
                ji = 0,
                B & 6)
                    throw Error(j(331));
                var s = B;
                for (B |= 4,
                P = e.current; P !== null; ) {
                    var o = P
                      , i = o.child;
                    if (P.flags & 16) {
                        var a = o.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (P = u; P !== null; ) {
                                    var c = P;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        ys(8, c, o)
                                    }
                                    var f = c.child;
                                    if (f !== null)
                                        f.return = c,
                                        P = f;
                                    else
                                        for (; P !== null; ) {
                                            c = P;
                                            var h = c.sibling
                                              , g = c.return;
                                            if (Xp(c),
                                            c === u) {
                                                P = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = g,
                                                P = h;
                                                break
                                            }
                                            P = g
                                        }
                                }
                            }
                            var x = o.alternate;
                            if (x !== null) {
                                var w = x.child;
                                if (w !== null) {
                                    x.child = null;
                                    do {
                                        var b = w.sibling;
                                        w.sibling = null,
                                        w = b
                                    } while (w !== null)
                                }
                            }
                            P = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && i !== null)
                        i.return = o,
                        P = i;
                    else
                        e: for (; P !== null; ) {
                            if (o = P,
                            o.flags & 2048)
                                switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    ys(9, o, o.return)
                                }
                            var v = o.sibling;
                            if (v !== null) {
                                v.return = o.return,
                                P = v;
                                break e
                            }
                            P = o.return
                        }
                }
                var p = e.current;
                for (P = p; P !== null; ) {
                    i = P;
                    var m = i.child;
                    if (i.subtreeFlags & 2064 && m !== null)
                        m.return = i,
                        P = m;
                    else
                        e: for (i = p; P !== null; ) {
                            if (a = P,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Yi(9, a)
                                    }
                                } catch (k) {
                                    ue(a, a.return, k)
                                }
                            if (a === i) {
                                P = null;
                                break e
                            }
                            var _ = a.sibling;
                            if (_ !== null) {
                                _.return = a.return,
                                P = _;
                                break e
                            }
                            P = a.return
                        }
                }
                if (B = s,
                _r(),
                Pt && typeof Pt.onPostCommitFiberRoot == "function")
                    try {
                        Pt.onPostCommitFiberRoot(Bi, e)
                    } catch {}
                n = !0
            }
            return n
        } finally {
            V = r,
            lt.transition = t
        }
    }
    return !1
}
function Yd(e, t, r) {
    t = An(r, t),
    t = zp(e, t, 1),
    e = hr(e, t, 1),
    t = Ae(),
    e !== null && (Js(e, 1, t),
    ze(e, t))
}
function ue(e, t, r) {
    if (e.tag === 3)
        Yd(e, e, r);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Yd(t, e, r);
                break
            } else if (t.tag === 1) {
                var n = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (pr === null || !pr.has(n))) {
                    e = An(r, e),
                    e = Bp(t, e, 1),
                    t = hr(t, e, 1),
                    e = Ae(),
                    t !== null && (Js(t, 1, e),
                    ze(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Gw(e, t, r) {
    var n = e.pingCache;
    n !== null && n.delete(t),
    t = Ae(),
    e.pingedLanes |= e.suspendedLanes & r,
    _e === e && (Ce & r) === r && (ye === 4 || ye === 3 && (Ce & 130023424) === Ce && 500 > de() - cc ? Mr(e, 0) : uc |= r),
    ze(e, t)
}
function lm(e, t) {
    t === 0 && (e.mode & 1 ? (t = po,
    po <<= 1,
    !(po & 130023424) && (po = 4194304)) : t = 1);
    var r = Ae();
    e = Kt(e, t),
    e !== null && (Js(e, t, r),
    ze(e, r))
}
function Jw(e) {
    var t = e.memoizedState
      , r = 0;
    t !== null && (r = t.retryLane),
    lm(e, r)
}
function Yw(e, t) {
    var r = 0;
    switch (e.tag) {
    case 13:
        var n = e.stateNode
          , s = e.memoizedState;
        s !== null && (r = s.retryLane);
        break;
    case 19:
        n = e.stateNode;
        break;
    default:
        throw Error(j(314))
    }
    n !== null && n.delete(t),
    lm(e, r)
}
var um;
um = function(e, t, r) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Me.current)
            Ue = !0;
        else {
            if (!(e.lanes & r) && !(t.flags & 128))
                return Ue = !1,
                Dw(e, t, r);
            Ue = !!(e.flags & 131072)
        }
    else
        Ue = !1,
        ee && t.flags & 1048576 && hp(t, wi, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var n = t.type;
        Qo(e, t),
        e = t.pendingProps;
        var s = Pn(t, Re.current);
        En(t, r),
        s = nc(null, t, n, e, s, r);
        var o = sc();
        return t.flags |= 1,
        typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Fe(n) ? (o = !0,
        vi(t)) : o = !1,
        t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
        Xu(t),
        s.updater = Ji,
        t.stateNode = s,
        s._reactInternals = t,
        $l(t, n, e, r),
        t = Ul(null, t, n, !0, o, r)) : (t.tag = 0,
        ee && o && Hu(t),
        Oe(null, t, s, r),
        t = t.child),
        t;
    case 16:
        n = t.elementType;
        e: {
            switch (Qo(e, t),
            e = t.pendingProps,
            s = n._init,
            n = s(n._payload),
            t.type = n,
            s = t.tag = Xw(n),
            e = ht(n, e),
            s) {
            case 0:
                t = Dl(null, t, n, e, r);
                break e;
            case 1:
                t = Fd(null, t, n, e, r);
                break e;
            case 11:
                t = Ud(null, t, n, e, r);
                break e;
            case 14:
                t = Md(null, t, n, ht(n.type, e), r);
                break e
            }
            throw Error(j(306, n, ""))
        }
        return t;
    case 0:
        return n = t.type,
        s = t.pendingProps,
        s = t.elementType === n ? s : ht(n, s),
        Dl(e, t, n, s, r);
    case 1:
        return n = t.type,
        s = t.pendingProps,
        s = t.elementType === n ? s : ht(n, s),
        Fd(e, t, n, s, r);
    case 3:
        e: {
            if (Kp(t),
            e === null)
                throw Error(j(387));
            n = t.pendingProps,
            o = t.memoizedState,
            s = o.element,
            wp(e, t),
            bi(t, n, null, r);
            var i = t.memoizedState;
            if (n = i.element,
            o.isDehydrated)
                if (o = {
                    element: n,
                    isDehydrated: !1,
                    cache: i.cache,
                    pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                    transitions: i.transitions
                },
                t.updateQueue.baseState = o,
                t.memoizedState = o,
                t.flags & 256) {
                    s = An(Error(j(423)), t),
                    t = zd(e, t, n, r, s);
                    break e
                } else if (n !== s) {
                    s = An(Error(j(424)), t),
                    t = zd(e, t, n, r, s);
                    break e
                } else
                    for (Qe = fr(t.stateNode.containerInfo.firstChild),
                    Xe = t,
                    ee = !0,
                    vt = null,
                    r = vp(t, null, n, r),
                    t.child = r; r; )
                        r.flags = r.flags & -3 | 4096,
                        r = r.sibling;
            else {
                if (Nn(),
                n === s) {
                    t = qt(e, t, r);
                    break e
                }
                Oe(e, t, n, r)
            }
            t = t.child
        }
        return t;
    case 5:
        return xp(t),
        e === null && Ol(t),
        n = t.type,
        s = t.pendingProps,
        o = e !== null ? e.memoizedProps : null,
        i = s.children,
        Tl(n, s) ? i = null : o !== null && Tl(n, o) && (t.flags |= 32),
        Hp(e, t),
        Oe(e, t, i, r),
        t.child;
    case 6:
        return e === null && Ol(t),
        null;
    case 13:
        return qp(e, t, r);
    case 4:
        return Zu(t, t.stateNode.containerInfo),
        n = t.pendingProps,
        e === null ? t.child = Rn(t, null, n, r) : Oe(e, t, n, r),
        t.child;
    case 11:
        return n = t.type,
        s = t.pendingProps,
        s = t.elementType === n ? s : ht(n, s),
        Ud(e, t, n, s, r);
    case 7:
        return Oe(e, t, t.pendingProps, r),
        t.child;
    case 8:
        return Oe(e, t, t.pendingProps.children, r),
        t.child;
    case 12:
        return Oe(e, t, t.pendingProps.children, r),
        t.child;
    case 10:
        e: {
            if (n = t.type._context,
            s = t.pendingProps,
            o = t.memoizedProps,
            i = s.value,
            q(xi, n._currentValue),
            n._currentValue = i,
            o !== null)
                if (xt(o.value, i)) {
                    if (o.children === s.children && !Me.current) {
                        t = qt(e, t, r);
                        break e
                    }
                } else
                    for (o = t.child,
                    o !== null && (o.return = t); o !== null; ) {
                        var a = o.dependencies;
                        if (a !== null) {
                            i = o.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === n) {
                                    if (o.tag === 1) {
                                        l = Ft(-1, r & -r),
                                        l.tag = 2;
                                        var u = o.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    o.lanes |= r,
                                    l = o.alternate,
                                    l !== null && (l.lanes |= r),
                                    Al(o.return, r, t),
                                    a.lanes |= r;
                                    break
                                }
                                l = l.next
                            }
                        } else if (o.tag === 10)
                            i = o.type === t.type ? null : o.child;
                        else if (o.tag === 18) {
                            if (i = o.return,
                            i === null)
                                throw Error(j(341));
                            i.lanes |= r,
                            a = i.alternate,
                            a !== null && (a.lanes |= r),
                            Al(i, r, t),
                            i = o.sibling
                        } else
                            i = o.child;
                        if (i !== null)
                            i.return = o;
                        else
                            for (i = o; i !== null; ) {
                                if (i === t) {
                                    i = null;
                                    break
                                }
                                if (o = i.sibling,
                                o !== null) {
                                    o.return = i.return,
                                    i = o;
                                    break
                                }
                                i = i.return
                            }
                        o = i
                    }
            Oe(e, t, s.children, r),
            t = t.child
        }
        return t;
    case 9:
        return s = t.type,
        n = t.pendingProps.children,
        En(t, r),
        s = ut(s),
        n = n(s),
        t.flags |= 1,
        Oe(e, t, n, r),
        t.child;
    case 14:
        return n = t.type,
        s = ht(n, t.pendingProps),
        s = ht(n.type, s),
        Md(e, t, n, s, r);
    case 15:
        return Vp(e, t, t.type, t.pendingProps, r);
    case 17:
        return n = t.type,
        s = t.pendingProps,
        s = t.elementType === n ? s : ht(n, s),
        Qo(e, t),
        t.tag = 1,
        Fe(n) ? (e = !0,
        vi(t)) : e = !1,
        En(t, r),
        Fp(t, n, s),
        $l(t, n, s, r),
        Ul(null, t, n, !0, e, r);
    case 19:
        return Gp(e, t, r);
    case 22:
        return Wp(e, t, r)
    }
    throw Error(j(156, t.tag))
}
;
function cm(e, t) {
    return Dh(e, t)
}
function Qw(e, t, r, n) {
    this.tag = e,
    this.key = r,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = n,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function at(e, t, r, n) {
    return new Qw(e,t,r,n)
}
function pc(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function Xw(e) {
    if (typeof e == "function")
        return pc(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Au)
            return 11;
        if (e === Iu)
            return 14
    }
    return 2
}
function gr(e, t) {
    var r = e.alternate;
    return r === null ? (r = at(e.tag, t, e.key, e.mode),
    r.elementType = e.elementType,
    r.type = e.type,
    r.stateNode = e.stateNode,
    r.alternate = e,
    e.alternate = r) : (r.pendingProps = t,
    r.type = e.type,
    r.flags = 0,
    r.subtreeFlags = 0,
    r.deletions = null),
    r.flags = e.flags & 14680064,
    r.childLanes = e.childLanes,
    r.lanes = e.lanes,
    r.child = e.child,
    r.memoizedProps = e.memoizedProps,
    r.memoizedState = e.memoizedState,
    r.updateQueue = e.updateQueue,
    t = e.dependencies,
    r.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    r.sibling = e.sibling,
    r.index = e.index,
    r.ref = e.ref,
    r
}
function ei(e, t, r, n, s, o) {
    var i = 2;
    if (n = e,
    typeof e == "function")
        pc(e) && (i = 1);
    else if (typeof e == "string")
        i = 5;
    else
        e: switch (e) {
        case un:
            return Fr(r.children, s, o, t);
        case Ou:
            i = 8,
            s |= 8;
            break;
        case ol:
            return e = at(12, r, t, s | 2),
            e.elementType = ol,
            e.lanes = o,
            e;
        case il:
            return e = at(13, r, t, s),
            e.elementType = il,
            e.lanes = o,
            e;
        case al:
            return e = at(19, r, t, s),
            e.elementType = al,
            e.lanes = o,
            e;
        case xh:
            return Xi(r, s, o, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case yh:
                    i = 10;
                    break e;
                case wh:
                    i = 9;
                    break e;
                case Au:
                    i = 11;
                    break e;
                case Iu:
                    i = 14;
                    break e;
                case rr:
                    i = 16,
                    n = null;
                    break e
                }
            throw Error(j(130, e == null ? e : typeof e, ""))
        }
    return t = at(i, r, t, s),
    t.elementType = e,
    t.type = n,
    t.lanes = o,
    t
}
function Fr(e, t, r, n) {
    return e = at(7, e, n, t),
    e.lanes = r,
    e
}
function Xi(e, t, r, n) {
    return e = at(22, e, n, t),
    e.elementType = xh,
    e.lanes = r,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function $a(e, t, r) {
    return e = at(6, e, null, t),
    e.lanes = r,
    e
}
function La(e, t, r) {
    return t = at(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = r,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function Zw(e, t, r, n, s) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = ga(0),
    this.expirationTimes = ga(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = ga(0),
    this.identifierPrefix = n,
    this.onRecoverableError = s,
    this.mutableSourceEagerHydrationData = null
}
function mc(e, t, r, n, s, o, i, a, l) {
    return e = new Zw(e,t,r,a,l),
    t === 1 ? (t = 1,
    o === !0 && (t |= 8)) : t = 0,
    o = at(3, null, null, t),
    e.current = o,
    o.stateNode = e,
    o.memoizedState = {
        element: n,
        isDehydrated: r,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Xu(o),
    e
}
function e0(e, t, r) {
    var n = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: ln,
        key: n == null ? null : "" + n,
        children: e,
        containerInfo: t,
        implementation: r
    }
}
function dm(e) {
    if (!e)
        return yr;
    e = e._reactInternals;
    e: {
        if (Yr(e) !== e || e.tag !== 1)
            throw Error(j(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Fe(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(j(171))
    }
    if (e.tag === 1) {
        var r = e.type;
        if (Fe(r))
            return dp(e, r, t)
    }
    return t
}
function fm(e, t, r, n, s, o, i, a, l) {
    return e = mc(r, n, !0, e, s, o, i, a, l),
    e.context = dm(null),
    r = e.current,
    n = Ae(),
    s = mr(r),
    o = Ft(n, s),
    o.callback = t ?? null,
    hr(r, o, s),
    e.current.lanes = s,
    Js(e, s, n),
    ze(e, n),
    e
}
function Zi(e, t, r, n) {
    var s = t.current
      , o = Ae()
      , i = mr(s);
    return r = dm(r),
    t.context === null ? t.context = r : t.pendingContext = r,
    t = Ft(o, i),
    t.payload = {
        element: e
    },
    n = n === void 0 ? null : n,
    n !== null && (t.callback = n),
    e = hr(s, t, i),
    e !== null && (wt(e, s, i, o),
    Go(e, s, i)),
    i
}
function Ni(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Qd(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var r = e.retryLane;
        e.retryLane = r !== 0 && r < t ? r : t
    }
}
function gc(e, t) {
    Qd(e, t),
    (e = e.alternate) && Qd(e, t)
}
function t0() {
    return null
}
var hm = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function vc(e) {
    this._internalRoot = e
}
ea.prototype.render = vc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(j(409));
    Zi(e, t, null, null)
}
;
ea.prototype.unmount = vc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Kr(function() {
            Zi(null, e, null, null)
        }),
        t[Ht] = null
    }
}
;
function ea(e) {
    this._internalRoot = e
}
ea.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Wh();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var r = 0; r < sr.length && t !== 0 && t < sr[r].priority; r++)
            ;
        sr.splice(r, 0, e),
        r === 0 && Kh(e)
    }
}
;
function yc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function ta(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function Xd() {}
function r0(e, t, r, n, s) {
    if (s) {
        if (typeof n == "function") {
            var o = n;
            n = function() {
                var u = Ni(i);
                o.call(u)
            }
        }
        var i = fm(t, n, e, 0, null, !1, !1, "", Xd);
        return e._reactRootContainer = i,
        e[Ht] = i.current,
        As(e.nodeType === 8 ? e.parentNode : e),
        Kr(),
        i
    }
    for (; s = e.lastChild; )
        e.removeChild(s);
    if (typeof n == "function") {
        var a = n;
        n = function() {
            var u = Ni(l);
            a.call(u)
        }
    }
    var l = mc(e, 0, !1, null, null, !1, !1, "", Xd);
    return e._reactRootContainer = l,
    e[Ht] = l.current,
    As(e.nodeType === 8 ? e.parentNode : e),
    Kr(function() {
        Zi(t, l, r, n)
    }),
    l
}
function ra(e, t, r, n, s) {
    var o = r._reactRootContainer;
    if (o) {
        var i = o;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var l = Ni(i);
                a.call(l)
            }
        }
        Zi(t, i, e, s)
    } else
        i = r0(r, t, e, s, n);
    return Ni(i)
}
Bh = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var r = us(t.pendingLanes);
            r !== 0 && (Du(t, r | 1),
            ze(t, de()),
            !(B & 6) && (In = de() + 500,
            _r()))
        }
        break;
    case 13:
        Kr(function() {
            var n = Kt(e, 1);
            if (n !== null) {
                var s = Ae();
                wt(n, e, 1, s)
            }
        }),
        gc(e, 1)
    }
}
;
Uu = function(e) {
    if (e.tag === 13) {
        var t = Kt(e, 134217728);
        if (t !== null) {
            var r = Ae();
            wt(t, e, 134217728, r)
        }
        gc(e, 134217728)
    }
}
;
Vh = function(e) {
    if (e.tag === 13) {
        var t = mr(e)
          , r = Kt(e, t);
        if (r !== null) {
            var n = Ae();
            wt(r, e, t, n)
        }
        gc(e, t)
    }
}
;
Wh = function() {
    return V
}
;
Hh = function(e, t) {
    var r = V;
    try {
        return V = e,
        t()
    } finally {
        V = r
    }
}
;
vl = function(e, t, r) {
    switch (t) {
    case "input":
        if (cl(e, r),
        t = r.name,
        r.type === "radio" && t != null) {
            for (r = e; r.parentNode; )
                r = r.parentNode;
            for (r = r.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < r.length; t++) {
                var n = r[t];
                if (n !== e && n.form === e.form) {
                    var s = Ki(n);
                    if (!s)
                        throw Error(j(90));
                    bh(n),
                    cl(n, s)
                }
            }
        }
        break;
    case "textarea":
        Eh(e, r);
        break;
    case "select":
        t = r.value,
        t != null && xn(e, !!r.multiple, t, !1)
    }
}
;
Rh = dc;
Oh = Kr;
var n0 = {
    usingClientEntryPoint: !1,
    Events: [Qs, hn, Ki, Ph, Nh, dc]
}
  , rs = {
    findFiberByHostInstance: Ir,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , s0 = {
    bundleType: rs.bundleType,
    version: rs.version,
    rendererPackageName: rs.rendererPackageName,
    rendererConfig: rs.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Yt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = $h(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: rs.findFiberByHostInstance || t0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var So = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!So.isDisabled && So.supportsFiber)
        try {
            Bi = So.inject(s0),
            Pt = So
        } catch {}
}
et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = n0;
et.createPortal = function(e, t) {
    var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!yc(t))
        throw Error(j(200));
    return e0(e, t, null, r)
}
;
et.createRoot = function(e, t) {
    if (!yc(e))
        throw Error(j(299));
    var r = !1
      , n = ""
      , s = hm;
    return t != null && (t.unstable_strictMode === !0 && (r = !0),
    t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    t = mc(e, 1, !1, null, null, r, !1, n, s),
    e[Ht] = t.current,
    As(e.nodeType === 8 ? e.parentNode : e),
    new vc(t)
}
;
et.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(j(188)) : (e = Object.keys(e).join(","),
        Error(j(268, e)));
    return e = $h(t),
    e = e === null ? null : e.stateNode,
    e
}
;
et.flushSync = function(e) {
    return Kr(e)
}
;
et.hydrate = function(e, t, r) {
    if (!ta(t))
        throw Error(j(200));
    return ra(null, e, t, !0, r)
}
;
et.hydrateRoot = function(e, t, r) {
    if (!yc(e))
        throw Error(j(405));
    var n = r != null && r.hydratedSources || null
      , s = !1
      , o = ""
      , i = hm;
    if (r != null && (r.unstable_strictMode === !0 && (s = !0),
    r.identifierPrefix !== void 0 && (o = r.identifierPrefix),
    r.onRecoverableError !== void 0 && (i = r.onRecoverableError)),
    t = fm(t, null, e, 1, r ?? null, s, !1, o, i),
    e[Ht] = t.current,
    As(e),
    n)
        for (e = 0; e < n.length; e++)
            r = n[e],
            s = r._getVersion,
            s = s(r._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [r, s] : t.mutableSourceEagerHydrationData.push(r, s);
    return new ea(t)
}
;
et.render = function(e, t, r) {
    if (!ta(t))
        throw Error(j(200));
    return ra(null, e, t, !1, r)
}
;
et.unmountComponentAtNode = function(e) {
    if (!ta(e))
        throw Error(j(40));
    return e._reactRootContainer ? (Kr(function() {
        ra(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[Ht] = null
        })
    }),
    !0) : !1
}
;
et.unstable_batchedUpdates = dc;
et.unstable_renderSubtreeIntoContainer = function(e, t, r, n) {
    if (!ta(r))
        throw Error(j(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(j(38));
    return ra(e, t, r, !1, n)
}
;
et.version = "18.3.1-next-f1338f8080-20240426";
function pm() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pm)
        } catch (e) {
            console.error(e)
        }
}
pm(),
ph.exports = et;
var na = ph.exports;
const o0 = th(na);
var mm, Zd = na;
mm = Zd.createRoot,
Zd.hydrateRoot;
/**
 * react-router v7.9.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var ef = "popstate";
function i0(e={}) {
    function t(n, s) {
        let {pathname: o, search: i, hash: a} = n.location;
        return Yl("", {
            pathname: o,
            search: i,
            hash: a
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }
    function r(n, s) {
        return typeof s == "string" ? s : Bs(s)
    }
    return l0(t, r, null, e)
}
function te(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function _t(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function a0() {
    return Math.random().toString(36).substring(2, 10)
}
function tf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function Yl(e, t, r=null, n) {
    return {
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: "",
        ...typeof t == "string" ? Fn(t) : t,
        state: r,
        key: t && t.key || n || a0()
    }
}
function Bs({pathname: e="/", search: t="", hash: r=""}) {
    return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t),
    r && r !== "#" && (e += r.charAt(0) === "#" ? r : "#" + r),
    e
}
function Fn(e) {
    let t = {};
    if (e) {
        let r = e.indexOf("#");
        r >= 0 && (t.hash = e.substring(r),
        e = e.substring(0, r));
        let n = e.indexOf("?");
        n >= 0 && (t.search = e.substring(n),
        e = e.substring(0, n)),
        e && (t.pathname = e)
    }
    return t
}
function l0(e, t, r, n={}) {
    let {window: s=document.defaultView, v5Compat: o=!1} = n
      , i = s.history
      , a = "POP"
      , l = null
      , u = c();
    u == null && (u = 0,
    i.replaceState({
        ...i.state,
        idx: u
    }, ""));
    function c() {
        return (i.state || {
            idx: null
        }).idx
    }
    function f() {
        a = "POP";
        let b = c()
          , v = b == null ? null : b - u;
        u = b,
        l && l({
            action: a,
            location: w.location,
            delta: v
        })
    }
    function h(b, v) {
        a = "PUSH";
        let p = Yl(w.location, b, v);
        u = c() + 1;
        let m = tf(p, u)
          , _ = w.createHref(p);
        try {
            i.pushState(m, "", _)
        } catch (k) {
            if (k instanceof DOMException && k.name === "DataCloneError")
                throw k;
            s.location.assign(_)
        }
        o && l && l({
            action: a,
            location: w.location,
            delta: 1
        })
    }
    function g(b, v) {
        a = "REPLACE";
        let p = Yl(w.location, b, v);
        u = c();
        let m = tf(p, u)
          , _ = w.createHref(p);
        i.replaceState(m, "", _),
        o && l && l({
            action: a,
            location: w.location,
            delta: 0
        })
    }
    function x(b) {
        return u0(b)
    }
    let w = {
        get action() {
            return a
        },
        get location() {
            return e(s, i)
        },
        listen(b) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return s.addEventListener(ef, f),
            l = b,
            () => {
                s.removeEventListener(ef, f),
                l = null
            }
        },
        createHref(b) {
            return t(s, b)
        },
        createURL: x,
        encodeLocation(b) {
            let v = x(b);
            return {
                pathname: v.pathname,
                search: v.search,
                hash: v.hash
            }
        },
        push: h,
        replace: g,
        go(b) {
            return i.go(b)
        }
    };
    return w
}
function u0(e, t=!1) {
    let r = "http://localhost";
    typeof window < "u" && (r = window.location.origin !== "null" ? window.location.origin : window.location.href),
    te(r, "No window.location.(origin|href) available to create URL");
    let n = typeof e == "string" ? e : Bs(e);
    return n = n.replace(/ $/, "%20"),
    !t && n.startsWith("//") && (n = r + n),
    new URL(n,r)
}
function gm(e, t, r="/") {
    return c0(e, t, r, !1)
}
function c0(e, t, r, n) {
    let s = typeof t == "string" ? Fn(t) : t
      , o = Gt(s.pathname || "/", r);
    if (o == null)
        return null;
    let i = vm(e);
    d0(i);
    let a = null;
    for (let l = 0; a == null && l < i.length; ++l) {
        let u = b0(o);
        a = x0(i[l], u, n)
    }
    return a
}
function vm(e, t=[], r=[], n="", s=!1) {
    let o = (i, a, l=s, u) => {
        let c = {
            relativePath: u === void 0 ? i.path || "" : u,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: a,
            route: i
        };
        if (c.relativePath.startsWith("/")) {
            if (!c.relativePath.startsWith(n) && l)
                return;
            te(c.relativePath.startsWith(n), `Absolute route path "${c.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
            c.relativePath = c.relativePath.slice(n.length)
        }
        let f = zt([n, c.relativePath])
          , h = r.concat(c);
        i.children && i.children.length > 0 && (te(i.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${f}".`),
        vm(i.children, t, h, f, l)),
        !(i.path == null && !i.index) && t.push({
            path: f,
            score: y0(f, i.index),
            routesMeta: h
        })
    }
    ;
    return e.forEach( (i, a) => {
        var l;
        if (i.path === "" || !((l = i.path) != null && l.includes("?")))
            o(i, a);
        else
            for (let u of ym(i.path))
                o(i, a, !0, u)
    }
    ),
    t
}
function ym(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[r,...n] = t
      , s = r.endsWith("?")
      , o = r.replace(/\?$/, "");
    if (n.length === 0)
        return s ? [o, ""] : [o];
    let i = ym(n.join("/"))
      , a = [];
    return a.push(...i.map(l => l === "" ? o : [o, l].join("/"))),
    s && a.push(...i),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function d0(e) {
    e.sort( (t, r) => t.score !== r.score ? r.score - t.score : w0(t.routesMeta.map(n => n.childrenIndex), r.routesMeta.map(n => n.childrenIndex)))
}
var f0 = /^:[\w-]+$/
  , h0 = 3
  , p0 = 2
  , m0 = 1
  , g0 = 10
  , v0 = -2
  , rf = e => e === "*";
function y0(e, t) {
    let r = e.split("/")
      , n = r.length;
    return r.some(rf) && (n += v0),
    t && (n += p0),
    r.filter(s => !rf(s)).reduce( (s, o) => s + (f0.test(o) ? h0 : o === "" ? m0 : g0), n)
}
function w0(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (n, s) => n === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function x0(e, t, r=!1) {
    let {routesMeta: n} = e
      , s = {}
      , o = "/"
      , i = [];
    for (let a = 0; a < n.length; ++a) {
        let l = n[a]
          , u = a === n.length - 1
          , c = o === "/" ? t : t.slice(o.length) || "/"
          , f = Ri({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , h = l.route;
        if (!f && u && r && !n[n.length - 1].route.index && (f = Ri({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !f)
            return null;
        Object.assign(s, f.params),
        i.push({
            params: s,
            pathname: zt([o, f.pathname]),
            pathnameBase: C0(zt([o, f.pathnameBase])),
            route: h
        }),
        f.pathnameBase !== "/" && (o = zt([o, f.pathnameBase]))
    }
    return i
}
function Ri(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[r,n] = _0(e.path, e.caseSensitive, e.end)
      , s = t.match(r);
    if (!s)
        return null;
    let o = s[0]
      , i = o.replace(/(.)\/+$/, "$1")
      , a = s.slice(1);
    return {
        params: n.reduce( (u, {paramName: c, isOptional: f}, h) => {
            if (c === "*") {
                let x = a[h] || "";
                i = o.slice(0, o.length - x.length).replace(/(.)\/+$/, "$1")
            }
            const g = a[h];
            return f && !g ? u[c] = void 0 : u[c] = (g || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: o,
        pathnameBase: i,
        pattern: e
    }
}
function _0(e, t=!1, r=!0) {
    _t(e === "*" || !e.endsWith("*") || e.endsWith("/*"), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`);
    let n = []
      , s = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (i, a, l) => (n.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return e.endsWith("*") ? (n.push({
        paramName: "*"
    }),
    s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? s += "\\/*$" : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s,t ? void 0 : "i"), n]
}
function b0(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return _t(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),
        e
    }
}
function Gt(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let r = t.endsWith("/") ? t.length - 1 : t.length
      , n = e.charAt(r);
    return n && n !== "/" ? null : e.slice(r) || "/"
}
function k0(e, t="/") {
    let {pathname: r, search: n="", hash: s=""} = typeof e == "string" ? Fn(e) : e;
    return {
        pathname: r ? r.startsWith("/") ? r : E0(r, t) : t,
        search: T0(n),
        hash: j0(s)
    }
}
function E0(e, t) {
    let r = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(s => {
        s === ".." ? r.length > 1 && r.pop() : s !== "." && r.push(s)
    }
    ),
    r.length > 1 ? r.join("/") : "/"
}
function Da(e, t, r, n) {
    return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(n)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function S0(e) {
    return e.filter( (t, r) => r === 0 || t.route.path && t.route.path.length > 0)
}
function wc(e) {
    let t = S0(e);
    return t.map( (r, n) => n === t.length - 1 ? r.pathname : r.pathnameBase)
}
function xc(e, t, r, n=!1) {
    let s;
    typeof e == "string" ? s = Fn(e) : (s = {
        ...e
    },
    te(!s.pathname || !s.pathname.includes("?"), Da("?", "pathname", "search", s)),
    te(!s.pathname || !s.pathname.includes("#"), Da("#", "pathname", "hash", s)),
    te(!s.search || !s.search.includes("#"), Da("#", "search", "hash", s)));
    let o = e === "" || s.pathname === "", i = o ? "/" : s.pathname, a;
    if (i == null)
        a = r;
    else {
        let f = t.length - 1;
        if (!n && i.startsWith("..")) {
            let h = i.split("/");
            for (; h[0] === ".."; )
                h.shift(),
                f -= 1;
            s.pathname = h.join("/")
        }
        a = f >= 0 ? t[f] : "/"
    }
    let l = k0(s, a)
      , u = i && i !== "/" && i.endsWith("/")
      , c = (o || i === ".") && r.endsWith("/");
    return !l.pathname.endsWith("/") && (u || c) && (l.pathname += "/"),
    l
}
var zt = e => e.join("/").replace(/\/\/+/g, "/")
  , C0 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , T0 = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , j0 = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function P0(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var wm = ["POST", "PUT", "PATCH", "DELETE"];
new Set(wm);
var N0 = ["GET", ...wm];
new Set(N0);
var zn = y.createContext(null);
zn.displayName = "DataRouter";
var sa = y.createContext(null);
sa.displayName = "DataRouterState";
y.createContext(!1);
var xm = y.createContext({
    isTransitioning: !1
});
xm.displayName = "ViewTransition";
var R0 = y.createContext(new Map);
R0.displayName = "Fetchers";
var O0 = y.createContext(null);
O0.displayName = "Await";
var bt = y.createContext(null);
bt.displayName = "Navigation";
var Zs = y.createContext(null);
Zs.displayName = "Location";
var Rt = y.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
Rt.displayName = "Route";
var _c = y.createContext(null);
_c.displayName = "RouteError";
function A0(e, {relative: t}={}) {
    te(Bn(), "useHref() may be used only in the context of a <Router> component.");
    let {basename: r, navigator: n} = y.useContext(bt)
      , {hash: s, pathname: o, search: i} = eo(e, {
        relative: t
    })
      , a = o;
    return r !== "/" && (a = o === "/" ? r : zt([r, o])),
    n.createHref({
        pathname: a,
        search: i,
        hash: s
    })
}
function Bn() {
    return y.useContext(Zs) != null
}
function kt() {
    return te(Bn(), "useLocation() may be used only in the context of a <Router> component."),
    y.useContext(Zs).location
}
var _m = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function bm(e) {
    y.useContext(bt).static || y.useLayoutEffect(e)
}
function br() {
    let {isDataRoute: e} = y.useContext(Rt);
    return e ? K0() : I0()
}
function I0() {
    te(Bn(), "useNavigate() may be used only in the context of a <Router> component.");
    let e = y.useContext(zn)
      , {basename: t, navigator: r} = y.useContext(bt)
      , {matches: n} = y.useContext(Rt)
      , {pathname: s} = kt()
      , o = JSON.stringify(wc(n))
      , i = y.useRef(!1);
    return bm( () => {
        i.current = !0
    }
    ),
    y.useCallback( (l, u={}) => {
        if (_t(i.current, _m),
        !i.current)
            return;
        if (typeof l == "number") {
            r.go(l);
            return
        }
        let c = xc(l, JSON.parse(o), s, u.relative === "path");
        e == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : zt([t, c.pathname])),
        (u.replace ? r.replace : r.push)(c, u.state, u)
    }
    , [t, r, o, s, e])
}
y.createContext(null);
function eo(e, {relative: t}={}) {
    let {matches: r} = y.useContext(Rt)
      , {pathname: n} = kt()
      , s = JSON.stringify(wc(r));
    return y.useMemo( () => xc(e, JSON.parse(s), n, t === "path"), [e, s, n, t])
}
function $0(e, t) {
    return km(e, t)
}
function km(e, t, r, n, s) {
    var p;
    te(Bn(), "useRoutes() may be used only in the context of a <Router> component.");
    let {navigator: o} = y.useContext(bt)
      , {matches: i} = y.useContext(Rt)
      , a = i[i.length - 1]
      , l = a ? a.params : {}
      , u = a ? a.pathname : "/"
      , c = a ? a.pathnameBase : "/"
      , f = a && a.route;
    {
        let m = f && f.path || "";
        Em(u, !f || m.endsWith("*") || m.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${u}" (under <Route path="${m}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${m}"> to <Route path="${m === "/" ? "*" : `${m}/*`}">.`)
    }
    let h = kt(), g;
    if (t) {
        let m = typeof t == "string" ? Fn(t) : t;
        te(c === "/" || ((p = m.pathname) == null ? void 0 : p.startsWith(c)), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${m.pathname}" was given in the \`location\` prop.`),
        g = m
    } else
        g = h;
    let x = g.pathname || "/"
      , w = x;
    if (c !== "/") {
        let m = c.replace(/^\//, "").split("/");
        w = "/" + x.replace(/^\//, "").split("/").slice(m.length).join("/")
    }
    let b = gm(e, {
        pathname: w
    });
    _t(f || b != null, `No routes matched location "${g.pathname}${g.search}${g.hash}" `),
    _t(b == null || b[b.length - 1].route.element !== void 0 || b[b.length - 1].route.Component !== void 0 || b[b.length - 1].route.lazy !== void 0, `Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
    let v = F0(b && b.map(m => Object.assign({}, m, {
        params: Object.assign({}, l, m.params),
        pathname: zt([c, o.encodeLocation ? o.encodeLocation(m.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : m.pathname]),
        pathnameBase: m.pathnameBase === "/" ? c : zt([c, o.encodeLocation ? o.encodeLocation(m.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : m.pathnameBase])
    })), i, r, n, s);
    return t && v ? y.createElement(Zs.Provider, {
        value: {
            location: {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
                ...g
            },
            navigationType: "POP"
        }
    }, v) : v
}
function L0() {
    let e = H0()
      , t = P0(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e)
      , r = e instanceof Error ? e.stack : null
      , n = "rgba(200,200,200, 0.5)"
      , s = {
        padding: "0.5rem",
        backgroundColor: n
    }
      , o = {
        padding: "2px 4px",
        backgroundColor: n
    }
      , i = null;
    return console.error("Error handled by React Router default ErrorBoundary:", e),
    i = y.createElement(y.Fragment, null, y.createElement("p", null, "💿 Hey developer 👋"), y.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", y.createElement("code", {
        style: o
    }, "ErrorBoundary"), " or", " ", y.createElement("code", {
        style: o
    }, "errorElement"), " prop on your route.")),
    y.createElement(y.Fragment, null, y.createElement("h2", null, "Unexpected Application Error!"), y.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), r ? y.createElement("pre", {
        style: s
    }, r) : null, i)
}
var D0 = y.createElement(L0, null)
  , U0 = class extends y.Component {
    constructor(e) {
        super(e),
        this.state = {
            location: e.location,
            revalidation: e.revalidation,
            error: e.error
        }
    }
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    static getDerivedStateFromProps(e, t) {
        return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
            error: e.error,
            location: e.location,
            revalidation: e.revalidation
        } : {
            error: e.error !== void 0 ? e.error : t.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation
        }
    }
    componentDidCatch(e, t) {
        this.props.unstable_onError ? this.props.unstable_onError(e, t) : console.error("React Router caught the following error during render", e)
    }
    render() {
        return this.state.error !== void 0 ? y.createElement(Rt.Provider, {
            value: this.props.routeContext
        }, y.createElement(_c.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
;
function M0({routeContext: e, match: t, children: r}) {
    let n = y.useContext(zn);
    return n && n.static && n.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (n.staticContext._deepestRenderedBoundaryId = t.route.id),
    y.createElement(Rt.Provider, {
        value: e
    }, r)
}
function F0(e, t=[], r=null, n=null, s=null) {
    if (e == null) {
        if (!r)
            return null;
        if (r.errors)
            e = r.matches;
        else if (t.length === 0 && !r.initialized && r.matches.length > 0)
            e = r.matches;
        else
            return null
    }
    let o = e
      , i = r == null ? void 0 : r.errors;
    if (i != null) {
        let u = o.findIndex(c => c.route.id && (i == null ? void 0 : i[c.route.id]) !== void 0);
        te(u >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`),
        o = o.slice(0, Math.min(o.length, u + 1))
    }
    let a = !1
      , l = -1;
    if (r)
        for (let u = 0; u < o.length; u++) {
            let c = o[u];
            if ((c.route.HydrateFallback || c.route.hydrateFallbackElement) && (l = u),
            c.route.id) {
                let {loaderData: f, errors: h} = r
                  , g = c.route.loader && !f.hasOwnProperty(c.route.id) && (!h || h[c.route.id] === void 0);
                if (c.route.lazy || g) {
                    a = !0,
                    l >= 0 ? o = o.slice(0, l + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (u, c, f) => {
        let h, g = !1, x = null, w = null;
        r && (h = i && c.route.id ? i[c.route.id] : void 0,
        x = c.route.errorElement || D0,
        a && (l < 0 && f === 0 ? (Em("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
        g = !0,
        w = null) : l === f && (g = !0,
        w = c.route.hydrateFallbackElement || null)));
        let b = t.concat(o.slice(0, f + 1))
          , v = () => {
            let p;
            return h ? p = x : g ? p = w : c.route.Component ? p = y.createElement(c.route.Component, null) : c.route.element ? p = c.route.element : p = u,
            y.createElement(M0, {
                match: c,
                routeContext: {
                    outlet: u,
                    matches: b,
                    isDataRoute: r != null
                },
                children: p
            })
        }
        ;
        return r && (c.route.ErrorBoundary || c.route.errorElement || f === 0) ? y.createElement(U0, {
            location: r.location,
            revalidation: r.revalidation,
            component: x,
            error: h,
            children: v(),
            routeContext: {
                outlet: null,
                matches: b,
                isDataRoute: !0
            },
            unstable_onError: n
        }) : v()
    }
    , null)
}
function bc(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function z0(e) {
    let t = y.useContext(zn);
    return te(t, bc(e)),
    t
}
function B0(e) {
    let t = y.useContext(sa);
    return te(t, bc(e)),
    t
}
function V0(e) {
    let t = y.useContext(Rt);
    return te(t, bc(e)),
    t
}
function kc(e) {
    let t = V0(e)
      , r = t.matches[t.matches.length - 1];
    return te(r.route.id, `${e} can only be used on routes that contain a unique "id"`),
    r.route.id
}
function W0() {
    return kc("useRouteId")
}
function H0() {
    var n;
    let e = y.useContext(_c)
      , t = B0("useRouteError")
      , r = kc("useRouteError");
    return e !== void 0 ? e : (n = t.errors) == null ? void 0 : n[r]
}
function K0() {
    let {router: e} = z0("useNavigate")
      , t = kc("useNavigate")
      , r = y.useRef(!1);
    return bm( () => {
        r.current = !0
    }
    ),
    y.useCallback(async (s, o={}) => {
        _t(r.current, _m),
        r.current && (typeof s == "number" ? e.navigate(s) : await e.navigate(s, {
            fromRouteId: t,
            ...o
        }))
    }
    , [e, t])
}
var nf = {};
function Em(e, t, r) {
    !t && !nf[e] && (nf[e] = !0,
    _t(!1, r))
}
y.memo(q0);
function q0({routes: e, future: t, state: r, unstable_onError: n}) {
    return km(e, void 0, r, n, t)
}
function G0({to: e, replace: t, state: r, relative: n}) {
    te(Bn(), "<Navigate> may be used only in the context of a <Router> component.");
    let {static: s} = y.useContext(bt);
    _t(!s, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");
    let {matches: o} = y.useContext(Rt)
      , {pathname: i} = kt()
      , a = br()
      , l = xc(e, wc(o), i, n === "path")
      , u = JSON.stringify(l);
    return y.useEffect( () => {
        a(JSON.parse(u), {
            replace: t,
            state: r,
            relative: n
        })
    }
    , [a, u, n, t, r]),
    null
}
function Ql(e) {
    te(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")
}
function J0({basename: e="/", children: t=null, location: r, navigationType: n="POP", navigator: s, static: o=!1}) {
    te(!Bn(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let i = e.replace(/^\/*/, "/")
      , a = y.useMemo( () => ({
        basename: i,
        navigator: s,
        static: o,
        future: {}
    }), [i, s, o]);
    typeof r == "string" && (r = Fn(r));
    let {pathname: l="/", search: u="", hash: c="", state: f=null, key: h="default"} = r
      , g = y.useMemo( () => {
        let x = Gt(l, i);
        return x == null ? null : {
            location: {
                pathname: x,
                search: u,
                hash: c,
                state: f,
                key: h
            },
            navigationType: n
        }
    }
    , [i, l, u, c, f, h, n]);
    return _t(g != null, `<Router basename="${i}"> is not able to match the URL "${l}${u}${c}" because it does not start with the basename, so the <Router> won't render anything.`),
    g == null ? null : y.createElement(bt.Provider, {
        value: a
    }, y.createElement(Zs.Provider, {
        children: t,
        value: g
    }))
}
function Y0({children: e, location: t}) {
    return $0(Xl(e), t)
}
function Xl(e, t=[]) {
    let r = [];
    return y.Children.forEach(e, (n, s) => {
        if (!y.isValidElement(n))
            return;
        let o = [...t, s];
        if (n.type === y.Fragment) {
            r.push.apply(r, Xl(n.props.children, o));
            return
        }
        te(n.type === Ql, `[${typeof n.type == "string" ? n.type : n.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),
        te(!n.props.index || !n.props.children, "An index route cannot have child routes.");
        let i = {
            id: n.props.id || o.join("-"),
            caseSensitive: n.props.caseSensitive,
            element: n.props.element,
            Component: n.props.Component,
            index: n.props.index,
            path: n.props.path,
            middleware: n.props.middleware,
            loader: n.props.loader,
            action: n.props.action,
            hydrateFallbackElement: n.props.hydrateFallbackElement,
            HydrateFallback: n.props.HydrateFallback,
            errorElement: n.props.errorElement,
            ErrorBoundary: n.props.ErrorBoundary,
            hasErrorBoundary: n.props.hasErrorBoundary === !0 || n.props.ErrorBoundary != null || n.props.errorElement != null,
            shouldRevalidate: n.props.shouldRevalidate,
            handle: n.props.handle,
            lazy: n.props.lazy
        };
        n.props.children && (i.children = Xl(n.props.children, o)),
        r.push(i)
    }
    ),
    r
}
var ti = "get"
  , ri = "application/x-www-form-urlencoded";
function oa(e) {
    return e != null && typeof e.tagName == "string"
}
function Q0(e) {
    return oa(e) && e.tagName.toLowerCase() === "button"
}
function X0(e) {
    return oa(e) && e.tagName.toLowerCase() === "form"
}
function Z0(e) {
    return oa(e) && e.tagName.toLowerCase() === "input"
}
function ex(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function tx(e, t) {
    return e.button === 0 && (!t || t === "_self") && !ex(e)
}
var Co = null;
function rx() {
    if (Co === null)
        try {
            new FormData(document.createElement("form"),0),
            Co = !1
        } catch {
            Co = !0
        }
    return Co
}
var nx = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function Ua(e) {
    return e != null && !nx.has(e) ? (_t(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ri}"`),
    null) : e
}
function sx(e, t) {
    let r, n, s, o, i;
    if (X0(e)) {
        let a = e.getAttribute("action");
        n = a ? Gt(a, t) : null,
        r = e.getAttribute("method") || ti,
        s = Ua(e.getAttribute("enctype")) || ri,
        o = new FormData(e)
    } else if (Q0(e) || Z0(e) && (e.type === "submit" || e.type === "image")) {
        let a = e.form;
        if (a == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let l = e.getAttribute("formaction") || a.getAttribute("action");
        if (n = l ? Gt(l, t) : null,
        r = e.getAttribute("formmethod") || a.getAttribute("method") || ti,
        s = Ua(e.getAttribute("formenctype")) || Ua(a.getAttribute("enctype")) || ri,
        o = new FormData(a,e),
        !rx()) {
            let {name: u, type: c, value: f} = e;
            if (c === "image") {
                let h = u ? `${u}.` : "";
                o.append(`${h}x`, "0"),
                o.append(`${h}y`, "0")
            } else
                u && o.append(u, f)
        }
    } else {
        if (oa(e))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        r = ti,
        n = null,
        s = ri,
        i = e
    }
    return o && s === "text/plain" && (i = o,
    o = void 0),
    {
        action: n,
        method: r.toLowerCase(),
        encType: s,
        formData: o,
        body: i
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Ec(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function ox(e, t, r) {
    let n = typeof e == "string" ? new URL(e,typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
    return n.pathname === "/" ? n.pathname = `_root.${r}` : t && Gt(n.pathname, t) === "/" ? n.pathname = `${t.replace(/\/$/, "")}/_root.${r}` : n.pathname = `${n.pathname.replace(/\/$/, "")}.${r}`,
    n
}
async function ix(e, t) {
    if (e.id in t)
        return t[e.id];
    try {
        let r = await import(e.module);
        return t[e.id] = r,
        r
    } catch (r) {
        return console.error(`Error loading route module \`${e.module}\`, reloading page...`),
        console.error(r),
        window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
        window.location.reload(),
        new Promise( () => {}
        )
    }
}
function ax(e) {
    return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string"
}
async function lx(e, t, r) {
    let n = await Promise.all(e.map(async s => {
        let o = t.routes[s.route.id];
        if (o) {
            let i = await ix(o, r);
            return i.links ? i.links() : []
        }
        return []
    }
    ));
    return fx(n.flat(1).filter(ax).filter(s => s.rel === "stylesheet" || s.rel === "preload").map(s => s.rel === "stylesheet" ? {
        ...s,
        rel: "prefetch",
        as: "style"
    } : {
        ...s,
        rel: "prefetch"
    }))
}
function sf(e, t, r, n, s, o) {
    let i = (l, u) => r[u] ? l.route.id !== r[u].route.id : !0
      , a = (l, u) => {
        var c;
        return r[u].pathname !== l.pathname || ((c = r[u].route.path) == null ? void 0 : c.endsWith("*")) && r[u].params["*"] !== l.params["*"]
    }
    ;
    return o === "assets" ? t.filter( (l, u) => i(l, u) || a(l, u)) : o === "data" ? t.filter( (l, u) => {
        var f;
        let c = n.routes[l.route.id];
        if (!c || !c.hasLoader)
            return !1;
        if (i(l, u) || a(l, u))
            return !0;
        if (l.route.shouldRevalidate) {
            let h = l.route.shouldRevalidate({
                currentUrl: new URL(s.pathname + s.search + s.hash,window.origin),
                currentParams: ((f = r[0]) == null ? void 0 : f.params) || {},
                nextUrl: new URL(e,window.origin),
                nextParams: l.params,
                defaultShouldRevalidate: !0
            });
            if (typeof h == "boolean")
                return h
        }
        return !0
    }
    ) : []
}
function ux(e, t, {includeHydrateFallback: r}={}) {
    return cx(e.map(n => {
        let s = t.routes[n.route.id];
        if (!s)
            return [];
        let o = [s.module];
        return s.clientActionModule && (o = o.concat(s.clientActionModule)),
        s.clientLoaderModule && (o = o.concat(s.clientLoaderModule)),
        r && s.hydrateFallbackModule && (o = o.concat(s.hydrateFallbackModule)),
        s.imports && (o = o.concat(s.imports)),
        o
    }
    ).flat(1))
}
function cx(e) {
    return [...new Set(e)]
}
function dx(e) {
    let t = {}
      , r = Object.keys(e).sort();
    for (let n of r)
        t[n] = e[n];
    return t
}
function fx(e, t) {
    let r = new Set;
    return new Set(t),
    e.reduce( (n, s) => {
        let o = JSON.stringify(dx(s));
        return r.has(o) || (r.add(o),
        n.push({
            key: o,
            link: s
        })),
        n
    }
    , [])
}
function Sm() {
    let e = y.useContext(zn);
    return Ec(e, "You must render this element inside a <DataRouterContext.Provider> element"),
    e
}
function hx() {
    let e = y.useContext(sa);
    return Ec(e, "You must render this element inside a <DataRouterStateContext.Provider> element"),
    e
}
var Sc = y.createContext(void 0);
Sc.displayName = "FrameworkContext";
function Cm() {
    let e = y.useContext(Sc);
    return Ec(e, "You must render this element inside a <HydratedRouter> element"),
    e
}
function px(e, t) {
    let r = y.useContext(Sc)
      , [n,s] = y.useState(!1)
      , [o,i] = y.useState(!1)
      , {onFocus: a, onBlur: l, onMouseEnter: u, onMouseLeave: c, onTouchStart: f} = t
      , h = y.useRef(null);
    y.useEffect( () => {
        if (e === "render" && i(!0),
        e === "viewport") {
            let w = v => {
                v.forEach(p => {
                    i(p.isIntersecting)
                }
                )
            }
              , b = new IntersectionObserver(w,{
                threshold: .5
            });
            return h.current && b.observe(h.current),
            () => {
                b.disconnect()
            }
        }
    }
    , [e]),
    y.useEffect( () => {
        if (n) {
            let w = setTimeout( () => {
                i(!0)
            }
            , 100);
            return () => {
                clearTimeout(w)
            }
        }
    }
    , [n]);
    let g = () => {
        s(!0)
    }
      , x = () => {
        s(!1),
        i(!1)
    }
    ;
    return r ? e !== "intent" ? [o, h, {}] : [o, h, {
        onFocus: ns(a, g),
        onBlur: ns(l, x),
        onMouseEnter: ns(u, g),
        onMouseLeave: ns(c, x),
        onTouchStart: ns(f, g)
    }] : [!1, h, {}]
}
function ns(e, t) {
    return r => {
        e && e(r),
        r.defaultPrevented || t(r)
    }
}
function mx({page: e, ...t}) {
    let {router: r} = Sm()
      , n = y.useMemo( () => gm(r.routes, e, r.basename), [r.routes, e, r.basename]);
    return n ? y.createElement(vx, {
        page: e,
        matches: n,
        ...t
    }) : null
}
function gx(e) {
    let {manifest: t, routeModules: r} = Cm()
      , [n,s] = y.useState([]);
    return y.useEffect( () => {
        let o = !1;
        return lx(e, t, r).then(i => {
            o || s(i)
        }
        ),
        () => {
            o = !0
        }
    }
    , [e, t, r]),
    n
}
function vx({page: e, matches: t, ...r}) {
    let n = kt()
      , {manifest: s, routeModules: o} = Cm()
      , {basename: i} = Sm()
      , {loaderData: a, matches: l} = hx()
      , u = y.useMemo( () => sf(e, t, l, s, n, "data"), [e, t, l, s, n])
      , c = y.useMemo( () => sf(e, t, l, s, n, "assets"), [e, t, l, s, n])
      , f = y.useMemo( () => {
        if (e === n.pathname + n.search + n.hash)
            return [];
        let x = new Set
          , w = !1;
        if (t.forEach(v => {
            var m;
            let p = s.routes[v.route.id];
            !p || !p.hasLoader || (!u.some(_ => _.route.id === v.route.id) && v.route.id in a && ((m = o[v.route.id]) != null && m.shouldRevalidate) || p.hasClientLoader ? w = !0 : x.add(v.route.id))
        }
        ),
        x.size === 0)
            return [];
        let b = ox(e, i, "data");
        return w && x.size > 0 && b.searchParams.set("_routes", t.filter(v => x.has(v.route.id)).map(v => v.route.id).join(",")),
        [b.pathname + b.search]
    }
    , [i, a, n, s, u, t, e, o])
      , h = y.useMemo( () => ux(c, s), [c, s])
      , g = gx(c);
    return y.createElement(y.Fragment, null, f.map(x => y.createElement("link", {
        key: x,
        rel: "prefetch",
        as: "fetch",
        href: x,
        ...r
    })), h.map(x => y.createElement("link", {
        key: x,
        rel: "modulepreload",
        href: x,
        ...r
    })), g.map( ({key: x, link: w}) => y.createElement("link", {
        key: x,
        nonce: r.nonce,
        ...w
    })))
}
function yx(...e) {
    return t => {
        e.forEach(r => {
            typeof r == "function" ? r(t) : r != null && (r.current = t)
        }
        )
    }
}
var Tm = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    Tm && (window.__reactRouterVersion = "7.9.5")
} catch {}
function wx({basename: e, children: t, window: r}) {
    let n = y.useRef();
    n.current == null && (n.current = i0({
        window: r,
        v5Compat: !0
    }));
    let s = n.current
      , [o,i] = y.useState({
        action: s.action,
        location: s.location
    })
      , a = y.useCallback(l => {
        y.startTransition( () => i(l))
    }
    , [i]);
    return y.useLayoutEffect( () => s.listen(a), [s, a]),
    y.createElement(J0, {
        basename: e,
        children: t,
        location: o.location,
        navigationType: o.action,
        navigator: s
    })
}
var jm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , to = y.forwardRef(function({onClick: t, discover: r="render", prefetch: n="none", relative: s, reloadDocument: o, replace: i, state: a, target: l, to: u, preventScrollReset: c, viewTransition: f, ...h}, g) {
    let {basename: x} = y.useContext(bt), w = typeof u == "string" && jm.test(u), b, v = !1;
    if (typeof u == "string" && w && (b = u,
    Tm))
        try {
            let O = new URL(window.location.href)
              , I = u.startsWith("//") ? new URL(O.protocol + u) : new URL(u)
              , X = Gt(I.pathname, x);
            I.origin === O.origin && X != null ? u = X + I.search + I.hash : v = !0
        } catch {
            _t(!1, `<Link to="${u}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    let p = A0(u, {
        relative: s
    })
      , [m,_,k] = px(n, h)
      , E = kx(u, {
        replace: i,
        state: a,
        target: l,
        preventScrollReset: c,
        relative: s,
        viewTransition: f
    });
    function C(O) {
        t && t(O),
        O.defaultPrevented || E(O)
    }
    let S = y.createElement("a", {
        ...h,
        ...k,
        href: b || p,
        onClick: v || o ? t : C,
        ref: yx(g, _),
        target: l,
        "data-discover": !w && r === "render" ? "true" : void 0
    });
    return m && !w ? y.createElement(y.Fragment, null, S, y.createElement(mx, {
        page: p
    })) : S
});
to.displayName = "Link";
var xx = y.forwardRef(function({"aria-current": t="page", caseSensitive: r=!1, className: n="", end: s=!1, style: o, to: i, viewTransition: a, children: l, ...u}, c) {
    let f = eo(i, {
        relative: u.relative
    })
      , h = kt()
      , g = y.useContext(sa)
      , {navigator: x, basename: w} = y.useContext(bt)
      , b = g != null && jx(f) && a === !0
      , v = x.encodeLocation ? x.encodeLocation(f).pathname : f.pathname
      , p = h.pathname
      , m = g && g.navigation && g.navigation.location ? g.navigation.location.pathname : null;
    r || (p = p.toLowerCase(),
    m = m ? m.toLowerCase() : null,
    v = v.toLowerCase()),
    m && w && (m = Gt(m, w) || m);
    const _ = v !== "/" && v.endsWith("/") ? v.length - 1 : v.length;
    let k = p === v || !s && p.startsWith(v) && p.charAt(_) === "/", E = m != null && (m === v || !s && m.startsWith(v) && m.charAt(v.length) === "/"), C = {
        isActive: k,
        isPending: E,
        isTransitioning: b
    }, S = k ? t : void 0, O;
    typeof n == "function" ? O = n(C) : O = [n, k ? "active" : null, E ? "pending" : null, b ? "transitioning" : null].filter(Boolean).join(" ");
    let I = typeof o == "function" ? o(C) : o;
    return y.createElement(to, {
        ...u,
        "aria-current": S,
        className: O,
        ref: c,
        style: I,
        to: i,
        viewTransition: a
    }, typeof l == "function" ? l(C) : l)
});
xx.displayName = "NavLink";
var _x = y.forwardRef( ({discover: e="render", fetcherKey: t, navigate: r, reloadDocument: n, replace: s, state: o, method: i=ti, action: a, onSubmit: l, relative: u, preventScrollReset: c, viewTransition: f, ...h}, g) => {
    let x = Cx()
      , w = Tx(a, {
        relative: u
    })
      , b = i.toLowerCase() === "get" ? "get" : "post"
      , v = typeof a == "string" && jm.test(a)
      , p = m => {
        if (l && l(m),
        m.defaultPrevented)
            return;
        m.preventDefault();
        let _ = m.nativeEvent.submitter
          , k = (_ == null ? void 0 : _.getAttribute("formmethod")) || i;
        x(_ || m.currentTarget, {
            fetcherKey: t,
            method: k,
            navigate: r,
            replace: s,
            state: o,
            relative: u,
            preventScrollReset: c,
            viewTransition: f
        })
    }
    ;
    return y.createElement("form", {
        ref: g,
        method: b,
        action: w,
        onSubmit: n ? l : p,
        ...h,
        "data-discover": !v && e === "render" ? "true" : void 0
    })
}
);
_x.displayName = "Form";
function bx(e) {
    return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Pm(e) {
    let t = y.useContext(zn);
    return te(t, bx(e)),
    t
}
function kx(e, {target: t, replace: r, state: n, preventScrollReset: s, relative: o, viewTransition: i}={}) {
    let a = br()
      , l = kt()
      , u = eo(e, {
        relative: o
    });
    return y.useCallback(c => {
        if (tx(c, t)) {
            c.preventDefault();
            let f = r !== void 0 ? r : Bs(l) === Bs(u);
            a(e, {
                replace: f,
                state: n,
                preventScrollReset: s,
                relative: o,
                viewTransition: i
            })
        }
    }
    , [l, a, u, r, n, t, e, s, o, i])
}
var Ex = 0
  , Sx = () => `__${String(++Ex)}__`;
function Cx() {
    let {router: e} = Pm("useSubmit")
      , {basename: t} = y.useContext(bt)
      , r = W0();
    return y.useCallback(async (n, s={}) => {
        let {action: o, method: i, encType: a, formData: l, body: u} = sx(n, t);
        if (s.navigate === !1) {
            let c = s.fetcherKey || Sx();
            await e.fetch(c, r, s.action || o, {
                preventScrollReset: s.preventScrollReset,
                formData: l,
                body: u,
                formMethod: s.method || i,
                formEncType: s.encType || a,
                flushSync: s.flushSync
            })
        } else
            await e.navigate(s.action || o, {
                preventScrollReset: s.preventScrollReset,
                formData: l,
                body: u,
                formMethod: s.method || i,
                formEncType: s.encType || a,
                replace: s.replace,
                state: s.state,
                fromRouteId: r,
                flushSync: s.flushSync,
                viewTransition: s.viewTransition
            })
    }
    , [e, t, r])
}
function Tx(e, {relative: t}={}) {
    let {basename: r} = y.useContext(bt)
      , n = y.useContext(Rt);
    te(n, "useFormAction must be used inside a RouteContext");
    let[s] = n.matches.slice(-1)
      , o = {
        ...eo(e || ".", {
            relative: t
        })
    }
      , i = kt();
    if (e == null) {
        o.search = i.search;
        let a = new URLSearchParams(o.search)
          , l = a.getAll("index");
        if (l.some(c => c === "")) {
            a.delete("index"),
            l.filter(f => f).forEach(f => a.append("index", f));
            let c = a.toString();
            o.search = c ? `?${c}` : ""
        }
    }
    return (!e || e === ".") && s.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"),
    r !== "/" && (o.pathname = o.pathname === "/" ? r : zt([r, o.pathname])),
    Bs(o)
}
function jx(e, {relative: t}={}) {
    let r = y.useContext(xm);
    te(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {basename: n} = Pm("useViewTransitionState")
      , s = eo(e, {
        relative: t
    });
    if (!r.isTransitioning)
        return !1;
    let o = Gt(r.currentLocation.pathname, n) || r.currentLocation.pathname
      , i = Gt(r.nextLocation.pathname, n) || r.nextLocation.pathname;
    return Ri(s.pathname, i) != null || Ri(s.pathname, o) != null
}
var Px = {
    start() {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", () => this.observe());
            return
        }
        this.observe()
    },
    restart() {
        this._observers.forEach(e => e.disconnect()),
        this._observers = [],
        this.observe()
    },
    observe() {
        const e = ['[class*=" intersect:"]', '[class*=":intersect:"]', '[class^="intersect:"]', '[class="intersect"]', '[class*=" intersect "]', '[class^="intersect "]', '[class$=" intersect"]'];
        document.querySelectorAll(e.join(",")).forEach(t => {
            const r = new IntersectionObserver(n => {
                n.forEach(s => {
                    if (!s.isIntersecting) {
                        t.setAttribute("no-intersect", "");
                        return
                    }
                    t.removeAttribute("no-intersect"),
                    t.classList.contains("intersect-once") && r.disconnect()
                }
                )
            }
            ,{
                threshold: this._getThreshold(t)
            });
            r.observe(t),
            this._observers.push(r)
        }
        )
    },
    _getThreshold(e) {
        return e.classList.contains("intersect-full") ? .99 : e.classList.contains("intersect-half") ? .5 : 0
    },
    _observers: []
}
  , Nx = Px;
const Rx = () => {
    const e = kt();
    return y.useEffect( () => {
        const t = setTimeout( () => {
            Nx.restart()
        }
        , 100);
        return () => clearTimeout(t)
    }
    , [e]),
    null
}
;
function Nm(e) {
    var t, r, n = "";
    if (typeof e == "string" || typeof e == "number")
        n += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var s = e.length;
            for (t = 0; t < s; t++)
                e[t] && (r = Nm(e[t])) && (n && (n += " "),
                n += r)
        } else
            for (r in e)
                e[r] && (n && (n += " "),
                n += r);
    return n
}
function Rm() {
    for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++)
        (e = arguments[r]) && (t = Nm(e)) && (n && (n += " "),
        n += t);
    return n
}
const of = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , af = Rm
  , ia = (e, t) => r => {
    var n;
    if ((t == null ? void 0 : t.variants) == null)
        return af(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
    const {variants: s, defaultVariants: o} = t
      , i = Object.keys(s).map(u => {
        const c = r == null ? void 0 : r[u]
          , f = o == null ? void 0 : o[u];
        if (c === null)
            return null;
        const h = of(c) || of(f);
        return s[u][h]
    }
    )
      , a = r && Object.entries(r).reduce( (u, c) => {
        let[f,h] = c;
        return h === void 0 || (u[f] = h),
        u
    }
    , {})
      , l = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce( (u, c) => {
        let {class: f, className: h, ...g} = c;
        return Object.entries(g).every(x => {
            let[w,b] = x;
            return Array.isArray(b) ? b.includes({
                ...o,
                ...a
            }[w]) : {
                ...o,
                ...a
            }[w] === b
        }
        ) ? [...u, f, h] : u
    }
    , []);
    return af(e, i, l, r == null ? void 0 : r.class, r == null ? void 0 : r.className)
}
  , Cc = "-"
  , Ox = e => {
    const t = Ix(e)
      , {conflictingClassGroups: r, conflictingClassGroupModifiers: n} = e;
    return {
        getClassGroupId: i => {
            const a = i.split(Cc);
            return a[0] === "" && a.length !== 1 && a.shift(),
            Om(a, t) || Ax(i)
        }
        ,
        getConflictingClassGroupIds: (i, a) => {
            const l = r[i] || [];
            return a && n[i] ? [...l, ...n[i]] : l
        }
    }
}
  , Om = (e, t) => {
    var i;
    if (e.length === 0)
        return t.classGroupId;
    const r = e[0]
      , n = t.nextPart.get(r)
      , s = n ? Om(e.slice(1), n) : void 0;
    if (s)
        return s;
    if (t.validators.length === 0)
        return;
    const o = e.join(Cc);
    return (i = t.validators.find( ({validator: a}) => a(o))) == null ? void 0 : i.classGroupId
}
  , lf = /^\[(.+)\]$/
  , Ax = e => {
    if (lf.test(e)) {
        const t = lf.exec(e)[1]
          , r = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (r)
            return "arbitrary.." + r
    }
}
  , Ix = e => {
    const {theme: t, classGroups: r} = e
      , n = {
        nextPart: new Map,
        validators: []
    };
    for (const s in r)
        Zl(r[s], n, s, t);
    return n
}
  , Zl = (e, t, r, n) => {
    e.forEach(s => {
        if (typeof s == "string") {
            const o = s === "" ? t : uf(t, s);
            o.classGroupId = r;
            return
        }
        if (typeof s == "function") {
            if ($x(s)) {
                Zl(s(n), t, r, n);
                return
            }
            t.validators.push({
                validator: s,
                classGroupId: r
            });
            return
        }
        Object.entries(s).forEach( ([o,i]) => {
            Zl(i, uf(t, o), r, n)
        }
        )
    }
    )
}
  , uf = (e, t) => {
    let r = e;
    return t.split(Cc).forEach(n => {
        r.nextPart.has(n) || r.nextPart.set(n, {
            nextPart: new Map,
            validators: []
        }),
        r = r.nextPart.get(n)
    }
    ),
    r
}
  , $x = e => e.isThemeGetter
  , Lx = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , r = new Map
      , n = new Map;
    const s = (o, i) => {
        r.set(o, i),
        t++,
        t > e && (t = 0,
        n = r,
        r = new Map)
    }
    ;
    return {
        get(o) {
            let i = r.get(o);
            if (i !== void 0)
                return i;
            if ((i = n.get(o)) !== void 0)
                return s(o, i),
                i
        },
        set(o, i) {
            r.has(o) ? r.set(o, i) : s(o, i)
        }
    }
}
  , eu = "!"
  , tu = ":"
  , Dx = tu.length
  , Ux = e => {
    const {prefix: t, experimentalParseClassName: r} = e;
    let n = s => {
        const o = [];
        let i = 0, a = 0, l = 0, u;
        for (let x = 0; x < s.length; x++) {
            let w = s[x];
            if (i === 0 && a === 0) {
                if (w === tu) {
                    o.push(s.slice(l, x)),
                    l = x + Dx;
                    continue
                }
                if (w === "/") {
                    u = x;
                    continue
                }
            }
            w === "[" ? i++ : w === "]" ? i-- : w === "(" ? a++ : w === ")" && a--
        }
        const c = o.length === 0 ? s : s.substring(l)
          , f = Mx(c)
          , h = f !== c
          , g = u && u > l ? u - l : void 0;
        return {
            modifiers: o,
            hasImportantModifier: h,
            baseClassName: f,
            maybePostfixModifierPosition: g
        }
    }
    ;
    if (t) {
        const s = t + tu
          , o = n;
        n = i => i.startsWith(s) ? o(i.substring(s.length)) : {
            isExternal: !0,
            modifiers: [],
            hasImportantModifier: !1,
            baseClassName: i,
            maybePostfixModifierPosition: void 0
        }
    }
    if (r) {
        const s = n;
        n = o => r({
            className: o,
            parseClassName: s
        })
    }
    return n
}
  , Mx = e => e.endsWith(eu) ? e.substring(0, e.length - 1) : e.startsWith(eu) ? e.substring(1) : e
  , Fx = e => {
    const t = Object.fromEntries(e.orderSensitiveModifiers.map(n => [n, !0]));
    return n => {
        if (n.length <= 1)
            return n;
        const s = [];
        let o = [];
        return n.forEach(i => {
            i[0] === "[" || t[i] ? (s.push(...o.sort(), i),
            o = []) : o.push(i)
        }
        ),
        s.push(...o.sort()),
        s
    }
}
  , zx = e => ({
    cache: Lx(e.cacheSize),
    parseClassName: Ux(e),
    sortModifiers: Fx(e),
    ...Ox(e)
})
  , Bx = /\s+/
  , Vx = (e, t) => {
    const {parseClassName: r, getClassGroupId: n, getConflictingClassGroupIds: s, sortModifiers: o} = t
      , i = []
      , a = e.trim().split(Bx);
    let l = "";
    for (let u = a.length - 1; u >= 0; u -= 1) {
        const c = a[u]
          , {isExternal: f, modifiers: h, hasImportantModifier: g, baseClassName: x, maybePostfixModifierPosition: w} = r(c);
        if (f) {
            l = c + (l.length > 0 ? " " + l : l);
            continue
        }
        let b = !!w
          , v = n(b ? x.substring(0, w) : x);
        if (!v) {
            if (!b) {
                l = c + (l.length > 0 ? " " + l : l);
                continue
            }
            if (v = n(x),
            !v) {
                l = c + (l.length > 0 ? " " + l : l);
                continue
            }
            b = !1
        }
        const p = o(h).join(":")
          , m = g ? p + eu : p
          , _ = m + v;
        if (i.includes(_))
            continue;
        i.push(_);
        const k = s(v, b);
        for (let E = 0; E < k.length; ++E) {
            const C = k[E];
            i.push(m + C)
        }
        l = c + (l.length > 0 ? " " + l : l)
    }
    return l
}
;
function Wx() {
    let e = 0, t, r, n = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (r = Am(t)) && (n && (n += " "),
        n += r);
    return n
}
const Am = e => {
    if (typeof e == "string")
        return e;
    let t, r = "";
    for (let n = 0; n < e.length; n++)
        e[n] && (t = Am(e[n])) && (r && (r += " "),
        r += t);
    return r
}
;
function Hx(e, ...t) {
    let r, n, s, o = i;
    function i(l) {
        const u = t.reduce( (c, f) => f(c), e());
        return r = zx(u),
        n = r.cache.get,
        s = r.cache.set,
        o = a,
        a(l)
    }
    function a(l) {
        const u = n(l);
        if (u)
            return u;
        const c = Vx(l, r);
        return s(l, c),
        c
    }
    return function() {
        return o(Wx.apply(null, arguments))
    }
}
const pe = e => {
    const t = r => r[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , Im = /^\[(?:(\w[\w-]*):)?(.+)\]$/i
  , $m = /^\((?:(\w[\w-]*):)?(.+)\)$/i
  , Kx = /^\d+\/\d+$/
  , qx = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , Gx = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , Jx = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/
  , Yx = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , Qx = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , Zr = e => Kx.test(e)
  , F = e => !!e && !Number.isNaN(Number(e))
  , Zt = e => !!e && Number.isInteger(Number(e))
  , Ma = e => e.endsWith("%") && F(e.slice(0, -1))
  , Ot = e => qx.test(e)
  , Xx = () => !0
  , Zx = e => Gx.test(e) && !Jx.test(e)
  , Lm = () => !1
  , e_ = e => Yx.test(e)
  , t_ = e => Qx.test(e)
  , r_ = e => !N(e) && !R(e)
  , n_ = e => Vn(e, Mm, Lm)
  , N = e => Im.test(e)
  , Cr = e => Vn(e, Fm, Zx)
  , Fa = e => Vn(e, l_, F)
  , cf = e => Vn(e, Dm, Lm)
  , s_ = e => Vn(e, Um, t_)
  , To = e => Vn(e, zm, e_)
  , R = e => $m.test(e)
  , ss = e => Wn(e, Fm)
  , o_ = e => Wn(e, u_)
  , df = e => Wn(e, Dm)
  , i_ = e => Wn(e, Mm)
  , a_ = e => Wn(e, Um)
  , jo = e => Wn(e, zm, !0)
  , Vn = (e, t, r) => {
    const n = Im.exec(e);
    return n ? n[1] ? t(n[1]) : r(n[2]) : !1
}
  , Wn = (e, t, r=!1) => {
    const n = $m.exec(e);
    return n ? n[1] ? t(n[1]) : r : !1
}
  , Dm = e => e === "position" || e === "percentage"
  , Um = e => e === "image" || e === "url"
  , Mm = e => e === "length" || e === "size" || e === "bg-size"
  , Fm = e => e === "length"
  , l_ = e => e === "number"
  , u_ = e => e === "family-name"
  , zm = e => e === "shadow"
  , c_ = () => {
    const e = pe("color")
      , t = pe("font")
      , r = pe("text")
      , n = pe("font-weight")
      , s = pe("tracking")
      , o = pe("leading")
      , i = pe("breakpoint")
      , a = pe("container")
      , l = pe("spacing")
      , u = pe("radius")
      , c = pe("shadow")
      , f = pe("inset-shadow")
      , h = pe("text-shadow")
      , g = pe("drop-shadow")
      , x = pe("blur")
      , w = pe("perspective")
      , b = pe("aspect")
      , v = pe("ease")
      , p = pe("animate")
      , m = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , _ = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"]
      , k = () => [..._(), R, N]
      , E = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , C = () => ["auto", "contain", "none"]
      , S = () => [R, N, l]
      , O = () => [Zr, "full", "auto", ...S()]
      , I = () => [Zt, "none", "subgrid", R, N]
      , X = () => ["auto", {
        span: ["full", Zt, R, N]
    }, Zt, R, N]
      , we = () => [Zt, "auto", R, N]
      , Be = () => ["auto", "min", "max", "fr", R, N]
      , M = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"]
      , ce = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"]
      , le = () => ["auto", ...S()]
      , be = () => [Zr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...S()]
      , T = () => [e, R, N]
      , L = () => [..._(), df, cf, {
        position: [R, N]
    }]
      , U = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
    }]
      , W = () => ["auto", "cover", "contain", i_, n_, {
        size: [R, N]
    }]
      , H = () => [Ma, ss, Cr]
      , G = () => ["", "none", "full", u, R, N]
      , Z = () => ["", F, ss, Cr]
      , Qt = () => ["solid", "dashed", "dotted", "double"]
      , St = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , re = () => [F, Ma, df, cf]
      , Wc = () => ["", "none", x, R, N]
      , oo = () => ["none", F, R, N]
      , io = () => ["none", F, R, N]
      , ca = () => [F, R, N]
      , ao = () => [Zr, "full", ...S()];
    return {
        cacheSize: 500,
        theme: {
            animate: ["spin", "ping", "pulse", "bounce"],
            aspect: ["video"],
            blur: [Ot],
            breakpoint: [Ot],
            color: [Xx],
            container: [Ot],
            "drop-shadow": [Ot],
            ease: ["in", "out", "in-out"],
            font: [r_],
            "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
            "inset-shadow": [Ot],
            leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
            perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
            radius: [Ot],
            shadow: [Ot],
            spacing: ["px", F],
            text: [Ot],
            "text-shadow": [Ot],
            tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", Zr, N, R, b]
            }],
            container: ["container"],
            columns: [{
                columns: [F, N, R, a]
            }],
            "break-after": [{
                "break-after": m()
            }],
            "break-before": [{
                "break-before": m()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            sr: ["sr-only", "not-sr-only"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: k()
            }],
            overflow: [{
                overflow: E()
            }],
            "overflow-x": [{
                "overflow-x": E()
            }],
            "overflow-y": [{
                "overflow-y": E()
            }],
            overscroll: [{
                overscroll: C()
            }],
            "overscroll-x": [{
                "overscroll-x": C()
            }],
            "overscroll-y": [{
                "overscroll-y": C()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: O()
            }],
            "inset-x": [{
                "inset-x": O()
            }],
            "inset-y": [{
                "inset-y": O()
            }],
            start: [{
                start: O()
            }],
            end: [{
                end: O()
            }],
            top: [{
                top: O()
            }],
            right: [{
                right: O()
            }],
            bottom: [{
                bottom: O()
            }],
            left: [{
                left: O()
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: [Zt, "auto", R, N]
            }],
            basis: [{
                basis: [Zr, "full", "auto", a, ...S()]
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["nowrap", "wrap", "wrap-reverse"]
            }],
            flex: [{
                flex: [F, Zr, "auto", "initial", "none", N]
            }],
            grow: [{
                grow: ["", F, R, N]
            }],
            shrink: [{
                shrink: ["", F, R, N]
            }],
            order: [{
                order: [Zt, "first", "last", "none", R, N]
            }],
            "grid-cols": [{
                "grid-cols": I()
            }],
            "col-start-end": [{
                col: X()
            }],
            "col-start": [{
                "col-start": we()
            }],
            "col-end": [{
                "col-end": we()
            }],
            "grid-rows": [{
                "grid-rows": I()
            }],
            "row-start-end": [{
                row: X()
            }],
            "row-start": [{
                "row-start": we()
            }],
            "row-end": [{
                "row-end": we()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": Be()
            }],
            "auto-rows": [{
                "auto-rows": Be()
            }],
            gap: [{
                gap: S()
            }],
            "gap-x": [{
                "gap-x": S()
            }],
            "gap-y": [{
                "gap-y": S()
            }],
            "justify-content": [{
                justify: [...M(), "normal"]
            }],
            "justify-items": [{
                "justify-items": [...ce(), "normal"]
            }],
            "justify-self": [{
                "justify-self": ["auto", ...ce()]
            }],
            "align-content": [{
                content: ["normal", ...M()]
            }],
            "align-items": [{
                items: [...ce(), {
                    baseline: ["", "last"]
                }]
            }],
            "align-self": [{
                self: ["auto", ...ce(), {
                    baseline: ["", "last"]
                }]
            }],
            "place-content": [{
                "place-content": M()
            }],
            "place-items": [{
                "place-items": [...ce(), "baseline"]
            }],
            "place-self": [{
                "place-self": ["auto", ...ce()]
            }],
            p: [{
                p: S()
            }],
            px: [{
                px: S()
            }],
            py: [{
                py: S()
            }],
            ps: [{
                ps: S()
            }],
            pe: [{
                pe: S()
            }],
            pt: [{
                pt: S()
            }],
            pr: [{
                pr: S()
            }],
            pb: [{
                pb: S()
            }],
            pl: [{
                pl: S()
            }],
            m: [{
                m: le()
            }],
            mx: [{
                mx: le()
            }],
            my: [{
                my: le()
            }],
            ms: [{
                ms: le()
            }],
            me: [{
                me: le()
            }],
            mt: [{
                mt: le()
            }],
            mr: [{
                mr: le()
            }],
            mb: [{
                mb: le()
            }],
            ml: [{
                ml: le()
            }],
            "space-x": [{
                "space-x": S()
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": S()
            }],
            "space-y-reverse": ["space-y-reverse"],
            size: [{
                size: be()
            }],
            w: [{
                w: [a, "screen", ...be()]
            }],
            "min-w": [{
                "min-w": [a, "screen", "none", ...be()]
            }],
            "max-w": [{
                "max-w": [a, "screen", "none", "prose", {
                    screen: [i]
                }, ...be()]
            }],
            h: [{
                h: ["screen", "lh", ...be()]
            }],
            "min-h": [{
                "min-h": ["screen", "lh", "none", ...be()]
            }],
            "max-h": [{
                "max-h": ["screen", "lh", ...be()]
            }],
            "font-size": [{
                text: ["base", r, ss, Cr]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: [n, R, Fa]
            }],
            "font-stretch": [{
                "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Ma, N]
            }],
            "font-family": [{
                font: [o_, N, t]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: [s, R, N]
            }],
            "line-clamp": [{
                "line-clamp": [F, "none", R, Fa]
            }],
            leading: [{
                leading: [o, ...S()]
            }],
            "list-image": [{
                "list-image": ["none", R, N]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "list-style-type": [{
                list: ["disc", "decimal", "none", R, N]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "placeholder-color": [{
                placeholder: T()
            }],
            "text-color": [{
                text: T()
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...Qt(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: [F, "from-font", "auto", R, Cr]
            }],
            "text-decoration-color": [{
                decoration: T()
            }],
            "underline-offset": [{
                "underline-offset": [F, "auto", R, N]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: S()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", R, N]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            wrap: [{
                wrap: ["break-word", "anywhere", "normal"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", R, N]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: L()
            }],
            "bg-repeat": [{
                bg: U()
            }],
            "bg-size": [{
                bg: W()
            }],
            "bg-image": [{
                bg: ["none", {
                    linear: [{
                        to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, Zt, R, N],
                    radial: ["", R, N],
                    conic: [Zt, R, N]
                }, a_, s_]
            }],
            "bg-color": [{
                bg: T()
            }],
            "gradient-from-pos": [{
                from: H()
            }],
            "gradient-via-pos": [{
                via: H()
            }],
            "gradient-to-pos": [{
                to: H()
            }],
            "gradient-from": [{
                from: T()
            }],
            "gradient-via": [{
                via: T()
            }],
            "gradient-to": [{
                to: T()
            }],
            rounded: [{
                rounded: G()
            }],
            "rounded-s": [{
                "rounded-s": G()
            }],
            "rounded-e": [{
                "rounded-e": G()
            }],
            "rounded-t": [{
                "rounded-t": G()
            }],
            "rounded-r": [{
                "rounded-r": G()
            }],
            "rounded-b": [{
                "rounded-b": G()
            }],
            "rounded-l": [{
                "rounded-l": G()
            }],
            "rounded-ss": [{
                "rounded-ss": G()
            }],
            "rounded-se": [{
                "rounded-se": G()
            }],
            "rounded-ee": [{
                "rounded-ee": G()
            }],
            "rounded-es": [{
                "rounded-es": G()
            }],
            "rounded-tl": [{
                "rounded-tl": G()
            }],
            "rounded-tr": [{
                "rounded-tr": G()
            }],
            "rounded-br": [{
                "rounded-br": G()
            }],
            "rounded-bl": [{
                "rounded-bl": G()
            }],
            "border-w": [{
                border: Z()
            }],
            "border-w-x": [{
                "border-x": Z()
            }],
            "border-w-y": [{
                "border-y": Z()
            }],
            "border-w-s": [{
                "border-s": Z()
            }],
            "border-w-e": [{
                "border-e": Z()
            }],
            "border-w-t": [{
                "border-t": Z()
            }],
            "border-w-r": [{
                "border-r": Z()
            }],
            "border-w-b": [{
                "border-b": Z()
            }],
            "border-w-l": [{
                "border-l": Z()
            }],
            "divide-x": [{
                "divide-x": Z()
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": Z()
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "border-style": [{
                border: [...Qt(), "hidden", "none"]
            }],
            "divide-style": [{
                divide: [...Qt(), "hidden", "none"]
            }],
            "border-color": [{
                border: T()
            }],
            "border-color-x": [{
                "border-x": T()
            }],
            "border-color-y": [{
                "border-y": T()
            }],
            "border-color-s": [{
                "border-s": T()
            }],
            "border-color-e": [{
                "border-e": T()
            }],
            "border-color-t": [{
                "border-t": T()
            }],
            "border-color-r": [{
                "border-r": T()
            }],
            "border-color-b": [{
                "border-b": T()
            }],
            "border-color-l": [{
                "border-l": T()
            }],
            "divide-color": [{
                divide: T()
            }],
            "outline-style": [{
                outline: [...Qt(), "none", "hidden"]
            }],
            "outline-offset": [{
                "outline-offset": [F, R, N]
            }],
            "outline-w": [{
                outline: ["", F, ss, Cr]
            }],
            "outline-color": [{
                outline: T()
            }],
            shadow: [{
                shadow: ["", "none", c, jo, To]
            }],
            "shadow-color": [{
                shadow: T()
            }],
            "inset-shadow": [{
                "inset-shadow": ["none", f, jo, To]
            }],
            "inset-shadow-color": [{
                "inset-shadow": T()
            }],
            "ring-w": [{
                ring: Z()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: T()
            }],
            "ring-offset-w": [{
                "ring-offset": [F, Cr]
            }],
            "ring-offset-color": [{
                "ring-offset": T()
            }],
            "inset-ring-w": [{
                "inset-ring": Z()
            }],
            "inset-ring-color": [{
                "inset-ring": T()
            }],
            "text-shadow": [{
                "text-shadow": ["none", h, jo, To]
            }],
            "text-shadow-color": [{
                "text-shadow": T()
            }],
            opacity: [{
                opacity: [F, R, N]
            }],
            "mix-blend": [{
                "mix-blend": [...St(), "plus-darker", "plus-lighter"]
            }],
            "bg-blend": [{
                "bg-blend": St()
            }],
            "mask-clip": [{
                "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
            }, "mask-no-clip"],
            "mask-composite": [{
                mask: ["add", "subtract", "intersect", "exclude"]
            }],
            "mask-image-linear-pos": [{
                "mask-linear": [F]
            }],
            "mask-image-linear-from-pos": [{
                "mask-linear-from": re()
            }],
            "mask-image-linear-to-pos": [{
                "mask-linear-to": re()
            }],
            "mask-image-linear-from-color": [{
                "mask-linear-from": T()
            }],
            "mask-image-linear-to-color": [{
                "mask-linear-to": T()
            }],
            "mask-image-t-from-pos": [{
                "mask-t-from": re()
            }],
            "mask-image-t-to-pos": [{
                "mask-t-to": re()
            }],
            "mask-image-t-from-color": [{
                "mask-t-from": T()
            }],
            "mask-image-t-to-color": [{
                "mask-t-to": T()
            }],
            "mask-image-r-from-pos": [{
                "mask-r-from": re()
            }],
            "mask-image-r-to-pos": [{
                "mask-r-to": re()
            }],
            "mask-image-r-from-color": [{
                "mask-r-from": T()
            }],
            "mask-image-r-to-color": [{
                "mask-r-to": T()
            }],
            "mask-image-b-from-pos": [{
                "mask-b-from": re()
            }],
            "mask-image-b-to-pos": [{
                "mask-b-to": re()
            }],
            "mask-image-b-from-color": [{
                "mask-b-from": T()
            }],
            "mask-image-b-to-color": [{
                "mask-b-to": T()
            }],
            "mask-image-l-from-pos": [{
                "mask-l-from": re()
            }],
            "mask-image-l-to-pos": [{
                "mask-l-to": re()
            }],
            "mask-image-l-from-color": [{
                "mask-l-from": T()
            }],
            "mask-image-l-to-color": [{
                "mask-l-to": T()
            }],
            "mask-image-x-from-pos": [{
                "mask-x-from": re()
            }],
            "mask-image-x-to-pos": [{
                "mask-x-to": re()
            }],
            "mask-image-x-from-color": [{
                "mask-x-from": T()
            }],
            "mask-image-x-to-color": [{
                "mask-x-to": T()
            }],
            "mask-image-y-from-pos": [{
                "mask-y-from": re()
            }],
            "mask-image-y-to-pos": [{
                "mask-y-to": re()
            }],
            "mask-image-y-from-color": [{
                "mask-y-from": T()
            }],
            "mask-image-y-to-color": [{
                "mask-y-to": T()
            }],
            "mask-image-radial": [{
                "mask-radial": [R, N]
            }],
            "mask-image-radial-from-pos": [{
                "mask-radial-from": re()
            }],
            "mask-image-radial-to-pos": [{
                "mask-radial-to": re()
            }],
            "mask-image-radial-from-color": [{
                "mask-radial-from": T()
            }],
            "mask-image-radial-to-color": [{
                "mask-radial-to": T()
            }],
            "mask-image-radial-shape": [{
                "mask-radial": ["circle", "ellipse"]
            }],
            "mask-image-radial-size": [{
                "mask-radial": [{
                    closest: ["side", "corner"],
                    farthest: ["side", "corner"]
                }]
            }],
            "mask-image-radial-pos": [{
                "mask-radial-at": _()
            }],
            "mask-image-conic-pos": [{
                "mask-conic": [F]
            }],
            "mask-image-conic-from-pos": [{
                "mask-conic-from": re()
            }],
            "mask-image-conic-to-pos": [{
                "mask-conic-to": re()
            }],
            "mask-image-conic-from-color": [{
                "mask-conic-from": T()
            }],
            "mask-image-conic-to-color": [{
                "mask-conic-to": T()
            }],
            "mask-mode": [{
                mask: ["alpha", "luminance", "match"]
            }],
            "mask-origin": [{
                "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
            }],
            "mask-position": [{
                mask: L()
            }],
            "mask-repeat": [{
                mask: U()
            }],
            "mask-size": [{
                mask: W()
            }],
            "mask-type": [{
                "mask-type": ["alpha", "luminance"]
            }],
            "mask-image": [{
                mask: ["none", R, N]
            }],
            filter: [{
                filter: ["", "none", R, N]
            }],
            blur: [{
                blur: Wc()
            }],
            brightness: [{
                brightness: [F, R, N]
            }],
            contrast: [{
                contrast: [F, R, N]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", g, jo, To]
            }],
            "drop-shadow-color": [{
                "drop-shadow": T()
            }],
            grayscale: [{
                grayscale: ["", F, R, N]
            }],
            "hue-rotate": [{
                "hue-rotate": [F, R, N]
            }],
            invert: [{
                invert: ["", F, R, N]
            }],
            saturate: [{
                saturate: [F, R, N]
            }],
            sepia: [{
                sepia: ["", F, R, N]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none", R, N]
            }],
            "backdrop-blur": [{
                "backdrop-blur": Wc()
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [F, R, N]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [F, R, N]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": ["", F, R, N]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [F, R, N]
            }],
            "backdrop-invert": [{
                "backdrop-invert": ["", F, R, N]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [F, R, N]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [F, R, N]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": ["", F, R, N]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": S()
            }],
            "border-spacing-x": [{
                "border-spacing-x": S()
            }],
            "border-spacing-y": [{
                "border-spacing-y": S()
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", R, N]
            }],
            "transition-behavior": [{
                transition: ["normal", "discrete"]
            }],
            duration: [{
                duration: [F, "initial", R, N]
            }],
            ease: [{
                ease: ["linear", "initial", v, R, N]
            }],
            delay: [{
                delay: [F, R, N]
            }],
            animate: [{
                animate: ["none", p, R, N]
            }],
            backface: [{
                backface: ["hidden", "visible"]
            }],
            perspective: [{
                perspective: [w, R, N]
            }],
            "perspective-origin": [{
                "perspective-origin": k()
            }],
            rotate: [{
                rotate: oo()
            }],
            "rotate-x": [{
                "rotate-x": oo()
            }],
            "rotate-y": [{
                "rotate-y": oo()
            }],
            "rotate-z": [{
                "rotate-z": oo()
            }],
            scale: [{
                scale: io()
            }],
            "scale-x": [{
                "scale-x": io()
            }],
            "scale-y": [{
                "scale-y": io()
            }],
            "scale-z": [{
                "scale-z": io()
            }],
            "scale-3d": ["scale-3d"],
            skew: [{
                skew: ca()
            }],
            "skew-x": [{
                "skew-x": ca()
            }],
            "skew-y": [{
                "skew-y": ca()
            }],
            transform: [{
                transform: [R, N, "", "none", "gpu", "cpu"]
            }],
            "transform-origin": [{
                origin: k()
            }],
            "transform-style": [{
                transform: ["3d", "flat"]
            }],
            translate: [{
                translate: ao()
            }],
            "translate-x": [{
                "translate-x": ao()
            }],
            "translate-y": [{
                "translate-y": ao()
            }],
            "translate-z": [{
                "translate-z": ao()
            }],
            "translate-none": ["translate-none"],
            accent: [{
                accent: T()
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            "caret-color": [{
                caret: T()
            }],
            "color-scheme": [{
                scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", R, N]
            }],
            "field-sizing": [{
                "field-sizing": ["fixed", "content"]
            }],
            "pointer-events": [{
                "pointer-events": ["auto", "none"]
            }],
            resize: [{
                resize: ["none", "", "y", "x"]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": S()
            }],
            "scroll-mx": [{
                "scroll-mx": S()
            }],
            "scroll-my": [{
                "scroll-my": S()
            }],
            "scroll-ms": [{
                "scroll-ms": S()
            }],
            "scroll-me": [{
                "scroll-me": S()
            }],
            "scroll-mt": [{
                "scroll-mt": S()
            }],
            "scroll-mr": [{
                "scroll-mr": S()
            }],
            "scroll-mb": [{
                "scroll-mb": S()
            }],
            "scroll-ml": [{
                "scroll-ml": S()
            }],
            "scroll-p": [{
                "scroll-p": S()
            }],
            "scroll-px": [{
                "scroll-px": S()
            }],
            "scroll-py": [{
                "scroll-py": S()
            }],
            "scroll-ps": [{
                "scroll-ps": S()
            }],
            "scroll-pe": [{
                "scroll-pe": S()
            }],
            "scroll-pt": [{
                "scroll-pt": S()
            }],
            "scroll-pr": [{
                "scroll-pr": S()
            }],
            "scroll-pb": [{
                "scroll-pb": S()
            }],
            "scroll-pl": [{
                "scroll-pl": S()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", R, N]
            }],
            fill: [{
                fill: ["none", ...T()]
            }],
            "stroke-w": [{
                stroke: [F, ss, Cr, Fa]
            }],
            stroke: [{
                stroke: ["none", ...T()]
            }],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            translate: ["translate-x", "translate-y", "translate-none"],
            "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        },
        orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    }
}
  , d_ = Hx(c_);
function ae(...e) {
    return d_(Rm(e))
}
const f_ = ia("relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current", {
    variants: {
        variant: {
            default: "bg-card text-card-foreground",
            destructive: "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function Bt({className: e, variant: t, ...r}) {
    return d.jsx("div", {
        "data-slot": "alert",
        role: "alert",
        className: ae(f_({
            variant: t
        }), e),
        ...r
    })
}
function Vt({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "alert-description",
        className: ae("text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed", e),
        ...t
    })
}
function ff(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function Bm(...e) {
    return t => {
        let r = !1;
        const n = e.map(s => {
            const o = ff(s, t);
            return !r && typeof o == "function" && (r = !0),
            o
        }
        );
        if (r)
            return () => {
                for (let s = 0; s < n.length; s++) {
                    const o = n[s];
                    typeof o == "function" ? o() : ff(e[s], null)
                }
            }
    }
}
function qr(...e) {
    return y.useCallback(Bm(...e), e)
}
function Oi(e) {
    const t = h_(e)
      , r = y.forwardRef( (n, s) => {
        const {children: o, ...i} = n
          , a = y.Children.toArray(o)
          , l = a.find(m_);
        if (l) {
            const u = l.props.children
              , c = a.map(f => f === l ? y.Children.count(u) > 1 ? y.Children.only(null) : y.isValidElement(u) ? u.props.children : null : f);
            return d.jsx(t, {
                ...i,
                ref: s,
                children: y.isValidElement(u) ? y.cloneElement(u, void 0, c) : null
            })
        }
        return d.jsx(t, {
            ...i,
            ref: s,
            children: o
        })
    }
    );
    return r.displayName = `${e}.Slot`,
    r
}
var Vm = Oi("Slot");
function h_(e) {
    const t = y.forwardRef( (r, n) => {
        const {children: s, ...o} = r;
        if (y.isValidElement(s)) {
            const i = v_(s)
              , a = g_(o, s.props);
            return s.type !== y.Fragment && (a.ref = n ? Bm(n, i) : i),
            y.cloneElement(s, a)
        }
        return y.Children.count(s) > 1 ? y.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var p_ = Symbol("radix.slottable");
function m_(e) {
    return y.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === p_
}
function g_(e, t) {
    const r = {
        ...t
    };
    for (const n in t) {
        const s = e[n]
          , o = t[n];
        /^on[A-Z]/.test(n) ? s && o ? r[n] = (...a) => {
            const l = o(...a);
            return s(...a),
            l
        }
        : s && (r[n] = s) : n === "style" ? r[n] = {
            ...s,
            ...o
        } : n === "className" && (r[n] = [s, o].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...r
    }
}
function v_(e) {
    var n, s;
    let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get
      , r = t && "isReactWarning"in t && t.isReactWarning;
    return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get,
    r = t && "isReactWarning"in t && t.isReactWarning,
    r ? e.props.ref : e.props.ref || e.ref)
}
const y_ = ia("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
            outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-4 py-2",
            sm: "h-8 rounded-md px-3 text-xs",
            lg: "h-10 rounded-md px-8",
            icon: "h-9 w-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , Se = y.forwardRef( ({className: e, variant: t, size: r, asChild: n=!1, ...s}, o) => {
    const i = n ? Vm : "button";
    return d.jsx(i, {
        className: ae(y_({
            variant: t,
            size: r,
            className: e
        })),
        ref: o,
        ...s
    })
}
);
Se.displayName = "Button";
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w_ = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , x_ = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, r, n) => n ? n.toUpperCase() : r.toLowerCase())
  , hf = e => {
    const t = x_(e);
    return t.charAt(0).toUpperCase() + t.slice(1)
}
  , Wm = (...e) => e.filter( (t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim()
  , __ = e => {
    for (const t in e)
        if (t.startsWith("aria-") || t === "role" || t === "title")
            return !0
}
;
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var b_ = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k_ = y.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: r=2, absoluteStrokeWidth: n, className: s="", children: o, iconNode: i, ...a}, l) => y.createElement("svg", {
    ref: l,
    ...b_,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: n ? Number(r) * 24 / Number(t) : r,
    className: Wm("lucide", s),
    ...!o && !__(a) && {
        "aria-hidden": "true"
    },
    ...a
}, [...i.map( ([u,c]) => y.createElement(u, c)), ...Array.isArray(o) ? o : [o]]));
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q = (e, t) => {
    const r = y.forwardRef( ({className: n, ...s}, o) => y.createElement(k_, {
        ref: o,
        iconNode: t,
        className: Wm(`lucide-${w_(hf(e))}`, `lucide-${e}`, n),
        ...s
    }));
    return r.displayName = hf(e),
    r
}
;
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E_ = [["path", {
    d: "M8 2v4",
    key: "1cmpym"
}], ["path", {
    d: "M16 2v4",
    key: "4m81vk"
}], ["rect", {
    width: "18",
    height: "18",
    x: "3",
    y: "4",
    rx: "2",
    key: "1hopcy"
}], ["path", {
    d: "M3 10h18",
    key: "8toen8"
}]]
  , S_ = Q("calendar", E_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C_ = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "8",
    y2: "12",
    key: "1pkeuh"
}], ["line", {
    x1: "12",
    x2: "12.01",
    y1: "16",
    y2: "16",
    key: "4dfq90"
}]]
  , T_ = Q("circle-alert", C_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j_ = [["path", {
    d: "M21.801 10A10 10 0 1 1 17 3.335",
    key: "yps3ct"
}], ["path", {
    d: "m9 11 3 3L22 4",
    key: "1pflzl"
}]]
  , P_ = Q("circle-check-big", j_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N_ = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m15 9-6 6",
    key: "1uzhvr"
}], ["path", {
    d: "m9 9 6 6",
    key: "z0biqf"
}]]
  , R_ = Q("circle-x", N_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O_ = [["rect", {
    width: "14",
    height: "14",
    x: "8",
    y: "8",
    rx: "2",
    ry: "2",
    key: "17jyea"
}], ["path", {
    d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
    key: "zix9uf"
}]]
  , Hm = Q("copy", O_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A_ = [["path", {
    d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
    key: "1vdc57"
}], ["path", {
    d: "M5 21h14",
    key: "11awu3"
}]]
  , za = Q("crown", A_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I_ = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
    key: "13o1zl"
}], ["path", {
    d: "M2 12h20",
    key: "9i4pu4"
}]]
  , pf = Q("globe", I_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $_ = [["polyline", {
    points: "22 12 16 12 14 15 10 15 8 12 2 12",
    key: "o97t9d"
}], ["path", {
    d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
    key: "oot6mr"
}]]
  , Ba = Q("inbox", $_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L_ = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "M12 16v-4",
    key: "1dtifu"
}], ["path", {
    d: "M12 8h.01",
    key: "e9boi3"
}]]
  , Tc = Q("info", L_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D_ = [["path", {
    d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
    key: "1s6t7t"
}], ["circle", {
    cx: "16.5",
    cy: "7.5",
    r: ".5",
    fill: "currentColor",
    key: "w0ekpg"
}]]
  , U_ = Q("key-round", D_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M_ = [["path", {
    d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",
    key: "g0fldk"
}], ["path", {
    d: "m21 2-9.6 9.6",
    key: "1j0ho8"
}], ["circle", {
    cx: "7.5",
    cy: "15.5",
    r: "5.5",
    key: "yqb3hr"
}]]
  , Km = Q("key", M_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F_ = [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4",
    key: "fwvmzm"
}]]
  , Ai = Q("lock", F_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z_ = [["path", {
    d: "m10 17 5-5-5-5",
    key: "1bsop3"
}], ["path", {
    d: "M15 12H3",
    key: "6jk70r"
}], ["path", {
    d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
    key: "u53s6r"
}]]
  , Ii = Q("log-in", z_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B_ = [["path", {
    d: "m16 17 5-5-5-5",
    key: "1bji2h"
}], ["path", {
    d: "M21 12H9",
    key: "dn1m92"
}], ["path", {
    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
    key: "1uf3rs"
}]]
  , V_ = Q("log-out", B_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W_ = [["path", {
    d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
    key: "132q7q"
}], ["rect", {
    x: "2",
    y: "4",
    width: "20",
    height: "16",
    rx: "2",
    key: "izxlao"
}]]
  , ru = Q("mail", W_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H_ = [["path", {
    d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
    key: "1miecu"
}]]
  , K_ = Q("paperclip", H_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q_ = [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "M12 5v14",
    key: "s699le"
}]]
  , G_ = Q("plus", q_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J_ = [["path", {
    d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
    key: "v9h5vc"
}], ["path", {
    d: "M21 3v5h-5",
    key: "1q7to0"
}], ["path", {
    d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
    key: "3uifl3"
}], ["path", {
    d: "M8 16H3v5",
    key: "1cv678"
}]]
  , nu = Q("refresh-cw", J_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y_ = [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]
  , su = Q("shield", Y_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q_ = [["path", {
    d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
    key: "1s2grr"
}], ["path", {
    d: "M20 2v4",
    key: "1rf3ol"
}], ["path", {
    d: "M22 4h-4",
    key: "gwowj6"
}], ["circle", {
    cx: "4",
    cy: "20",
    r: "2",
    key: "6kqj1y"
}]]
  , qm = Q("sparkles", Q_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X_ = [["path", {
    d: "M10 11v6",
    key: "nco0om"
}], ["path", {
    d: "M14 11v6",
    key: "outv1u"
}], ["path", {
    d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
    key: "miytrc"
}], ["path", {
    d: "M3 6h18",
    key: "d0wm0j"
}], ["path", {
    d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
    key: "e791ji"
}]]
  , mf = Q("trash-2", X_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z_ = [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["line", {
    x1: "19",
    x2: "19",
    y1: "8",
    y2: "14",
    key: "1bvyxn"
}], ["line", {
    x1: "22",
    x2: "16",
    y1: "11",
    y2: "11",
    key: "1shjgl"
}]]
  , ou = Q("user-plus", Z_);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eb = [["path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
    key: "975kel"
}], ["circle", {
    cx: "12",
    cy: "7",
    r: "4",
    key: "17ys0d"
}]]
  , jc = Q("user", eb);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tb = [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["path", {
    d: "M16 3.128a4 4 0 0 1 0 7.744",
    key: "16gr8j"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}]]
  , gf = Q("users", tb);
/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rb = [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]
  , nb = Q("x", rb);
var iu = function(e, t) {
    return iu = Object.setPrototypeOf || {
        __proto__: []
    }instanceof Array && function(r, n) {
        r.__proto__ = n
    }
    || function(r, n) {
        for (var s in n)
            Object.prototype.hasOwnProperty.call(n, s) && (r[s] = n[s])
    }
    ,
    iu(e, t)
};
function Gm(e, t) {
    if (typeof t != "function" && t !== null)
        throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
    iu(e, t);
    function r() {
        this.constructor = e
    }
    e.prototype = t === null ? Object.create(t) : (r.prototype = t.prototype,
    new r)
}
var $i = function() {
    return $i = Object.assign || function(t) {
        for (var r, n = 1, s = arguments.length; n < s; n++) {
            r = arguments[n];
            for (var o in r)
                Object.prototype.hasOwnProperty.call(r, o) && (t[o] = r[o])
        }
        return t
    }
    ,
    $i.apply(this, arguments)
};
function Hn(e, t) {
    var r = {};
    for (var n in e)
        Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
    if (e != null && typeof Object.getOwnPropertySymbols == "function")
        for (var s = 0, n = Object.getOwnPropertySymbols(e); s < n.length; s++)
            t.indexOf(n[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[s]) && (r[n[s]] = e[n[s]]);
    return r
}
function Jm(e, t, r, n) {
    var s = arguments.length, o = s < 3 ? t : n === null ? n = Object.getOwnPropertyDescriptor(t, r) : n, i;
    if (typeof Reflect == "object" && typeof Reflect.decorate == "function")
        o = Reflect.decorate(e, t, r, n);
    else
        for (var a = e.length - 1; a >= 0; a--)
            (i = e[a]) && (o = (s < 3 ? i(o) : s > 3 ? i(t, r, o) : i(t, r)) || o);
    return s > 3 && o && Object.defineProperty(t, r, o),
    o
}
function Ym(e, t) {
    return function(r, n) {
        t(r, n, e)
    }
}
function Qm(e, t, r, n, s, o) {
    function i(v) {
        if (v !== void 0 && typeof v != "function")
            throw new TypeError("Function expected");
        return v
    }
    for (var a = n.kind, l = a === "getter" ? "get" : a === "setter" ? "set" : "value", u = !t && e ? n.static ? e : e.prototype : null, c = t || (u ? Object.getOwnPropertyDescriptor(u, n.name) : {}), f, h = !1, g = r.length - 1; g >= 0; g--) {
        var x = {};
        for (var w in n)
            x[w] = w === "access" ? {} : n[w];
        for (var w in n.access)
            x.access[w] = n.access[w];
        x.addInitializer = function(v) {
            if (h)
                throw new TypeError("Cannot add initializers after decoration has completed");
            o.push(i(v || null))
        }
        ;
        var b = (0,
        r[g])(a === "accessor" ? {
            get: c.get,
            set: c.set
        } : c[l], x);
        if (a === "accessor") {
            if (b === void 0)
                continue;
            if (b === null || typeof b != "object")
                throw new TypeError("Object expected");
            (f = i(b.get)) && (c.get = f),
            (f = i(b.set)) && (c.set = f),
            (f = i(b.init)) && s.unshift(f)
        } else
            (f = i(b)) && (a === "field" ? s.unshift(f) : c[l] = f)
    }
    u && Object.defineProperty(u, n.name, c),
    h = !0
}
function Xm(e, t, r) {
    for (var n = arguments.length > 2, s = 0; s < t.length; s++)
        r = n ? t[s].call(e, r) : t[s].call(e);
    return n ? r : void 0
}
function Zm(e) {
    return typeof e == "symbol" ? e : "".concat(e)
}
function eg(e, t, r) {
    return typeof t == "symbol" && (t = t.description ? "[".concat(t.description, "]") : ""),
    Object.defineProperty(e, "name", {
        configurable: !0,
        value: r ? "".concat(r, " ", t) : t
    })
}
function tg(e, t) {
    if (typeof Reflect == "object" && typeof Reflect.metadata == "function")
        return Reflect.metadata(e, t)
}
function A(e, t, r, n) {
    function s(o) {
        return o instanceof r ? o : new r(function(i) {
            i(o)
        }
        )
    }
    return new (r || (r = Promise))(function(o, i) {
        function a(c) {
            try {
                u(n.next(c))
            } catch (f) {
                i(f)
            }
        }
        function l(c) {
            try {
                u(n.throw(c))
            } catch (f) {
                i(f)
            }
        }
        function u(c) {
            c.done ? o(c.value) : s(c.value).then(a, l)
        }
        u((n = n.apply(e, t || [])).next())
    }
    )
}
function rg(e, t) {
    var r = {
        label: 0,
        sent: function() {
            if (o[0] & 1)
                throw o[1];
            return o[1]
        },
        trys: [],
        ops: []
    }, n, s, o, i = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
    return i.next = a(0),
    i.throw = a(1),
    i.return = a(2),
    typeof Symbol == "function" && (i[Symbol.iterator] = function() {
        return this
    }
    ),
    i;
    function a(u) {
        return function(c) {
            return l([u, c])
        }
    }
    function l(u) {
        if (n)
            throw new TypeError("Generator is already executing.");
        for (; i && (i = 0,
        u[0] && (r = 0)),
        r; )
            try {
                if (n = 1,
                s && (o = u[0] & 2 ? s.return : u[0] ? s.throw || ((o = s.return) && o.call(s),
                0) : s.next) && !(o = o.call(s, u[1])).done)
                    return o;
                switch (s = 0,
                o && (u = [u[0] & 2, o.value]),
                u[0]) {
                case 0:
                case 1:
                    o = u;
                    break;
                case 4:
                    return r.label++,
                    {
                        value: u[1],
                        done: !1
                    };
                case 5:
                    r.label++,
                    s = u[1],
                    u = [0];
                    continue;
                case 7:
                    u = r.ops.pop(),
                    r.trys.pop();
                    continue;
                default:
                    if (o = r.trys,
                    !(o = o.length > 0 && o[o.length - 1]) && (u[0] === 6 || u[0] === 2)) {
                        r = 0;
                        continue
                    }
                    if (u[0] === 3 && (!o || u[1] > o[0] && u[1] < o[3])) {
                        r.label = u[1];
                        break
                    }
                    if (u[0] === 6 && r.label < o[1]) {
                        r.label = o[1],
                        o = u;
                        break
                    }
                    if (o && r.label < o[2]) {
                        r.label = o[2],
                        r.ops.push(u);
                        break
                    }
                    o[2] && r.ops.pop(),
                    r.trys.pop();
                    continue
                }
                u = t.call(e, r)
            } catch (c) {
                u = [6, c],
                s = 0
            } finally {
                n = o = 0
            }
        if (u[0] & 5)
            throw u[1];
        return {
            value: u[0] ? u[1] : void 0,
            done: !0
        }
    }
}
var aa = Object.create ? function(e, t, r, n) {
    n === void 0 && (n = r);
    var s = Object.getOwnPropertyDescriptor(t, r);
    (!s || ("get"in s ? !t.__esModule : s.writable || s.configurable)) && (s = {
        enumerable: !0,
        get: function() {
            return t[r]
        }
    }),
    Object.defineProperty(e, n, s)
}
: function(e, t, r, n) {
    n === void 0 && (n = r),
    e[n] = t[r]
}
;
function ng(e, t) {
    for (var r in e)
        r !== "default" && !Object.prototype.hasOwnProperty.call(t, r) && aa(t, e, r)
}
function Li(e) {
    var t = typeof Symbol == "function" && Symbol.iterator
      , r = t && e[t]
      , n = 0;
    if (r)
        return r.call(e);
    if (e && typeof e.length == "number")
        return {
            next: function() {
                return e && n >= e.length && (e = void 0),
                {
                    value: e && e[n++],
                    done: !e
                }
            }
        };
    throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
function Pc(e, t) {
    var r = typeof Symbol == "function" && e[Symbol.iterator];
    if (!r)
        return e;
    var n = r.call(e), s, o = [], i;
    try {
        for (; (t === void 0 || t-- > 0) && !(s = n.next()).done; )
            o.push(s.value)
    } catch (a) {
        i = {
            error: a
        }
    } finally {
        try {
            s && !s.done && (r = n.return) && r.call(n)
        } finally {
            if (i)
                throw i.error
        }
    }
    return o
}
function sg() {
    for (var e = [], t = 0; t < arguments.length; t++)
        e = e.concat(Pc(arguments[t]));
    return e
}
function og() {
    for (var e = 0, t = 0, r = arguments.length; t < r; t++)
        e += arguments[t].length;
    for (var n = Array(e), s = 0, t = 0; t < r; t++)
        for (var o = arguments[t], i = 0, a = o.length; i < a; i++,
        s++)
            n[s] = o[i];
    return n
}
function ig(e, t, r) {
    if (r || arguments.length === 2)
        for (var n = 0, s = t.length, o; n < s; n++)
            (o || !(n in t)) && (o || (o = Array.prototype.slice.call(t, 0, n)),
            o[n] = t[n]);
    return e.concat(o || Array.prototype.slice.call(t))
}
function $n(e) {
    return this instanceof $n ? (this.v = e,
    this) : new $n(e)
}
function ag(e, t, r) {
    if (!Symbol.asyncIterator)
        throw new TypeError("Symbol.asyncIterator is not defined.");
    var n = r.apply(e, t || []), s, o = [];
    return s = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype),
    a("next"),
    a("throw"),
    a("return", i),
    s[Symbol.asyncIterator] = function() {
        return this
    }
    ,
    s;
    function i(g) {
        return function(x) {
            return Promise.resolve(x).then(g, f)
        }
    }
    function a(g, x) {
        n[g] && (s[g] = function(w) {
            return new Promise(function(b, v) {
                o.push([g, w, b, v]) > 1 || l(g, w)
            }
            )
        }
        ,
        x && (s[g] = x(s[g])))
    }
    function l(g, x) {
        try {
            u(n[g](x))
        } catch (w) {
            h(o[0][3], w)
        }
    }
    function u(g) {
        g.value instanceof $n ? Promise.resolve(g.value.v).then(c, f) : h(o[0][2], g)
    }
    function c(g) {
        l("next", g)
    }
    function f(g) {
        l("throw", g)
    }
    function h(g, x) {
        g(x),
        o.shift(),
        o.length && l(o[0][0], o[0][1])
    }
}
function lg(e) {
    var t, r;
    return t = {},
    n("next"),
    n("throw", function(s) {
        throw s
    }),
    n("return"),
    t[Symbol.iterator] = function() {
        return this
    }
    ,
    t;
    function n(s, o) {
        t[s] = e[s] ? function(i) {
            return (r = !r) ? {
                value: $n(e[s](i)),
                done: !1
            } : o ? o(i) : i
        }
        : o
    }
}
function ug(e) {
    if (!Symbol.asyncIterator)
        throw new TypeError("Symbol.asyncIterator is not defined.");
    var t = e[Symbol.asyncIterator], r;
    return t ? t.call(e) : (e = typeof Li == "function" ? Li(e) : e[Symbol.iterator](),
    r = {},
    n("next"),
    n("throw"),
    n("return"),
    r[Symbol.asyncIterator] = function() {
        return this
    }
    ,
    r);
    function n(o) {
        r[o] = e[o] && function(i) {
            return new Promise(function(a, l) {
                i = e[o](i),
                s(a, l, i.done, i.value)
            }
            )
        }
    }
    function s(o, i, a, l) {
        Promise.resolve(l).then(function(u) {
            o({
                value: u,
                done: a
            })
        }, i)
    }
}
function cg(e, t) {
    return Object.defineProperty ? Object.defineProperty(e, "raw", {
        value: t
    }) : e.raw = t,
    e
}
var sb = Object.create ? function(e, t) {
    Object.defineProperty(e, "default", {
        enumerable: !0,
        value: t
    })
}
: function(e, t) {
    e.default = t
}
  , au = function(e) {
    return au = Object.getOwnPropertyNames || function(t) {
        var r = [];
        for (var n in t)
            Object.prototype.hasOwnProperty.call(t, n) && (r[r.length] = n);
        return r
    }
    ,
    au(e)
};
function dg(e) {
    if (e && e.__esModule)
        return e;
    var t = {};
    if (e != null)
        for (var r = au(e), n = 0; n < r.length; n++)
            r[n] !== "default" && aa(t, e, r[n]);
    return sb(t, e),
    t
}
function fg(e) {
    return e && e.__esModule ? e : {
        default: e
    }
}
function hg(e, t, r, n) {
    if (r === "a" && !n)
        throw new TypeError("Private accessor was defined without a getter");
    if (typeof t == "function" ? e !== t || !n : !t.has(e))
        throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return r === "m" ? n : r === "a" ? n.call(e) : n ? n.value : t.get(e)
}
function pg(e, t, r, n, s) {
    if (n === "m")
        throw new TypeError("Private method is not writable");
    if (n === "a" && !s)
        throw new TypeError("Private accessor was defined without a setter");
    if (typeof t == "function" ? e !== t || !s : !t.has(e))
        throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return n === "a" ? s.call(e, r) : s ? s.value = r : t.set(e, r),
    r
}
function mg(e, t) {
    if (t === null || typeof t != "object" && typeof t != "function")
        throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof e == "function" ? t === e : e.has(t)
}
function gg(e, t, r) {
    if (t != null) {
        if (typeof t != "object" && typeof t != "function")
            throw new TypeError("Object expected.");
        var n, s;
        if (r) {
            if (!Symbol.asyncDispose)
                throw new TypeError("Symbol.asyncDispose is not defined.");
            n = t[Symbol.asyncDispose]
        }
        if (n === void 0) {
            if (!Symbol.dispose)
                throw new TypeError("Symbol.dispose is not defined.");
            n = t[Symbol.dispose],
            r && (s = n)
        }
        if (typeof n != "function")
            throw new TypeError("Object not disposable.");
        s && (n = function() {
            try {
                s.call(this)
            } catch (o) {
                return Promise.reject(o)
            }
        }
        ),
        e.stack.push({
            value: t,
            dispose: n,
            async: r
        })
    } else
        r && e.stack.push({
            async: !0
        });
    return t
}
var ob = typeof SuppressedError == "function" ? SuppressedError : function(e, t, r) {
    var n = new Error(r);
    return n.name = "SuppressedError",
    n.error = e,
    n.suppressed = t,
    n
}
;
function vg(e) {
    function t(o) {
        e.error = e.hasError ? new ob(o,e.error,"An error was suppressed during disposal.") : o,
        e.hasError = !0
    }
    var r, n = 0;
    function s() {
        for (; r = e.stack.pop(); )
            try {
                if (!r.async && n === 1)
                    return n = 0,
                    e.stack.push(r),
                    Promise.resolve().then(s);
                if (r.dispose) {
                    var o = r.dispose.call(r.value);
                    if (r.async)
                        return n |= 2,
                        Promise.resolve(o).then(s, function(i) {
                            return t(i),
                            s()
                        })
                } else
                    n |= 1
            } catch (i) {
                t(i)
            }
        if (n === 1)
            return e.hasError ? Promise.reject(e.error) : Promise.resolve();
        if (e.hasError)
            throw e.error
    }
    return s()
}
function yg(e, t) {
    return typeof e == "string" && /^\.\.?\//.test(e) ? e.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(r, n, s, o, i) {
        return n ? t ? ".jsx" : ".js" : s && (!o || !i) ? r : s + o + "." + i.toLowerCase() + "js"
    }) : e
}
const ib = {
    __extends: Gm,
    __assign: $i,
    __rest: Hn,
    __decorate: Jm,
    __param: Ym,
    __esDecorate: Qm,
    __runInitializers: Xm,
    __propKey: Zm,
    __setFunctionName: eg,
    __metadata: tg,
    __awaiter: A,
    __generator: rg,
    __createBinding: aa,
    __exportStar: ng,
    __values: Li,
    __read: Pc,
    __spread: sg,
    __spreadArrays: og,
    __spreadArray: ig,
    __await: $n,
    __asyncGenerator: ag,
    __asyncDelegator: lg,
    __asyncValues: ug,
    __makeTemplateObject: cg,
    __importStar: dg,
    __importDefault: fg,
    __classPrivateFieldGet: hg,
    __classPrivateFieldSet: pg,
    __classPrivateFieldIn: mg,
    __addDisposableResource: gg,
    __disposeResources: vg,
    __rewriteRelativeImportExtension: yg
}
  , ab = Object.freeze(Object.defineProperty({
    __proto__: null,
    __addDisposableResource: gg,
    get __assign() {
        return $i
    },
    __asyncDelegator: lg,
    __asyncGenerator: ag,
    __asyncValues: ug,
    __await: $n,
    __awaiter: A,
    __classPrivateFieldGet: hg,
    __classPrivateFieldIn: mg,
    __classPrivateFieldSet: pg,
    __createBinding: aa,
    __decorate: Jm,
    __disposeResources: vg,
    __esDecorate: Qm,
    __exportStar: ng,
    __extends: Gm,
    __generator: rg,
    __importDefault: fg,
    __importStar: dg,
    __makeTemplateObject: cg,
    __metadata: tg,
    __param: Ym,
    __propKey: Zm,
    __read: Pc,
    __rest: Hn,
    __rewriteRelativeImportExtension: yg,
    __runInitializers: Xm,
    __setFunctionName: eg,
    __spread: sg,
    __spreadArray: ig,
    __spreadArrays: og,
    __values: Li,
    default: ib
}, Symbol.toStringTag, {
    value: "Module"
}))
  , lb = "modulepreload"
  , ub = function(e) {
    return "https://miaoda-op-sourcecode.s3.us-west-2.amazonaws.com/source_code/projects/conv-8ultkm07nu9s_1768105369739/" + e
}
  , vf = {}
  , Kn = function(t, r, n) {
    let s = Promise.resolve();
    if (r && r.length > 0) {
        document.getElementsByTagName("link");
        const i = document.querySelector("meta[property=csp-nonce]")
          , a = (i == null ? void 0 : i.nonce) || (i == null ? void 0 : i.getAttribute("nonce"));
        s = Promise.allSettled(r.map(l => {
            if (l = ub(l),
            l in vf)
                return;
            vf[l] = !0;
            const u = l.endsWith(".css")
              , c = u ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${l}"]${c}`))
                return;
            const f = document.createElement("link");
            if (f.rel = u ? "stylesheet" : lb,
            u || (f.as = "script"),
            f.crossOrigin = "",
            f.href = l,
            a && f.setAttribute("nonce", a),
            document.head.appendChild(f),
            u)
                return new Promise( (h, g) => {
                    f.addEventListener("load", h),
                    f.addEventListener("error", () => g(new Error(`Unable to preload CSS for ${l}`)))
                }
                )
        }
        ))
    }
    function o(i) {
        const a = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (a.payload = i,
        window.dispatchEvent(a),
        !a.defaultPrevented)
            throw i
    }
    return s.then(i => {
        for (const a of i || [])
            a.status === "rejected" && o(a.reason);
        return t().catch(o)
    }
    )
}
  , cb = e => {
    let t;
    return e ? t = e : typeof fetch > "u" ? t = (...r) => Kn(async () => {
        const {default: n} = await Promise.resolve().then( () => Qr);
        return {
            default: n
        }
    }
    , []).then( ({default: n}) => n(...r)) : t = fetch,
    (...r) => t(...r)
}
;
class Nc extends Error {
    constructor(t, r="FunctionsError", n) {
        super(t),
        this.name = r,
        this.context = n
    }
}
class yf extends Nc {
    constructor(t) {
        super("Failed to send a request to the Edge Function", "FunctionsFetchError", t)
    }
}
class wf extends Nc {
    constructor(t) {
        super("Relay Error invoking the Edge Function", "FunctionsRelayError", t)
    }
}
class xf extends Nc {
    constructor(t) {
        super("Edge Function returned a non-2xx status code", "FunctionsHttpError", t)
    }
}
var lu;
(function(e) {
    e.Any = "any",
    e.ApNortheast1 = "ap-northeast-1",
    e.ApNortheast2 = "ap-northeast-2",
    e.ApSouth1 = "ap-south-1",
    e.ApSoutheast1 = "ap-southeast-1",
    e.ApSoutheast2 = "ap-southeast-2",
    e.CaCentral1 = "ca-central-1",
    e.EuCentral1 = "eu-central-1",
    e.EuWest1 = "eu-west-1",
    e.EuWest2 = "eu-west-2",
    e.EuWest3 = "eu-west-3",
    e.SaEast1 = "sa-east-1",
    e.UsEast1 = "us-east-1",
    e.UsWest1 = "us-west-1",
    e.UsWest2 = "us-west-2"
}
)(lu || (lu = {}));
class db {
    constructor(t, {headers: r={}, customFetch: n, region: s=lu.Any}={}) {
        this.url = t,
        this.headers = r,
        this.region = s,
        this.fetch = cb(n)
    }
    setAuth(t) {
        this.headers.Authorization = `Bearer ${t}`
    }
    invoke(t) {
        return A(this, arguments, void 0, function*(r, n={}) {
            var s;
            try {
                const {headers: o, method: i, body: a, signal: l} = n;
                let u = {}
                  , {region: c} = n;
                c || (c = this.region);
                const f = new URL(`${this.url}/${r}`);
                c && c !== "any" && (u["x-region"] = c,
                f.searchParams.set("forceFunctionRegion", c));
                let h;
                a && (o && !Object.prototype.hasOwnProperty.call(o, "Content-Type") || !o) ? typeof Blob < "u" && a instanceof Blob || a instanceof ArrayBuffer ? (u["Content-Type"] = "application/octet-stream",
                h = a) : typeof a == "string" ? (u["Content-Type"] = "text/plain",
                h = a) : typeof FormData < "u" && a instanceof FormData ? h = a : (u["Content-Type"] = "application/json",
                h = JSON.stringify(a)) : h = a;
                const g = yield this.fetch(f.toString(), {
                    method: i || "POST",
                    headers: Object.assign(Object.assign(Object.assign({}, u), this.headers), o),
                    body: h,
                    signal: l
                }).catch(v => {
                    throw v.name === "AbortError" ? v : new yf(v)
                }
                )
                  , x = g.headers.get("x-relay-error");
                if (x && x === "true")
                    throw new wf(g);
                if (!g.ok)
                    throw new xf(g);
                let w = ((s = g.headers.get("Content-Type")) !== null && s !== void 0 ? s : "text/plain").split(";")[0].trim(), b;
                return w === "application/json" ? b = yield g.json() : w === "application/octet-stream" || w === "application/pdf" ? b = yield g.blob() : w === "text/event-stream" ? b = g : w === "multipart/form-data" ? b = yield g.formData() : b = yield g.text(),
                {
                    data: b,
                    error: null,
                    response: g
                }
            } catch (o) {
                return o instanceof Error && o.name === "AbortError" ? {
                    data: null,
                    error: new yf(o)
                } : {
                    data: null,
                    error: o,
                    response: o instanceof xf || o instanceof wf ? o.context : void 0
                }
            }
        })
    }
}
var De = {};
const qn = rh(ab);
var Po = {}
  , No = {}
  , Ro = {}
  , Oo = {}
  , Ao = {}
  , fb = function() {
    if (typeof self < "u")
        return self;
    if (typeof window < "u")
        return window;
    if (typeof global < "u")
        return global;
    throw new Error("unable to locate global object")
}
  , Ln = fb();
const hb = Ln.fetch
  , wg = Ln.fetch.bind(Ln)
  , xg = Ln.Headers
  , pb = Ln.Request
  , mb = Ln.Response
  , Qr = Object.freeze(Object.defineProperty({
    __proto__: null,
    Headers: xg,
    Request: pb,
    Response: mb,
    default: wg,
    fetch: hb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , gb = rh(Qr);
var Io = {}, _f;
function _g() {
    if (_f)
        return Io;
    _f = 1,
    Object.defineProperty(Io, "__esModule", {
        value: !0
    });
    class e extends Error {
        constructor(r) {
            super(r.message),
            this.name = "PostgrestError",
            this.details = r.details,
            this.hint = r.hint,
            this.code = r.code
        }
    }
    return Io.default = e,
    Io
}
var bf;
function bg() {
    if (bf)
        return Ao;
    bf = 1,
    Object.defineProperty(Ao, "__esModule", {
        value: !0
    });
    const e = qn
      , t = e.__importDefault(gb)
      , r = e.__importDefault(_g());
    class n {
        constructor(o) {
            var i, a;
            this.shouldThrowOnError = !1,
            this.method = o.method,
            this.url = o.url,
            this.headers = new Headers(o.headers),
            this.schema = o.schema,
            this.body = o.body,
            this.shouldThrowOnError = (i = o.shouldThrowOnError) !== null && i !== void 0 ? i : !1,
            this.signal = o.signal,
            this.isMaybeSingle = (a = o.isMaybeSingle) !== null && a !== void 0 ? a : !1,
            o.fetch ? this.fetch = o.fetch : typeof fetch > "u" ? this.fetch = t.default : this.fetch = fetch
        }
        throwOnError() {
            return this.shouldThrowOnError = !0,
            this
        }
        setHeader(o, i) {
            return this.headers = new Headers(this.headers),
            this.headers.set(o, i),
            this
        }
        then(o, i) {
            this.schema === void 0 || (["GET", "HEAD"].includes(this.method) ? this.headers.set("Accept-Profile", this.schema) : this.headers.set("Content-Profile", this.schema)),
            this.method !== "GET" && this.method !== "HEAD" && this.headers.set("Content-Type", "application/json");
            const a = this.fetch;
            let l = a(this.url.toString(), {
                method: this.method,
                headers: this.headers,
                body: JSON.stringify(this.body),
                signal: this.signal
            }).then(async u => {
                var c, f, h, g;
                let x = null
                  , w = null
                  , b = null
                  , v = u.status
                  , p = u.statusText;
                if (u.ok) {
                    if (this.method !== "HEAD") {
                        const E = await u.text();
                        E === "" || (this.headers.get("Accept") === "text/csv" || this.headers.get("Accept") && (!((c = this.headers.get("Accept")) === null || c === void 0) && c.includes("application/vnd.pgrst.plan+text")) ? w = E : w = JSON.parse(E))
                    }
                    const _ = (f = this.headers.get("Prefer")) === null || f === void 0 ? void 0 : f.match(/count=(exact|planned|estimated)/)
                      , k = (h = u.headers.get("content-range")) === null || h === void 0 ? void 0 : h.split("/");
                    _ && k && k.length > 1 && (b = parseInt(k[1])),
                    this.isMaybeSingle && this.method === "GET" && Array.isArray(w) && (w.length > 1 ? (x = {
                        code: "PGRST116",
                        details: `Results contain ${w.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                        hint: null,
                        message: "JSON object requested, multiple (or no) rows returned"
                    },
                    w = null,
                    b = null,
                    v = 406,
                    p = "Not Acceptable") : w.length === 1 ? w = w[0] : w = null)
                } else {
                    const _ = await u.text();
                    try {
                        x = JSON.parse(_),
                        Array.isArray(x) && u.status === 404 && (w = [],
                        x = null,
                        v = 200,
                        p = "OK")
                    } catch {
                        u.status === 404 && _ === "" ? (v = 204,
                        p = "No Content") : x = {
                            message: _
                        }
                    }
                    if (x && this.isMaybeSingle && (!((g = x == null ? void 0 : x.details) === null || g === void 0) && g.includes("0 rows")) && (x = null,
                    v = 200,
                    p = "OK"),
                    x && this.shouldThrowOnError)
                        throw new r.default(x)
                }
                return {
                    error: x,
                    data: w,
                    count: b,
                    status: v,
                    statusText: p
                }
            }
            );
            return this.shouldThrowOnError || (l = l.catch(u => {
                var c, f, h;
                return {
                    error: {
                        message: `${(c = u == null ? void 0 : u.name) !== null && c !== void 0 ? c : "FetchError"}: ${u == null ? void 0 : u.message}`,
                        details: `${(f = u == null ? void 0 : u.stack) !== null && f !== void 0 ? f : ""}`,
                        hint: "",
                        code: `${(h = u == null ? void 0 : u.code) !== null && h !== void 0 ? h : ""}`
                    },
                    data: null,
                    count: null,
                    status: 0,
                    statusText: ""
                }
            }
            )),
            l.then(o, i)
        }
        returns() {
            return this
        }
        overrideTypes() {
            return this
        }
    }
    return Ao.default = n,
    Ao
}
var kf;
function kg() {
    if (kf)
        return Oo;
    kf = 1,
    Object.defineProperty(Oo, "__esModule", {
        value: !0
    });
    const t = qn.__importDefault(bg());
    class r extends t.default {
        select(s) {
            let o = !1;
            const i = (s ?? "*").split("").map(a => /\s/.test(a) && !o ? "" : (a === '"' && (o = !o),
            a)).join("");
            return this.url.searchParams.set("select", i),
            this.headers.append("Prefer", "return=representation"),
            this
        }
        order(s, {ascending: o=!0, nullsFirst: i, foreignTable: a, referencedTable: l=a}={}) {
            const u = l ? `${l}.order` : "order"
              , c = this.url.searchParams.get(u);
            return this.url.searchParams.set(u, `${c ? `${c},` : ""}${s}.${o ? "asc" : "desc"}${i === void 0 ? "" : i ? ".nullsfirst" : ".nullslast"}`),
            this
        }
        limit(s, {foreignTable: o, referencedTable: i=o}={}) {
            const a = typeof i > "u" ? "limit" : `${i}.limit`;
            return this.url.searchParams.set(a, `${s}`),
            this
        }
        range(s, o, {foreignTable: i, referencedTable: a=i}={}) {
            const l = typeof a > "u" ? "offset" : `${a}.offset`
              , u = typeof a > "u" ? "limit" : `${a}.limit`;
            return this.url.searchParams.set(l, `${s}`),
            this.url.searchParams.set(u, `${o - s + 1}`),
            this
        }
        abortSignal(s) {
            return this.signal = s,
            this
        }
        single() {
            return this.headers.set("Accept", "application/vnd.pgrst.object+json"),
            this
        }
        maybeSingle() {
            return this.method === "GET" ? this.headers.set("Accept", "application/json") : this.headers.set("Accept", "application/vnd.pgrst.object+json"),
            this.isMaybeSingle = !0,
            this
        }
        csv() {
            return this.headers.set("Accept", "text/csv"),
            this
        }
        geojson() {
            return this.headers.set("Accept", "application/geo+json"),
            this
        }
        explain({analyze: s=!1, verbose: o=!1, settings: i=!1, buffers: a=!1, wal: l=!1, format: u="text"}={}) {
            var c;
            const f = [s ? "analyze" : null, o ? "verbose" : null, i ? "settings" : null, a ? "buffers" : null, l ? "wal" : null].filter(Boolean).join("|")
              , h = (c = this.headers.get("Accept")) !== null && c !== void 0 ? c : "application/json";
            return this.headers.set("Accept", `application/vnd.pgrst.plan+${u}; for="${h}"; options=${f};`),
            u === "json" ? this : this
        }
        rollback() {
            return this.headers.append("Prefer", "tx=rollback"),
            this
        }
        returns() {
            return this
        }
        maxAffected(s) {
            return this.headers.append("Prefer", "handling=strict"),
            this.headers.append("Prefer", `max-affected=${s}`),
            this
        }
    }
    return Oo.default = r,
    Oo
}
var Ef;
function Rc() {
    if (Ef)
        return Ro;
    Ef = 1,
    Object.defineProperty(Ro, "__esModule", {
        value: !0
    });
    const t = qn.__importDefault(kg());
    class r extends t.default {
        eq(s, o) {
            return this.url.searchParams.append(s, `eq.${o}`),
            this
        }
        neq(s, o) {
            return this.url.searchParams.append(s, `neq.${o}`),
            this
        }
        gt(s, o) {
            return this.url.searchParams.append(s, `gt.${o}`),
            this
        }
        gte(s, o) {
            return this.url.searchParams.append(s, `gte.${o}`),
            this
        }
        lt(s, o) {
            return this.url.searchParams.append(s, `lt.${o}`),
            this
        }
        lte(s, o) {
            return this.url.searchParams.append(s, `lte.${o}`),
            this
        }
        like(s, o) {
            return this.url.searchParams.append(s, `like.${o}`),
            this
        }
        likeAllOf(s, o) {
            return this.url.searchParams.append(s, `like(all).{${o.join(",")}}`),
            this
        }
        likeAnyOf(s, o) {
            return this.url.searchParams.append(s, `like(any).{${o.join(",")}}`),
            this
        }
        ilike(s, o) {
            return this.url.searchParams.append(s, `ilike.${o}`),
            this
        }
        ilikeAllOf(s, o) {
            return this.url.searchParams.append(s, `ilike(all).{${o.join(",")}}`),
            this
        }
        ilikeAnyOf(s, o) {
            return this.url.searchParams.append(s, `ilike(any).{${o.join(",")}}`),
            this
        }
        is(s, o) {
            return this.url.searchParams.append(s, `is.${o}`),
            this
        }
        in(s, o) {
            const i = Array.from(new Set(o)).map(a => typeof a == "string" && new RegExp("[,()]").test(a) ? `"${a}"` : `${a}`).join(",");
            return this.url.searchParams.append(s, `in.(${i})`),
            this
        }
        contains(s, o) {
            return typeof o == "string" ? this.url.searchParams.append(s, `cs.${o}`) : Array.isArray(o) ? this.url.searchParams.append(s, `cs.{${o.join(",")}}`) : this.url.searchParams.append(s, `cs.${JSON.stringify(o)}`),
            this
        }
        containedBy(s, o) {
            return typeof o == "string" ? this.url.searchParams.append(s, `cd.${o}`) : Array.isArray(o) ? this.url.searchParams.append(s, `cd.{${o.join(",")}}`) : this.url.searchParams.append(s, `cd.${JSON.stringify(o)}`),
            this
        }
        rangeGt(s, o) {
            return this.url.searchParams.append(s, `sr.${o}`),
            this
        }
        rangeGte(s, o) {
            return this.url.searchParams.append(s, `nxl.${o}`),
            this
        }
        rangeLt(s, o) {
            return this.url.searchParams.append(s, `sl.${o}`),
            this
        }
        rangeLte(s, o) {
            return this.url.searchParams.append(s, `nxr.${o}`),
            this
        }
        rangeAdjacent(s, o) {
            return this.url.searchParams.append(s, `adj.${o}`),
            this
        }
        overlaps(s, o) {
            return typeof o == "string" ? this.url.searchParams.append(s, `ov.${o}`) : this.url.searchParams.append(s, `ov.{${o.join(",")}}`),
            this
        }
        textSearch(s, o, {config: i, type: a}={}) {
            let l = "";
            a === "plain" ? l = "pl" : a === "phrase" ? l = "ph" : a === "websearch" && (l = "w");
            const u = i === void 0 ? "" : `(${i})`;
            return this.url.searchParams.append(s, `${l}fts${u}.${o}`),
            this
        }
        match(s) {
            return Object.entries(s).forEach( ([o,i]) => {
                this.url.searchParams.append(o, `eq.${i}`)
            }
            ),
            this
        }
        not(s, o, i) {
            return this.url.searchParams.append(s, `not.${o}.${i}`),
            this
        }
        or(s, {foreignTable: o, referencedTable: i=o}={}) {
            const a = i ? `${i}.or` : "or";
            return this.url.searchParams.append(a, `(${s})`),
            this
        }
        filter(s, o, i) {
            return this.url.searchParams.append(s, `${o}.${i}`),
            this
        }
    }
    return Ro.default = r,
    Ro
}
var Sf;
function Eg() {
    if (Sf)
        return No;
    Sf = 1,
    Object.defineProperty(No, "__esModule", {
        value: !0
    });
    const t = qn.__importDefault(Rc());
    class r {
        constructor(s, {headers: o={}, schema: i, fetch: a}) {
            this.url = s,
            this.headers = new Headers(o),
            this.schema = i,
            this.fetch = a
        }
        select(s, o) {
            const {head: i=!1, count: a} = o ?? {}
              , l = i ? "HEAD" : "GET";
            let u = !1;
            const c = (s ?? "*").split("").map(f => /\s/.test(f) && !u ? "" : (f === '"' && (u = !u),
            f)).join("");
            return this.url.searchParams.set("select", c),
            a && this.headers.append("Prefer", `count=${a}`),
            new t.default({
                method: l,
                url: this.url,
                headers: this.headers,
                schema: this.schema,
                fetch: this.fetch
            })
        }
        insert(s, {count: o, defaultToNull: i=!0}={}) {
            var a;
            const l = "POST";
            if (o && this.headers.append("Prefer", `count=${o}`),
            i || this.headers.append("Prefer", "missing=default"),
            Array.isArray(s)) {
                const u = s.reduce( (c, f) => c.concat(Object.keys(f)), []);
                if (u.length > 0) {
                    const c = [...new Set(u)].map(f => `"${f}"`);
                    this.url.searchParams.set("columns", c.join(","))
                }
            }
            return new t.default({
                method: l,
                url: this.url,
                headers: this.headers,
                schema: this.schema,
                body: s,
                fetch: (a = this.fetch) !== null && a !== void 0 ? a : fetch
            })
        }
        upsert(s, {onConflict: o, ignoreDuplicates: i=!1, count: a, defaultToNull: l=!0}={}) {
            var u;
            const c = "POST";
            if (this.headers.append("Prefer", `resolution=${i ? "ignore" : "merge"}-duplicates`),
            o !== void 0 && this.url.searchParams.set("on_conflict", o),
            a && this.headers.append("Prefer", `count=${a}`),
            l || this.headers.append("Prefer", "missing=default"),
            Array.isArray(s)) {
                const f = s.reduce( (h, g) => h.concat(Object.keys(g)), []);
                if (f.length > 0) {
                    const h = [...new Set(f)].map(g => `"${g}"`);
                    this.url.searchParams.set("columns", h.join(","))
                }
            }
            return new t.default({
                method: c,
                url: this.url,
                headers: this.headers,
                schema: this.schema,
                body: s,
                fetch: (u = this.fetch) !== null && u !== void 0 ? u : fetch
            })
        }
        update(s, {count: o}={}) {
            var i;
            const a = "PATCH";
            return o && this.headers.append("Prefer", `count=${o}`),
            new t.default({
                method: a,
                url: this.url,
                headers: this.headers,
                schema: this.schema,
                body: s,
                fetch: (i = this.fetch) !== null && i !== void 0 ? i : fetch
            })
        }
        delete({count: s}={}) {
            var o;
            const i = "DELETE";
            return s && this.headers.append("Prefer", `count=${s}`),
            new t.default({
                method: i,
                url: this.url,
                headers: this.headers,
                schema: this.schema,
                fetch: (o = this.fetch) !== null && o !== void 0 ? o : fetch
            })
        }
    }
    return No.default = r,
    No
}
var Cf;
function vb() {
    if (Cf)
        return Po;
    Cf = 1,
    Object.defineProperty(Po, "__esModule", {
        value: !0
    });
    const e = qn
      , t = e.__importDefault(Eg())
      , r = e.__importDefault(Rc());
    class n {
        constructor(o, {headers: i={}, schema: a, fetch: l}={}) {
            this.url = o,
            this.headers = new Headers(i),
            this.schemaName = a,
            this.fetch = l
        }
        from(o) {
            const i = new URL(`${this.url}/${o}`);
            return new t.default(i,{
                headers: new Headers(this.headers),
                schema: this.schemaName,
                fetch: this.fetch
            })
        }
        schema(o) {
            return new n(this.url,{
                headers: this.headers,
                schema: o,
                fetch: this.fetch
            })
        }
        rpc(o, i={}, {head: a=!1, get: l=!1, count: u}={}) {
            var c;
            let f;
            const h = new URL(`${this.url}/rpc/${o}`);
            let g;
            a || l ? (f = a ? "HEAD" : "GET",
            Object.entries(i).filter( ([w,b]) => b !== void 0).map( ([w,b]) => [w, Array.isArray(b) ? `{${b.join(",")}}` : `${b}`]).forEach( ([w,b]) => {
                h.searchParams.append(w, b)
            }
            )) : (f = "POST",
            g = i);
            const x = new Headers(this.headers);
            return u && x.set("Prefer", `count=${u}`),
            new r.default({
                method: f,
                url: h,
                headers: x,
                schema: this.schemaName,
                body: g,
                fetch: (c = this.fetch) !== null && c !== void 0 ? c : fetch
            })
        }
    }
    return Po.default = n,
    Po
}
Object.defineProperty(De, "__esModule", {
    value: !0
});
De.PostgrestError = De.PostgrestBuilder = De.PostgrestTransformBuilder = De.PostgrestFilterBuilder = De.PostgrestQueryBuilder = De.PostgrestClient = void 0;
const Gn = qn
  , Sg = Gn.__importDefault(vb());
De.PostgrestClient = Sg.default;
const Cg = Gn.__importDefault(Eg());
De.PostgrestQueryBuilder = Cg.default;
const Tg = Gn.__importDefault(Rc());
De.PostgrestFilterBuilder = Tg.default;
const jg = Gn.__importDefault(kg());
De.PostgrestTransformBuilder = jg.default;
const Pg = Gn.__importDefault(bg());
De.PostgrestBuilder = Pg.default;
const Ng = Gn.__importDefault(_g());
De.PostgrestError = Ng.default;
var yb = De.default = {
    PostgrestClient: Sg.default,
    PostgrestQueryBuilder: Cg.default,
    PostgrestFilterBuilder: Tg.default,
    PostgrestTransformBuilder: jg.default,
    PostgrestBuilder: Pg.default,
    PostgrestError: Ng.default
};
const {PostgrestClient: wb, PostgrestQueryBuilder: SS, PostgrestFilterBuilder: CS, PostgrestTransformBuilder: TS, PostgrestBuilder: jS, PostgrestError: PS} = yb;
class xb {
    static detectEnvironment() {
        var t;
        if (typeof WebSocket < "u")
            return {
                type: "native",
                constructor: WebSocket
            };
        if (typeof globalThis < "u" && typeof globalThis.WebSocket < "u")
            return {
                type: "native",
                constructor: globalThis.WebSocket
            };
        if (typeof global < "u" && typeof global.WebSocket < "u")
            return {
                type: "native",
                constructor: global.WebSocket
            };
        if (typeof globalThis < "u" && typeof globalThis.WebSocketPair < "u" && typeof globalThis.WebSocket > "u")
            return {
                type: "cloudflare",
                error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
                workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
            };
        if (typeof globalThis < "u" && globalThis.EdgeRuntime || typeof navigator < "u" && (!((t = navigator.userAgent) === null || t === void 0) && t.includes("Vercel-Edge")))
            return {
                type: "unsupported",
                error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
                workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
            };
        if (typeof process < "u") {
            const r = process.versions;
            if (r && r.node) {
                const n = r.node
                  , s = parseInt(n.replace(/^v/, "").split(".")[0]);
                return s >= 22 ? typeof globalThis.WebSocket < "u" ? {
                    type: "native",
                    constructor: globalThis.WebSocket
                } : {
                    type: "unsupported",
                    error: `Node.js ${s} detected but native WebSocket not found.`,
                    workaround: "Provide a WebSocket implementation via the transport option."
                } : {
                    type: "unsupported",
                    error: `Node.js ${s} detected without native WebSocket support.`,
                    workaround: `For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`
                }
            }
        }
        return {
            type: "unsupported",
            error: "Unknown JavaScript runtime without WebSocket support.",
            workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
        }
    }
    static getWebSocketConstructor() {
        const t = this.detectEnvironment();
        if (t.constructor)
            return t.constructor;
        let r = t.error || "WebSocket not supported in this environment.";
        throw t.workaround && (r += `

Suggested solution: ${t.workaround}`),
        new Error(r)
    }
    static createWebSocket(t, r) {
        const n = this.getWebSocketConstructor();
        return new n(t,r)
    }
    static isWebSocketSupported() {
        try {
            const t = this.detectEnvironment();
            return t.type === "native" || t.type === "ws"
        } catch {
            return !1
        }
    }
}
const _b = "2.76.1"
  , bb = `realtime-js/${_b}`
  , kb = "1.0.0"
  , uu = 1e4
  , Eb = 1e3
  , Sb = 100;
var _s;
(function(e) {
    e[e.connecting = 0] = "connecting",
    e[e.open = 1] = "open",
    e[e.closing = 2] = "closing",
    e[e.closed = 3] = "closed"
}
)(_s || (_s = {}));
var me;
(function(e) {
    e.closed = "closed",
    e.errored = "errored",
    e.joined = "joined",
    e.joining = "joining",
    e.leaving = "leaving"
}
)(me || (me = {}));
var gt;
(function(e) {
    e.close = "phx_close",
    e.error = "phx_error",
    e.join = "phx_join",
    e.reply = "phx_reply",
    e.leave = "phx_leave",
    e.access_token = "access_token"
}
)(gt || (gt = {}));
var cu;
(function(e) {
    e.websocket = "websocket"
}
)(cu || (cu = {}));
var Or;
(function(e) {
    e.Connecting = "connecting",
    e.Open = "open",
    e.Closing = "closing",
    e.Closed = "closed"
}
)(Or || (Or = {}));
class Cb {
    constructor() {
        this.HEADER_LENGTH = 1
    }
    decode(t, r) {
        return t.constructor === ArrayBuffer ? r(this._binaryDecode(t)) : r(typeof t == "string" ? JSON.parse(t) : {})
    }
    _binaryDecode(t) {
        const r = new DataView(t)
          , n = new TextDecoder;
        return this._decodeBroadcast(t, r, n)
    }
    _decodeBroadcast(t, r, n) {
        const s = r.getUint8(1)
          , o = r.getUint8(2);
        let i = this.HEADER_LENGTH + 2;
        const a = n.decode(t.slice(i, i + s));
        i = i + s;
        const l = n.decode(t.slice(i, i + o));
        i = i + o;
        const u = JSON.parse(n.decode(t.slice(i, t.byteLength)));
        return {
            ref: null,
            topic: a,
            event: l,
            payload: u
        }
    }
}
class Rg {
    constructor(t, r) {
        this.callback = t,
        this.timerCalc = r,
        this.timer = void 0,
        this.tries = 0,
        this.callback = t,
        this.timerCalc = r
    }
    reset() {
        this.tries = 0,
        clearTimeout(this.timer),
        this.timer = void 0
    }
    scheduleTimeout() {
        clearTimeout(this.timer),
        this.timer = setTimeout( () => {
            this.tries = this.tries + 1,
            this.callback()
        }
        , this.timerCalc(this.tries + 1))
    }
}
var K;
(function(e) {
    e.abstime = "abstime",
    e.bool = "bool",
    e.date = "date",
    e.daterange = "daterange",
    e.float4 = "float4",
    e.float8 = "float8",
    e.int2 = "int2",
    e.int4 = "int4",
    e.int4range = "int4range",
    e.int8 = "int8",
    e.int8range = "int8range",
    e.json = "json",
    e.jsonb = "jsonb",
    e.money = "money",
    e.numeric = "numeric",
    e.oid = "oid",
    e.reltime = "reltime",
    e.text = "text",
    e.time = "time",
    e.timestamp = "timestamp",
    e.timestamptz = "timestamptz",
    e.timetz = "timetz",
    e.tsrange = "tsrange",
    e.tstzrange = "tstzrange"
}
)(K || (K = {}));
const Tf = (e, t, r={}) => {
    var n;
    const s = (n = r.skipTypes) !== null && n !== void 0 ? n : [];
    return t ? Object.keys(t).reduce( (o, i) => (o[i] = Tb(i, e, t, s),
    o), {}) : {}
}
  , Tb = (e, t, r, n) => {
    const s = t.find(a => a.name === e)
      , o = s == null ? void 0 : s.type
      , i = r[e];
    return o && !n.includes(o) ? Og(o, i) : du(i)
}
  , Og = (e, t) => {
    if (e.charAt(0) === "_") {
        const r = e.slice(1, e.length);
        return Rb(t, r)
    }
    switch (e) {
    case K.bool:
        return jb(t);
    case K.float4:
    case K.float8:
    case K.int2:
    case K.int4:
    case K.int8:
    case K.numeric:
    case K.oid:
        return Pb(t);
    case K.json:
    case K.jsonb:
        return Nb(t);
    case K.timestamp:
        return Ob(t);
    case K.abstime:
    case K.date:
    case K.daterange:
    case K.int4range:
    case K.int8range:
    case K.money:
    case K.reltime:
    case K.text:
    case K.time:
    case K.timestamptz:
    case K.timetz:
    case K.tsrange:
    case K.tstzrange:
        return du(t);
    default:
        return du(t)
    }
}
  , du = e => e
  , jb = e => {
    switch (e) {
    case "t":
        return !0;
    case "f":
        return !1;
    default:
        return e
    }
}
  , Pb = e => {
    if (typeof e == "string") {
        const t = parseFloat(e);
        if (!Number.isNaN(t))
            return t
    }
    return e
}
  , Nb = e => {
    if (typeof e == "string")
        try {
            return JSON.parse(e)
        } catch (t) {
            return console.log(`JSON parse error: ${t}`),
            e
        }
    return e
}
  , Rb = (e, t) => {
    if (typeof e != "string")
        return e;
    const r = e.length - 1
      , n = e[r];
    if (e[0] === "{" && n === "}") {
        let o;
        const i = e.slice(1, r);
        try {
            o = JSON.parse("[" + i + "]")
        } catch {
            o = i ? i.split(",") : []
        }
        return o.map(a => Og(t, a))
    }
    return e
}
  , Ob = e => typeof e == "string" ? e.replace(" ", "T") : e
  , Ag = e => {
    const t = new URL(e);
    return t.protocol = t.protocol.replace(/^ws/i, "http"),
    t.pathname = t.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""),
    t.pathname === "" || t.pathname === "/" ? t.pathname = "/api/broadcast" : t.pathname = t.pathname + "/api/broadcast",
    t.href
}
;
class Va {
    constructor(t, r, n={}, s=uu) {
        this.channel = t,
        this.event = r,
        this.payload = n,
        this.timeout = s,
        this.sent = !1,
        this.timeoutTimer = void 0,
        this.ref = "",
        this.receivedResp = null,
        this.recHooks = [],
        this.refEvent = null
    }
    resend(t) {
        this.timeout = t,
        this._cancelRefEvent(),
        this.ref = "",
        this.refEvent = null,
        this.receivedResp = null,
        this.sent = !1,
        this.send()
    }
    send() {
        this._hasReceived("timeout") || (this.startTimeout(),
        this.sent = !0,
        this.channel.socket.push({
            topic: this.channel.topic,
            event: this.event,
            payload: this.payload,
            ref: this.ref,
            join_ref: this.channel._joinRef()
        }))
    }
    updatePayload(t) {
        this.payload = Object.assign(Object.assign({}, this.payload), t)
    }
    receive(t, r) {
        var n;
        return this._hasReceived(t) && r((n = this.receivedResp) === null || n === void 0 ? void 0 : n.response),
        this.recHooks.push({
            status: t,
            callback: r
        }),
        this
    }
    startTimeout() {
        if (this.timeoutTimer)
            return;
        this.ref = this.channel.socket._makeRef(),
        this.refEvent = this.channel._replyEventName(this.ref);
        const t = r => {
            this._cancelRefEvent(),
            this._cancelTimeout(),
            this.receivedResp = r,
            this._matchReceive(r)
        }
        ;
        this.channel._on(this.refEvent, {}, t),
        this.timeoutTimer = setTimeout( () => {
            this.trigger("timeout", {})
        }
        , this.timeout)
    }
    trigger(t, r) {
        this.refEvent && this.channel._trigger(this.refEvent, {
            status: t,
            response: r
        })
    }
    destroy() {
        this._cancelRefEvent(),
        this._cancelTimeout()
    }
    _cancelRefEvent() {
        this.refEvent && this.channel._off(this.refEvent, {})
    }
    _cancelTimeout() {
        clearTimeout(this.timeoutTimer),
        this.timeoutTimer = void 0
    }
    _matchReceive({status: t, response: r}) {
        this.recHooks.filter(n => n.status === t).forEach(n => n.callback(r))
    }
    _hasReceived(t) {
        return this.receivedResp && this.receivedResp.status === t
    }
}
var jf;
(function(e) {
    e.SYNC = "sync",
    e.JOIN = "join",
    e.LEAVE = "leave"
}
)(jf || (jf = {}));
class bs {
    constructor(t, r) {
        this.channel = t,
        this.state = {},
        this.pendingDiffs = [],
        this.joinRef = null,
        this.enabled = !1,
        this.caller = {
            onJoin: () => {}
            ,
            onLeave: () => {}
            ,
            onSync: () => {}
        };
        const n = (r == null ? void 0 : r.events) || {
            state: "presence_state",
            diff: "presence_diff"
        };
        this.channel._on(n.state, {}, s => {
            const {onJoin: o, onLeave: i, onSync: a} = this.caller;
            this.joinRef = this.channel._joinRef(),
            this.state = bs.syncState(this.state, s, o, i),
            this.pendingDiffs.forEach(l => {
                this.state = bs.syncDiff(this.state, l, o, i)
            }
            ),
            this.pendingDiffs = [],
            a()
        }
        ),
        this.channel._on(n.diff, {}, s => {
            const {onJoin: o, onLeave: i, onSync: a} = this.caller;
            this.inPendingSyncState() ? this.pendingDiffs.push(s) : (this.state = bs.syncDiff(this.state, s, o, i),
            a())
        }
        ),
        this.onJoin( (s, o, i) => {
            this.channel._trigger("presence", {
                event: "join",
                key: s,
                currentPresences: o,
                newPresences: i
            })
        }
        ),
        this.onLeave( (s, o, i) => {
            this.channel._trigger("presence", {
                event: "leave",
                key: s,
                currentPresences: o,
                leftPresences: i
            })
        }
        ),
        this.onSync( () => {
            this.channel._trigger("presence", {
                event: "sync"
            })
        }
        )
    }
    static syncState(t, r, n, s) {
        const o = this.cloneDeep(t)
          , i = this.transformState(r)
          , a = {}
          , l = {};
        return this.map(o, (u, c) => {
            i[u] || (l[u] = c)
        }
        ),
        this.map(i, (u, c) => {
            const f = o[u];
            if (f) {
                const h = c.map(b => b.presence_ref)
                  , g = f.map(b => b.presence_ref)
                  , x = c.filter(b => g.indexOf(b.presence_ref) < 0)
                  , w = f.filter(b => h.indexOf(b.presence_ref) < 0);
                x.length > 0 && (a[u] = x),
                w.length > 0 && (l[u] = w)
            } else
                a[u] = c
        }
        ),
        this.syncDiff(o, {
            joins: a,
            leaves: l
        }, n, s)
    }
    static syncDiff(t, r, n, s) {
        const {joins: o, leaves: i} = {
            joins: this.transformState(r.joins),
            leaves: this.transformState(r.leaves)
        };
        return n || (n = () => {}
        ),
        s || (s = () => {}
        ),
        this.map(o, (a, l) => {
            var u;
            const c = (u = t[a]) !== null && u !== void 0 ? u : [];
            if (t[a] = this.cloneDeep(l),
            c.length > 0) {
                const f = t[a].map(g => g.presence_ref)
                  , h = c.filter(g => f.indexOf(g.presence_ref) < 0);
                t[a].unshift(...h)
            }
            n(a, c, l)
        }
        ),
        this.map(i, (a, l) => {
            let u = t[a];
            if (!u)
                return;
            const c = l.map(f => f.presence_ref);
            u = u.filter(f => c.indexOf(f.presence_ref) < 0),
            t[a] = u,
            s(a, u, l),
            u.length === 0 && delete t[a]
        }
        ),
        t
    }
    static map(t, r) {
        return Object.getOwnPropertyNames(t).map(n => r(n, t[n]))
    }
    static transformState(t) {
        return t = this.cloneDeep(t),
        Object.getOwnPropertyNames(t).reduce( (r, n) => {
            const s = t[n];
            return "metas"in s ? r[n] = s.metas.map(o => (o.presence_ref = o.phx_ref,
            delete o.phx_ref,
            delete o.phx_ref_prev,
            o)) : r[n] = s,
            r
        }
        , {})
    }
    static cloneDeep(t) {
        return JSON.parse(JSON.stringify(t))
    }
    onJoin(t) {
        this.caller.onJoin = t
    }
    onLeave(t) {
        this.caller.onLeave = t
    }
    onSync(t) {
        this.caller.onSync = t
    }
    inPendingSyncState() {
        return !this.joinRef || this.joinRef !== this.channel._joinRef()
    }
}
var Pf;
(function(e) {
    e.ALL = "*",
    e.INSERT = "INSERT",
    e.UPDATE = "UPDATE",
    e.DELETE = "DELETE"
}
)(Pf || (Pf = {}));
var ks;
(function(e) {
    e.BROADCAST = "broadcast",
    e.PRESENCE = "presence",
    e.POSTGRES_CHANGES = "postgres_changes",
    e.SYSTEM = "system"
}
)(ks || (ks = {}));
var Lt;
(function(e) {
    e.SUBSCRIBED = "SUBSCRIBED",
    e.TIMED_OUT = "TIMED_OUT",
    e.CLOSED = "CLOSED",
    e.CHANNEL_ERROR = "CHANNEL_ERROR"
}
)(Lt || (Lt = {}));
class Oc {
    constructor(t, r={
        config: {}
    }, n) {
        var s, o;
        if (this.topic = t,
        this.params = r,
        this.socket = n,
        this.bindings = {},
        this.state = me.closed,
        this.joinedOnce = !1,
        this.pushBuffer = [],
        this.subTopic = t.replace(/^realtime:/i, ""),
        this.params.config = Object.assign({
            broadcast: {
                ack: !1,
                self: !1
            },
            presence: {
                key: "",
                enabled: !1
            },
            private: !1
        }, r.config),
        this.timeout = this.socket.timeout,
        this.joinPush = new Va(this,gt.join,this.params,this.timeout),
        this.rejoinTimer = new Rg( () => this._rejoinUntilConnected(),this.socket.reconnectAfterMs),
        this.joinPush.receive("ok", () => {
            this.state = me.joined,
            this.rejoinTimer.reset(),
            this.pushBuffer.forEach(i => i.send()),
            this.pushBuffer = []
        }
        ),
        this._onClose( () => {
            this.rejoinTimer.reset(),
            this.socket.log("channel", `close ${this.topic} ${this._joinRef()}`),
            this.state = me.closed,
            this.socket._remove(this)
        }
        ),
        this._onError(i => {
            this._isLeaving() || this._isClosed() || (this.socket.log("channel", `error ${this.topic}`, i),
            this.state = me.errored,
            this.rejoinTimer.scheduleTimeout())
        }
        ),
        this.joinPush.receive("timeout", () => {
            this._isJoining() && (this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout),
            this.state = me.errored,
            this.rejoinTimer.scheduleTimeout())
        }
        ),
        this.joinPush.receive("error", i => {
            this._isLeaving() || this._isClosed() || (this.socket.log("channel", `error ${this.topic}`, i),
            this.state = me.errored,
            this.rejoinTimer.scheduleTimeout())
        }
        ),
        this._on(gt.reply, {}, (i, a) => {
            this._trigger(this._replyEventName(a), i)
        }
        ),
        this.presence = new bs(this),
        this.broadcastEndpointURL = Ag(this.socket.endPoint),
        this.private = this.params.config.private || !1,
        !this.private && (!((o = (s = this.params.config) === null || s === void 0 ? void 0 : s.broadcast) === null || o === void 0) && o.replay))
            throw `tried to use replay on public channel '${this.topic}'. It must be a private channel.`
    }
    subscribe(t, r=this.timeout) {
        var n, s, o;
        if (this.socket.isConnected() || this.socket.connect(),
        this.state == me.closed) {
            const {config: {broadcast: i, presence: a, private: l}} = this.params
              , u = (s = (n = this.bindings.postgres_changes) === null || n === void 0 ? void 0 : n.map(g => g.filter)) !== null && s !== void 0 ? s : []
              , c = !!this.bindings[ks.PRESENCE] && this.bindings[ks.PRESENCE].length > 0 || ((o = this.params.config.presence) === null || o === void 0 ? void 0 : o.enabled) === !0
              , f = {}
              , h = {
                broadcast: i,
                presence: Object.assign(Object.assign({}, a), {
                    enabled: c
                }),
                postgres_changes: u,
                private: l
            };
            this.socket.accessTokenValue && (f.access_token = this.socket.accessTokenValue),
            this._onError(g => t == null ? void 0 : t(Lt.CHANNEL_ERROR, g)),
            this._onClose( () => t == null ? void 0 : t(Lt.CLOSED)),
            this.updateJoinPayload(Object.assign({
                config: h
            }, f)),
            this.joinedOnce = !0,
            this._rejoin(r),
            this.joinPush.receive("ok", async ({postgres_changes: g}) => {
                var x;
                if (this.socket.setAuth(),
                g === void 0) {
                    t == null || t(Lt.SUBSCRIBED);
                    return
                } else {
                    const w = this.bindings.postgres_changes
                      , b = (x = w == null ? void 0 : w.length) !== null && x !== void 0 ? x : 0
                      , v = [];
                    for (let p = 0; p < b; p++) {
                        const m = w[p]
                          , {filter: {event: _, schema: k, table: E, filter: C}} = m
                          , S = g && g[p];
                        if (S && S.event === _ && S.schema === k && S.table === E && S.filter === C)
                            v.push(Object.assign(Object.assign({}, m), {
                                id: S.id
                            }));
                        else {
                            this.unsubscribe(),
                            this.state = me.errored,
                            t == null || t(Lt.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
                            return
                        }
                    }
                    this.bindings.postgres_changes = v,
                    t && t(Lt.SUBSCRIBED);
                    return
                }
            }
            ).receive("error", g => {
                this.state = me.errored,
                t == null || t(Lt.CHANNEL_ERROR, new Error(JSON.stringify(Object.values(g).join(", ") || "error")))
            }
            ).receive("timeout", () => {
                t == null || t(Lt.TIMED_OUT)
            }
            )
        }
        return this
    }
    presenceState() {
        return this.presence.state
    }
    async track(t, r={}) {
        return await this.send({
            type: "presence",
            event: "track",
            payload: t
        }, r.timeout || this.timeout)
    }
    async untrack(t={}) {
        return await this.send({
            type: "presence",
            event: "untrack"
        }, t)
    }
    on(t, r, n) {
        return this.state === me.joined && t === ks.PRESENCE && (this.socket.log("channel", `resubscribe to ${this.topic} due to change in presence callbacks on joined channel`),
        this.unsubscribe().then( () => this.subscribe())),
        this._on(t, r, n)
    }
    async httpSend(t, r, n={}) {
        var s;
        const o = this.socket.accessTokenValue ? `Bearer ${this.socket.accessTokenValue}` : "";
        if (r == null)
            return Promise.reject("Payload is required for httpSend()");
        const i = {
            method: "POST",
            headers: {
                Authorization: o,
                apikey: this.socket.apiKey ? this.socket.apiKey : "",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: [{
                    topic: this.subTopic,
                    event: t,
                    payload: r,
                    private: this.private
                }]
            })
        }
          , a = await this._fetchWithTimeout(this.broadcastEndpointURL, i, (s = n.timeout) !== null && s !== void 0 ? s : this.timeout);
        if (a.status === 202)
            return {
                success: !0
            };
        let l = a.statusText;
        try {
            const u = await a.json();
            l = u.error || u.message || l
        } catch {}
        return Promise.reject(new Error(l))
    }
    async send(t, r={}) {
        var n, s;
        if (!this._canPush() && t.type === "broadcast") {
            console.warn("Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.");
            const {event: o, payload: i} = t
              , l = {
                method: "POST",
                headers: {
                    Authorization: this.socket.accessTokenValue ? `Bearer ${this.socket.accessTokenValue}` : "",
                    apikey: this.socket.apiKey ? this.socket.apiKey : "",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messages: [{
                        topic: this.subTopic,
                        event: o,
                        payload: i,
                        private: this.private
                    }]
                })
            };
            try {
                const u = await this._fetchWithTimeout(this.broadcastEndpointURL, l, (n = r.timeout) !== null && n !== void 0 ? n : this.timeout);
                return await ((s = u.body) === null || s === void 0 ? void 0 : s.cancel()),
                u.ok ? "ok" : "error"
            } catch (u) {
                return u.name === "AbortError" ? "timed out" : "error"
            }
        } else
            return new Promise(o => {
                var i, a, l;
                const u = this._push(t.type, t, r.timeout || this.timeout);
                t.type === "broadcast" && !(!((l = (a = (i = this.params) === null || i === void 0 ? void 0 : i.config) === null || a === void 0 ? void 0 : a.broadcast) === null || l === void 0) && l.ack) && o("ok"),
                u.receive("ok", () => o("ok")),
                u.receive("error", () => o("error")),
                u.receive("timeout", () => o("timed out"))
            }
            )
    }
    updateJoinPayload(t) {
        this.joinPush.updatePayload(t)
    }
    unsubscribe(t=this.timeout) {
        this.state = me.leaving;
        const r = () => {
            this.socket.log("channel", `leave ${this.topic}`),
            this._trigger(gt.close, "leave", this._joinRef())
        }
        ;
        this.joinPush.destroy();
        let n = null;
        return new Promise(s => {
            n = new Va(this,gt.leave,{},t),
            n.receive("ok", () => {
                r(),
                s("ok")
            }
            ).receive("timeout", () => {
                r(),
                s("timed out")
            }
            ).receive("error", () => {
                s("error")
            }
            ),
            n.send(),
            this._canPush() || n.trigger("ok", {})
        }
        ).finally( () => {
            n == null || n.destroy()
        }
        )
    }
    teardown() {
        this.pushBuffer.forEach(t => t.destroy()),
        this.pushBuffer = [],
        this.rejoinTimer.reset(),
        this.joinPush.destroy(),
        this.state = me.closed,
        this.bindings = {}
    }
    async _fetchWithTimeout(t, r, n) {
        const s = new AbortController
          , o = setTimeout( () => s.abort(), n)
          , i = await this.socket.fetch(t, Object.assign(Object.assign({}, r), {
            signal: s.signal
        }));
        return clearTimeout(o),
        i
    }
    _push(t, r, n=this.timeout) {
        if (!this.joinedOnce)
            throw `tried to push '${t}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;
        let s = new Va(this,t,r,n);
        return this._canPush() ? s.send() : this._addToPushBuffer(s),
        s
    }
    _addToPushBuffer(t) {
        if (t.startTimeout(),
        this.pushBuffer.push(t),
        this.pushBuffer.length > Sb) {
            const r = this.pushBuffer.shift();
            r && (r.destroy(),
            this.socket.log("channel", `discarded push due to buffer overflow: ${r.event}`, r.payload))
        }
    }
    _onMessage(t, r, n) {
        return r
    }
    _isMember(t) {
        return this.topic === t
    }
    _joinRef() {
        return this.joinPush.ref
    }
    _trigger(t, r, n) {
        var s, o;
        const i = t.toLocaleLowerCase()
          , {close: a, error: l, leave: u, join: c} = gt;
        if (n && [a, l, u, c].indexOf(i) >= 0 && n !== this._joinRef())
            return;
        let h = this._onMessage(i, r, n);
        if (r && !h)
            throw "channel onMessage callbacks must return the payload, modified or unmodified";
        ["insert", "update", "delete"].includes(i) ? (s = this.bindings.postgres_changes) === null || s === void 0 || s.filter(g => {
            var x, w, b;
            return ((x = g.filter) === null || x === void 0 ? void 0 : x.event) === "*" || ((b = (w = g.filter) === null || w === void 0 ? void 0 : w.event) === null || b === void 0 ? void 0 : b.toLocaleLowerCase()) === i
        }
        ).map(g => g.callback(h, n)) : (o = this.bindings[i]) === null || o === void 0 || o.filter(g => {
            var x, w, b, v, p, m;
            if (["broadcast", "presence", "postgres_changes"].includes(i))
                if ("id"in g) {
                    const _ = g.id
                      , k = (x = g.filter) === null || x === void 0 ? void 0 : x.event;
                    return _ && ((w = r.ids) === null || w === void 0 ? void 0 : w.includes(_)) && (k === "*" || (k == null ? void 0 : k.toLocaleLowerCase()) === ((b = r.data) === null || b === void 0 ? void 0 : b.type.toLocaleLowerCase()))
                } else {
                    const _ = (p = (v = g == null ? void 0 : g.filter) === null || v === void 0 ? void 0 : v.event) === null || p === void 0 ? void 0 : p.toLocaleLowerCase();
                    return _ === "*" || _ === ((m = r == null ? void 0 : r.event) === null || m === void 0 ? void 0 : m.toLocaleLowerCase())
                }
            else
                return g.type.toLocaleLowerCase() === i
        }
        ).map(g => {
            if (typeof h == "object" && "ids"in h) {
                const x = h.data
                  , {schema: w, table: b, commit_timestamp: v, type: p, errors: m} = x;
                h = Object.assign(Object.assign({}, {
                    schema: w,
                    table: b,
                    commit_timestamp: v,
                    eventType: p,
                    new: {},
                    old: {},
                    errors: m
                }), this._getPayloadRecords(x))
            }
            g.callback(h, n)
        }
        )
    }
    _isClosed() {
        return this.state === me.closed
    }
    _isJoined() {
        return this.state === me.joined
    }
    _isJoining() {
        return this.state === me.joining
    }
    _isLeaving() {
        return this.state === me.leaving
    }
    _replyEventName(t) {
        return `chan_reply_${t}`
    }
    _on(t, r, n) {
        const s = t.toLocaleLowerCase()
          , o = {
            type: s,
            filter: r,
            callback: n
        };
        return this.bindings[s] ? this.bindings[s].push(o) : this.bindings[s] = [o],
        this
    }
    _off(t, r) {
        const n = t.toLocaleLowerCase();
        return this.bindings[n] && (this.bindings[n] = this.bindings[n].filter(s => {
            var o;
            return !(((o = s.type) === null || o === void 0 ? void 0 : o.toLocaleLowerCase()) === n && Oc.isEqual(s.filter, r))
        }
        )),
        this
    }
    static isEqual(t, r) {
        if (Object.keys(t).length !== Object.keys(r).length)
            return !1;
        for (const n in t)
            if (t[n] !== r[n])
                return !1;
        return !0
    }
    _rejoinUntilConnected() {
        this.rejoinTimer.scheduleTimeout(),
        this.socket.isConnected() && this._rejoin()
    }
    _onClose(t) {
        this._on(gt.close, {}, t)
    }
    _onError(t) {
        this._on(gt.error, {}, r => t(r))
    }
    _canPush() {
        return this.socket.isConnected() && this._isJoined()
    }
    _rejoin(t=this.timeout) {
        this._isLeaving() || (this.socket._leaveOpenTopic(this.topic),
        this.state = me.joining,
        this.joinPush.resend(t))
    }
    _getPayloadRecords(t) {
        const r = {
            new: {},
            old: {}
        };
        return (t.type === "INSERT" || t.type === "UPDATE") && (r.new = Tf(t.columns, t.record)),
        (t.type === "UPDATE" || t.type === "DELETE") && (r.old = Tf(t.columns, t.old_record)),
        r
    }
}
const Wa = () => {}
  , $o = {
    HEARTBEAT_INTERVAL: 25e3,
    RECONNECT_DELAY: 10,
    HEARTBEAT_TIMEOUT_FALLBACK: 100
}
  , Ab = [1e3, 2e3, 5e3, 1e4]
  , Ib = 1e4
  , $b = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class Lb {
    constructor(t, r) {
        var n;
        if (this.accessTokenValue = null,
        this.apiKey = null,
        this.channels = new Array,
        this.endPoint = "",
        this.httpEndpoint = "",
        this.headers = {},
        this.params = {},
        this.timeout = uu,
        this.transport = null,
        this.heartbeatIntervalMs = $o.HEARTBEAT_INTERVAL,
        this.heartbeatTimer = void 0,
        this.pendingHeartbeatRef = null,
        this.heartbeatCallback = Wa,
        this.ref = 0,
        this.reconnectTimer = null,
        this.logger = Wa,
        this.conn = null,
        this.sendBuffer = [],
        this.serializer = new Cb,
        this.stateChangeCallbacks = {
            open: [],
            close: [],
            error: [],
            message: []
        },
        this.accessToken = null,
        this._connectionState = "disconnected",
        this._wasManualDisconnect = !1,
        this._authPromise = null,
        this._resolveFetch = s => {
            let o;
            return s ? o = s : typeof fetch > "u" ? o = (...i) => Kn(async () => {
                const {default: a} = await Promise.resolve().then( () => Qr);
                return {
                    default: a
                }
            }
            , void 0).then( ({default: a}) => a(...i)).catch(a => {
                throw new Error(`Failed to load @supabase/node-fetch: ${a.message}. This is required for HTTP requests in Node.js environments without native fetch.`)
            }
            ) : o = fetch,
            (...i) => o(...i)
        }
        ,
        !(!((n = r == null ? void 0 : r.params) === null || n === void 0) && n.apikey))
            throw new Error("API key is required to connect to Realtime");
        this.apiKey = r.params.apikey,
        this.endPoint = `${t}/${cu.websocket}`,
        this.httpEndpoint = Ag(t),
        this._initializeOptions(r),
        this._setupReconnectionTimer(),
        this.fetch = this._resolveFetch(r == null ? void 0 : r.fetch)
    }
    connect() {
        if (!(this.isConnecting() || this.isDisconnecting() || this.conn !== null && this.isConnected())) {
            if (this._setConnectionState("connecting"),
            this._setAuthSafely("connect"),
            this.transport)
                this.conn = new this.transport(this.endpointURL());
            else
                try {
                    this.conn = xb.createWebSocket(this.endpointURL())
                } catch (t) {
                    this._setConnectionState("disconnected");
                    const r = t.message;
                    throw r.includes("Node.js") ? new Error(`${r}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`) : new Error(`WebSocket not available: ${r}`)
                }
            this._setupConnectionHandlers()
        }
    }
    endpointURL() {
        return this._appendParams(this.endPoint, Object.assign({}, this.params, {
            vsn: kb
        }))
    }
    disconnect(t, r) {
        if (!this.isDisconnecting())
            if (this._setConnectionState("disconnecting", !0),
            this.conn) {
                const n = setTimeout( () => {
                    this._setConnectionState("disconnected")
                }
                , 100);
                this.conn.onclose = () => {
                    clearTimeout(n),
                    this._setConnectionState("disconnected")
                }
                ,
                t ? this.conn.close(t, r ?? "") : this.conn.close(),
                this._teardownConnection()
            } else
                this._setConnectionState("disconnected")
    }
    getChannels() {
        return this.channels
    }
    async removeChannel(t) {
        const r = await t.unsubscribe();
        return this.channels.length === 0 && this.disconnect(),
        r
    }
    async removeAllChannels() {
        const t = await Promise.all(this.channels.map(r => r.unsubscribe()));
        return this.channels = [],
        this.disconnect(),
        t
    }
    log(t, r, n) {
        this.logger(t, r, n)
    }
    connectionState() {
        switch (this.conn && this.conn.readyState) {
        case _s.connecting:
            return Or.Connecting;
        case _s.open:
            return Or.Open;
        case _s.closing:
            return Or.Closing;
        default:
            return Or.Closed
        }
    }
    isConnected() {
        return this.connectionState() === Or.Open
    }
    isConnecting() {
        return this._connectionState === "connecting"
    }
    isDisconnecting() {
        return this._connectionState === "disconnecting"
    }
    channel(t, r={
        config: {}
    }) {
        const n = `realtime:${t}`
          , s = this.getChannels().find(o => o.topic === n);
        if (s)
            return s;
        {
            const o = new Oc(`realtime:${t}`,r,this);
            return this.channels.push(o),
            o
        }
    }
    push(t) {
        const {topic: r, event: n, payload: s, ref: o} = t
          , i = () => {
            this.encode(t, a => {
                var l;
                (l = this.conn) === null || l === void 0 || l.send(a)
            }
            )
        }
        ;
        this.log("push", `${r} ${n} (${o})`, s),
        this.isConnected() ? i() : this.sendBuffer.push(i)
    }
    async setAuth(t=null) {
        this._authPromise = this._performAuth(t);
        try {
            await this._authPromise
        } finally {
            this._authPromise = null
        }
    }
    async sendHeartbeat() {
        var t;
        if (!this.isConnected()) {
            try {
                this.heartbeatCallback("disconnected")
            } catch (r) {
                this.log("error", "error in heartbeat callback", r)
            }
            return
        }
        if (this.pendingHeartbeatRef) {
            this.pendingHeartbeatRef = null,
            this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
            try {
                this.heartbeatCallback("timeout")
            } catch (r) {
                this.log("error", "error in heartbeat callback", r)
            }
            this._wasManualDisconnect = !1,
            (t = this.conn) === null || t === void 0 || t.close(Eb, "heartbeat timeout"),
            setTimeout( () => {
                var r;
                this.isConnected() || (r = this.reconnectTimer) === null || r === void 0 || r.scheduleTimeout()
            }
            , $o.HEARTBEAT_TIMEOUT_FALLBACK);
            return
        }
        this.pendingHeartbeatRef = this._makeRef(),
        this.push({
            topic: "phoenix",
            event: "heartbeat",
            payload: {},
            ref: this.pendingHeartbeatRef
        });
        try {
            this.heartbeatCallback("sent")
        } catch (r) {
            this.log("error", "error in heartbeat callback", r)
        }
        this._setAuthSafely("heartbeat")
    }
    onHeartbeat(t) {
        this.heartbeatCallback = t
    }
    flushSendBuffer() {
        this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach(t => t()),
        this.sendBuffer = [])
    }
    _makeRef() {
        let t = this.ref + 1;
        return t === this.ref ? this.ref = 0 : this.ref = t,
        this.ref.toString()
    }
    _leaveOpenTopic(t) {
        let r = this.channels.find(n => n.topic === t && (n._isJoined() || n._isJoining()));
        r && (this.log("transport", `leaving duplicate topic "${t}"`),
        r.unsubscribe())
    }
    _remove(t) {
        this.channels = this.channels.filter(r => r.topic !== t.topic)
    }
    _onConnMessage(t) {
        this.decode(t.data, r => {
            if (r.topic === "phoenix" && r.event === "phx_reply")
                try {
                    this.heartbeatCallback(r.payload.status === "ok" ? "ok" : "error")
                } catch (u) {
                    this.log("error", "error in heartbeat callback", u)
                }
            r.ref && r.ref === this.pendingHeartbeatRef && (this.pendingHeartbeatRef = null);
            const {topic: n, event: s, payload: o, ref: i} = r
              , a = i ? `(${i})` : ""
              , l = o.status || "";
            this.log("receive", `${l} ${n} ${s} ${a}`.trim(), o),
            this.channels.filter(u => u._isMember(n)).forEach(u => u._trigger(s, o, i)),
            this._triggerStateCallbacks("message", r)
        }
        )
    }
    _clearTimer(t) {
        var r;
        t === "heartbeat" && this.heartbeatTimer ? (clearInterval(this.heartbeatTimer),
        this.heartbeatTimer = void 0) : t === "reconnect" && ((r = this.reconnectTimer) === null || r === void 0 || r.reset())
    }
    _clearAllTimers() {
        this._clearTimer("heartbeat"),
        this._clearTimer("reconnect")
    }
    _setupConnectionHandlers() {
        this.conn && ("binaryType"in this.conn && (this.conn.binaryType = "arraybuffer"),
        this.conn.onopen = () => this._onConnOpen(),
        this.conn.onerror = t => this._onConnError(t),
        this.conn.onmessage = t => this._onConnMessage(t),
        this.conn.onclose = t => this._onConnClose(t))
    }
    _teardownConnection() {
        this.conn && (this.conn.onopen = null,
        this.conn.onerror = null,
        this.conn.onmessage = null,
        this.conn.onclose = null,
        this.conn = null),
        this._clearAllTimers(),
        this.channels.forEach(t => t.teardown())
    }
    _onConnOpen() {
        this._setConnectionState("connected"),
        this.log("transport", `connected to ${this.endpointURL()}`),
        this.flushSendBuffer(),
        this._clearTimer("reconnect"),
        this.worker ? this.workerRef || this._startWorkerHeartbeat() : this._startHeartbeat(),
        this._triggerStateCallbacks("open")
    }
    _startHeartbeat() {
        this.heartbeatTimer && clearInterval(this.heartbeatTimer),
        this.heartbeatTimer = setInterval( () => this.sendHeartbeat(), this.heartbeatIntervalMs)
    }
    _startWorkerHeartbeat() {
        this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
        const t = this._workerObjectUrl(this.workerUrl);
        this.workerRef = new Worker(t),
        this.workerRef.onerror = r => {
            this.log("worker", "worker error", r.message),
            this.workerRef.terminate()
        }
        ,
        this.workerRef.onmessage = r => {
            r.data.event === "keepAlive" && this.sendHeartbeat()
        }
        ,
        this.workerRef.postMessage({
            event: "start",
            interval: this.heartbeatIntervalMs
        })
    }
    _onConnClose(t) {
        var r;
        this._setConnectionState("disconnected"),
        this.log("transport", "close", t),
        this._triggerChanError(),
        this._clearTimer("heartbeat"),
        this._wasManualDisconnect || (r = this.reconnectTimer) === null || r === void 0 || r.scheduleTimeout(),
        this._triggerStateCallbacks("close", t)
    }
    _onConnError(t) {
        this._setConnectionState("disconnected"),
        this.log("transport", `${t}`),
        this._triggerChanError(),
        this._triggerStateCallbacks("error", t)
    }
    _triggerChanError() {
        this.channels.forEach(t => t._trigger(gt.error))
    }
    _appendParams(t, r) {
        if (Object.keys(r).length === 0)
            return t;
        const n = t.match(/\?/) ? "&" : "?"
          , s = new URLSearchParams(r);
        return `${t}${n}${s}`
    }
    _workerObjectUrl(t) {
        let r;
        if (t)
            r = t;
        else {
            const n = new Blob([$b],{
                type: "application/javascript"
            });
            r = URL.createObjectURL(n)
        }
        return r
    }
    _setConnectionState(t, r=!1) {
        this._connectionState = t,
        t === "connecting" ? this._wasManualDisconnect = !1 : t === "disconnecting" && (this._wasManualDisconnect = r)
    }
    async _performAuth(t=null) {
        let r;
        t ? r = t : this.accessToken ? r = await this.accessToken() : r = this.accessTokenValue,
        this.accessTokenValue != r && (this.accessTokenValue = r,
        this.channels.forEach(n => {
            const s = {
                access_token: r,
                version: bb
            };
            r && n.updateJoinPayload(s),
            n.joinedOnce && n._isJoined() && n._push(gt.access_token, {
                access_token: r
            })
        }
        ))
    }
    async _waitForAuthIfNeeded() {
        this._authPromise && await this._authPromise
    }
    _setAuthSafely(t="general") {
        this.setAuth().catch(r => {
            this.log("error", `error setting auth in ${t}`, r)
        }
        )
    }
    _triggerStateCallbacks(t, r) {
        try {
            this.stateChangeCallbacks[t].forEach(n => {
                try {
                    n(r)
                } catch (s) {
                    this.log("error", `error in ${t} callback`, s)
                }
            }
            )
        } catch (n) {
            this.log("error", `error triggering ${t} callbacks`, n)
        }
    }
    _setupReconnectionTimer() {
        this.reconnectTimer = new Rg(async () => {
            setTimeout(async () => {
                await this._waitForAuthIfNeeded(),
                this.isConnected() || this.connect()
            }
            , $o.RECONNECT_DELAY)
        }
        ,this.reconnectAfterMs)
    }
    _initializeOptions(t) {
        var r, n, s, o, i, a, l, u, c;
        if (this.transport = (r = t == null ? void 0 : t.transport) !== null && r !== void 0 ? r : null,
        this.timeout = (n = t == null ? void 0 : t.timeout) !== null && n !== void 0 ? n : uu,
        this.heartbeatIntervalMs = (s = t == null ? void 0 : t.heartbeatIntervalMs) !== null && s !== void 0 ? s : $o.HEARTBEAT_INTERVAL,
        this.worker = (o = t == null ? void 0 : t.worker) !== null && o !== void 0 ? o : !1,
        this.accessToken = (i = t == null ? void 0 : t.accessToken) !== null && i !== void 0 ? i : null,
        this.heartbeatCallback = (a = t == null ? void 0 : t.heartbeatCallback) !== null && a !== void 0 ? a : Wa,
        t != null && t.params && (this.params = t.params),
        t != null && t.logger && (this.logger = t.logger),
        (t != null && t.logLevel || t != null && t.log_level) && (this.logLevel = t.logLevel || t.log_level,
        this.params = Object.assign(Object.assign({}, this.params), {
            log_level: this.logLevel
        })),
        this.reconnectAfterMs = (l = t == null ? void 0 : t.reconnectAfterMs) !== null && l !== void 0 ? l : f => Ab[f - 1] || Ib,
        this.encode = (u = t == null ? void 0 : t.encode) !== null && u !== void 0 ? u : (f, h) => h(JSON.stringify(f)),
        this.decode = (c = t == null ? void 0 : t.decode) !== null && c !== void 0 ? c : this.serializer.decode.bind(this.serializer),
        this.worker) {
            if (typeof window < "u" && !window.Worker)
                throw new Error("Web Worker is not supported");
            this.workerUrl = t == null ? void 0 : t.workerUrl
        }
    }
}
class Ac extends Error {
    constructor(t) {
        super(t),
        this.__isStorageError = !0,
        this.name = "StorageError"
    }
}
function ne(e) {
    return typeof e == "object" && e !== null && "__isStorageError"in e
}
class Db extends Ac {
    constructor(t, r, n) {
        super(t),
        this.name = "StorageApiError",
        this.status = r,
        this.statusCode = n
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            statusCode: this.statusCode
        }
    }
}
class fu extends Ac {
    constructor(t, r) {
        super(t),
        this.name = "StorageUnknownError",
        this.originalError = r
    }
}
const Ic = e => {
    let t;
    return e ? t = e : typeof fetch > "u" ? t = (...r) => Kn(async () => {
        const {default: n} = await Promise.resolve().then( () => Qr);
        return {
            default: n
        }
    }
    , void 0).then( ({default: n}) => n(...r)) : t = fetch,
    (...r) => t(...r)
}
  , Ub = () => A(void 0, void 0, void 0, function*() {
    return typeof Response > "u" ? (yield Kn( () => Promise.resolve().then( () => Qr), void 0)).Response : Response
})
  , hu = e => {
    if (Array.isArray(e))
        return e.map(r => hu(r));
    if (typeof e == "function" || e !== Object(e))
        return e;
    const t = {};
    return Object.entries(e).forEach( ([r,n]) => {
        const s = r.replace(/([-_][a-z])/gi, o => o.toUpperCase().replace(/[-_]/g, ""));
        t[s] = hu(n)
    }
    ),
    t
}
  , Mb = e => {
    if (typeof e != "object" || e === null)
        return !1;
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
}
  , Ha = e => e.msg || e.message || e.error_description || e.error || JSON.stringify(e)
  , Fb = (e, t, r) => A(void 0, void 0, void 0, function*() {
    const n = yield Ub();
    e instanceof n && !(r != null && r.noResolveJson) ? e.json().then(s => {
        const o = e.status || 500
          , i = (s == null ? void 0 : s.statusCode) || o + "";
        t(new Db(Ha(s),o,i))
    }
    ).catch(s => {
        t(new fu(Ha(s),s))
    }
    ) : t(new fu(Ha(e),e))
})
  , zb = (e, t, r, n) => {
    const s = {
        method: e,
        headers: (t == null ? void 0 : t.headers) || {}
    };
    return e === "GET" || !n ? s : (Mb(n) ? (s.headers = Object.assign({
        "Content-Type": "application/json"
    }, t == null ? void 0 : t.headers),
    s.body = JSON.stringify(n)) : s.body = n,
    t != null && t.duplex && (s.duplex = t.duplex),
    Object.assign(Object.assign({}, s), r))
}
;
function ro(e, t, r, n, s, o) {
    return A(this, void 0, void 0, function*() {
        return new Promise( (i, a) => {
            e(r, zb(t, n, s, o)).then(l => {
                if (!l.ok)
                    throw l;
                return n != null && n.noResolveJson ? l : l.json()
            }
            ).then(l => i(l)).catch(l => Fb(l, a, n))
        }
        )
    })
}
function Vs(e, t, r, n) {
    return A(this, void 0, void 0, function*() {
        return ro(e, "GET", t, r, n)
    })
}
function pt(e, t, r, n, s) {
    return A(this, void 0, void 0, function*() {
        return ro(e, "POST", t, n, s, r)
    })
}
function pu(e, t, r, n, s) {
    return A(this, void 0, void 0, function*() {
        return ro(e, "PUT", t, n, s, r)
    })
}
function Bb(e, t, r, n) {
    return A(this, void 0, void 0, function*() {
        return ro(e, "HEAD", t, Object.assign(Object.assign({}, r), {
            noResolveJson: !0
        }), n)
    })
}
function $c(e, t, r, n, s) {
    return A(this, void 0, void 0, function*() {
        return ro(e, "DELETE", t, n, s, r)
    })
}
class Vb {
    constructor(t, r) {
        this.downloadFn = t,
        this.shouldThrowOnError = r
    }
    then(t, r) {
        return this.execute().then(t, r)
    }
    execute() {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: (yield this.downloadFn()).body,
                    error: null
                }
            } catch (t) {
                if (this.shouldThrowOnError)
                    throw t;
                if (ne(t))
                    return {
                        data: null,
                        error: t
                    };
                throw t
            }
        })
    }
}
var Ig;
class Wb {
    constructor(t, r) {
        this.downloadFn = t,
        this.shouldThrowOnError = r,
        this[Ig] = "BlobDownloadBuilder",
        this.promise = null
    }
    asStream() {
        return new Vb(this.downloadFn,this.shouldThrowOnError)
    }
    then(t, r) {
        return this.getPromise().then(t, r)
    }
    catch(t) {
        return this.getPromise().catch(t)
    }
    finally(t) {
        return this.getPromise().finally(t)
    }
    getPromise() {
        return this.promise || (this.promise = this.execute()),
        this.promise
    }
    execute() {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield(yield this.downloadFn()).blob(),
                    error: null
                }
            } catch (t) {
                if (this.shouldThrowOnError)
                    throw t;
                if (ne(t))
                    return {
                        data: null,
                        error: t
                    };
                throw t
            }
        })
    }
}
Ig = Symbol.toStringTag;
const Hb = {
    limit: 100,
    offset: 0,
    sortBy: {
        column: "name",
        order: "asc"
    }
}
  , Nf = {
    cacheControl: "3600",
    contentType: "text/plain;charset=UTF-8",
    upsert: !1
};
class Kb {
    constructor(t, r={}, n, s) {
        this.shouldThrowOnError = !1,
        this.url = t,
        this.headers = r,
        this.bucketId = n,
        this.fetch = Ic(s)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    uploadOrUpdate(t, r, n, s) {
        return A(this, void 0, void 0, function*() {
            try {
                let o;
                const i = Object.assign(Object.assign({}, Nf), s);
                let a = Object.assign(Object.assign({}, this.headers), t === "POST" && {
                    "x-upsert": String(i.upsert)
                });
                const l = i.metadata;
                typeof Blob < "u" && n instanceof Blob ? (o = new FormData,
                o.append("cacheControl", i.cacheControl),
                l && o.append("metadata", this.encodeMetadata(l)),
                o.append("", n)) : typeof FormData < "u" && n instanceof FormData ? (o = n,
                o.append("cacheControl", i.cacheControl),
                l && o.append("metadata", this.encodeMetadata(l))) : (o = n,
                a["cache-control"] = `max-age=${i.cacheControl}`,
                a["content-type"] = i.contentType,
                l && (a["x-metadata"] = this.toBase64(this.encodeMetadata(l)))),
                s != null && s.headers && (a = Object.assign(Object.assign({}, a), s.headers));
                const u = this._removeEmptyFolders(r)
                  , c = this._getFinalPath(u)
                  , f = yield(t == "PUT" ? pu : pt)(this.fetch, `${this.url}/object/${c}`, o, Object.assign({
                    headers: a
                }, i != null && i.duplex ? {
                    duplex: i.duplex
                } : {}));
                return {
                    data: {
                        path: u,
                        id: f.Id,
                        fullPath: f.Key
                    },
                    error: null
                }
            } catch (o) {
                if (this.shouldThrowOnError)
                    throw o;
                if (ne(o))
                    return {
                        data: null,
                        error: o
                    };
                throw o
            }
        })
    }
    upload(t, r, n) {
        return A(this, void 0, void 0, function*() {
            return this.uploadOrUpdate("POST", t, r, n)
        })
    }
    uploadToSignedUrl(t, r, n, s) {
        return A(this, void 0, void 0, function*() {
            const o = this._removeEmptyFolders(t)
              , i = this._getFinalPath(o)
              , a = new URL(this.url + `/object/upload/sign/${i}`);
            a.searchParams.set("token", r);
            try {
                let l;
                const u = Object.assign({
                    upsert: Nf.upsert
                }, s)
                  , c = Object.assign(Object.assign({}, this.headers), {
                    "x-upsert": String(u.upsert)
                });
                typeof Blob < "u" && n instanceof Blob ? (l = new FormData,
                l.append("cacheControl", u.cacheControl),
                l.append("", n)) : typeof FormData < "u" && n instanceof FormData ? (l = n,
                l.append("cacheControl", u.cacheControl)) : (l = n,
                c["cache-control"] = `max-age=${u.cacheControl}`,
                c["content-type"] = u.contentType);
                const f = yield pu(this.fetch, a.toString(), l, {
                    headers: c
                });
                return {
                    data: {
                        path: o,
                        fullPath: f.Key
                    },
                    error: null
                }
            } catch (l) {
                if (this.shouldThrowOnError)
                    throw l;
                if (ne(l))
                    return {
                        data: null,
                        error: l
                    };
                throw l
            }
        })
    }
    createSignedUploadUrl(t, r) {
        return A(this, void 0, void 0, function*() {
            try {
                let n = this._getFinalPath(t);
                const s = Object.assign({}, this.headers);
                r != null && r.upsert && (s["x-upsert"] = "true");
                const o = yield pt(this.fetch, `${this.url}/object/upload/sign/${n}`, {}, {
                    headers: s
                })
                  , i = new URL(this.url + o.url)
                  , a = i.searchParams.get("token");
                if (!a)
                    throw new Ac("No token returned by API");
                return {
                    data: {
                        signedUrl: i.toString(),
                        path: t,
                        token: a
                    },
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (ne(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
    update(t, r, n) {
        return A(this, void 0, void 0, function*() {
            return this.uploadOrUpdate("PUT", t, r, n)
        })
    }
    move(t, r, n) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield pt(this.fetch, `${this.url}/object/move`, {
                        bucketId: this.bucketId,
                        sourceKey: t,
                        destinationKey: r,
                        destinationBucket: n == null ? void 0 : n.destinationBucket
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    copy(t, r, n) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: {
                        path: (yield pt(this.fetch, `${this.url}/object/copy`, {
                            bucketId: this.bucketId,
                            sourceKey: t,
                            destinationKey: r,
                            destinationBucket: n == null ? void 0 : n.destinationBucket
                        }, {
                            headers: this.headers
                        })).Key
                    },
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    createSignedUrl(t, r, n) {
        return A(this, void 0, void 0, function*() {
            try {
                let s = this._getFinalPath(t)
                  , o = yield pt(this.fetch, `${this.url}/object/sign/${s}`, Object.assign({
                    expiresIn: r
                }, n != null && n.transform ? {
                    transform: n.transform
                } : {}), {
                    headers: this.headers
                });
                const i = n != null && n.download ? `&download=${n.download === !0 ? "" : n.download}` : "";
                return o = {
                    signedUrl: encodeURI(`${this.url}${o.signedURL}${i}`)
                },
                {
                    data: o,
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    createSignedUrls(t, r, n) {
        return A(this, void 0, void 0, function*() {
            try {
                const s = yield pt(this.fetch, `${this.url}/object/sign/${this.bucketId}`, {
                    expiresIn: r,
                    paths: t
                }, {
                    headers: this.headers
                })
                  , o = n != null && n.download ? `&download=${n.download === !0 ? "" : n.download}` : "";
                return {
                    data: s.map(i => Object.assign(Object.assign({}, i), {
                        signedUrl: i.signedURL ? encodeURI(`${this.url}${i.signedURL}${o}`) : null
                    })),
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    download(t, r) {
        const s = typeof (r == null ? void 0 : r.transform) < "u" ? "render/image/authenticated" : "object"
          , o = this.transformOptsToQueryString((r == null ? void 0 : r.transform) || {})
          , i = o ? `?${o}` : ""
          , a = this._getFinalPath(t)
          , l = () => Vs(this.fetch, `${this.url}/${s}/${a}${i}`, {
            headers: this.headers,
            noResolveJson: !0
        });
        return new Wb(l,this.shouldThrowOnError)
    }
    info(t) {
        return A(this, void 0, void 0, function*() {
            const r = this._getFinalPath(t);
            try {
                const n = yield Vs(this.fetch, `${this.url}/object/info/${r}`, {
                    headers: this.headers
                });
                return {
                    data: hu(n),
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (ne(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
    exists(t) {
        return A(this, void 0, void 0, function*() {
            const r = this._getFinalPath(t);
            try {
                return yield Bb(this.fetch, `${this.url}/object/${r}`, {
                    headers: this.headers
                }),
                {
                    data: !0,
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (ne(n) && n instanceof fu) {
                    const s = n.originalError;
                    if ([400, 404].includes(s == null ? void 0 : s.status))
                        return {
                            data: !1,
                            error: n
                        }
                }
                throw n
            }
        })
    }
    getPublicUrl(t, r) {
        const n = this._getFinalPath(t)
          , s = []
          , o = r != null && r.download ? `download=${r.download === !0 ? "" : r.download}` : "";
        o !== "" && s.push(o);
        const a = typeof (r == null ? void 0 : r.transform) < "u" ? "render/image" : "object"
          , l = this.transformOptsToQueryString((r == null ? void 0 : r.transform) || {});
        l !== "" && s.push(l);
        let u = s.join("&");
        return u !== "" && (u = `?${u}`),
        {
            data: {
                publicUrl: encodeURI(`${this.url}/${a}/public/${n}${u}`)
            }
        }
    }
    remove(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield $c(this.fetch, `${this.url}/object/${this.bucketId}`, {
                        prefixes: t
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    list(t, r, n) {
        return A(this, void 0, void 0, function*() {
            try {
                const s = Object.assign(Object.assign(Object.assign({}, Hb), r), {
                    prefix: t || ""
                });
                return {
                    data: yield pt(this.fetch, `${this.url}/object/list/${this.bucketId}`, s, {
                        headers: this.headers
                    }, n),
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    listV2(t, r) {
        return A(this, void 0, void 0, function*() {
            try {
                const n = Object.assign({}, t);
                return {
                    data: yield pt(this.fetch, `${this.url}/object/list-v2/${this.bucketId}`, n, {
                        headers: this.headers
                    }, r),
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (ne(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
    encodeMetadata(t) {
        return JSON.stringify(t)
    }
    toBase64(t) {
        return typeof Buffer < "u" ? Buffer.from(t).toString("base64") : btoa(t)
    }
    _getFinalPath(t) {
        return `${this.bucketId}/${t.replace(/^\/+/, "")}`
    }
    _removeEmptyFolders(t) {
        return t.replace(/^\/|\/$/g, "").replace(/\/+/g, "/")
    }
    transformOptsToQueryString(t) {
        const r = [];
        return t.width && r.push(`width=${t.width}`),
        t.height && r.push(`height=${t.height}`),
        t.resize && r.push(`resize=${t.resize}`),
        t.format && r.push(`format=${t.format}`),
        t.quality && r.push(`quality=${t.quality}`),
        r.join("&")
    }
}
const $g = "2.76.1"
  , Lg = {
    "X-Client-Info": `storage-js/${$g}`
};
class qb {
    constructor(t, r={}, n, s) {
        this.shouldThrowOnError = !1;
        const o = new URL(t);
        s != null && s.useNewHostname && /supabase\.(co|in|red)$/.test(o.hostname) && !o.hostname.includes("storage.supabase.") && (o.hostname = o.hostname.replace("supabase.", "storage.supabase.")),
        this.url = o.href.replace(/\/$/, ""),
        this.headers = Object.assign(Object.assign({}, Lg), r),
        this.fetch = Ic(n)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    listBuckets() {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Vs(this.fetch, `${this.url}/bucket`, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (t) {
                if (this.shouldThrowOnError)
                    throw t;
                if (ne(t))
                    return {
                        data: null,
                        error: t
                    };
                throw t
            }
        })
    }
    getBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Vs(this.fetch, `${this.url}/bucket/${t}`, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    createBucket(t) {
        return A(this, arguments, void 0, function*(r, n={
            public: !1
        }) {
            try {
                return {
                    data: yield pt(this.fetch, `${this.url}/bucket`, {
                        id: r,
                        name: r,
                        type: n.type,
                        public: n.public,
                        file_size_limit: n.fileSizeLimit,
                        allowed_mime_types: n.allowedMimeTypes
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (s) {
                if (this.shouldThrowOnError)
                    throw s;
                if (ne(s))
                    return {
                        data: null,
                        error: s
                    };
                throw s
            }
        })
    }
    updateBucket(t, r) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield pu(this.fetch, `${this.url}/bucket/${t}`, {
                        id: t,
                        name: t,
                        public: r.public,
                        file_size_limit: r.fileSizeLimit,
                        allowed_mime_types: r.allowedMimeTypes
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (ne(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
    emptyBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield pt(this.fetch, `${this.url}/bucket/${t}/empty`, {}, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    deleteBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield $c(this.fetch, `${this.url}/bucket/${t}`, {}, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
}
class Gb {
    constructor(t, r={}, n) {
        this.shouldThrowOnError = !1,
        this.url = t.replace(/\/$/, ""),
        this.headers = Object.assign(Object.assign({}, Lg), r),
        this.fetch = Ic(n)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    createBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield pt(this.fetch, `${this.url}/bucket`, {
                        name: t
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    listBuckets(t) {
        return A(this, void 0, void 0, function*() {
            try {
                const r = new URLSearchParams;
                (t == null ? void 0 : t.limit) !== void 0 && r.set("limit", t.limit.toString()),
                (t == null ? void 0 : t.offset) !== void 0 && r.set("offset", t.offset.toString()),
                t != null && t.sortColumn && r.set("sortColumn", t.sortColumn),
                t != null && t.sortOrder && r.set("sortOrder", t.sortOrder),
                t != null && t.search && r.set("search", t.search);
                const n = r.toString()
                  , s = n ? `${this.url}/bucket?${n}` : `${this.url}/bucket`
                  , o = yield Vs(this.fetch, s, {
                    headers: this.headers
                });
                return {
                    data: Array.isArray(o) ? o.filter(a => a.type === "ANALYTICS") : [],
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    deleteBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield $c(this.fetch, `${this.url}/bucket/${t}`, {}, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (ne(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
}
const Lc = {
    "X-Client-Info": `storage-js/${$g}`,
    "Content-Type": "application/json"
};
class Dg extends Error {
    constructor(t) {
        super(t),
        this.__isStorageVectorsError = !0,
        this.name = "StorageVectorsError"
    }
}
function Ge(e) {
    return typeof e == "object" && e !== null && "__isStorageVectorsError"in e
}
class Ka extends Dg {
    constructor(t, r, n) {
        super(t),
        this.name = "StorageVectorsApiError",
        this.status = r,
        this.statusCode = n
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            statusCode: this.statusCode
        }
    }
}
class Jb extends Dg {
    constructor(t, r) {
        super(t),
        this.name = "StorageVectorsUnknownError",
        this.originalError = r
    }
}
var Rf;
(function(e) {
    e.InternalError = "InternalError",
    e.S3VectorConflictException = "S3VectorConflictException",
    e.S3VectorNotFoundException = "S3VectorNotFoundException",
    e.S3VectorBucketNotEmpty = "S3VectorBucketNotEmpty",
    e.S3VectorMaxBucketsExceeded = "S3VectorMaxBucketsExceeded",
    e.S3VectorMaxIndexesExceeded = "S3VectorMaxIndexesExceeded"
}
)(Rf || (Rf = {}));
const Dc = e => {
    let t;
    return e ? t = e : typeof fetch > "u" ? t = (...r) => Kn(async () => {
        const {default: n} = await Promise.resolve().then( () => Qr);
        return {
            default: n
        }
    }
    , void 0).then( ({default: n}) => n(...r)) : t = fetch,
    (...r) => t(...r)
}
  , Yb = e => {
    if (typeof e != "object" || e === null)
        return !1;
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
}
  , Of = e => e.msg || e.message || e.error_description || e.error || JSON.stringify(e)
  , Qb = (e, t, r) => A(void 0, void 0, void 0, function*() {
    if (e && typeof e == "object" && "status"in e && "ok"in e && typeof e.status == "number" && !(r != null && r.noResolveJson)) {
        const s = e.status || 500
          , o = e;
        if (typeof o.json == "function")
            o.json().then(i => {
                const a = (i == null ? void 0 : i.statusCode) || (i == null ? void 0 : i.code) || s + "";
                t(new Ka(Of(i),s,a))
            }
            ).catch( () => {
                const i = s + ""
                  , a = o.statusText || `HTTP ${s} error`;
                t(new Ka(a,s,i))
            }
            );
        else {
            const i = s + ""
              , a = o.statusText || `HTTP ${s} error`;
            t(new Ka(a,s,i))
        }
    } else
        t(new Jb(Of(e),e))
})
  , Xb = (e, t, r, n) => {
    const s = {
        method: e,
        headers: (t == null ? void 0 : t.headers) || {}
    };
    return n ? (Yb(n) ? (s.headers = Object.assign({
        "Content-Type": "application/json"
    }, t == null ? void 0 : t.headers),
    s.body = JSON.stringify(n)) : s.body = n,
    Object.assign(Object.assign({}, s), r)) : s
}
;
function Zb(e, t, r, n, s, o) {
    return A(this, void 0, void 0, function*() {
        return new Promise( (i, a) => {
            e(r, Xb(t, n, s, o)).then(l => {
                if (!l.ok)
                    throw l;
                if (n != null && n.noResolveJson)
                    return l;
                const u = l.headers.get("content-type");
                return !u || !u.includes("application/json") ? {} : l.json()
            }
            ).then(l => i(l)).catch(l => Qb(l, a, n))
        }
        )
    })
}
function Je(e, t, r, n, s) {
    return A(this, void 0, void 0, function*() {
        return Zb(e, "POST", t, n, s, r)
    })
}
class e1 {
    constructor(t, r={}, n) {
        this.shouldThrowOnError = !1,
        this.url = t.replace(/\/$/, ""),
        this.headers = Object.assign(Object.assign({}, Lc), r),
        this.fetch = Dc(n)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    createIndex(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: (yield Je(this.fetch, `${this.url}/CreateIndex`, t, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    getIndex(t, r) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/GetIndex`, {
                        vectorBucketName: t,
                        indexName: r
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (Ge(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
    listIndexes(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/ListIndexes`, t, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    deleteIndex(t, r) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: (yield Je(this.fetch, `${this.url}/DeleteIndex`, {
                        vectorBucketName: t,
                        indexName: r
                    }, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (n) {
                if (this.shouldThrowOnError)
                    throw n;
                if (Ge(n))
                    return {
                        data: null,
                        error: n
                    };
                throw n
            }
        })
    }
}
class t1 {
    constructor(t, r={}, n) {
        this.shouldThrowOnError = !1,
        this.url = t.replace(/\/$/, ""),
        this.headers = Object.assign(Object.assign({}, Lc), r),
        this.fetch = Dc(n)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    putVectors(t) {
        return A(this, void 0, void 0, function*() {
            try {
                if (t.vectors.length < 1 || t.vectors.length > 500)
                    throw new Error("Vector batch size must be between 1 and 500 items");
                return {
                    data: (yield Je(this.fetch, `${this.url}/PutVectors`, t, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    getVectors(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/GetVectors`, t, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    listVectors(t) {
        return A(this, void 0, void 0, function*() {
            try {
                if (t.segmentCount !== void 0) {
                    if (t.segmentCount < 1 || t.segmentCount > 16)
                        throw new Error("segmentCount must be between 1 and 16");
                    if (t.segmentIndex !== void 0 && (t.segmentIndex < 0 || t.segmentIndex >= t.segmentCount))
                        throw new Error(`segmentIndex must be between 0 and ${t.segmentCount - 1}`)
                }
                return {
                    data: yield Je(this.fetch, `${this.url}/ListVectors`, t, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    queryVectors(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/QueryVectors`, t, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    deleteVectors(t) {
        return A(this, void 0, void 0, function*() {
            try {
                if (t.keys.length < 1 || t.keys.length > 500)
                    throw new Error("Keys batch size must be between 1 and 500 items");
                return {
                    data: (yield Je(this.fetch, `${this.url}/DeleteVectors`, t, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
}
class r1 {
    constructor(t, r={}, n) {
        this.shouldThrowOnError = !1,
        this.url = t.replace(/\/$/, ""),
        this.headers = Object.assign(Object.assign({}, Lc), r),
        this.fetch = Dc(n)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0,
        this
    }
    createBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: (yield Je(this.fetch, `${this.url}/CreateVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    getBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/GetVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    listBuckets() {
        return A(this, arguments, void 0, function*(t={}) {
            try {
                return {
                    data: yield Je(this.fetch, `${this.url}/ListVectorBuckets`, t, {
                        headers: this.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
    deleteBucket(t) {
        return A(this, void 0, void 0, function*() {
            try {
                return {
                    data: (yield Je(this.fetch, `${this.url}/DeleteVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: this.headers
                    })) || {},
                    error: null
                }
            } catch (r) {
                if (this.shouldThrowOnError)
                    throw r;
                if (Ge(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        })
    }
}
class n1 extends r1 {
    constructor(t, r={}) {
        super(t, r.headers || {}, r.fetch)
    }
    from(t) {
        return new s1(this.url,this.headers,t,this.fetch)
    }
}
class s1 extends e1 {
    constructor(t, r, n, s) {
        super(t, r, s),
        this.vectorBucketName = n
    }
    createIndex(t) {
        const r = Object.create(null, {
            createIndex: {
                get: () => super.createIndex
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.createIndex.call(this, Object.assign(Object.assign({}, t), {
                vectorBucketName: this.vectorBucketName
            }))
        })
    }
    listIndexes() {
        const t = Object.create(null, {
            listIndexes: {
                get: () => super.listIndexes
            }
        });
        return A(this, arguments, void 0, function*(r={}) {
            return t.listIndexes.call(this, Object.assign(Object.assign({}, r), {
                vectorBucketName: this.vectorBucketName
            }))
        })
    }
    getIndex(t) {
        const r = Object.create(null, {
            getIndex: {
                get: () => super.getIndex
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.getIndex.call(this, this.vectorBucketName, t)
        })
    }
    deleteIndex(t) {
        const r = Object.create(null, {
            deleteIndex: {
                get: () => super.deleteIndex
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.deleteIndex.call(this, this.vectorBucketName, t)
        })
    }
    index(t) {
        return new o1(this.url,this.headers,this.vectorBucketName,t,this.fetch)
    }
}
class o1 extends t1 {
    constructor(t, r, n, s, o) {
        super(t, r, o),
        this.vectorBucketName = n,
        this.indexName = s
    }
    putVectors(t) {
        const r = Object.create(null, {
            putVectors: {
                get: () => super.putVectors
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.putVectors.call(this, Object.assign(Object.assign({}, t), {
                vectorBucketName: this.vectorBucketName,
                indexName: this.indexName
            }))
        })
    }
    getVectors(t) {
        const r = Object.create(null, {
            getVectors: {
                get: () => super.getVectors
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.getVectors.call(this, Object.assign(Object.assign({}, t), {
                vectorBucketName: this.vectorBucketName,
                indexName: this.indexName
            }))
        })
    }
    listVectors() {
        const t = Object.create(null, {
            listVectors: {
                get: () => super.listVectors
            }
        });
        return A(this, arguments, void 0, function*(r={}) {
            return t.listVectors.call(this, Object.assign(Object.assign({}, r), {
                vectorBucketName: this.vectorBucketName,
                indexName: this.indexName
            }))
        })
    }
    queryVectors(t) {
        const r = Object.create(null, {
            queryVectors: {
                get: () => super.queryVectors
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.queryVectors.call(this, Object.assign(Object.assign({}, t), {
                vectorBucketName: this.vectorBucketName,
                indexName: this.indexName
            }))
        })
    }
    deleteVectors(t) {
        const r = Object.create(null, {
            deleteVectors: {
                get: () => super.deleteVectors
            }
        });
        return A(this, void 0, void 0, function*() {
            return r.deleteVectors.call(this, Object.assign(Object.assign({}, t), {
                vectorBucketName: this.vectorBucketName,
                indexName: this.indexName
            }))
        })
    }
}
class i1 extends qb {
    constructor(t, r={}, n, s) {
        super(t, r, n, s)
    }
    from(t) {
        return new Kb(this.url,this.headers,t,this.fetch)
    }
    get vectors() {
        return new n1(this.url + "/vector",{
            headers: this.headers,
            fetch: this.fetch
        })
    }
    get analytics() {
        return new Gb(this.url + "/iceberg",this.headers,this.fetch)
    }
}
const a1 = "2.76.1";
let ds = "";
typeof Deno < "u" ? ds = "deno" : typeof document < "u" ? ds = "web" : typeof navigator < "u" && navigator.product === "ReactNative" ? ds = "react-native" : ds = "node";
const l1 = {
    "X-Client-Info": `supabase-js-${ds}/${a1}`
}
  , u1 = {
    headers: l1
}
  , c1 = {
    schema: "public"
}
  , d1 = {
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    flowType: "implicit"
}
  , f1 = {}
  , h1 = e => {
    let t;
    return e ? t = e : typeof fetch > "u" ? t = wg : t = fetch,
    (...r) => t(...r)
}
  , p1 = () => typeof Headers > "u" ? xg : Headers
  , m1 = (e, t, r) => {
    const n = h1(r)
      , s = p1();
    return async (o, i) => {
        var a;
        const l = (a = await t()) !== null && a !== void 0 ? a : e;
        let u = new s(i == null ? void 0 : i.headers);
        return u.has("apikey") || u.set("apikey", e),
        u.has("Authorization") || u.set("Authorization", `Bearer ${l}`),
        n(o, Object.assign(Object.assign({}, i), {
            headers: u
        }))
    }
}
;
function g1(e) {
    return e.endsWith("/") ? e : e + "/"
}
function v1(e, t) {
    var r, n;
    const {db: s, auth: o, realtime: i, global: a} = e
      , {db: l, auth: u, realtime: c, global: f} = t
      , h = {
        db: Object.assign(Object.assign({}, l), s),
        auth: Object.assign(Object.assign({}, u), o),
        realtime: Object.assign(Object.assign({}, c), i),
        storage: {},
        global: Object.assign(Object.assign(Object.assign({}, f), a), {
            headers: Object.assign(Object.assign({}, (r = f == null ? void 0 : f.headers) !== null && r !== void 0 ? r : {}), (n = a == null ? void 0 : a.headers) !== null && n !== void 0 ? n : {})
        }),
        accessToken: async () => ""
    };
    return e.accessToken ? h.accessToken = e.accessToken : delete h.accessToken,
    h
}
function y1(e) {
    const t = e == null ? void 0 : e.trim();
    if (!t)
        throw new Error("supabaseUrl is required.");
    if (!t.match(/^https?:\/\//i))
        throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
    try {
        return new URL(g1(t))
    } catch {
        throw Error("Invalid supabaseUrl: Provided URL is malformed.")
    }
}
const Ug = "2.76.1"
  , on = 30 * 1e3
  , mu = 3
  , qa = mu * on
  , w1 = "http://localhost:9999"
  , x1 = "supabase.auth.token"
  , _1 = {
    "X-Client-Info": `gotrue-js/${Ug}`
}
  , gu = "X-Supabase-Api-Version"
  , Mg = {
    "2024-01-01": {
        timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
        name: "2024-01-01"
    }
}
  , b1 = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i
  , k1 = 10 * 60 * 1e3;
class Ws extends Error {
    constructor(t, r, n) {
        super(t),
        this.__isAuthError = !0,
        this.name = "AuthError",
        this.status = r,
        this.code = n
    }
}
function $(e) {
    return typeof e == "object" && e !== null && "__isAuthError"in e
}
class E1 extends Ws {
    constructor(t, r, n) {
        super(t, r, n),
        this.name = "AuthApiError",
        this.status = r,
        this.code = n
    }
}
function S1(e) {
    return $(e) && e.name === "AuthApiError"
}
class Ar extends Ws {
    constructor(t, r) {
        super(t),
        this.name = "AuthUnknownError",
        this.originalError = r
    }
}
class kr extends Ws {
    constructor(t, r, n, s) {
        super(t, n, s),
        this.name = r,
        this.status = n
    }
}
class tr extends kr {
    constructor() {
        super("Auth session missing!", "AuthSessionMissingError", 400, void 0)
    }
}
function C1(e) {
    return $(e) && e.name === "AuthSessionMissingError"
}
class en extends kr {
    constructor() {
        super("Auth session or user missing", "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz", 500, void 0)
    }
}
class Lo extends kr {
    constructor(t) {
        super(t, "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz", 400, void 0)
    }
}
class Do extends kr {
    constructor(t, r=null) {
        super(t, "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz", 500, void 0),
        this.details = null,
        this.details = r
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            details: this.details
        }
    }
}
function T1(e) {
    return $(e) && e.name === "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz"
}
class Af extends kr {
    constructor(t, r=null) {
        super(t, "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz", 500, void 0),
        this.details = null,
        this.details = r
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            details: this.details
        }
    }
}
class vu extends kr {
    constructor(t, r) {
        super(t, "AuthRetryableFetchError", r, void 0)
    }
}
function Ga(e) {
    return $(e) && e.name === "AuthRetryableFetchError"
}
class If extends kr {
    constructor(t, r, n) {
        super(t, "AuthWeakPasswordError", r, "weak_password"),
        this.reasons = n
    }
}
class yu extends kr {
    constructor(t) {
        super(t, "AuthInvalidJwtError", 400, "invalid_jwt")
    }
}
const Di = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split("")
  , $f = ` 	
\r=`.split("")
  , j1 = ( () => {
    const e = new Array(128);
    for (let t = 0; t < e.length; t += 1)
        e[t] = -1;
    for (let t = 0; t < $f.length; t += 1)
        e[$f[t].charCodeAt(0)] = -2;
    for (let t = 0; t < Di.length; t += 1)
        e[Di[t].charCodeAt(0)] = t;
    return e
}
)();
function Lf(e, t, r) {
    if (e !== null)
        for (t.queue = t.queue << 8 | e,
        t.queuedBits += 8; t.queuedBits >= 6; ) {
            const n = t.queue >> t.queuedBits - 6 & 63;
            r(Di[n]),
            t.queuedBits -= 6
        }
    else if (t.queuedBits > 0)
        for (t.queue = t.queue << 6 - t.queuedBits,
        t.queuedBits = 6; t.queuedBits >= 6; ) {
            const n = t.queue >> t.queuedBits - 6 & 63;
            r(Di[n]),
            t.queuedBits -= 6
        }
}
function Fg(e, t, r) {
    const n = j1[e];
    if (n > -1)
        for (t.queue = t.queue << 6 | n,
        t.queuedBits += 6; t.queuedBits >= 8; )
            r(t.queue >> t.queuedBits - 8 & 255),
            t.queuedBits -= 8;
    else {
        if (n === -2)
            return;
        throw new Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`)
    }
}
function Df(e) {
    const t = []
      , r = i => {
        t.push(String.fromCodePoint(i))
    }
      , n = {
        utf8seq: 0,
        codepoint: 0
    }
      , s = {
        queue: 0,
        queuedBits: 0
    }
      , o = i => {
        R1(i, n, r)
    }
    ;
    for (let i = 0; i < e.length; i += 1)
        Fg(e.charCodeAt(i), s, o);
    return t.join("")
}
function P1(e, t) {
    if (e <= 127) {
        t(e);
        return
    } else if (e <= 2047) {
        t(192 | e >> 6),
        t(128 | e & 63);
        return
    } else if (e <= 65535) {
        t(224 | e >> 12),
        t(128 | e >> 6 & 63),
        t(128 | e & 63);
        return
    } else if (e <= 1114111) {
        t(240 | e >> 18),
        t(128 | e >> 12 & 63),
        t(128 | e >> 6 & 63),
        t(128 | e & 63);
        return
    }
    throw new Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`)
}
function N1(e, t) {
    for (let r = 0; r < e.length; r += 1) {
        let n = e.charCodeAt(r);
        if (n > 55295 && n <= 56319) {
            const s = (n - 55296) * 1024 & 65535;
            n = (e.charCodeAt(r + 1) - 56320 & 65535 | s) + 65536,
            r += 1
        }
        P1(n, t)
    }
}
function R1(e, t, r) {
    if (t.utf8seq === 0) {
        if (e <= 127) {
            r(e);
            return
        }
        for (let n = 1; n < 6; n += 1)
            if (!(e >> 7 - n & 1)) {
                t.utf8seq = n;
                break
            }
        if (t.utf8seq === 2)
            t.codepoint = e & 31;
        else if (t.utf8seq === 3)
            t.codepoint = e & 15;
        else if (t.utf8seq === 4)
            t.codepoint = e & 7;
        else
            throw new Error("Invalid UTF-8 sequence");
        t.utf8seq -= 1
    } else if (t.utf8seq > 0) {
        if (e <= 127)
            throw new Error("Invalid UTF-8 sequence");
        t.codepoint = t.codepoint << 6 | e & 63,
        t.utf8seq -= 1,
        t.utf8seq === 0 && r(t.codepoint)
    }
}
function Cn(e) {
    const t = []
      , r = {
        queue: 0,
        queuedBits: 0
    }
      , n = s => {
        t.push(s)
    }
    ;
    for (let s = 0; s < e.length; s += 1)
        Fg(e.charCodeAt(s), r, n);
    return new Uint8Array(t)
}
function O1(e) {
    const t = [];
    return N1(e, r => t.push(r)),
    new Uint8Array(t)
}
function Dr(e) {
    const t = []
      , r = {
        queue: 0,
        queuedBits: 0
    }
      , n = s => {
        t.push(s)
    }
    ;
    return e.forEach(s => Lf(s, r, n)),
    Lf(null, r, n),
    t.join("")
}
function A1(e) {
    return Math.round(Date.now() / 1e3) + e
}
function I1() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
        const t = Math.random() * 16 | 0;
        return (e == "x" ? t : t & 3 | 8).toString(16)
    })
}
const Ve = () => typeof window < "u" && typeof document < "u"
  , Tr = {
    tested: !1,
    writable: !1
}
  , zg = () => {
    if (!Ve())
        return !1;
    try {
        if (typeof globalThis.localStorage != "object")
            return !1
    } catch {
        return !1
    }
    if (Tr.tested)
        return Tr.writable;
    const e = `lswt-${Math.random()}${Math.random()}`;
    try {
        globalThis.localStorage.setItem(e, e),
        globalThis.localStorage.removeItem(e),
        Tr.tested = !0,
        Tr.writable = !0
    } catch {
        Tr.tested = !0,
        Tr.writable = !1
    }
    return Tr.writable
}
;
function $1(e) {
    const t = {}
      , r = new URL(e);
    if (r.hash && r.hash[0] === "#")
        try {
            new URLSearchParams(r.hash.substring(1)).forEach( (s, o) => {
                t[o] = s
            }
            )
        } catch {}
    return r.searchParams.forEach( (n, s) => {
        t[s] = n
    }
    ),
    t
}
const Bg = e => {
    let t;
    return e ? t = e : typeof fetch > "u" ? t = (...r) => Kn(async () => {
        const {default: n} = await Promise.resolve().then( () => Qr);
        return {
            default: n
        }
    }
    , void 0).then( ({default: n}) => n(...r)) : t = fetch,
    (...r) => t(...r)
}
  , L1 = e => typeof e == "object" && e !== null && "status"in e && "ok"in e && "json"in e && typeof e.json == "function"
  , an = async (e, t, r) => {
    await e.setItem(t, JSON.stringify(r))
}
  , jr = async (e, t) => {
    const r = await e.getItem(t);
    if (!r)
        return null;
    try {
        return JSON.parse(r)
    } catch {
        return r
    }
}
  , er = async (e, t) => {
    await e.removeItem(t)
}
;
class la {
    constructor() {
        this.promise = new la.promiseConstructor( (t, r) => {
            this.resolve = t,
            this.reject = r
        }
        )
    }
}
la.promiseConstructor = Promise;
function Ja(e) {
    const t = e.split(".");
    if (t.length !== 3)
        throw new yu("Invalid JWT structure");
    for (let n = 0; n < t.length; n++)
        if (!b1.test(t[n]))
            throw new yu("JWT not in base64url format");
    return {
        header: JSON.parse(Df(t[0])),
        payload: JSON.parse(Df(t[1])),
        signature: Cn(t[2]),
        raw: {
            header: t[0],
            payload: t[1]
        }
    }
}
async function D1(e) {
    return await new Promise(t => {
        setTimeout( () => t(null), e)
    }
    )
}
function U1(e, t) {
    return new Promise( (n, s) => {
        (async () => {
            for (let o = 0; o < 1 / 0; o++)
                try {
                    const i = await e(o);
                    if (!t(o, null, i)) {
                        n(i);
                        return
                    }
                } catch (i) {
                    if (!t(o, i)) {
                        s(i);
                        return
                    }
                }
        }
        )()
    }
    )
}
function M1(e) {
    return ("0" + e.toString(16)).substr(-2)
}
function F1() {
    const t = new Uint32Array(56);
    if (typeof crypto > "u") {
        const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~"
          , n = r.length;
        let s = "";
        for (let o = 0; o < 56; o++)
            s += r.charAt(Math.floor(Math.random() * n));
        return s
    }
    return crypto.getRandomValues(t),
    Array.from(t, M1).join("")
}
async function z1(e) {
    const r = new TextEncoder().encode(e)
      , n = await crypto.subtle.digest("SHA-256", r)
      , s = new Uint8Array(n);
    return Array.from(s).map(o => String.fromCharCode(o)).join("")
}
async function B1(e) {
    if (!(typeof crypto < "u" && typeof crypto.subtle < "u" && typeof TextEncoder < "u"))
        return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),
        e;
    const r = await z1(e);
    return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}
async function tn(e, t, r=!1) {
    const n = F1();
    let s = n;
    r && (s += "/PASSWORD_RECOVERY"),
    await an(e, `${t}-code-verifier`, s);
    const o = await B1(n);
    return [o, n === o ? "plain" : "s256"]
}
const V1 = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function W1(e) {
    const t = e.headers.get(gu);
    if (!t || !t.match(V1))
        return null;
    try {
        return new Date(`${t}T00:00:00.0Z`)
    } catch {
        return null
    }
}
function H1(e) {
    if (!e)
        throw new Error("Missing exp claim");
    const t = Math.floor(Date.now() / 1e3);
    if (e <= t)
        throw new Error("JWT has expired")
}
function K1(e) {
    switch (e) {
    case "RS256":
        return {
            name: "RSASSA-PKCS1-v1_5",
            hash: {
                name: "SHA-256"
            }
        };
    case "ES256":
        return {
            name: "ECDSA",
            namedCurve: "P-256",
            hash: {
                name: "SHA-256"
            }
        };
    default:
        throw new Error("Invalid alg claim")
    }
}
const q1 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function rn(e) {
    if (!q1.test(e))
        throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")
}
function Ya() {
    const e = {};
    return new Proxy(e,{
        get: (t, r) => {
            if (r === "__isUserNotAvailableProxy")
                return !0;
            if (typeof r == "symbol") {
                const n = r.toString();
                if (n === "Symbol(Symbol.toPrimitive)" || n === "Symbol(Symbol.toStringTag)" || n === "Symbol(util.inspect.custom)")
                    return
            }
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${r}" property of the session object is not supported. Please use getUser() instead.`)
        }
        ,
        set: (t, r) => {
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)
        }
        ,
        deleteProperty: (t, r) => {
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)
        }
    })
}
function Uf(e) {
    return JSON.parse(JSON.stringify(e))
}
const Rr = e => e.msg || e.message || e.error_description || e.error || JSON.stringify(e)
  , G1 = [502, 503, 504];
async function Mf(e) {
    var t;
    if (!L1(e))
        throw new vu(Rr(e),0);
    if (G1.includes(e.status))
        throw new vu(Rr(e),e.status);
    let r;
    try {
        r = await e.json()
    } catch (o) {
        throw new Ar(Rr(o),o)
    }
    let n;
    const s = W1(e);
    if (s && s.getTime() >= Mg["2024-01-01"].timestamp && typeof r == "object" && r && typeof r.code == "string" ? n = r.code : typeof r == "object" && r && typeof r.error_code == "string" && (n = r.error_code),
    n) {
        if (n === "weak_password")
            throw new If(Rr(r),e.status,((t = r.weak_password) === null || t === void 0 ? void 0 : t.reasons) || []);
        if (n === "session_not_found")
            throw new tr
    } else if (typeof r == "object" && r && typeof r.weak_password == "object" && r.weak_password && Array.isArray(r.weak_password.reasons) && r.weak_password.reasons.length && r.weak_password.reasons.reduce( (o, i) => o && typeof i == "string", !0))
        throw new If(Rr(r),e.status,r.weak_password.reasons);
    throw new E1(Rr(r),e.status || 500,n)
}
const J1 = (e, t, r, n) => {
    const s = {
        method: e,
        headers: (t == null ? void 0 : t.headers) || {}
    };
    return e === "GET" ? s : (s.headers = Object.assign({
        "Content-Type": "application/json;charset=UTF-8"
    }, t == null ? void 0 : t.headers),
    s.body = JSON.stringify(n),
    Object.assign(Object.assign({}, s), r))
}
;
async function D(e, t, r, n) {
    var s;
    const o = Object.assign({}, n == null ? void 0 : n.headers);
    o[gu] || (o[gu] = Mg["2024-01-01"].name),
    n != null && n.jwt && (o.Authorization = `Bearer ${n.jwt}`);
    const i = (s = n == null ? void 0 : n.query) !== null && s !== void 0 ? s : {};
    n != null && n.redirectTo && (i.redirect_to = n.redirectTo);
    const a = Object.keys(i).length ? "?" + new URLSearchParams(i).toString() : ""
      , l = await Y1(e, t, r + a, {
        headers: o,
        noResolveJson: n == null ? void 0 : n.noResolveJson
    }, {}, n == null ? void 0 : n.body);
    return n != null && n.xform ? n == null ? void 0 : n.xform(l) : {
        data: Object.assign({}, l),
        error: null
    }
}
async function Y1(e, t, r, n, s, o) {
    const i = J1(t, n, s, o);
    let a;
    try {
        a = await e(r, Object.assign({}, i))
    } catch (l) {
        throw console.error(l),
        new vu(Rr(l),0)
    }
    if (a.ok || await Mf(a),
    n != null && n.noResolveJson)
        return a;
    try {
        return await a.json()
    } catch (l) {
        await Mf(l)
    }
}
function ft(e) {
    var t;
    let r = null;
    Z1(e) && (r = Object.assign({}, e),
    e.expires_at || (r.expires_at = A1(e.expires_in)));
    const n = (t = e.user) !== null && t !== void 0 ? t : e;
    return {
        data: {
            session: r,
            user: n
        },
        error: null
    }
}
function Ff(e) {
    const t = ft(e);
    return !t.error && e.weak_password && typeof e.weak_password == "object" && Array.isArray(e.weak_password.reasons) && e.weak_password.reasons.length && e.weak_password.message && typeof e.weak_password.message == "string" && e.weak_password.reasons.reduce( (r, n) => r && typeof n == "string", !0) && (t.data.weak_password = e.weak_password),
    t
}
function ir(e) {
    var t;
    return {
        data: {
            user: (t = e.user) !== null && t !== void 0 ? t : e
        },
        error: null
    }
}
function Q1(e) {
    return {
        data: e,
        error: null
    }
}
function X1(e) {
    const {action_link: t, email_otp: r, hashed_token: n, redirect_to: s, verification_type: o} = e
      , i = Hn(e, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"])
      , a = {
        action_link: t,
        email_otp: r,
        hashed_token: n,
        redirect_to: s,
        verification_type: o
    }
      , l = Object.assign({}, i);
    return {
        data: {
            properties: a,
            user: l
        },
        error: null
    }
}
function zf(e) {
    return e
}
function Z1(e) {
    return e.access_token && e.refresh_token && e.expires_in
}
const Qa = ["global", "local", "others"];
class ek {
    constructor({url: t="", headers: r={}, fetch: n}) {
        this.url = t,
        this.headers = r,
        this.fetch = Bg(n),
        this.mfa = {
            listFactors: this._listFactors.bind(this),
            deleteFactor: this._deleteFactor.bind(this)
        },
        this.oauth = {
            listClients: this._listOAuthClients.bind(this),
            createClient: this._createOAuthClient.bind(this),
            getClient: this._getOAuthClient.bind(this),
            deleteClient: this._deleteOAuthClient.bind(this),
            regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
        }
    }
    async signOut(t, r=Qa[0]) {
        if (Qa.indexOf(r) < 0)
            throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Qa.join(", ")}`);
        try {
            return await D(this.fetch, "POST", `${this.url}/logout?scope=${r}`, {
                headers: this.headers,
                jwt: t,
                noResolveJson: !0
            }),
            {
                data: null,
                error: null
            }
        } catch (n) {
            if ($(n))
                return {
                    data: null,
                    error: n
                };
            throw n
        }
    }
    async inviteUserByEmail(t, r={}) {
        try {
            return await D(this.fetch, "POST", `${this.url}/invite`, {
                body: {
                    email: t,
                    data: r.data
                },
                headers: this.headers,
                redirectTo: r.redirectTo,
                xform: ir
            })
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        user: null
                    },
                    error: n
                };
            throw n
        }
    }
    async generateLink(t) {
        try {
            const {options: r} = t
              , n = Hn(t, ["options"])
              , s = Object.assign(Object.assign({}, n), r);
            return "newEmail"in n && (s.new_email = n == null ? void 0 : n.newEmail,
            delete s.newEmail),
            await D(this.fetch, "POST", `${this.url}/admin/generate_link`, {
                body: s,
                headers: this.headers,
                xform: X1,
                redirectTo: r == null ? void 0 : r.redirectTo
            })
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        properties: null,
                        user: null
                    },
                    error: r
                };
            throw r
        }
    }
    async createUser(t) {
        try {
            return await D(this.fetch, "POST", `${this.url}/admin/users`, {
                body: t,
                headers: this.headers,
                xform: ir
            })
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null
                    },
                    error: r
                };
            throw r
        }
    }
    async listUsers(t) {
        var r, n, s, o, i, a, l;
        try {
            const u = {
                nextPage: null,
                lastPage: 0,
                total: 0
            }
              , c = await D(this.fetch, "GET", `${this.url}/admin/users`, {
                headers: this.headers,
                noResolveJson: !0,
                query: {
                    page: (n = (r = t == null ? void 0 : t.page) === null || r === void 0 ? void 0 : r.toString()) !== null && n !== void 0 ? n : "",
                    per_page: (o = (s = t == null ? void 0 : t.perPage) === null || s === void 0 ? void 0 : s.toString()) !== null && o !== void 0 ? o : ""
                },
                xform: zf
            });
            if (c.error)
                throw c.error;
            const f = await c.json()
              , h = (i = c.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0
              , g = (l = (a = c.headers.get("link")) === null || a === void 0 ? void 0 : a.split(",")) !== null && l !== void 0 ? l : [];
            return g.length > 0 && (g.forEach(x => {
                const w = parseInt(x.split(";")[0].split("=")[1].substring(0, 1))
                  , b = JSON.parse(x.split(";")[1].split("=")[1]);
                u[`${b}Page`] = w
            }
            ),
            u.total = parseInt(h)),
            {
                data: Object.assign(Object.assign({}, f), u),
                error: null
            }
        } catch (u) {
            if ($(u))
                return {
                    data: {
                        users: []
                    },
                    error: u
                };
            throw u
        }
    }
    async getUserById(t) {
        rn(t);
        try {
            return await D(this.fetch, "GET", `${this.url}/admin/users/${t}`, {
                headers: this.headers,
                xform: ir
            })
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null
                    },
                    error: r
                };
            throw r
        }
    }
    async updateUserById(t, r) {
        rn(t);
        try {
            return await D(this.fetch, "PUT", `${this.url}/admin/users/${t}`, {
                body: r,
                headers: this.headers,
                xform: ir
            })
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        user: null
                    },
                    error: n
                };
            throw n
        }
    }
    async deleteUser(t, r=!1) {
        rn(t);
        try {
            return await D(this.fetch, "DELETE", `${this.url}/admin/users/${t}`, {
                headers: this.headers,
                body: {
                    should_soft_delete: r
                },
                xform: ir
            })
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        user: null
                    },
                    error: n
                };
            throw n
        }
    }
    async _listFactors(t) {
        rn(t.userId);
        try {
            const {data: r, error: n} = await D(this.fetch, "GET", `${this.url}/admin/users/${t.userId}/factors`, {
                headers: this.headers,
                xform: s => ({
                    data: {
                        factors: s
                    },
                    error: null
                })
            });
            return {
                data: r,
                error: n
            }
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _deleteFactor(t) {
        rn(t.userId),
        rn(t.id);
        try {
            return {
                data: await D(this.fetch, "DELETE", `${this.url}/admin/users/${t.userId}/factors/${t.id}`, {
                    headers: this.headers
                }),
                error: null
            }
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _listOAuthClients(t) {
        var r, n, s, o, i, a, l;
        try {
            const u = {
                nextPage: null,
                lastPage: 0,
                total: 0
            }
              , c = await D(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
                headers: this.headers,
                noResolveJson: !0,
                query: {
                    page: (n = (r = t == null ? void 0 : t.page) === null || r === void 0 ? void 0 : r.toString()) !== null && n !== void 0 ? n : "",
                    per_page: (o = (s = t == null ? void 0 : t.perPage) === null || s === void 0 ? void 0 : s.toString()) !== null && o !== void 0 ? o : ""
                },
                xform: zf
            });
            if (c.error)
                throw c.error;
            const f = await c.json()
              , h = (i = c.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0
              , g = (l = (a = c.headers.get("link")) === null || a === void 0 ? void 0 : a.split(",")) !== null && l !== void 0 ? l : [];
            return g.length > 0 && (g.forEach(x => {
                const w = parseInt(x.split(";")[0].split("=")[1].substring(0, 1))
                  , b = JSON.parse(x.split(";")[1].split("=")[1]);
                u[`${b}Page`] = w
            }
            ),
            u.total = parseInt(h)),
            {
                data: Object.assign(Object.assign({}, f), u),
                error: null
            }
        } catch (u) {
            if ($(u))
                return {
                    data: {
                        clients: []
                    },
                    error: u
                };
            throw u
        }
    }
    async _createOAuthClient(t) {
        try {
            return await D(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
                body: t,
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _getOAuthClient(t) {
        try {
            return await D(this.fetch, "GET", `${this.url}/admin/oauth/clients/${t}`, {
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _deleteOAuthClient(t) {
        try {
            return await D(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${t}`, {
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _regenerateOAuthClientSecret(t) {
        try {
            return await D(this.fetch, "POST", `${this.url}/admin/oauth/clients/${t}/regenerate_secret`, {
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
}
function Bf(e={}) {
    return {
        getItem: t => e[t] || null,
        setItem: (t, r) => {
            e[t] = r
        }
        ,
        removeItem: t => {
            delete e[t]
        }
    }
}
const nn = {
    debug: !!(globalThis && zg() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug") === "true")
};
class Vg extends Error {
    constructor(t) {
        super(t),
        this.isAcquireTimeout = !0
    }
}
class tk extends Vg {
}
async function rk(e, t, r) {
    nn.debug && console.log("@supabase/gotrue-js: navigatorLock: acquire lock", e, t);
    const n = new globalThis.AbortController;
    return t > 0 && setTimeout( () => {
        n.abort(),
        nn.debug && console.log("@supabase/gotrue-js: navigatorLock acquire timed out", e)
    }
    , t),
    await Promise.resolve().then( () => globalThis.navigator.locks.request(e, t === 0 ? {
        mode: "exclusive",
        ifAvailable: !0
    } : {
        mode: "exclusive",
        signal: n.signal
    }, async s => {
        if (s) {
            nn.debug && console.log("@supabase/gotrue-js: navigatorLock: acquired", e, s.name);
            try {
                return await r()
            } finally {
                nn.debug && console.log("@supabase/gotrue-js: navigatorLock: released", e, s.name)
            }
        } else {
            if (t === 0)
                throw nn.debug && console.log("@supabase/gotrue-js: navigatorLock: not immediately available", e),
                new tk(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);
            if (nn.debug)
                try {
                    const o = await globalThis.navigator.locks.query();
                    console.log("@supabase/gotrue-js: Navigator LockManager state", JSON.stringify(o, null, "  "))
                } catch (o) {
                    console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state", o)
                }
            return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),
            await r()
        }
    }
    ))
}
function nk() {
    if (typeof globalThis != "object")
        try {
            Object.defineProperty(Object.prototype, "__magic__", {
                get: function() {
                    return this
                },
                configurable: !0
            }),
            __magic__.globalThis = __magic__,
            delete Object.prototype.__magic__
        } catch {
            typeof self < "u" && (self.globalThis = self)
        }
}
function Wg(e) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(e))
        throw new Error(`@supabase/auth-js: Address "${e}" is invalid.`);
    return e.toLowerCase()
}
function sk(e) {
    return parseInt(e, 16)
}
function ok(e) {
    const t = new TextEncoder().encode(e);
    return "0x" + Array.from(t, n => n.toString(16).padStart(2, "0")).join("")
}
function ik(e) {
    var t;
    const {chainId: r, domain: n, expirationTime: s, issuedAt: o=new Date, nonce: i, notBefore: a, requestId: l, resources: u, scheme: c, uri: f, version: h} = e;
    {
        if (!Number.isInteger(r))
            throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r}`);
        if (!n)
            throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
        if (i && i.length < 8)
            throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${i}`);
        if (!f)
            throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
        if (h !== "1")
            throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${h}`);
        if (!((t = e.statement) === null || t === void 0) && t.includes(`
`))
            throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`)
    }
    const g = Wg(e.address)
      , x = c ? `${c}://${n}` : n
      , w = e.statement ? `${e.statement}
` : ""
      , b = `${x} wants you to sign in with your Ethereum account:
${g}

${w}`;
    let v = `URI: ${f}
Version: ${h}
Chain ID: ${r}${i ? `
Nonce: ${i}` : ""}
Issued At: ${o.toISOString()}`;
    if (s && (v += `
Expiration Time: ${s.toISOString()}`),
    a && (v += `
Not Before: ${a.toISOString()}`),
    l && (v += `
Request ID: ${l}`),
    u) {
        let p = `
Resources:`;
        for (const m of u) {
            if (!m || typeof m != "string")
                throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${m}`);
            p += `
- ${m}`
        }
        v += p
    }
    return `${b}
${v}`
}
class fe extends Error {
    constructor({message: t, code: r, cause: n, name: s}) {
        var o;
        super(t, {
            cause: n
        }),
        this.__isWebAuthnError = !0,
        this.name = (o = s ?? (n instanceof Error ? n.name : void 0)) !== null && o !== void 0 ? o : "Unknown Error",
        this.code = r
    }
}
class Ui extends fe {
    constructor(t, r) {
        super({
            code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
            cause: r,
            message: t
        }),
        this.name = "WebAuthnUnknownError",
        this.originalError = r
    }
}
function ak({error: e, options: t}) {
    var r, n, s;
    const {publicKey: o} = t;
    if (!o)
        throw Error("options was missing required publicKey property");
    if (e.name === "AbortError") {
        if (t.signal instanceof AbortSignal)
            return new fe({
                message: "Registration ceremony was sent an abort signal",
                code: "ERROR_CEREMONY_ABORTED",
                cause: e
            })
    } else if (e.name === "ConstraintError") {
        if (((r = o.authenticatorSelection) === null || r === void 0 ? void 0 : r.requireResidentKey) === !0)
            return new fe({
                message: "Discoverable credentials were required but no available authenticator supported it",
                code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
                cause: e
            });
        if (t.mediation === "conditional" && ((n = o.authenticatorSelection) === null || n === void 0 ? void 0 : n.userVerification) === "required")
            return new fe({
                message: "User verification was required during automatic registration but it could not be performed",
                code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
                cause: e
            });
        if (((s = o.authenticatorSelection) === null || s === void 0 ? void 0 : s.userVerification) === "required")
            return new fe({
                message: "User verification was required but no available authenticator supported it",
                code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
                cause: e
            })
    } else {
        if (e.name === "InvalidStateError")
            return new fe({
                message: "The authenticator was previously registered",
                code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
                cause: e
            });
        if (e.name === "NotAllowedError")
            return new fe({
                message: e.message,
                code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
                cause: e
            });
        if (e.name === "NotSupportedError")
            return o.pubKeyCredParams.filter(a => a.type === "public-key").length === 0 ? new fe({
                message: 'No entry in pubKeyCredParams was of type "public-key"',
                code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
                cause: e
            }) : new fe({
                message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
                code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
                cause: e
            });
        if (e.name === "SecurityError") {
            const i = window.location.hostname;
            if (Hg(i)) {
                if (o.rp.id !== i)
                    return new fe({
                        message: `The RP ID "${o.rp.id}" is invalid for this domain`,
                        code: "ERROR_INVALID_RP_ID",
                        cause: e
                    })
            } else
                return new fe({
                    message: `${window.location.hostname} is an invalid domain`,
                    code: "ERROR_INVALID_DOMAIN",
                    cause: e
                })
        } else if (e.name === "TypeError") {
            if (o.user.id.byteLength < 1 || o.user.id.byteLength > 64)
                return new fe({
                    message: "User ID was not between 1 and 64 characters",
                    code: "ERROR_INVALID_USER_ID_LENGTH",
                    cause: e
                })
        } else if (e.name === "UnknownError")
            return new fe({
                message: "The authenticator was unable to process the specified options, or could not create a new credential",
                code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
                cause: e
            })
    }
    return new fe({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: e
    })
}
function lk({error: e, options: t}) {
    const {publicKey: r} = t;
    if (!r)
        throw Error("options was missing required publicKey property");
    if (e.name === "AbortError") {
        if (t.signal instanceof AbortSignal)
            return new fe({
                message: "Authentication ceremony was sent an abort signal",
                code: "ERROR_CEREMONY_ABORTED",
                cause: e
            })
    } else {
        if (e.name === "NotAllowedError")
            return new fe({
                message: e.message,
                code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
                cause: e
            });
        if (e.name === "SecurityError") {
            const n = window.location.hostname;
            if (Hg(n)) {
                if (r.rpId !== n)
                    return new fe({
                        message: `The RP ID "${r.rpId}" is invalid for this domain`,
                        code: "ERROR_INVALID_RP_ID",
                        cause: e
                    })
            } else
                return new fe({
                    message: `${window.location.hostname} is an invalid domain`,
                    code: "ERROR_INVALID_DOMAIN",
                    cause: e
                })
        } else if (e.name === "UnknownError")
            return new fe({
                message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
                code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
                cause: e
            })
    }
    return new fe({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: e
    })
}
class uk {
    createNewAbortSignal() {
        if (this.controller) {
            const r = new Error("Cancelling existing WebAuthn API call for new one");
            r.name = "AbortError",
            this.controller.abort(r)
        }
        const t = new AbortController;
        return this.controller = t,
        t.signal
    }
    cancelCeremony() {
        if (this.controller) {
            const t = new Error("Manually cancelling existing WebAuthn API call");
            t.name = "AbortError",
            this.controller.abort(t),
            this.controller = void 0
        }
    }
}
const ck = new uk;
function dk(e) {
    if (!e)
        throw new Error("Credential creation options are required");
    if (typeof PublicKeyCredential < "u" && "parseCreationOptionsFromJSON"in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function")
        return PublicKeyCredential.parseCreationOptionsFromJSON(e);
    const {challenge: t, user: r, excludeCredentials: n} = e
      , s = Hn(e, ["challenge", "user", "excludeCredentials"])
      , o = Cn(t).buffer
      , i = Object.assign(Object.assign({}, r), {
        id: Cn(r.id).buffer
    })
      , a = Object.assign(Object.assign({}, s), {
        challenge: o,
        user: i
    });
    if (n && n.length > 0) {
        a.excludeCredentials = new Array(n.length);
        for (let l = 0; l < n.length; l++) {
            const u = n[l];
            a.excludeCredentials[l] = Object.assign(Object.assign({}, u), {
                id: Cn(u.id).buffer,
                type: u.type || "public-key",
                transports: u.transports
            })
        }
    }
    return a
}
function fk(e) {
    if (!e)
        throw new Error("Credential request options are required");
    if (typeof PublicKeyCredential < "u" && "parseRequestOptionsFromJSON"in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function")
        return PublicKeyCredential.parseRequestOptionsFromJSON(e);
    const {challenge: t, allowCredentials: r} = e
      , n = Hn(e, ["challenge", "allowCredentials"])
      , s = Cn(t).buffer
      , o = Object.assign(Object.assign({}, n), {
        challenge: s
    });
    if (r && r.length > 0) {
        o.allowCredentials = new Array(r.length);
        for (let i = 0; i < r.length; i++) {
            const a = r[i];
            o.allowCredentials[i] = Object.assign(Object.assign({}, a), {
                id: Cn(a.id).buffer,
                type: a.type || "public-key",
                transports: a.transports
            })
        }
    }
    return o
}
function hk(e) {
    var t;
    if ("toJSON"in e && typeof e.toJSON == "function")
        return e.toJSON();
    const r = e;
    return {
        id: e.id,
        rawId: e.id,
        response: {
            attestationObject: Dr(new Uint8Array(e.response.attestationObject)),
            clientDataJSON: Dr(new Uint8Array(e.response.clientDataJSON))
        },
        type: "public-key",
        clientExtensionResults: e.getClientExtensionResults(),
        authenticatorAttachment: (t = r.authenticatorAttachment) !== null && t !== void 0 ? t : void 0
    }
}
function pk(e) {
    var t;
    if ("toJSON"in e && typeof e.toJSON == "function")
        return e.toJSON();
    const r = e
      , n = e.getClientExtensionResults()
      , s = e.response;
    return {
        id: e.id,
        rawId: e.id,
        response: {
            authenticatorData: Dr(new Uint8Array(s.authenticatorData)),
            clientDataJSON: Dr(new Uint8Array(s.clientDataJSON)),
            signature: Dr(new Uint8Array(s.signature)),
            userHandle: s.userHandle ? Dr(new Uint8Array(s.userHandle)) : void 0
        },
        type: "public-key",
        clientExtensionResults: n,
        authenticatorAttachment: (t = r.authenticatorAttachment) !== null && t !== void 0 ? t : void 0
    }
}
function Hg(e) {
    return e === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e)
}
function Vf() {
    var e, t;
    return !!(Ve() && "PublicKeyCredential"in window && window.PublicKeyCredential && "credentials"in navigator && typeof ((e = navigator == null ? void 0 : navigator.credentials) === null || e === void 0 ? void 0 : e.create) == "function" && typeof ((t = navigator == null ? void 0 : navigator.credentials) === null || t === void 0 ? void 0 : t.get) == "function")
}
async function mk(e) {
    try {
        const t = await navigator.credentials.create(e);
        return t ? t instanceof PublicKeyCredential ? {
            data: t,
            error: null
        } : {
            data: null,
            error: new Ui("Browser returned unexpected credential type",t)
        } : {
            data: null,
            error: new Ui("Empty credential response",t)
        }
    } catch (t) {
        return {
            data: null,
            error: ak({
                error: t,
                options: e
            })
        }
    }
}
async function gk(e) {
    try {
        const t = await navigator.credentials.get(e);
        return t ? t instanceof PublicKeyCredential ? {
            data: t,
            error: null
        } : {
            data: null,
            error: new Ui("Browser returned unexpected credential type",t)
        } : {
            data: null,
            error: new Ui("Empty credential response",t)
        }
    } catch (t) {
        return {
            data: null,
            error: lk({
                error: t,
                options: e
            })
        }
    }
}
const vk = {
    hints: ["security-key"],
    authenticatorSelection: {
        authenticatorAttachment: "cross-platform",
        requireResidentKey: !1,
        userVerification: "preferred",
        residentKey: "discouraged"
    },
    attestation: "none"
}
  , yk = {
    userVerification: "preferred",
    hints: ["security-key"]
};
function Mi(...e) {
    const t = s => s !== null && typeof s == "object" && !Array.isArray(s)
      , r = s => s instanceof ArrayBuffer || ArrayBuffer.isView(s)
      , n = {};
    for (const s of e)
        if (s)
            for (const o in s) {
                const i = s[o];
                if (i !== void 0)
                    if (Array.isArray(i))
                        n[o] = i;
                    else if (r(i))
                        n[o] = i;
                    else if (t(i)) {
                        const a = n[o];
                        t(a) ? n[o] = Mi(a, i) : n[o] = Mi(i)
                    } else
                        n[o] = i
            }
    return n
}
function wk(e, t) {
    return Mi(vk, e, t || {})
}
function xk(e, t) {
    return Mi(yk, e, t || {})
}
class _k {
    constructor(t) {
        this.client = t,
        this.enroll = this._enroll.bind(this),
        this.challenge = this._challenge.bind(this),
        this.verify = this._verify.bind(this),
        this.authenticate = this._authenticate.bind(this),
        this.register = this._register.bind(this)
    }
    async _enroll(t) {
        return this.client.mfa.enroll(Object.assign(Object.assign({}, t), {
            factorType: "webauthn"
        }))
    }
    async _challenge({factorId: t, webauthn: r, friendlyName: n, signal: s}, o) {
        try {
            const {data: i, error: a} = await this.client.mfa.challenge({
                factorId: t,
                webauthn: r
            });
            if (!i)
                return {
                    data: null,
                    error: a
                };
            const l = s ?? ck.createNewAbortSignal();
            if (i.webauthn.type === "create") {
                const {user: u} = i.webauthn.credential_options.publicKey;
                u.name || (u.name = `${u.id}:${n}`),
                u.displayName || (u.displayName = u.name)
            }
            switch (i.webauthn.type) {
            case "create":
                {
                    const u = wk(i.webauthn.credential_options.publicKey, o == null ? void 0 : o.create)
                      , {data: c, error: f} = await mk({
                        publicKey: u,
                        signal: l
                    });
                    return c ? {
                        data: {
                            factorId: t,
                            challengeId: i.id,
                            webauthn: {
                                type: i.webauthn.type,
                                credential_response: c
                            }
                        },
                        error: null
                    } : {
                        data: null,
                        error: f
                    }
                }
            case "request":
                {
                    const u = xk(i.webauthn.credential_options.publicKey, o == null ? void 0 : o.request)
                      , {data: c, error: f} = await gk(Object.assign(Object.assign({}, i.webauthn.credential_options), {
                        publicKey: u,
                        signal: l
                    }));
                    return c ? {
                        data: {
                            factorId: t,
                            challengeId: i.id,
                            webauthn: {
                                type: i.webauthn.type,
                                credential_response: c
                            }
                        },
                        error: null
                    } : {
                        data: null,
                        error: f
                    }
                }
            }
        } catch (i) {
            return $(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Ar("Unexpected error in challenge",i)
            }
        }
    }
    async _verify({challengeId: t, factorId: r, webauthn: n}) {
        return this.client.mfa.verify({
            factorId: r,
            challengeId: t,
            webauthn: n
        })
    }
    async _authenticate({factorId: t, webauthn: {rpId: r=typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n=typeof window < "u" ? [window.location.origin] : void 0, signal: s}}, o) {
        if (!r)
            return {
                data: null,
                error: new Ws("rpId is required for WebAuthn authentication")
            };
        try {
            if (!Vf())
                return {
                    data: null,
                    error: new Ar("Browser does not support WebAuthn",null)
                };
            const {data: i, error: a} = await this.challenge({
                factorId: t,
                webauthn: {
                    rpId: r,
                    rpOrigins: n
                },
                signal: s
            }, {
                request: o
            });
            if (!i)
                return {
                    data: null,
                    error: a
                };
            const {webauthn: l} = i;
            return this._verify({
                factorId: t,
                challengeId: i.challengeId,
                webauthn: {
                    type: l.type,
                    rpId: r,
                    rpOrigins: n,
                    credential_response: l.credential_response
                }
            })
        } catch (i) {
            return $(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Ar("Unexpected error in authenticate",i)
            }
        }
    }
    async _register({friendlyName: t, rpId: r=typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n=typeof window < "u" ? [window.location.origin] : void 0, signal: s}, o) {
        if (!r)
            return {
                data: null,
                error: new Ws("rpId is required for WebAuthn registration")
            };
        try {
            if (!Vf())
                return {
                    data: null,
                    error: new Ar("Browser does not support WebAuthn",null)
                };
            const {data: i, error: a} = await this._enroll({
                friendlyName: t
            });
            if (!i)
                return await this.client.mfa.listFactors().then(c => {
                    var f;
                    return (f = c.data) === null || f === void 0 ? void 0 : f.all.find(h => h.factor_type === "webauthn" && h.friendly_name === t && h.status !== "unverified")
                }
                ).then(c => c ? this.client.mfa.unenroll({
                    factorId: c == null ? void 0 : c.id
                }) : void 0),
                {
                    data: null,
                    error: a
                };
            const {data: l, error: u} = await this._challenge({
                factorId: i.id,
                friendlyName: i.friendly_name,
                webauthn: {
                    rpId: r,
                    rpOrigins: n
                },
                signal: s
            }, {
                create: o
            });
            return l ? this._verify({
                factorId: i.id,
                challengeId: l.challengeId,
                webauthn: {
                    rpId: r,
                    rpOrigins: n,
                    type: l.webauthn.type,
                    credential_response: l.webauthn.credential_response
                }
            }) : {
                data: null,
                error: u
            }
        } catch (i) {
            return $(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Ar("Unexpected error in register",i)
            }
        }
    }
}
nk();
const bk = {
    url: w1,
    storageKey: x1,
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    headers: _1,
    flowType: "implicit",
    debug: !1,
    hasCustomAuthorizationHeader: !1
};
async function Wf(e, t, r) {
    return await r()
}
const sn = {};
class Hs {
    get jwks() {
        var t, r;
        return (r = (t = sn[this.storageKey]) === null || t === void 0 ? void 0 : t.jwks) !== null && r !== void 0 ? r : {
            keys: []
        }
    }
    set jwks(t) {
        sn[this.storageKey] = Object.assign(Object.assign({}, sn[this.storageKey]), {
            jwks: t
        })
    }
    get jwks_cached_at() {
        var t, r;
        return (r = (t = sn[this.storageKey]) === null || t === void 0 ? void 0 : t.cachedAt) !== null && r !== void 0 ? r : Number.MIN_SAFE_INTEGER
    }
    set jwks_cached_at(t) {
        sn[this.storageKey] = Object.assign(Object.assign({}, sn[this.storageKey]), {
            cachedAt: t
        })
    }
    constructor(t) {
        var r, n;
        this.userStorage = null,
        this.memoryStorage = null,
        this.stateChangeEmitters = new Map,
        this.autoRefreshTicker = null,
        this.visibilityChangedCallback = null,
        this.refreshingDeferred = null,
        this.initializePromise = null,
        this.detectSessionInUrl = !0,
        this.hasCustomAuthorizationHeader = !1,
        this.suppressGetSessionWarning = !1,
        this.lockAcquired = !1,
        this.pendingInLock = [],
        this.broadcastChannel = null,
        this.logger = console.log,
        this.instanceID = Hs.nextInstanceID,
        Hs.nextInstanceID += 1,
        this.instanceID > 0 && Ve() && console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");
        const s = Object.assign(Object.assign({}, bk), t);
        if (this.logDebugMessages = !!s.debug,
        typeof s.debug == "function" && (this.logger = s.debug),
        this.persistSession = s.persistSession,
        this.storageKey = s.storageKey,
        this.autoRefreshToken = s.autoRefreshToken,
        this.admin = new ek({
            url: s.url,
            headers: s.headers,
            fetch: s.fetch
        }),
        this.url = s.url,
        this.headers = s.headers,
        this.fetch = Bg(s.fetch),
        this.lock = s.lock || Wf,
        this.detectSessionInUrl = s.detectSessionInUrl,
        this.flowType = s.flowType,
        this.hasCustomAuthorizationHeader = s.hasCustomAuthorizationHeader,
        s.lock ? this.lock = s.lock : Ve() && (!((r = globalThis == null ? void 0 : globalThis.navigator) === null || r === void 0) && r.locks) ? this.lock = rk : this.lock = Wf,
        this.jwks || (this.jwks = {
            keys: []
        },
        this.jwks_cached_at = Number.MIN_SAFE_INTEGER),
        this.mfa = {
            verify: this._verify.bind(this),
            enroll: this._enroll.bind(this),
            unenroll: this._unenroll.bind(this),
            challenge: this._challenge.bind(this),
            listFactors: this._listFactors.bind(this),
            challengeAndVerify: this._challengeAndVerify.bind(this),
            getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
            webauthn: new _k(this)
        },
        this.persistSession ? (s.storage ? this.storage = s.storage : zg() ? this.storage = globalThis.localStorage : (this.memoryStorage = {},
        this.storage = Bf(this.memoryStorage)),
        s.userStorage && (this.userStorage = s.userStorage)) : (this.memoryStorage = {},
        this.storage = Bf(this.memoryStorage)),
        Ve() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
            try {
                this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey)
            } catch (o) {
                console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", o)
            }
            (n = this.broadcastChannel) === null || n === void 0 || n.addEventListener("message", async o => {
                this._debug("received broadcast notification from other tab or client", o),
                await this._notifyAllSubscribers(o.data.event, o.data.session, !1)
            }
            )
        }
        this.initialize()
    }
    _debug(...t) {
        return this.logDebugMessages && this.logger(`GoTrueClient@${this.instanceID} (${Ug}) ${new Date().toISOString()}`, ...t),
        this
    }
    async initialize() {
        return this.initializePromise ? await this.initializePromise : (this.initializePromise = (async () => await this._acquireLock(-1, async () => await this._initialize()))(),
        await this.initializePromise)
    }
    async _initialize() {
        var t;
        try {
            const r = $1(window.location.href);
            let n = "none";
            if (this._isImplicitGrantCallback(r) ? n = "implicit" : await this._isPKCECallback(r) && (n = "pkce"),
            Ve() && this.detectSessionInUrl && n !== "none") {
                const {data: s, error: o} = await this._getSessionFromURL(r, n);
                if (o) {
                    if (this._debug("#_initialize()", "error detecting session from URL", o),
                    T1(o)) {
                        const l = (t = o.details) === null || t === void 0 ? void 0 : t.code;
                        if (l === "identity_already_exists" || l === "identity_not_found" || l === "single_identity_not_deletable")
                            return {
                                error: o
                            }
                    }
                    return await this._removeSession(),
                    {
                        error: o
                    }
                }
                const {session: i, redirectType: a} = s;
                return this._debug("#_initialize()", "detected session in URL", i, "redirect type", a),
                await this._saveSession(i),
                setTimeout(async () => {
                    a === "recovery" ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", i) : await this._notifyAllSubscribers("SIGNED_IN", i)
                }
                , 0),
                {
                    error: null
                }
            }
            return await this._recoverAndRefresh(),
            {
                error: null
            }
        } catch (r) {
            return $(r) ? {
                error: r
            } : {
                error: new Ar("Unexpected error during initialization",r)
            }
        } finally {
            await this._handleVisibilityChange(),
            this._debug("#_initialize()", "end")
        }
    }
    async signInAnonymously(t) {
        var r, n, s;
        try {
            const o = await D(this.fetch, "POST", `${this.url}/signup`, {
                headers: this.headers,
                body: {
                    data: (n = (r = t == null ? void 0 : t.options) === null || r === void 0 ? void 0 : r.data) !== null && n !== void 0 ? n : {},
                    gotrue_meta_security: {
                        captcha_token: (s = t == null ? void 0 : t.options) === null || s === void 0 ? void 0 : s.captchaToken
                    }
                },
                xform: ft
            })
              , {data: i, error: a} = o;
            if (a || !i)
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: a
                };
            const l = i.session
              , u = i.user;
            return i.session && (await this._saveSession(i.session),
            await this._notifyAllSubscribers("SIGNED_IN", l)),
            {
                data: {
                    user: u,
                    session: l
                },
                error: null
            }
        } catch (o) {
            if ($(o))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: o
                };
            throw o
        }
    }
    async signUp(t) {
        var r, n, s;
        try {
            let o;
            if ("email"in t) {
                const {email: c, password: f, options: h} = t;
                let g = null
                  , x = null;
                this.flowType === "pkce" && ([g,x] = await tn(this.storage, this.storageKey)),
                o = await D(this.fetch, "POST", `${this.url}/signup`, {
                    headers: this.headers,
                    redirectTo: h == null ? void 0 : h.emailRedirectTo,
                    body: {
                        email: c,
                        password: f,
                        data: (r = h == null ? void 0 : h.data) !== null && r !== void 0 ? r : {},
                        gotrue_meta_security: {
                            captcha_token: h == null ? void 0 : h.captchaToken
                        },
                        code_challenge: g,
                        code_challenge_method: x
                    },
                    xform: ft
                })
            } else if ("phone"in t) {
                const {phone: c, password: f, options: h} = t;
                o = await D(this.fetch, "POST", `${this.url}/signup`, {
                    headers: this.headers,
                    body: {
                        phone: c,
                        password: f,
                        data: (n = h == null ? void 0 : h.data) !== null && n !== void 0 ? n : {},
                        channel: (s = h == null ? void 0 : h.channel) !== null && s !== void 0 ? s : "sms",
                        gotrue_meta_security: {
                            captcha_token: h == null ? void 0 : h.captchaToken
                        }
                    },
                    xform: ft
                })
            } else
                throw new Lo("You must provide either an email or phone number and a password");
            const {data: i, error: a} = o;
            if (a || !i)
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: a
                };
            const l = i.session
              , u = i.user;
            return i.session && (await this._saveSession(i.session),
            await this._notifyAllSubscribers("SIGNED_IN", l)),
            {
                data: {
                    user: u,
                    session: l
                },
                error: null
            }
        } catch (o) {
            if ($(o))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: o
                };
            throw o
        }
    }
    async signInWithPassword(t) {
        try {
            let r;
            if ("email"in t) {
                const {email: o, password: i, options: a} = t;
                r = await D(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                    headers: this.headers,
                    body: {
                        email: o,
                        password: i,
                        gotrue_meta_security: {
                            captcha_token: a == null ? void 0 : a.captchaToken
                        }
                    },
                    xform: Ff
                })
            } else if ("phone"in t) {
                const {phone: o, password: i, options: a} = t;
                r = await D(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                    headers: this.headers,
                    body: {
                        phone: o,
                        password: i,
                        gotrue_meta_security: {
                            captcha_token: a == null ? void 0 : a.captchaToken
                        }
                    },
                    xform: Ff
                })
            } else
                throw new Lo("You must provide either an email or phone number and a password");
            const {data: n, error: s} = r;
            return s ? {
                data: {
                    user: null,
                    session: null
                },
                error: s
            } : !n || !n.session || !n.user ? {
                data: {
                    user: null,
                    session: null
                },
                error: new en
            } : (n.session && (await this._saveSession(n.session),
            await this._notifyAllSubscribers("SIGNED_IN", n.session)),
            {
                data: Object.assign({
                    user: n.user,
                    session: n.session
                }, n.weak_password ? {
                    weakPassword: n.weak_password
                } : null),
                error: s
            })
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: r
                };
            throw r
        }
    }
    async signInWithOAuth(t) {
        var r, n, s, o;
        return await this._handleProviderSignIn(t.provider, {
            redirectTo: (r = t.options) === null || r === void 0 ? void 0 : r.redirectTo,
            scopes: (n = t.options) === null || n === void 0 ? void 0 : n.scopes,
            queryParams: (s = t.options) === null || s === void 0 ? void 0 : s.queryParams,
            skipBrowserRedirect: (o = t.options) === null || o === void 0 ? void 0 : o.skipBrowserRedirect
        })
    }
    async exchangeCodeForSession(t) {
        return await this.initializePromise,
        this._acquireLock(-1, async () => this._exchangeCodeForSession(t))
    }
    async signInWithWeb3(t) {
        const {chain: r} = t;
        switch (r) {
        case "ethereum":
            return await this.signInWithEthereum(t);
        case "solana":
            return await this.signInWithSolana(t);
        default:
            throw new Error(`@supabase/auth-js: Unsupported chain "${r}"`)
        }
    }
    async signInWithEthereum(t) {
        var r, n, s, o, i, a, l, u, c, f, h;
        let g, x;
        if ("message"in t)
            g = t.message,
            x = t.signature;
        else {
            const {chain: w, wallet: b, statement: v, options: p} = t;
            let m;
            if (Ve())
                if (typeof b == "object")
                    m = b;
                else {
                    const O = window;
                    if ("ethereum"in O && typeof O.ethereum == "object" && "request"in O.ethereum && typeof O.ethereum.request == "function")
                        m = O.ethereum;
                    else
                        throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")
                }
            else {
                if (typeof b != "object" || !(p != null && p.url))
                    throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
                m = b
            }
            const _ = new URL((r = p == null ? void 0 : p.url) !== null && r !== void 0 ? r : window.location.href)
              , k = await m.request({
                method: "eth_requestAccounts"
            }).then(O => O).catch( () => {
                throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")
            }
            );
            if (!k || k.length === 0)
                throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
            const E = Wg(k[0]);
            let C = (n = p == null ? void 0 : p.signInWithEthereum) === null || n === void 0 ? void 0 : n.chainId;
            if (!C) {
                const O = await m.request({
                    method: "eth_chainId"
                });
                C = sk(O)
            }
            const S = {
                domain: _.host,
                address: E,
                statement: v,
                uri: _.href,
                version: "1",
                chainId: C,
                nonce: (s = p == null ? void 0 : p.signInWithEthereum) === null || s === void 0 ? void 0 : s.nonce,
                issuedAt: (i = (o = p == null ? void 0 : p.signInWithEthereum) === null || o === void 0 ? void 0 : o.issuedAt) !== null && i !== void 0 ? i : new Date,
                expirationTime: (a = p == null ? void 0 : p.signInWithEthereum) === null || a === void 0 ? void 0 : a.expirationTime,
                notBefore: (l = p == null ? void 0 : p.signInWithEthereum) === null || l === void 0 ? void 0 : l.notBefore,
                requestId: (u = p == null ? void 0 : p.signInWithEthereum) === null || u === void 0 ? void 0 : u.requestId,
                resources: (c = p == null ? void 0 : p.signInWithEthereum) === null || c === void 0 ? void 0 : c.resources
            };
            g = ik(S),
            x = await m.request({
                method: "personal_sign",
                params: [ok(g), E]
            })
        }
        try {
            const {data: w, error: b} = await D(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
                headers: this.headers,
                body: Object.assign({
                    chain: "ethereum",
                    message: g,
                    signature: x
                }, !((f = t.options) === null || f === void 0) && f.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: (h = t.options) === null || h === void 0 ? void 0 : h.captchaToken
                    }
                } : null),
                xform: ft
            });
            if (b)
                throw b;
            return !w || !w.session || !w.user ? {
                data: {
                    user: null,
                    session: null
                },
                error: new en
            } : (w.session && (await this._saveSession(w.session),
            await this._notifyAllSubscribers("SIGNED_IN", w.session)),
            {
                data: Object.assign({}, w),
                error: b
            })
        } catch (w) {
            if ($(w))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: w
                };
            throw w
        }
    }
    async signInWithSolana(t) {
        var r, n, s, o, i, a, l, u, c, f, h, g;
        let x, w;
        if ("message"in t)
            x = t.message,
            w = t.signature;
        else {
            const {chain: b, wallet: v, statement: p, options: m} = t;
            let _;
            if (Ve())
                if (typeof v == "object")
                    _ = v;
                else {
                    const E = window;
                    if ("solana"in E && typeof E.solana == "object" && ("signIn"in E.solana && typeof E.solana.signIn == "function" || "signMessage"in E.solana && typeof E.solana.signMessage == "function"))
                        _ = E.solana;
                    else
                        throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")
                }
            else {
                if (typeof v != "object" || !(m != null && m.url))
                    throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
                _ = v
            }
            const k = new URL((r = m == null ? void 0 : m.url) !== null && r !== void 0 ? r : window.location.href);
            if ("signIn"in _ && _.signIn) {
                const E = await _.signIn(Object.assign(Object.assign(Object.assign({
                    issuedAt: new Date().toISOString()
                }, m == null ? void 0 : m.signInWithSolana), {
                    version: "1",
                    domain: k.host,
                    uri: k.href
                }), p ? {
                    statement: p
                } : null));
                let C;
                if (Array.isArray(E) && E[0] && typeof E[0] == "object")
                    C = E[0];
                else if (E && typeof E == "object" && "signedMessage"in E && "signature"in E)
                    C = E;
                else
                    throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
                if ("signedMessage"in C && "signature"in C && (typeof C.signedMessage == "string" || C.signedMessage instanceof Uint8Array) && C.signature instanceof Uint8Array)
                    x = typeof C.signedMessage == "string" ? C.signedMessage : new TextDecoder().decode(C.signedMessage),
                    w = C.signature;
                else
                    throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")
            } else {
                if (!("signMessage"in _) || typeof _.signMessage != "function" || !("publicKey"in _) || typeof _ != "object" || !_.publicKey || !("toBase58"in _.publicKey) || typeof _.publicKey.toBase58 != "function")
                    throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
                x = [`${k.host} wants you to sign in with your Solana account:`, _.publicKey.toBase58(), ...p ? ["", p, ""] : [""], "Version: 1", `URI: ${k.href}`, `Issued At: ${(s = (n = m == null ? void 0 : m.signInWithSolana) === null || n === void 0 ? void 0 : n.issuedAt) !== null && s !== void 0 ? s : new Date().toISOString()}`, ...!((o = m == null ? void 0 : m.signInWithSolana) === null || o === void 0) && o.notBefore ? [`Not Before: ${m.signInWithSolana.notBefore}`] : [], ...!((i = m == null ? void 0 : m.signInWithSolana) === null || i === void 0) && i.expirationTime ? [`Expiration Time: ${m.signInWithSolana.expirationTime}`] : [], ...!((a = m == null ? void 0 : m.signInWithSolana) === null || a === void 0) && a.chainId ? [`Chain ID: ${m.signInWithSolana.chainId}`] : [], ...!((l = m == null ? void 0 : m.signInWithSolana) === null || l === void 0) && l.nonce ? [`Nonce: ${m.signInWithSolana.nonce}`] : [], ...!((u = m == null ? void 0 : m.signInWithSolana) === null || u === void 0) && u.requestId ? [`Request ID: ${m.signInWithSolana.requestId}`] : [], ...!((f = (c = m == null ? void 0 : m.signInWithSolana) === null || c === void 0 ? void 0 : c.resources) === null || f === void 0) && f.length ? ["Resources", ...m.signInWithSolana.resources.map(C => `- ${C}`)] : []].join(`
`);
                const E = await _.signMessage(new TextEncoder().encode(x), "utf8");
                if (!E || !(E instanceof Uint8Array))
                    throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
                w = E
            }
        }
        try {
            const {data: b, error: v} = await D(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
                headers: this.headers,
                body: Object.assign({
                    chain: "solana",
                    message: x,
                    signature: Dr(w)
                }, !((h = t.options) === null || h === void 0) && h.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: (g = t.options) === null || g === void 0 ? void 0 : g.captchaToken
                    }
                } : null),
                xform: ft
            });
            if (v)
                throw v;
            return !b || !b.session || !b.user ? {
                data: {
                    user: null,
                    session: null
                },
                error: new en
            } : (b.session && (await this._saveSession(b.session),
            await this._notifyAllSubscribers("SIGNED_IN", b.session)),
            {
                data: Object.assign({}, b),
                error: v
            })
        } catch (b) {
            if ($(b))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: b
                };
            throw b
        }
    }
    async _exchangeCodeForSession(t) {
        const r = await jr(this.storage, `${this.storageKey}-code-verifier`)
          , [n,s] = (r ?? "").split("/");
        try {
            const {data: o, error: i} = await D(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
                headers: this.headers,
                body: {
                    auth_code: t,
                    code_verifier: n
                },
                xform: ft
            });
            if (await er(this.storage, `${this.storageKey}-code-verifier`),
            i)
                throw i;
            return !o || !o.session || !o.user ? {
                data: {
                    user: null,
                    session: null,
                    redirectType: null
                },
                error: new en
            } : (o.session && (await this._saveSession(o.session),
            await this._notifyAllSubscribers("SIGNED_IN", o.session)),
            {
                data: Object.assign(Object.assign({}, o), {
                    redirectType: s ?? null
                }),
                error: i
            })
        } catch (o) {
            if ($(o))
                return {
                    data: {
                        user: null,
                        session: null,
                        redirectType: null
                    },
                    error: o
                };
            throw o
        }
    }
    async signInWithIdToken(t) {
        try {
            const {options: r, provider: n, token: s, access_token: o, nonce: i} = t
              , a = await D(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
                headers: this.headers,
                body: {
                    provider: n,
                    id_token: s,
                    access_token: o,
                    nonce: i,
                    gotrue_meta_security: {
                        captcha_token: r == null ? void 0 : r.captchaToken
                    }
                },
                xform: ft
            })
              , {data: l, error: u} = a;
            return u ? {
                data: {
                    user: null,
                    session: null
                },
                error: u
            } : !l || !l.session || !l.user ? {
                data: {
                    user: null,
                    session: null
                },
                error: new en
            } : (l.session && (await this._saveSession(l.session),
            await this._notifyAllSubscribers("SIGNED_IN", l.session)),
            {
                data: l,
                error: u
            })
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: r
                };
            throw r
        }
    }
    async signInWithOtp(t) {
        var r, n, s, o, i;
        try {
            if ("email"in t) {
                const {email: a, options: l} = t;
                let u = null
                  , c = null;
                this.flowType === "pkce" && ([u,c] = await tn(this.storage, this.storageKey));
                const {error: f} = await D(this.fetch, "POST", `${this.url}/otp`, {
                    headers: this.headers,
                    body: {
                        email: a,
                        data: (r = l == null ? void 0 : l.data) !== null && r !== void 0 ? r : {},
                        create_user: (n = l == null ? void 0 : l.shouldCreateUser) !== null && n !== void 0 ? n : !0,
                        gotrue_meta_security: {
                            captcha_token: l == null ? void 0 : l.captchaToken
                        },
                        code_challenge: u,
                        code_challenge_method: c
                    },
                    redirectTo: l == null ? void 0 : l.emailRedirectTo
                });
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: f
                }
            }
            if ("phone"in t) {
                const {phone: a, options: l} = t
                  , {data: u, error: c} = await D(this.fetch, "POST", `${this.url}/otp`, {
                    headers: this.headers,
                    body: {
                        phone: a,
                        data: (s = l == null ? void 0 : l.data) !== null && s !== void 0 ? s : {},
                        create_user: (o = l == null ? void 0 : l.shouldCreateUser) !== null && o !== void 0 ? o : !0,
                        gotrue_meta_security: {
                            captcha_token: l == null ? void 0 : l.captchaToken
                        },
                        channel: (i = l == null ? void 0 : l.channel) !== null && i !== void 0 ? i : "sms"
                    }
                });
                return {
                    data: {
                        user: null,
                        session: null,
                        messageId: u == null ? void 0 : u.message_id
                    },
                    error: c
                }
            }
            throw new Lo("You must provide either an email or phone number.")
        } catch (a) {
            if ($(a))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: a
                };
            throw a
        }
    }
    async verifyOtp(t) {
        var r, n;
        try {
            let s, o;
            "options"in t && (s = (r = t.options) === null || r === void 0 ? void 0 : r.redirectTo,
            o = (n = t.options) === null || n === void 0 ? void 0 : n.captchaToken);
            const {data: i, error: a} = await D(this.fetch, "POST", `${this.url}/verify`, {
                headers: this.headers,
                body: Object.assign(Object.assign({}, t), {
                    gotrue_meta_security: {
                        captcha_token: o
                    }
                }),
                redirectTo: s,
                xform: ft
            });
            if (a)
                throw a;
            if (!i)
                throw new Error("An error occurred on token verification.");
            const l = i.session
              , u = i.user;
            return l != null && l.access_token && (await this._saveSession(l),
            await this._notifyAllSubscribers(t.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", l)),
            {
                data: {
                    user: u,
                    session: l
                },
                error: null
            }
        } catch (s) {
            if ($(s))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: s
                };
            throw s
        }
    }
    async signInWithSSO(t) {
        var r, n, s;
        try {
            let o = null
              , i = null;
            return this.flowType === "pkce" && ([o,i] = await tn(this.storage, this.storageKey)),
            await D(this.fetch, "POST", `${this.url}/sso`, {
                body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId"in t ? {
                    provider_id: t.providerId
                } : null), "domain"in t ? {
                    domain: t.domain
                } : null), {
                    redirect_to: (n = (r = t.options) === null || r === void 0 ? void 0 : r.redirectTo) !== null && n !== void 0 ? n : void 0
                }), !((s = t == null ? void 0 : t.options) === null || s === void 0) && s.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: t.options.captchaToken
                    }
                } : null), {
                    skip_http_redirect: !0,
                    code_challenge: o,
                    code_challenge_method: i
                }),
                headers: this.headers,
                xform: Q1
            })
        } catch (o) {
            if ($(o))
                return {
                    data: null,
                    error: o
                };
            throw o
        }
    }
    async reauthenticate() {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => await this._reauthenticate())
    }
    async _reauthenticate() {
        try {
            return await this._useSession(async t => {
                const {data: {session: r}, error: n} = t;
                if (n)
                    throw n;
                if (!r)
                    throw new tr;
                const {error: s} = await D(this.fetch, "GET", `${this.url}/reauthenticate`, {
                    headers: this.headers,
                    jwt: r.access_token
                });
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: s
                }
            }
            )
        } catch (t) {
            if ($(t))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: t
                };
            throw t
        }
    }
    async resend(t) {
        try {
            const r = `${this.url}/resend`;
            if ("email"in t) {
                const {email: n, type: s, options: o} = t
                  , {error: i} = await D(this.fetch, "POST", r, {
                    headers: this.headers,
                    body: {
                        email: n,
                        type: s,
                        gotrue_meta_security: {
                            captcha_token: o == null ? void 0 : o.captchaToken
                        }
                    },
                    redirectTo: o == null ? void 0 : o.emailRedirectTo
                });
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: i
                }
            } else if ("phone"in t) {
                const {phone: n, type: s, options: o} = t
                  , {data: i, error: a} = await D(this.fetch, "POST", r, {
                    headers: this.headers,
                    body: {
                        phone: n,
                        type: s,
                        gotrue_meta_security: {
                            captcha_token: o == null ? void 0 : o.captchaToken
                        }
                    }
                });
                return {
                    data: {
                        user: null,
                        session: null,
                        messageId: i == null ? void 0 : i.message_id
                    },
                    error: a
                }
            }
            throw new Lo("You must provide either an email or phone number and a type")
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: r
                };
            throw r
        }
    }
    async getSession() {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => this._useSession(async r => r))
    }
    async _acquireLock(t, r) {
        this._debug("#_acquireLock", "begin", t);
        try {
            if (this.lockAcquired) {
                const n = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve()
                  , s = (async () => (await n,
                await r()))();
                return this.pendingInLock.push((async () => {
                    try {
                        await s
                    } catch {}
                }
                )()),
                s
            }
            return await this.lock(`lock:${this.storageKey}`, t, async () => {
                this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
                try {
                    this.lockAcquired = !0;
                    const n = r();
                    for (this.pendingInLock.push((async () => {
                        try {
                            await n
                        } catch {}
                    }
                    )()),
                    await n; this.pendingInLock.length; ) {
                        const s = [...this.pendingInLock];
                        await Promise.all(s),
                        this.pendingInLock.splice(0, s.length)
                    }
                    return await n
                } finally {
                    this._debug("#_acquireLock", "lock released for storage key", this.storageKey),
                    this.lockAcquired = !1
                }
            }
            )
        } finally {
            this._debug("#_acquireLock", "end")
        }
    }
    async _useSession(t) {
        this._debug("#_useSession", "begin");
        try {
            const r = await this.__loadSession();
            return await t(r)
        } finally {
            this._debug("#_useSession", "end")
        }
    }
    async __loadSession() {
        this._debug("#__loadSession()", "begin"),
        this.lockAcquired || this._debug("#__loadSession()", "used outside of an acquired lock!", new Error().stack);
        try {
            let t = null;
            const r = await jr(this.storage, this.storageKey);
            if (this._debug("#getSession()", "session from storage", r),
            r !== null && (this._isValidSession(r) ? t = r : (this._debug("#getSession()", "session from storage is not valid"),
            await this._removeSession())),
            !t)
                return {
                    data: {
                        session: null
                    },
                    error: null
                };
            const n = t.expires_at ? t.expires_at * 1e3 - Date.now() < qa : !1;
            if (this._debug("#__loadSession()", `session has${n ? "" : " not"} expired`, "expires_at", t.expires_at),
            !n) {
                if (this.userStorage) {
                    const i = await jr(this.userStorage, this.storageKey + "-user");
                    i != null && i.user ? t.user = i.user : t.user = Ya()
                }
                if (this.storage.isServer && t.user) {
                    let i = this.suppressGetSessionWarning;
                    t = new Proxy(t,{
                        get: (l, u, c) => (!i && u === "user" && (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),
                        i = !0,
                        this.suppressGetSessionWarning = !0),
                        Reflect.get(l, u, c))
                    })
                }
                return {
                    data: {
                        session: t
                    },
                    error: null
                }
            }
            const {data: s, error: o} = await this._callRefreshToken(t.refresh_token);
            return o ? {
                data: {
                    session: null
                },
                error: o
            } : {
                data: {
                    session: s
                },
                error: null
            }
        } finally {
            this._debug("#__loadSession()", "end")
        }
    }
    async getUser(t) {
        return t ? await this._getUser(t) : (await this.initializePromise,
        await this._acquireLock(-1, async () => await this._getUser()))
    }
    async _getUser(t) {
        try {
            return t ? await D(this.fetch, "GET", `${this.url}/user`, {
                headers: this.headers,
                jwt: t,
                xform: ir
            }) : await this._useSession(async r => {
                var n, s, o;
                const {data: i, error: a} = r;
                if (a)
                    throw a;
                return !(!((n = i.session) === null || n === void 0) && n.access_token) && !this.hasCustomAuthorizationHeader ? {
                    data: {
                        user: null
                    },
                    error: new tr
                } : await D(this.fetch, "GET", `${this.url}/user`, {
                    headers: this.headers,
                    jwt: (o = (s = i.session) === null || s === void 0 ? void 0 : s.access_token) !== null && o !== void 0 ? o : void 0,
                    xform: ir
                })
            }
            )
        } catch (r) {
            if ($(r))
                return C1(r) && (await this._removeSession(),
                await er(this.storage, `${this.storageKey}-code-verifier`)),
                {
                    data: {
                        user: null
                    },
                    error: r
                };
            throw r
        }
    }
    async updateUser(t, r={}) {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => await this._updateUser(t, r))
    }
    async _updateUser(t, r={}) {
        try {
            return await this._useSession(async n => {
                const {data: s, error: o} = n;
                if (o)
                    throw o;
                if (!s.session)
                    throw new tr;
                const i = s.session;
                let a = null
                  , l = null;
                this.flowType === "pkce" && t.email != null && ([a,l] = await tn(this.storage, this.storageKey));
                const {data: u, error: c} = await D(this.fetch, "PUT", `${this.url}/user`, {
                    headers: this.headers,
                    redirectTo: r == null ? void 0 : r.emailRedirectTo,
                    body: Object.assign(Object.assign({}, t), {
                        code_challenge: a,
                        code_challenge_method: l
                    }),
                    jwt: i.access_token,
                    xform: ir
                });
                if (c)
                    throw c;
                return i.user = u.user,
                await this._saveSession(i),
                await this._notifyAllSubscribers("USER_UPDATED", i),
                {
                    data: {
                        user: i.user
                    },
                    error: null
                }
            }
            )
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        user: null
                    },
                    error: n
                };
            throw n
        }
    }
    async setSession(t) {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => await this._setSession(t))
    }
    async _setSession(t) {
        try {
            if (!t.access_token || !t.refresh_token)
                throw new tr;
            const r = Date.now() / 1e3;
            let n = r
              , s = !0
              , o = null;
            const {payload: i} = Ja(t.access_token);
            if (i.exp && (n = i.exp,
            s = n <= r),
            s) {
                const {data: a, error: l} = await this._callRefreshToken(t.refresh_token);
                if (l)
                    return {
                        data: {
                            user: null,
                            session: null
                        },
                        error: l
                    };
                if (!a)
                    return {
                        data: {
                            user: null,
                            session: null
                        },
                        error: null
                    };
                o = a
            } else {
                const {data: a, error: l} = await this._getUser(t.access_token);
                if (l)
                    throw l;
                o = {
                    access_token: t.access_token,
                    refresh_token: t.refresh_token,
                    user: a.user,
                    token_type: "bearer",
                    expires_in: n - r,
                    expires_at: n
                },
                await this._saveSession(o),
                await this._notifyAllSubscribers("SIGNED_IN", o)
            }
            return {
                data: {
                    user: o.user,
                    session: o
                },
                error: null
            }
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        session: null,
                        user: null
                    },
                    error: r
                };
            throw r
        }
    }
    async refreshSession(t) {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => await this._refreshSession(t))
    }
    async _refreshSession(t) {
        try {
            return await this._useSession(async r => {
                var n;
                if (!t) {
                    const {data: i, error: a} = r;
                    if (a)
                        throw a;
                    t = (n = i.session) !== null && n !== void 0 ? n : void 0
                }
                if (!(t != null && t.refresh_token))
                    throw new tr;
                const {data: s, error: o} = await this._callRefreshToken(t.refresh_token);
                return o ? {
                    data: {
                        user: null,
                        session: null
                    },
                    error: o
                } : s ? {
                    data: {
                        user: s.user,
                        session: s
                    },
                    error: null
                } : {
                    data: {
                        user: null,
                        session: null
                    },
                    error: null
                }
            }
            )
        } catch (r) {
            if ($(r))
                return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: r
                };
            throw r
        }
    }
    async _getSessionFromURL(t, r) {
        try {
            if (!Ve())
                throw new Do("No browser detected.");
            if (t.error || t.error_description || t.error_code)
                throw new Do(t.error_description || "Error in URL with unspecified error_description",{
                    error: t.error || "unspecified_error",
                    code: t.error_code || "unspecified_code"
                });
            switch (r) {
            case "implicit":
                if (this.flowType === "pkce")
                    throw new Af("Not a valid PKCE flow url.");
                break;
            case "pkce":
                if (this.flowType === "implicit")
                    throw new Do("Not a valid implicit grant flow url.");
                break;
            default:
            }
            if (r === "pkce") {
                if (this._debug("#_initialize()", "begin", "is PKCE flow", !0),
                !t.code)
                    throw new Af("No code detected.");
                const {data: p, error: m} = await this._exchangeCodeForSession(t.code);
                if (m)
                    throw m;
                const _ = new URL(window.location.href);
                return _.searchParams.delete("code"),
                window.history.replaceState(window.history.state, "", _.toString()),
                {
                    data: {
                        session: p.session,
                        redirectType: null
                    },
                    error: null
                }
            }
            const {provider_token: n, provider_refresh_token: s, access_token: o, refresh_token: i, expires_in: a, expires_at: l, token_type: u} = t;
            if (!o || !a || !i || !u)
                throw new Do("No session defined in URL");
            const c = Math.round(Date.now() / 1e3)
              , f = parseInt(a);
            let h = c + f;
            l && (h = parseInt(l));
            const g = h - c;
            g * 1e3 <= on && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${g}s, should have been closer to ${f}s`);
            const x = h - f;
            c - x >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", x, h, c) : c - x < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", x, h, c);
            const {data: w, error: b} = await this._getUser(o);
            if (b)
                throw b;
            const v = {
                provider_token: n,
                provider_refresh_token: s,
                access_token: o,
                expires_in: f,
                expires_at: h,
                refresh_token: i,
                token_type: u,
                user: w.user
            };
            return window.location.hash = "",
            this._debug("#_getSessionFromURL()", "clearing window.location.hash"),
            {
                data: {
                    session: v,
                    redirectType: t.type
                },
                error: null
            }
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        session: null,
                        redirectType: null
                    },
                    error: n
                };
            throw n
        }
    }
    _isImplicitGrantCallback(t) {
        return !!(t.access_token || t.error_description)
    }
    async _isPKCECallback(t) {
        const r = await jr(this.storage, `${this.storageKey}-code-verifier`);
        return !!(t.code && r)
    }
    async signOut(t={
        scope: "global"
    }) {
        return await this.initializePromise,
        await this._acquireLock(-1, async () => await this._signOut(t))
    }
    async _signOut({scope: t}={
        scope: "global"
    }) {
        return await this._useSession(async r => {
            var n;
            const {data: s, error: o} = r;
            if (o)
                return {
                    error: o
                };
            const i = (n = s.session) === null || n === void 0 ? void 0 : n.access_token;
            if (i) {
                const {error: a} = await this.admin.signOut(i, t);
                if (a && !(S1(a) && (a.status === 404 || a.status === 401 || a.status === 403)))
                    return {
                        error: a
                    }
            }
            return t !== "others" && (await this._removeSession(),
            await er(this.storage, `${this.storageKey}-code-verifier`)),
            {
                error: null
            }
        }
        )
    }
    onAuthStateChange(t) {
        const r = I1()
          , n = {
            id: r,
            callback: t,
            unsubscribe: () => {
                this._debug("#unsubscribe()", "state change callback with id removed", r),
                this.stateChangeEmitters.delete(r)
            }
        };
        return this._debug("#onAuthStateChange()", "registered callback with id", r),
        this.stateChangeEmitters.set(r, n),
        (async () => (await this.initializePromise,
        await this._acquireLock(-1, async () => {
            this._emitInitialSession(r)
        }
        )))(),
        {
            data: {
                subscription: n
            }
        }
    }
    async _emitInitialSession(t) {
        return await this._useSession(async r => {
            var n, s;
            try {
                const {data: {session: o}, error: i} = r;
                if (i)
                    throw i;
                await ((n = this.stateChangeEmitters.get(t)) === null || n === void 0 ? void 0 : n.callback("INITIAL_SESSION", o)),
                this._debug("INITIAL_SESSION", "callback id", t, "session", o)
            } catch (o) {
                await ((s = this.stateChangeEmitters.get(t)) === null || s === void 0 ? void 0 : s.callback("INITIAL_SESSION", null)),
                this._debug("INITIAL_SESSION", "callback id", t, "error", o),
                console.error(o)
            }
        }
        )
    }
    async resetPasswordForEmail(t, r={}) {
        let n = null
          , s = null;
        this.flowType === "pkce" && ([n,s] = await tn(this.storage, this.storageKey, !0));
        try {
            return await D(this.fetch, "POST", `${this.url}/recover`, {
                body: {
                    email: t,
                    code_challenge: n,
                    code_challenge_method: s,
                    gotrue_meta_security: {
                        captcha_token: r.captchaToken
                    }
                },
                headers: this.headers,
                redirectTo: r.redirectTo
            })
        } catch (o) {
            if ($(o))
                return {
                    data: null,
                    error: o
                };
            throw o
        }
    }
    async getUserIdentities() {
        var t;
        try {
            const {data: r, error: n} = await this.getUser();
            if (n)
                throw n;
            return {
                data: {
                    identities: (t = r.user.identities) !== null && t !== void 0 ? t : []
                },
                error: null
            }
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async linkIdentity(t) {
        return "token"in t ? this.linkIdentityIdToken(t) : this.linkIdentityOAuth(t)
    }
    async linkIdentityOAuth(t) {
        var r;
        try {
            const {data: n, error: s} = await this._useSession(async o => {
                var i, a, l, u, c;
                const {data: f, error: h} = o;
                if (h)
                    throw h;
                const g = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, t.provider, {
                    redirectTo: (i = t.options) === null || i === void 0 ? void 0 : i.redirectTo,
                    scopes: (a = t.options) === null || a === void 0 ? void 0 : a.scopes,
                    queryParams: (l = t.options) === null || l === void 0 ? void 0 : l.queryParams,
                    skipBrowserRedirect: !0
                });
                return await D(this.fetch, "GET", g, {
                    headers: this.headers,
                    jwt: (c = (u = f.session) === null || u === void 0 ? void 0 : u.access_token) !== null && c !== void 0 ? c : void 0
                })
            }
            );
            if (s)
                throw s;
            return Ve() && !(!((r = t.options) === null || r === void 0) && r.skipBrowserRedirect) && window.location.assign(n == null ? void 0 : n.url),
            {
                data: {
                    provider: t.provider,
                    url: n == null ? void 0 : n.url
                },
                error: null
            }
        } catch (n) {
            if ($(n))
                return {
                    data: {
                        provider: t.provider,
                        url: null
                    },
                    error: n
                };
            throw n
        }
    }
    async linkIdentityIdToken(t) {
        return await this._useSession(async r => {
            var n;
            try {
                const {error: s, data: {session: o}} = r;
                if (s)
                    throw s;
                const {options: i, provider: a, token: l, access_token: u, nonce: c} = t
                  , f = await D(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
                    headers: this.headers,
                    jwt: (n = o == null ? void 0 : o.access_token) !== null && n !== void 0 ? n : void 0,
                    body: {
                        provider: a,
                        id_token: l,
                        access_token: u,
                        nonce: c,
                        link_identity: !0,
                        gotrue_meta_security: {
                            captcha_token: i == null ? void 0 : i.captchaToken
                        }
                    },
                    xform: ft
                })
                  , {data: h, error: g} = f;
                return g ? {
                    data: {
                        user: null,
                        session: null
                    },
                    error: g
                } : !h || !h.session || !h.user ? {
                    data: {
                        user: null,
                        session: null
                    },
                    error: new en
                } : (h.session && (await this._saveSession(h.session),
                await this._notifyAllSubscribers("USER_UPDATED", h.session)),
                {
                    data: h,
                    error: g
                })
            } catch (s) {
                if ($(s))
                    return {
                        data: {
                            user: null,
                            session: null
                        },
                        error: s
                    };
                throw s
            }
        }
        )
    }
    async unlinkIdentity(t) {
        try {
            return await this._useSession(async r => {
                var n, s;
                const {data: o, error: i} = r;
                if (i)
                    throw i;
                return await D(this.fetch, "DELETE", `${this.url}/user/identities/${t.identity_id}`, {
                    headers: this.headers,
                    jwt: (s = (n = o.session) === null || n === void 0 ? void 0 : n.access_token) !== null && s !== void 0 ? s : void 0
                })
            }
            )
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _refreshAccessToken(t) {
        const r = `#_refreshAccessToken(${t.substring(0, 5)}...)`;
        this._debug(r, "begin");
        try {
            const n = Date.now();
            return await U1(async s => (s > 0 && await D1(200 * Math.pow(2, s - 1)),
            this._debug(r, "refreshing attempt", s),
            await D(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
                body: {
                    refresh_token: t
                },
                headers: this.headers,
                xform: ft
            })), (s, o) => {
                const i = 200 * Math.pow(2, s);
                return o && Ga(o) && Date.now() + i - n < on
            }
            )
        } catch (n) {
            if (this._debug(r, "error", n),
            $(n))
                return {
                    data: {
                        session: null,
                        user: null
                    },
                    error: n
                };
            throw n
        } finally {
            this._debug(r, "end")
        }
    }
    _isValidSession(t) {
        return typeof t == "object" && t !== null && "access_token"in t && "refresh_token"in t && "expires_at"in t
    }
    async _handleProviderSignIn(t, r) {
        const n = await this._getUrlForProvider(`${this.url}/authorize`, t, {
            redirectTo: r.redirectTo,
            scopes: r.scopes,
            queryParams: r.queryParams
        });
        return this._debug("#_handleProviderSignIn()", "provider", t, "options", r, "url", n),
        Ve() && !r.skipBrowserRedirect && window.location.assign(n),
        {
            data: {
                provider: t,
                url: n
            },
            error: null
        }
    }
    async _recoverAndRefresh() {
        var t, r;
        const n = "#_recoverAndRefresh()";
        this._debug(n, "begin");
        try {
            const s = await jr(this.storage, this.storageKey);
            if (s && this.userStorage) {
                let i = await jr(this.userStorage, this.storageKey + "-user");
                !this.storage.isServer && Object.is(this.storage, this.userStorage) && !i && (i = {
                    user: s.user
                },
                await an(this.userStorage, this.storageKey + "-user", i)),
                s.user = (t = i == null ? void 0 : i.user) !== null && t !== void 0 ? t : Ya()
            } else if (s && !s.user && !s.user) {
                const i = await jr(this.storage, this.storageKey + "-user");
                i && (i != null && i.user) ? (s.user = i.user,
                await er(this.storage, this.storageKey + "-user"),
                await an(this.storage, this.storageKey, s)) : s.user = Ya()
            }
            if (this._debug(n, "session from storage", s),
            !this._isValidSession(s)) {
                this._debug(n, "session is not valid"),
                s !== null && await this._removeSession();
                return
            }
            const o = ((r = s.expires_at) !== null && r !== void 0 ? r : 1 / 0) * 1e3 - Date.now() < qa;
            if (this._debug(n, `session has${o ? "" : " not"} expired with margin of ${qa}s`),
            o) {
                if (this.autoRefreshToken && s.refresh_token) {
                    const {error: i} = await this._callRefreshToken(s.refresh_token);
                    i && (console.error(i),
                    Ga(i) || (this._debug(n, "refresh failed with a non-retryable error, removing the session", i),
                    await this._removeSession()))
                }
            } else if (s.user && s.user.__isUserNotAvailableProxy === !0)
                try {
                    const {data: i, error: a} = await this._getUser(s.access_token);
                    !a && (i != null && i.user) ? (s.user = i.user,
                    await this._saveSession(s),
                    await this._notifyAllSubscribers("SIGNED_IN", s)) : this._debug(n, "could not get user data, skipping SIGNED_IN notification")
                } catch (i) {
                    console.error("Error getting user data:", i),
                    this._debug(n, "error getting user data, skipping SIGNED_IN notification", i)
                }
            else
                await this._notifyAllSubscribers("SIGNED_IN", s)
        } catch (s) {
            this._debug(n, "error", s),
            console.error(s);
            return
        } finally {
            this._debug(n, "end")
        }
    }
    async _callRefreshToken(t) {
        var r, n;
        if (!t)
            throw new tr;
        if (this.refreshingDeferred)
            return this.refreshingDeferred.promise;
        const s = `#_callRefreshToken(${t.substring(0, 5)}...)`;
        this._debug(s, "begin");
        try {
            this.refreshingDeferred = new la;
            const {data: o, error: i} = await this._refreshAccessToken(t);
            if (i)
                throw i;
            if (!o.session)
                throw new tr;
            await this._saveSession(o.session),
            await this._notifyAllSubscribers("TOKEN_REFRESHED", o.session);
            const a = {
                data: o.session,
                error: null
            };
            return this.refreshingDeferred.resolve(a),
            a
        } catch (o) {
            if (this._debug(s, "error", o),
            $(o)) {
                const i = {
                    data: null,
                    error: o
                };
                return Ga(o) || await this._removeSession(),
                (r = this.refreshingDeferred) === null || r === void 0 || r.resolve(i),
                i
            }
            throw (n = this.refreshingDeferred) === null || n === void 0 || n.reject(o),
            o
        } finally {
            this.refreshingDeferred = null,
            this._debug(s, "end")
        }
    }
    async _notifyAllSubscribers(t, r, n=!0) {
        const s = `#_notifyAllSubscribers(${t})`;
        this._debug(s, "begin", r, `broadcast = ${n}`);
        try {
            this.broadcastChannel && n && this.broadcastChannel.postMessage({
                event: t,
                session: r
            });
            const o = []
              , i = Array.from(this.stateChangeEmitters.values()).map(async a => {
                try {
                    await a.callback(t, r)
                } catch (l) {
                    o.push(l)
                }
            }
            );
            if (await Promise.all(i),
            o.length > 0) {
                for (let a = 0; a < o.length; a += 1)
                    console.error(o[a]);
                throw o[0]
            }
        } finally {
            this._debug(s, "end")
        }
    }
    async _saveSession(t) {
        this._debug("#_saveSession()", t),
        this.suppressGetSessionWarning = !0;
        const r = Object.assign({}, t)
          , n = r.user && r.user.__isUserNotAvailableProxy === !0;
        if (this.userStorage) {
            !n && r.user && await an(this.userStorage, this.storageKey + "-user", {
                user: r.user
            });
            const s = Object.assign({}, r);
            delete s.user;
            const o = Uf(s);
            await an(this.storage, this.storageKey, o)
        } else {
            const s = Uf(r);
            await an(this.storage, this.storageKey, s)
        }
    }
    async _removeSession() {
        this._debug("#_removeSession()"),
        await er(this.storage, this.storageKey),
        await er(this.storage, this.storageKey + "-code-verifier"),
        await er(this.storage, this.storageKey + "-user"),
        this.userStorage && await er(this.userStorage, this.storageKey + "-user"),
        await this._notifyAllSubscribers("SIGNED_OUT", null)
    }
    _removeVisibilityChangedCallback() {
        this._debug("#_removeVisibilityChangedCallback()");
        const t = this.visibilityChangedCallback;
        this.visibilityChangedCallback = null;
        try {
            t && Ve() && (window != null && window.removeEventListener) && window.removeEventListener("visibilitychange", t)
        } catch (r) {
            console.error("removing visibilitychange callback failed", r)
        }
    }
    async _startAutoRefresh() {
        await this._stopAutoRefresh(),
        this._debug("#_startAutoRefresh()");
        const t = setInterval( () => this._autoRefreshTokenTick(), on);
        this.autoRefreshTicker = t,
        t && typeof t == "object" && typeof t.unref == "function" ? t.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(t),
        setTimeout(async () => {
            await this.initializePromise,
            await this._autoRefreshTokenTick()
        }
        , 0)
    }
    async _stopAutoRefresh() {
        this._debug("#_stopAutoRefresh()");
        const t = this.autoRefreshTicker;
        this.autoRefreshTicker = null,
        t && clearInterval(t)
    }
    async startAutoRefresh() {
        this._removeVisibilityChangedCallback(),
        await this._startAutoRefresh()
    }
    async stopAutoRefresh() {
        this._removeVisibilityChangedCallback(),
        await this._stopAutoRefresh()
    }
    async _autoRefreshTokenTick() {
        this._debug("#_autoRefreshTokenTick()", "begin");
        try {
            await this._acquireLock(0, async () => {
                try {
                    const t = Date.now();
                    try {
                        return await this._useSession(async r => {
                            const {data: {session: n}} = r;
                            if (!n || !n.refresh_token || !n.expires_at) {
                                this._debug("#_autoRefreshTokenTick()", "no session");
                                return
                            }
                            const s = Math.floor((n.expires_at * 1e3 - t) / on);
                            this._debug("#_autoRefreshTokenTick()", `access token expires in ${s} ticks, a tick lasts ${on}ms, refresh threshold is ${mu} ticks`),
                            s <= mu && await this._callRefreshToken(n.refresh_token)
                        }
                        )
                    } catch (r) {
                        console.error("Auto refresh tick failed with error. This is likely a transient error.", r)
                    }
                } finally {
                    this._debug("#_autoRefreshTokenTick()", "end")
                }
            }
            )
        } catch (t) {
            if (t.isAcquireTimeout || t instanceof Vg)
                this._debug("auto refresh token tick lock not available");
            else
                throw t
        }
    }
    async _handleVisibilityChange() {
        if (this._debug("#_handleVisibilityChange()"),
        !Ve() || !(window != null && window.addEventListener))
            return this.autoRefreshToken && this.startAutoRefresh(),
            !1;
        try {
            this.visibilityChangedCallback = async () => await this._onVisibilityChanged(!1),
            window == null || window.addEventListener("visibilitychange", this.visibilityChangedCallback),
            await this._onVisibilityChanged(!0)
        } catch (t) {
            console.error("_handleVisibilityChange", t)
        }
    }
    async _onVisibilityChanged(t) {
        const r = `#_onVisibilityChanged(${t})`;
        this._debug(r, "visibilityState", document.visibilityState),
        document.visibilityState === "visible" ? (this.autoRefreshToken && this._startAutoRefresh(),
        t || (await this.initializePromise,
        await this._acquireLock(-1, async () => {
            if (document.visibilityState !== "visible") {
                this._debug(r, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
                return
            }
            await this._recoverAndRefresh()
        }
        ))) : document.visibilityState === "hidden" && this.autoRefreshToken && this._stopAutoRefresh()
    }
    async _getUrlForProvider(t, r, n) {
        const s = [`provider=${encodeURIComponent(r)}`];
        if (n != null && n.redirectTo && s.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),
        n != null && n.scopes && s.push(`scopes=${encodeURIComponent(n.scopes)}`),
        this.flowType === "pkce") {
            const [o,i] = await tn(this.storage, this.storageKey)
              , a = new URLSearchParams({
                code_challenge: `${encodeURIComponent(o)}`,
                code_challenge_method: `${encodeURIComponent(i)}`
            });
            s.push(a.toString())
        }
        if (n != null && n.queryParams) {
            const o = new URLSearchParams(n.queryParams);
            s.push(o.toString())
        }
        return n != null && n.skipBrowserRedirect && s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),
        `${t}?${s.join("&")}`
    }
    async _unenroll(t) {
        try {
            return await this._useSession(async r => {
                var n;
                const {data: s, error: o} = r;
                return o ? {
                    data: null,
                    error: o
                } : await D(this.fetch, "DELETE", `${this.url}/factors/${t.factorId}`, {
                    headers: this.headers,
                    jwt: (n = s == null ? void 0 : s.session) === null || n === void 0 ? void 0 : n.access_token
                })
            }
            )
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _enroll(t) {
        try {
            return await this._useSession(async r => {
                var n, s;
                const {data: o, error: i} = r;
                if (i)
                    return {
                        data: null,
                        error: i
                    };
                const a = Object.assign({
                    friendly_name: t.friendlyName,
                    factor_type: t.factorType
                }, t.factorType === "phone" ? {
                    phone: t.phone
                } : t.factorType === "totp" ? {
                    issuer: t.issuer
                } : {})
                  , {data: l, error: u} = await D(this.fetch, "POST", `${this.url}/factors`, {
                    body: a,
                    headers: this.headers,
                    jwt: (n = o == null ? void 0 : o.session) === null || n === void 0 ? void 0 : n.access_token
                });
                return u ? {
                    data: null,
                    error: u
                } : (t.factorType === "totp" && l.type === "totp" && (!((s = l == null ? void 0 : l.totp) === null || s === void 0) && s.qr_code) && (l.totp.qr_code = `data:image/svg+xml;utf-8,${l.totp.qr_code}`),
                {
                    data: l,
                    error: null
                })
            }
            )
        } catch (r) {
            if ($(r))
                return {
                    data: null,
                    error: r
                };
            throw r
        }
    }
    async _verify(t) {
        return this._acquireLock(-1, async () => {
            try {
                return await this._useSession(async r => {
                    var n;
                    const {data: s, error: o} = r;
                    if (o)
                        return {
                            data: null,
                            error: o
                        };
                    const i = Object.assign({
                        challenge_id: t.challengeId
                    }, "webauthn"in t ? {
                        webauthn: Object.assign(Object.assign({}, t.webauthn), {
                            credential_response: t.webauthn.type === "create" ? hk(t.webauthn.credential_response) : pk(t.webauthn.credential_response)
                        })
                    } : {
                        code: t.code
                    })
                      , {data: a, error: l} = await D(this.fetch, "POST", `${this.url}/factors/${t.factorId}/verify`, {
                        body: i,
                        headers: this.headers,
                        jwt: (n = s == null ? void 0 : s.session) === null || n === void 0 ? void 0 : n.access_token
                    });
                    return l ? {
                        data: null,
                        error: l
                    } : (await this._saveSession(Object.assign({
                        expires_at: Math.round(Date.now() / 1e3) + a.expires_in
                    }, a)),
                    await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", a),
                    {
                        data: a,
                        error: l
                    })
                }
                )
            } catch (r) {
                if ($(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        }
        )
    }
    async _challenge(t) {
        return this._acquireLock(-1, async () => {
            try {
                return await this._useSession(async r => {
                    var n;
                    const {data: s, error: o} = r;
                    if (o)
                        return {
                            data: null,
                            error: o
                        };
                    const i = await D(this.fetch, "POST", `${this.url}/factors/${t.factorId}/challenge`, {
                        body: t,
                        headers: this.headers,
                        jwt: (n = s == null ? void 0 : s.session) === null || n === void 0 ? void 0 : n.access_token
                    });
                    if (i.error)
                        return i;
                    const {data: a} = i;
                    if (a.type !== "webauthn")
                        return {
                            data: a,
                            error: null
                        };
                    switch (a.webauthn.type) {
                    case "create":
                        return {
                            data: Object.assign(Object.assign({}, a), {
                                webauthn: Object.assign(Object.assign({}, a.webauthn), {
                                    credential_options: Object.assign(Object.assign({}, a.webauthn.credential_options), {
                                        publicKey: dk(a.webauthn.credential_options.publicKey)
                                    })
                                })
                            }),
                            error: null
                        };
                    case "request":
                        return {
                            data: Object.assign(Object.assign({}, a), {
                                webauthn: Object.assign(Object.assign({}, a.webauthn), {
                                    credential_options: Object.assign(Object.assign({}, a.webauthn.credential_options), {
                                        publicKey: fk(a.webauthn.credential_options.publicKey)
                                    })
                                })
                            }),
                            error: null
                        }
                    }
                }
                )
            } catch (r) {
                if ($(r))
                    return {
                        data: null,
                        error: r
                    };
                throw r
            }
        }
        )
    }
    async _challengeAndVerify(t) {
        const {data: r, error: n} = await this._challenge({
            factorId: t.factorId
        });
        return n ? {
            data: null,
            error: n
        } : await this._verify({
            factorId: t.factorId,
            challengeId: r.id,
            code: t.code
        })
    }
    async _listFactors() {
        var t;
        const {data: {user: r}, error: n} = await this.getUser();
        if (n)
            return {
                data: null,
                error: n
            };
        const s = {
            all: [],
            phone: [],
            totp: [],
            webauthn: []
        };
        for (const o of (t = r == null ? void 0 : r.factors) !== null && t !== void 0 ? t : [])
            s.all.push(o),
            o.status === "verified" && s[o.factor_type].push(o);
        return {
            data: s,
            error: null
        }
    }
    async _getAuthenticatorAssuranceLevel() {
        return this._acquireLock(-1, async () => await this._useSession(async t => {
            var r, n;
            const {data: {session: s}, error: o} = t;
            if (o)
                return {
                    data: null,
                    error: o
                };
            if (!s)
                return {
                    data: {
                        currentLevel: null,
                        nextLevel: null,
                        currentAuthenticationMethods: []
                    },
                    error: null
                };
            const {payload: i} = Ja(s.access_token);
            let a = null;
            i.aal && (a = i.aal);
            let l = a;
            ((n = (r = s.user.factors) === null || r === void 0 ? void 0 : r.filter(f => f.status === "verified")) !== null && n !== void 0 ? n : []).length > 0 && (l = "aal2");
            const c = i.amr || [];
            return {
                data: {
                    currentLevel: a,
                    nextLevel: l,
                    currentAuthenticationMethods: c
                },
                error: null
            }
        }
        ))
    }
    async fetchJwk(t, r={
        keys: []
    }) {
        let n = r.keys.find(a => a.kid === t);
        if (n)
            return n;
        const s = Date.now();
        if (n = this.jwks.keys.find(a => a.kid === t),
        n && this.jwks_cached_at + k1 > s)
            return n;
        const {data: o, error: i} = await D(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, {
            headers: this.headers
        });
        if (i)
            throw i;
        return !o.keys || o.keys.length === 0 || (this.jwks = o,
        this.jwks_cached_at = s,
        n = o.keys.find(a => a.kid === t),
        !n) ? null : n
    }
    async getClaims(t, r={}) {
        try {
            let n = t;
            if (!n) {
                const {data: g, error: x} = await this.getSession();
                if (x || !g.session)
                    return {
                        data: null,
                        error: x
                    };
                n = g.session.access_token
            }
            const {header: s, payload: o, signature: i, raw: {header: a, payload: l}} = Ja(n);
            r != null && r.allowExpired || H1(o.exp);
            const u = !s.alg || s.alg.startsWith("HS") || !s.kid || !("crypto"in globalThis && "subtle"in globalThis.crypto) ? null : await this.fetchJwk(s.kid, r != null && r.keys ? {
                keys: r.keys
            } : r == null ? void 0 : r.jwks);
            if (!u) {
                const {error: g} = await this.getUser(n);
                if (g)
                    throw g;
                return {
                    data: {
                        claims: o,
                        header: s,
                        signature: i
                    },
                    error: null
                }
            }
            const c = K1(s.alg)
              , f = await crypto.subtle.importKey("jwk", u, c, !0, ["verify"]);
            if (!await crypto.subtle.verify(c, f, i, O1(`${a}.${l}`)))
                throw new yu("Invalid JWT signature");
            return {
                data: {
                    claims: o,
                    header: s,
                    signature: i
                },
                error: null
            }
        } catch (n) {
            if ($(n))
                return {
                    data: null,
                    error: n
                };
            throw n
        }
    }
}
Hs.nextInstanceID = 0;
const kk = Hs;
class Ek extends kk {
    constructor(t) {
        super(t)
    }
}
class Sk {
    constructor(t, r, n) {
        var s, o, i;
        this.supabaseUrl = t,
        this.supabaseKey = r;
        const a = y1(t);
        if (!r)
            throw new Error("supabaseKey is required.");
        this.realtimeUrl = new URL("realtime/v1",a),
        this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws"),
        this.authUrl = new URL("auth/v1",a),
        this.storageUrl = new URL("storage/v1",a),
        this.functionsUrl = new URL("functions/v1",a);
        const l = `sb-${a.hostname.split(".")[0]}-auth-token`
          , u = {
            db: c1,
            realtime: f1,
            auth: Object.assign(Object.assign({}, d1), {
                storageKey: l
            }),
            global: u1
        }
          , c = v1(n ?? {}, u);
        this.storageKey = (s = c.auth.storageKey) !== null && s !== void 0 ? s : "",
        this.headers = (o = c.global.headers) !== null && o !== void 0 ? o : {},
        c.accessToken ? (this.accessToken = c.accessToken,
        this.auth = new Proxy({},{
            get: (f, h) => {
                throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(h)} is not possible`)
            }
        })) : this.auth = this._initSupabaseAuthClient((i = c.auth) !== null && i !== void 0 ? i : {}, this.headers, c.global.fetch),
        this.fetch = m1(r, this._getAccessToken.bind(this), c.global.fetch),
        this.realtime = this._initRealtimeClient(Object.assign({
            headers: this.headers,
            accessToken: this._getAccessToken.bind(this)
        }, c.realtime)),
        this.rest = new wb(new URL("rest/v1",a).href,{
            headers: this.headers,
            schema: c.db.schema,
            fetch: this.fetch
        }),
        this.storage = new i1(this.storageUrl.href,this.headers,this.fetch,n == null ? void 0 : n.storage),
        c.accessToken || this._listenForAuthEvents()
    }
    get functions() {
        return new db(this.functionsUrl.href,{
            headers: this.headers,
            customFetch: this.fetch
        })
    }
    from(t) {
        return this.rest.from(t)
    }
    schema(t) {
        return this.rest.schema(t)
    }
    rpc(t, r={}, n={
        head: !1,
        get: !1,
        count: void 0
    }) {
        return this.rest.rpc(t, r, n)
    }
    channel(t, r={
        config: {}
    }) {
        return this.realtime.channel(t, r)
    }
    getChannels() {
        return this.realtime.getChannels()
    }
    removeChannel(t) {
        return this.realtime.removeChannel(t)
    }
    removeAllChannels() {
        return this.realtime.removeAllChannels()
    }
    async _getAccessToken() {
        var t, r;
        if (this.accessToken)
            return await this.accessToken();
        const {data: n} = await this.auth.getSession();
        return (r = (t = n.session) === null || t === void 0 ? void 0 : t.access_token) !== null && r !== void 0 ? r : this.supabaseKey
    }
    _initSupabaseAuthClient({autoRefreshToken: t, persistSession: r, detectSessionInUrl: n, storage: s, userStorage: o, storageKey: i, flowType: a, lock: l, debug: u}, c, f) {
        const h = {
            Authorization: `Bearer ${this.supabaseKey}`,
            apikey: `${this.supabaseKey}`
        };
        return new Ek({
            url: this.authUrl.href,
            headers: Object.assign(Object.assign({}, h), c),
            storageKey: i,
            autoRefreshToken: t,
            persistSession: r,
            detectSessionInUrl: n,
            storage: s,
            userStorage: o,
            flowType: a,
            lock: l,
            debug: u,
            fetch: f,
            hasCustomAuthorizationHeader: Object.keys(this.headers).some(g => g.toLowerCase() === "authorization")
        })
    }
    _initRealtimeClient(t) {
        return new Lb(this.realtimeUrl.href,Object.assign(Object.assign({}, t), {
            params: Object.assign({
                apikey: this.supabaseKey
            }, t == null ? void 0 : t.params)
        }))
    }
    _listenForAuthEvents() {
        return this.auth.onAuthStateChange( (r, n) => {
            this._handleTokenChanged(r, "CLIENT", n == null ? void 0 : n.access_token)
        }
        )
    }
    _handleTokenChanged(t, r, n) {
        (t === "TOKEN_REFRESHED" || t === "SIGNED_IN") && this.changedAccessToken !== n ? (this.changedAccessToken = n,
        this.realtime.setAuth(n)) : t === "SIGNED_OUT" && (this.realtime.setAuth(),
        r == "STORAGE" && this.auth.signOut(),
        this.changedAccessToken = void 0)
    }
}
const Ck = (e, t, r) => new Sk(e,t,r);
function Tk() {
    if (typeof window < "u" || typeof process > "u")
        return !1;
    const e = process.version;
    if (e == null)
        return !1;
    const t = e.match(/^v(\d+)\./);
    return t ? parseInt(t[1], 10) <= 18 : !1
}
Tk() && console.warn("⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217");
function jk(e) {
    if (typeof document > "u")
        return;
    let t = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
Array(12).fill(0);
let wu = 1;
class Pk {
    constructor() {
        this.subscribe = t => (this.subscribers.push(t),
        () => {
            const r = this.subscribers.indexOf(t);
            this.subscribers.splice(r, 1)
        }
        ),
        this.publish = t => {
            this.subscribers.forEach(r => r(t))
        }
        ,
        this.addToast = t => {
            this.publish(t),
            this.toasts = [...this.toasts, t]
        }
        ,
        this.create = t => {
            var r;
            const {message: n, ...s} = t
              , o = typeof (t == null ? void 0 : t.id) == "number" || ((r = t.id) == null ? void 0 : r.length) > 0 ? t.id : wu++
              , i = this.toasts.find(l => l.id === o)
              , a = t.dismissible === void 0 ? !0 : t.dismissible;
            return this.dismissedToasts.has(o) && this.dismissedToasts.delete(o),
            i ? this.toasts = this.toasts.map(l => l.id === o ? (this.publish({
                ...l,
                ...t,
                id: o,
                title: n
            }),
            {
                ...l,
                ...t,
                id: o,
                dismissible: a,
                title: n
            }) : l) : this.addToast({
                title: n,
                ...s,
                dismissible: a,
                id: o
            }),
            o
        }
        ,
        this.dismiss = t => (t ? (this.dismissedToasts.add(t),
        requestAnimationFrame( () => this.subscribers.forEach(r => r({
            id: t,
            dismiss: !0
        })))) : this.toasts.forEach(r => {
            this.subscribers.forEach(n => n({
                id: r.id,
                dismiss: !0
            }))
        }
        ),
        t),
        this.message = (t, r) => this.create({
            ...r,
            message: t
        }),
        this.error = (t, r) => this.create({
            ...r,
            message: t,
            type: "error"
        }),
        this.success = (t, r) => this.create({
            ...r,
            type: "success",
            message: t
        }),
        this.info = (t, r) => this.create({
            ...r,
            type: "info",
            message: t
        }),
        this.warning = (t, r) => this.create({
            ...r,
            type: "warning",
            message: t
        }),
        this.loading = (t, r) => this.create({
            ...r,
            type: "loading",
            message: t
        }),
        this.promise = (t, r) => {
            if (!r)
                return;
            let n;
            r.loading !== void 0 && (n = this.create({
                ...r,
                promise: t,
                type: "loading",
                message: r.loading,
                description: typeof r.description != "function" ? r.description : void 0
            }));
            const s = Promise.resolve(t instanceof Function ? t() : t);
            let o = n !== void 0, i;
            const a = s.then(async u => {
                if (i = ["resolve", u],
                Ee.isValidElement(u))
                    o = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: u
                    });
                else if (Rk(u) && !u.ok) {
                    o = !1;
                    const f = typeof r.error == "function" ? await r.error(`HTTP error! status: ${u.status}`) : r.error
                      , h = typeof r.description == "function" ? await r.description(`HTTP error! status: ${u.status}`) : r.description
                      , x = typeof f == "object" && !Ee.isValidElement(f) ? f : {
                        message: f
                    };
                    this.create({
                        id: n,
                        type: "error",
                        description: h,
                        ...x
                    })
                } else if (u instanceof Error) {
                    o = !1;
                    const f = typeof r.error == "function" ? await r.error(u) : r.error
                      , h = typeof r.description == "function" ? await r.description(u) : r.description
                      , x = typeof f == "object" && !Ee.isValidElement(f) ? f : {
                        message: f
                    };
                    this.create({
                        id: n,
                        type: "error",
                        description: h,
                        ...x
                    })
                } else if (r.success !== void 0) {
                    o = !1;
                    const f = typeof r.success == "function" ? await r.success(u) : r.success
                      , h = typeof r.description == "function" ? await r.description(u) : r.description
                      , x = typeof f == "object" && !Ee.isValidElement(f) ? f : {
                        message: f
                    };
                    this.create({
                        id: n,
                        type: "success",
                        description: h,
                        ...x
                    })
                }
            }
            ).catch(async u => {
                if (i = ["reject", u],
                r.error !== void 0) {
                    o = !1;
                    const c = typeof r.error == "function" ? await r.error(u) : r.error
                      , f = typeof r.description == "function" ? await r.description(u) : r.description
                      , g = typeof c == "object" && !Ee.isValidElement(c) ? c : {
                        message: c
                    };
                    this.create({
                        id: n,
                        type: "error",
                        description: f,
                        ...g
                    })
                }
            }
            ).finally( () => {
                o && (this.dismiss(n),
                n = void 0),
                r.finally == null || r.finally.call(r)
            }
            )
              , l = () => new Promise( (u, c) => a.then( () => i[0] === "reject" ? c(i[1]) : u(i[1])).catch(c));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: l
            } : Object.assign(n, {
                unwrap: l
            })
        }
        ,
        this.custom = (t, r) => {
            const n = (r == null ? void 0 : r.id) || wu++;
            return this.create({
                jsx: t(n),
                id: n,
                ...r
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(t => !this.dismissedToasts.has(t.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
const rt = new Pk
  , Nk = (e, t) => {
    const r = (t == null ? void 0 : t.id) || wu++;
    return rt.addToast({
        title: e,
        ...t,
        id: r
    }),
    r
}
  , Rk = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , Ok = Nk
  , Ak = () => rt.toasts
  , Ik = () => rt.getActiveToasts()
  , Hf = Object.assign(Ok, {
    success: rt.success,
    info: rt.info,
    warning: rt.warning,
    error: rt.error,
    custom: rt.custom,
    message: rt.message,
    promise: rt.promise,
    dismiss: rt.dismiss,
    loading: rt.loading
}, {
    getHistory: Ak,
    getToasts: Ik
});
jk("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
const $k = "https://xfzkuvlciwzstelawrlu.supabase.co"
  , Lk = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhmemt1dmxjaXd6c3RlbGF3cmx1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODE1MTgsImV4cCI6MjA4MzY1NzUxOH0.B9CNyN4a3_wGslw-xk2KayAdZi_hd38ny8YMYkNFlFo";
let Kf = !1;
const Dk = async (e, t) => {
    let r = String(e);
    const n = new URL(r)
      , s = String(n.hostname);
    !s.includes("backend.") && !s.includes(".supabase.co") && (r = n.pathname + n.search,
    /((bce|console).*.baidu.*\.com)$|(\.)?miaoda\.(cn|io)$/.test(document.location.hostname) || (r = r.replace(/(\/miaoda([-_\w]+)?)(\/(backend|supabase))/, "$1/runtime$3")));
    let o = await fetch(r, t);
    try {
        const i = await o.clone().arrayBuffer()
          , a = new Response(i,o);
        if (!o.ok) {
            let l;
            try {
                l = await a.json()
            } catch {
                l = {
                    message: "服务端报错",
                    status: o.status
                }
            }
            let u = l.message || l.msg || "服务端报错";
            if (l.code === "SupabaseNotReady" && !Kf) {
                Kf = !0;
                try {
                    typeof Hf == "function" ? Hf(u) : alert(u)
                } catch {
                    alert(u)
                }
            }
        }
    } catch {}
    return o
}
  , ve = Ck($k, Lk, {
    global: {
        fetch: Dk
    },
    auth: {
        storageKey: "app-8ultkm07nu9t-auth-token"
    }
});
async function Xa(e) {
    const {data: t, error: r} = await ve.from("profiles").select("*").eq("id", e).maybeSingle();
    return r ? (console.error("获取用户信息失败:", r),
    null) : t
}
const Kg = y.createContext(void 0);
function Uk({children: e}) {
    const [t,r] = y.useState(null)
      , [n,s] = y.useState(null)
      , [o,i] = y.useState(!0)
      , a = async () => {
        if (!t) {
            s(null);
            return
        }
        const f = await Xa(t.id);
        s(f)
    }
    ;
    y.useEffect( () => {
        ve.auth.getSession().then( ({data: {session: h}}) => {
            r((h == null ? void 0 : h.user) ?? null),
            h != null && h.user && Xa(h.user.id).then(s),
            i(!1)
        }
        );
        const {data: {subscription: f}} = ve.auth.onAuthStateChange( (h, g) => {
            r((g == null ? void 0 : g.user) ?? null),
            g != null && g.user ? Xa(g.user.id).then(s) : s(null)
        }
        );
        return () => f.unsubscribe()
    }
    , []);
    const l = async (f, h) => {
        try {
            const g = `${f}@miaoda.com`
              , {error: x} = await ve.auth.signInWithPassword({
                email: g,
                password: h
            });
            if (x)
                throw x;
            return {
                error: null
            }
        } catch (g) {
            return {
                error: g
            }
        }
    }
      , u = async (f, h) => {
        try {
            const g = `${f}@miaoda.com`
              , {error: x} = await ve.auth.signUp({
                email: g,
                password: h
            });
            if (x)
                throw x;
            return {
                error: null
            }
        } catch (g) {
            return {
                error: g
            }
        }
    }
      , c = async () => {
        await ve.auth.signOut(),
        r(null),
        s(null)
    }
    ;
    return d.jsx(Kg.Provider, {
        value: {
            user: t,
            profile: n,
            loading: o,
            signInWithUsername: l,
            signUpWithUsername: u,
            signOut: c,
            refreshProfile: a
        },
        children: e
    })
}
function no() {
    const e = y.useContext(Kg);
    if (e === void 0)
        throw new Error("useAuth must be used within an AuthProvider");
    return e
}
function He({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "card",
        className: ae("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6", e),
        ...t
    })
}
function Ke({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "card-header",
        className: ae("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", e),
        ...t
    })
}
function qe({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "card-title",
        className: ae("leading-none font-semibold", e),
        ...t
    })
}
function Jt({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "card-description",
        className: ae("text-muted-foreground text-sm", e),
        ...t
    })
}
function it({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "card-content",
        className: ae("px-6", e),
        ...t
    })
}
function zr({className: e, type: t, ...r}) {
    return d.jsx("input", {
        type: t,
        "data-slot": "input",
        className: ae("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", e),
        ...r
    })
}
const Mk = 1
  , Fk = 1e6;
let Za = 0;
function zk() {
    return Za = (Za + 1) % Number.MAX_SAFE_INTEGER,
    Za.toString()
}
const el = new Map
  , qf = e => {
    if (el.has(e))
        return;
    const t = setTimeout( () => {
        el.delete(e),
        Es({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , Fk);
    el.set(e, t)
}
  , Bk = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, Mk)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(r => r.id === t.toast.id ? {
                ...r,
                ...t.toast
            } : r)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: r} = t;
            return r ? qf(r) : e.toasts.forEach(n => {
                qf(n.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(n => n.id === r || r === void 0 ? {
                    ...n,
                    open: !1
                } : n)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(r => r.id !== t.toastId)
        }
    }
}
  , ni = [];
let si = {
    toasts: []
};
function Es(e) {
    si = Bk(si, e),
    ni.forEach(t => {
        t(si)
    }
    )
}
function Vk({...e}) {
    const t = zk()
      , r = s => Es({
        type: "UPDATE_TOAST",
        toast: {
            ...s,
            id: t
        }
    })
      , n = () => Es({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return Es({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: s => {
                s || n()
            }
        }
    }),
    {
        id: t,
        dismiss: n,
        update: r
    }
}
function Er() {
    const [e,t] = y.useState(si);
    return y.useEffect( () => (ni.push(t),
    () => {
        const r = ni.indexOf(t);
        r > -1 && ni.splice(r, 1)
    }
    ), [e]),
    {
        ...e,
        toast: Vk,
        dismiss: r => Es({
            type: "DISMISS_TOAST",
            toastId: r
        })
    }
}
const Fi = ["calmriver.info", "frostypeak.info"];
async function Wk(e) {
    console.log("validateAccessKey: Validating key", {
        keyCode: e
    });
    const {data: t, error: r} = await ve.from("access_keys").select("*").eq("key_code", e).eq("is_active", !0).maybeSingle();
    if (r)
        return console.error("validateAccessKey: Error validating access key:", r),
        !1;
    const n = !!t;
    return console.log("validateAccessKey: Result", {
        keyCode: e,
        isValid: n,
        data: t
    }),
    n
}
async function Hk() {
    const e = "AcbXX3KgvqD7B8Y4WjCu6yNx1Prfu5cNHz";
    let t = "";
    for (let o = 0; o < 10; o++)
        t += e.charAt(Math.floor(Math.random() * e.length));
    console.log("generateAccessKey: Generating new key", {
        keyCode: t
    });
    const {data: {user: r}} = await ve.auth.getUser();
    if (!r)
        return console.error("generateAccessKey: No user authenticated"),
        null;
    const {data: n, error: s} = await ve.from("access_keys").insert({
        key_code: t,
        created_by: r.id
    }).select().single();
    return s ? (console.error("generateAccessKey: Error generating access key:", s),
    null) : (console.log("generateAccessKey: Key generated successfully", {
        keyCode: t,
        data: n
    }),
    n.key_code)
}
async function Kk() {
    const {data: e, error: t} = await ve.from("access_keys").select("*").order("created_at", {
        ascending: !1
    });
    return t ? (console.error("Error fetching access keys:", t),
    []) : e || []
}
async function qk(e) {
    const {error: t} = await ve.from("access_keys").delete().eq("id", e);
    return t ? (console.error("Error deleting access key:", t),
    !1) : !0
}
async function Gk(e, t) {
    const {error: r} = await ve.from("access_keys").update({
        is_active: t
    }).eq("id", e);
    return r ? (console.error("Error toggling access key status:", r),
    !1) : !0
}
async function Jk() {
    const {data: e, error: t} = await ve.from("profiles").select("*").order("created_at", {
        ascending: !1
    });
    return t ? (console.error("Error fetching users:", t),
    []) : e || []
}
async function Yk(e) {
    console.log("deleteUser: Deleting user", {
        userId: e
    });
    try {
        const {error: t} = await ve.from("profiles").delete().eq("id", e);
        return t ? (console.error("deleteUser: Error deleting profile:", t),
        !1) : (console.log("deleteUser: User deleted successfully", {
            userId: e
        }),
        !0)
    } catch (t) {
        return console.error("deleteUser: Exception:", t),
        !1
    }
}
async function Uc() {
    try {
        const {count: e, error: t} = await ve.from("profiles").select("*", {
            count: "exact",
            head: !0
        });
        if (t)
            return console.error("Error checking users:", t),
            !0;
        const r = (e || 0) > 0;
        return console.log("hasAnyUsers check:", {
            count: e,
            hasUsers: r
        }),
        r
    } catch (e) {
        return console.error("Exception in hasAnyUsers:", e),
        !0
    }
}
async function Qk(e) {
    console.log("isEmailAlreadyGenerated: Checking email", {
        email: e
    });
    const {data: t, error: r} = await ve.from("generated_emails").select("email_address").eq("email_address", e).maybeSingle();
    if (r)
        return console.error("isEmailAlreadyGenerated: Error checking email:", r),
        !1;
    const n = !!t;
    return console.log("isEmailAlreadyGenerated: Result", {
        email: e,
        exists: n
    }),
    n
}
async function Xk(e, t, r, n) {
    console.log("saveGeneratedEmail: Saving email", {
        email: e,
        domain: r,
        accessKey: n
    });
    const {error: s} = await ve.from("generated_emails").insert({
        email_address: e,
        auth_key: t,
        domain: r,
        generated_by_key: n || null
    });
    return s ? (console.error("saveGeneratedEmail: Error saving email:", s),
    !1) : (console.log("saveGeneratedEmail: Email saved successfully", {
        email: e
    }),
    !0)
}
const os = 20;
function Zk(e) {
    const t = e.split("@");
    return t.length === 2 ? t[1] : ""
}
function Gf(e) {
    return Fi.includes(e)
}
async function eE(e) {
    var t;
    console.log("createTempEmail: Starting generation process", {
        allowedDomains: Fi,
        maxRetries: os
    });
    for (let r = 1; r <= os; r++) {
        console.log(`createTempEmail: Attempt ${r}/${os}`);
        try {
            const {data: n, error: s} = await ve.functions.invoke("create-email", {
                body: JSON.stringify({}),
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (s) {
                const c = await ((t = s == null ? void 0 : s.context) == null ? void 0 : t.text());
                console.error(`createTempEmail: Edge Function error on attempt ${r}:`, c || (s == null ? void 0 : s.message));
                continue
            }
            const o = n == null ? void 0 : n.email
              , i = n == null ? void 0 : n.authKey;
            if (!o || !i) {
                console.error(`createTempEmail: Invalid response on attempt ${r}`, {
                    data: n
                });
                continue
            }
            const a = Zk(o);
            if (console.log(`createTempEmail: Received email on attempt ${r}`, {
                email: o,
                domain: a,
                isAllowed: Gf(a)
            }),
            !Gf(a)) {
                console.log("createTempEmail: Domain not allowed, retrying...", {
                    domain: a,
                    allowedDomains: Fi
                });
                continue
            }
            if (await Qk(o)) {
                console.log("createTempEmail: Email already generated, retrying...", {
                    email: o
                });
                continue
            }
            const u = await Xk(o, i, a, e);
            return u || console.error("createTempEmail: Failed to save email", {
                email: o
            }),
            console.log("createTempEmail: Success!", {
                email: o,
                domain: a,
                attempt: r,
                saved: u
            }),
            {
                email: o,
                authKey: i,
                domain: a
            }
        } catch (n) {
            console.error(`createTempEmail: Exception on attempt ${r}`, n);
            continue
        }
    }
    throw console.error(`createTempEmail: Failed after ${os} attempts`),
    new Error(`Não foi possível gerar um e-mail com domínio permitido após ${os} tentativas. Por favor, tente novamente.`)
}
async function tE(e, t) {
    var r;
    console.log("fetchEmails: Fetching emails", {
        emailAddress: e
    });
    try {
        const {data: n, error: s} = await ve.functions.invoke("fetch-emails", {
            body: JSON.stringify({
                emailAddress: e,
                authKey: t
            }),
            headers: {
                "Content-Type": "application/json"
            }
        });
        if (s) {
            const i = await ((r = s == null ? void 0 : s.context) == null ? void 0 : r.text());
            return console.error("fetchEmails: Edge Function error:", i || (s == null ? void 0 : s.message)),
            []
        }
        const o = Array.isArray(n) ? n : [];
        return console.log("fetchEmails: Success", {
            emailAddress: e,
            count: o.length
        }),
        o
    } catch (n) {
        return console.error("fetchEmails: Exception", n),
        []
    }
}
function rE({onEmailCreated: e, currentEmail: t}) {
    const [r,n] = y.useState(!1)
      , {toast: s} = Er()
      , o = async () => {
        n(!0);
        try {
            const a = localStorage.getItem("access_key_validated") || void 0
              , l = await eE(a);
            e(l),
            s({
                title: "E-mail criado com sucesso! ✨",
                description: `Seu e-mail temporário @${l.domain} está pronto para uso.`
            })
        } catch (a) {
            console.error("Erro capturado no componente:", a);
            const l = a instanceof Error ? a.message : "Erro desconhecido";
            s({
                title: "Erro ao criar e-mail",
                description: l,
                variant: "destructive"
            })
        } finally {
            n(!1)
        }
    }
      , i = async () => {
        if (t)
            try {
                await navigator.clipboard.writeText(t.email),
                s({
                    title: "E-mail copiado! 📋",
                    description: "O endereço foi copiado para a área de transferência."
                })
            } catch {
                s({
                    title: "Erro ao copiar",
                    description: "Não foi possível copiar o e-mail.",
                    variant: "destructive"
                })
            }
    }
    ;
    return d.jsxs(He, {
        className: "w-full cyber-border",
        children: [d.jsxs(Ke, {
            children: [d.jsxs(qe, {
                className: "flex items-center gap-2",
                children: [d.jsx(ru, {
                    className: "h-5 w-5 text-primary"
                }), "Gerador de E-mails Temporários"]
            }), d.jsx(Jt, {
                children: "Crie um endereço de e-mail descartável para proteger sua privacidade"
            }), d.jsxs("div", {
                className: "flex items-center gap-2 text-xs text-muted-foreground mt-2",
                children: [d.jsx(pf, {
                    className: "h-3 w-3"
                }), d.jsxs("span", {
                    children: ["Domínios permitidos: ", Fi.join(", ")]
                })]
            })]
        }), d.jsx(it, {
            className: "space-y-4",
            children: t ? d.jsxs("div", {
                className: "space-y-3",
                children: [d.jsxs("div", {
                    className: "flex gap-2",
                    children: [d.jsx(zr, {
                        value: t.email,
                        readOnly: !0,
                        className: "font-mono text-sm cyber-border"
                    }), d.jsx(Se, {
                        onClick: i,
                        variant: "outline",
                        size: "icon",
                        title: "Copiar e-mail",
                        className: "cyber-border",
                        children: d.jsx(Hm, {
                            className: "h-4 w-4"
                        })
                    })]
                }), d.jsxs("div", {
                    className: "flex items-center gap-2 text-xs text-muted-foreground px-1",
                    children: [d.jsx(pf, {
                        className: "h-3 w-3"
                    }), d.jsxs("span", {
                        children: ["Domínio: @", t.domain]
                    })]
                }), d.jsxs(Se, {
                    onClick: o,
                    disabled: r,
                    variant: "outline",
                    className: "w-full cyber-border",
                    children: [d.jsx(nu, {
                        className: `h-4 w-4 mr-2 ${r ? "animate-spin" : ""}`
                    }), r ? "Gerando novo e-mail..." : "Gerar Novo E-mail"]
                })]
            }) : d.jsx(Se, {
                onClick: o,
                disabled: r,
                className: "w-full neon-glow",
                size: "lg",
                children: r ? d.jsxs(d.Fragment, {
                    children: [d.jsx(nu, {
                        className: "h-4 w-4 mr-2 animate-spin"
                    }), "Gerando e-mail..."]
                }) : d.jsxs(d.Fragment, {
                    children: [d.jsx(ru, {
                        className: "h-4 w-4 mr-2"
                    }), "Criar E-mail Temporário"]
                })
            })
        })]
    })
}
const nE = ia("inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
            secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
            destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function oi({className: e, variant: t, asChild: r=!1, ...n}) {
    const s = r ? Vm : "span";
    return d.jsx(s, {
        "data-slot": "badge",
        className: ae(nE({
            variant: t
        }), e),
        ...n
    })
}
function sE({email: e}) {
    const t = r => {
        if (!r)
            return "Data não disponível";
        try {
            const n = new Date(r);
            return Number.isNaN(n.getTime()) ? "Data inválida" : new Intl.DateTimeFormat("pt-BR",{
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }).format(n)
        } catch (n) {
            return console.error("Erro ao formatar data:", n, "Data recebida:", r),
            "Data inválida"
        }
    }
    ;
    return d.jsxs(He, {
        className: "w-full hover:shadow-md transition-shadow",
        children: [d.jsxs(Ke, {
            className: "pb-3",
            children: [d.jsxs("div", {
                className: "flex items-start justify-between gap-2",
                children: [d.jsxs("div", {
                    className: "flex-1 min-w-0",
                    children: [d.jsx(qe, {
                        className: "text-base font-semibold truncate",
                        children: e.subject || "(Sem assunto)"
                    }), d.jsxs(Jt, {
                        className: "flex items-center gap-2 mt-1",
                        children: [d.jsx(ru, {
                            className: "h-3 w-3 shrink-0"
                        }), d.jsx("span", {
                            className: "truncate",
                            children: e.from
                        })]
                    })]
                }), e.attachments && e.attachments.length > 0 && d.jsxs(oi, {
                    variant: "secondary",
                    className: "shrink-0",
                    children: [d.jsx(K_, {
                        className: "h-3 w-3 mr-1"
                    }), e.attachments.length]
                })]
            }), d.jsxs("div", {
                className: "flex items-center gap-1 text-xs text-muted-foreground mt-2",
                children: [d.jsx(S_, {
                    className: "h-3 w-3"
                }), t(e.created_at)]
            })]
        }), d.jsx(it, {
            children: d.jsx("div", {
                className: "text-sm text-foreground/80 whitespace-pre-wrap break-words max-h-40 overflow-y-auto",
                children: e.body_text || "Sem conteúdo de texto"
            })
        })]
    })
}
function oE({emailAddress: e, authKey: t}) {
    const [r,n] = y.useState([])
      , [s,o] = y.useState(!1)
      , {toast: i} = Er()
      , a = async () => {
        if (!(!e || !t)) {
            o(!0);
            try {
                const l = await tE(e, t);
                n(l)
            } catch {
                i({
                    title: "Erro ao buscar e-mails",
                    description: "Não foi possível carregar os e-mails. Tente novamente.",
                    variant: "destructive"
                })
            } finally {
                o(!1)
            }
        }
    }
    ;
    return y.useEffect( () => {
        if (!e || !t)
            return;
        a();
        const l = setInterval(a, 1e4);
        return () => clearInterval(l)
    }
    , [e, t]),
    !e || !t ? d.jsx(He, {
        className: "w-full",
        children: d.jsxs(Ke, {
            children: [d.jsxs(qe, {
                className: "flex items-center gap-2",
                children: [d.jsx(Ba, {
                    className: "h-5 w-5 text-muted-foreground"
                }), "Caixa de Entrada"]
            }), d.jsx(Jt, {
                children: "Crie um e-mail temporário para começar a receber mensagens"
            })]
        })
    }) : d.jsxs(He, {
        className: "w-full",
        children: [d.jsx(Ke, {
            children: d.jsxs("div", {
                className: "flex items-center justify-between",
                children: [d.jsxs("div", {
                    children: [d.jsxs(qe, {
                        className: "flex items-center gap-2",
                        children: [d.jsx(Ba, {
                            className: "h-5 w-5 text-primary"
                        }), "Caixa de Entrada"]
                    }), d.jsx(Jt, {
                        children: r.length === 0 ? "Nenhum e-mail recebido ainda" : `${r.length} ${r.length === 1 ? "e-mail" : "e-mails"} recebido${r.length === 1 ? "" : "s"}`
                    })]
                }), d.jsxs(Se, {
                    onClick: a,
                    disabled: s,
                    variant: "outline",
                    size: "sm",
                    children: [d.jsx(nu, {
                        className: `h-4 w-4 mr-2 ${s ? "animate-spin" : ""}`
                    }), "Atualizar"]
                })]
            })
        }), d.jsx(it, {
            children: r.length === 0 ? d.jsxs("div", {
                className: "text-center py-12 text-muted-foreground",
                children: [d.jsx(Ba, {
                    className: "h-12 w-12 mx-auto mb-3 opacity-50"
                }), d.jsx("p", {
                    className: "text-sm",
                    children: "Aguardando e-mails..."
                }), d.jsx("p", {
                    className: "text-xs mt-1",
                    children: "A lista é atualizada automaticamente a cada 10 segundos"
                })]
            }) : d.jsx("div", {
                className: "space-y-3",
                children: r.map(l => d.jsx(sE, {
                    email: l
                }, l.id))
            })
        })]
    })
}
const is = "temp_email_current";
function iE() {
    const [e,t] = y.useState(null)
      , {profile: r, signOut: n} = no()
      , s = br()
      , {toast: o} = Er();
    y.useEffect( () => {
        const u = localStorage.getItem(is);
        if (u)
            try {
                const c = JSON.parse(u);
                console.log("Carregando e-mail salvo do localStorage:", c),
                t(c)
            } catch (c) {
                console.error("Erro ao carregar e-mail do localStorage:", c),
                localStorage.removeItem(is)
            }
    }
    , []);
    const i = u => {
        console.log("Novo e-mail criado, salvando no localStorage:", u),
        t(u),
        localStorage.setItem(is, JSON.stringify(u))
    }
      , a = async () => {
        await n(),
        localStorage.removeItem(is),
        o({
            title: "Logout realizado",
            description: "Até logo!"
        }),
        s("/access-key")
    }
      , l = () => {
        localStorage.removeItem("access_key_validated"),
        localStorage.removeItem(is),
        o({
            title: "Saindo do sistema",
            description: "Até logo!"
        }),
        s("/access-key")
    }
    ;
    return d.jsxs("div", {
        className: "min-h-screen bg-background scan-lines",
        children: [d.jsx("nav", {
            className: "border-b cyber-border bg-card/50 backdrop-blur-sm sticky top-0 z-50",
            children: d.jsx("div", {
                className: "container mx-auto px-4 py-3",
                children: d.jsxs("div", {
                    className: "flex items-center justify-between border-solid border-[#404084] border-[0px] bg-[#ef2d2d00] bg-none border-[#414178]",
                    children: [d.jsx("div", {
                        className: "flex items-center gap-2",
                        children: d.jsx("h2", {
                            className: "text-xl font-bold gradient-text",
                            children: "Gerador de E-mails Temporários"
                        })
                    }), d.jsx("div", {
                        className: "flex items-center gap-3 border-solid border-[#1d3a32] border-[0px] border-[#09ffbe]",
                        children: r ? d.jsxs(d.Fragment, {
                            children: [d.jsxs("div", {
                                className: "flex items-center gap-2 text-sm border-solid border-[#414178] border-[0px] bg-[#83545400] bg-none border-[#414178]",
                                children: [d.jsx(jc, {
                                    className: "h-4 w-4 text-muted-foreground"
                                }), d.jsx("span", {
                                    className: "font-medium text-foreground border-solid border-[#1ddf14] border-[0px] bg-[#ef2d2d00] bg-none border-[#1ddf14]",
                                    children: r.username
                                }), r.role === "admin" && d.jsx("span", {
                                    className: "text-xs px-2 py-0.5 rounded-full font-semibold border-solid border-[#546180] border-[0px] bg-[#00000033] bg-none text-[#d112ff] border-[#546180]",
                                    children: "Admin"
                                })]
                            }), r.role === "admin" && d.jsxs(Se, {
                                variant: "outline",
                                size: "sm",
                                onClick: () => s("/admin"),
                                className: "cyber-border neon-glow text-[#00ff11]",
                                children: [d.jsx(su, {
                                    className: "h-4 w-4 mr-2"
                                }), "Painel Admin"]
                            }), d.jsxs(Se, {
                                variant: "outline",
                                size: "sm",
                                onClick: a,
                                className: "cyber-border text-[#ff2300]",
                                children: [d.jsx(V_, {
                                    className: "h-4 w-4 mr-2"
                                }), "Sair"]
                            })]
                        }) : d.jsxs(Se, {
                            variant: "outline",
                            size: "sm",
                            onClick: l,
                            className: "cyber-border text-[#ff1017] bg-[#070707] bg-none",
                            children: [d.jsx(U_, {
                                className: "h-4 w-4 mr-2"
                            }), "Sair do Sistema"]
                        })
                    })]
                })
            })
        }), d.jsx("div", {
            className: "container mx-auto px-4 py-8 max-w-4xl",
            children: d.jsxs("div", {
                className: "space-y-6",
                children: [d.jsxs("div", {
                    className: "text-center space-y-2",
                    children: [d.jsx("h1", {
                        className: "text-3xl xl:text-4xl font-bold gradient-text",
                        children: "Seth* TempMails"
                    }), d.jsx("p", {
                        className: "text-muted-foreground text-sm xl:text-base",
                        children: "Proteja sua privacidade com endereços de e-mail descartáveis"
                    })]
                }), d.jsxs(Bt, {
                    className: "cyber-border bg-primary/5",
                    children: [d.jsx(Tc, {
                        className: "h-4 w-4"
                    }), d.jsx(Vt, {
                        children: "Os e-mails temporários são válidos por tempo limitado e serão excluídos automaticamente. Use-os para cadastros, testes ou quando não quiser fornecer seu e-mail pessoal."
                    })]
                }), d.jsx(rE, {
                    onEmailCreated: i,
                    currentEmail: e
                }), d.jsx(oE, {
                    emailAddress: (e == null ? void 0 : e.email) || null,
                    authKey: (e == null ? void 0 : e.authKey) || null
                })]
            })
        })]
    })
}
var aE = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , Et = aE.reduce( (e, t) => {
    const r = Oi(`Primitive.${t}`)
      , n = y.forwardRef( (s, o) => {
        const {asChild: i, ...a} = s
          , l = i ? r : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        d.jsx(l, {
            ...a,
            ref: o
        })
    }
    );
    return n.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: n
    }
}
, {});
function qg(e, t) {
    e && na.flushSync( () => e.dispatchEvent(t))
}
var lE = "Label"
  , Gg = y.forwardRef( (e, t) => d.jsx(Et.label, {
    ...e,
    ref: t,
    onMouseDown: r => {
        var s;
        r.target.closest("button, input, select, textarea") || ((s = e.onMouseDown) == null || s.call(e, r),
        !r.defaultPrevented && r.detail > 1 && r.preventDefault())
    }
}));
Gg.displayName = lE;
var uE = Gg;
function Tn({className: e, ...t}) {
    return d.jsx(uE, {
        "data-slot": "label",
        className: ae("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e),
        ...t
    })
}
function cE() {
    const [e,t] = y.useState("")
      , [r,n] = y.useState(!1)
      , [s,o] = y.useState("")
      , [i,a] = y.useState(!1)
      , l = br()
      , {toast: u} = Er();
    y.useEffect( () => {
        localStorage.getItem("access_key_validated") && a(!0)
    }
    , []);
    const c = async f => {
        if (f.preventDefault(),
        o(""),
        !e.trim()) {
            o("Por favor, insira uma chave de acesso");
            return
        }
        if (e.toUpperCase() === "ADMIN99") {
            console.log("ADMIN99 detectado, permitindo acesso ao login de admin"),
            localStorage.setItem("access_key_validated", "ADMIN99"),
            u({
                title: "Acesso Admin Liberado! 👑",
                description: "Código secreto reconhecido. Redirecionando para login..."
            }),
            setTimeout( () => {
                l("/login")
            }
            , 1e3);
            return
        }
        if (e.length !== 10) {
            o("A chave de acesso deve ter 10 caracteres");
            return
        }
        n(!0);
        try {
            await Wk(e.toUpperCase()) ? (localStorage.setItem("access_key_validated", e.toUpperCase()),
            u({
                title: "Acesso Liberado! ✨",
                description: "Bem-vindo ao sistema de e-mails temporários!"
            }),
            setTimeout( () => {
                l("/")
            }
            , 1e3)) : o("Chave de acesso inválida ou expirada")
        } catch (h) {
            console.error("Erro ao validar chave:", h),
            o("Erro ao validar chave de acesso. Tente novamente.")
        } finally {
            n(!1)
        }
    }
    ;
    return d.jsx("div", {
        className: "min-h-screen flex items-center justify-center p-4 scan-lines bg-gray-900",
        children: d.jsxs("div", {
            className: "w-full max-w-md",
            children: [d.jsxs(He, {
                className: "cyber-border neon-glow",
                children: [d.jsxs(Ke, {
                    className: "text-center space-y-4",
                    children: [d.jsx("div", {
                        className: "mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center",
                        children: d.jsx(Ai, {
                            className: "h-8 w-8 text-primary"
                        })
                    }), d.jsx(qe, {
                        className: "text-3xl font-bold gradient-text",
                        children: "Acesso Restrito"
                    }), d.jsx(Jt, {
                        className: "text-base",
                        children: "Insira sua chave de acesso para continuar"
                    })]
                }), d.jsxs(it, {
                    children: [i && d.jsxs(Bt, {
                        className: "mb-4 cyber-border bg-green-500/10 border-green-500/30",
                        children: [d.jsx(Tc, {
                            className: "h-4 w-4 text-green-500"
                        }), d.jsxs(Vt, {
                            className: "text-xs",
                            children: [d.jsx("strong", {
                                children: "Chave já validada!"
                            }), " Você pode fazer login diretamente."]
                        })]
                    }), d.jsxs("form", {
                        onSubmit: c,
                        className: "space-y-6",
                        children: [d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "keyCode",
                                className: "text-sm font-medium",
                                children: "Chave de Acesso"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(Km, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "keyCode",
                                    type: "text",
                                    placeholder: "XXXXXXXXXX",
                                    value: e,
                                    onChange: f => t(f.target.value.toUpperCase()),
                                    maxLength: 10,
                                    className: "pl-10 text-center text-lg tracking-widest font-mono cyber-border",
                                    disabled: r
                                })]
                            }), d.jsx("p", {
                                className: "text-xs text-muted-foreground text-center",
                                children: "Digite a chave de 10 caracteres fornecida pelo administrador"
                            })]
                        }), s && d.jsx(Bt, {
                            variant: "destructive",
                            className: "cyber-border",
                            children: d.jsx(Vt, {
                                children: s
                            })
                        }), d.jsx(Se, {
                            type: "submit",
                            className: "w-full neon-glow",
                            disabled: r || e.length !== 10 && e.toUpperCase() !== "ADMIN99",
                            children: r ? d.jsxs(d.Fragment, {
                                children: [d.jsx("div", {
                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                }), "Validando..."]
                            }) : d.jsxs(d.Fragment, {
                                children: [d.jsx(qm, {
                                    className: "h-4 w-4 mr-2"
                                }), "Validar Chave"]
                            })
                        })]
                    }), i && d.jsx("div", {
                        className: "mt-6",
                        children: d.jsx(to, {
                            to: "/",
                            children: d.jsxs(Se, {
                                variant: "outline",
                                className: "w-full cyber-border",
                                children: [d.jsx(Ii, {
                                    className: "h-4 w-4 mr-2"
                                }), "Ir para o Sistema"]
                            })
                        })
                    }), d.jsxs("div", {
                        className: "mt-6 text-center",
                        children: [d.jsx("p", {
                            className: "text-xs text-muted-foreground",
                            children: "Não possui uma chave de acesso?"
                        }), d.jsx("p", {
                            className: "text-xs text-muted-foreground mt-1",
                            children: "Entre em contato com o administrador do sistema"
                        })]
                    })]
                })]
            }), d.jsx("div", {
                className: "mt-6 text-center",
                children: d.jsx("p", {
                    className: "text-xs text-muted-foreground",
                    children: "Sistema de E-mails Temporários • Acesso Controlado"
                })
            })]
        })
    })
}
function dE() {
    var p;
    const [e,t] = y.useState("")
      , [r,n] = y.useState("")
      , [s,o] = y.useState(!1)
      , [i,a] = y.useState("")
      , [l,u] = y.useState(!1)
      , [c,f] = y.useState(!0)
      , {signInWithUsername: h} = no()
      , g = br()
      , x = kt()
      , {toast: w} = Er()
      , b = ((p = x.state) == null ? void 0 : p.from) || "/";
    y.useEffect( () => {
        (async () => {
            const _ = await Uc();
            u(!_),
            f(!1)
        }
        )()
    }
    , []);
    const v = async m => {
        if (m.preventDefault(),
        a(""),
        !e.trim() || !r.trim()) {
            a("Por favor, preencha todos os campos");
            return
        }
        if (!/^[a-zA-Z0-9_]+$/.test(e)) {
            a("Nome de usuário deve conter apenas letras, números e _");
            return
        }
        o(!0);
        try {
            const {error: _} = await h(e, r);
            if (_) {
                _.message.includes("Invalid login credentials") ? a("Usuário ou senha incorretos") : a(_.message);
                return
            }
            w({
                title: "Login realizado! ✨",
                description: "Bem-vindo de volta!"
            }),
            g(b, {
                replace: !0
            })
        } catch (_) {
            console.error("Erro no login:", _),
            a("Erro ao fazer login. Tente novamente.")
        } finally {
            o(!1)
        }
    }
    ;
    return d.jsx("div", {
        className: "min-h-screen flex items-center justify-center p-4 scan-lines animated-gradient",
        children: d.jsxs("div", {
            className: "w-full max-w-md",
            children: [d.jsxs(He, {
                className: "cyber-border neon-glow",
                children: [d.jsxs(Ke, {
                    className: "text-center space-y-4",
                    children: [d.jsx("div", {
                        className: "mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center",
                        children: d.jsx(Ii, {
                            className: "h-8 w-8 text-primary"
                        })
                    }), d.jsx(qe, {
                        className: "text-3xl font-bold gradient-text",
                        children: "Entrar no Sistema"
                    }), d.jsx(Jt, {
                        className: "text-base",
                        children: "Acesse sua conta para gerenciar e-mails temporários"
                    })]
                }), d.jsxs(it, {
                    children: [d.jsxs("form", {
                        onSubmit: v,
                        className: "space-y-4",
                        children: [d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "username",
                                children: "Nome de Usuário"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(jc, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "username",
                                    type: "text",
                                    placeholder: "seu_usuario",
                                    value: e,
                                    onChange: m => t(m.target.value),
                                    className: "pl-10 cyber-border",
                                    disabled: s,
                                    autoComplete: "username"
                                })]
                            })]
                        }), d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "password",
                                children: "Senha"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(Ai, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "password",
                                    type: "password",
                                    placeholder: "••••••••",
                                    value: r,
                                    onChange: m => n(m.target.value),
                                    className: "pl-10 cyber-border",
                                    disabled: s,
                                    autoComplete: "current-password"
                                })]
                            })]
                        }), i && d.jsx(Bt, {
                            variant: "destructive",
                            className: "cyber-border",
                            children: d.jsx(Vt, {
                                children: i
                            })
                        }), d.jsx(Se, {
                            type: "submit",
                            className: "w-full neon-glow",
                            disabled: s,
                            children: s ? d.jsxs(d.Fragment, {
                                children: [d.jsx("div", {
                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                }), "Entrando..."]
                            }) : d.jsxs(d.Fragment, {
                                children: [d.jsx(Ii, {
                                    className: "h-4 w-4 mr-2"
                                }), "Entrar"]
                            })
                        })]
                    }), !c && l && d.jsx("div", {
                        className: "mt-6 text-center",
                        children: d.jsxs("p", {
                            className: "text-sm text-muted-foreground",
                            children: ["Não tem uma conta?", " ", d.jsxs(to, {
                                to: "/register",
                                className: "text-primary hover:underline font-medium",
                                children: [d.jsx(ou, {
                                    className: "inline h-4 w-4 mr-1"
                                }), "Criar conta"]
                            })]
                        })
                    })]
                })]
            }), d.jsx("div", {
                className: "mt-6 text-center",
                children: d.jsx("p", {
                    className: "text-xs text-muted-foreground",
                    children: "Sistema de E-mails Temporários • Acesso Seguro"
                })
            })]
        })
    })
}
function fE() {
    const [e,t] = y.useState("")
      , [r,n] = y.useState("")
      , [s,o] = y.useState("")
      , [i,a] = y.useState(!1)
      , [l,u] = y.useState("")
      , [c,f] = y.useState(!1)
      , [h,g] = y.useState(!0)
      , {signUpWithUsername: x, signInWithUsername: w} = no()
      , b = br()
      , {toast: v} = Er();
    y.useEffect( () => {
        (async () => {
            console.log("RegisterPage: Checking if first user...");
            const _ = await Uc()
              , k = !_;
            if (console.log("RegisterPage: Is first user?", {
                usersExist: _,
                isFirst: k
            }),
            _ && localStorage.getItem("access_key_validated") !== "ADMIN99") {
                console.log("RegisterPage: Acesso negado - já existem usuários e não tem ADMIN99"),
                v({
                    title: "Acesso Negado ❌",
                    description: "O sistema já possui administradores. Use uma chave de acesso válida.",
                    variant: "destructive"
                }),
                b("/access-key");
                return
            }
            f(k),
            g(!1)
        }
        )()
    }
    , [b, v]);
    const p = async m => {
        if (m.preventDefault(),
        u(""),
        !e.trim() || !r.trim() || !s.trim()) {
            u("Por favor, preencha todos os campos");
            return
        }
        if (!/^[a-zA-Z0-9_]+$/.test(e)) {
            u("Nome de usuário deve conter apenas letras, números e _");
            return
        }
        if (e.length < 3) {
            u("Nome de usuário deve ter pelo menos 3 caracteres");
            return
        }
        if (r.length < 6) {
            u("Senha deve ter pelo menos 6 caracteres");
            return
        }
        if (r !== s) {
            u("As senhas não coincidem");
            return
        }
        a(!0);
        try {
            const {error: _} = await x(e, r);
            if (_) {
                _.message.includes("already registered") ? u("Este nome de usuário já está em uso") : u(_.message);
                return
            }
            const {error: k} = await w(e, r);
            if (k) {
                v({
                    title: c ? "Conta Admin Criada! 👑" : "Conta criada! ✨",
                    description: "Faça login para continuar."
                }),
                b("/login");
                return
            }
            v({
                title: c ? "Conta Admin Criada com Sucesso! 👑" : "Conta criada com sucesso! ✨",
                description: c ? "Você é o administrador do sistema!" : "Bem-vindo ao sistema!"
            }),
            b("/")
        } catch (_) {
            console.error("Erro no registro:", _),
            u("Erro ao criar conta. Tente novamente.")
        } finally {
            a(!1)
        }
    }
    ;
    return h ? d.jsx("div", {
        className: "flex items-center justify-center min-h-screen scan-lines",
        children: d.jsxs("div", {
            className: "flex flex-col items-center gap-4",
            children: [d.jsx("div", {
                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary neon-glow"
            }), d.jsx("p", {
                className: "text-sm text-muted-foreground",
                children: "Verificando sistema..."
            })]
        })
    }) : d.jsx("div", {
        className: "min-h-screen flex items-center justify-center p-4 scan-lines animated-gradient",
        children: d.jsxs("div", {
            className: "w-full max-w-md",
            children: [d.jsxs(He, {
                className: "cyber-border neon-glow",
                children: [d.jsxs(Ke, {
                    className: "text-center space-y-4",
                    children: [d.jsx("div", {
                        className: `mx-auto w-16 h-16 rounded-full ${c ? "bg-yellow-500/10" : "bg-secondary/10"} flex items-center justify-center`,
                        children: c ? d.jsx(za, {
                            className: "h-8 w-8 text-yellow-500"
                        }) : d.jsx(ou, {
                            className: "h-8 w-8 text-secondary"
                        })
                    }), d.jsx(qe, {
                        className: "text-3xl font-bold gradient-text",
                        children: c ? "Configuração Inicial" : "Criar Conta"
                    }), d.jsx(Jt, {
                        className: "text-base",
                        children: c ? "Crie a primeira conta - você será o administrador!" : "Registre-se para acessar o sistema"
                    })]
                }), d.jsxs(it, {
                    children: [c ? d.jsxs(Bt, {
                        className: "mb-4 cyber-border bg-yellow-500/10 border-yellow-500/30",
                        children: [d.jsx(za, {
                            className: "h-4 w-4 text-yellow-500"
                        }), d.jsxs(Vt, {
                            className: "text-xs",
                            children: [d.jsx("strong", {
                                children: "🎉 Primeira Configuração!"
                            }), " Você será o administrador do sistema e poderá gerar chaves de acesso para outros usuários."]
                        })]
                    }) : d.jsxs(Bt, {
                        className: "mb-4 cyber-border bg-primary/5",
                        children: [d.jsx(Tc, {
                            className: "h-4 w-4"
                        }), d.jsx(Vt, {
                            className: "text-xs",
                            children: "Após criar sua conta, você terá acesso ao sistema de e-mails temporários."
                        })]
                    }), d.jsxs("form", {
                        onSubmit: p,
                        className: "space-y-4",
                        children: [d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "username",
                                children: "Nome de Usuário"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(jc, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "username",
                                    type: "text",
                                    placeholder: "seu_usuario",
                                    value: e,
                                    onChange: m => t(m.target.value),
                                    className: "pl-10 cyber-border",
                                    disabled: i,
                                    autoComplete: "username"
                                })]
                            }), d.jsx("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Apenas letras, números e _ (mínimo 3 caracteres)"
                            })]
                        }), d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "password",
                                children: "Senha"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(Ai, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "password",
                                    type: "password",
                                    placeholder: "••••••••",
                                    value: r,
                                    onChange: m => n(m.target.value),
                                    className: "pl-10 cyber-border",
                                    disabled: i,
                                    autoComplete: "new-password"
                                })]
                            }), d.jsx("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Mínimo 6 caracteres"
                            })]
                        }), d.jsxs("div", {
                            className: "space-y-2",
                            children: [d.jsx(Tn, {
                                htmlFor: "confirmPassword",
                                children: "Confirmar Senha"
                            }), d.jsxs("div", {
                                className: "relative",
                                children: [d.jsx(Ai, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                }), d.jsx(zr, {
                                    id: "confirmPassword",
                                    type: "password",
                                    placeholder: "••••••••",
                                    value: s,
                                    onChange: m => o(m.target.value),
                                    className: "pl-10 cyber-border",
                                    disabled: i,
                                    autoComplete: "new-password"
                                })]
                            })]
                        }), l && d.jsx(Bt, {
                            variant: "destructive",
                            className: "cyber-border",
                            children: d.jsx(Vt, {
                                children: l
                            })
                        }), d.jsx(Se, {
                            type: "submit",
                            className: "w-full neon-glow",
                            disabled: i,
                            children: i ? d.jsxs(d.Fragment, {
                                children: [d.jsx("div", {
                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                }), "Criando conta..."]
                            }) : d.jsx(d.Fragment, {
                                children: c ? d.jsxs(d.Fragment, {
                                    children: [d.jsx(za, {
                                        className: "h-4 w-4 mr-2"
                                    }), "Criar Conta Admin"]
                                }) : d.jsxs(d.Fragment, {
                                    children: [d.jsx(ou, {
                                        className: "h-4 w-4 mr-2"
                                    }), "Criar Conta"]
                                })
                            })
                        })]
                    }), !c && d.jsx("div", {
                        className: "mt-6 text-center",
                        children: d.jsxs("p", {
                            className: "text-sm text-muted-foreground",
                            children: ["Já tem uma conta?", " ", d.jsxs(to, {
                                to: "/login",
                                className: "text-primary hover:underline font-medium",
                                children: [d.jsx(Ii, {
                                    className: "inline h-4 w-4 mr-1"
                                }), "Fazer login"]
                            })]
                        })
                    })]
                })]
            }), d.jsx("div", {
                className: "mt-6 text-center",
                children: d.jsxs("p", {
                    className: "text-xs text-muted-foreground",
                    children: ["Sistema de E-mails Temporários • ", c ? "Configuração Inicial" : "Registro Seguro"]
                })
            })]
        })
    })
}
function Jf({className: e, ...t}) {
    return d.jsx("div", {
        "data-slot": "table-container",
        className: "relative w-full overflow-x-auto",
        children: d.jsx("table", {
            "data-slot": "table",
            className: ae("w-full caption-bottom text-sm", e),
            ...t
        })
    })
}
function Yf({className: e, ...t}) {
    return d.jsx("thead", {
        "data-slot": "table-header",
        className: ae("[&_tr]:border-b", e),
        ...t
    })
}
function Qf({className: e, ...t}) {
    return d.jsx("tbody", {
        "data-slot": "table-body",
        className: ae("[&_tr:last-child]:border-0", e),
        ...t
    })
}
function Uo({className: e, ...t}) {
    return d.jsx("tr", {
        "data-slot": "table-row",
        className: ae("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", e),
        ...t
    })
}
function At({className: e, ...t}) {
    return d.jsx("th", {
        "data-slot": "table-head",
        className: ae("text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
        ...t
    })
}
function It({className: e, ...t}) {
    return d.jsx("td", {
        "data-slot": "table-cell",
        className: ae("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
        ...t
    })
}
function hE() {
    const {profile: e} = no()
      , t = br()
      , {toast: r} = Er()
      , [n,s] = y.useState([])
      , [o,i] = y.useState([])
      , [a,l] = y.useState(!0)
      , [u,c] = y.useState(!1);
    y.useEffect( () => {
        if (e && e.role !== "admin") {
            r({
                title: "Acesso Negado",
                description: "Você não tem permissão para acessar esta página.",
                variant: "destructive"
            }),
            t("/");
            return
        }
        f()
    }
    , [e, t, r]);
    const f = async () => {
        l(!0);
        try {
            const [_,k] = await Promise.all([Kk(), Jk()]);
            s(_),
            i(k)
        } catch (_) {
            console.error("Erro ao carregar dados:", _),
            r({
                title: "Erro",
                description: "Falha ao carregar dados do painel.",
                variant: "destructive"
            })
        } finally {
            l(!1)
        }
    }
      , h = async () => {
        c(!0);
        try {
            const _ = await Hk();
            if (_)
                r({
                    title: "Chave Gerada! ✨",
                    description: `Nova chave: ${_}`
                }),
                await f();
            else
                throw new Error("Falha ao gerar chave")
        } catch (_) {
            console.error("Erro ao gerar chave:", _),
            r({
                title: "Erro",
                description: "Falha ao gerar chave de acesso.",
                variant: "destructive"
            })
        } finally {
            c(!1)
        }
    }
      , g = _ => {
        navigator.clipboard.writeText(_),
        r({
            title: "Copiado!",
            description: "Chave copiada para a área de transferência."
        })
    }
      , x = async _ => {
        if (confirm("Tem certeza que deseja excluir esta chave?"))
            try {
                if (await qk(_))
                    r({
                        title: "Chave Excluída",
                        description: "A chave foi removida com sucesso."
                    }),
                    await f();
                else
                    throw new Error("Falha ao excluir chave")
            } catch (k) {
                console.error("Erro ao excluir chave:", k),
                r({
                    title: "Erro",
                    description: "Falha ao excluir chave de acesso.",
                    variant: "destructive"
                })
            }
    }
      , w = async (_, k) => {
        try {
            if (await Gk(_, !k))
                r({
                    title: "Status Atualizado",
                    description: `Chave ${k ? "desativada" : "ativada"} com sucesso.`
                }),
                await f();
            else
                throw new Error("Falha ao atualizar status")
        } catch (E) {
            console.error("Erro ao atualizar status:", E),
            r({
                title: "Erro",
                description: "Falha ao atualizar status da chave.",
                variant: "destructive"
            })
        }
    }
      , b = async (_, k) => {
        if (_ === (e == null ? void 0 : e.id)) {
            r({
                title: "Ação Não Permitida",
                description: "Você não pode deletar sua própria conta.",
                variant: "destructive"
            });
            return
        }
        if (confirm(`Tem certeza que deseja deletar o usuário "${k}"? Esta ação não pode ser desfeita.`))
            try {
                if (await Yk(_))
                    r({
                        title: "Usuário Deletado",
                        description: `Usuário "${k}" foi removido do sistema.`
                    }),
                    await f();
                else
                    throw new Error("Falha ao deletar usuário")
            } catch (E) {
                console.error("Erro ao deletar usuário:", E),
                r({
                    title: "Erro",
                    description: "Falha ao deletar usuário.",
                    variant: "destructive"
                })
            }
    }
      , v = _ => new Date(_).toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    if (a)
        return d.jsx("div", {
            className: "flex items-center justify-center min-h-screen scan-lines",
            children: d.jsxs("div", {
                className: "flex flex-col items-center gap-4",
                children: [d.jsx("div", {
                    className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary neon-glow"
                }), d.jsx("p", {
                    className: "text-sm text-muted-foreground",
                    children: "Carregando painel..."
                })]
            })
        });
    const p = n.filter(_ => _.is_active).length
      , m = n.filter(_ => _.used_by).length;
    return o.filter(_ => _.role === "admin").length,
    d.jsx("div", {
        className: "min-h-screen p-4 md:p-8 scan-lines",
        children: d.jsxs("div", {
            className: "max-w-7xl mx-auto space-y-6",
            children: [d.jsxs("div", {
                className: "flex items-center justify-between",
                children: [d.jsxs("div", {
                    children: [d.jsxs("h1", {
                        className: "text-3xl font-bold gradient-text flex items-center gap-2",
                        children: [d.jsx(su, {
                            className: "h-8 w-8"
                        }), "Painel de Administração"]
                    }), d.jsx("p", {
                        className: "text-muted-foreground mt-1",
                        children: "Gerencie chaves de acesso e usuários do sistema"
                    })]
                }), d.jsx(Se, {
                    onClick: () => t("/"),
                    variant: "outline",
                    className: "cyber-border bg-[#141314] bg-none text-[#00ff41]",
                    children: "Voltar ao Sistema"
                })]
            }), d.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-4",
                children: [d.jsxs(He, {
                    className: "cyber-border",
                    children: [d.jsx(Ke, {
                        className: "pb-2",
                        children: d.jsx(qe, {
                            className: "text-sm font-medium text-muted-foreground",
                            children: "Total de Chaves"
                        })
                    }), d.jsx(it, {
                        children: d.jsx("div", {
                            className: "text-2xl font-bold",
                            children: n.length
                        })
                    })]
                }), d.jsxs(He, {
                    className: "cyber-border",
                    children: [d.jsx(Ke, {
                        className: "pb-2",
                        children: d.jsx(qe, {
                            className: "text-sm font-medium text-muted-foreground",
                            children: "Chaves Ativas"
                        })
                    }), d.jsx(it, {
                        children: d.jsx("div", {
                            className: "text-2xl font-bold text-green-500",
                            children: p
                        })
                    })]
                }), d.jsxs(He, {
                    className: "cyber-border",
                    children: [d.jsx(Ke, {
                        className: "pb-2",
                        children: d.jsx(qe, {
                            className: "text-sm font-medium text-muted-foreground",
                            children: "Chaves Usadas"
                        })
                    }), d.jsx(it, {
                        children: d.jsx("div", {
                            className: "text-2xl font-bold text-blue-500",
                            children: m
                        })
                    })]
                }), d.jsxs(He, {
                    className: "cyber-border",
                    children: [d.jsx(Ke, {
                        className: "pb-2",
                        children: d.jsx(qe, {
                            className: "text-sm font-medium text-muted-foreground",
                            children: "Total de Usuários"
                        })
                    }), d.jsx(it, {
                        children: d.jsx("div", {
                            className: "text-2xl font-bold",
                            children: o.length
                        })
                    })]
                })]
            }), d.jsxs(He, {
                className: "cyber-border neon-glow",
                children: [d.jsx(Ke, {
                    children: d.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [d.jsxs("div", {
                            children: [d.jsxs(qe, {
                                className: "flex items-center gap-2",
                                children: [d.jsx(Km, {
                                    className: "h-5 w-5"
                                }), "Chaves de Acesso"]
                            }), d.jsx(Jt, {
                                children: "Gere e gerencie chaves de acesso para novos usuários"
                            })]
                        }), d.jsx(Se, {
                            onClick: h,
                            disabled: u,
                            className: "neon-glow",
                            children: u ? d.jsxs(d.Fragment, {
                                children: [d.jsx("div", {
                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                }), "Gerando..."]
                            }) : d.jsxs(d.Fragment, {
                                children: [d.jsx(G_, {
                                    className: "h-4 w-4 mr-2"
                                }), "Gerar Nova Chave"]
                            })
                        })]
                    })
                }), d.jsx(it, {
                    children: n.length === 0 ? d.jsxs(Bt, {
                        className: "cyber-border",
                        children: [d.jsx(T_, {
                            className: "h-4 w-4"
                        }), d.jsx(Vt, {
                            children: 'Nenhuma chave de acesso criada ainda. Clique em "Gerar Nova Chave" para começar.'
                        })]
                    }) : d.jsx("div", {
                        className: "rounded-md border cyber-border overflow-hidden",
                        children: d.jsxs(Jf, {
                            children: [d.jsx(Yf, {
                                children: d.jsxs(Uo, {
                                    children: [d.jsx(At, {
                                        children: "Chave"
                                    }), d.jsx(At, {
                                        children: "Status"
                                    }), d.jsx(At, {
                                        children: "Usado Por"
                                    }), d.jsx(At, {
                                        children: "Criado Em"
                                    }), d.jsx(At, {
                                        className: "text-right",
                                        children: "Ações"
                                    })]
                                })
                            }), d.jsx(Qf, {
                                children: n.map(_ => {
                                    var k;
                                    return d.jsxs(Uo, {
                                        children: [d.jsx(It, {
                                            className: "font-mono font-bold",
                                            children: _.key_code
                                        }), d.jsx(It, {
                                            children: d.jsx(oi, {
                                                variant: _.is_active ? "default" : "secondary",
                                                className: "cursor-pointer",
                                                onClick: () => w(_.id, _.is_active),
                                                children: _.is_active ? d.jsxs(d.Fragment, {
                                                    children: [d.jsx(P_, {
                                                        className: "h-3 w-3 mr-1"
                                                    }), "Ativa"]
                                                }) : d.jsxs(d.Fragment, {
                                                    children: [d.jsx(R_, {
                                                        className: "h-3 w-3 mr-1"
                                                    }), "Inativa"]
                                                })
                                            })
                                        }), d.jsx(It, {
                                            children: _.used_by ? d.jsx(oi, {
                                                variant: "outline",
                                                children: ((k = o.find(E => E.id === _.used_by)) == null ? void 0 : k.username) || "Usuário"
                                            }) : d.jsx("span", {
                                                className: "text-muted-foreground text-sm",
                                                children: "Não usado"
                                            })
                                        }), d.jsx(It, {
                                            className: "text-sm text-muted-foreground",
                                            children: v(_.created_at)
                                        }), d.jsx(It, {
                                            className: "text-right",
                                            children: d.jsxs("div", {
                                                className: "flex items-center justify-end gap-2",
                                                children: [d.jsx(Se, {
                                                    size: "sm",
                                                    variant: "outline",
                                                    onClick: () => g(_.key_code),
                                                    className: "cyber-border",
                                                    children: d.jsx(Hm, {
                                                        className: "h-3 w-3"
                                                    })
                                                }), d.jsx(Se, {
                                                    size: "sm",
                                                    variant: "destructive",
                                                    onClick: () => x(_.id),
                                                    children: d.jsx(mf, {
                                                        className: "h-3 w-3"
                                                    })
                                                })]
                                            })
                                        })]
                                    }, _.id)
                                }
                                )
                            })]
                        })
                    })
                })]
            }), d.jsxs(He, {
                className: "cyber-border",
                children: [d.jsxs(Ke, {
                    children: [d.jsxs(qe, {
                        className: "flex items-center gap-2",
                        children: [d.jsx(gf, {
                            className: "h-5 w-5"
                        }), "Usuários do Sistema"]
                    }), d.jsx(Jt, {
                        children: "Lista de todos os usuários registrados"
                    })]
                }), d.jsx(it, {
                    children: d.jsx("div", {
                        className: "rounded-md border cyber-border overflow-hidden",
                        children: d.jsxs(Jf, {
                            children: [d.jsx(Yf, {
                                children: d.jsxs(Uo, {
                                    children: [d.jsx(At, {
                                        children: "Usuário"
                                    }), d.jsx(At, {
                                        children: "Função"
                                    }), d.jsx(At, {
                                        children: "Registrado Em"
                                    }), d.jsx(At, {
                                        className: "text-right",
                                        children: "Ações"
                                    })]
                                })
                            }), d.jsx(Qf, {
                                children: o.map(_ => d.jsxs(Uo, {
                                    children: [d.jsx(It, {
                                        className: "font-medium",
                                        children: _.username
                                    }), d.jsx(It, {
                                        children: d.jsx(oi, {
                                            variant: _.role === "admin" ? "default" : "secondary",
                                            children: _.role === "admin" ? d.jsxs(d.Fragment, {
                                                children: [d.jsx(su, {
                                                    className: "h-3 w-3 mr-1"
                                                }), "Admin"]
                                            }) : d.jsxs(d.Fragment, {
                                                children: [d.jsx(gf, {
                                                    className: "h-3 w-3 mr-1"
                                                }), "Usuário"]
                                            })
                                        })
                                    }), d.jsx(It, {
                                        className: "text-sm text-muted-foreground",
                                        children: v(_.created_at)
                                    }), d.jsx(It, {
                                        className: "text-right",
                                        children: d.jsx(Se, {
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: () => b(_.id, _.username),
                                            disabled: _.id === (e == null ? void 0 : e.id),
                                            className: "text-destructive hover:text-destructive hover:bg-destructive/10",
                                            children: d.jsx(mf, {
                                                className: "h-4 w-4"
                                            })
                                        })
                                    })]
                                }, _.id))
                            })]
                        })
                    })
                })]
            }), d.jsxs(Bt, {
                className: "cyber-border bg-primary/5",
                children: [d.jsx(qm, {
                    className: "h-4 w-4"
                }), d.jsxs(Vt, {
                    children: [d.jsx("strong", {
                        children: "Dica:"
                    }), " Compartilhe as chaves de acesso geradas com novos usuários. Eles precisarão inserir a chave antes de fazer login no sistema."]
                })]
            })]
        })
    })
}
const pE = [{
    name: "Access Key",
    path: "/access-key",
    component: cE,
    visible: !1
}, {
    name: "Login",
    path: "/login",
    component: dE,
    visible: !1
}, {
    name: "Register",
    path: "/register",
    component: fE,
    visible: !1
}, {
    name: "Admin",
    path: "/admin",
    component: hE,
    visible: !1
}, {
    name: "Home",
    path: "/",
    component: iE
}]
  , mE = ["/access-key"]
  , gE = ["/"]
  , vE = ["/admin"]
  , yE = ["/login", "/register"];
function Mo(e, t) {
    return t.some(r => r.includes("*") ? new RegExp("^" + r.replace("*", ".*") + "$").test(e) : e === r)
}
function wE({children: e}) {
    const {user: t, loading: r} = no()
      , n = br()
      , s = kt()
      , [o,i] = y.useState(!1)
      , [a,l] = y.useState(!1)
      , [u,c] = y.useState(!0);
    return y.useEffect( () => {
        (async () => {
            console.log("RouteGuard: Checking first time setup...");
            const h = await Uc()
              , g = !h;
            console.log("RouteGuard: First time setup?", {
                usersExist: h,
                isFirstTime: g
            }),
            l(g),
            c(!1)
        }
        )()
    }
    , []),
    y.useEffect( () => {
        const f = localStorage.getItem("access_key_validated");
        i(!!f),
        console.log("RouteGuard: Access key check", {
            hasValidKey: !!f,
            key: f
        })
    }
    , [s.pathname]),
    y.useEffect( () => {
        if (r || u)
            return;
        const f = s.pathname
          , h = Mo(f, mE)
          , g = Mo(f, gE)
          , x = Mo(f, vE)
          , w = Mo(f, yE);
        if (console.log("RouteGuard: Navigation check", {
            pathname: f,
            isFirstTimeSetup: a,
            hasValidKey: o,
            user: !!t,
            isPublic: h,
            isKeyOnly: g,
            isAdmin: x,
            isAuth: w
        }),
        a) {
            if (console.log("RouteGuard: First time setup mode"),
            !t && !w && f !== "/register") {
                console.log("RouteGuard: Redirecting to register (first time setup)"),
                n("/register", {
                    replace: !0
                });
                return
            }
            return
        }
        if (h) {
            console.log("RouteGuard: Public route - allowing access");
            return
        }
        if (w) {
            console.log("RouteGuard: Auth route - allowing access");
            return
        }
        if (x) {
            if (!t) {
                console.log("RouteGuard: Admin route without login - redirecting to login"),
                n("/login", {
                    replace: !0
                });
                return
            }
            console.log("RouteGuard: Admin route with login - allowing access");
            return
        }
        if (g) {
            if (!o) {
                console.log("RouteGuard: Key-only route without key - redirecting to access-key"),
                n("/access-key", {
                    replace: !0
                });
                return
            }
            console.log("RouteGuard: Key-only route with valid key - allowing access");
            return
        }
        if (!o) {
            console.log("RouteGuard: Unknown route without key - redirecting to access-key"),
            n("/access-key", {
                replace: !0
            });
            return
        }
        console.log("RouteGuard: Allowing access to unknown route")
    }
    , [t, r, s.pathname, n, o, a, u]),
    r || u ? d.jsx("div", {
        className: "flex items-center justify-center min-h-screen scan-lines",
        children: d.jsxs("div", {
            className: "flex flex-col items-center gap-4",
            children: [d.jsx("div", {
                className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary neon-glow"
            }), d.jsx("p", {
                className: "text-sm text-muted-foreground",
                children: "Carregando..."
            })]
        })
    }) : d.jsx(d.Fragment, {
        children: e
    })
}
function Ye(e, t, {checkForDefaultPrevented: r=!0}={}) {
    return function(s) {
        if (e == null || e(s),
        r === !1 || !s.defaultPrevented)
            return t == null ? void 0 : t(s)
    }
}
function Jg(e, t=[]) {
    let r = [];
    function n(o, i) {
        const a = y.createContext(i)
          , l = r.length;
        r = [...r, i];
        const u = f => {
            var v;
            const {scope: h, children: g, ...x} = f
              , w = ((v = h == null ? void 0 : h[e]) == null ? void 0 : v[l]) || a
              , b = y.useMemo( () => x, Object.values(x));
            return d.jsx(w.Provider, {
                value: b,
                children: g
            })
        }
        ;
        u.displayName = o + "Provider";
        function c(f, h) {
            var w;
            const g = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[l]) || a
              , x = y.useContext(g);
            if (x)
                return x;
            if (i !== void 0)
                return i;
            throw new Error(`\`${f}\` must be used within \`${o}\``)
        }
        return [u, c]
    }
    const s = () => {
        const o = r.map(i => y.createContext(i));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || o;
            return y.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return s.scopeName = e,
    [n, xE(s, ...t)]
}
function xE(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const r = () => {
        const n = e.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(o) {
            const i = n.reduce( (a, {useScope: l, scopeName: u}) => {
                const f = l(o)[`__scope${u}`];
                return {
                    ...a,
                    ...f
                }
            }
            , {});
            return y.useMemo( () => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    }
    ;
    return r.scopeName = t.scopeName,
    r
}
function _E(e) {
    const t = e + "CollectionProvider"
      , [r,n] = Jg(t)
      , [s,o] = r(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , i = w => {
        const {scope: b, children: v} = w
          , p = Ee.useRef(null)
          , m = Ee.useRef(new Map).current;
        return d.jsx(s, {
            scope: b,
            itemMap: m,
            collectionRef: p,
            children: v
        })
    }
    ;
    i.displayName = t;
    const a = e + "CollectionSlot"
      , l = Oi(a)
      , u = Ee.forwardRef( (w, b) => {
        const {scope: v, children: p} = w
          , m = o(a, v)
          , _ = qr(b, m.collectionRef);
        return d.jsx(l, {
            ref: _,
            children: p
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , f = "data-radix-collection-item"
      , h = Oi(c)
      , g = Ee.forwardRef( (w, b) => {
        const {scope: v, children: p, ...m} = w
          , _ = Ee.useRef(null)
          , k = qr(b, _)
          , E = o(c, v);
        return Ee.useEffect( () => (E.itemMap.set(_, {
            ref: _,
            ...m
        }),
        () => void E.itemMap.delete(_))),
        d.jsx(h, {
            [f]: "",
            ref: k,
            children: p
        })
    }
    );
    g.displayName = c;
    function x(w) {
        const b = o(e + "CollectionConsumer", w);
        return Ee.useCallback( () => {
            const p = b.collectionRef.current;
            if (!p)
                return [];
            const m = Array.from(p.querySelectorAll(`[${f}]`));
            return Array.from(b.itemMap.values()).sort( (E, C) => m.indexOf(E.ref.current) - m.indexOf(C.ref.current))
        }
        , [b.collectionRef, b.itemMap])
    }
    return [{
        Provider: i,
        Slot: u,
        ItemSlot: g
    }, x, n]
}
function Gr(e) {
    const t = y.useRef(e);
    return y.useEffect( () => {
        t.current = e
    }
    ),
    y.useMemo( () => (...r) => {
        var n;
        return (n = t.current) == null ? void 0 : n.call(t, ...r)
    }
    , [])
}
function bE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const r = Gr(e);
    y.useEffect( () => {
        const n = s => {
            s.key === "Escape" && r(s)
        }
        ;
        return t.addEventListener("keydown", n, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", n, {
            capture: !0
        })
    }
    , [r, t])
}
var kE = "DismissableLayer", xu = "dismissableLayer.update", EE = "dismissableLayer.pointerDownOutside", SE = "dismissableLayer.focusOutside", Xf, Yg = y.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), Qg = y.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: r=!1, onEscapeKeyDown: n, onPointerDownOutside: s, onFocusOutside: o, onInteractOutside: i, onDismiss: a, ...l} = e
      , u = y.useContext(Yg)
      , [c,f] = y.useState(null)
      , h = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,g] = y.useState({})
      , x = qr(t, C => f(C))
      , w = Array.from(u.layers)
      , [b] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , v = w.indexOf(b)
      , p = c ? w.indexOf(c) : -1
      , m = u.layersWithOutsidePointerEventsDisabled.size > 0
      , _ = p >= v
      , k = TE(C => {
        const S = C.target
          , O = [...u.branches].some(I => I.contains(S));
        !_ || O || (s == null || s(C),
        i == null || i(C),
        C.defaultPrevented || a == null || a())
    }
    , h)
      , E = jE(C => {
        const S = C.target;
        [...u.branches].some(I => I.contains(S)) || (o == null || o(C),
        i == null || i(C),
        C.defaultPrevented || a == null || a())
    }
    , h);
    return bE(C => {
        p === u.layers.size - 1 && (n == null || n(C),
        !C.defaultPrevented && a && (C.preventDefault(),
        a()))
    }
    , h),
    y.useEffect( () => {
        if (c)
            return r && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Xf = h.body.style.pointerEvents,
            h.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            Zf(),
            () => {
                r && u.layersWithOutsidePointerEventsDisabled.size === 1 && (h.body.style.pointerEvents = Xf)
            }
    }
    , [c, h, r, u]),
    y.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        Zf())
    }
    , [c, u]),
    y.useEffect( () => {
        const C = () => g({});
        return document.addEventListener(xu, C),
        () => document.removeEventListener(xu, C)
    }
    , []),
    d.jsx(Et.div, {
        ...l,
        ref: x,
        style: {
            pointerEvents: m ? _ ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: Ye(e.onFocusCapture, E.onFocusCapture),
        onBlurCapture: Ye(e.onBlurCapture, E.onBlurCapture),
        onPointerDownCapture: Ye(e.onPointerDownCapture, k.onPointerDownCapture)
    })
}
);
Qg.displayName = kE;
var CE = "DismissableLayerBranch"
  , Xg = y.forwardRef( (e, t) => {
    const r = y.useContext(Yg)
      , n = y.useRef(null)
      , s = qr(t, n);
    return y.useEffect( () => {
        const o = n.current;
        if (o)
            return r.branches.add(o),
            () => {
                r.branches.delete(o)
            }
    }
    , [r.branches]),
    d.jsx(Et.div, {
        ...e,
        ref: s
    })
}
);
Xg.displayName = CE;
function TE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const r = Gr(e)
      , n = y.useRef(!1)
      , s = y.useRef( () => {}
    );
    return y.useEffect( () => {
        const o = a => {
            if (a.target && !n.current) {
                let l = function() {
                    Zg(EE, r, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", s.current),
                s.current = l,
                t.addEventListener("click", s.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", s.current);
            n.current = !1
        }
          , i = window.setTimeout( () => {
            t.addEventListener("pointerdown", o)
        }
        , 0);
        return () => {
            window.clearTimeout(i),
            t.removeEventListener("pointerdown", o),
            t.removeEventListener("click", s.current)
        }
    }
    , [t, r]),
    {
        onPointerDownCapture: () => n.current = !0
    }
}
function jE(e, t=globalThis == null ? void 0 : globalThis.document) {
    const r = Gr(e)
      , n = y.useRef(!1);
    return y.useEffect( () => {
        const s = o => {
            o.target && !n.current && Zg(SE, r, {
                originalEvent: o
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", s),
        () => t.removeEventListener("focusin", s)
    }
    , [t, r]),
    {
        onFocusCapture: () => n.current = !0,
        onBlurCapture: () => n.current = !1
    }
}
function Zf() {
    const e = new CustomEvent(xu);
    document.dispatchEvent(e)
}
function Zg(e, t, r, {discrete: n}) {
    const s = r.originalEvent.target
      , o = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: r
    });
    t && s.addEventListener(e, t, {
        once: !0
    }),
    n ? qg(s, o) : s.dispatchEvent(o)
}
var PE = Qg
  , NE = Xg
  , Ks = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {}
  , RE = "Portal"
  , ev = y.forwardRef( (e, t) => {
    var a;
    const {container: r, ...n} = e
      , [s,o] = y.useState(!1);
    Ks( () => o(!0), []);
    const i = r || s && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return i ? o0.createPortal(d.jsx(Et.div, {
        ...n,
        ref: t
    }), i) : null
}
);
ev.displayName = RE;
function OE(e, t) {
    return y.useReducer( (r, n) => t[r][n] ?? r, e)
}
var tv = e => {
    const {present: t, children: r} = e
      , n = AE(t)
      , s = typeof r == "function" ? r({
        present: n.isPresent
    }) : y.Children.only(r)
      , o = qr(n.ref, IE(s));
    return typeof r == "function" || n.isPresent ? y.cloneElement(s, {
        ref: o
    }) : null
}
;
tv.displayName = "Presence";
function AE(e) {
    const [t,r] = y.useState()
      , n = y.useRef(null)
      , s = y.useRef(e)
      , o = y.useRef("none")
      , i = e ? "mounted" : "unmounted"
      , [a,l] = OE(i, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return y.useEffect( () => {
        const u = Fo(n.current);
        o.current = a === "mounted" ? u : "none"
    }
    , [a]),
    Ks( () => {
        const u = n.current
          , c = s.current;
        if (c !== e) {
            const h = o.current
              , g = Fo(u);
            e ? l("MOUNT") : g === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && h !== g ? "ANIMATION_OUT" : "UNMOUNT"),
            s.current = e
        }
    }
    , [e, l]),
    Ks( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , f = g => {
                const w = Fo(n.current).includes(CSS.escape(g.animationName));
                if (g.target === t && w && (l("ANIMATION_END"),
                !s.current)) {
                    const b = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = b)
                    }
                    )
                }
            }
              , h = g => {
                g.target === t && (o.current = Fo(n.current))
            }
            ;
            return t.addEventListener("animationstart", h),
            t.addEventListener("animationcancel", f),
            t.addEventListener("animationend", f),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", h),
                t.removeEventListener("animationcancel", f),
                t.removeEventListener("animationend", f)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: y.useCallback(u => {
            n.current = u ? getComputedStyle(u) : null,
            r(u)
        }
        , [])
    }
}
function Fo(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function IE(e) {
    var n, s;
    let t = (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : n.get
      , r = t && "isReactWarning"in t && t.isReactWarning;
    return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get,
    r = t && "isReactWarning"in t && t.isReactWarning,
    r ? e.props.ref : e.props.ref || e.ref)
}
var $E = Gv[" useInsertionEffect ".trim().toString()] || Ks;
function LE({prop: e, defaultProp: t, onChange: r= () => {}
, caller: n}) {
    const [s,o,i] = DE({
        defaultProp: t,
        onChange: r
    })
      , a = e !== void 0
      , l = a ? e : s;
    {
        const c = y.useRef(e !== void 0);
        y.useEffect( () => {
            const f = c.current;
            f !== a && console.warn(`${n} is changing from ${f ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, n])
    }
    const u = y.useCallback(c => {
        var f;
        if (a) {
            const h = UE(c) ? c(e) : c;
            h !== e && ((f = i.current) == null || f.call(i, h))
        } else
            o(c)
    }
    , [a, e, o, i]);
    return [l, u]
}
function DE({defaultProp: e, onChange: t}) {
    const [r,n] = y.useState(e)
      , s = y.useRef(r)
      , o = y.useRef(t);
    return $E( () => {
        o.current = t
    }
    , [t]),
    y.useEffect( () => {
        var i;
        s.current !== r && ((i = o.current) == null || i.call(o, r),
        s.current = r)
    }
    , [r, s]),
    [r, n, o]
}
function UE(e) {
    return typeof e == "function"
}
var ME = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , FE = "VisuallyHidden"
  , Mc = y.forwardRef( (e, t) => d.jsx(Et.span, {
    ...e,
    ref: t,
    style: {
        ...ME,
        ...e.style
    }
}));
Mc.displayName = FE;
var Fc = "ToastProvider"
  , [zc,zE,BE] = _E("Toast")
  , [rv,NS] = Jg("Toast", [BE])
  , [VE,ua] = rv(Fc)
  , nv = e => {
    const {__scopeToast: t, label: r="Notification", duration: n=5e3, swipeDirection: s="right", swipeThreshold: o=50, children: i} = e
      , [a,l] = y.useState(null)
      , [u,c] = y.useState(0)
      , f = y.useRef(!1)
      , h = y.useRef(!1);
    return r.trim() || console.error(`Invalid prop \`label\` supplied to \`${Fc}\`. Expected non-empty \`string\`.`),
    d.jsx(zc.Provider, {
        scope: t,
        children: d.jsx(VE, {
            scope: t,
            label: r,
            duration: n,
            swipeDirection: s,
            swipeThreshold: o,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: y.useCallback( () => c(g => g + 1), []),
            onToastRemove: y.useCallback( () => c(g => g - 1), []),
            isFocusedToastEscapeKeyDownRef: f,
            isClosePausedRef: h,
            children: i
        })
    })
}
;
nv.displayName = Fc;
var sv = "ToastViewport"
  , WE = ["F8"]
  , _u = "toast.viewportPause"
  , bu = "toast.viewportResume"
  , ov = y.forwardRef( (e, t) => {
    const {__scopeToast: r, hotkey: n=WE, label: s="Notifications ({hotkey})", ...o} = e
      , i = ua(sv, r)
      , a = zE(r)
      , l = y.useRef(null)
      , u = y.useRef(null)
      , c = y.useRef(null)
      , f = y.useRef(null)
      , h = qr(t, f, i.onViewportChange)
      , g = n.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , x = i.toastCount > 0;
    y.useEffect( () => {
        const b = v => {
            var m;
            n.length !== 0 && n.every(_ => v[_] || v.code === _) && ((m = f.current) == null || m.focus())
        }
        ;
        return document.addEventListener("keydown", b),
        () => document.removeEventListener("keydown", b)
    }
    , [n]),
    y.useEffect( () => {
        const b = l.current
          , v = f.current;
        if (x && b && v) {
            const p = () => {
                if (!i.isClosePausedRef.current) {
                    const E = new CustomEvent(_u);
                    v.dispatchEvent(E),
                    i.isClosePausedRef.current = !0
                }
            }
              , m = () => {
                if (i.isClosePausedRef.current) {
                    const E = new CustomEvent(bu);
                    v.dispatchEvent(E),
                    i.isClosePausedRef.current = !1
                }
            }
              , _ = E => {
                !b.contains(E.relatedTarget) && m()
            }
              , k = () => {
                b.contains(document.activeElement) || m()
            }
            ;
            return b.addEventListener("focusin", p),
            b.addEventListener("focusout", _),
            b.addEventListener("pointermove", p),
            b.addEventListener("pointerleave", k),
            window.addEventListener("blur", p),
            window.addEventListener("focus", m),
            () => {
                b.removeEventListener("focusin", p),
                b.removeEventListener("focusout", _),
                b.removeEventListener("pointermove", p),
                b.removeEventListener("pointerleave", k),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", m)
            }
        }
    }
    , [x, i.isClosePausedRef]);
    const w = y.useCallback( ({tabbingDirection: b}) => {
        const p = a().map(m => {
            const _ = m.ref.current
              , k = [_, ...nS(_)];
            return b === "forwards" ? k : k.reverse()
        }
        );
        return (b === "forwards" ? p.reverse() : p).flat()
    }
    , [a]);
    return y.useEffect( () => {
        const b = f.current;
        if (b) {
            const v = p => {
                var k, E, C;
                const m = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !m) {
                    const S = document.activeElement
                      , O = p.shiftKey;
                    if (p.target === b && O) {
                        (k = u.current) == null || k.focus();
                        return
                    }
                    const we = w({
                        tabbingDirection: O ? "backwards" : "forwards"
                    })
                      , Be = we.findIndex(M => M === S);
                    tl(we.slice(Be + 1)) ? p.preventDefault() : O ? (E = u.current) == null || E.focus() : (C = c.current) == null || C.focus()
                }
            }
            ;
            return b.addEventListener("keydown", v),
            () => b.removeEventListener("keydown", v)
        }
    }
    , [a, w]),
    d.jsxs(NE, {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", g),
        tabIndex: -1,
        style: {
            pointerEvents: x ? void 0 : "none"
        },
        children: [x && d.jsx(ku, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const b = w({
                    tabbingDirection: "forwards"
                });
                tl(b)
            }
        }), d.jsx(zc.Slot, {
            scope: r,
            children: d.jsx(Et.ol, {
                tabIndex: -1,
                ...o,
                ref: h
            })
        }), x && d.jsx(ku, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const b = w({
                    tabbingDirection: "backwards"
                });
                tl(b)
            }
        })]
    })
}
);
ov.displayName = sv;
var iv = "ToastFocusProxy"
  , ku = y.forwardRef( (e, t) => {
    const {__scopeToast: r, onFocusFromOutsideViewport: n, ...s} = e
      , o = ua(iv, r);
    return d.jsx(Mc, {
        tabIndex: 0,
        ...s,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: i => {
            var u;
            const a = i.relatedTarget;
            !((u = o.viewport) != null && u.contains(a)) && n()
        }
    })
}
);
ku.displayName = iv;
var so = "Toast"
  , HE = "toast.swipeStart"
  , KE = "toast.swipeMove"
  , qE = "toast.swipeCancel"
  , GE = "toast.swipeEnd"
  , av = y.forwardRef( (e, t) => {
    const {forceMount: r, open: n, defaultOpen: s, onOpenChange: o, ...i} = e
      , [a,l] = LE({
        prop: n,
        defaultProp: s ?? !0,
        onChange: o,
        caller: so
    });
    return d.jsx(tv, {
        present: r || a,
        children: d.jsx(QE, {
            open: a,
            ...i,
            ref: t,
            onClose: () => l(!1),
            onPause: Gr(e.onPause),
            onResume: Gr(e.onResume),
            onSwipeStart: Ye(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: Ye(e.onSwipeMove, u => {
                const {x: c, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`)
            }
            ),
            onSwipeCancel: Ye(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: Ye(e.onSwipeEnd, u => {
                const {x: c, y: f} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`),
                l(!1)
            }
            )
        })
    })
}
);
av.displayName = so;
var [JE,YE] = rv(so, {
    onClose() {}
})
  , QE = y.forwardRef( (e, t) => {
    const {__scopeToast: r, type: n="foreground", duration: s, open: o, onClose: i, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: f, onSwipeCancel: h, onSwipeEnd: g, ...x} = e
      , w = ua(so, r)
      , [b,v] = y.useState(null)
      , p = qr(t, M => v(M))
      , m = y.useRef(null)
      , _ = y.useRef(null)
      , k = s || w.duration
      , E = y.useRef(0)
      , C = y.useRef(k)
      , S = y.useRef(0)
      , {onToastAdd: O, onToastRemove: I} = w
      , X = Gr( () => {
        var ce;
        (b == null ? void 0 : b.contains(document.activeElement)) && ((ce = w.viewport) == null || ce.focus()),
        i()
    }
    )
      , we = y.useCallback(M => {
        !M || M === 1 / 0 || (window.clearTimeout(S.current),
        E.current = new Date().getTime(),
        S.current = window.setTimeout(X, M))
    }
    , [X]);
    y.useEffect( () => {
        const M = w.viewport;
        if (M) {
            const ce = () => {
                we(C.current),
                u == null || u()
            }
              , le = () => {
                const be = new Date().getTime() - E.current;
                C.current = C.current - be,
                window.clearTimeout(S.current),
                l == null || l()
            }
            ;
            return M.addEventListener(_u, le),
            M.addEventListener(bu, ce),
            () => {
                M.removeEventListener(_u, le),
                M.removeEventListener(bu, ce)
            }
        }
    }
    , [w.viewport, k, l, u, we]),
    y.useEffect( () => {
        o && !w.isClosePausedRef.current && we(k)
    }
    , [o, k, w.isClosePausedRef, we]),
    y.useEffect( () => (O(),
    () => I()), [O, I]);
    const Be = y.useMemo( () => b ? pv(b) : null, [b]);
    return w.viewport ? d.jsxs(d.Fragment, {
        children: [Be && d.jsx(XE, {
            __scopeToast: r,
            role: "status",
            "aria-live": n === "foreground" ? "assertive" : "polite",
            children: Be
        }), d.jsx(JE, {
            scope: r,
            onClose: X,
            children: na.createPortal(d.jsx(zc.ItemSlot, {
                scope: r,
                children: d.jsx(PE, {
                    asChild: !0,
                    onEscapeKeyDown: Ye(a, () => {
                        w.isFocusedToastEscapeKeyDownRef.current || X(),
                        w.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: d.jsx(Et.li, {
                        tabIndex: 0,
                        "data-state": o ? "open" : "closed",
                        "data-swipe-direction": w.swipeDirection,
                        ...x,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Ye(e.onKeyDown, M => {
                            M.key === "Escape" && (a == null || a(M.nativeEvent),
                            M.nativeEvent.defaultPrevented || (w.isFocusedToastEscapeKeyDownRef.current = !0,
                            X()))
                        }
                        ),
                        onPointerDown: Ye(e.onPointerDown, M => {
                            M.button === 0 && (m.current = {
                                x: M.clientX,
                                y: M.clientY
                            })
                        }
                        ),
                        onPointerMove: Ye(e.onPointerMove, M => {
                            if (!m.current)
                                return;
                            const ce = M.clientX - m.current.x
                              , le = M.clientY - m.current.y
                              , be = !!_.current
                              , T = ["left", "right"].includes(w.swipeDirection)
                              , L = ["left", "up"].includes(w.swipeDirection) ? Math.min : Math.max
                              , U = T ? L(0, ce) : 0
                              , W = T ? 0 : L(0, le)
                              , H = M.pointerType === "touch" ? 10 : 2
                              , G = {
                                x: U,
                                y: W
                            }
                              , Z = {
                                originalEvent: M,
                                delta: G
                            };
                            be ? (_.current = G,
                            zo(KE, f, Z, {
                                discrete: !1
                            })) : eh(G, w.swipeDirection, H) ? (_.current = G,
                            zo(HE, c, Z, {
                                discrete: !1
                            }),
                            M.target.setPointerCapture(M.pointerId)) : (Math.abs(ce) > H || Math.abs(le) > H) && (m.current = null)
                        }
                        ),
                        onPointerUp: Ye(e.onPointerUp, M => {
                            const ce = _.current
                              , le = M.target;
                            if (le.hasPointerCapture(M.pointerId) && le.releasePointerCapture(M.pointerId),
                            _.current = null,
                            m.current = null,
                            ce) {
                                const be = M.currentTarget
                                  , T = {
                                    originalEvent: M,
                                    delta: ce
                                };
                                eh(ce, w.swipeDirection, w.swipeThreshold) ? zo(GE, g, T, {
                                    discrete: !0
                                }) : zo(qE, h, T, {
                                    discrete: !0
                                }),
                                be.addEventListener("click", L => L.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), w.viewport)
        })]
    }) : null
}
)
  , XE = e => {
    const {__scopeToast: t, children: r, ...n} = e
      , s = ua(so, t)
      , [o,i] = y.useState(!1)
      , [a,l] = y.useState(!1);
    return tS( () => i(!0)),
    y.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : d.jsx(ev, {
        asChild: !0,
        children: d.jsx(Mc, {
            ...n,
            children: o && d.jsxs(d.Fragment, {
                children: [s.label, " ", r]
            })
        })
    })
}
  , ZE = "ToastTitle"
  , lv = y.forwardRef( (e, t) => {
    const {__scopeToast: r, ...n} = e;
    return d.jsx(Et.div, {
        ...n,
        ref: t
    })
}
);
lv.displayName = ZE;
var eS = "ToastDescription"
  , uv = y.forwardRef( (e, t) => {
    const {__scopeToast: r, ...n} = e;
    return d.jsx(Et.div, {
        ...n,
        ref: t
    })
}
);
uv.displayName = eS;
var cv = "ToastAction"
  , dv = y.forwardRef( (e, t) => {
    const {altText: r, ...n} = e;
    return r.trim() ? d.jsx(hv, {
        altText: r,
        asChild: !0,
        children: d.jsx(Bc, {
            ...n,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${cv}\`. Expected non-empty \`string\`.`),
    null)
}
);
dv.displayName = cv;
var fv = "ToastClose"
  , Bc = y.forwardRef( (e, t) => {
    const {__scopeToast: r, ...n} = e
      , s = YE(fv, r);
    return d.jsx(hv, {
        asChild: !0,
        children: d.jsx(Et.button, {
            type: "button",
            ...n,
            ref: t,
            onClick: Ye(e.onClick, s.onClose)
        })
    })
}
);
Bc.displayName = fv;
var hv = y.forwardRef( (e, t) => {
    const {__scopeToast: r, altText: n, ...s} = e;
    return d.jsx(Et.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": n || void 0,
        ...s,
        ref: t
    })
}
);
function pv(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(n => {
        if (n.nodeType === n.TEXT_NODE && n.textContent && t.push(n.textContent),
        rS(n)) {
            const s = n.ariaHidden || n.hidden || n.style.display === "none"
              , o = n.dataset.radixToastAnnounceExclude === "";
            if (!s)
                if (o) {
                    const i = n.dataset.radixToastAnnounceAlt;
                    i && t.push(i)
                } else
                    t.push(...pv(n))
        }
    }
    ),
    t
}
function zo(e, t, r, {discrete: n}) {
    const s = r.originalEvent.currentTarget
      , o = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: r
    });
    t && s.addEventListener(e, t, {
        once: !0
    }),
    n ? qg(s, o) : s.dispatchEvent(o)
}
var eh = (e, t, r=0) => {
    const n = Math.abs(e.x)
      , s = Math.abs(e.y)
      , o = n > s;
    return t === "left" || t === "right" ? o && n > r : !o && s > r
}
;
function tS(e= () => {}
) {
    const t = Gr(e);
    Ks( () => {
        let r = 0
          , n = 0;
        return r = window.requestAnimationFrame( () => n = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(r),
            window.cancelAnimationFrame(n)
        }
    }
    , [t])
}
function rS(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function nS(e) {
    const t = []
      , r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: n => {
            const s = n.tagName === "INPUT" && n.type === "hidden";
            return n.disabled || n.hidden || s ? NodeFilter.FILTER_SKIP : n.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; r.nextNode(); )
        t.push(r.currentNode);
    return t
}
function tl(e) {
    const t = document.activeElement;
    return e.some(r => r === t ? !0 : (r.focus(),
    document.activeElement !== t))
}
var sS = nv
  , mv = ov
  , gv = av
  , vv = lv
  , yv = uv
  , wv = dv
  , xv = Bc;
const oS = sS
  , _v = y.forwardRef( ({className: e, ...t}, r) => d.jsx(mv, {
    ref: r,
    className: ae("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
_v.displayName = mv.displayName;
const iS = ia("group pointer-events-auto relative flex w-full items-center justify-between space-x-2 overflow-hidden rounded-md border p-4 pr-6 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , bv = y.forwardRef( ({className: e, variant: t, ...r}, n) => d.jsx(gv, {
    ref: n,
    className: ae(iS({
        variant: t
    }), e),
    ...r
}));
bv.displayName = gv.displayName;
const aS = y.forwardRef( ({className: e, ...t}, r) => d.jsx(wv, {
    ref: r,
    className: ae("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium transition-colors hover:bg-secondary focus:outline-none focus:ring-1 focus:ring-ring disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
    ...t
}));
aS.displayName = wv.displayName;
const kv = y.forwardRef( ({className: e, ...t}, r) => d.jsx(xv, {
    ref: r,
    className: ae("absolute right-1 top-1 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-1 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: d.jsx(nb, {
        className: "h-4 w-4"
    })
}));
kv.displayName = xv.displayName;
const Ev = y.forwardRef( ({className: e, ...t}, r) => d.jsx(vv, {
    ref: r,
    className: ae("text-sm font-semibold [&+div]:text-xs", e),
    ...t
}));
Ev.displayName = vv.displayName;
const Sv = y.forwardRef( ({className: e, ...t}, r) => d.jsx(yv, {
    ref: r,
    className: ae("text-sm opacity-90", e),
    ...t
}));
Sv.displayName = yv.displayName;
function lS() {
    const {toasts: e} = Er();
    return d.jsxs(oS, {
        children: [e.map(function({id: t, title: r, description: n, action: s, ...o}) {
            return d.jsxs(bv, {
                ...o,
                children: [d.jsxs("div", {
                    className: "grid gap-1",
                    children: [r && d.jsx(Ev, {
                        children: r
                    }), n && d.jsx(Sv, {
                        children: n
                    })]
                }), s, d.jsx(kv, {})]
            }, t)
        }), d.jsx(_v, {})]
    })
}
const uS = () => d.jsx(wx, {
    children: d.jsx(Uk, {
        children: d.jsxs(wE, {
            children: [d.jsx(Rx, {}), d.jsx("div", {
                className: "flex flex-col min-h-screen dark",
                children: d.jsx("main", {
                    className: "flex-grow",
                    children: d.jsxs(Y0, {
                        children: [pE.map( (e, t) => {
                            const r = e.component;
                            return d.jsx(Ql, {
                                path: e.path,
                                element: d.jsx(r, {})
                            }, t)
                        }
                        ), d.jsx(Ql, {
                            path: "*",
                            element: d.jsx(G0, {
                                to: "/",
                                replace: !0
                            })
                        })]
                    })
                })
            }), d.jsx(lS, {})]
        })
    })
});
var Cv = (e => (e.BASE = "base",
e.BODY = "body",
e.HEAD = "head",
e.HTML = "html",
e.LINK = "link",
e.META = "meta",
e.NOSCRIPT = "noscript",
e.SCRIPT = "script",
e.STYLE = "style",
e.TITLE = "title",
e.FRAGMENT = "Symbol(react.fragment)",
e))(Cv || {})
  , rl = {
    link: {
        rel: ["amphtml", "canonical", "alternate"]
    },
    script: {
        type: ["application/ld+json"]
    },
    meta: {
        charset: "",
        name: ["generator", "robots", "description"],
        property: ["og:type", "og:title", "og:url", "og:image", "og:image:alt", "og:description", "twitter:url", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt", "twitter:card", "twitter:site"]
    }
};
Object.values(Cv);
var Vc = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex"
};
Object.entries(Vc).reduce( (e, [t,r]) => (e[r] = t,
e), {});
var qs = "data-rh", cS = e => Array.isArray(e) ? e.join("") : e, dS = (e, t) => {
    const r = Object.keys(e);
    for (let n = 0; n < r.length; n += 1)
        if (t[r[n]] && t[r[n]].includes(e[r[n]]))
            return !0;
    return !1
}
, nl = (e, t) => Array.isArray(e) ? e.reduce( (r, n) => (dS(n, t) ? r.priority.push(n) : r.default.push(n),
r), {
    priority: [],
    default: []
}) : {
    default: e,
    priority: []
}, fS = ["noscript", "script", "style"], Eu = (e, t=!0) => t === !1 ? String(e) : String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;"), Tv = e => Object.keys(e).reduce( (t, r) => {
    const n = typeof e[r] < "u" ? `${r}="${e[r]}"` : `${r}`;
    return t ? `${t} ${n}` : n
}
, ""), hS = (e, t, r, n) => {
    const s = Tv(r)
      , o = cS(t);
    return s ? `<${e} ${qs}="true" ${s}>${Eu(o, n)}</${e}>` : `<${e} ${qs}="true">${Eu(o, n)}</${e}>`
}
, pS = (e, t, r=!0) => t.reduce( (n, s) => {
    const o = s
      , i = Object.keys(o).filter(u => !(u === "innerHTML" || u === "cssText")).reduce( (u, c) => {
        const f = typeof o[c] > "u" ? c : `${c}="${Eu(o[c], r)}"`;
        return u ? `${u} ${f}` : f
    }
    , "")
      , a = o.innerHTML || o.cssText || ""
      , l = fS.indexOf(e) === -1;
    return `${n}<${e} ${qs}="true" ${i}${l ? "/>" : `>${a}</${e}>`}`
}
, ""), jv = (e, t={}) => Object.keys(e).reduce( (r, n) => {
    const s = Vc[n];
    return r[s || n] = e[n],
    r
}
, t), mS = (e, t, r) => {
    const n = {
        key: t,
        [qs]: !0
    }
      , s = jv(r, n);
    return [Ee.createElement("title", s, t)]
}
, ii = (e, t) => t.map( (r, n) => {
    const s = {
        key: n,
        [qs]: !0
    };
    return Object.keys(r).forEach(o => {
        const a = Vc[o] || o;
        if (a === "innerHTML" || a === "cssText") {
            const l = r.innerHTML || r.cssText;
            s.dangerouslySetInnerHTML = {
                __html: l
            }
        } else
            s[a] = r[o]
    }
    ),
    Ee.createElement(e, s)
}
), nt = (e, t, r=!0) => {
    switch (e) {
    case "title":
        return {
            toComponent: () => mS(e, t.title, t.titleAttributes),
            toString: () => hS(e, t.title, t.titleAttributes, r)
        };
    case "bodyAttributes":
    case "htmlAttributes":
        return {
            toComponent: () => jv(t),
            toString: () => Tv(t)
        };
    default:
        return {
            toComponent: () => ii(e, t),
            toString: () => pS(e, t, r)
        }
    }
}
, gS = ({metaTags: e, linkTags: t, scriptTags: r, encode: n}) => {
    const s = nl(e, rl.meta)
      , o = nl(t, rl.link)
      , i = nl(r, rl.script);
    return {
        priorityMethods: {
            toComponent: () => [...ii("meta", s.priority), ...ii("link", o.priority), ...ii("script", i.priority)],
            toString: () => `${nt("meta", s.priority, n)} ${nt("link", o.priority, n)} ${nt("script", i.priority, n)}`
        },
        metaTags: s.default,
        linkTags: o.default,
        scriptTags: i.default
    }
}
, vS = e => {
    const {baseTag: t, bodyAttributes: r, encode: n=!0, htmlAttributes: s, noscriptTags: o, styleTags: i, title: a="", titleAttributes: l, prioritizeSeoTags: u} = e;
    let {linkTags: c, metaTags: f, scriptTags: h} = e
      , g = {
        toComponent: () => {}
        ,
        toString: () => ""
    };
    return u && ({priorityMethods: g, linkTags: c, metaTags: f, scriptTags: h} = gS(e)),
    {
        priority: g,
        base: nt("base", t, n),
        bodyAttributes: nt("bodyAttributes", r, n),
        htmlAttributes: nt("htmlAttributes", s, n),
        link: nt("link", c, n),
        meta: nt("meta", f, n),
        noscript: nt("noscript", o, n),
        script: nt("script", h, n),
        style: nt("style", i, n),
        title: nt("title", {
            title: a,
            titleAttributes: l
        }, n)
    }
}
, yS = vS, Bo = [], Pv = !!(typeof window < "u" && window.document && window.document.createElement), wS = class {
    constructor(e, t) {
        Sr(this, "instances", []);
        Sr(this, "canUseDOM", Pv);
        Sr(this, "context");
        Sr(this, "value", {
            setHelmet: e => {
                this.context.helmet = e
            }
            ,
            helmetInstances: {
                get: () => this.canUseDOM ? Bo : this.instances,
                add: e => {
                    (this.canUseDOM ? Bo : this.instances).push(e)
                }
                ,
                remove: e => {
                    const t = (this.canUseDOM ? Bo : this.instances).indexOf(e);
                    (this.canUseDOM ? Bo : this.instances).splice(t, 1)
                }
            }
        });
        this.context = e,
        this.canUseDOM = t || !1,
        t || (e.helmet = yS({
            baseTag: [],
            bodyAttributes: {},
            htmlAttributes: {},
            linkTags: [],
            metaTags: [],
            noscriptTags: [],
            scriptTags: [],
            styleTags: [],
            title: "",
            titleAttributes: {}
        }))
    }
}
, xS = {}, _S = Ee.createContext(xS), Ur, bS = (Ur = class extends y.Component {
    constructor(r) {
        super(r);
        Sr(this, "helmetData");
        this.helmetData = new wS(this.props.context || {},Ur.canUseDOM)
    }
    render() {
        return Ee.createElement(_S.Provider, {
            value: this.helmetData.value
        }, this.props.children)
    }
}
,
Sr(Ur, "canUseDOM", Pv),
Ur);
const kS = ({children: e}) => d.jsx(bS, {
    children: e
});
mm(document.getElementById("root")).render(d.jsx(y.StrictMode, {
    children: d.jsx(kS, {
        children: d.jsx(uS, {})
    })
}));
