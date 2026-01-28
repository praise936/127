(function () {
    const c = document.createElement("link").relList;
    if (c && c.supports && c.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        f(o);
    new MutationObserver(o => {
        for (const d of o)
            if (d.type === "childList")
                for (const m of d.addedNodes)
                    m.tagName === "LINK" && m.rel === "modulepreload" && f(m)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(o) {
        const d = {};
        return o.integrity && (d.integrity = o.integrity),
            o.referrerPolicy && (d.referrerPolicy = o.referrerPolicy),
            o.crossOrigin === "use-credentials" ? d.credentials = "include" : o.crossOrigin === "anonymous" ? d.credentials = "omit" : d.credentials = "same-origin",
            d
    }
    function f(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const d = r(o);
        fetch(o.href, d)
    }
}
)();
var ar = {
    exports: {}
}
    , Ka = {};
var Hh;
function _0() {
    if (Hh)
        return Ka;
    Hh = 1;
    var u = Symbol.for("react.transitional.element")
        , c = Symbol.for("react.fragment");
    function r(f, o, d) {
        var m = null;
        if (d !== void 0 && (m = "" + d),
            o.key !== void 0 && (m = "" + o.key),
            "key" in o) {
            d = {};
            for (var p in o)
                p !== "key" && (d[p] = o[p])
        } else
            d = o;
        return o = d.ref,
        {
            $$typeof: u,
            type: f,
            key: m,
            ref: o !== void 0 ? o : null,
            props: d
        }
    }
    return Ka.Fragment = c,
        Ka.jsx = r,
        Ka.jsxs = r,
        Ka
}
var Bh;
function x0() {
    return Bh || (Bh = 1,
        ar.exports = _0()),
        ar.exports
}
var w = x0()
    , ur = {
        exports: {}
    }
    , tt = {};
var wh;
function C0() {
    if (wh)
        return tt;
    wh = 1;
    var u = Symbol.for("react.transitional.element")
        , c = Symbol.for("react.portal")
        , r = Symbol.for("react.fragment")
        , f = Symbol.for("react.strict_mode")
        , o = Symbol.for("react.profiler")
        , d = Symbol.for("react.consumer")
        , m = Symbol.for("react.context")
        , p = Symbol.for("react.forward_ref")
        , g = Symbol.for("react.suspense")
        , y = Symbol.for("react.memo")
        , b = Symbol.for("react.lazy")
        , T = Symbol.for("react.activity")
        , q = Symbol.iterator;
    function Q(S) {
        return S === null || typeof S != "object" ? null : (S = q && S[q] || S["@@iterator"],
            typeof S == "function" ? S : null)
    }
    var x = {
        isMounted: function () {
            return !1
        },
        enqueueForceUpdate: function () { },
        enqueueReplaceState: function () { },
        enqueueSetState: function () { }
    }
        , L = Object.assign
        , H = {};
    function Y(S, j, X) {
        this.props = S,
            this.context = j,
            this.refs = H,
            this.updater = X || x
    }
    Y.prototype.isReactComponent = {},
        Y.prototype.setState = function (S, j) {
            if (typeof S != "object" && typeof S != "function" && S != null)
                throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
            this.updater.enqueueSetState(this, S, j, "setState")
        }
        ,
        Y.prototype.forceUpdate = function (S) {
            this.updater.enqueueForceUpdate(this, S, "forceUpdate")
        }
        ;
    function V() { }
    V.prototype = Y.prototype;
    function K(S, j, X) {
        this.props = S,
            this.context = j,
            this.refs = H,
            this.updater = X || x
    }
    var at = K.prototype = new V;
    at.constructor = K,
        L(at, Y.prototype),
        at.isPureReactComponent = !0;
    var ut = Array.isArray;
    function pt() { }
    var k = {
        H: null,
        A: null,
        T: null,
        S: null
    }
        , Ot = Object.prototype.hasOwnProperty;
    function Ut(S, j, X) {
        var Z = X.ref;
        return {
            $$typeof: u,
            type: S,
            key: j,
            ref: Z !== void 0 ? Z : null,
            props: X
        }
    }
    function It(S, j) {
        return Ut(S.type, j, S.props)
    }
    function de(S) {
        return typeof S == "object" && S !== null && S.$$typeof === u
    }
    function Gt(S) {
        var j = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + S.replace(/[=:]/g, function (X) {
            return j[X]
        })
    }
    var he = /\/+/g;
    function Zt(S, j) {
        return typeof S == "object" && S !== null && S.key != null ? Gt("" + S.key) : j.toString(36)
    }
    function le(S) {
        switch (S.status) {
            case "fulfilled":
                return S.value;
            case "rejected":
                throw S.reason;
            default:
                switch (typeof S.status == "string" ? S.then(pt, pt) : (S.status = "pending",
                    S.then(function (j) {
                        S.status === "pending" && (S.status = "fulfilled",
                            S.value = j)
                    }, function (j) {
                        S.status === "pending" && (S.status = "rejected",
                            S.reason = j)
                    })),
                S.status) {
                    case "fulfilled":
                        return S.value;
                    case "rejected":
                        throw S.reason
                }
        }
        throw S
    }
    function U(S, j, X, Z, I) {
        var it = typeof S;
        (it === "undefined" || it === "boolean") && (S = null);
        var vt = !1;
        if (S === null)
            vt = !0;
        else
            switch (it) {
                case "bigint":
                case "string":
                case "number":
                    vt = !0;
                    break;
                case "object":
                    switch (S.$$typeof) {
                        case u:
                        case c:
                            vt = !0;
                            break;
                        case b:
                            return vt = S._init,
                                U(vt(S._payload), j, X, Z, I)
                    }
            }
        if (vt)
            return I = I(S),
                vt = Z === "" ? "." + Zt(S, 0) : Z,
                ut(I) ? (X = "",
                    vt != null && (X = vt.replace(he, "$&/") + "/"),
                    U(I, j, X, "", function (In) {
                        return In
                    })) : I != null && (de(I) && (I = It(I, X + (I.key == null || S && S.key === I.key ? "" : ("" + I.key).replace(he, "$&/") + "/") + vt)),
                        j.push(I)),
                1;
        vt = 0;
        var te = Z === "" ? "." : Z + ":";
        if (ut(S))
            for (var jt = 0; jt < S.length; jt++)
                Z = S[jt],
                    it = te + Zt(Z, jt),
                    vt += U(Z, j, X, it, I);
        else if (jt = Q(S),
            typeof jt == "function")
            for (S = jt.call(S),
                jt = 0; !(Z = S.next()).done;)
                Z = Z.value,
                    it = te + Zt(Z, jt++),
                    vt += U(Z, j, X, it, I);
        else if (it === "object") {
            if (typeof S.then == "function")
                return U(le(S), j, X, Z, I);
            throw j = String(S),
            Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.")
        }
        return vt
    }
    function G(S, j, X) {
        if (S == null)
            return S;
        var Z = []
            , I = 0;
        return U(S, Z, "", "", function (it) {
            return j.call(X, it, I++)
        }),
            Z
    }
    function $(S) {
        if (S._status === -1) {
            var j = S._result;
            j = j(),
                j.then(function (X) {
                    (S._status === 0 || S._status === -1) && (S._status = 1,
                        S._result = X)
                }, function (X) {
                    (S._status === 0 || S._status === -1) && (S._status = 2,
                        S._result = X)
                }),
                S._status === -1 && (S._status = 0,
                    S._result = j)
        }
        if (S._status === 1)
            return S._result.default;
        throw S._result
    }
    var mt = typeof reportError == "function" ? reportError : function (S) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var j = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
                error: S
            });
            if (!window.dispatchEvent(j))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", S);
            return
        }
        console.error(S)
    }
        , gt = {
            map: G,
            forEach: function (S, j, X) {
                G(S, function () {
                    j.apply(this, arguments)
                }, X)
            },
            count: function (S) {
                var j = 0;
                return G(S, function () {
                    j++
                }),
                    j
            },
            toArray: function (S) {
                return G(S, function (j) {
                    return j
                }) || []
            },
            only: function (S) {
                if (!de(S))
                    throw Error("React.Children.only expected to receive a single React element child.");
                return S
            }
        };
    return tt.Activity = T,
        tt.Children = gt,
        tt.Component = Y,
        tt.Fragment = r,
        tt.Profiler = o,
        tt.PureComponent = K,
        tt.StrictMode = f,
        tt.Suspense = g,
        tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k,
        tt.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function (S) {
                return k.H.useMemoCache(S)
            }
        },
        tt.cache = function (S) {
            return function () {
                return S.apply(null, arguments)
            }
        }
        ,
        tt.cacheSignal = function () {
            return null
        }
        ,
        tt.cloneElement = function (S, j, X) {
            if (S == null)
                throw Error("The argument must be a React element, but you passed " + S + ".");
            var Z = L({}, S.props)
                , I = S.key;
            if (j != null)
                for (it in j.key !== void 0 && (I = "" + j.key),
                    j)
                    !Ot.call(j, it) || it === "key" || it === "__self" || it === "__source" || it === "ref" && j.ref === void 0 || (Z[it] = j[it]);
            var it = arguments.length - 2;
            if (it === 1)
                Z.children = X;
            else if (1 < it) {
                for (var vt = Array(it), te = 0; te < it; te++)
                    vt[te] = arguments[te + 2];
                Z.children = vt
            }
            return Ut(S.type, I, Z)
        }
        ,
        tt.createContext = function (S) {
            return S = {
                $$typeof: m,
                _currentValue: S,
                _currentValue2: S,
                _threadCount: 0,
                Provider: null,
                Consumer: null
            },
                S.Provider = S,
                S.Consumer = {
                    $$typeof: d,
                    _context: S
                },
                S
        }
        ,
        tt.createElement = function (S, j, X) {
            var Z, I = {}, it = null;
            if (j != null)
                for (Z in j.key !== void 0 && (it = "" + j.key),
                    j)
                    Ot.call(j, Z) && Z !== "key" && Z !== "__self" && Z !== "__source" && (I[Z] = j[Z]);
            var vt = arguments.length - 2;
            if (vt === 1)
                I.children = X;
            else if (1 < vt) {
                for (var te = Array(vt), jt = 0; jt < vt; jt++)
                    te[jt] = arguments[jt + 2];
                I.children = te
            }
            if (S && S.defaultProps)
                for (Z in vt = S.defaultProps,
                    vt)
                    I[Z] === void 0 && (I[Z] = vt[Z]);
            return Ut(S, it, I)
        }
        ,
        tt.createRef = function () {
            return {
                current: null
            }
        }
        ,
        tt.forwardRef = function (S) {
            return {
                $$typeof: p,
                render: S
            }
        }
        ,
        tt.isValidElement = de,
        tt.lazy = function (S) {
            return {
                $$typeof: b,
                _payload: {
                    _status: -1,
                    _result: S
                },
                _init: $
            }
        }
        ,
        tt.memo = function (S, j) {
            return {
                $$typeof: y,
                type: S,
                compare: j === void 0 ? null : j
            }
        }
        ,
        tt.startTransition = function (S) {
            var j = k.T
                , X = {};
            k.T = X;
            try {
                var Z = S()
                    , I = k.S;
                I !== null && I(X, Z),
                    typeof Z == "object" && Z !== null && typeof Z.then == "function" && Z.then(pt, mt)
            } catch (it) {
                mt(it)
            } finally {
                j !== null && X.types !== null && (j.types = X.types),
                    k.T = j
            }
        }
        ,
        tt.unstable_useCacheRefresh = function () {
            return k.H.useCacheRefresh()
        }
        ,
        tt.use = function (S) {
            return k.H.use(S)
        }
        ,
        tt.useActionState = function (S, j, X) {
            return k.H.useActionState(S, j, X)
        }
        ,
        tt.useCallback = function (S, j) {
            return k.H.useCallback(S, j)
        }
        ,
        tt.useContext = function (S) {
            return k.H.useContext(S)
        }
        ,
        tt.useDebugValue = function () { }
        ,
        tt.useDeferredValue = function (S, j) {
            return k.H.useDeferredValue(S, j)
        }
        ,
        tt.useEffect = function (S, j) {
            return k.H.useEffect(S, j)
        }
        ,
        tt.useEffectEvent = function (S) {
            return k.H.useEffectEvent(S)
        }
        ,
        tt.useId = function () {
            return k.H.useId()
        }
        ,
        tt.useImperativeHandle = function (S, j, X) {
            return k.H.useImperativeHandle(S, j, X)
        }
        ,
        tt.useInsertionEffect = function (S, j) {
            return k.H.useInsertionEffect(S, j)
        }
        ,
        tt.useLayoutEffect = function (S, j) {
            return k.H.useLayoutEffect(S, j)
        }
        ,
        tt.useMemo = function (S, j) {
            return k.H.useMemo(S, j)
        }
        ,
        tt.useOptimistic = function (S, j) {
            return k.H.useOptimistic(S, j)
        }
        ,
        tt.useReducer = function (S, j, X) {
            return k.H.useReducer(S, j, X)
        }
        ,
        tt.useRef = function (S) {
            return k.H.useRef(S)
        }
        ,
        tt.useState = function (S) {
            return k.H.useState(S)
        }
        ,
        tt.useSyncExternalStore = function (S, j, X) {
            return k.H.useSyncExternalStore(S, j, X)
        }
        ,
        tt.useTransition = function () {
            return k.H.useTransition()
        }
        ,
        tt.version = "19.2.3",
        tt
}
var qh;
function Tr() {
    return qh || (qh = 1,
        ur.exports = C0()),
        ur.exports
}
var D = Tr()
    , ir = {
        exports: {}
    }
    , Ja = {}
    , cr = {
        exports: {}
    }
    , fr = {};
var Lh;
function D0() {
    return Lh || (Lh = 1,
        (function (u) {
            function c(U, G) {
                var $ = U.length;
                U.push(G);
                t: for (; 0 < $;) {
                    var mt = $ - 1 >>> 1
                        , gt = U[mt];
                    if (0 < o(gt, G))
                        U[mt] = G,
                            U[$] = gt,
                            $ = mt;
                    else
                        break t
                }
            }
            function r(U) {
                return U.length === 0 ? null : U[0]
            }
            function f(U) {
                if (U.length === 0)
                    return null;
                var G = U[0]
                    , $ = U.pop();
                if ($ !== G) {
                    U[0] = $;
                    t: for (var mt = 0, gt = U.length, S = gt >>> 1; mt < S;) {
                        var j = 2 * (mt + 1) - 1
                            , X = U[j]
                            , Z = j + 1
                            , I = U[Z];
                        if (0 > o(X, $))
                            Z < gt && 0 > o(I, X) ? (U[mt] = I,
                                U[Z] = $,
                                mt = Z) : (U[mt] = X,
                                    U[j] = $,
                                    mt = j);
                        else if (Z < gt && 0 > o(I, $))
                            U[mt] = I,
                                U[Z] = $,
                                mt = Z;
                        else
                            break t
                    }
                }
                return G
            }
            function o(U, G) {
                var $ = U.sortIndex - G.sortIndex;
                return $ !== 0 ? $ : U.id - G.id
            }
            if (u.unstable_now = void 0,
                typeof performance == "object" && typeof performance.now == "function") {
                var d = performance;
                u.unstable_now = function () {
                    return d.now()
                }
            } else {
                var m = Date
                    , p = m.now();
                u.unstable_now = function () {
                    return m.now() - p
                }
            }
            var g = []
                , y = []
                , b = 1
                , T = null
                , q = 3
                , Q = !1
                , x = !1
                , L = !1
                , H = !1
                , Y = typeof setTimeout == "function" ? setTimeout : null
                , V = typeof clearTimeout == "function" ? clearTimeout : null
                , K = typeof setImmediate < "u" ? setImmediate : null;
            function at(U) {
                for (var G = r(y); G !== null;) {
                    if (G.callback === null)
                        f(y);
                    else if (G.startTime <= U)
                        f(y),
                            G.sortIndex = G.expirationTime,
                            c(g, G);
                    else
                        break;
                    G = r(y)
                }
            }
            function ut(U) {
                if (L = !1,
                    at(U),
                    !x)
                    if (r(g) !== null)
                        x = !0,
                            pt || (pt = !0,
                                Gt());
                    else {
                        var G = r(y);
                        G !== null && le(ut, G.startTime - U)
                    }
            }
            var pt = !1
                , k = -1
                , Ot = 5
                , Ut = -1;
            function It() {
                return H ? !0 : !(u.unstable_now() - Ut < Ot)
            }
            function de() {
                if (H = !1,
                    pt) {
                    var U = u.unstable_now();
                    Ut = U;
                    var G = !0;
                    try {
                        t: {
                            x = !1,
                                L && (L = !1,
                                    V(k),
                                    k = -1),
                                Q = !0;
                            var $ = q;
                            try {
                                e: {
                                    for (at(U),
                                        T = r(g); T !== null && !(T.expirationTime > U && It());) {
                                        var mt = T.callback;
                                        if (typeof mt == "function") {
                                            T.callback = null,
                                                q = T.priorityLevel;
                                            var gt = mt(T.expirationTime <= U);
                                            if (U = u.unstable_now(),
                                                typeof gt == "function") {
                                                T.callback = gt,
                                                    at(U),
                                                    G = !0;
                                                break e
                                            }
                                            T === r(g) && f(g),
                                                at(U)
                                        } else
                                            f(g);
                                        T = r(g)
                                    }
                                    if (T !== null)
                                        G = !0;
                                    else {
                                        var S = r(y);
                                        S !== null && le(ut, S.startTime - U),
                                            G = !1
                                    }
                                }
                                break t
                            } finally {
                                T = null,
                                    q = $,
                                    Q = !1
                            }
                            G = void 0
                        }
                    } finally {
                        G ? Gt() : pt = !1
                    }
                }
            }
            var Gt;
            if (typeof K == "function")
                Gt = function () {
                    K(de)
                }
                    ;
            else if (typeof MessageChannel < "u") {
                var he = new MessageChannel
                    , Zt = he.port2;
                he.port1.onmessage = de,
                    Gt = function () {
                        Zt.postMessage(null)
                    }
            } else
                Gt = function () {
                    Y(de, 0)
                }
                    ;
            function le(U, G) {
                k = Y(function () {
                    U(u.unstable_now())
                }, G)
            }
            u.unstable_IdlePriority = 5,
                u.unstable_ImmediatePriority = 1,
                u.unstable_LowPriority = 4,
                u.unstable_NormalPriority = 3,
                u.unstable_Profiling = null,
                u.unstable_UserBlockingPriority = 2,
                u.unstable_cancelCallback = function (U) {
                    U.callback = null
                }
                ,
                u.unstable_forceFrameRate = function (U) {
                    0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ot = 0 < U ? Math.floor(1e3 / U) : 5
                }
                ,
                u.unstable_getCurrentPriorityLevel = function () {
                    return q
                }
                ,
                u.unstable_next = function (U) {
                    switch (q) {
                        case 1:
                        case 2:
                        case 3:
                            var G = 3;
                            break;
                        default:
                            G = q
                    }
                    var $ = q;
                    q = G;
                    try {
                        return U()
                    } finally {
                        q = $
                    }
                }
                ,
                u.unstable_requestPaint = function () {
                    H = !0
                }
                ,
                u.unstable_runWithPriority = function (U, G) {
                    switch (U) {
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                        case 5:
                            break;
                        default:
                            U = 3
                    }
                    var $ = q;
                    q = U;
                    try {
                        return G()
                    } finally {
                        q = $
                    }
                }
                ,
                u.unstable_scheduleCallback = function (U, G, $) {
                    var mt = u.unstable_now();
                    switch (typeof $ == "object" && $ !== null ? ($ = $.delay,
                        $ = typeof $ == "number" && 0 < $ ? mt + $ : mt) : $ = mt,
                    U) {
                        case 1:
                            var gt = -1;
                            break;
                        case 2:
                            gt = 250;
                            break;
                        case 5:
                            gt = 1073741823;
                            break;
                        case 4:
                            gt = 1e4;
                            break;
                        default:
                            gt = 5e3
                    }
                    return gt = $ + gt,
                        U = {
                            id: b++,
                            callback: G,
                            priorityLevel: U,
                            startTime: $,
                            expirationTime: gt,
                            sortIndex: -1
                        },
                        $ > mt ? (U.sortIndex = $,
                            c(y, U),
                            r(g) === null && U === r(y) && (L ? (V(k),
                                k = -1) : L = !0,
                                le(ut, $ - mt))) : (U.sortIndex = gt,
                                    c(g, U),
                                    x || Q || (x = !0,
                                        pt || (pt = !0,
                                            Gt()))),
                        U
                }
                ,
                u.unstable_shouldYield = It,
                u.unstable_wrapCallback = function (U) {
                    var G = q;
                    return function () {
                        var $ = q;
                        q = G;
                        try {
                            return U.apply(this, arguments)
                        } finally {
                            q = $
                        }
                    }
                }
        }
        )(fr)),
        fr
}
var Yh;
function U0() {
    return Yh || (Yh = 1,
        cr.exports = D0()),
        cr.exports
}
var rr = {
    exports: {}
}
    , Wt = {};
var Gh;
function M0() {
    if (Gh)
        return Wt;
    Gh = 1;
    var u = Tr();
    function c(g) {
        var y = "https://react.dev/errors/" + g;
        if (1 < arguments.length) {
            y += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var b = 2; b < arguments.length; b++)
                y += "&args[]=" + encodeURIComponent(arguments[b])
        }
        return "Minified React error #" + g + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function r() { }
    var f = {
        d: {
            f: r,
            r: function () {
                throw Error(c(522))
            },
            D: r,
            C: r,
            L: r,
            m: r,
            X: r,
            S: r,
            M: r
        },
        p: 0,
        findDOMNode: null
    }
        , o = Symbol.for("react.portal");
    function d(g, y, b) {
        var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: o,
            key: T == null ? null : "" + T,
            children: g,
            containerInfo: y,
            implementation: b
        }
    }
    var m = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function p(g, y) {
        if (g === "font")
            return "";
        if (typeof y == "string")
            return y === "use-credentials" ? y : ""
    }
    return Wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f,
        Wt.createPortal = function (g, y) {
            var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
            if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
                throw Error(c(299));
            return d(g, y, null, b)
        }
        ,
        Wt.flushSync = function (g) {
            var y = m.T
                , b = f.p;
            try {
                if (m.T = null,
                    f.p = 2,
                    g)
                    return g()
            } finally {
                m.T = y,
                    f.p = b,
                    f.d.f()
            }
        }
        ,
        Wt.preconnect = function (g, y) {
            typeof g == "string" && (y ? (y = y.crossOrigin,
                y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null,
                f.d.C(g, y))
        }
        ,
        Wt.prefetchDNS = function (g) {
            typeof g == "string" && f.d.D(g)
        }
        ,
        Wt.preinit = function (g, y) {
            if (typeof g == "string" && y && typeof y.as == "string") {
                var b = y.as
                    , T = p(b, y.crossOrigin)
                    , q = typeof y.integrity == "string" ? y.integrity : void 0
                    , Q = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
                b === "style" ? f.d.S(g, typeof y.precedence == "string" ? y.precedence : void 0, {
                    crossOrigin: T,
                    integrity: q,
                    fetchPriority: Q
                }) : b === "script" && f.d.X(g, {
                    crossOrigin: T,
                    integrity: q,
                    fetchPriority: Q,
                    nonce: typeof y.nonce == "string" ? y.nonce : void 0
                })
            }
        }
        ,
        Wt.preinitModule = function (g, y) {
            if (typeof g == "string")
                if (typeof y == "object" && y !== null) {
                    if (y.as == null || y.as === "script") {
                        var b = p(y.as, y.crossOrigin);
                        f.d.M(g, {
                            crossOrigin: b,
                            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
                            nonce: typeof y.nonce == "string" ? y.nonce : void 0
                        })
                    }
                } else
                    y == null && f.d.M(g)
        }
        ,
        Wt.preload = function (g, y) {
            if (typeof g == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
                var b = y.as
                    , T = p(b, y.crossOrigin);
                f.d.L(g, b, {
                    crossOrigin: T,
                    integrity: typeof y.integrity == "string" ? y.integrity : void 0,
                    nonce: typeof y.nonce == "string" ? y.nonce : void 0,
                    type: typeof y.type == "string" ? y.type : void 0,
                    fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
                    referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
                    imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
                    imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
                    media: typeof y.media == "string" ? y.media : void 0
                })
            }
        }
        ,
        Wt.preloadModule = function (g, y) {
            if (typeof g == "string")
                if (y) {
                    var b = p(y.as, y.crossOrigin);
                    f.d.m(g, {
                        as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
                        crossOrigin: b,
                        integrity: typeof y.integrity == "string" ? y.integrity : void 0
                    })
                } else
                    f.d.m(g)
        }
        ,
        Wt.requestFormReset = function (g) {
            f.d.r(g)
        }
        ,
        Wt.unstable_batchedUpdates = function (g, y) {
            return g(y)
        }
        ,
        Wt.useFormState = function (g, y, b) {
            return m.H.useFormState(g, y, b)
        }
        ,
        Wt.useFormStatus = function () {
            return m.H.useHostTransitionStatus()
        }
        ,
        Wt.version = "19.2.3",
        Wt
}
var Xh;
function N0() {
    if (Xh)
        return rr.exports;
    Xh = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (c) {
                console.error(c)
            }
    }
    return u(),
        rr.exports = M0(),
        rr.exports
}
var Qh;
function j0() {
    if (Qh)
        return Ja;
    Qh = 1;
    var u = U0()
        , c = Tr()
        , r = N0();
    function f(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var l = 2; l < arguments.length; l++)
                e += "&args[]=" + encodeURIComponent(arguments[l])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function o(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }
    function d(t) {
        var e = t
            , l = t;
        if (t.alternate)
            for (; e.return;)
                e = e.return;
        else {
            t = e;
            do
                e = t,
                    (e.flags & 4098) !== 0 && (l = e.return),
                    t = e.return;
            while (t)
        }
        return e.tag === 3 ? l : null
    }
    function m(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
                t !== null && (e = t.memoizedState)),
                e !== null)
                return e.dehydrated
        }
        return null
    }
    function p(t) {
        if (t.tag === 31) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
                t !== null && (e = t.memoizedState)),
                e !== null)
                return e.dehydrated
        }
        return null
    }
    function g(t) {
        if (d(t) !== t)
            throw Error(f(188))
    }
    function y(t) {
        var e = t.alternate;
        if (!e) {
            if (e = d(t),
                e === null)
                throw Error(f(188));
            return e !== t ? null : t
        }
        for (var l = t, n = e; ;) {
            var a = l.return;
            if (a === null)
                break;
            var i = a.alternate;
            if (i === null) {
                if (n = a.return,
                    n !== null) {
                    l = n;
                    continue
                }
                break
            }
            if (a.child === i.child) {
                for (i = a.child; i;) {
                    if (i === l)
                        return g(a),
                            t;
                    if (i === n)
                        return g(a),
                            e;
                    i = i.sibling
                }
                throw Error(f(188))
            }
            if (l.return !== n.return)
                l = a,
                    n = i;
            else {
                for (var s = !1, h = a.child; h;) {
                    if (h === l) {
                        s = !0,
                            l = a,
                            n = i;
                        break
                    }
                    if (h === n) {
                        s = !0,
                            n = a,
                            l = i;
                        break
                    }
                    h = h.sibling
                }
                if (!s) {
                    for (h = i.child; h;) {
                        if (h === l) {
                            s = !0,
                                l = i,
                                n = a;
                            break
                        }
                        if (h === n) {
                            s = !0,
                                n = i,
                                l = a;
                            break
                        }
                        h = h.sibling
                    }
                    if (!s)
                        throw Error(f(189))
                }
            }
            if (l.alternate !== n)
                throw Error(f(190))
        }
        if (l.tag !== 3)
            throw Error(f(188));
        return l.stateNode.current === l ? t : e
    }
    function b(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t;
        for (t = t.child; t !== null;) {
            if (e = b(t),
                e !== null)
                return e;
            t = t.sibling
        }
        return null
    }
    var T = Object.assign
        , q = Symbol.for("react.element")
        , Q = Symbol.for("react.transitional.element")
        , x = Symbol.for("react.portal")
        , L = Symbol.for("react.fragment")
        , H = Symbol.for("react.strict_mode")
        , Y = Symbol.for("react.profiler")
        , V = Symbol.for("react.consumer")
        , K = Symbol.for("react.context")
        , at = Symbol.for("react.forward_ref")
        , ut = Symbol.for("react.suspense")
        , pt = Symbol.for("react.suspense_list")
        , k = Symbol.for("react.memo")
        , Ot = Symbol.for("react.lazy")
        , Ut = Symbol.for("react.activity")
        , It = Symbol.for("react.memo_cache_sentinel")
        , de = Symbol.iterator;
    function Gt(t) {
        return t === null || typeof t != "object" ? null : (t = de && t[de] || t["@@iterator"],
            typeof t == "function" ? t : null)
    }
    var he = Symbol.for("react.client.reference");
    function Zt(t) {
        if (t == null)
            return null;
        if (typeof t == "function")
            return t.$$typeof === he ? null : t.displayName || t.name || null;
        if (typeof t == "string")
            return t;
        switch (t) {
            case L:
                return "Fragment";
            case Y:
                return "Profiler";
            case H:
                return "StrictMode";
            case ut:
                return "Suspense";
            case pt:
                return "SuspenseList";
            case Ut:
                return "Activity"
        }
        if (typeof t == "object")
            switch (t.$$typeof) {
                case x:
                    return "Portal";
                case K:
                    return t.displayName || "Context";
                case V:
                    return (t._context.displayName || "Context") + ".Consumer";
                case at:
                    var e = t.render;
                    return t = t.displayName,
                        t || (t = e.displayName || e.name || "",
                            t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"),
                        t;
                case k:
                    return e = t.displayName || null,
                        e !== null ? e : Zt(t.type) || "Memo";
                case Ot:
                    e = t._payload,
                        t = t._init;
                    try {
                        return Zt(t(e))
                    } catch { }
            }
        return null
    }
    var le = Array.isArray
        , U = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
        , G = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
        , $ = {
            pending: !1,
            data: null,
            method: null,
            action: null
        }
        , mt = []
        , gt = -1;
    function S(t) {
        return {
            current: t
        }
    }
    function j(t) {
        0 > gt || (t.current = mt[gt],
            mt[gt] = null,
            gt--)
    }
    function X(t, e) {
        gt++,
            mt[gt] = t.current,
            t.current = e
    }
    var Z = S(null)
        , I = S(null)
        , it = S(null)
        , vt = S(null);
    function te(t, e) {
        switch (X(it, e),
        X(I, t),
        X(Z, null),
        e.nodeType) {
            case 9:
            case 11:
                t = (t = e.documentElement) && (t = t.namespaceURI) ? ah(t) : 0;
                break;
            default:
                if (t = e.tagName,
                    e = e.namespaceURI)
                    e = ah(e),
                        t = uh(e, t);
                else
                    switch (t) {
                        case "svg":
                            t = 1;
                            break;
                        case "math":
                            t = 2;
                            break;
                        default:
                            t = 0
                    }
        }
        j(Z),
            X(Z, t)
    }
    function jt() {
        j(Z),
            j(I),
            j(it)
    }
    function In(t) {
        t.memoizedState !== null && X(vt, t);
        var e = Z.current
            , l = uh(e, t.type);
        e !== l && (X(I, t),
            X(Z, l))
    }
    function au(t) {
        I.current === t && (j(Z),
            j(I)),
            vt.current === t && (j(vt),
                Xa._currentValue = $)
    }
    var Li, Nr;
    function Yl(t) {
        if (Li === void 0)
            try {
                throw Error()
            } catch (l) {
                var e = l.stack.trim().match(/\n( *(at )?)/);
                Li = e && e[1] || "",
                    Nr = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Li + t + Nr
    }
    var Yi = !1;
    function Gi(t, e) {
        if (!t || Yi)
            return "";
        Yi = !0;
        var l = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var n = {
                DetermineComponentFrameRoot: function () {
                    try {
                        if (e) {
                            var B = function () {
                                throw Error()
                            };
                            if (Object.defineProperty(B.prototype, "props", {
                                set: function () {
                                    throw Error()
                                }
                            }),
                                typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(B, [])
                                } catch (C) {
                                    var z = C
                                }
                                Reflect.construct(t, [], B)
                            } else {
                                try {
                                    B.call()
                                } catch (C) {
                                    z = C
                                }
                                t.call(B.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (C) {
                                z = C
                            }
                            (B = t()) && typeof B.catch == "function" && B.catch(function () { })
                        }
                    } catch (C) {
                        if (C && z && typeof C.stack == "string")
                            return [C.stack, z.stack]
                    }
                    return [null, null]
                }
            };
            n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var a = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, "name");
            a && a.configurable && Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var i = n.DetermineComponentFrameRoot()
                , s = i[0]
                , h = i[1];
            if (s && h) {
                var v = s.split(`
`)
                    , O = h.split(`
`);
                for (a = n = 0; n < v.length && !v[n].includes("DetermineComponentFrameRoot");)
                    n++;
                for (; a < O.length && !O[a].includes("DetermineComponentFrameRoot");)
                    a++;
                if (n === v.length || a === O.length)
                    for (n = v.length - 1,
                        a = O.length - 1; 1 <= n && 0 <= a && v[n] !== O[a];)
                        a--;
                for (; 1 <= n && 0 <= a; n--,
                    a--)
                    if (v[n] !== O[a]) {
                        if (n !== 1 || a !== 1)
                            do
                                if (n--,
                                    a--,
                                    0 > a || v[n] !== O[a]) {
                                    var M = `
` + v[n].replace(" at new ", " at ");
                                    return t.displayName && M.includes("<anonymous>") && (M = M.replace("<anonymous>", t.displayName)),
                                        M
                                }
                            while (1 <= n && 0 <= a);
                        break
                    }
            }
        } finally {
            Yi = !1,
                Error.prepareStackTrace = l
        }
        return (l = t ? t.displayName || t.name : "") ? Yl(l) : ""
    }
    function ay(t, e) {
        switch (t.tag) {
            case 26:
            case 27:
            case 5:
                return Yl(t.type);
            case 16:
                return Yl("Lazy");
            case 13:
                return t.child !== e && e !== null ? Yl("Suspense Fallback") : Yl("Suspense");
            case 19:
                return Yl("SuspenseList");
            case 0:
            case 15:
                return Gi(t.type, !1);
            case 11:
                return Gi(t.type.render, !1);
            case 1:
                return Gi(t.type, !0);
            case 31:
                return Yl("Activity");
            default:
                return ""
        }
    }
    function jr(t) {
        try {
            var e = ""
                , l = null;
            do
                e += ay(t, l),
                    l = t,
                    t = t.return;
            while (t);
            return e
        } catch (n) {
            return `
Error generating stack: ` + n.message + `
` + n.stack
        }
    }
    var Xi = Object.prototype.hasOwnProperty
        , Qi = u.unstable_scheduleCallback
        , Vi = u.unstable_cancelCallback
        , uy = u.unstable_shouldYield
        , iy = u.unstable_requestPaint
        , me = u.unstable_now
        , cy = u.unstable_getCurrentPriorityLevel
        , Hr = u.unstable_ImmediatePriority
        , Br = u.unstable_UserBlockingPriority
        , uu = u.unstable_NormalPriority
        , fy = u.unstable_LowPriority
        , wr = u.unstable_IdlePriority
        , ry = u.log
        , sy = u.unstable_setDisableYieldValue
        , ta = null
        , ye = null;
    function yl(t) {
        if (typeof ry == "function" && sy(t),
            ye && typeof ye.setStrictMode == "function")
            try {
                ye.setStrictMode(ta, t)
            } catch { }
    }
    var pe = Math.clz32 ? Math.clz32 : hy
        , oy = Math.log
        , dy = Math.LN2;
    function hy(t) {
        return t >>>= 0,
            t === 0 ? 32 : 31 - (oy(t) / dy | 0) | 0
    }
    var iu = 256
        , cu = 262144
        , fu = 4194304;
    function Gl(t) {
        var e = t & 42;
        if (e !== 0)
            return e;
        switch (t & -t) {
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
                return 64;
            case 128:
                return 128;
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
                return t & 261888;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t & 3932160;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return t & 62914560;
            case 67108864:
                return 67108864;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 0;
            default:
                return t
        }
    }
    function ru(t, e, l) {
        var n = t.pendingLanes;
        if (n === 0)
            return 0;
        var a = 0
            , i = t.suspendedLanes
            , s = t.pingedLanes;
        t = t.warmLanes;
        var h = n & 134217727;
        return h !== 0 ? (n = h & ~i,
            n !== 0 ? a = Gl(n) : (s &= h,
                s !== 0 ? a = Gl(s) : l || (l = h & ~t,
                    l !== 0 && (a = Gl(l))))) : (h = n & ~i,
                        h !== 0 ? a = Gl(h) : s !== 0 ? a = Gl(s) : l || (l = n & ~t,
                            l !== 0 && (a = Gl(l)))),
            a === 0 ? 0 : e !== 0 && e !== a && (e & i) === 0 && (i = a & -a,
                l = e & -e,
                i >= l || i === 32 && (l & 4194048) !== 0) ? e : a
    }
    function ea(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }
    function my(t, e) {
        switch (t) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return e + 250;
            case 16:
            case 32:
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
                return e + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return -1;
            case 67108864:
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }
    function qr() {
        var t = fu;
        return fu <<= 1,
            (fu & 62914560) === 0 && (fu = 4194304),
            t
    }
    function Zi(t) {
        for (var e = [], l = 0; 31 > l; l++)
            e.push(t);
        return e
    }
    function la(t, e) {
        t.pendingLanes |= e,
            e !== 268435456 && (t.suspendedLanes = 0,
                t.pingedLanes = 0,
                t.warmLanes = 0)
    }
    function yy(t, e, l, n, a, i) {
        var s = t.pendingLanes;
        t.pendingLanes = l,
            t.suspendedLanes = 0,
            t.pingedLanes = 0,
            t.warmLanes = 0,
            t.expiredLanes &= l,
            t.entangledLanes &= l,
            t.errorRecoveryDisabledLanes &= l,
            t.shellSuspendCounter = 0;
        var h = t.entanglements
            , v = t.expirationTimes
            , O = t.hiddenUpdates;
        for (l = s & ~l; 0 < l;) {
            var M = 31 - pe(l)
                , B = 1 << M;
            h[M] = 0,
                v[M] = -1;
            var z = O[M];
            if (z !== null)
                for (O[M] = null,
                    M = 0; M < z.length; M++) {
                    var C = z[M];
                    C !== null && (C.lane &= -536870913)
                }
            l &= ~B
        }
        n !== 0 && Lr(t, n, 0),
            i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(s & ~e))
    }
    function Lr(t, e, l) {
        t.pendingLanes |= e,
            t.suspendedLanes &= ~e;
        var n = 31 - pe(e);
        t.entangledLanes |= e,
            t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930
    }
    function Yr(t, e) {
        var l = t.entangledLanes |= e;
        for (t = t.entanglements; l;) {
            var n = 31 - pe(l)
                , a = 1 << n;
            a & e | t[n] & e && (t[n] |= e),
                l &= ~a
        }
    }
    function Gr(t, e) {
        var l = e & -e;
        return l = (l & 42) !== 0 ? 1 : Ki(l),
            (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    }
    function Ki(t) {
        switch (t) {
            case 2:
                t = 1;
                break;
            case 8:
                t = 4;
                break;
            case 32:
                t = 16;
                break;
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
                t = 128;
                break;
            case 268435456:
                t = 134217728;
                break;
            default:
                t = 0
        }
        return t
    }
    function Ji(t) {
        return t &= -t,
            2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Xr() {
        var t = G.p;
        return t !== 0 ? t : (t = window.event,
            t === void 0 ? 32 : xh(t.type))
    }
    function Qr(t, e) {
        var l = G.p;
        try {
            return G.p = t,
                e()
        } finally {
            G.p = l
        }
    }
    var pl = Math.random().toString(36).slice(2)
        , Kt = "__reactFiber$" + pl
        , ne = "__reactProps$" + pl
        , sn = "__reactContainer$" + pl
        , Fi = "__reactEvents$" + pl
        , py = "__reactListeners$" + pl
        , vy = "__reactHandles$" + pl
        , Vr = "__reactResources$" + pl
        , na = "__reactMarker$" + pl;
    function $i(t) {
        delete t[Kt],
            delete t[ne],
            delete t[Fi],
            delete t[py],
            delete t[vy]
    }
    function on(t) {
        var e = t[Kt];
        if (e)
            return e;
        for (var l = t.parentNode; l;) {
            if (e = l[sn] || l[Kt]) {
                if (l = e.alternate,
                    e.child !== null || l !== null && l.child !== null)
                    for (t = dh(t); t !== null;) {
                        if (l = t[Kt])
                            return l;
                        t = dh(t)
                    }
                return e
            }
            t = l,
                l = t.parentNode
        }
        return null
    }
    function dn(t) {
        if (t = t[Kt] || t[sn]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
                return t
        }
        return null
    }
    function aa(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t.stateNode;
        throw Error(f(33))
    }
    function hn(t) {
        var e = t[Vr];
        return e || (e = t[Vr] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
            e
    }
    function Qt(t) {
        t[na] = !0
    }
    var Zr = new Set
        , Kr = {};
    function Xl(t, e) {
        mn(t, e),
            mn(t + "Capture", e)
    }
    function mn(t, e) {
        for (Kr[t] = e,
            t = 0; t < e.length; t++)
            Zr.add(e[t])
    }
    var gy = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
        , Jr = {}
        , Fr = {};
    function Sy(t) {
        return Xi.call(Fr, t) ? !0 : Xi.call(Jr, t) ? !1 : gy.test(t) ? Fr[t] = !0 : (Jr[t] = !0,
            !1)
    }
    function su(t, e, l) {
        if (Sy(e))
            if (l === null)
                t.removeAttribute(e);
            else {
                switch (typeof l) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        t.removeAttribute(e);
                        return;
                    case "boolean":
                        var n = e.toLowerCase().slice(0, 5);
                        if (n !== "data-" && n !== "aria-") {
                            t.removeAttribute(e);
                            return
                        }
                }
                t.setAttribute(e, "" + l)
            }
    }
    function ou(t, e, l) {
        if (l === null)
            t.removeAttribute(e);
        else {
            switch (typeof l) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(e);
                    return
            }
            t.setAttribute(e, "" + l)
        }
    }
    function Ke(t, e, l, n) {
        if (n === null)
            t.removeAttribute(l);
        else {
            switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(l);
                    return
            }
            t.setAttributeNS(e, l, "" + n)
        }
    }
    function Ae(t) {
        switch (typeof t) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return t;
            case "object":
                return t;
            default:
                return ""
        }
    }
    function $r(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }
    function by(t, e, l) {
        var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
        if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var a = n.get
                , i = n.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function () {
                    return a.call(this)
                },
                set: function (s) {
                    l = "" + s,
                        i.call(this, s)
                }
            }),
                Object.defineProperty(t, e, {
                    enumerable: n.enumerable
                }),
            {
                getValue: function () {
                    return l
                },
                setValue: function (s) {
                    l = "" + s
                },
                stopTracking: function () {
                    t._valueTracker = null,
                        delete t[e]
                }
            }
        }
    }
    function ki(t) {
        if (!t._valueTracker) {
            var e = $r(t) ? "checked" : "value";
            t._valueTracker = by(t, e, "" + t[e])
        }
    }
    function kr(t) {
        if (!t)
            return !1;
        var e = t._valueTracker;
        if (!e)
            return !0;
        var l = e.getValue()
            , n = "";
        return t && (n = $r(t) ? t.checked ? "true" : "false" : t.value),
            t = n,
            t !== l ? (e.setValue(t),
                !0) : !1
    }
    function du(t) {
        if (t = t || (typeof document < "u" ? document : void 0),
            typeof t > "u")
            return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var Ey = /[\n"\\]/g;
    function Oe(t) {
        return t.replace(Ey, function (e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }
    function Wi(t, e, l, n, a, i, s, h) {
        t.name = "",
            s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.type = s : t.removeAttribute("type"),
            e != null ? s === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : s !== "submit" && s !== "reset" || t.removeAttribute("value"),
            e != null ? Pi(t, s, Ae(e)) : l != null ? Pi(t, s, Ae(l)) : n != null && t.removeAttribute("value"),
            a == null && i != null && (t.defaultChecked = !!i),
            a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"),
            h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? t.name = "" + Ae(h) : t.removeAttribute("name")
    }
    function Wr(t, e, l, n, a, i, s, h) {
        if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i),
            e != null || l != null) {
            if (!(i !== "submit" && i !== "reset" || e != null)) {
                ki(t);
                return
            }
            l = l != null ? "" + Ae(l) : "",
                e = e != null ? "" + Ae(e) : l,
                h || e === t.value || (t.value = e),
                t.defaultValue = e
        }
        n = n ?? a,
            n = typeof n != "function" && typeof n != "symbol" && !!n,
            t.checked = h ? t.checked : !!n,
            t.defaultChecked = !!n,
            s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.name = s),
            ki(t)
    }
    function Pi(t, e, l) {
        e === "number" && du(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l)
    }
    function yn(t, e, l, n) {
        if (t = t.options,
            e) {
            e = {};
            for (var a = 0; a < l.length; a++)
                e["$" + l[a]] = !0;
            for (l = 0; l < t.length; l++)
                a = e.hasOwnProperty("$" + t[l].value),
                    t[l].selected !== a && (t[l].selected = a),
                    a && n && (t[l].defaultSelected = !0)
        } else {
            for (l = "" + Ae(l),
                e = null,
                a = 0; a < t.length; a++) {
                if (t[a].value === l) {
                    t[a].selected = !0,
                        n && (t[a].defaultSelected = !0);
                    return
                }
                e !== null || t[a].disabled || (e = t[a])
            }
            e !== null && (e.selected = !0)
        }
    }
    function Pr(t, e, l) {
        if (e != null && (e = "" + Ae(e),
            e !== t.value && (t.value = e),
            l == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = l != null ? "" + Ae(l) : ""
    }
    function Ir(t, e, l, n) {
        if (e == null) {
            if (n != null) {
                if (l != null)
                    throw Error(f(92));
                if (le(n)) {
                    if (1 < n.length)
                        throw Error(f(93));
                    n = n[0]
                }
                l = n
            }
            l == null && (l = ""),
                e = l
        }
        l = Ae(e),
            t.defaultValue = l,
            n = t.textContent,
            n === l && n !== "" && n !== null && (t.value = n),
            ki(t)
    }
    function pn(t, e) {
        if (e) {
            var l = t.firstChild;
            if (l && l === t.lastChild && l.nodeType === 3) {
                l.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var Ty = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function ts(t, e, l) {
        var n = e.indexOf("--") === 0;
        l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Ty.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px"
    }
    function es(t, e, l) {
        if (e != null && typeof e != "object")
            throw Error(f(62));
        if (t = t.style,
            l != null) {
            for (var n in l)
                !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "");
            for (var a in e)
                n = e[a],
                    e.hasOwnProperty(a) && l[a] !== n && ts(t, a, n)
        } else
            for (var i in e)
                e.hasOwnProperty(i) && ts(t, i, e[i])
    }
    function Ii(t) {
        if (t.indexOf("-") === -1)
            return !1;
        switch (t) {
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
    var Ry = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
        , Ay = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function hu(t) {
        return Ay.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    function Je() { }
    var tc = null;
    function ec(t) {
        return t = t.target || t.srcElement || window,
            t.correspondingUseElement && (t = t.correspondingUseElement),
            t.nodeType === 3 ? t.parentNode : t
    }
    var vn = null
        , gn = null;
    function ls(t) {
        var e = dn(t);
        if (e && (t = e.stateNode)) {
            var l = t[ne] || null;
            t: switch (t = e.stateNode,
            e.type) {
                case "input":
                    if (Wi(t, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name),
                        e = l.name,
                        l.type === "radio" && e != null) {
                        for (l = t; l.parentNode;)
                            l = l.parentNode;
                        for (l = l.querySelectorAll('input[name="' + Oe("" + e) + '"][type="radio"]'),
                            e = 0; e < l.length; e++) {
                            var n = l[e];
                            if (n !== t && n.form === t.form) {
                                var a = n[ne] || null;
                                if (!a)
                                    throw Error(f(90));
                                Wi(n, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name)
                            }
                        }
                        for (e = 0; e < l.length; e++)
                            n = l[e],
                                n.form === t.form && kr(n)
                    }
                    break t;
                case "textarea":
                    Pr(t, l.value, l.defaultValue);
                    break t;
                case "select":
                    e = l.value,
                        e != null && yn(t, !!l.multiple, e, !1)
            }
        }
    }
    var lc = !1;
    function ns(t, e, l) {
        if (lc)
            return t(e, l);
        lc = !0;
        try {
            var n = t(e);
            return n
        } finally {
            if (lc = !1,
                (vn !== null || gn !== null) && (ti(),
                    vn && (e = vn,
                        t = gn,
                        gn = vn = null,
                        ls(e),
                        t)))
                for (e = 0; e < t.length; e++)
                    ls(t[e])
        }
    }
    function ua(t, e) {
        var l = t.stateNode;
        if (l === null)
            return null;
        var n = l[ne] || null;
        if (n === null)
            return null;
        l = n[e];
        t: switch (e) {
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
                (n = !n.disabled) || (t = t.type,
                    n = !(t === "button" || t === "input" || t === "select" || t === "textarea")),
                    t = !n;
                break t;
            default:
                t = !1
        }
        if (t)
            return null;
        if (l && typeof l != "function")
            throw Error(f(231, e, typeof l));
        return l
    }
    var Fe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
        , nc = !1;
    if (Fe)
        try {
            var ia = {};
            Object.defineProperty(ia, "passive", {
                get: function () {
                    nc = !0
                }
            }),
                window.addEventListener("test", ia, ia),
                window.removeEventListener("test", ia, ia)
        } catch {
            nc = !1
        }
    var vl = null
        , ac = null
        , mu = null;
    function as() {
        if (mu)
            return mu;
        var t, e = ac, l = e.length, n, a = "value" in vl ? vl.value : vl.textContent, i = a.length;
        for (t = 0; t < l && e[t] === a[t]; t++)
            ;
        var s = l - t;
        for (n = 1; n <= s && e[l - n] === a[i - n]; n++)
            ;
        return mu = a.slice(t, 1 < n ? 1 - n : void 0)
    }
    function yu(t) {
        var e = t.keyCode;
        return "charCode" in t ? (t = t.charCode,
            t === 0 && e === 13 && (t = 13)) : t = e,
            t === 10 && (t = 13),
            32 <= t || t === 13 ? t : 0
    }
    function pu() {
        return !0
    }
    function us() {
        return !1
    }
    function ae(t) {
        function e(l, n, a, i, s) {
            this._reactName = l,
                this._targetInst = a,
                this.type = n,
                this.nativeEvent = i,
                this.target = s,
                this.currentTarget = null;
            for (var h in t)
                t.hasOwnProperty(h) && (l = t[h],
                    this[h] = l ? l(i) : i[h]);
            return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? pu : us,
                this.isPropagationStopped = us,
                this
        }
        return T(e.prototype, {
            preventDefault: function () {
                this.defaultPrevented = !0;
                var l = this.nativeEvent;
                l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1),
                    this.isDefaultPrevented = pu)
            },
            stopPropagation: function () {
                var l = this.nativeEvent;
                l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
                    this.isPropagationStopped = pu)
            },
            persist: function () { },
            isPersistent: pu
        }),
            e
    }
    var Ql = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
            return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, vu = ae(Ql), ca = T({}, Ql, {
        view: 0,
        detail: 0
    }), Oy = ae(ca), uc, ic, fa, gu = T({}, ca, {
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
        getModifierState: fc,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
            return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function (t) {
            return "movementX" in t ? t.movementX : (t !== fa && (fa && t.type === "mousemove" ? (uc = t.screenX - fa.screenX,
                ic = t.screenY - fa.screenY) : ic = uc = 0,
                fa = t),
                uc)
        },
        movementY: function (t) {
            return "movementY" in t ? t.movementY : ic
        }
    }), is = ae(gu), zy = T({}, gu, {
        dataTransfer: 0
    }), _y = ae(zy), xy = T({}, ca, {
        relatedTarget: 0
    }), cc = ae(xy), Cy = T({}, Ql, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), Dy = ae(Cy), Uy = T({}, Ql, {
        clipboardData: function (t) {
            return "clipboardData" in t ? t.clipboardData : window.clipboardData
        }
    }), My = ae(Uy), Ny = T({}, Ql, {
        data: 0
    }), cs = ae(Ny), jy = {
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
    }, Hy = {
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
    }, By = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function wy(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = By[t]) ? !!e[t] : !1
    }
    function fc() {
        return wy
    }
    var qy = T({}, ca, {
        key: function (t) {
            if (t.key) {
                var e = jy[t.key] || t.key;
                if (e !== "Unidentified")
                    return e
            }
            return t.type === "keypress" ? (t = yu(t),
                t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Hy[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: fc,
        charCode: function (t) {
            return t.type === "keypress" ? yu(t) : 0
        },
        keyCode: function (t) {
            return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function (t) {
            return t.type === "keypress" ? yu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
    })
        , Ly = ae(qy)
        , Yy = T({}, gu, {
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
        , fs = ae(Yy)
        , Gy = T({}, ca, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: fc
        })
        , Xy = ae(Gy)
        , Qy = T({}, Ql, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })
        , Vy = ae(Qy)
        , Zy = T({}, gu, {
            deltaX: function (t) {
                return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
            },
            deltaY: function (t) {
                return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        })
        , Ky = ae(Zy)
        , Jy = T({}, Ql, {
            newState: 0,
            oldState: 0
        })
        , Fy = ae(Jy)
        , $y = [9, 13, 27, 32]
        , rc = Fe && "CompositionEvent" in window
        , ra = null;
    Fe && "documentMode" in document && (ra = document.documentMode);
    var ky = Fe && "TextEvent" in window && !ra
        , rs = Fe && (!rc || ra && 8 < ra && 11 >= ra)
        , ss = " "
        , os = !1;
    function ds(t, e) {
        switch (t) {
            case "keyup":
                return $y.indexOf(e.keyCode) !== -1;
            case "keydown":
                return e.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }
    function hs(t) {
        return t = t.detail,
            typeof t == "object" && "data" in t ? t.data : null
    }
    var Sn = !1;
    function Wy(t, e) {
        switch (t) {
            case "compositionend":
                return hs(e);
            case "keypress":
                return e.which !== 32 ? null : (os = !0,
                    ss);
            case "textInput":
                return t = e.data,
                    t === ss && os ? null : t;
            default:
                return null
        }
    }
    function Py(t, e) {
        if (Sn)
            return t === "compositionend" || !rc && ds(t, e) ? (t = as(),
                mu = ac = vl = null,
                Sn = !1,
                t) : null;
        switch (t) {
            case "paste":
                return null;
            case "keypress":
                if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                    if (e.char && 1 < e.char.length)
                        return e.char;
                    if (e.which)
                        return String.fromCharCode(e.which)
                }
                return null;
            case "compositionend":
                return rs && e.locale !== "ko" ? null : e.data;
            default:
                return null
        }
    }
    var Iy = {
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
    function ms(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!Iy[t.type] : e === "textarea"
    }
    function ys(t, e, l, n) {
        vn ? gn ? gn.push(n) : gn = [n] : vn = n,
            e = ci(e, "onChange"),
            0 < e.length && (l = new vu("onChange", "change", null, l, n),
                t.push({
                    event: l,
                    listeners: e
                }))
    }
    var sa = null
        , oa = null;
    function tp(t) {
        Pd(t, 0)
    }
    function Su(t) {
        var e = aa(t);
        if (kr(e))
            return t
    }
    function ps(t, e) {
        if (t === "change")
            return e
    }
    var vs = !1;
    if (Fe) {
        var sc;
        if (Fe) {
            var oc = "oninput" in document;
            if (!oc) {
                var gs = document.createElement("div");
                gs.setAttribute("oninput", "return;"),
                    oc = typeof gs.oninput == "function"
            }
            sc = oc
        } else
            sc = !1;
        vs = sc && (!document.documentMode || 9 < document.documentMode)
    }
    function Ss() {
        sa && (sa.detachEvent("onpropertychange", bs),
            oa = sa = null)
    }
    function bs(t) {
        if (t.propertyName === "value" && Su(oa)) {
            var e = [];
            ys(e, oa, t, ec(t)),
                ns(tp, e)
        }
    }
    function ep(t, e, l) {
        t === "focusin" ? (Ss(),
            sa = e,
            oa = l,
            sa.attachEvent("onpropertychange", bs)) : t === "focusout" && Ss()
    }
    function lp(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown")
            return Su(oa)
    }
    function np(t, e) {
        if (t === "click")
            return Su(e)
    }
    function ap(t, e) {
        if (t === "input" || t === "change")
            return Su(e)
    }
    function up(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var ve = typeof Object.is == "function" ? Object.is : up;
    function da(t, e) {
        if (ve(t, e))
            return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null)
            return !1;
        var l = Object.keys(t)
            , n = Object.keys(e);
        if (l.length !== n.length)
            return !1;
        for (n = 0; n < l.length; n++) {
            var a = l[n];
            if (!Xi.call(e, a) || !ve(t[a], e[a]))
                return !1
        }
        return !0
    }
    function Es(t) {
        for (; t && t.firstChild;)
            t = t.firstChild;
        return t
    }
    function Ts(t, e) {
        var l = Es(t);
        t = 0;
        for (var n; l;) {
            if (l.nodeType === 3) {
                if (n = t + l.textContent.length,
                    t <= e && n >= e)
                    return {
                        node: l,
                        offset: e - t
                    };
                t = n
            }
            t: {
                for (; l;) {
                    if (l.nextSibling) {
                        l = l.nextSibling;
                        break t
                    }
                    l = l.parentNode
                }
                l = void 0
            }
            l = Es(l)
        }
    }
    function Rs(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Rs(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }
    function As(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = du(t.document); e instanceof t.HTMLIFrameElement;) {
            try {
                var l = typeof e.contentWindow.location.href == "string"
            } catch {
                l = !1
            }
            if (l)
                t = e.contentWindow;
            else
                break;
            e = du(t.document)
        }
        return e
    }
    function dc(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var ip = Fe && "documentMode" in document && 11 >= document.documentMode
        , bn = null
        , hc = null
        , ha = null
        , mc = !1;
    function Os(t, e, l) {
        var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
        mc || bn == null || bn !== du(n) || (n = bn,
            "selectionStart" in n && dc(n) ? n = {
                start: n.selectionStart,
                end: n.selectionEnd
            } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(),
                n = {
                    anchorNode: n.anchorNode,
                    anchorOffset: n.anchorOffset,
                    focusNode: n.focusNode,
                    focusOffset: n.focusOffset
                }),
            ha && da(ha, n) || (ha = n,
                n = ci(hc, "onSelect"),
                0 < n.length && (e = new vu("onSelect", "select", null, e, l),
                    t.push({
                        event: e,
                        listeners: n
                    }),
                    e.target = bn)))
    }
    function Vl(t, e) {
        var l = {};
        return l[t.toLowerCase()] = e.toLowerCase(),
            l["Webkit" + t] = "webkit" + e,
            l["Moz" + t] = "moz" + e,
            l
    }
    var En = {
        animationend: Vl("Animation", "AnimationEnd"),
        animationiteration: Vl("Animation", "AnimationIteration"),
        animationstart: Vl("Animation", "AnimationStart"),
        transitionrun: Vl("Transition", "TransitionRun"),
        transitionstart: Vl("Transition", "TransitionStart"),
        transitioncancel: Vl("Transition", "TransitionCancel"),
        transitionend: Vl("Transition", "TransitionEnd")
    }
        , yc = {}
        , zs = {};
    Fe && (zs = document.createElement("div").style,
        "AnimationEvent" in window || (delete En.animationend.animation,
            delete En.animationiteration.animation,
            delete En.animationstart.animation),
        "TransitionEvent" in window || delete En.transitionend.transition);
    function Zl(t) {
        if (yc[t])
            return yc[t];
        if (!En[t])
            return t;
        var e = En[t], l;
        for (l in e)
            if (e.hasOwnProperty(l) && l in zs)
                return yc[t] = e[l];
        return t
    }
    var _s = Zl("animationend")
        , xs = Zl("animationiteration")
        , Cs = Zl("animationstart")
        , cp = Zl("transitionrun")
        , fp = Zl("transitionstart")
        , rp = Zl("transitioncancel")
        , Ds = Zl("transitionend")
        , Us = new Map
        , pc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    pc.push("scrollEnd");
    function Be(t, e) {
        Us.set(t, e),
            Xl(e, [t])
    }
    var bu = typeof reportError == "function" ? reportError : function (t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(e))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    }
        , ze = []
        , Tn = 0
        , vc = 0;
    function Eu() {
        for (var t = Tn, e = vc = Tn = 0; e < t;) {
            var l = ze[e];
            ze[e++] = null;
            var n = ze[e];
            ze[e++] = null;
            var a = ze[e];
            ze[e++] = null;
            var i = ze[e];
            if (ze[e++] = null,
                n !== null && a !== null) {
                var s = n.pending;
                s === null ? a.next = a : (a.next = s.next,
                    s.next = a),
                    n.pending = a
            }
            i !== 0 && Ms(l, a, i)
        }
    }
    function Tu(t, e, l, n) {
        ze[Tn++] = t,
            ze[Tn++] = e,
            ze[Tn++] = l,
            ze[Tn++] = n,
            vc |= n,
            t.lanes |= n,
            t = t.alternate,
            t !== null && (t.lanes |= n)
    }
    function gc(t, e, l, n) {
        return Tu(t, e, l, n),
            Ru(t)
    }
    function Kl(t, e) {
        return Tu(t, null, null, e),
            Ru(t)
    }
    function Ms(t, e, l) {
        t.lanes |= l;
        var n = t.alternate;
        n !== null && (n.lanes |= l);
        for (var a = !1, i = t.return; i !== null;)
            i.childLanes |= l,
                n = i.alternate,
                n !== null && (n.childLanes |= l),
                i.tag === 22 && (t = i.stateNode,
                    t === null || t._visibility & 1 || (a = !0)),
                t = i,
                i = i.return;
        return t.tag === 3 ? (i = t.stateNode,
            a && e !== null && (a = 31 - pe(l),
                t = i.hiddenUpdates,
                n = t[a],
                n === null ? t[a] = [e] : n.push(e),
                e.lane = l | 536870912),
            i) : null
    }
    function Ru(t) {
        if (50 < Ha)
            throw Ha = 0,
            xf = null,
            Error(f(185));
        for (var e = t.return; e !== null;)
            t = e,
                e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var Rn = {};
    function sp(t, e, l, n) {
        this.tag = t,
            this.key = l,
            this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
            this.index = 0,
            this.refCleanup = this.ref = null,
            this.pendingProps = e,
            this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
            this.mode = n,
            this.subtreeFlags = this.flags = 0,
            this.deletions = null,
            this.childLanes = this.lanes = 0,
            this.alternate = null
    }
    function ge(t, e, l, n) {
        return new sp(t, e, l, n)
    }
    function Sc(t) {
        return t = t.prototype,
            !(!t || !t.isReactComponent)
    }
    function $e(t, e) {
        var l = t.alternate;
        return l === null ? (l = ge(t.tag, e, t.key, t.mode),
            l.elementType = t.elementType,
            l.type = t.type,
            l.stateNode = t.stateNode,
            l.alternate = t,
            t.alternate = l) : (l.pendingProps = e,
                l.type = t.type,
                l.flags = 0,
                l.subtreeFlags = 0,
                l.deletions = null),
            l.flags = t.flags & 65011712,
            l.childLanes = t.childLanes,
            l.lanes = t.lanes,
            l.child = t.child,
            l.memoizedProps = t.memoizedProps,
            l.memoizedState = t.memoizedState,
            l.updateQueue = t.updateQueue,
            e = t.dependencies,
            l.dependencies = e === null ? null : {
                lanes: e.lanes,
                firstContext: e.firstContext
            },
            l.sibling = t.sibling,
            l.index = t.index,
            l.ref = t.ref,
            l.refCleanup = t.refCleanup,
            l
    }
    function Ns(t, e) {
        t.flags &= 65011714;
        var l = t.alternate;
        return l === null ? (t.childLanes = 0,
            t.lanes = e,
            t.child = null,
            t.subtreeFlags = 0,
            t.memoizedProps = null,
            t.memoizedState = null,
            t.updateQueue = null,
            t.dependencies = null,
            t.stateNode = null) : (t.childLanes = l.childLanes,
                t.lanes = l.lanes,
                t.child = l.child,
                t.subtreeFlags = 0,
                t.deletions = null,
                t.memoizedProps = l.memoizedProps,
                t.memoizedState = l.memoizedState,
                t.updateQueue = l.updateQueue,
                t.type = l.type,
                e = l.dependencies,
                t.dependencies = e === null ? null : {
                    lanes: e.lanes,
                    firstContext: e.firstContext
                }),
            t
    }
    function Au(t, e, l, n, a, i) {
        var s = 0;
        if (n = t,
            typeof t == "function")
            Sc(t) && (s = 1);
        else if (typeof t == "string")
            s = y0(t, l, Z.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else
            t: switch (t) {
                case Ut:
                    return t = ge(31, l, e, a),
                        t.elementType = Ut,
                        t.lanes = i,
                        t;
                case L:
                    return Jl(l.children, a, i, e);
                case H:
                    s = 8,
                        a |= 24;
                    break;
                case Y:
                    return t = ge(12, l, e, a | 2),
                        t.elementType = Y,
                        t.lanes = i,
                        t;
                case ut:
                    return t = ge(13, l, e, a),
                        t.elementType = ut,
                        t.lanes = i,
                        t;
                case pt:
                    return t = ge(19, l, e, a),
                        t.elementType = pt,
                        t.lanes = i,
                        t;
                default:
                    if (typeof t == "object" && t !== null)
                        switch (t.$$typeof) {
                            case K:
                                s = 10;
                                break t;
                            case V:
                                s = 9;
                                break t;
                            case at:
                                s = 11;
                                break t;
                            case k:
                                s = 14;
                                break t;
                            case Ot:
                                s = 16,
                                    n = null;
                                break t
                        }
                    s = 29,
                        l = Error(f(130, t === null ? "null" : typeof t, "")),
                        n = null
            }
        return e = ge(s, l, e, a),
            e.elementType = t,
            e.type = n,
            e.lanes = i,
            e
    }
    function Jl(t, e, l, n) {
        return t = ge(7, t, n, e),
            t.lanes = l,
            t
    }
    function bc(t, e, l) {
        return t = ge(6, t, null, e),
            t.lanes = l,
            t
    }
    function js(t) {
        var e = ge(18, null, null, 0);
        return e.stateNode = t,
            e
    }
    function Ec(t, e, l) {
        return e = ge(4, t.children !== null ? t.children : [], t.key, e),
            e.lanes = l,
            e.stateNode = {
                containerInfo: t.containerInfo,
                pendingChildren: null,
                implementation: t.implementation
            },
            e
    }
    var Hs = new WeakMap;
    function _e(t, e) {
        if (typeof t == "object" && t !== null) {
            var l = Hs.get(t);
            return l !== void 0 ? l : (e = {
                value: t,
                source: e,
                stack: jr(e)
            },
                Hs.set(t, e),
                e)
        }
        return {
            value: t,
            source: e,
            stack: jr(e)
        }
    }
    var An = []
        , On = 0
        , Ou = null
        , ma = 0
        , xe = []
        , Ce = 0
        , gl = null
        , Ge = 1
        , Xe = "";
    function ke(t, e) {
        An[On++] = ma,
            An[On++] = Ou,
            Ou = t,
            ma = e
    }
    function Bs(t, e, l) {
        xe[Ce++] = Ge,
            xe[Ce++] = Xe,
            xe[Ce++] = gl,
            gl = t;
        var n = Ge;
        t = Xe;
        var a = 32 - pe(n) - 1;
        n &= ~(1 << a),
            l += 1;
        var i = 32 - pe(e) + a;
        if (30 < i) {
            var s = a - a % 5;
            i = (n & (1 << s) - 1).toString(32),
                n >>= s,
                a -= s,
                Ge = 1 << 32 - pe(e) + a | l << a | n,
                Xe = i + t
        } else
            Ge = 1 << i | l << a | n,
                Xe = t
    }
    function Tc(t) {
        t.return !== null && (ke(t, 1),
            Bs(t, 1, 0))
    }
    function Rc(t) {
        for (; t === Ou;)
            Ou = An[--On],
                An[On] = null,
                ma = An[--On],
                An[On] = null;
        for (; t === gl;)
            gl = xe[--Ce],
                xe[Ce] = null,
                Xe = xe[--Ce],
                xe[Ce] = null,
                Ge = xe[--Ce],
                xe[Ce] = null
    }
    function ws(t, e) {
        xe[Ce++] = Ge,
            xe[Ce++] = Xe,
            xe[Ce++] = gl,
            Ge = e.id,
            Xe = e.overflow,
            gl = t
    }
    var Jt = null
        , zt = null
        , ot = !1
        , Sl = null
        , De = !1
        , Ac = Error(f(519));
    function bl(t) {
        var e = Error(f(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw ya(_e(e, t)),
        Ac
    }
    function qs(t) {
        var e = t.stateNode
            , l = t.type
            , n = t.memoizedProps;
        switch (e[Kt] = t,
        e[ne] = n,
        l) {
            case "dialog":
                ft("cancel", e),
                    ft("close", e);
                break;
            case "iframe":
            case "object":
            case "embed":
                ft("load", e);
                break;
            case "video":
            case "audio":
                for (l = 0; l < wa.length; l++)
                    ft(wa[l], e);
                break;
            case "source":
                ft("error", e);
                break;
            case "img":
            case "image":
            case "link":
                ft("error", e),
                    ft("load", e);
                break;
            case "details":
                ft("toggle", e);
                break;
            case "input":
                ft("invalid", e),
                    Wr(e, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
                break;
            case "select":
                ft("invalid", e);
                break;
            case "textarea":
                ft("invalid", e),
                    Ir(e, n.value, n.defaultValue, n.children)
        }
        l = n.children,
            typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || lh(e.textContent, l) ? (n.popover != null && (ft("beforetoggle", e),
                ft("toggle", e)),
                n.onScroll != null && ft("scroll", e),
                n.onScrollEnd != null && ft("scrollend", e),
                n.onClick != null && (e.onclick = Je),
                e = !0) : e = !1,
            e || bl(t, !0)
    }
    function Ls(t) {
        for (Jt = t.return; Jt;)
            switch (Jt.tag) {
                case 5:
                case 31:
                case 13:
                    De = !1;
                    return;
                case 27:
                case 3:
                    De = !0;
                    return;
                default:
                    Jt = Jt.return
            }
    }
    function zn(t) {
        if (t !== Jt)
            return !1;
        if (!ot)
            return Ls(t),
                ot = !0,
                !1;
        var e = t.tag, l;
        if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type,
            l = !(l !== "form" && l !== "button") || Qf(t.type, t.memoizedProps)),
            l = !l),
            l && zt && bl(t),
            Ls(t),
            e === 13) {
            if (t = t.memoizedState,
                t = t !== null ? t.dehydrated : null,
                !t)
                throw Error(f(317));
            zt = oh(t)
        } else if (e === 31) {
            if (t = t.memoizedState,
                t = t !== null ? t.dehydrated : null,
                !t)
                throw Error(f(317));
            zt = oh(t)
        } else
            e === 27 ? (e = zt,
                jl(t.type) ? (t = Ff,
                    Ff = null,
                    zt = t) : zt = e) : zt = Jt ? Me(t.stateNode.nextSibling) : null;
        return !0
    }
    function Fl() {
        zt = Jt = null,
            ot = !1
    }
    function Oc() {
        var t = Sl;
        return t !== null && (fe === null ? fe = t : fe.push.apply(fe, t),
            Sl = null),
            t
    }
    function ya(t) {
        Sl === null ? Sl = [t] : Sl.push(t)
    }
    var zc = S(null)
        , $l = null
        , We = null;
    function El(t, e, l) {
        X(zc, e._currentValue),
            e._currentValue = l
    }
    function Pe(t) {
        t._currentValue = zc.current,
            j(zc)
    }
    function _c(t, e, l) {
        for (; t !== null;) {
            var n = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e,
                n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
                t === l)
                break;
            t = t.return
        }
    }
    function xc(t, e, l, n) {
        var a = t.child;
        for (a !== null && (a.return = t); a !== null;) {
            var i = a.dependencies;
            if (i !== null) {
                var s = a.child;
                i = i.firstContext;
                t: for (; i !== null;) {
                    var h = i;
                    i = a;
                    for (var v = 0; v < e.length; v++)
                        if (h.context === e[v]) {
                            i.lanes |= l,
                                h = i.alternate,
                                h !== null && (h.lanes |= l),
                                _c(i.return, l, t),
                                n || (s = null);
                            break t
                        }
                    i = h.next
                }
            } else if (a.tag === 18) {
                if (s = a.return,
                    s === null)
                    throw Error(f(341));
                s.lanes |= l,
                    i = s.alternate,
                    i !== null && (i.lanes |= l),
                    _c(s, l, t),
                    s = null
            } else
                s = a.child;
            if (s !== null)
                s.return = a;
            else
                for (s = a; s !== null;) {
                    if (s === t) {
                        s = null;
                        break
                    }
                    if (a = s.sibling,
                        a !== null) {
                        a.return = s.return,
                            s = a;
                        break
                    }
                    s = s.return
                }
            a = s
        }
    }
    function _n(t, e, l, n) {
        t = null;
        for (var a = e, i = !1; a !== null;) {
            if (!i) {
                if ((a.flags & 524288) !== 0)
                    i = !0;
                else if ((a.flags & 262144) !== 0)
                    break
            }
            if (a.tag === 10) {
                var s = a.alternate;
                if (s === null)
                    throw Error(f(387));
                if (s = s.memoizedProps,
                    s !== null) {
                    var h = a.type;
                    ve(a.pendingProps.value, s.value) || (t !== null ? t.push(h) : t = [h])
                }
            } else if (a === vt.current) {
                if (s = a.alternate,
                    s === null)
                    throw Error(f(387));
                s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(Xa) : t = [Xa])
            }
            a = a.return
        }
        t !== null && xc(e, t, l, n),
            e.flags |= 262144
    }
    function zu(t) {
        for (t = t.firstContext; t !== null;) {
            if (!ve(t.context._currentValue, t.memoizedValue))
                return !0;
            t = t.next
        }
        return !1
    }
    function kl(t) {
        $l = t,
            We = null,
            t = t.dependencies,
            t !== null && (t.firstContext = null)
    }
    function Ft(t) {
        return Ys($l, t)
    }
    function _u(t, e) {
        return $l === null && kl(t),
            Ys(t, e)
    }
    function Ys(t, e) {
        var l = e._currentValue;
        if (e = {
            context: e,
            memoizedValue: l,
            next: null
        },
            We === null) {
            if (t === null)
                throw Error(f(308));
            We = e,
                t.dependencies = {
                    lanes: 0,
                    firstContext: e
                },
                t.flags |= 524288
        } else
            We = We.next = e;
        return l
    }
    var op = typeof AbortController < "u" ? AbortController : function () {
        var t = []
            , e = this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                    t.push(n)
                }
            };
        this.abort = function () {
            e.aborted = !0,
                t.forEach(function (l) {
                    return l()
                })
        }
    }
        , dp = u.unstable_scheduleCallback
        , hp = u.unstable_NormalPriority
        , wt = {
            $$typeof: K,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };
    function Cc() {
        return {
            controller: new op,
            data: new Map,
            refCount: 0
        }
    }
    function pa(t) {
        t.refCount--,
            t.refCount === 0 && dp(hp, function () {
                t.controller.abort()
            })
    }
    var va = null
        , Dc = 0
        , xn = 0
        , Cn = null;
    function mp(t, e) {
        if (va === null) {
            var l = va = [];
            Dc = 0,
                xn = jf(),
                Cn = {
                    status: "pending",
                    value: void 0,
                    then: function (n) {
                        l.push(n)
                    }
                }
        }
        return Dc++,
            e.then(Gs, Gs),
            e
    }
    function Gs() {
        if (--Dc === 0 && va !== null) {
            Cn !== null && (Cn.status = "fulfilled");
            var t = va;
            va = null,
                xn = 0,
                Cn = null;
            for (var e = 0; e < t.length; e++)
                (0,
                    t[e])()
        }
    }
    function yp(t, e) {
        var l = []
            , n = {
                status: "pending",
                value: null,
                reason: null,
                then: function (a) {
                    l.push(a)
                }
            };
        return t.then(function () {
            n.status = "fulfilled",
                n.value = e;
            for (var a = 0; a < l.length; a++)
                (0,
                    l[a])(e)
        }, function (a) {
            for (n.status = "rejected",
                n.reason = a,
                a = 0; a < l.length; a++)
                (0,
                    l[a])(void 0)
        }),
            n
    }
    var Xs = U.S;
    U.S = function (t, e) {
        zd = me(),
            typeof e == "object" && e !== null && typeof e.then == "function" && mp(t, e),
            Xs !== null && Xs(t, e)
    }
        ;
    var Wl = S(null);
    function Uc() {
        var t = Wl.current;
        return t !== null ? t : At.pooledCache
    }
    function xu(t, e) {
        e === null ? X(Wl, Wl.current) : X(Wl, e.pool)
    }
    function Qs() {
        var t = Uc();
        return t === null ? null : {
            parent: wt._currentValue,
            pool: t
        }
    }
    var Dn = Error(f(460))
        , Mc = Error(f(474))
        , Cu = Error(f(542))
        , Du = {
            then: function () { }
        };
    function Vs(t) {
        return t = t.status,
            t === "fulfilled" || t === "rejected"
    }
    function Zs(t, e, l) {
        switch (l = t[l],
        l === void 0 ? t.push(e) : l !== e && (e.then(Je, Je),
            e = l),
        e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason,
                Js(t),
                t;
            default:
                if (typeof e.status == "string")
                    e.then(Je, Je);
                else {
                    if (t = At,
                        t !== null && 100 < t.shellSuspendCounter)
                        throw Error(f(482));
                    t = e,
                        t.status = "pending",
                        t.then(function (n) {
                            if (e.status === "pending") {
                                var a = e;
                                a.status = "fulfilled",
                                    a.value = n
                            }
                        }, function (n) {
                            if (e.status === "pending") {
                                var a = e;
                                a.status = "rejected",
                                    a.reason = n
                            }
                        })
                }
                switch (e.status) {
                    case "fulfilled":
                        return e.value;
                    case "rejected":
                        throw t = e.reason,
                        Js(t),
                        t
                }
                throw Il = e,
                Dn
        }
    }
    function Pl(t) {
        try {
            var e = t._init;
            return e(t._payload)
        } catch (l) {
            throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Il = l,
                Dn) : l
        }
    }
    var Il = null;
    function Ks() {
        if (Il === null)
            throw Error(f(459));
        var t = Il;
        return Il = null,
            t
    }
    function Js(t) {
        if (t === Dn || t === Cu)
            throw Error(f(483))
    }
    var Un = null
        , ga = 0;
    function Uu(t) {
        var e = ga;
        return ga += 1,
            Un === null && (Un = []),
            Zs(Un, t, e)
    }
    function Sa(t, e) {
        e = e.props.ref,
            t.ref = e !== void 0 ? e : null
    }
    function Mu(t, e) {
        throw e.$$typeof === q ? Error(f(525)) : (t = Object.prototype.toString.call(e),
            Error(f(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }
    function Fs(t) {
        function e(R, E) {
            if (t) {
                var A = R.deletions;
                A === null ? (R.deletions = [E],
                    R.flags |= 16) : A.push(E)
            }
        }
        function l(R, E) {
            if (!t)
                return null;
            for (; E !== null;)
                e(R, E),
                    E = E.sibling;
            return null
        }
        function n(R) {
            for (var E = new Map; R !== null;)
                R.key !== null ? E.set(R.key, R) : E.set(R.index, R),
                    R = R.sibling;
            return E
        }
        function a(R, E) {
            return R = $e(R, E),
                R.index = 0,
                R.sibling = null,
                R
        }
        function i(R, E, A) {
            return R.index = A,
                t ? (A = R.alternate,
                    A !== null ? (A = A.index,
                        A < E ? (R.flags |= 67108866,
                            E) : A) : (R.flags |= 67108866,
                                E)) : (R.flags |= 1048576,
                                    E)
        }
        function s(R) {
            return t && R.alternate === null && (R.flags |= 67108866),
                R
        }
        function h(R, E, A, N) {
            return E === null || E.tag !== 6 ? (E = bc(A, R.mode, N),
                E.return = R,
                E) : (E = a(E, A),
                    E.return = R,
                    E)
        }
        function v(R, E, A, N) {
            var W = A.type;
            return W === L ? M(R, E, A.props.children, N, A.key) : E !== null && (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === Ot && Pl(W) === E.type) ? (E = a(E, A.props),
                Sa(E, A),
                E.return = R,
                E) : (E = Au(A.type, A.key, A.props, null, R.mode, N),
                    Sa(E, A),
                    E.return = R,
                    E)
        }
        function O(R, E, A, N) {
            return E === null || E.tag !== 4 || E.stateNode.containerInfo !== A.containerInfo || E.stateNode.implementation !== A.implementation ? (E = Ec(A, R.mode, N),
                E.return = R,
                E) : (E = a(E, A.children || []),
                    E.return = R,
                    E)
        }
        function M(R, E, A, N, W) {
            return E === null || E.tag !== 7 ? (E = Jl(A, R.mode, N, W),
                E.return = R,
                E) : (E = a(E, A),
                    E.return = R,
                    E)
        }
        function B(R, E, A) {
            if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
                return E = bc("" + E, R.mode, A),
                    E.return = R,
                    E;
            if (typeof E == "object" && E !== null) {
                switch (E.$$typeof) {
                    case Q:
                        return A = Au(E.type, E.key, E.props, null, R.mode, A),
                            Sa(A, E),
                            A.return = R,
                            A;
                    case x:
                        return E = Ec(E, R.mode, A),
                            E.return = R,
                            E;
                    case Ot:
                        return E = Pl(E),
                            B(R, E, A)
                }
                if (le(E) || Gt(E))
                    return E = Jl(E, R.mode, A, null),
                        E.return = R,
                        E;
                if (typeof E.then == "function")
                    return B(R, Uu(E), A);
                if (E.$$typeof === K)
                    return B(R, _u(R, E), A);
                Mu(R, E)
            }
            return null
        }
        function z(R, E, A, N) {
            var W = E !== null ? E.key : null;
            if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
                return W !== null ? null : h(R, E, "" + A, N);
            if (typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                    case Q:
                        return A.key === W ? v(R, E, A, N) : null;
                    case x:
                        return A.key === W ? O(R, E, A, N) : null;
                    case Ot:
                        return A = Pl(A),
                            z(R, E, A, N)
                }
                if (le(A) || Gt(A))
                    return W !== null ? null : M(R, E, A, N, null);
                if (typeof A.then == "function")
                    return z(R, E, Uu(A), N);
                if (A.$$typeof === K)
                    return z(R, E, _u(R, A), N);
                Mu(R, A)
            }
            return null
        }
        function C(R, E, A, N, W) {
            if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
                return R = R.get(A) || null,
                    h(E, R, "" + N, W);
            if (typeof N == "object" && N !== null) {
                switch (N.$$typeof) {
                    case Q:
                        return R = R.get(N.key === null ? A : N.key) || null,
                            v(E, R, N, W);
                    case x:
                        return R = R.get(N.key === null ? A : N.key) || null,
                            O(E, R, N, W);
                    case Ot:
                        return N = Pl(N),
                            C(R, E, A, N, W)
                }
                if (le(N) || Gt(N))
                    return R = R.get(A) || null,
                        M(E, R, N, W, null);
                if (typeof N.then == "function")
                    return C(R, E, A, Uu(N), W);
                if (N.$$typeof === K)
                    return C(R, E, A, _u(E, N), W);
                Mu(E, N)
            }
            return null
        }
        function J(R, E, A, N) {
            for (var W = null, dt = null, F = E, nt = E = 0, st = null; F !== null && nt < A.length; nt++) {
                F.index > nt ? (st = F,
                    F = null) : st = F.sibling;
                var ht = z(R, F, A[nt], N);
                if (ht === null) {
                    F === null && (F = st);
                    break
                }
                t && F && ht.alternate === null && e(R, F),
                    E = i(ht, E, nt),
                    dt === null ? W = ht : dt.sibling = ht,
                    dt = ht,
                    F = st
            }
            if (nt === A.length)
                return l(R, F),
                    ot && ke(R, nt),
                    W;
            if (F === null) {
                for (; nt < A.length; nt++)
                    F = B(R, A[nt], N),
                        F !== null && (E = i(F, E, nt),
                            dt === null ? W = F : dt.sibling = F,
                            dt = F);
                return ot && ke(R, nt),
                    W
            }
            for (F = n(F); nt < A.length; nt++)
                st = C(F, R, nt, A[nt], N),
                    st !== null && (t && st.alternate !== null && F.delete(st.key === null ? nt : st.key),
                        E = i(st, E, nt),
                        dt === null ? W = st : dt.sibling = st,
                        dt = st);
            return t && F.forEach(function (Ll) {
                return e(R, Ll)
            }),
                ot && ke(R, nt),
                W
        }
        function P(R, E, A, N) {
            if (A == null)
                throw Error(f(151));
            for (var W = null, dt = null, F = E, nt = E = 0, st = null, ht = A.next(); F !== null && !ht.done; nt++,
                ht = A.next()) {
                F.index > nt ? (st = F,
                    F = null) : st = F.sibling;
                var Ll = z(R, F, ht.value, N);
                if (Ll === null) {
                    F === null && (F = st);
                    break
                }
                t && F && Ll.alternate === null && e(R, F),
                    E = i(Ll, E, nt),
                    dt === null ? W = Ll : dt.sibling = Ll,
                    dt = Ll,
                    F = st
            }
            if (ht.done)
                return l(R, F),
                    ot && ke(R, nt),
                    W;
            if (F === null) {
                for (; !ht.done; nt++,
                    ht = A.next())
                    ht = B(R, ht.value, N),
                        ht !== null && (E = i(ht, E, nt),
                            dt === null ? W = ht : dt.sibling = ht,
                            dt = ht);
                return ot && ke(R, nt),
                    W
            }
            for (F = n(F); !ht.done; nt++,
                ht = A.next())
                ht = C(F, R, nt, ht.value, N),
                    ht !== null && (t && ht.alternate !== null && F.delete(ht.key === null ? nt : ht.key),
                        E = i(ht, E, nt),
                        dt === null ? W = ht : dt.sibling = ht,
                        dt = ht);
            return t && F.forEach(function (z0) {
                return e(R, z0)
            }),
                ot && ke(R, nt),
                W
        }
        function Rt(R, E, A, N) {
            if (typeof A == "object" && A !== null && A.type === L && A.key === null && (A = A.props.children),
                typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                    case Q:
                        t: {
                            for (var W = A.key; E !== null;) {
                                if (E.key === W) {
                                    if (W = A.type,
                                        W === L) {
                                        if (E.tag === 7) {
                                            l(R, E.sibling),
                                                N = a(E, A.props.children),
                                                N.return = R,
                                                R = N;
                                            break t
                                        }
                                    } else if (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === Ot && Pl(W) === E.type) {
                                        l(R, E.sibling),
                                            N = a(E, A.props),
                                            Sa(N, A),
                                            N.return = R,
                                            R = N;
                                        break t
                                    }
                                    l(R, E);
                                    break
                                } else
                                    e(R, E);
                                E = E.sibling
                            }
                            A.type === L ? (N = Jl(A.props.children, R.mode, N, A.key),
                                N.return = R,
                                R = N) : (N = Au(A.type, A.key, A.props, null, R.mode, N),
                                    Sa(N, A),
                                    N.return = R,
                                    R = N)
                        }
                        return s(R);
                    case x:
                        t: {
                            for (W = A.key; E !== null;) {
                                if (E.key === W)
                                    if (E.tag === 4 && E.stateNode.containerInfo === A.containerInfo && E.stateNode.implementation === A.implementation) {
                                        l(R, E.sibling),
                                            N = a(E, A.children || []),
                                            N.return = R,
                                            R = N;
                                        break t
                                    } else {
                                        l(R, E);
                                        break
                                    }
                                else
                                    e(R, E);
                                E = E.sibling
                            }
                            N = Ec(A, R.mode, N),
                                N.return = R,
                                R = N
                        }
                        return s(R);
                    case Ot:
                        return A = Pl(A),
                            Rt(R, E, A, N)
                }
                if (le(A))
                    return J(R, E, A, N);
                if (Gt(A)) {
                    if (W = Gt(A),
                        typeof W != "function")
                        throw Error(f(150));
                    return A = W.call(A),
                        P(R, E, A, N)
                }
                if (typeof A.then == "function")
                    return Rt(R, E, Uu(A), N);
                if (A.$$typeof === K)
                    return Rt(R, E, _u(R, A), N);
                Mu(R, A)
            }
            return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A,
                E !== null && E.tag === 6 ? (l(R, E.sibling),
                    N = a(E, A),
                    N.return = R,
                    R = N) : (l(R, E),
                        N = bc(A, R.mode, N),
                        N.return = R,
                        R = N),
                s(R)) : l(R, E)
        }
        return function (R, E, A, N) {
            try {
                ga = 0;
                var W = Rt(R, E, A, N);
                return Un = null,
                    W
            } catch (F) {
                if (F === Dn || F === Cu)
                    throw F;
                var dt = ge(29, F, null, R.mode);
                return dt.lanes = N,
                    dt.return = R,
                    dt
            }
        }
    }
    var tn = Fs(!0)
        , $s = Fs(!1)
        , Tl = !1;
    function Nc(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function jc(t, e) {
        t = t.updateQueue,
            e.updateQueue === t && (e.updateQueue = {
                baseState: t.baseState,
                firstBaseUpdate: t.firstBaseUpdate,
                lastBaseUpdate: t.lastBaseUpdate,
                shared: t.shared,
                callbacks: null
            })
    }
    function Rl(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function Al(t, e, l) {
        var n = t.updateQueue;
        if (n === null)
            return null;
        if (n = n.shared,
            (yt & 2) !== 0) {
            var a = n.pending;
            return a === null ? e.next = e : (e.next = a.next,
                a.next = e),
                n.pending = e,
                e = Ru(t),
                Ms(t, null, l),
                e
        }
        return Tu(t, n, e, l),
            Ru(t)
    }
    function ba(t, e, l) {
        if (e = e.updateQueue,
            e !== null && (e = e.shared,
                (l & 4194048) !== 0)) {
            var n = e.lanes;
            n &= t.pendingLanes,
                l |= n,
                e.lanes = l,
                Yr(t, l)
        }
    }
    function Hc(t, e) {
        var l = t.updateQueue
            , n = t.alternate;
        if (n !== null && (n = n.updateQueue,
            l === n)) {
            var a = null
                , i = null;
            if (l = l.firstBaseUpdate,
                l !== null) {
                do {
                    var s = {
                        lane: l.lane,
                        tag: l.tag,
                        payload: l.payload,
                        callback: null,
                        next: null
                    };
                    i === null ? a = i = s : i = i.next = s,
                        l = l.next
                } while (l !== null);
                i === null ? a = i = e : i = i.next = e
            } else
                a = i = e;
            l = {
                baseState: n.baseState,
                firstBaseUpdate: a,
                lastBaseUpdate: i,
                shared: n.shared,
                callbacks: n.callbacks
            },
                t.updateQueue = l;
            return
        }
        t = l.lastBaseUpdate,
            t === null ? l.firstBaseUpdate = e : t.next = e,
            l.lastBaseUpdate = e
    }
    var Bc = !1;
    function Ea() {
        if (Bc) {
            var t = Cn;
            if (t !== null)
                throw t
        }
    }
    function Ta(t, e, l, n) {
        Bc = !1;
        var a = t.updateQueue;
        Tl = !1;
        var i = a.firstBaseUpdate
            , s = a.lastBaseUpdate
            , h = a.shared.pending;
        if (h !== null) {
            a.shared.pending = null;
            var v = h
                , O = v.next;
            v.next = null,
                s === null ? i = O : s.next = O,
                s = v;
            var M = t.alternate;
            M !== null && (M = M.updateQueue,
                h = M.lastBaseUpdate,
                h !== s && (h === null ? M.firstBaseUpdate = O : h.next = O,
                    M.lastBaseUpdate = v))
        }
        if (i !== null) {
            var B = a.baseState;
            s = 0,
                M = O = v = null,
                h = i;
            do {
                var z = h.lane & -536870913
                    , C = z !== h.lane;
                if (C ? (rt & z) === z : (n & z) === z) {
                    z !== 0 && z === xn && (Bc = !0),
                        M !== null && (M = M.next = {
                            lane: 0,
                            tag: h.tag,
                            payload: h.payload,
                            callback: null,
                            next: null
                        });
                    t: {
                        var J = t
                            , P = h;
                        z = e;
                        var Rt = l;
                        switch (P.tag) {
                            case 1:
                                if (J = P.payload,
                                    typeof J == "function") {
                                    B = J.call(Rt, B, z);
                                    break t
                                }
                                B = J;
                                break t;
                            case 3:
                                J.flags = J.flags & -65537 | 128;
                            case 0:
                                if (J = P.payload,
                                    z = typeof J == "function" ? J.call(Rt, B, z) : J,
                                    z == null)
                                    break t;
                                B = T({}, B, z);
                                break t;
                            case 2:
                                Tl = !0
                        }
                    }
                    z = h.callback,
                        z !== null && (t.flags |= 64,
                            C && (t.flags |= 8192),
                            C = a.callbacks,
                            C === null ? a.callbacks = [z] : C.push(z))
                } else
                    C = {
                        lane: z,
                        tag: h.tag,
                        payload: h.payload,
                        callback: h.callback,
                        next: null
                    },
                        M === null ? (O = M = C,
                            v = B) : M = M.next = C,
                        s |= z;
                if (h = h.next,
                    h === null) {
                    if (h = a.shared.pending,
                        h === null)
                        break;
                    C = h,
                        h = C.next,
                        C.next = null,
                        a.lastBaseUpdate = C,
                        a.shared.pending = null
                }
            } while (!0);
            M === null && (v = B),
                a.baseState = v,
                a.firstBaseUpdate = O,
                a.lastBaseUpdate = M,
                i === null && (a.shared.lanes = 0),
                Cl |= s,
                t.lanes = s,
                t.memoizedState = B
        }
    }
    function ks(t, e) {
        if (typeof t != "function")
            throw Error(f(191, t));
        t.call(e)
    }
    function Ws(t, e) {
        var l = t.callbacks;
        if (l !== null)
            for (t.callbacks = null,
                t = 0; t < l.length; t++)
                ks(l[t], e)
    }
    var Mn = S(null)
        , Nu = S(0);
    function Ps(t, e) {
        t = cl,
            X(Nu, t),
            X(Mn, e),
            cl = t | e.baseLanes
    }
    function wc() {
        X(Nu, cl),
            X(Mn, Mn.current)
    }
    function qc() {
        cl = Nu.current,
            j(Mn),
            j(Nu)
    }
    var Se = S(null)
        , Ue = null;
    function Ol(t) {
        var e = t.alternate;
        X(Ht, Ht.current & 1),
            X(Se, t),
            Ue === null && (e === null || Mn.current !== null || e.memoizedState !== null) && (Ue = t)
    }
    function Lc(t) {
        X(Ht, Ht.current),
            X(Se, t),
            Ue === null && (Ue = t)
    }
    function Is(t) {
        t.tag === 22 ? (X(Ht, Ht.current),
            X(Se, t),
            Ue === null && (Ue = t)) : zl()
    }
    function zl() {
        X(Ht, Ht.current),
            X(Se, Se.current)
    }
    function be(t) {
        j(Se),
            Ue === t && (Ue = null),
            j(Ht)
    }
    var Ht = S(0);
    function ju(t) {
        for (var e = t; e !== null;) {
            if (e.tag === 13) {
                var l = e.memoizedState;
                if (l !== null && (l = l.dehydrated,
                    l === null || Kf(l) || Jf(l)))
                    return e
            } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
                if ((e.flags & 128) !== 0)
                    return e
            } else if (e.child !== null) {
                e.child.return = e,
                    e = e.child;
                continue
            }
            if (e === t)
                break;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t)
                    return null;
                e = e.return
            }
            e.sibling.return = e.return,
                e = e.sibling
        }
        return null
    }
    var Ie = 0
        , et = null
        , Et = null
        , qt = null
        , Hu = !1
        , Nn = !1
        , en = !1
        , Bu = 0
        , Ra = 0
        , jn = null
        , pp = 0;
    function Mt() {
        throw Error(f(321))
    }
    function Yc(t, e) {
        if (e === null)
            return !1;
        for (var l = 0; l < e.length && l < t.length; l++)
            if (!ve(t[l], e[l]))
                return !1;
        return !0
    }
    function Gc(t, e, l, n, a, i) {
        return Ie = i,
            et = e,
            e.memoizedState = null,
            e.updateQueue = null,
            e.lanes = 0,
            U.H = t === null || t.memoizedState === null ? wo : lf,
            en = !1,
            i = l(n, a),
            en = !1,
            Nn && (i = eo(e, l, n, a)),
            to(t),
            i
    }
    function to(t) {
        U.H = za;
        var e = Et !== null && Et.next !== null;
        if (Ie = 0,
            qt = Et = et = null,
            Hu = !1,
            Ra = 0,
            jn = null,
            e)
            throw Error(f(300));
        t === null || Lt || (t = t.dependencies,
            t !== null && zu(t) && (Lt = !0))
    }
    function eo(t, e, l, n) {
        et = t;
        var a = 0;
        do {
            if (Nn && (jn = null),
                Ra = 0,
                Nn = !1,
                25 <= a)
                throw Error(f(301));
            if (a += 1,
                qt = Et = null,
                t.updateQueue != null) {
                var i = t.updateQueue;
                i.lastEffect = null,
                    i.events = null,
                    i.stores = null,
                    i.memoCache != null && (i.memoCache.index = 0)
            }
            U.H = qo,
                i = e(l, n)
        } while (Nn);
        return i
    }
    function vp() {
        var t = U.H
            , e = t.useState()[0];
        return e = typeof e.then == "function" ? Aa(e) : e,
            t = t.useState()[0],
            (Et !== null ? Et.memoizedState : null) !== t && (et.flags |= 1024),
            e
    }
    function Xc() {
        var t = Bu !== 0;
        return Bu = 0,
            t
    }
    function Qc(t, e, l) {
        e.updateQueue = t.updateQueue,
            e.flags &= -2053,
            t.lanes &= ~l
    }
    function Vc(t) {
        if (Hu) {
            for (t = t.memoizedState; t !== null;) {
                var e = t.queue;
                e !== null && (e.pending = null),
                    t = t.next
            }
            Hu = !1
        }
        Ie = 0,
            qt = Et = et = null,
            Nn = !1,
            Ra = Bu = 0,
            jn = null
    }
    function ee() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return qt === null ? et.memoizedState = qt = t : qt = qt.next = t,
            qt
    }
    function Bt() {
        if (Et === null) {
            var t = et.alternate;
            t = t !== null ? t.memoizedState : null
        } else
            t = Et.next;
        var e = qt === null ? et.memoizedState : qt.next;
        if (e !== null)
            qt = e,
                Et = t;
        else {
            if (t === null)
                throw et.alternate === null ? Error(f(467)) : Error(f(310));
            Et = t,
                t = {
                    memoizedState: Et.memoizedState,
                    baseState: Et.baseState,
                    baseQueue: Et.baseQueue,
                    queue: Et.queue,
                    next: null
                },
                qt === null ? et.memoizedState = qt = t : qt = qt.next = t
        }
        return qt
    }
    function wu() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function Aa(t) {
        var e = Ra;
        return Ra += 1,
            jn === null && (jn = []),
            t = Zs(jn, t, e),
            e = et,
            (qt === null ? e.memoizedState : qt.next) === null && (e = e.alternate,
                U.H = e === null || e.memoizedState === null ? wo : lf),
            t
    }
    function qu(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function")
                return Aa(t);
            if (t.$$typeof === K)
                return Ft(t)
        }
        throw Error(f(438, String(t)))
    }
    function Zc(t) {
        var e = null
            , l = et.updateQueue;
        if (l !== null && (e = l.memoCache),
            e == null) {
            var n = et.alternate;
            n !== null && (n = n.updateQueue,
                n !== null && (n = n.memoCache,
                    n != null && (e = {
                        data: n.data.map(function (a) {
                            return a.slice()
                        }),
                        index: 0
                    })))
        }
        if (e == null && (e = {
            data: [],
            index: 0
        }),
            l === null && (l = wu(),
                et.updateQueue = l),
            l.memoCache = e,
            l = e.data[e.index],
            l === void 0)
            for (l = e.data[e.index] = Array(t),
                n = 0; n < t; n++)
                l[n] = It;
        return e.index++,
            l
    }
    function tl(t, e) {
        return typeof e == "function" ? e(t) : e
    }
    function Lu(t) {
        var e = Bt();
        return Kc(e, Et, t)
    }
    function Kc(t, e, l) {
        var n = t.queue;
        if (n === null)
            throw Error(f(311));
        n.lastRenderedReducer = l;
        var a = t.baseQueue
            , i = n.pending;
        if (i !== null) {
            if (a !== null) {
                var s = a.next;
                a.next = i.next,
                    i.next = s
            }
            e.baseQueue = a = i,
                n.pending = null
        }
        if (i = t.baseState,
            a === null)
            t.memoizedState = i;
        else {
            e = a.next;
            var h = s = null
                , v = null
                , O = e
                , M = !1;
            do {
                var B = O.lane & -536870913;
                if (B !== O.lane ? (rt & B) === B : (Ie & B) === B) {
                    var z = O.revertLane;
                    if (z === 0)
                        v !== null && (v = v.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: O.action,
                            hasEagerState: O.hasEagerState,
                            eagerState: O.eagerState,
                            next: null
                        }),
                            B === xn && (M = !0);
                    else if ((Ie & z) === z) {
                        O = O.next,
                            z === xn && (M = !0);
                        continue
                    } else
                        B = {
                            lane: 0,
                            revertLane: O.revertLane,
                            gesture: null,
                            action: O.action,
                            hasEagerState: O.hasEagerState,
                            eagerState: O.eagerState,
                            next: null
                        },
                            v === null ? (h = v = B,
                                s = i) : v = v.next = B,
                            et.lanes |= z,
                            Cl |= z;
                    B = O.action,
                        en && l(i, B),
                        i = O.hasEagerState ? O.eagerState : l(i, B)
                } else
                    z = {
                        lane: B,
                        revertLane: O.revertLane,
                        gesture: O.gesture,
                        action: O.action,
                        hasEagerState: O.hasEagerState,
                        eagerState: O.eagerState,
                        next: null
                    },
                        v === null ? (h = v = z,
                            s = i) : v = v.next = z,
                        et.lanes |= B,
                        Cl |= B;
                O = O.next
            } while (O !== null && O !== e);
            if (v === null ? s = i : v.next = h,
                !ve(i, t.memoizedState) && (Lt = !0,
                    M && (l = Cn,
                        l !== null)))
                throw l;
            t.memoizedState = i,
                t.baseState = s,
                t.baseQueue = v,
                n.lastRenderedState = i
        }
        return a === null && (n.lanes = 0),
            [t.memoizedState, n.dispatch]
    }
    function Jc(t) {
        var e = Bt()
            , l = e.queue;
        if (l === null)
            throw Error(f(311));
        l.lastRenderedReducer = t;
        var n = l.dispatch
            , a = l.pending
            , i = e.memoizedState;
        if (a !== null) {
            l.pending = null;
            var s = a = a.next;
            do
                i = t(i, s.action),
                    s = s.next;
            while (s !== a);
            ve(i, e.memoizedState) || (Lt = !0),
                e.memoizedState = i,
                e.baseQueue === null && (e.baseState = i),
                l.lastRenderedState = i
        }
        return [i, n]
    }
    function lo(t, e, l) {
        var n = et
            , a = Bt()
            , i = ot;
        if (i) {
            if (l === void 0)
                throw Error(f(407));
            l = l()
        } else
            l = e();
        var s = !ve((Et || a).memoizedState, l);
        if (s && (a.memoizedState = l,
            Lt = !0),
            a = a.queue,
            kc(uo.bind(null, n, a, t), [t]),
            a.getSnapshot !== e || s || qt !== null && qt.memoizedState.tag & 1) {
            if (n.flags |= 2048,
                Hn(9, {
                    destroy: void 0
                }, ao.bind(null, n, a, l, e), null),
                At === null)
                throw Error(f(349));
            i || (Ie & 127) !== 0 || no(n, e, l)
        }
        return l
    }
    function no(t, e, l) {
        t.flags |= 16384,
            t = {
                getSnapshot: e,
                value: l
            },
            e = et.updateQueue,
            e === null ? (e = wu(),
                et.updateQueue = e,
                e.stores = [t]) : (l = e.stores,
                    l === null ? e.stores = [t] : l.push(t))
    }
    function ao(t, e, l, n) {
        e.value = l,
            e.getSnapshot = n,
            io(e) && co(t)
    }
    function uo(t, e, l) {
        return l(function () {
            io(e) && co(t)
        })
    }
    function io(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var l = e();
            return !ve(t, l)
        } catch {
            return !0
        }
    }
    function co(t) {
        var e = Kl(t, 2);
        e !== null && re(e, t, 2)
    }
    function Fc(t) {
        var e = ee();
        if (typeof t == "function") {
            var l = t;
            if (t = l(),
                en) {
                yl(!0);
                try {
                    l()
                } finally {
                    yl(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t,
            e.queue = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: tl,
                lastRenderedState: t
            },
            e
    }
    function fo(t, e, l, n) {
        return t.baseState = l,
            Kc(t, Et, typeof n == "function" ? n : tl)
    }
    function gp(t, e, l, n, a) {
        if (Xu(t))
            throw Error(f(485));
        if (t = e.action,
            t !== null) {
            var i = {
                payload: a,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function (s) {
                    i.listeners.push(s)
                }
            };
            U.T !== null ? l(!0) : i.isTransition = !1,
                n(i),
                l = e.pending,
                l === null ? (i.next = e.pending = i,
                    ro(e, i)) : (i.next = l.next,
                        e.pending = l.next = i)
        }
    }
    function ro(t, e) {
        var l = e.action
            , n = e.payload
            , a = t.state;
        if (e.isTransition) {
            var i = U.T
                , s = {};
            U.T = s;
            try {
                var h = l(a, n)
                    , v = U.S;
                v !== null && v(s, h),
                    so(t, e, h)
            } catch (O) {
                $c(t, e, O)
            } finally {
                i !== null && s.types !== null && (i.types = s.types),
                    U.T = i
            }
        } else
            try {
                i = l(a, n),
                    so(t, e, i)
            } catch (O) {
                $c(t, e, O)
            }
    }
    function so(t, e, l) {
        l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function (n) {
            oo(t, e, n)
        }, function (n) {
            return $c(t, e, n)
        }) : oo(t, e, l)
    }
    function oo(t, e, l) {
        e.status = "fulfilled",
            e.value = l,
            ho(e),
            t.state = l,
            e = t.pending,
            e !== null && (l = e.next,
                l === e ? t.pending = null : (l = l.next,
                    e.next = l,
                    ro(t, l)))
    }
    function $c(t, e, l) {
        var n = t.pending;
        if (t.pending = null,
            n !== null) {
            n = n.next;
            do
                e.status = "rejected",
                    e.reason = l,
                    ho(e),
                    e = e.next;
            while (e !== n)
        }
        t.action = null
    }
    function ho(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)
            (0,
                t[e])()
    }
    function mo(t, e) {
        return e
    }
    function yo(t, e) {
        if (ot) {
            var l = At.formState;
            if (l !== null) {
                t: {
                    var n = et;
                    if (ot) {
                        if (zt) {
                            e: {
                                for (var a = zt, i = De; a.nodeType !== 8;) {
                                    if (!i) {
                                        a = null;
                                        break e
                                    }
                                    if (a = Me(a.nextSibling),
                                        a === null) {
                                        a = null;
                                        break e
                                    }
                                }
                                i = a.data,
                                    a = i === "F!" || i === "F" ? a : null
                            }
                            if (a) {
                                zt = Me(a.nextSibling),
                                    n = a.data === "F!";
                                break t
                            }
                        }
                        bl(n)
                    }
                    n = !1
                }
                n && (e = l[0])
            }
        }
        return l = ee(),
            l.memoizedState = l.baseState = e,
            n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: mo,
                lastRenderedState: e
            },
            l.queue = n,
            l = jo.bind(null, et, n),
            n.dispatch = l,
            n = Fc(!1),
            i = ef.bind(null, et, !1, n.queue),
            n = ee(),
            a = {
                state: e,
                dispatch: null,
                action: t,
                pending: null
            },
            n.queue = a,
            l = gp.bind(null, et, a, i, l),
            a.dispatch = l,
            n.memoizedState = t,
            [e, l, !1]
    }
    function po(t) {
        var e = Bt();
        return vo(e, Et, t)
    }
    function vo(t, e, l) {
        if (e = Kc(t, e, mo)[0],
            t = Lu(tl)[0],
            typeof e == "object" && e !== null && typeof e.then == "function")
            try {
                var n = Aa(e)
            } catch (s) {
                throw s === Dn ? Cu : s
            }
        else
            n = e;
        e = Bt();
        var a = e.queue
            , i = a.dispatch;
        return l !== e.memoizedState && (et.flags |= 2048,
            Hn(9, {
                destroy: void 0
            }, Sp.bind(null, a, l), null)),
            [n, i, t]
    }
    function Sp(t, e) {
        t.action = e
    }
    function go(t) {
        var e = Bt()
            , l = Et;
        if (l !== null)
            return vo(e, l, t);
        Bt(),
            e = e.memoizedState,
            l = Bt();
        var n = l.queue.dispatch;
        return l.memoizedState = t,
            [e, n, !1]
    }
    function Hn(t, e, l, n) {
        return t = {
            tag: t,
            create: l,
            deps: n,
            inst: e,
            next: null
        },
            e = et.updateQueue,
            e === null && (e = wu(),
                et.updateQueue = e),
            l = e.lastEffect,
            l === null ? e.lastEffect = t.next = t : (n = l.next,
                l.next = t,
                t.next = n,
                e.lastEffect = t),
            t
    }
    function So() {
        return Bt().memoizedState
    }
    function Yu(t, e, l, n) {
        var a = ee();
        et.flags |= t,
            a.memoizedState = Hn(1 | e, {
                destroy: void 0
            }, l, n === void 0 ? null : n)
    }
    function Gu(t, e, l, n) {
        var a = Bt();
        n = n === void 0 ? null : n;
        var i = a.memoizedState.inst;
        Et !== null && n !== null && Yc(n, Et.memoizedState.deps) ? a.memoizedState = Hn(e, i, l, n) : (et.flags |= t,
            a.memoizedState = Hn(1 | e, i, l, n))
    }
    function bo(t, e) {
        Yu(8390656, 8, t, e)
    }
    function kc(t, e) {
        Gu(2048, 8, t, e)
    }
    function bp(t) {
        et.flags |= 4;
        var e = et.updateQueue;
        if (e === null)
            e = wu(),
                et.updateQueue = e,
                e.events = [t];
        else {
            var l = e.events;
            l === null ? e.events = [t] : l.push(t)
        }
    }
    function Eo(t) {
        var e = Bt().memoizedState;
        return bp({
            ref: e,
            nextImpl: t
        }),
            function () {
                if ((yt & 2) !== 0)
                    throw Error(f(440));
                return e.impl.apply(void 0, arguments)
            }
    }
    function To(t, e) {
        return Gu(4, 2, t, e)
    }
    function Ro(t, e) {
        return Gu(4, 4, t, e)
    }
    function Ao(t, e) {
        if (typeof e == "function") {
            t = t();
            var l = e(t);
            return function () {
                typeof l == "function" ? l() : e(null)
            }
        }
        if (e != null)
            return t = t(),
                e.current = t,
                function () {
                    e.current = null
                }
    }
    function Oo(t, e, l) {
        l = l != null ? l.concat([t]) : null,
            Gu(4, 4, Ao.bind(null, e, t), l)
    }
    function Wc() { }
    function zo(t, e) {
        var l = Bt();
        e = e === void 0 ? null : e;
        var n = l.memoizedState;
        return e !== null && Yc(e, n[1]) ? n[0] : (l.memoizedState = [t, e],
            t)
    }
    function _o(t, e) {
        var l = Bt();
        e = e === void 0 ? null : e;
        var n = l.memoizedState;
        if (e !== null && Yc(e, n[1]))
            return n[0];
        if (n = t(),
            en) {
            yl(!0);
            try {
                t()
            } finally {
                yl(!1)
            }
        }
        return l.memoizedState = [n, e],
            n
    }
    function Pc(t, e, l) {
        return l === void 0 || (Ie & 1073741824) !== 0 && (rt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l,
            t = xd(),
            et.lanes |= t,
            Cl |= t,
            l)
    }
    function xo(t, e, l, n) {
        return ve(l, e) ? l : Mn.current !== null ? (t = Pc(t, l, n),
            ve(t, e) || (Lt = !0),
            t) : (Ie & 42) === 0 || (Ie & 1073741824) !== 0 && (rt & 261930) === 0 ? (Lt = !0,
                t.memoizedState = l) : (t = xd(),
                    et.lanes |= t,
                    Cl |= t,
                    e)
    }
    function Co(t, e, l, n, a) {
        var i = G.p;
        G.p = i !== 0 && 8 > i ? i : 8;
        var s = U.T
            , h = {};
        U.T = h,
            ef(t, !1, e, l);
        try {
            var v = a()
                , O = U.S;
            if (O !== null && O(h, v),
                v !== null && typeof v == "object" && typeof v.then == "function") {
                var M = yp(v, n);
                Oa(t, e, M, Re(t))
            } else
                Oa(t, e, n, Re(t))
        } catch (B) {
            Oa(t, e, {
                then: function () { },
                status: "rejected",
                reason: B
            }, Re())
        } finally {
            G.p = i,
                s !== null && h.types !== null && (s.types = h.types),
                U.T = s
        }
    }
    function Ep() { }
    function Ic(t, e, l, n) {
        if (t.tag !== 5)
            throw Error(f(476));
        var a = Do(t).queue;
        Co(t, a, e, $, l === null ? Ep : function () {
            return Uo(t),
                l(n)
        }
        )
    }
    function Do(t) {
        var e = t.memoizedState;
        if (e !== null)
            return e;
        e = {
            memoizedState: $,
            baseState: $,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: tl,
                lastRenderedState: $
            },
            next: null
        };
        var l = {};
        return e.next = {
            memoizedState: l,
            baseState: l,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: tl,
                lastRenderedState: l
            },
            next: null
        },
            t.memoizedState = e,
            t = t.alternate,
            t !== null && (t.memoizedState = e),
            e
    }
    function Uo(t) {
        var e = Do(t);
        e.next === null && (e = t.alternate.memoizedState),
            Oa(t, e.next.queue, {}, Re())
    }
    function tf() {
        return Ft(Xa)
    }
    function Mo() {
        return Bt().memoizedState
    }
    function No() {
        return Bt().memoizedState
    }
    function Tp(t) {
        for (var e = t.return; e !== null;) {
            switch (e.tag) {
                case 24:
                case 3:
                    var l = Re();
                    t = Rl(l);
                    var n = Al(e, t, l);
                    n !== null && (re(n, e, l),
                        ba(n, e, l)),
                        e = {
                            cache: Cc()
                        },
                        t.payload = e;
                    return
            }
            e = e.return
        }
    }
    function Rp(t, e, l) {
        var n = Re();
        l = {
            lane: n,
            revertLane: 0,
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
            Xu(t) ? Ho(e, l) : (l = gc(t, e, l, n),
                l !== null && (re(l, t, n),
                    Bo(l, e, n)))
    }
    function jo(t, e, l) {
        var n = Re();
        Oa(t, e, l, n)
    }
    function Oa(t, e, l, n) {
        var a = {
            lane: n,
            revertLane: 0,
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Xu(t))
            Ho(e, a);
        else {
            var i = t.alternate;
            if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer,
                i !== null))
                try {
                    var s = e.lastRenderedState
                        , h = i(s, l);
                    if (a.hasEagerState = !0,
                        a.eagerState = h,
                        ve(h, s))
                        return Tu(t, e, a, 0),
                            At === null && Eu(),
                            !1
                } catch { }
            if (l = gc(t, e, a, n),
                l !== null)
                return re(l, t, n),
                    Bo(l, e, n),
                    !0
        }
        return !1
    }
    function ef(t, e, l, n) {
        if (n = {
            lane: 2,
            revertLane: jf(),
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
            Xu(t)) {
            if (e)
                throw Error(f(479))
        } else
            e = gc(t, l, n, 2),
                e !== null && re(e, t, 2)
    }
    function Xu(t) {
        var e = t.alternate;
        return t === et || e !== null && e === et
    }
    function Ho(t, e) {
        Nn = Hu = !0;
        var l = t.pending;
        l === null ? e.next = e : (e.next = l.next,
            l.next = e),
            t.pending = e
    }
    function Bo(t, e, l) {
        if ((l & 4194048) !== 0) {
            var n = e.lanes;
            n &= t.pendingLanes,
                l |= n,
                e.lanes = l,
                Yr(t, l)
        }
    }
    var za = {
        readContext: Ft,
        use: qu,
        useCallback: Mt,
        useContext: Mt,
        useEffect: Mt,
        useImperativeHandle: Mt,
        useLayoutEffect: Mt,
        useInsertionEffect: Mt,
        useMemo: Mt,
        useReducer: Mt,
        useRef: Mt,
        useState: Mt,
        useDebugValue: Mt,
        useDeferredValue: Mt,
        useTransition: Mt,
        useSyncExternalStore: Mt,
        useId: Mt,
        useHostTransitionStatus: Mt,
        useFormState: Mt,
        useActionState: Mt,
        useOptimistic: Mt,
        useMemoCache: Mt,
        useCacheRefresh: Mt
    };
    za.useEffectEvent = Mt;
    var wo = {
        readContext: Ft,
        use: qu,
        useCallback: function (t, e) {
            return ee().memoizedState = [t, e === void 0 ? null : e],
                t
        },
        useContext: Ft,
        useEffect: bo,
        useImperativeHandle: function (t, e, l) {
            l = l != null ? l.concat([t]) : null,
                Yu(4194308, 4, Ao.bind(null, e, t), l)
        },
        useLayoutEffect: function (t, e) {
            return Yu(4194308, 4, t, e)
        },
        useInsertionEffect: function (t, e) {
            Yu(4, 2, t, e)
        },
        useMemo: function (t, e) {
            var l = ee();
            e = e === void 0 ? null : e;
            var n = t();
            if (en) {
                yl(!0);
                try {
                    t()
                } finally {
                    yl(!1)
                }
            }
            return l.memoizedState = [n, e],
                n
        },
        useReducer: function (t, e, l) {
            var n = ee();
            if (l !== void 0) {
                var a = l(e);
                if (en) {
                    yl(!0);
                    try {
                        l(e)
                    } finally {
                        yl(!1)
                    }
                }
            } else
                a = e;
            return n.memoizedState = n.baseState = a,
                t = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: t,
                    lastRenderedState: a
                },
                n.queue = t,
                t = t.dispatch = Rp.bind(null, et, t),
                [n.memoizedState, t]
        },
        useRef: function (t) {
            var e = ee();
            return t = {
                current: t
            },
                e.memoizedState = t
        },
        useState: function (t) {
            t = Fc(t);
            var e = t.queue
                , l = jo.bind(null, et, e);
            return e.dispatch = l,
                [t.memoizedState, l]
        },
        useDebugValue: Wc,
        useDeferredValue: function (t, e) {
            var l = ee();
            return Pc(l, t, e)
        },
        useTransition: function () {
            var t = Fc(!1);
            return t = Co.bind(null, et, t.queue, !0, !1),
                ee().memoizedState = t,
                [!1, t]
        },
        useSyncExternalStore: function (t, e, l) {
            var n = et
                , a = ee();
            if (ot) {
                if (l === void 0)
                    throw Error(f(407));
                l = l()
            } else {
                if (l = e(),
                    At === null)
                    throw Error(f(349));
                (rt & 127) !== 0 || no(n, e, l)
            }
            a.memoizedState = l;
            var i = {
                value: l,
                getSnapshot: e
            };
            return a.queue = i,
                bo(uo.bind(null, n, i, t), [t]),
                n.flags |= 2048,
                Hn(9, {
                    destroy: void 0
                }, ao.bind(null, n, i, l, e), null),
                l
        },
        useId: function () {
            var t = ee()
                , e = At.identifierPrefix;
            if (ot) {
                var l = Xe
                    , n = Ge;
                l = (n & ~(1 << 32 - pe(n) - 1)).toString(32) + l,
                    e = "_" + e + "R_" + l,
                    l = Bu++,
                    0 < l && (e += "H" + l.toString(32)),
                    e += "_"
            } else
                l = pp++,
                    e = "_" + e + "r_" + l.toString(32) + "_";
            return t.memoizedState = e
        },
        useHostTransitionStatus: tf,
        useFormState: yo,
        useActionState: yo,
        useOptimistic: function (t) {
            var e = ee();
            e.memoizedState = e.baseState = t;
            var l = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return e.queue = l,
                e = ef.bind(null, et, !0, l),
                l.dispatch = e,
                [t, e]
        },
        useMemoCache: Zc,
        useCacheRefresh: function () {
            return ee().memoizedState = Tp.bind(null, et)
        },
        useEffectEvent: function (t) {
            var e = ee()
                , l = {
                    impl: t
                };
            return e.memoizedState = l,
                function () {
                    if ((yt & 2) !== 0)
                        throw Error(f(440));
                    return l.impl.apply(void 0, arguments)
                }
        }
    }
        , lf = {
            readContext: Ft,
            use: qu,
            useCallback: zo,
            useContext: Ft,
            useEffect: kc,
            useImperativeHandle: Oo,
            useInsertionEffect: To,
            useLayoutEffect: Ro,
            useMemo: _o,
            useReducer: Lu,
            useRef: So,
            useState: function () {
                return Lu(tl)
            },
            useDebugValue: Wc,
            useDeferredValue: function (t, e) {
                var l = Bt();
                return xo(l, Et.memoizedState, t, e)
            },
            useTransition: function () {
                var t = Lu(tl)[0]
                    , e = Bt().memoizedState;
                return [typeof t == "boolean" ? t : Aa(t), e]
            },
            useSyncExternalStore: lo,
            useId: Mo,
            useHostTransitionStatus: tf,
            useFormState: po,
            useActionState: po,
            useOptimistic: function (t, e) {
                var l = Bt();
                return fo(l, Et, t, e)
            },
            useMemoCache: Zc,
            useCacheRefresh: No
        };
    lf.useEffectEvent = Eo;
    var qo = {
        readContext: Ft,
        use: qu,
        useCallback: zo,
        useContext: Ft,
        useEffect: kc,
        useImperativeHandle: Oo,
        useInsertionEffect: To,
        useLayoutEffect: Ro,
        useMemo: _o,
        useReducer: Jc,
        useRef: So,
        useState: function () {
            return Jc(tl)
        },
        useDebugValue: Wc,
        useDeferredValue: function (t, e) {
            var l = Bt();
            return Et === null ? Pc(l, t, e) : xo(l, Et.memoizedState, t, e)
        },
        useTransition: function () {
            var t = Jc(tl)[0]
                , e = Bt().memoizedState;
            return [typeof t == "boolean" ? t : Aa(t), e]
        },
        useSyncExternalStore: lo,
        useId: Mo,
        useHostTransitionStatus: tf,
        useFormState: go,
        useActionState: go,
        useOptimistic: function (t, e) {
            var l = Bt();
            return Et !== null ? fo(l, Et, t, e) : (l.baseState = t,
                [t, l.queue.dispatch])
        },
        useMemoCache: Zc,
        useCacheRefresh: No
    };
    qo.useEffectEvent = Eo;
    function nf(t, e, l, n) {
        e = t.memoizedState,
            l = l(n, e),
            l = l == null ? e : T({}, e, l),
            t.memoizedState = l,
            t.lanes === 0 && (t.updateQueue.baseState = l)
    }
    var af = {
        enqueueSetState: function (t, e, l) {
            t = t._reactInternals;
            var n = Re()
                , a = Rl(n);
            a.payload = e,
                l != null && (a.callback = l),
                e = Al(t, a, n),
                e !== null && (re(e, t, n),
                    ba(e, t, n))
        },
        enqueueReplaceState: function (t, e, l) {
            t = t._reactInternals;
            var n = Re()
                , a = Rl(n);
            a.tag = 1,
                a.payload = e,
                l != null && (a.callback = l),
                e = Al(t, a, n),
                e !== null && (re(e, t, n),
                    ba(e, t, n))
        },
        enqueueForceUpdate: function (t, e) {
            t = t._reactInternals;
            var l = Re()
                , n = Rl(l);
            n.tag = 2,
                e != null && (n.callback = e),
                e = Al(t, n, l),
                e !== null && (re(e, t, l),
                    ba(e, t, l))
        }
    };
    function Lo(t, e, l, n, a, i, s) {
        return t = t.stateNode,
            typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, s) : e.prototype && e.prototype.isPureReactComponent ? !da(l, n) || !da(a, i) : !0
    }
    function Yo(t, e, l, n) {
        t = e.state,
            typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n),
            typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n),
            e.state !== t && af.enqueueReplaceState(e, e.state, null)
    }
    function ln(t, e) {
        var l = e;
        if ("ref" in e) {
            l = {};
            for (var n in e)
                n !== "ref" && (l[n] = e[n])
        }
        if (t = t.defaultProps) {
            l === e && (l = T({}, l));
            for (var a in t)
                l[a] === void 0 && (l[a] = t[a])
        }
        return l
    }
    function Go(t) {
        bu(t)
    }
    function Xo(t) {
        console.error(t)
    }
    function Qo(t) {
        bu(t)
    }
    function Qu(t, e) {
        try {
            var l = t.onUncaughtError;
            l(e.value, {
                componentStack: e.stack
            })
        } catch (n) {
            setTimeout(function () {
                throw n
            })
        }
    }
    function Vo(t, e, l) {
        try {
            var n = t.onCaughtError;
            n(l.value, {
                componentStack: l.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (a) {
            setTimeout(function () {
                throw a
            })
        }
    }
    function uf(t, e, l) {
        return l = Rl(l),
            l.tag = 3,
            l.payload = {
                element: null
            },
            l.callback = function () {
                Qu(t, e)
            }
            ,
            l
    }
    function Zo(t) {
        return t = Rl(t),
            t.tag = 3,
            t
    }
    function Ko(t, e, l, n) {
        var a = l.type.getDerivedStateFromError;
        if (typeof a == "function") {
            var i = n.value;
            t.payload = function () {
                return a(i)
            }
                ,
                t.callback = function () {
                    Vo(e, l, n)
                }
        }
        var s = l.stateNode;
        s !== null && typeof s.componentDidCatch == "function" && (t.callback = function () {
            Vo(e, l, n),
                typeof a != "function" && (Dl === null ? Dl = new Set([this]) : Dl.add(this));
            var h = n.stack;
            this.componentDidCatch(n.value, {
                componentStack: h !== null ? h : ""
            })
        }
        )
    }
    function Ap(t, e, l, n, a) {
        if (l.flags |= 32768,
            n !== null && typeof n == "object" && typeof n.then == "function") {
            if (e = l.alternate,
                e !== null && _n(e, l, a, !0),
                l = Se.current,
                l !== null) {
                switch (l.tag) {
                    case 31:
                    case 13:
                        return Ue === null ? ei() : l.alternate === null && Nt === 0 && (Nt = 3),
                            l.flags &= -257,
                            l.flags |= 65536,
                            l.lanes = a,
                            n === Du ? l.flags |= 16384 : (e = l.updateQueue,
                                e === null ? l.updateQueue = new Set([n]) : e.add(n),
                                Uf(t, n, a)),
                            !1;
                    case 22:
                        return l.flags |= 65536,
                            n === Du ? l.flags |= 16384 : (e = l.updateQueue,
                                e === null ? (e = {
                                    transitions: null,
                                    markerInstances: null,
                                    retryQueue: new Set([n])
                                },
                                    l.updateQueue = e) : (l = e.retryQueue,
                                        l === null ? e.retryQueue = new Set([n]) : l.add(n)),
                                Uf(t, n, a)),
                            !1
                }
                throw Error(f(435, l.tag))
            }
            return Uf(t, n, a),
                ei(),
                !1
        }
        if (ot)
            return e = Se.current,
                e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256),
                    e.flags |= 65536,
                    e.lanes = a,
                    n !== Ac && (t = Error(f(422), {
                        cause: n
                    }),
                        ya(_e(t, l)))) : (n !== Ac && (e = Error(f(423), {
                            cause: n
                        }),
                            ya(_e(e, l))),
                            t = t.current.alternate,
                            t.flags |= 65536,
                            a &= -a,
                            t.lanes |= a,
                            n = _e(n, l),
                            a = uf(t.stateNode, n, a),
                            Hc(t, a),
                            Nt !== 4 && (Nt = 2)),
                !1;
        var i = Error(f(520), {
            cause: n
        });
        if (i = _e(i, l),
            ja === null ? ja = [i] : ja.push(i),
            Nt !== 4 && (Nt = 2),
            e === null)
            return !0;
        n = _e(n, l),
            l = e;
        do {
            switch (l.tag) {
                case 3:
                    return l.flags |= 65536,
                        t = a & -a,
                        l.lanes |= t,
                        t = uf(l.stateNode, n, t),
                        Hc(l, t),
                        !1;
                case 1:
                    if (e = l.type,
                        i = l.stateNode,
                        (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Dl === null || !Dl.has(i))))
                        return l.flags |= 65536,
                            a &= -a,
                            l.lanes |= a,
                            a = Zo(a),
                            Ko(a, t, l, n),
                            Hc(l, a),
                            !1
            }
            l = l.return
        } while (l !== null);
        return !1
    }
    var cf = Error(f(461))
        , Lt = !1;
    function $t(t, e, l, n) {
        e.child = t === null ? $s(e, null, l, n) : tn(e, t.child, l, n)
    }
    function Jo(t, e, l, n, a) {
        l = l.render;
        var i = e.ref;
        if ("ref" in n) {
            var s = {};
            for (var h in n)
                h !== "ref" && (s[h] = n[h])
        } else
            s = n;
        return kl(e),
            n = Gc(t, e, l, s, i, a),
            h = Xc(),
            t !== null && !Lt ? (Qc(t, e, a),
                el(t, e, a)) : (ot && h && Tc(e),
                    e.flags |= 1,
                    $t(t, e, n, a),
                    e.child)
    }
    function Fo(t, e, l, n, a) {
        if (t === null) {
            var i = l.type;
            return typeof i == "function" && !Sc(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15,
                e.type = i,
                $o(t, e, i, n, a)) : (t = Au(l.type, null, n, e, e.mode, a),
                    t.ref = e.ref,
                    t.return = e,
                    e.child = t)
        }
        if (i = t.child,
            !yf(t, a)) {
            var s = i.memoizedProps;
            if (l = l.compare,
                l = l !== null ? l : da,
                l(s, n) && t.ref === e.ref)
                return el(t, e, a)
        }
        return e.flags |= 1,
            t = $e(i, n),
            t.ref = e.ref,
            t.return = e,
            e.child = t
    }
    function $o(t, e, l, n, a) {
        if (t !== null) {
            var i = t.memoizedProps;
            if (da(i, n) && t.ref === e.ref)
                if (Lt = !1,
                    e.pendingProps = n = i,
                    yf(t, a))
                    (t.flags & 131072) !== 0 && (Lt = !0);
                else
                    return e.lanes = t.lanes,
                        el(t, e, a)
        }
        return ff(t, e, l, n, a)
    }
    function ko(t, e, l, n) {
        var a = n.children
            , i = t !== null ? t.memoizedState : null;
        if (t === null && e.stateNode === null && (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
            n.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (i = i !== null ? i.baseLanes | l : l,
                    t !== null) {
                    for (n = e.child = t.child,
                        a = 0; n !== null;)
                        a = a | n.lanes | n.childLanes,
                            n = n.sibling;
                    n = a & ~i
                } else
                    n = 0,
                        e.child = null;
                return Wo(t, e, i, l, n)
            }
            if ((l & 536870912) !== 0)
                e.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                    t !== null && xu(e, i !== null ? i.cachePool : null),
                    i !== null ? Ps(e, i) : wc(),
                    Is(e);
            else
                return n = e.lanes = 536870912,
                    Wo(t, e, i !== null ? i.baseLanes | l : l, l, n)
        } else
            i !== null ? (xu(e, i.cachePool),
                Ps(e, i),
                zl(),
                e.memoizedState = null) : (t !== null && xu(e, null),
                    wc(),
                    zl());
        return $t(t, e, a, l),
            e.child
    }
    function _a(t, e) {
        return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
            e.sibling
    }
    function Wo(t, e, l, n, a) {
        var i = Uc();
        return i = i === null ? null : {
            parent: wt._currentValue,
            pool: i
        },
            e.memoizedState = {
                baseLanes: l,
                cachePool: i
            },
            t !== null && xu(e, null),
            wc(),
            Is(e),
            t !== null && _n(t, e, n, !0),
            e.childLanes = a,
            null
    }
    function Vu(t, e) {
        return e = Ku({
            mode: e.mode,
            children: e.children
        }, t.mode),
            e.ref = t.ref,
            t.child = e,
            e.return = t,
            e
    }
    function Po(t, e, l) {
        return tn(e, t.child, null, l),
            t = Vu(e, e.pendingProps),
            t.flags |= 2,
            be(e),
            e.memoizedState = null,
            t
    }
    function Op(t, e, l) {
        var n = e.pendingProps
            , a = (e.flags & 128) !== 0;
        if (e.flags &= -129,
            t === null) {
            if (ot) {
                if (n.mode === "hidden")
                    return t = Vu(e, n),
                        e.lanes = 536870912,
                        _a(null, t);
                if (Lc(e),
                    (t = zt) ? (t = sh(t, De),
                        t = t !== null && t.data === "&" ? t : null,
                        t !== null && (e.memoizedState = {
                            dehydrated: t,
                            treeContext: gl !== null ? {
                                id: Ge,
                                overflow: Xe
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        },
                            l = js(t),
                            l.return = e,
                            e.child = l,
                            Jt = e,
                            zt = null)) : t = null,
                    t === null)
                    throw bl(e);
                return e.lanes = 536870912,
                    null
            }
            return Vu(e, n)
        }
        var i = t.memoizedState;
        if (i !== null) {
            var s = i.dehydrated;
            if (Lc(e),
                a)
                if (e.flags & 256)
                    e.flags &= -257,
                        e = Po(t, e, l);
                else if (e.memoizedState !== null)
                    e.child = t.child,
                        e.flags |= 128,
                        e = null;
                else
                    throw Error(f(558));
            else if (Lt || _n(t, e, l, !1),
                a = (l & t.childLanes) !== 0,
                Lt || a) {
                if (n = At,
                    n !== null && (s = Gr(n, l),
                        s !== 0 && s !== i.retryLane))
                    throw i.retryLane = s,
                    Kl(t, s),
                    re(n, t, s),
                    cf;
                ei(),
                    e = Po(t, e, l)
            } else
                t = i.treeContext,
                    zt = Me(s.nextSibling),
                    Jt = e,
                    ot = !0,
                    Sl = null,
                    De = !1,
                    t !== null && ws(e, t),
                    e = Vu(e, n),
                    e.flags |= 4096;
            return e
        }
        return t = $e(t.child, {
            mode: n.mode,
            children: n.children
        }),
            t.ref = e.ref,
            e.child = t,
            t.return = e,
            t
    }
    function Zu(t, e) {
        var l = e.ref;
        if (l === null)
            t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof l != "function" && typeof l != "object")
                throw Error(f(284));
            (t === null || t.ref !== l) && (e.flags |= 4194816)
        }
    }
    function ff(t, e, l, n, a) {
        return kl(e),
            l = Gc(t, e, l, n, void 0, a),
            n = Xc(),
            t !== null && !Lt ? (Qc(t, e, a),
                el(t, e, a)) : (ot && n && Tc(e),
                    e.flags |= 1,
                    $t(t, e, l, a),
                    e.child)
    }
    function Io(t, e, l, n, a, i) {
        return kl(e),
            e.updateQueue = null,
            l = eo(e, n, l, a),
            to(t),
            n = Xc(),
            t !== null && !Lt ? (Qc(t, e, i),
                el(t, e, i)) : (ot && n && Tc(e),
                    e.flags |= 1,
                    $t(t, e, l, i),
                    e.child)
    }
    function td(t, e, l, n, a) {
        if (kl(e),
            e.stateNode === null) {
            var i = Rn
                , s = l.contextType;
            typeof s == "object" && s !== null && (i = Ft(s)),
                i = new l(n, i),
                e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
                i.updater = af,
                e.stateNode = i,
                i._reactInternals = e,
                i = e.stateNode,
                i.props = n,
                i.state = e.memoizedState,
                i.refs = {},
                Nc(e),
                s = l.contextType,
                i.context = typeof s == "object" && s !== null ? Ft(s) : Rn,
                i.state = e.memoizedState,
                s = l.getDerivedStateFromProps,
                typeof s == "function" && (nf(e, l, s, n),
                    i.state = e.memoizedState),
                typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state,
                    typeof i.componentWillMount == "function" && i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
                    s !== i.state && af.enqueueReplaceState(i, i.state, null),
                    Ta(e, n, i, a),
                    Ea(),
                    i.state = e.memoizedState),
                typeof i.componentDidMount == "function" && (e.flags |= 4194308),
                n = !0
        } else if (t === null) {
            i = e.stateNode;
            var h = e.memoizedProps
                , v = ln(l, h);
            i.props = v;
            var O = i.context
                , M = l.contextType;
            s = Rn,
                typeof M == "object" && M !== null && (s = Ft(M));
            var B = l.getDerivedStateFromProps;
            M = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function",
                h = e.pendingProps !== h,
                M || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (h || O !== s) && Yo(e, i, n, s),
                Tl = !1;
            var z = e.memoizedState;
            i.state = z,
                Ta(e, n, i, a),
                Ea(),
                O = e.memoizedState,
                h || z !== O || Tl ? (typeof B == "function" && (nf(e, l, B, n),
                    O = e.memoizedState),
                    (v = Tl || Lo(e, l, v, n, z, O, s)) ? (M || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(),
                        typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()),
                        typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
                            e.memoizedProps = n,
                            e.memoizedState = O),
                    i.props = n,
                    i.state = O,
                    i.context = s,
                    n = v) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
                        n = !1)
        } else {
            i = e.stateNode,
                jc(t, e),
                s = e.memoizedProps,
                M = ln(l, s),
                i.props = M,
                B = e.pendingProps,
                z = i.context,
                O = l.contextType,
                v = Rn,
                typeof O == "object" && O !== null && (v = Ft(O)),
                h = l.getDerivedStateFromProps,
                (O = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== B || z !== v) && Yo(e, i, n, v),
                Tl = !1,
                z = e.memoizedState,
                i.state = z,
                Ta(e, n, i, a),
                Ea();
            var C = e.memoizedState;
            s !== B || z !== C || Tl || t !== null && t.dependencies !== null && zu(t.dependencies) ? (typeof h == "function" && (nf(e, l, h, n),
                C = e.memoizedState),
                (M = Tl || Lo(e, l, M, n, z, C, v) || t !== null && t.dependencies !== null && zu(t.dependencies)) ? (O || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, C, v),
                    typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(n, C, v)),
                    typeof i.componentDidUpdate == "function" && (e.flags |= 4),
                    typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4),
                        typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024),
                        e.memoizedProps = n,
                        e.memoizedState = C),
                i.props = n,
                i.state = C,
                i.context = v,
                n = M) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4),
                    typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024),
                    n = !1)
        }
        return i = n,
            Zu(t, e),
            n = (e.flags & 128) !== 0,
            i || n ? (i = e.stateNode,
                l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(),
                e.flags |= 1,
                t !== null && n ? (e.child = tn(e, t.child, null, a),
                    e.child = tn(e, null, l, a)) : $t(t, e, l, a),
                e.memoizedState = i.state,
                t = e.child) : t = el(t, e, a),
            t
    }
    function ed(t, e, l, n) {
        return Fl(),
            e.flags |= 256,
            $t(t, e, l, n),
            e.child
    }
    var rf = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function sf(t) {
        return {
            baseLanes: t,
            cachePool: Qs()
        }
    }
    function of(t, e, l) {
        return t = t !== null ? t.childLanes & ~l : 0,
            e && (t |= Te),
            t
    }
    function ld(t, e, l) {
        var n = e.pendingProps, a = !1, i = (e.flags & 128) !== 0, s;
        if ((s = i) || (s = t !== null && t.memoizedState === null ? !1 : (Ht.current & 2) !== 0),
            s && (a = !0,
                e.flags &= -129),
            s = (e.flags & 32) !== 0,
            e.flags &= -33,
            t === null) {
            if (ot) {
                if (a ? Ol(e) : zl(),
                    (t = zt) ? (t = sh(t, De),
                        t = t !== null && t.data !== "&" ? t : null,
                        t !== null && (e.memoizedState = {
                            dehydrated: t,
                            treeContext: gl !== null ? {
                                id: Ge,
                                overflow: Xe
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        },
                            l = js(t),
                            l.return = e,
                            e.child = l,
                            Jt = e,
                            zt = null)) : t = null,
                    t === null)
                    throw bl(e);
                return Jf(t) ? e.lanes = 32 : e.lanes = 536870912,
                    null
            }
            var h = n.children;
            return n = n.fallback,
                a ? (zl(),
                    a = e.mode,
                    h = Ku({
                        mode: "hidden",
                        children: h
                    }, a),
                    n = Jl(n, a, l, null),
                    h.return = e,
                    n.return = e,
                    h.sibling = n,
                    e.child = h,
                    n = e.child,
                    n.memoizedState = sf(l),
                    n.childLanes = of(t, s, l),
                    e.memoizedState = rf,
                    _a(null, n)) : (Ol(e),
                        df(e, h))
        }
        var v = t.memoizedState;
        if (v !== null && (h = v.dehydrated,
            h !== null)) {
            if (i)
                e.flags & 256 ? (Ol(e),
                    e.flags &= -257,
                    e = hf(t, e, l)) : e.memoizedState !== null ? (zl(),
                        e.child = t.child,
                        e.flags |= 128,
                        e = null) : (zl(),
                            h = n.fallback,
                            a = e.mode,
                            n = Ku({
                                mode: "visible",
                                children: n.children
                            }, a),
                            h = Jl(h, a, l, null),
                            h.flags |= 2,
                            n.return = e,
                            h.return = e,
                            n.sibling = h,
                            e.child = n,
                            tn(e, t.child, null, l),
                            n = e.child,
                            n.memoizedState = sf(l),
                            n.childLanes = of(t, s, l),
                            e.memoizedState = rf,
                            e = _a(null, n));
            else if (Ol(e),
                Jf(h)) {
                if (s = h.nextSibling && h.nextSibling.dataset,
                    s)
                    var O = s.dgst;
                s = O,
                    n = Error(f(419)),
                    n.stack = "",
                    n.digest = s,
                    ya({
                        value: n,
                        source: null,
                        stack: null
                    }),
                    e = hf(t, e, l)
            } else if (Lt || _n(t, e, l, !1),
                s = (l & t.childLanes) !== 0,
                Lt || s) {
                if (s = At,
                    s !== null && (n = Gr(s, l),
                        n !== 0 && n !== v.retryLane))
                    throw v.retryLane = n,
                    Kl(t, n),
                    re(s, t, n),
                    cf;
                Kf(h) || ei(),
                    e = hf(t, e, l)
            } else
                Kf(h) ? (e.flags |= 192,
                    e.child = t.child,
                    e = null) : (t = v.treeContext,
                        zt = Me(h.nextSibling),
                        Jt = e,
                        ot = !0,
                        Sl = null,
                        De = !1,
                        t !== null && ws(e, t),
                        e = df(e, n.children),
                        e.flags |= 4096);
            return e
        }
        return a ? (zl(),
            h = n.fallback,
            a = e.mode,
            v = t.child,
            O = v.sibling,
            n = $e(v, {
                mode: "hidden",
                children: n.children
            }),
            n.subtreeFlags = v.subtreeFlags & 65011712,
            O !== null ? h = $e(O, h) : (h = Jl(h, a, l, null),
                h.flags |= 2),
            h.return = e,
            n.return = e,
            n.sibling = h,
            e.child = n,
            _a(null, n),
            n = e.child,
            h = t.child.memoizedState,
            h === null ? h = sf(l) : (a = h.cachePool,
                a !== null ? (v = wt._currentValue,
                    a = a.parent !== v ? {
                        parent: v,
                        pool: v
                    } : a) : a = Qs(),
                h = {
                    baseLanes: h.baseLanes | l,
                    cachePool: a
                }),
            n.memoizedState = h,
            n.childLanes = of(t, s, l),
            e.memoizedState = rf,
            _a(t.child, n)) : (Ol(e),
                l = t.child,
                t = l.sibling,
                l = $e(l, {
                    mode: "visible",
                    children: n.children
                }),
                l.return = e,
                l.sibling = null,
                t !== null && (s = e.deletions,
                    s === null ? (e.deletions = [t],
                        e.flags |= 16) : s.push(t)),
                e.child = l,
                e.memoizedState = null,
                l)
    }
    function df(t, e) {
        return e = Ku({
            mode: "visible",
            children: e
        }, t.mode),
            e.return = t,
            t.child = e
    }
    function Ku(t, e) {
        return t = ge(22, t, null, e),
            t.lanes = 0,
            t
    }
    function hf(t, e, l) {
        return tn(e, t.child, null, l),
            t = df(e, e.pendingProps.children),
            t.flags |= 2,
            e.memoizedState = null,
            t
    }
    function nd(t, e, l) {
        t.lanes |= e;
        var n = t.alternate;
        n !== null && (n.lanes |= e),
            _c(t.return, e, l)
    }
    function mf(t, e, l, n, a, i) {
        var s = t.memoizedState;
        s === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: n,
            tail: l,
            tailMode: a,
            treeForkCount: i
        } : (s.isBackwards = e,
            s.rendering = null,
            s.renderingStartTime = 0,
            s.last = n,
            s.tail = l,
            s.tailMode = a,
            s.treeForkCount = i)
    }
    function ad(t, e, l) {
        var n = e.pendingProps
            , a = n.revealOrder
            , i = n.tail;
        n = n.children;
        var s = Ht.current
            , h = (s & 2) !== 0;
        if (h ? (s = s & 1 | 2,
            e.flags |= 128) : s &= 1,
            X(Ht, s),
            $t(t, e, n, l),
            n = ot ? ma : 0,
            !h && t !== null && (t.flags & 128) !== 0)
            t: for (t = e.child; t !== null;) {
                if (t.tag === 13)
                    t.memoizedState !== null && nd(t, l, e);
                else if (t.tag === 19)
                    nd(t, l, e);
                else if (t.child !== null) {
                    t.child.return = t,
                        t = t.child;
                    continue
                }
                if (t === e)
                    break t;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === e)
                        break t;
                    t = t.return
                }
                t.sibling.return = t.return,
                    t = t.sibling
            }
        switch (a) {
            case "forwards":
                for (l = e.child,
                    a = null; l !== null;)
                    t = l.alternate,
                        t !== null && ju(t) === null && (a = l),
                        l = l.sibling;
                l = a,
                    l === null ? (a = e.child,
                        e.child = null) : (a = l.sibling,
                            l.sibling = null),
                    mf(e, !1, a, l, i, n);
                break;
            case "backwards":
            case "unstable_legacy-backwards":
                for (l = null,
                    a = e.child,
                    e.child = null; a !== null;) {
                    if (t = a.alternate,
                        t !== null && ju(t) === null) {
                        e.child = a;
                        break
                    }
                    t = a.sibling,
                        a.sibling = l,
                        l = a,
                        a = t
                }
                mf(e, !0, l, null, i, n);
                break;
            case "together":
                mf(e, !1, null, null, void 0, n);
                break;
            default:
                e.memoizedState = null
        }
        return e.child
    }
    function el(t, e, l) {
        if (t !== null && (e.dependencies = t.dependencies),
            Cl |= e.lanes,
            (l & e.childLanes) === 0)
            if (t !== null) {
                if (_n(t, e, l, !1),
                    (l & e.childLanes) === 0)
                    return null
            } else
                return null;
        if (t !== null && e.child !== t.child)
            throw Error(f(153));
        if (e.child !== null) {
            for (t = e.child,
                l = $e(t, t.pendingProps),
                e.child = l,
                l.return = e; t.sibling !== null;)
                t = t.sibling,
                    l = l.sibling = $e(t, t.pendingProps),
                    l.return = e;
            l.sibling = null
        }
        return e.child
    }
    function yf(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies,
            !!(t !== null && zu(t)))
    }
    function zp(t, e, l) {
        switch (e.tag) {
            case 3:
                te(e, e.stateNode.containerInfo),
                    El(e, wt, t.memoizedState.cache),
                    Fl();
                break;
            case 27:
            case 5:
                In(e);
                break;
            case 4:
                te(e, e.stateNode.containerInfo);
                break;
            case 10:
                El(e, e.type, e.memoizedProps.value);
                break;
            case 31:
                if (e.memoizedState !== null)
                    return e.flags |= 128,
                        Lc(e),
                        null;
                break;
            case 13:
                var n = e.memoizedState;
                if (n !== null)
                    return n.dehydrated !== null ? (Ol(e),
                        e.flags |= 128,
                        null) : (l & e.child.childLanes) !== 0 ? ld(t, e, l) : (Ol(e),
                            t = el(t, e, l),
                            t !== null ? t.sibling : null);
                Ol(e);
                break;
            case 19:
                var a = (t.flags & 128) !== 0;
                if (n = (l & e.childLanes) !== 0,
                    n || (_n(t, e, l, !1),
                        n = (l & e.childLanes) !== 0),
                    a) {
                    if (n)
                        return ad(t, e, l);
                    e.flags |= 128
                }
                if (a = e.memoizedState,
                    a !== null && (a.rendering = null,
                        a.tail = null,
                        a.lastEffect = null),
                    X(Ht, Ht.current),
                    n)
                    break;
                return null;
            case 22:
                return e.lanes = 0,
                    ko(t, e, l, e.pendingProps);
            case 24:
                El(e, wt, t.memoizedState.cache)
        }
        return el(t, e, l)
    }
    function ud(t, e, l) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps)
                Lt = !0;
            else {
                if (!yf(t, l) && (e.flags & 128) === 0)
                    return Lt = !1,
                        zp(t, e, l);
                Lt = (t.flags & 131072) !== 0
            }
        else
            Lt = !1,
                ot && (e.flags & 1048576) !== 0 && Bs(e, ma, e.index);
        switch (e.lanes = 0,
        e.tag) {
            case 16:
                t: {
                    var n = e.pendingProps;
                    if (t = Pl(e.elementType),
                        e.type = t,
                        typeof t == "function")
                        Sc(t) ? (n = ln(t, n),
                            e.tag = 1,
                            e = td(null, e, t, n, l)) : (e.tag = 0,
                                e = ff(null, e, t, n, l));
                    else {
                        if (t != null) {
                            var a = t.$$typeof;
                            if (a === at) {
                                e.tag = 11,
                                    e = Jo(null, e, t, n, l);
                                break t
                            } else if (a === k) {
                                e.tag = 14,
                                    e = Fo(null, e, t, n, l);
                                break t
                            }
                        }
                        throw e = Zt(t) || t,
                        Error(f(306, e, ""))
                    }
                }
                return e;
            case 0:
                return ff(t, e, e.type, e.pendingProps, l);
            case 1:
                return n = e.type,
                    a = ln(n, e.pendingProps),
                    td(t, e, n, a, l);
            case 3:
                t: {
                    if (te(e, e.stateNode.containerInfo),
                        t === null)
                        throw Error(f(387));
                    n = e.pendingProps;
                    var i = e.memoizedState;
                    a = i.element,
                        jc(t, e),
                        Ta(e, n, null, l);
                    var s = e.memoizedState;
                    if (n = s.cache,
                        El(e, wt, n),
                        n !== i.cache && xc(e, [wt], l, !0),
                        Ea(),
                        n = s.element,
                        i.isDehydrated)
                        if (i = {
                            element: n,
                            isDehydrated: !1,
                            cache: s.cache
                        },
                            e.updateQueue.baseState = i,
                            e.memoizedState = i,
                            e.flags & 256) {
                            e = ed(t, e, n, l);
                            break t
                        } else if (n !== a) {
                            a = _e(Error(f(424)), e),
                                ya(a),
                                e = ed(t, e, n, l);
                            break t
                        } else
                            for (t = e.stateNode.containerInfo,
                                t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t,
                                zt = Me(t.firstChild),
                                Jt = e,
                                ot = !0,
                                Sl = null,
                                De = !0,
                                l = $s(e, null, n, l),
                                e.child = l; l;)
                                l.flags = l.flags & -3 | 4096,
                                    l = l.sibling;
                    else {
                        if (Fl(),
                            n === a) {
                            e = el(t, e, l);
                            break t
                        }
                        $t(t, e, n, l)
                    }
                    e = e.child
                }
                return e;
            case 26:
                return Zu(t, e),
                    t === null ? (l = ph(e.type, null, e.pendingProps, null)) ? e.memoizedState = l : ot || (l = e.type,
                        t = e.pendingProps,
                        n = fi(it.current).createElement(l),
                        n[Kt] = e,
                        n[ne] = t,
                        kt(n, l, t),
                        Qt(n),
                        e.stateNode = n) : e.memoizedState = ph(e.type, t.memoizedProps, e.pendingProps, t.memoizedState),
                    null;
            case 27:
                return In(e),
                    t === null && ot && (n = e.stateNode = hh(e.type, e.pendingProps, it.current),
                        Jt = e,
                        De = !0,
                        a = zt,
                        jl(e.type) ? (Ff = a,
                            zt = Me(n.firstChild)) : zt = a),
                    $t(t, e, e.pendingProps.children, l),
                    Zu(t, e),
                    t === null && (e.flags |= 4194304),
                    e.child;
            case 5:
                return t === null && ot && ((a = n = zt) && (n = l0(n, e.type, e.pendingProps, De),
                    n !== null ? (e.stateNode = n,
                        Jt = e,
                        zt = Me(n.firstChild),
                        De = !1,
                        a = !0) : a = !1),
                    a || bl(e)),
                    In(e),
                    a = e.type,
                    i = e.pendingProps,
                    s = t !== null ? t.memoizedProps : null,
                    n = i.children,
                    Qf(a, i) ? n = null : s !== null && Qf(a, s) && (e.flags |= 32),
                    e.memoizedState !== null && (a = Gc(t, e, vp, null, null, l),
                        Xa._currentValue = a),
                    Zu(t, e),
                    $t(t, e, n, l),
                    e.child;
            case 6:
                return t === null && ot && ((t = l = zt) && (l = n0(l, e.pendingProps, De),
                    l !== null ? (e.stateNode = l,
                        Jt = e,
                        zt = null,
                        t = !0) : t = !1),
                    t || bl(e)),
                    null;
            case 13:
                return ld(t, e, l);
            case 4:
                return te(e, e.stateNode.containerInfo),
                    n = e.pendingProps,
                    t === null ? e.child = tn(e, null, n, l) : $t(t, e, n, l),
                    e.child;
            case 11:
                return Jo(t, e, e.type, e.pendingProps, l);
            case 7:
                return $t(t, e, e.pendingProps, l),
                    e.child;
            case 8:
                return $t(t, e, e.pendingProps.children, l),
                    e.child;
            case 12:
                return $t(t, e, e.pendingProps.children, l),
                    e.child;
            case 10:
                return n = e.pendingProps,
                    El(e, e.type, n.value),
                    $t(t, e, n.children, l),
                    e.child;
            case 9:
                return a = e.type._context,
                    n = e.pendingProps.children,
                    kl(e),
                    a = Ft(a),
                    n = n(a),
                    e.flags |= 1,
                    $t(t, e, n, l),
                    e.child;
            case 14:
                return Fo(t, e, e.type, e.pendingProps, l);
            case 15:
                return $o(t, e, e.type, e.pendingProps, l);
            case 19:
                return ad(t, e, l);
            case 31:
                return Op(t, e, l);
            case 22:
                return ko(t, e, l, e.pendingProps);
            case 24:
                return kl(e),
                    n = Ft(wt),
                    t === null ? (a = Uc(),
                        a === null && (a = At,
                            i = Cc(),
                            a.pooledCache = i,
                            i.refCount++,
                            i !== null && (a.pooledCacheLanes |= l),
                            a = i),
                        e.memoizedState = {
                            parent: n,
                            cache: a
                        },
                        Nc(e),
                        El(e, wt, a)) : ((t.lanes & l) !== 0 && (jc(t, e),
                            Ta(e, null, null, l),
                            Ea()),
                            a = t.memoizedState,
                            i = e.memoizedState,
                            a.parent !== n ? (a = {
                                parent: n,
                                cache: n
                            },
                                e.memoizedState = a,
                                e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a),
                                El(e, wt, n)) : (n = i.cache,
                                    El(e, wt, n),
                                    n !== a.cache && xc(e, [wt], l, !0))),
                    $t(t, e, e.pendingProps.children, l),
                    e.child;
            case 29:
                throw e.pendingProps
        }
        throw Error(f(156, e.tag))
    }
    function ll(t) {
        t.flags |= 4
    }
    function pf(t, e, l, n, a) {
        if ((e = (t.mode & 32) !== 0) && (e = !1),
            e) {
            if (t.flags |= 16777216,
                (a & 335544128) === a)
                if (t.stateNode.complete)
                    t.flags |= 8192;
                else if (Md())
                    t.flags |= 8192;
                else
                    throw Il = Du,
                    Mc
        } else
            t.flags &= -16777217
    }
    function id(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
            t.flags &= -16777217;
        else if (t.flags |= 16777216,
            !Eh(e))
            if (Md())
                t.flags |= 8192;
            else
                throw Il = Du,
                Mc
    }
    function Ju(t, e) {
        e !== null && (t.flags |= 4),
            t.flags & 16384 && (e = t.tag !== 22 ? qr() : 536870912,
                t.lanes |= e,
                Ln |= e)
    }
    function xa(t, e) {
        if (!ot)
            switch (t.tailMode) {
                case "hidden":
                    e = t.tail;
                    for (var l = null; e !== null;)
                        e.alternate !== null && (l = e),
                            e = e.sibling;
                    l === null ? t.tail = null : l.sibling = null;
                    break;
                case "collapsed":
                    l = t.tail;
                    for (var n = null; l !== null;)
                        l.alternate !== null && (n = l),
                            l = l.sibling;
                    n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null
            }
    }
    function _t(t) {
        var e = t.alternate !== null && t.alternate.child === t.child
            , l = 0
            , n = 0;
        if (e)
            for (var a = t.child; a !== null;)
                l |= a.lanes | a.childLanes,
                    n |= a.subtreeFlags & 65011712,
                    n |= a.flags & 65011712,
                    a.return = t,
                    a = a.sibling;
        else
            for (a = t.child; a !== null;)
                l |= a.lanes | a.childLanes,
                    n |= a.subtreeFlags,
                    n |= a.flags,
                    a.return = t,
                    a = a.sibling;
        return t.subtreeFlags |= n,
            t.childLanes = l,
            e
    }
    function _p(t, e, l) {
        var n = e.pendingProps;
        switch (Rc(e),
        e.tag) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return _t(e),
                    null;
            case 1:
                return _t(e),
                    null;
            case 3:
                return l = e.stateNode,
                    n = null,
                    t !== null && (n = t.memoizedState.cache),
                    e.memoizedState.cache !== n && (e.flags |= 2048),
                    Pe(wt),
                    jt(),
                    l.pendingContext && (l.context = l.pendingContext,
                        l.pendingContext = null),
                    (t === null || t.child === null) && (zn(e) ? ll(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024,
                        Oc())),
                    _t(e),
                    null;
            case 26:
                var a = e.type
                    , i = e.memoizedState;
                return t === null ? (ll(e),
                    i !== null ? (_t(e),
                        id(e, i)) : (_t(e),
                            pf(e, a, null, n, l))) : i ? i !== t.memoizedState ? (ll(e),
                                _t(e),
                                id(e, i)) : (_t(e),
                                    e.flags &= -16777217) : (t = t.memoizedProps,
                                        t !== n && ll(e),
                                        _t(e),
                                        pf(e, a, t, n, l)),
                    null;
            case 27:
                if (au(e),
                    l = it.current,
                    a = e.type,
                    t !== null && e.stateNode != null)
                    t.memoizedProps !== n && ll(e);
                else {
                    if (!n) {
                        if (e.stateNode === null)
                            throw Error(f(166));
                        return _t(e),
                            null
                    }
                    t = Z.current,
                        zn(e) ? qs(e) : (t = hh(a, n, l),
                            e.stateNode = t,
                            ll(e))
                }
                return _t(e),
                    null;
            case 5:
                if (au(e),
                    a = e.type,
                    t !== null && e.stateNode != null)
                    t.memoizedProps !== n && ll(e);
                else {
                    if (!n) {
                        if (e.stateNode === null)
                            throw Error(f(166));
                        return _t(e),
                            null
                    }
                    if (i = Z.current,
                        zn(e))
                        qs(e);
                    else {
                        var s = fi(it.current);
                        switch (i) {
                            case 1:
                                i = s.createElementNS("http://www.w3.org/2000/svg", a);
                                break;
                            case 2:
                                i = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                                break;
                            default:
                                switch (a) {
                                    case "svg":
                                        i = s.createElementNS("http://www.w3.org/2000/svg", a);
                                        break;
                                    case "math":
                                        i = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                                        break;
                                    case "script":
                                        i = s.createElement("div"),
                                            i.innerHTML = "<script><\/script>",
                                            i = i.removeChild(i.firstChild);
                                        break;
                                    case "select":
                                        i = typeof n.is == "string" ? s.createElement("select", {
                                            is: n.is
                                        }) : s.createElement("select"),
                                            n.multiple ? i.multiple = !0 : n.size && (i.size = n.size);
                                        break;
                                    default:
                                        i = typeof n.is == "string" ? s.createElement(a, {
                                            is: n.is
                                        }) : s.createElement(a)
                                }
                        }
                        i[Kt] = e,
                            i[ne] = n;
                        t: for (s = e.child; s !== null;) {
                            if (s.tag === 5 || s.tag === 6)
                                i.appendChild(s.stateNode);
                            else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                                s.child.return = s,
                                    s = s.child;
                                continue
                            }
                            if (s === e)
                                break t;
                            for (; s.sibling === null;) {
                                if (s.return === null || s.return === e)
                                    break t;
                                s = s.return
                            }
                            s.sibling.return = s.return,
                                s = s.sibling
                        }
                        e.stateNode = i;
                        t: switch (kt(i, a, n),
                        a) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                n = !!n.autoFocus;
                                break t;
                            case "img":
                                n = !0;
                                break t;
                            default:
                                n = !1
                        }
                        n && ll(e)
                    }
                }
                return _t(e),
                    pf(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
                    null;
            case 6:
                if (t && e.stateNode != null)
                    t.memoizedProps !== n && ll(e);
                else {
                    if (typeof n != "string" && e.stateNode === null)
                        throw Error(f(166));
                    if (t = it.current,
                        zn(e)) {
                        if (t = e.stateNode,
                            l = e.memoizedProps,
                            n = null,
                            a = Jt,
                            a !== null)
                            switch (a.tag) {
                                case 27:
                                case 5:
                                    n = a.memoizedProps
                            }
                        t[Kt] = e,
                            t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || lh(t.nodeValue, l)),
                            t || bl(e, !0)
                    } else
                        t = fi(t).createTextNode(n),
                            t[Kt] = e,
                            e.stateNode = t
                }
                return _t(e),
                    null;
            case 31:
                if (l = e.memoizedState,
                    t === null || t.memoizedState !== null) {
                    if (n = zn(e),
                        l !== null) {
                        if (t === null) {
                            if (!n)
                                throw Error(f(318));
                            if (t = e.memoizedState,
                                t = t !== null ? t.dehydrated : null,
                                !t)
                                throw Error(f(557));
                            t[Kt] = e
                        } else
                            Fl(),
                                (e.flags & 128) === 0 && (e.memoizedState = null),
                                e.flags |= 4;
                        _t(e),
                            t = !1
                    } else
                        l = Oc(),
                            t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l),
                            t = !0;
                    if (!t)
                        return e.flags & 256 ? (be(e),
                            e) : (be(e),
                                null);
                    if ((e.flags & 128) !== 0)
                        throw Error(f(558))
                }
                return _t(e),
                    null;
            case 13:
                if (n = e.memoizedState,
                    t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                    if (a = zn(e),
                        n !== null && n.dehydrated !== null) {
                        if (t === null) {
                            if (!a)
                                throw Error(f(318));
                            if (a = e.memoizedState,
                                a = a !== null ? a.dehydrated : null,
                                !a)
                                throw Error(f(317));
                            a[Kt] = e
                        } else
                            Fl(),
                                (e.flags & 128) === 0 && (e.memoizedState = null),
                                e.flags |= 4;
                        _t(e),
                            a = !1
                    } else
                        a = Oc(),
                            t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a),
                            a = !0;
                    if (!a)
                        return e.flags & 256 ? (be(e),
                            e) : (be(e),
                                null)
                }
                return be(e),
                    (e.flags & 128) !== 0 ? (e.lanes = l,
                        e) : (l = n !== null,
                            t = t !== null && t.memoizedState !== null,
                            l && (n = e.child,
                                a = null,
                                n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool),
                                i = null,
                                n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool),
                                i !== a && (n.flags |= 2048)),
                            l !== t && l && (e.child.flags |= 8192),
                            Ju(e, e.updateQueue),
                            _t(e),
                            null);
            case 4:
                return jt(),
                    t === null && qf(e.stateNode.containerInfo),
                    _t(e),
                    null;
            case 10:
                return Pe(e.type),
                    _t(e),
                    null;
            case 19:
                if (j(Ht),
                    n = e.memoizedState,
                    n === null)
                    return _t(e),
                        null;
                if (a = (e.flags & 128) !== 0,
                    i = n.rendering,
                    i === null)
                    if (a)
                        xa(n, !1);
                    else {
                        if (Nt !== 0 || t !== null && (t.flags & 128) !== 0)
                            for (t = e.child; t !== null;) {
                                if (i = ju(t),
                                    i !== null) {
                                    for (e.flags |= 128,
                                        xa(n, !1),
                                        t = i.updateQueue,
                                        e.updateQueue = t,
                                        Ju(e, t),
                                        e.subtreeFlags = 0,
                                        t = l,
                                        l = e.child; l !== null;)
                                        Ns(l, t),
                                            l = l.sibling;
                                    return X(Ht, Ht.current & 1 | 2),
                                        ot && ke(e, n.treeForkCount),
                                        e.child
                                }
                                t = t.sibling
                            }
                        n.tail !== null && me() > Pu && (e.flags |= 128,
                            a = !0,
                            xa(n, !1),
                            e.lanes = 4194304)
                    }
                else {
                    if (!a)
                        if (t = ju(i),
                            t !== null) {
                            if (e.flags |= 128,
                                a = !0,
                                t = t.updateQueue,
                                e.updateQueue = t,
                                Ju(e, t),
                                xa(n, !0),
                                n.tail === null && n.tailMode === "hidden" && !i.alternate && !ot)
                                return _t(e),
                                    null
                        } else
                            2 * me() - n.renderingStartTime > Pu && l !== 536870912 && (e.flags |= 128,
                                a = !0,
                                xa(n, !1),
                                e.lanes = 4194304);
                    n.isBackwards ? (i.sibling = e.child,
                        e.child = i) : (t = n.last,
                            t !== null ? t.sibling = i : e.child = i,
                            n.last = i)
                }
                return n.tail !== null ? (t = n.tail,
                    n.rendering = t,
                    n.tail = t.sibling,
                    n.renderingStartTime = me(),
                    t.sibling = null,
                    l = Ht.current,
                    X(Ht, a ? l & 1 | 2 : l & 1),
                    ot && ke(e, n.treeForkCount),
                    t) : (_t(e),
                        null);
            case 22:
            case 23:
                return be(e),
                    qc(),
                    n = e.memoizedState !== null,
                    t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192),
                    n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (_t(e),
                        e.subtreeFlags & 6 && (e.flags |= 8192)) : _t(e),
                    l = e.updateQueue,
                    l !== null && Ju(e, l.retryQueue),
                    l = null,
                    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
                    n = null,
                    e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
                    n !== l && (e.flags |= 2048),
                    t !== null && j(Wl),
                    null;
            case 24:
                return l = null,
                    t !== null && (l = t.memoizedState.cache),
                    e.memoizedState.cache !== l && (e.flags |= 2048),
                    Pe(wt),
                    _t(e),
                    null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(f(156, e.tag))
    }
    function xp(t, e) {
        switch (Rc(e),
        e.tag) {
            case 1:
                return t = e.flags,
                    t & 65536 ? (e.flags = t & -65537 | 128,
                        e) : null;
            case 3:
                return Pe(wt),
                    jt(),
                    t = e.flags,
                    (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128,
                        e) : null;
            case 26:
            case 27:
            case 5:
                return au(e),
                    null;
            case 31:
                if (e.memoizedState !== null) {
                    if (be(e),
                        e.alternate === null)
                        throw Error(f(340));
                    Fl()
                }
                return t = e.flags,
                    t & 65536 ? (e.flags = t & -65537 | 128,
                        e) : null;
            case 13:
                if (be(e),
                    t = e.memoizedState,
                    t !== null && t.dehydrated !== null) {
                    if (e.alternate === null)
                        throw Error(f(340));
                    Fl()
                }
                return t = e.flags,
                    t & 65536 ? (e.flags = t & -65537 | 128,
                        e) : null;
            case 19:
                return j(Ht),
                    null;
            case 4:
                return jt(),
                    null;
            case 10:
                return Pe(e.type),
                    null;
            case 22:
            case 23:
                return be(e),
                    qc(),
                    t !== null && j(Wl),
                    t = e.flags,
                    t & 65536 ? (e.flags = t & -65537 | 128,
                        e) : null;
            case 24:
                return Pe(wt),
                    null;
            case 25:
                return null;
            default:
                return null
        }
    }
    function cd(t, e) {
        switch (Rc(e),
        e.tag) {
            case 3:
                Pe(wt),
                    jt();
                break;
            case 26:
            case 27:
            case 5:
                au(e);
                break;
            case 4:
                jt();
                break;
            case 31:
                e.memoizedState !== null && be(e);
                break;
            case 13:
                be(e);
                break;
            case 19:
                j(Ht);
                break;
            case 10:
                Pe(e.type);
                break;
            case 22:
            case 23:
                be(e),
                    qc(),
                    t !== null && j(Wl);
                break;
            case 24:
                Pe(wt)
        }
    }
    function Ca(t, e) {
        try {
            var l = e.updateQueue
                , n = l !== null ? l.lastEffect : null;
            if (n !== null) {
                var a = n.next;
                l = a;
                do {
                    if ((l.tag & t) === t) {
                        n = void 0;
                        var i = l.create
                            , s = l.inst;
                        n = i(),
                            s.destroy = n
                    }
                    l = l.next
                } while (l !== a)
            }
        } catch (h) {
            bt(e, e.return, h)
        }
    }
    function _l(t, e, l) {
        try {
            var n = e.updateQueue
                , a = n !== null ? n.lastEffect : null;
            if (a !== null) {
                var i = a.next;
                n = i;
                do {
                    if ((n.tag & t) === t) {
                        var s = n.inst
                            , h = s.destroy;
                        if (h !== void 0) {
                            s.destroy = void 0,
                                a = e;
                            var v = l
                                , O = h;
                            try {
                                O()
                            } catch (M) {
                                bt(a, v, M)
                            }
                        }
                    }
                    n = n.next
                } while (n !== i)
            }
        } catch (M) {
            bt(e, e.return, M)
        }
    }
    function fd(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var l = t.stateNode;
            try {
                Ws(e, l)
            } catch (n) {
                bt(t, t.return, n)
            }
        }
    }
    function rd(t, e, l) {
        l.props = ln(t.type, t.memoizedProps),
            l.state = t.memoizedState;
        try {
            l.componentWillUnmount()
        } catch (n) {
            bt(t, e, n)
        }
    }
    function Da(t, e) {
        try {
            var l = t.ref;
            if (l !== null) {
                switch (t.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var n = t.stateNode;
                        break;
                    case 30:
                        n = t.stateNode;
                        break;
                    default:
                        n = t.stateNode
                }
                typeof l == "function" ? t.refCleanup = l(n) : l.current = n
            }
        } catch (a) {
            bt(t, e, a)
        }
    }
    function Qe(t, e) {
        var l = t.ref
            , n = t.refCleanup;
        if (l !== null)
            if (typeof n == "function")
                try {
                    n()
                } catch (a) {
                    bt(t, e, a)
                } finally {
                    t.refCleanup = null,
                        t = t.alternate,
                        t != null && (t.refCleanup = null)
                }
            else if (typeof l == "function")
                try {
                    l(null)
                } catch (a) {
                    bt(t, e, a)
                }
            else
                l.current = null
    }
    function sd(t) {
        var e = t.type
            , l = t.memoizedProps
            , n = t.stateNode;
        try {
            t: switch (e) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    l.autoFocus && n.focus();
                    break t;
                case "img":
                    l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet)
            }
        } catch (a) {
            bt(t, t.return, a)
        }
    }
    function vf(t, e, l) {
        try {
            var n = t.stateNode;
            kp(n, t.type, l, e),
                n[ne] = e
        } catch (a) {
            bt(t, t.return, a)
        }
    }
    function od(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && jl(t.type) || t.tag === 4
    }
    function gf(t) {
        t: for (; ;) {
            for (; t.sibling === null;) {
                if (t.return === null || od(t.return))
                    return null;
                t = t.return
            }
            for (t.sibling.return = t.return,
                t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
                if (t.tag === 27 && jl(t.type) || t.flags & 2 || t.child === null || t.tag === 4)
                    continue t;
                t.child.return = t,
                    t = t.child
            }
            if (!(t.flags & 2))
                return t.stateNode
        }
    }
    function Sf(t, e, l) {
        var n = t.tag;
        if (n === 5 || n === 6)
            t = t.stateNode,
                e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
                    e.appendChild(t),
                    l = l._reactRootContainer,
                    l != null || e.onclick !== null || (e.onclick = Je));
        else if (n !== 4 && (n === 27 && jl(t.type) && (l = t.stateNode,
            e = null),
            t = t.child,
            t !== null))
            for (Sf(t, e, l),
                t = t.sibling; t !== null;)
                Sf(t, e, l),
                    t = t.sibling
    }
    function Fu(t, e, l) {
        var n = t.tag;
        if (n === 5 || n === 6)
            t = t.stateNode,
                e ? l.insertBefore(t, e) : l.appendChild(t);
        else if (n !== 4 && (n === 27 && jl(t.type) && (l = t.stateNode),
            t = t.child,
            t !== null))
            for (Fu(t, e, l),
                t = t.sibling; t !== null;)
                Fu(t, e, l),
                    t = t.sibling
    }
    function dd(t) {
        var e = t.stateNode
            , l = t.memoizedProps;
        try {
            for (var n = t.type, a = e.attributes; a.length;)
                e.removeAttributeNode(a[0]);
            kt(e, n, l),
                e[Kt] = t,
                e[ne] = l
        } catch (i) {
            bt(t, t.return, i)
        }
    }
    var nl = !1
        , Yt = !1
        , bf = !1
        , hd = typeof WeakSet == "function" ? WeakSet : Set
        , Vt = null;
    function Cp(t, e) {
        if (t = t.containerInfo,
            Gf = yi,
            t = As(t),
            dc(t)) {
            if ("selectionStart" in t)
                var l = {
                    start: t.selectionStart,
                    end: t.selectionEnd
                };
            else
                t: {
                    l = (l = t.ownerDocument) && l.defaultView || window;
                    var n = l.getSelection && l.getSelection();
                    if (n && n.rangeCount !== 0) {
                        l = n.anchorNode;
                        var a = n.anchorOffset
                            , i = n.focusNode;
                        n = n.focusOffset;
                        try {
                            l.nodeType,
                                i.nodeType
                        } catch {
                            l = null;
                            break t
                        }
                        var s = 0
                            , h = -1
                            , v = -1
                            , O = 0
                            , M = 0
                            , B = t
                            , z = null;
                        e: for (; ;) {
                            for (var C; B !== l || a !== 0 && B.nodeType !== 3 || (h = s + a),
                                B !== i || n !== 0 && B.nodeType !== 3 || (v = s + n),
                                B.nodeType === 3 && (s += B.nodeValue.length),
                                (C = B.firstChild) !== null;)
                                z = B,
                                    B = C;
                            for (; ;) {
                                if (B === t)
                                    break e;
                                if (z === l && ++O === a && (h = s),
                                    z === i && ++M === n && (v = s),
                                    (C = B.nextSibling) !== null)
                                    break;
                                B = z,
                                    z = B.parentNode
                            }
                            B = C
                        }
                        l = h === -1 || v === -1 ? null : {
                            start: h,
                            end: v
                        }
                    } else
                        l = null
                }
            l = l || {
                start: 0,
                end: 0
            }
        } else
            l = null;
        for (Xf = {
            focusedElem: t,
            selectionRange: l
        },
            yi = !1,
            Vt = e; Vt !== null;)
            if (e = Vt,
                t = e.child,
                (e.subtreeFlags & 1028) !== 0 && t !== null)
                t.return = e,
                    Vt = t;
            else
                for (; Vt !== null;) {
                    switch (e = Vt,
                    i = e.alternate,
                    t = e.flags,
                    e.tag) {
                        case 0:
                            if ((t & 4) !== 0 && (t = e.updateQueue,
                                t = t !== null ? t.events : null,
                                t !== null))
                                for (l = 0; l < t.length; l++)
                                    a = t[l],
                                        a.ref.impl = a.nextImpl;
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((t & 1024) !== 0 && i !== null) {
                                t = void 0,
                                    l = e,
                                    a = i.memoizedProps,
                                    i = i.memoizedState,
                                    n = l.stateNode;
                                try {
                                    var J = ln(l.type, a);
                                    t = n.getSnapshotBeforeUpdate(J, i),
                                        n.__reactInternalSnapshotBeforeUpdate = t
                                } catch (P) {
                                    bt(l, l.return, P)
                                }
                            }
                            break;
                        case 3:
                            if ((t & 1024) !== 0) {
                                if (t = e.stateNode.containerInfo,
                                    l = t.nodeType,
                                    l === 9)
                                    Zf(t);
                                else if (l === 1)
                                    switch (t.nodeName) {
                                        case "HEAD":
                                        case "HTML":
                                        case "BODY":
                                            Zf(t);
                                            break;
                                        default:
                                            t.textContent = ""
                                    }
                            }
                            break;
                        case 5:
                        case 26:
                        case 27:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            if ((t & 1024) !== 0)
                                throw Error(f(163))
                    }
                    if (t = e.sibling,
                        t !== null) {
                        t.return = e.return,
                            Vt = t;
                        break
                    }
                    Vt = e.return
                }
    }
    function md(t, e, l) {
        var n = l.flags;
        switch (l.tag) {
            case 0:
            case 11:
            case 15:
                ul(t, l),
                    n & 4 && Ca(5, l);
                break;
            case 1:
                if (ul(t, l),
                    n & 4)
                    if (t = l.stateNode,
                        e === null)
                        try {
                            t.componentDidMount()
                        } catch (s) {
                            bt(l, l.return, s)
                        }
                    else {
                        var a = ln(l.type, e.memoizedProps);
                        e = e.memoizedState;
                        try {
                            t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate)
                        } catch (s) {
                            bt(l, l.return, s)
                        }
                    }
                n & 64 && fd(l),
                    n & 512 && Da(l, l.return);
                break;
            case 3:
                if (ul(t, l),
                    n & 64 && (t = l.updateQueue,
                        t !== null)) {
                    if (e = null,
                        l.child !== null)
                        switch (l.child.tag) {
                            case 27:
                            case 5:
                                e = l.child.stateNode;
                                break;
                            case 1:
                                e = l.child.stateNode
                        }
                    try {
                        Ws(t, e)
                    } catch (s) {
                        bt(l, l.return, s)
                    }
                }
                break;
            case 27:
                e === null && n & 4 && dd(l);
            case 26:
            case 5:
                ul(t, l),
                    e === null && n & 4 && sd(l),
                    n & 512 && Da(l, l.return);
                break;
            case 12:
                ul(t, l);
                break;
            case 31:
                ul(t, l),
                    n & 4 && vd(t, l);
                break;
            case 13:
                ul(t, l),
                    n & 4 && gd(t, l),
                    n & 64 && (t = l.memoizedState,
                        t !== null && (t = t.dehydrated,
                            t !== null && (l = qp.bind(null, l),
                                a0(t, l))));
                break;
            case 22:
                if (n = l.memoizedState !== null || nl,
                    !n) {
                    e = e !== null && e.memoizedState !== null || Yt,
                        a = nl;
                    var i = Yt;
                    nl = n,
                        (Yt = e) && !i ? il(t, l, (l.subtreeFlags & 8772) !== 0) : ul(t, l),
                        nl = a,
                        Yt = i
                }
                break;
            case 30:
                break;
            default:
                ul(t, l)
        }
    }
    function yd(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null,
            yd(e)),
            t.child = null,
            t.deletions = null,
            t.sibling = null,
            t.tag === 5 && (e = t.stateNode,
                e !== null && $i(e)),
            t.stateNode = null,
            t.return = null,
            t.dependencies = null,
            t.memoizedProps = null,
            t.memoizedState = null,
            t.pendingProps = null,
            t.stateNode = null,
            t.updateQueue = null
    }
    var xt = null
        , ue = !1;
    function al(t, e, l) {
        for (l = l.child; l !== null;)
            pd(t, e, l),
                l = l.sibling
    }
    function pd(t, e, l) {
        if (ye && typeof ye.onCommitFiberUnmount == "function")
            try {
                ye.onCommitFiberUnmount(ta, l)
            } catch { }
        switch (l.tag) {
            case 26:
                Yt || Qe(l, e),
                    al(t, e, l),
                    l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode,
                        l.parentNode.removeChild(l));
                break;
            case 27:
                Yt || Qe(l, e);
                var n = xt
                    , a = ue;
                jl(l.type) && (xt = l.stateNode,
                    ue = !1),
                    al(t, e, l),
                    La(l.stateNode),
                    xt = n,
                    ue = a;
                break;
            case 5:
                Yt || Qe(l, e);
            case 6:
                if (n = xt,
                    a = ue,
                    xt = null,
                    al(t, e, l),
                    xt = n,
                    ue = a,
                    xt !== null)
                    if (ue)
                        try {
                            (xt.nodeType === 9 ? xt.body : xt.nodeName === "HTML" ? xt.ownerDocument.body : xt).removeChild(l.stateNode)
                        } catch (i) {
                            bt(l, e, i)
                        }
                    else
                        try {
                            xt.removeChild(l.stateNode)
                        } catch (i) {
                            bt(l, e, i)
                        }
                break;
            case 18:
                xt !== null && (ue ? (t = xt,
                    fh(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, l.stateNode),
                    Jn(t)) : fh(xt, l.stateNode));
                break;
            case 4:
                n = xt,
                    a = ue,
                    xt = l.stateNode.containerInfo,
                    ue = !0,
                    al(t, e, l),
                    xt = n,
                    ue = a;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                _l(2, l, e),
                    Yt || _l(4, l, e),
                    al(t, e, l);
                break;
            case 1:
                Yt || (Qe(l, e),
                    n = l.stateNode,
                    typeof n.componentWillUnmount == "function" && rd(l, e, n)),
                    al(t, e, l);
                break;
            case 21:
                al(t, e, l);
                break;
            case 22:
                Yt = (n = Yt) || l.memoizedState !== null,
                    al(t, e, l),
                    Yt = n;
                break;
            default:
                al(t, e, l)
        }
    }
    function vd(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
            t !== null && (t = t.memoizedState,
                t !== null))) {
            t = t.dehydrated;
            try {
                Jn(t)
            } catch (l) {
                bt(e, e.return, l)
            }
        }
    }
    function gd(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
            t !== null && (t = t.memoizedState,
                t !== null && (t = t.dehydrated,
                    t !== null))))
            try {
                Jn(t)
            } catch (l) {
                bt(e, e.return, l)
            }
    }
    function Dp(t) {
        switch (t.tag) {
            case 31:
            case 13:
            case 19:
                var e = t.stateNode;
                return e === null && (e = t.stateNode = new hd),
                    e;
            case 22:
                return t = t.stateNode,
                    e = t._retryCache,
                    e === null && (e = t._retryCache = new hd),
                    e;
            default:
                throw Error(f(435, t.tag))
        }
    }
    function $u(t, e) {
        var l = Dp(t);
        e.forEach(function (n) {
            if (!l.has(n)) {
                l.add(n);
                var a = Lp.bind(null, t, n);
                n.then(a, a)
            }
        })
    }
    function ie(t, e) {
        var l = e.deletions;
        if (l !== null)
            for (var n = 0; n < l.length; n++) {
                var a = l[n]
                    , i = t
                    , s = e
                    , h = s;
                t: for (; h !== null;) {
                    switch (h.tag) {
                        case 27:
                            if (jl(h.type)) {
                                xt = h.stateNode,
                                    ue = !1;
                                break t
                            }
                            break;
                        case 5:
                            xt = h.stateNode,
                                ue = !1;
                            break t;
                        case 3:
                        case 4:
                            xt = h.stateNode.containerInfo,
                                ue = !0;
                            break t
                    }
                    h = h.return
                }
                if (xt === null)
                    throw Error(f(160));
                pd(i, s, a),
                    xt = null,
                    ue = !1,
                    i = a.alternate,
                    i !== null && (i.return = null),
                    a.return = null
            }
        if (e.subtreeFlags & 13886)
            for (e = e.child; e !== null;)
                Sd(e, t),
                    e = e.sibling
    }
    var we = null;
    function Sd(t, e) {
        var l = t.alternate
            , n = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                ie(e, t),
                    ce(t),
                    n & 4 && (_l(3, t, t.return),
                        Ca(3, t),
                        _l(5, t, t.return));
                break;
            case 1:
                ie(e, t),
                    ce(t),
                    n & 512 && (Yt || l === null || Qe(l, l.return)),
                    n & 64 && nl && (t = t.updateQueue,
                        t !== null && (n = t.callbacks,
                            n !== null && (l = t.shared.hiddenCallbacks,
                                t.shared.hiddenCallbacks = l === null ? n : l.concat(n))));
                break;
            case 26:
                var a = we;
                if (ie(e, t),
                    ce(t),
                    n & 512 && (Yt || l === null || Qe(l, l.return)),
                    n & 4) {
                    var i = l !== null ? l.memoizedState : null;
                    if (n = t.memoizedState,
                        l === null)
                        if (n === null)
                            if (t.stateNode === null) {
                                t: {
                                    n = t.type,
                                        l = t.memoizedProps,
                                        a = a.ownerDocument || a;
                                    e: switch (n) {
                                        case "title":
                                            i = a.getElementsByTagName("title")[0],
                                                (!i || i[na] || i[Kt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = a.createElement(n),
                                                    a.head.insertBefore(i, a.querySelector("head > title"))),
                                                kt(i, n, l),
                                                i[Kt] = t,
                                                Qt(i),
                                                n = i;
                                            break t;
                                        case "link":
                                            var s = Sh("link", "href", a).get(n + (l.href || ""));
                                            if (s) {
                                                for (var h = 0; h < s.length; h++)
                                                    if (i = s[h],
                                                        i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                                                        s.splice(h, 1);
                                                        break e
                                                    }
                                            }
                                            i = a.createElement(n),
                                                kt(i, n, l),
                                                a.head.appendChild(i);
                                            break;
                                        case "meta":
                                            if (s = Sh("meta", "content", a).get(n + (l.content || ""))) {
                                                for (h = 0; h < s.length; h++)
                                                    if (i = s[h],
                                                        i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                                                        s.splice(h, 1);
                                                        break e
                                                    }
                                            }
                                            i = a.createElement(n),
                                                kt(i, n, l),
                                                a.head.appendChild(i);
                                            break;
                                        default:
                                            throw Error(f(468, n))
                                    }
                                    i[Kt] = t,
                                        Qt(i),
                                        n = i
                                }
                                t.stateNode = n
                            } else
                                bh(a, t.type, t.stateNode);
                        else
                            t.stateNode = gh(a, n, t.memoizedProps);
                    else
                        i !== n ? (i === null ? l.stateNode !== null && (l = l.stateNode,
                            l.parentNode.removeChild(l)) : i.count--,
                            n === null ? bh(a, t.type, t.stateNode) : gh(a, n, t.memoizedProps)) : n === null && t.stateNode !== null && vf(t, t.memoizedProps, l.memoizedProps)
                }
                break;
            case 27:
                ie(e, t),
                    ce(t),
                    n & 512 && (Yt || l === null || Qe(l, l.return)),
                    l !== null && n & 4 && vf(t, t.memoizedProps, l.memoizedProps);
                break;
            case 5:
                if (ie(e, t),
                    ce(t),
                    n & 512 && (Yt || l === null || Qe(l, l.return)),
                    t.flags & 32) {
                    a = t.stateNode;
                    try {
                        pn(a, "")
                    } catch (J) {
                        bt(t, t.return, J)
                    }
                }
                n & 4 && t.stateNode != null && (a = t.memoizedProps,
                    vf(t, a, l !== null ? l.memoizedProps : a)),
                    n & 1024 && (bf = !0);
                break;
            case 6:
                if (ie(e, t),
                    ce(t),
                    n & 4) {
                    if (t.stateNode === null)
                        throw Error(f(162));
                    n = t.memoizedProps,
                        l = t.stateNode;
                    try {
                        l.nodeValue = n
                    } catch (J) {
                        bt(t, t.return, J)
                    }
                }
                break;
            case 3:
                if (oi = null,
                    a = we,
                    we = ri(e.containerInfo),
                    ie(e, t),
                    we = a,
                    ce(t),
                    n & 4 && l !== null && l.memoizedState.isDehydrated)
                    try {
                        Jn(e.containerInfo)
                    } catch (J) {
                        bt(t, t.return, J)
                    }
                bf && (bf = !1,
                    bd(t));
                break;
            case 4:
                n = we,
                    we = ri(t.stateNode.containerInfo),
                    ie(e, t),
                    ce(t),
                    we = n;
                break;
            case 12:
                ie(e, t),
                    ce(t);
                break;
            case 31:
                ie(e, t),
                    ce(t),
                    n & 4 && (n = t.updateQueue,
                        n !== null && (t.updateQueue = null,
                            $u(t, n)));
                break;
            case 13:
                ie(e, t),
                    ce(t),
                    t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Wu = me()),
                    n & 4 && (n = t.updateQueue,
                        n !== null && (t.updateQueue = null,
                            $u(t, n)));
                break;
            case 22:
                a = t.memoizedState !== null;
                var v = l !== null && l.memoizedState !== null
                    , O = nl
                    , M = Yt;
                if (nl = O || a,
                    Yt = M || v,
                    ie(e, t),
                    Yt = M,
                    nl = O,
                    ce(t),
                    n & 8192)
                    t: for (e = t.stateNode,
                        e._visibility = a ? e._visibility & -2 : e._visibility | 1,
                        a && (l === null || v || nl || Yt || nn(t)),
                        l = null,
                        e = t; ;) {
                        if (e.tag === 5 || e.tag === 26) {
                            if (l === null) {
                                v = l = e;
                                try {
                                    if (i = v.stateNode,
                                        a)
                                        s = i.style,
                                            typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
                                    else {
                                        h = v.stateNode;
                                        var B = v.memoizedProps.style
                                            , z = B != null && B.hasOwnProperty("display") ? B.display : null;
                                        h.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim()
                                    }
                                } catch (J) {
                                    bt(v, v.return, J)
                                }
                            }
                        } else if (e.tag === 6) {
                            if (l === null) {
                                v = e;
                                try {
                                    v.stateNode.nodeValue = a ? "" : v.memoizedProps
                                } catch (J) {
                                    bt(v, v.return, J)
                                }
                            }
                        } else if (e.tag === 18) {
                            if (l === null) {
                                v = e;
                                try {
                                    var C = v.stateNode;
                                    a ? rh(C, !0) : rh(v.stateNode, !1)
                                } catch (J) {
                                    bt(v, v.return, J)
                                }
                            }
                        } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                            e.child.return = e,
                                e = e.child;
                            continue
                        }
                        if (e === t)
                            break t;
                        for (; e.sibling === null;) {
                            if (e.return === null || e.return === t)
                                break t;
                            l === e && (l = null),
                                e = e.return
                        }
                        l === e && (l = null),
                            e.sibling.return = e.return,
                            e = e.sibling
                    }
                n & 4 && (n = t.updateQueue,
                    n !== null && (l = n.retryQueue,
                        l !== null && (n.retryQueue = null,
                            $u(t, l))));
                break;
            case 19:
                ie(e, t),
                    ce(t),
                    n & 4 && (n = t.updateQueue,
                        n !== null && (t.updateQueue = null,
                            $u(t, n)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                ie(e, t),
                    ce(t)
        }
    }
    function ce(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var l, n = t.return; n !== null;) {
                    if (od(n)) {
                        l = n;
                        break
                    }
                    n = n.return
                }
                if (l == null)
                    throw Error(f(160));
                switch (l.tag) {
                    case 27:
                        var a = l.stateNode
                            , i = gf(t);
                        Fu(t, i, a);
                        break;
                    case 5:
                        var s = l.stateNode;
                        l.flags & 32 && (pn(s, ""),
                            l.flags &= -33);
                        var h = gf(t);
                        Fu(t, h, s);
                        break;
                    case 3:
                    case 4:
                        var v = l.stateNode.containerInfo
                            , O = gf(t);
                        Sf(t, O, v);
                        break;
                    default:
                        throw Error(f(161))
                }
            } catch (M) {
                bt(t, t.return, M)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }
    function bd(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null;) {
                var e = t;
                bd(e),
                    e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
                    t = t.sibling
            }
    }
    function ul(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null;)
                md(t, e.alternate, e),
                    e = e.sibling
    }
    function nn(t) {
        for (t = t.child; t !== null;) {
            var e = t;
            switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    _l(4, e, e.return),
                        nn(e);
                    break;
                case 1:
                    Qe(e, e.return);
                    var l = e.stateNode;
                    typeof l.componentWillUnmount == "function" && rd(e, e.return, l),
                        nn(e);
                    break;
                case 27:
                    La(e.stateNode);
                case 26:
                case 5:
                    Qe(e, e.return),
                        nn(e);
                    break;
                case 22:
                    e.memoizedState === null && nn(e);
                    break;
                case 30:
                    nn(e);
                    break;
                default:
                    nn(e)
            }
            t = t.sibling
        }
    }
    function il(t, e, l) {
        for (l = l && (e.subtreeFlags & 8772) !== 0,
            e = e.child; e !== null;) {
            var n = e.alternate
                , a = t
                , i = e
                , s = i.flags;
            switch (i.tag) {
                case 0:
                case 11:
                case 15:
                    il(a, i, l),
                        Ca(4, i);
                    break;
                case 1:
                    if (il(a, i, l),
                        n = i,
                        a = n.stateNode,
                        typeof a.componentDidMount == "function")
                        try {
                            a.componentDidMount()
                        } catch (O) {
                            bt(n, n.return, O)
                        }
                    if (n = i,
                        a = n.updateQueue,
                        a !== null) {
                        var h = n.stateNode;
                        try {
                            var v = a.shared.hiddenCallbacks;
                            if (v !== null)
                                for (a.shared.hiddenCallbacks = null,
                                    a = 0; a < v.length; a++)
                                    ks(v[a], h)
                        } catch (O) {
                            bt(n, n.return, O)
                        }
                    }
                    l && s & 64 && fd(i),
                        Da(i, i.return);
                    break;
                case 27:
                    dd(i);
                case 26:
                case 5:
                    il(a, i, l),
                        l && n === null && s & 4 && sd(i),
                        Da(i, i.return);
                    break;
                case 12:
                    il(a, i, l);
                    break;
                case 31:
                    il(a, i, l),
                        l && s & 4 && vd(a, i);
                    break;
                case 13:
                    il(a, i, l),
                        l && s & 4 && gd(a, i);
                    break;
                case 22:
                    i.memoizedState === null && il(a, i, l),
                        Da(i, i.return);
                    break;
                case 30:
                    break;
                default:
                    il(a, i, l)
            }
            e = e.sibling
        }
    }
    function Ef(t, e) {
        var l = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
            t = null,
            e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool),
            t !== l && (t != null && t.refCount++,
                l != null && pa(l))
    }
    function Tf(t, e) {
        t = null,
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            e = e.memoizedState.cache,
            e !== t && (e.refCount++,
                t != null && pa(t))
    }
    function qe(t, e, l, n) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;)
                Ed(t, e, l, n),
                    e = e.sibling
    }
    function Ed(t, e, l, n) {
        var a = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 15:
                qe(t, e, l, n),
                    a & 2048 && Ca(9, e);
                break;
            case 1:
                qe(t, e, l, n);
                break;
            case 3:
                qe(t, e, l, n),
                    a & 2048 && (t = null,
                        e.alternate !== null && (t = e.alternate.memoizedState.cache),
                        e = e.memoizedState.cache,
                        e !== t && (e.refCount++,
                            t != null && pa(t)));
                break;
            case 12:
                if (a & 2048) {
                    qe(t, e, l, n),
                        t = e.stateNode;
                    try {
                        var i = e.memoizedProps
                            , s = i.id
                            , h = i.onPostCommit;
                        typeof h == "function" && h(s, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                    } catch (v) {
                        bt(e, e.return, v)
                    }
                } else
                    qe(t, e, l, n);
                break;
            case 31:
                qe(t, e, l, n);
                break;
            case 13:
                qe(t, e, l, n);
                break;
            case 23:
                break;
            case 22:
                i = e.stateNode,
                    s = e.alternate,
                    e.memoizedState !== null ? i._visibility & 2 ? qe(t, e, l, n) : Ua(t, e) : i._visibility & 2 ? qe(t, e, l, n) : (i._visibility |= 2,
                        Bn(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1)),
                    a & 2048 && Ef(s, e);
                break;
            case 24:
                qe(t, e, l, n),
                    a & 2048 && Tf(e.alternate, e);
                break;
            default:
                qe(t, e, l, n)
        }
    }
    function Bn(t, e, l, n, a) {
        for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1),
            e = e.child; e !== null;) {
            var i = t
                , s = e
                , h = l
                , v = n
                , O = s.flags;
            switch (s.tag) {
                case 0:
                case 11:
                case 15:
                    Bn(i, s, h, v, a),
                        Ca(8, s);
                    break;
                case 23:
                    break;
                case 22:
                    var M = s.stateNode;
                    s.memoizedState !== null ? M._visibility & 2 ? Bn(i, s, h, v, a) : Ua(i, s) : (M._visibility |= 2,
                        Bn(i, s, h, v, a)),
                        a && O & 2048 && Ef(s.alternate, s);
                    break;
                case 24:
                    Bn(i, s, h, v, a),
                        a && O & 2048 && Tf(s.alternate, s);
                    break;
                default:
                    Bn(i, s, h, v, a)
            }
            e = e.sibling
        }
    }
    function Ua(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) {
                var l = t
                    , n = e
                    , a = n.flags;
                switch (n.tag) {
                    case 22:
                        Ua(l, n),
                            a & 2048 && Ef(n.alternate, n);
                        break;
                    case 24:
                        Ua(l, n),
                            a & 2048 && Tf(n.alternate, n);
                        break;
                    default:
                        Ua(l, n)
                }
                e = e.sibling
            }
    }
    var Ma = 8192;
    function wn(t, e, l) {
        if (t.subtreeFlags & Ma)
            for (t = t.child; t !== null;)
                Td(t, e, l),
                    t = t.sibling
    }
    function Td(t, e, l) {
        switch (t.tag) {
            case 26:
                wn(t, e, l),
                    t.flags & Ma && t.memoizedState !== null && p0(l, we, t.memoizedState, t.memoizedProps);
                break;
            case 5:
                wn(t, e, l);
                break;
            case 3:
            case 4:
                var n = we;
                we = ri(t.stateNode.containerInfo),
                    wn(t, e, l),
                    we = n;
                break;
            case 22:
                t.memoizedState === null && (n = t.alternate,
                    n !== null && n.memoizedState !== null ? (n = Ma,
                        Ma = 16777216,
                        wn(t, e, l),
                        Ma = n) : wn(t, e, l));
                break;
            default:
                wn(t, e, l)
        }
    }
    function Rd(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child,
            t !== null)) {
            e.child = null;
            do
                e = t.sibling,
                    t.sibling = null,
                    t = e;
            while (t !== null)
        }
    }
    function Na(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var n = e[l];
                    Vt = n,
                        Od(n, t)
                }
            Rd(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;)
                Ad(t),
                    t = t.sibling
    }
    function Ad(t) {
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                Na(t),
                    t.flags & 2048 && _l(9, t, t.return);
                break;
            case 3:
                Na(t);
                break;
            case 12:
                Na(t);
                break;
            case 22:
                var e = t.stateNode;
                t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3,
                    ku(t)) : Na(t);
                break;
            default:
                Na(t)
        }
    }
    function ku(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var n = e[l];
                    Vt = n,
                        Od(n, t)
                }
            Rd(t)
        }
        for (t = t.child; t !== null;) {
            switch (e = t,
            e.tag) {
                case 0:
                case 11:
                case 15:
                    _l(8, e, e.return),
                        ku(e);
                    break;
                case 22:
                    l = e.stateNode,
                        l._visibility & 2 && (l._visibility &= -3,
                            ku(e));
                    break;
                default:
                    ku(e)
            }
            t = t.sibling
        }
    }
    function Od(t, e) {
        for (; Vt !== null;) {
            var l = Vt;
            switch (l.tag) {
                case 0:
                case 11:
                case 15:
                    _l(8, l, e);
                    break;
                case 23:
                case 22:
                    if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
                        var n = l.memoizedState.cachePool.pool;
                        n != null && n.refCount++
                    }
                    break;
                case 24:
                    pa(l.memoizedState.cache)
            }
            if (n = l.child,
                n !== null)
                n.return = l,
                    Vt = n;
            else
                t: for (l = t; Vt !== null;) {
                    n = Vt;
                    var a = n.sibling
                        , i = n.return;
                    if (yd(n),
                        n === l) {
                        Vt = null;
                        break t
                    }
                    if (a !== null) {
                        a.return = i,
                            Vt = a;
                        break t
                    }
                    Vt = i
                }
        }
    }
    var Up = {
        getCacheForType: function (t) {
            var e = Ft(wt)
                , l = e.data.get(t);
            return l === void 0 && (l = t(),
                e.data.set(t, l)),
                l
        },
        cacheSignal: function () {
            return Ft(wt).controller.signal
        }
    }
        , Mp = typeof WeakMap == "function" ? WeakMap : Map
        , yt = 0
        , At = null
        , ct = null
        , rt = 0
        , St = 0
        , Ee = null
        , xl = !1
        , qn = !1
        , Rf = !1
        , cl = 0
        , Nt = 0
        , Cl = 0
        , an = 0
        , Af = 0
        , Te = 0
        , Ln = 0
        , ja = null
        , fe = null
        , Of = !1
        , Wu = 0
        , zd = 0
        , Pu = 1 / 0
        , Iu = null
        , Dl = null
        , Xt = 0
        , Ul = null
        , Yn = null
        , fl = 0
        , zf = 0
        , _f = null
        , _d = null
        , Ha = 0
        , xf = null;
    function Re() {
        return (yt & 2) !== 0 && rt !== 0 ? rt & -rt : U.T !== null ? jf() : Xr()
    }
    function xd() {
        if (Te === 0)
            if ((rt & 536870912) === 0 || ot) {
                var t = cu;
                cu <<= 1,
                    (cu & 3932160) === 0 && (cu = 262144),
                    Te = t
            } else
                Te = 536870912;
        return t = Se.current,
            t !== null && (t.flags |= 32),
            Te
    }
    function re(t, e, l) {
        (t === At && (St === 2 || St === 9) || t.cancelPendingCommit !== null) && (Gn(t, 0),
            Ml(t, rt, Te, !1)),
            la(t, l),
            ((yt & 2) === 0 || t !== At) && (t === At && ((yt & 2) === 0 && (an |= l),
                Nt === 4 && Ml(t, rt, Te, !1)),
                Ve(t))
    }
    function Cd(t, e, l) {
        if ((yt & 6) !== 0)
            throw Error(f(327));
        var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || ea(t, e)
            , a = n ? Hp(t, e) : Df(t, e, !0)
            , i = n;
        do {
            if (a === 0) {
                qn && !n && Ml(t, e, 0, !1);
                break
            } else {
                if (l = t.current.alternate,
                    i && !Np(l)) {
                    a = Df(t, e, !1),
                        i = !1;
                    continue
                }
                if (a === 2) {
                    if (i = e,
                        t.errorRecoveryDisabledLanes & i)
                        var s = 0;
                    else
                        s = t.pendingLanes & -536870913,
                            s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
                    if (s !== 0) {
                        e = s;
                        t: {
                            var h = t;
                            a = ja;
                            var v = h.current.memoizedState.isDehydrated;
                            if (v && (Gn(h, s).flags |= 256),
                                s = Df(h, s, !1),
                                s !== 2) {
                                if (Rf && !v) {
                                    h.errorRecoveryDisabledLanes |= i,
                                        an |= i,
                                        a = 4;
                                    break t
                                }
                                i = fe,
                                    fe = a,
                                    i !== null && (fe === null ? fe = i : fe.push.apply(fe, i))
                            }
                            a = s
                        }
                        if (i = !1,
                            a !== 2)
                            continue
                    }
                }
                if (a === 1) {
                    Gn(t, 0),
                        Ml(t, e, 0, !0);
                    break
                }
                t: {
                    switch (n = t,
                    i = a,
                    i) {
                        case 0:
                        case 1:
                            throw Error(f(345));
                        case 4:
                            if ((e & 4194048) !== e)
                                break;
                        case 6:
                            Ml(n, e, Te, !xl);
                            break t;
                        case 2:
                            fe = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(f(329))
                    }
                    if ((e & 62914560) === e && (a = Wu + 300 - me(),
                        10 < a)) {
                        if (Ml(n, e, Te, !xl),
                            ru(n, 0, !0) !== 0)
                            break t;
                        fl = e,
                            n.timeoutHandle = ih(Dd.bind(null, n, l, fe, Iu, Of, e, Te, an, Ln, xl, i, "Throttled", -0, 0), a);
                        break t
                    }
                    Dd(n, l, fe, Iu, Of, e, Te, an, Ln, xl, i, null, -0, 0)
                }
            }
            break
        } while (!0);
        Ve(t)
    }
    function Dd(t, e, l, n, a, i, s, h, v, O, M, B, z, C) {
        if (t.timeoutHandle = -1,
            B = e.subtreeFlags,
            B & 8192 || (B & 16785408) === 16785408) {
            B = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Je
            },
                Td(e, i, B);
            var J = (i & 62914560) === i ? Wu - me() : (i & 4194048) === i ? zd - me() : 0;
            if (J = v0(B, J),
                J !== null) {
                fl = i,
                    t.cancelPendingCommit = J(qd.bind(null, t, e, i, l, n, a, s, h, v, M, B, null, z, C)),
                    Ml(t, i, s, !O);
                return
            }
        }
        qd(t, e, i, l, n, a, s, h, v)
    }
    function Np(t) {
        for (var e = t; ;) {
            var l = e.tag;
            if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue,
                l !== null && (l = l.stores,
                    l !== null)))
                for (var n = 0; n < l.length; n++) {
                    var a = l[n]
                        , i = a.getSnapshot;
                    a = a.value;
                    try {
                        if (!ve(i(), a))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (l = e.child,
                e.subtreeFlags & 16384 && l !== null)
                l.return = e,
                    e = l;
            else {
                if (e === t)
                    break;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t)
                        return !0;
                    e = e.return
                }
                e.sibling.return = e.return,
                    e = e.sibling
            }
        }
        return !0
    }
    function Ml(t, e, l, n) {
        e &= ~Af,
            e &= ~an,
            t.suspendedLanes |= e,
            t.pingedLanes &= ~e,
            n && (t.warmLanes |= e),
            n = t.expirationTimes;
        for (var a = e; 0 < a;) {
            var i = 31 - pe(a)
                , s = 1 << i;
            n[i] = -1,
                a &= ~s
        }
        l !== 0 && Lr(t, l, e)
    }
    function ti() {
        return (yt & 6) === 0 ? (Ba(0),
            !1) : !0
    }
    function Cf() {
        if (ct !== null) {
            if (St === 0)
                var t = ct.return;
            else
                t = ct,
                    We = $l = null,
                    Vc(t),
                    Un = null,
                    ga = 0,
                    t = ct;
            for (; t !== null;)
                cd(t.alternate, t),
                    t = t.return;
            ct = null
        }
    }
    function Gn(t, e) {
        var l = t.timeoutHandle;
        l !== -1 && (t.timeoutHandle = -1,
            Ip(l)),
            l = t.cancelPendingCommit,
            l !== null && (t.cancelPendingCommit = null,
                l()),
            fl = 0,
            Cf(),
            At = t,
            ct = l = $e(t.current, null),
            rt = e,
            St = 0,
            Ee = null,
            xl = !1,
            qn = ea(t, e),
            Rf = !1,
            Ln = Te = Af = an = Cl = Nt = 0,
            fe = ja = null,
            Of = !1,
            (e & 8) !== 0 && (e |= e & 32);
        var n = t.entangledLanes;
        if (n !== 0)
            for (t = t.entanglements,
                n &= e; 0 < n;) {
                var a = 31 - pe(n)
                    , i = 1 << a;
                e |= t[a],
                    n &= ~i
            }
        return cl = e,
            Eu(),
            l
    }
    function Ud(t, e) {
        et = null,
            U.H = za,
            e === Dn || e === Cu ? (e = Ks(),
                St = 3) : e === Mc ? (e = Ks(),
                    St = 4) : St = e === cf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1,
            Ee = e,
            ct === null && (Nt = 1,
                Qu(t, _e(e, t.current)))
    }
    function Md() {
        var t = Se.current;
        return t === null ? !0 : (rt & 4194048) === rt ? Ue === null : (rt & 62914560) === rt || (rt & 536870912) !== 0 ? t === Ue : !1
    }
    function Nd() {
        var t = U.H;
        return U.H = za,
            t === null ? za : t
    }
    function jd() {
        var t = U.A;
        return U.A = Up,
            t
    }
    function ei() {
        Nt = 4,
            xl || (rt & 4194048) !== rt && Se.current !== null || (qn = !0),
            (Cl & 134217727) === 0 && (an & 134217727) === 0 || At === null || Ml(At, rt, Te, !1)
    }
    function Df(t, e, l) {
        var n = yt;
        yt |= 2;
        var a = Nd()
            , i = jd();
        (At !== t || rt !== e) && (Iu = null,
            Gn(t, e)),
            e = !1;
        var s = Nt;
        t: do
            try {
                if (St !== 0 && ct !== null) {
                    var h = ct
                        , v = Ee;
                    switch (St) {
                        case 8:
                            Cf(),
                                s = 6;
                            break t;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            Se.current === null && (e = !0);
                            var O = St;
                            if (St = 0,
                                Ee = null,
                                Xn(t, h, v, O),
                                l && qn) {
                                s = 0;
                                break t
                            }
                            break;
                        default:
                            O = St,
                                St = 0,
                                Ee = null,
                                Xn(t, h, v, O)
                    }
                }
                jp(),
                    s = Nt;
                break
            } catch (M) {
                Ud(t, M)
            }
        while (!0);
        return e && t.shellSuspendCounter++,
            We = $l = null,
            yt = n,
            U.H = a,
            U.A = i,
            ct === null && (At = null,
                rt = 0,
                Eu()),
            s
    }
    function jp() {
        for (; ct !== null;)
            Hd(ct)
    }
    function Hp(t, e) {
        var l = yt;
        yt |= 2;
        var n = Nd()
            , a = jd();
        At !== t || rt !== e ? (Iu = null,
            Pu = me() + 500,
            Gn(t, e)) : qn = ea(t, e);
        t: do
            try {
                if (St !== 0 && ct !== null) {
                    e = ct;
                    var i = Ee;
                    e: switch (St) {
                        case 1:
                            St = 0,
                                Ee = null,
                                Xn(t, e, i, 1);
                            break;
                        case 2:
                        case 9:
                            if (Vs(i)) {
                                St = 0,
                                    Ee = null,
                                    Bd(e);
                                break
                            }
                            e = function () {
                                St !== 2 && St !== 9 || At !== t || (St = 7),
                                    Ve(t)
                            }
                                ,
                                i.then(e, e);
                            break t;
                        case 3:
                            St = 7;
                            break t;
                        case 4:
                            St = 5;
                            break t;
                        case 7:
                            Vs(i) ? (St = 0,
                                Ee = null,
                                Bd(e)) : (St = 0,
                                    Ee = null,
                                    Xn(t, e, i, 7));
                            break;
                        case 5:
                            var s = null;
                            switch (ct.tag) {
                                case 26:
                                    s = ct.memoizedState;
                                case 5:
                                case 27:
                                    var h = ct;
                                    if (s ? Eh(s) : h.stateNode.complete) {
                                        St = 0,
                                            Ee = null;
                                        var v = h.sibling;
                                        if (v !== null)
                                            ct = v;
                                        else {
                                            var O = h.return;
                                            O !== null ? (ct = O,
                                                li(O)) : ct = null
                                        }
                                        break e
                                    }
                            }
                            St = 0,
                                Ee = null,
                                Xn(t, e, i, 5);
                            break;
                        case 6:
                            St = 0,
                                Ee = null,
                                Xn(t, e, i, 6);
                            break;
                        case 8:
                            Cf(),
                                Nt = 6;
                            break t;
                        default:
                            throw Error(f(462))
                    }
                }
                Bp();
                break
            } catch (M) {
                Ud(t, M)
            }
        while (!0);
        return We = $l = null,
            U.H = n,
            U.A = a,
            yt = l,
            ct !== null ? 0 : (At = null,
                rt = 0,
                Eu(),
                Nt)
    }
    function Bp() {
        for (; ct !== null && !uy();)
            Hd(ct)
    }
    function Hd(t) {
        var e = ud(t.alternate, t, cl);
        t.memoizedProps = t.pendingProps,
            e === null ? li(t) : ct = e
    }
    function Bd(t) {
        var e = t
            , l = e.alternate;
        switch (e.tag) {
            case 15:
            case 0:
                e = Io(l, e, e.pendingProps, e.type, void 0, rt);
                break;
            case 11:
                e = Io(l, e, e.pendingProps, e.type.render, e.ref, rt);
                break;
            case 5:
                Vc(e);
            default:
                cd(l, e),
                    e = ct = Ns(e, cl),
                    e = ud(l, e, cl)
        }
        t.memoizedProps = t.pendingProps,
            e === null ? li(t) : ct = e
    }
    function Xn(t, e, l, n) {
        We = $l = null,
            Vc(e),
            Un = null,
            ga = 0;
        var a = e.return;
        try {
            if (Ap(t, a, e, l, rt)) {
                Nt = 1,
                    Qu(t, _e(l, t.current)),
                    ct = null;
                return
            }
        } catch (i) {
            if (a !== null)
                throw ct = a,
                i;
            Nt = 1,
                Qu(t, _e(l, t.current)),
                ct = null;
            return
        }
        e.flags & 32768 ? (ot || n === 1 ? t = !0 : qn || (rt & 536870912) !== 0 ? t = !1 : (xl = t = !0,
            (n === 2 || n === 9 || n === 3 || n === 6) && (n = Se.current,
                n !== null && n.tag === 13 && (n.flags |= 16384))),
            wd(e, t)) : li(e)
    }
    function li(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                wd(e, xl);
                return
            }
            t = e.return;
            var l = _p(e.alternate, e, cl);
            if (l !== null) {
                ct = l;
                return
            }
            if (e = e.sibling,
                e !== null) {
                ct = e;
                return
            }
            ct = e = t
        } while (e !== null);
        Nt === 0 && (Nt = 5)
    }
    function wd(t, e) {
        do {
            var l = xp(t.alternate, t);
            if (l !== null) {
                l.flags &= 32767,
                    ct = l;
                return
            }
            if (l = t.return,
                l !== null && (l.flags |= 32768,
                    l.subtreeFlags = 0,
                    l.deletions = null),
                !e && (t = t.sibling,
                    t !== null)) {
                ct = t;
                return
            }
            ct = t = l
        } while (t !== null);
        Nt = 6,
            ct = null
    }
    function qd(t, e, l, n, a, i, s, h, v) {
        t.cancelPendingCommit = null;
        do
            ni();
        while (Xt !== 0);
        if ((yt & 6) !== 0)
            throw Error(f(327));
        if (e !== null) {
            if (e === t.current)
                throw Error(f(177));
            if (i = e.lanes | e.childLanes,
                i |= vc,
                yy(t, l, i, s, h, v),
                t === At && (ct = At = null,
                    rt = 0),
                Yn = e,
                Ul = t,
                fl = l,
                zf = i,
                _f = a,
                _d = n,
                (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null,
                    t.callbackPriority = 0,
                    Yp(uu, function () {
                        return Qd(),
                            null
                    })) : (t.callbackNode = null,
                        t.callbackPriority = 0),
                n = (e.flags & 13878) !== 0,
                (e.subtreeFlags & 13878) !== 0 || n) {
                n = U.T,
                    U.T = null,
                    a = G.p,
                    G.p = 2,
                    s = yt,
                    yt |= 4;
                try {
                    Cp(t, e, l)
                } finally {
                    yt = s,
                        G.p = a,
                        U.T = n
                }
            }
            Xt = 1,
                Ld(),
                Yd(),
                Gd()
        }
    }
    function Ld() {
        if (Xt === 1) {
            Xt = 0;
            var t = Ul
                , e = Yn
                , l = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || l) {
                l = U.T,
                    U.T = null;
                var n = G.p;
                G.p = 2;
                var a = yt;
                yt |= 4;
                try {
                    Sd(e, t);
                    var i = Xf
                        , s = As(t.containerInfo)
                        , h = i.focusedElem
                        , v = i.selectionRange;
                    if (s !== h && h && h.ownerDocument && Rs(h.ownerDocument.documentElement, h)) {
                        if (v !== null && dc(h)) {
                            var O = v.start
                                , M = v.end;
                            if (M === void 0 && (M = O),
                                "selectionStart" in h)
                                h.selectionStart = O,
                                    h.selectionEnd = Math.min(M, h.value.length);
                            else {
                                var B = h.ownerDocument || document
                                    , z = B && B.defaultView || window;
                                if (z.getSelection) {
                                    var C = z.getSelection()
                                        , J = h.textContent.length
                                        , P = Math.min(v.start, J)
                                        , Rt = v.end === void 0 ? P : Math.min(v.end, J);
                                    !C.extend && P > Rt && (s = Rt,
                                        Rt = P,
                                        P = s);
                                    var R = Ts(h, P)
                                        , E = Ts(h, Rt);
                                    if (R && E && (C.rangeCount !== 1 || C.anchorNode !== R.node || C.anchorOffset !== R.offset || C.focusNode !== E.node || C.focusOffset !== E.offset)) {
                                        var A = B.createRange();
                                        A.setStart(R.node, R.offset),
                                            C.removeAllRanges(),
                                            P > Rt ? (C.addRange(A),
                                                C.extend(E.node, E.offset)) : (A.setEnd(E.node, E.offset),
                                                    C.addRange(A))
                                    }
                                }
                            }
                        }
                        for (B = [],
                            C = h; C = C.parentNode;)
                            C.nodeType === 1 && B.push({
                                element: C,
                                left: C.scrollLeft,
                                top: C.scrollTop
                            });
                        for (typeof h.focus == "function" && h.focus(),
                            h = 0; h < B.length; h++) {
                            var N = B[h];
                            N.element.scrollLeft = N.left,
                                N.element.scrollTop = N.top
                        }
                    }
                    yi = !!Gf,
                        Xf = Gf = null
                } finally {
                    yt = a,
                        G.p = n,
                        U.T = l
                }
            }
            t.current = e,
                Xt = 2
        }
    }
    function Yd() {
        if (Xt === 2) {
            Xt = 0;
            var t = Ul
                , e = Yn
                , l = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || l) {
                l = U.T,
                    U.T = null;
                var n = G.p;
                G.p = 2;
                var a = yt;
                yt |= 4;
                try {
                    md(t, e.alternate, e)
                } finally {
                    yt = a,
                        G.p = n,
                        U.T = l
                }
            }
            Xt = 3
        }
    }
    function Gd() {
        if (Xt === 4 || Xt === 3) {
            Xt = 0,
                iy();
            var t = Ul
                , e = Yn
                , l = fl
                , n = _d;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Xt = 5 : (Xt = 0,
                Yn = Ul = null,
                Xd(t, t.pendingLanes));
            var a = t.pendingLanes;
            if (a === 0 && (Dl = null),
                Ji(l),
                e = e.stateNode,
                ye && typeof ye.onCommitFiberRoot == "function")
                try {
                    ye.onCommitFiberRoot(ta, e, void 0, (e.current.flags & 128) === 128)
                } catch { }
            if (n !== null) {
                e = U.T,
                    a = G.p,
                    G.p = 2,
                    U.T = null;
                try {
                    for (var i = t.onRecoverableError, s = 0; s < n.length; s++) {
                        var h = n[s];
                        i(h.value, {
                            componentStack: h.stack
                        })
                    }
                } finally {
                    U.T = e,
                        G.p = a
                }
            }
            (fl & 3) !== 0 && ni(),
                Ve(t),
                a = t.pendingLanes,
                (l & 261930) !== 0 && (a & 42) !== 0 ? t === xf ? Ha++ : (Ha = 0,
                    xf = t) : Ha = 0,
                Ba(0)
        }
    }
    function Xd(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache,
            e != null && (t.pooledCache = null,
                pa(e)))
    }
    function ni() {
        return Ld(),
            Yd(),
            Gd(),
            Qd()
    }
    function Qd() {
        if (Xt !== 5)
            return !1;
        var t = Ul
            , e = zf;
        zf = 0;
        var l = Ji(fl)
            , n = U.T
            , a = G.p;
        try {
            G.p = 32 > l ? 32 : l,
                U.T = null,
                l = _f,
                _f = null;
            var i = Ul
                , s = fl;
            if (Xt = 0,
                Yn = Ul = null,
                fl = 0,
                (yt & 6) !== 0)
                throw Error(f(331));
            var h = yt;
            if (yt |= 4,
                Ad(i.current),
                Ed(i, i.current, s, l),
                yt = h,
                Ba(0, !1),
                ye && typeof ye.onPostCommitFiberRoot == "function")
                try {
                    ye.onPostCommitFiberRoot(ta, i)
                } catch { }
            return !0
        } finally {
            G.p = a,
                U.T = n,
                Xd(t, e)
        }
    }
    function Vd(t, e, l) {
        e = _e(l, e),
            e = uf(t.stateNode, e, 2),
            t = Al(t, e, 2),
            t !== null && (la(t, 2),
                Ve(t))
    }
    function bt(t, e, l) {
        if (t.tag === 3)
            Vd(t, t, l);
        else
            for (; e !== null;) {
                if (e.tag === 3) {
                    Vd(e, t, l);
                    break
                } else if (e.tag === 1) {
                    var n = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Dl === null || !Dl.has(n))) {
                        t = _e(l, t),
                            l = Zo(2),
                            n = Al(e, l, 2),
                            n !== null && (Ko(l, n, e, t),
                                la(n, 2),
                                Ve(n));
                        break
                    }
                }
                e = e.return
            }
    }
    function Uf(t, e, l) {
        var n = t.pingCache;
        if (n === null) {
            n = t.pingCache = new Mp;
            var a = new Set;
            n.set(e, a)
        } else
            a = n.get(e),
                a === void 0 && (a = new Set,
                    n.set(e, a));
        a.has(l) || (Rf = !0,
            a.add(l),
            t = wp.bind(null, t, e, l),
            e.then(t, t))
    }
    function wp(t, e, l) {
        var n = t.pingCache;
        n !== null && n.delete(e),
            t.pingedLanes |= t.suspendedLanes & l,
            t.warmLanes &= ~l,
            At === t && (rt & l) === l && (Nt === 4 || Nt === 3 && (rt & 62914560) === rt && 300 > me() - Wu ? (yt & 2) === 0 && Gn(t, 0) : Af |= l,
                Ln === rt && (Ln = 0)),
            Ve(t)
    }
    function Zd(t, e) {
        e === 0 && (e = qr()),
            t = Kl(t, e),
            t !== null && (la(t, e),
                Ve(t))
    }
    function qp(t) {
        var e = t.memoizedState
            , l = 0;
        e !== null && (l = e.retryLane),
            Zd(t, l)
    }
    function Lp(t, e) {
        var l = 0;
        switch (t.tag) {
            case 31:
            case 13:
                var n = t.stateNode
                    , a = t.memoizedState;
                a !== null && (l = a.retryLane);
                break;
            case 19:
                n = t.stateNode;
                break;
            case 22:
                n = t.stateNode._retryCache;
                break;
            default:
                throw Error(f(314))
        }
        n !== null && n.delete(e),
            Zd(t, l)
    }
    function Yp(t, e) {
        return Qi(t, e)
    }
    var ai = null
        , Qn = null
        , Mf = !1
        , ui = !1
        , Nf = !1
        , Nl = 0;
    function Ve(t) {
        t !== Qn && t.next === null && (Qn === null ? ai = Qn = t : Qn = Qn.next = t),
            ui = !0,
            Mf || (Mf = !0,
                Xp())
    }
    function Ba(t, e) {
        if (!Nf && ui) {
            Nf = !0;
            do
                for (var l = !1, n = ai; n !== null;) {
                    if (t !== 0) {
                        var a = n.pendingLanes;
                        if (a === 0)
                            var i = 0;
                        else {
                            var s = n.suspendedLanes
                                , h = n.pingedLanes;
                            i = (1 << 31 - pe(42 | t) + 1) - 1,
                                i &= a & ~(s & ~h),
                                i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0
                        }
                        i !== 0 && (l = !0,
                            $d(n, i))
                    } else
                        i = rt,
                            i = ru(n, n === At ? i : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1),
                            (i & 3) === 0 || ea(n, i) || (l = !0,
                                $d(n, i));
                    n = n.next
                }
            while (l);
            Nf = !1
        }
    }
    function Gp() {
        Kd()
    }
    function Kd() {
        ui = Mf = !1;
        var t = 0;
        Nl !== 0 && Pp() && (t = Nl);
        for (var e = me(), l = null, n = ai; n !== null;) {
            var a = n.next
                , i = Jd(n, e);
            i === 0 ? (n.next = null,
                l === null ? ai = a : l.next = a,
                a === null && (Qn = l)) : (l = n,
                    (t !== 0 || (i & 3) !== 0) && (ui = !0)),
                n = a
        }
        Xt !== 0 && Xt !== 5 || Ba(t),
            Nl !== 0 && (Nl = 0)
    }
    function Jd(t, e) {
        for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i;) {
            var s = 31 - pe(i)
                , h = 1 << s
                , v = a[s];
            v === -1 ? ((h & l) === 0 || (h & n) !== 0) && (a[s] = my(h, e)) : v <= e && (t.expiredLanes |= h),
                i &= ~h
        }
        if (e = At,
            l = rt,
            l = ru(t, t === e ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
            n = t.callbackNode,
            l === 0 || t === e && (St === 2 || St === 9) || t.cancelPendingCommit !== null)
            return n !== null && n !== null && Vi(n),
                t.callbackNode = null,
                t.callbackPriority = 0;
        if ((l & 3) === 0 || ea(t, l)) {
            if (e = l & -l,
                e === t.callbackPriority)
                return e;
            switch (n !== null && Vi(n),
            Ji(l)) {
                case 2:
                case 8:
                    l = Br;
                    break;
                case 32:
                    l = uu;
                    break;
                case 268435456:
                    l = wr;
                    break;
                default:
                    l = uu
            }
            return n = Fd.bind(null, t),
                l = Qi(l, n),
                t.callbackPriority = e,
                t.callbackNode = l,
                e
        }
        return n !== null && n !== null && Vi(n),
            t.callbackPriority = 2,
            t.callbackNode = null,
            2
    }
    function Fd(t, e) {
        if (Xt !== 0 && Xt !== 5)
            return t.callbackNode = null,
                t.callbackPriority = 0,
                null;
        var l = t.callbackNode;
        if (ni() && t.callbackNode !== l)
            return null;
        var n = rt;
        return n = ru(t, t === At ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
            n === 0 ? null : (Cd(t, n, e),
                Jd(t, me()),
                t.callbackNode != null && t.callbackNode === l ? Fd.bind(null, t) : null)
    }
    function $d(t, e) {
        if (ni())
            return null;
        Cd(t, e, !0)
    }
    function Xp() {
        t0(function () {
            (yt & 6) !== 0 ? Qi(Hr, Gp) : Kd()
        })
    }
    function jf() {
        if (Nl === 0) {
            var t = xn;
            t === 0 && (t = iu,
                iu <<= 1,
                (iu & 261888) === 0 && (iu = 256)),
                Nl = t
        }
        return Nl
    }
    function kd(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : hu("" + t)
    }
    function Wd(t, e) {
        var l = e.ownerDocument.createElement("input");
        return l.name = e.name,
            l.value = e.value,
            t.id && l.setAttribute("form", t.id),
            e.parentNode.insertBefore(l, e),
            t = new FormData(t),
            l.parentNode.removeChild(l),
            t
    }
    function Qp(t, e, l, n, a) {
        if (e === "submit" && l && l.stateNode === a) {
            var i = kd((a[ne] || null).action)
                , s = n.submitter;
            s && (e = (e = s[ne] || null) ? kd(e.formAction) : s.getAttribute("formAction"),
                e !== null && (i = e,
                    s = null));
            var h = new vu("action", "action", null, n, a);
            t.push({
                event: h,
                listeners: [{
                    instance: null,
                    listener: function () {
                        if (n.defaultPrevented) {
                            if (Nl !== 0) {
                                var v = s ? Wd(a, s) : new FormData(a);
                                Ic(l, {
                                    pending: !0,
                                    data: v,
                                    method: a.method,
                                    action: i
                                }, null, v)
                            }
                        } else
                            typeof i == "function" && (h.preventDefault(),
                                v = s ? Wd(a, s) : new FormData(a),
                                Ic(l, {
                                    pending: !0,
                                    data: v,
                                    method: a.method,
                                    action: i
                                }, i, v))
                    },
                    currentTarget: a
                }]
            })
        }
    }
    for (var Hf = 0; Hf < pc.length; Hf++) {
        var Bf = pc[Hf]
            , Vp = Bf.toLowerCase()
            , Zp = Bf[0].toUpperCase() + Bf.slice(1);
        Be(Vp, "on" + Zp)
    }
    Be(_s, "onAnimationEnd"),
        Be(xs, "onAnimationIteration"),
        Be(Cs, "onAnimationStart"),
        Be("dblclick", "onDoubleClick"),
        Be("focusin", "onFocus"),
        Be("focusout", "onBlur"),
        Be(cp, "onTransitionRun"),
        Be(fp, "onTransitionStart"),
        Be(rp, "onTransitionCancel"),
        Be(Ds, "onTransitionEnd"),
        mn("onMouseEnter", ["mouseout", "mouseover"]),
        mn("onMouseLeave", ["mouseout", "mouseover"]),
        mn("onPointerEnter", ["pointerout", "pointerover"]),
        mn("onPointerLeave", ["pointerout", "pointerover"]),
        Xl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
        Xl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
        Xl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
        Xl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
        Xl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
        Xl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var wa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
        , Kp = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wa));
    function Pd(t, e) {
        e = (e & 4) !== 0;
        for (var l = 0; l < t.length; l++) {
            var n = t[l]
                , a = n.event;
            n = n.listeners;
            t: {
                var i = void 0;
                if (e)
                    for (var s = n.length - 1; 0 <= s; s--) {
                        var h = n[s]
                            , v = h.instance
                            , O = h.currentTarget;
                        if (h = h.listener,
                            v !== i && a.isPropagationStopped())
                            break t;
                        i = h,
                            a.currentTarget = O;
                        try {
                            i(a)
                        } catch (M) {
                            bu(M)
                        }
                        a.currentTarget = null,
                            i = v
                    }
                else
                    for (s = 0; s < n.length; s++) {
                        if (h = n[s],
                            v = h.instance,
                            O = h.currentTarget,
                            h = h.listener,
                            v !== i && a.isPropagationStopped())
                            break t;
                        i = h,
                            a.currentTarget = O;
                        try {
                            i(a)
                        } catch (M) {
                            bu(M)
                        }
                        a.currentTarget = null,
                            i = v
                    }
            }
        }
    }
    function ft(t, e) {
        var l = e[Fi];
        l === void 0 && (l = e[Fi] = new Set);
        var n = t + "__bubble";
        l.has(n) || (Id(e, t, 2, !1),
            l.add(n))
    }
    function wf(t, e, l) {
        var n = 0;
        e && (n |= 4),
            Id(l, t, n, e)
    }
    var ii = "_reactListening" + Math.random().toString(36).slice(2);
    function qf(t) {
        if (!t[ii]) {
            t[ii] = !0,
                Zr.forEach(function (l) {
                    l !== "selectionchange" && (Kp.has(l) || wf(l, !1, t),
                        wf(l, !0, t))
                });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[ii] || (e[ii] = !0,
                wf("selectionchange", !1, e))
        }
    }
    function Id(t, e, l, n) {
        switch (xh(e)) {
            case 2:
                var a = b0;
                break;
            case 8:
                a = E0;
                break;
            default:
                a = If
        }
        l = a.bind(null, e, l, t),
            a = void 0,
            !nc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0),
            n ? a !== void 0 ? t.addEventListener(e, l, {
                capture: !0,
                passive: a
            }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
                passive: a
            }) : t.addEventListener(e, l, !1)
    }
    function Lf(t, e, l, n, a) {
        var i = n;
        if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
            t: for (; ;) {
                if (n === null)
                    return;
                var s = n.tag;
                if (s === 3 || s === 4) {
                    var h = n.stateNode.containerInfo;
                    if (h === a)
                        break;
                    if (s === 4)
                        for (s = n.return; s !== null;) {
                            var v = s.tag;
                            if ((v === 3 || v === 4) && s.stateNode.containerInfo === a)
                                return;
                            s = s.return
                        }
                    for (; h !== null;) {
                        if (s = on(h),
                            s === null)
                            return;
                        if (v = s.tag,
                            v === 5 || v === 6 || v === 26 || v === 27) {
                            n = i = s;
                            continue t
                        }
                        h = h.parentNode
                    }
                }
                n = n.return
            }
        ns(function () {
            var O = i
                , M = ec(l)
                , B = [];
            t: {
                var z = Us.get(t);
                if (z !== void 0) {
                    var C = vu
                        , J = t;
                    switch (t) {
                        case "keypress":
                            if (yu(l) === 0)
                                break t;
                        case "keydown":
                        case "keyup":
                            C = Ly;
                            break;
                        case "focusin":
                            J = "focus",
                                C = cc;
                            break;
                        case "focusout":
                            J = "blur",
                                C = cc;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            C = cc;
                            break;
                        case "click":
                            if (l.button === 2)
                                break t;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            C = is;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            C = _y;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            C = Xy;
                            break;
                        case _s:
                        case xs:
                        case Cs:
                            C = Dy;
                            break;
                        case Ds:
                            C = Vy;
                            break;
                        case "scroll":
                        case "scrollend":
                            C = Oy;
                            break;
                        case "wheel":
                            C = Ky;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            C = My;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            C = fs;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            C = Fy
                    }
                    var P = (e & 4) !== 0
                        , Rt = !P && (t === "scroll" || t === "scrollend")
                        , R = P ? z !== null ? z + "Capture" : null : z;
                    P = [];
                    for (var E = O, A; E !== null;) {
                        var N = E;
                        if (A = N.stateNode,
                            N = N.tag,
                            N !== 5 && N !== 26 && N !== 27 || A === null || R === null || (N = ua(E, R),
                                N != null && P.push(qa(E, N, A))),
                            Rt)
                            break;
                        E = E.return
                    }
                    0 < P.length && (z = new C(z, J, null, l, M),
                        B.push({
                            event: z,
                            listeners: P
                        }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (z = t === "mouseover" || t === "pointerover",
                        C = t === "mouseout" || t === "pointerout",
                        z && l !== tc && (J = l.relatedTarget || l.fromElement) && (on(J) || J[sn]))
                        break t;
                    if ((C || z) && (z = M.window === M ? M : (z = M.ownerDocument) ? z.defaultView || z.parentWindow : window,
                        C ? (J = l.relatedTarget || l.toElement,
                            C = O,
                            J = J ? on(J) : null,
                            J !== null && (Rt = d(J),
                                P = J.tag,
                                J !== Rt || P !== 5 && P !== 27 && P !== 6) && (J = null)) : (C = null,
                                    J = O),
                        C !== J)) {
                        if (P = is,
                            N = "onMouseLeave",
                            R = "onMouseEnter",
                            E = "mouse",
                            (t === "pointerout" || t === "pointerover") && (P = fs,
                                N = "onPointerLeave",
                                R = "onPointerEnter",
                                E = "pointer"),
                            Rt = C == null ? z : aa(C),
                            A = J == null ? z : aa(J),
                            z = new P(N, E + "leave", C, l, M),
                            z.target = Rt,
                            z.relatedTarget = A,
                            N = null,
                            on(M) === O && (P = new P(R, E + "enter", J, l, M),
                                P.target = A,
                                P.relatedTarget = Rt,
                                N = P),
                            Rt = N,
                            C && J)
                            e: {
                                for (P = Jp,
                                    R = C,
                                    E = J,
                                    A = 0,
                                    N = R; N; N = P(N))
                                    A++;
                                N = 0;
                                for (var W = E; W; W = P(W))
                                    N++;
                                for (; 0 < A - N;)
                                    R = P(R),
                                        A--;
                                for (; 0 < N - A;)
                                    E = P(E),
                                        N--;
                                for (; A--;) {
                                    if (R === E || E !== null && R === E.alternate) {
                                        P = R;
                                        break e
                                    }
                                    R = P(R),
                                        E = P(E)
                                }
                                P = null
                            }
                        else
                            P = null;
                        C !== null && th(B, z, C, P, !1),
                            J !== null && Rt !== null && th(B, Rt, J, P, !0)
                    }
                }
                t: {
                    if (z = O ? aa(O) : window,
                        C = z.nodeName && z.nodeName.toLowerCase(),
                        C === "select" || C === "input" && z.type === "file")
                        var dt = ps;
                    else if (ms(z))
                        if (vs)
                            dt = ap;
                        else {
                            dt = lp;
                            var F = ep
                        }
                    else
                        C = z.nodeName,
                            !C || C.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? O && Ii(O.elementType) && (dt = ps) : dt = np;
                    if (dt && (dt = dt(t, O))) {
                        ys(B, dt, l, M);
                        break t
                    }
                    F && F(t, z, O),
                        t === "focusout" && O && z.type === "number" && O.memoizedProps.value != null && Pi(z, "number", z.value)
                }
                switch (F = O ? aa(O) : window,
                t) {
                    case "focusin":
                        (ms(F) || F.contentEditable === "true") && (bn = F,
                            hc = O,
                            ha = null);
                        break;
                    case "focusout":
                        ha = hc = bn = null;
                        break;
                    case "mousedown":
                        mc = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        mc = !1,
                            Os(B, l, M);
                        break;
                    case "selectionchange":
                        if (ip)
                            break;
                    case "keydown":
                    case "keyup":
                        Os(B, l, M)
                }
                var nt;
                if (rc)
                    t: {
                        switch (t) {
                            case "compositionstart":
                                var st = "onCompositionStart";
                                break t;
                            case "compositionend":
                                st = "onCompositionEnd";
                                break t;
                            case "compositionupdate":
                                st = "onCompositionUpdate";
                                break t
                        }
                        st = void 0
                    }
                else
                    Sn ? ds(t, l) && (st = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (st = "onCompositionStart");
                st && (rs && l.locale !== "ko" && (Sn || st !== "onCompositionStart" ? st === "onCompositionEnd" && Sn && (nt = as()) : (vl = M,
                    ac = "value" in vl ? vl.value : vl.textContent,
                    Sn = !0)),
                    F = ci(O, st),
                    0 < F.length && (st = new cs(st, t, null, l, M),
                        B.push({
                            event: st,
                            listeners: F
                        }),
                        nt ? st.data = nt : (nt = hs(l),
                            nt !== null && (st.data = nt)))),
                    (nt = ky ? Wy(t, l) : Py(t, l)) && (st = ci(O, "onBeforeInput"),
                        0 < st.length && (F = new cs("onBeforeInput", "beforeinput", null, l, M),
                            B.push({
                                event: F,
                                listeners: st
                            }),
                            F.data = nt)),
                    Qp(B, t, O, l, M)
            }
            Pd(B, e)
        })
    }
    function qa(t, e, l) {
        return {
            instance: t,
            listener: e,
            currentTarget: l
        }
    }
    function ci(t, e) {
        for (var l = e + "Capture", n = []; t !== null;) {
            var a = t
                , i = a.stateNode;
            if (a = a.tag,
                a !== 5 && a !== 26 && a !== 27 || i === null || (a = ua(t, l),
                    a != null && n.unshift(qa(t, a, i)),
                    a = ua(t, e),
                    a != null && n.push(qa(t, a, i))),
                t.tag === 3)
                return n;
            t = t.return
        }
        return []
    }
    function Jp(t) {
        if (t === null)
            return null;
        do
            t = t.return;
        while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }
    function th(t, e, l, n, a) {
        for (var i = e._reactName, s = []; l !== null && l !== n;) {
            var h = l
                , v = h.alternate
                , O = h.stateNode;
            if (h = h.tag,
                v !== null && v === n)
                break;
            h !== 5 && h !== 26 && h !== 27 || O === null || (v = O,
                a ? (O = ua(l, i),
                    O != null && s.unshift(qa(l, O, v))) : a || (O = ua(l, i),
                        O != null && s.push(qa(l, O, v)))),
                l = l.return
        }
        s.length !== 0 && t.push({
            event: e,
            listeners: s
        })
    }
    var Fp = /\r\n?/g
        , $p = /\u0000|\uFFFD/g;
    function eh(t) {
        return (typeof t == "string" ? t : "" + t).replace(Fp, `
`).replace($p, "")
    }
    function lh(t, e) {
        return e = eh(e),
            eh(t) === e
    }
    function Tt(t, e, l, n, a, i) {
        switch (l) {
            case "children":
                typeof n == "string" ? e === "body" || e === "textarea" && n === "" || pn(t, n) : (typeof n == "number" || typeof n == "bigint") && e !== "body" && pn(t, "" + n);
                break;
            case "className":
                ou(t, "class", n);
                break;
            case "tabIndex":
                ou(t, "tabindex", n);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                ou(t, l, n);
                break;
            case "style":
                es(t, n, i);
                break;
            case "data":
                if (e !== "object") {
                    ou(t, "data", n);
                    break
                }
            case "src":
            case "href":
                if (n === "" && (e !== "a" || l !== "href")) {
                    t.removeAttribute(l);
                    break
                }
                if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
                    t.removeAttribute(l);
                    break
                }
                n = hu("" + n),
                    t.setAttribute(l, n);
                break;
            case "action":
            case "formAction":
                if (typeof n == "function") {
                    t.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else
                    typeof i == "function" && (l === "formAction" ? (e !== "input" && Tt(t, e, "name", a.name, a, null),
                        Tt(t, e, "formEncType", a.formEncType, a, null),
                        Tt(t, e, "formMethod", a.formMethod, a, null),
                        Tt(t, e, "formTarget", a.formTarget, a, null)) : (Tt(t, e, "encType", a.encType, a, null),
                            Tt(t, e, "method", a.method, a, null),
                            Tt(t, e, "target", a.target, a, null)));
                if (n == null || typeof n == "symbol" || typeof n == "boolean") {
                    t.removeAttribute(l);
                    break
                }
                n = hu("" + n),
                    t.setAttribute(l, n);
                break;
            case "onClick":
                n != null && (t.onclick = Je);
                break;
            case "onScroll":
                n != null && ft("scroll", t);
                break;
            case "onScrollEnd":
                n != null && ft("scrollend", t);
                break;
            case "dangerouslySetInnerHTML":
                if (n != null) {
                    if (typeof n != "object" || !("__html" in n))
                        throw Error(f(61));
                    if (l = n.__html,
                        l != null) {
                        if (a.children != null)
                            throw Error(f(60));
                        t.innerHTML = l
                    }
                }
                break;
            case "multiple":
                t.multiple = n && typeof n != "function" && typeof n != "symbol";
                break;
            case "muted":
                t.muted = n && typeof n != "function" && typeof n != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
                    t.removeAttribute("xlink:href");
                    break
                }
                l = hu("" + n),
                    t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "" + n) : t.removeAttribute(l);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
                break;
            case "capture":
            case "download":
                n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
                break;
            case "rowSpan":
            case "start":
                n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
                break;
            case "popover":
                ft("beforetoggle", t),
                    ft("toggle", t),
                    su(t, "popover", n);
                break;
            case "xlinkActuate":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
                break;
            case "xlinkArcrole":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
                break;
            case "xlinkRole":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
                break;
            case "xlinkShow":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
                break;
            case "xlinkTitle":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
                break;
            case "xlinkType":
                Ke(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
                break;
            case "xmlBase":
                Ke(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
                break;
            case "xmlLang":
                Ke(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
                break;
            case "xmlSpace":
                Ke(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
                break;
            case "is":
                su(t, "is", n);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Ry.get(l) || l,
                    su(t, l, n))
        }
    }
    function Yf(t, e, l, n, a, i) {
        switch (l) {
            case "style":
                es(t, n, i);
                break;
            case "dangerouslySetInnerHTML":
                if (n != null) {
                    if (typeof n != "object" || !("__html" in n))
                        throw Error(f(61));
                    if (l = n.__html,
                        l != null) {
                        if (a.children != null)
                            throw Error(f(60));
                        t.innerHTML = l
                    }
                }
                break;
            case "children":
                typeof n == "string" ? pn(t, n) : (typeof n == "number" || typeof n == "bigint") && pn(t, "" + n);
                break;
            case "onScroll":
                n != null && ft("scroll", t);
                break;
            case "onScrollEnd":
                n != null && ft("scrollend", t);
                break;
            case "onClick":
                n != null && (t.onclick = Je);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!Kr.hasOwnProperty(l))
                    t: {
                        if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"),
                            e = l.slice(2, a ? l.length - 7 : void 0),
                            i = t[ne] || null,
                            i = i != null ? i[l] : null,
                            typeof i == "function" && t.removeEventListener(e, i, a),
                            typeof n == "function")) {
                            typeof i != "function" && i !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)),
                                t.addEventListener(e, n, a);
                            break t
                        }
                        l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : su(t, l, n)
                    }
        }
    }
    function kt(t, e, l) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                ft("error", t),
                    ft("load", t);
                var n = !1, a = !1, i;
                for (i in l)
                    if (l.hasOwnProperty(i)) {
                        var s = l[i];
                        if (s != null)
                            switch (i) {
                                case "src":
                                    n = !0;
                                    break;
                                case "srcSet":
                                    a = !0;
                                    break;
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    throw Error(f(137, e));
                                default:
                                    Tt(t, e, i, s, l, null)
                            }
                    }
                a && Tt(t, e, "srcSet", l.srcSet, l, null),
                    n && Tt(t, e, "src", l.src, l, null);
                return;
            case "input":
                ft("invalid", t);
                var h = i = s = a = null
                    , v = null
                    , O = null;
                for (n in l)
                    if (l.hasOwnProperty(n)) {
                        var M = l[n];
                        if (M != null)
                            switch (n) {
                                case "name":
                                    a = M;
                                    break;
                                case "type":
                                    s = M;
                                    break;
                                case "checked":
                                    v = M;
                                    break;
                                case "defaultChecked":
                                    O = M;
                                    break;
                                case "value":
                                    i = M;
                                    break;
                                case "defaultValue":
                                    h = M;
                                    break;
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    if (M != null)
                                        throw Error(f(137, e));
                                    break;
                                default:
                                    Tt(t, e, n, M, l, null)
                            }
                    }
                Wr(t, i, h, v, O, s, a, !1);
                return;
            case "select":
                ft("invalid", t),
                    n = s = i = null;
                for (a in l)
                    if (l.hasOwnProperty(a) && (h = l[a],
                        h != null))
                        switch (a) {
                            case "value":
                                i = h;
                                break;
                            case "defaultValue":
                                s = h;
                                break;
                            case "multiple":
                                n = h;
                            default:
                                Tt(t, e, a, h, l, null)
                        }
                e = i,
                    l = s,
                    t.multiple = !!n,
                    e != null ? yn(t, !!n, e, !1) : l != null && yn(t, !!n, l, !0);
                return;
            case "textarea":
                ft("invalid", t),
                    i = a = n = null;
                for (s in l)
                    if (l.hasOwnProperty(s) && (h = l[s],
                        h != null))
                        switch (s) {
                            case "value":
                                n = h;
                                break;
                            case "defaultValue":
                                a = h;
                                break;
                            case "children":
                                i = h;
                                break;
                            case "dangerouslySetInnerHTML":
                                if (h != null)
                                    throw Error(f(91));
                                break;
                            default:
                                Tt(t, e, s, h, l, null)
                        }
                Ir(t, n, a, i);
                return;
            case "option":
                for (v in l)
                    l.hasOwnProperty(v) && (n = l[v],
                        n != null) && (v === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : Tt(t, e, v, n, l, null));
                return;
            case "dialog":
                ft("beforetoggle", t),
                    ft("toggle", t),
                    ft("cancel", t),
                    ft("close", t);
                break;
            case "iframe":
            case "object":
                ft("load", t);
                break;
            case "video":
            case "audio":
                for (n = 0; n < wa.length; n++)
                    ft(wa[n], t);
                break;
            case "image":
                ft("error", t),
                    ft("load", t);
                break;
            case "details":
                ft("toggle", t);
                break;
            case "embed":
            case "source":
            case "link":
                ft("error", t),
                    ft("load", t);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (O in l)
                    if (l.hasOwnProperty(O) && (n = l[O],
                        n != null))
                        switch (O) {
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(f(137, e));
                            default:
                                Tt(t, e, O, n, l, null)
                        }
                return;
            default:
                if (Ii(e)) {
                    for (M in l)
                        l.hasOwnProperty(M) && (n = l[M],
                            n !== void 0 && Yf(t, e, M, n, l, void 0));
                    return
                }
        }
        for (h in l)
            l.hasOwnProperty(h) && (n = l[h],
                n != null && Tt(t, e, h, n, l, null))
    }
    function kp(t, e, l, n) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var a = null
                    , i = null
                    , s = null
                    , h = null
                    , v = null
                    , O = null
                    , M = null;
                for (C in l) {
                    var B = l[C];
                    if (l.hasOwnProperty(C) && B != null)
                        switch (C) {
                            case "checked":
                                break;
                            case "value":
                                break;
                            case "defaultValue":
                                v = B;
                            default:
                                n.hasOwnProperty(C) || Tt(t, e, C, null, n, B)
                        }
                }
                for (var z in n) {
                    var C = n[z];
                    if (B = l[z],
                        n.hasOwnProperty(z) && (C != null || B != null))
                        switch (z) {
                            case "type":
                                i = C;
                                break;
                            case "name":
                                a = C;
                                break;
                            case "checked":
                                O = C;
                                break;
                            case "defaultChecked":
                                M = C;
                                break;
                            case "value":
                                s = C;
                                break;
                            case "defaultValue":
                                h = C;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (C != null)
                                    throw Error(f(137, e));
                                break;
                            default:
                                C !== B && Tt(t, e, z, C, n, B)
                        }
                }
                Wi(t, s, h, v, O, M, i, a);
                return;
            case "select":
                C = s = h = z = null;
                for (i in l)
                    if (v = l[i],
                        l.hasOwnProperty(i) && v != null)
                        switch (i) {
                            case "value":
                                break;
                            case "multiple":
                                C = v;
                            default:
                                n.hasOwnProperty(i) || Tt(t, e, i, null, n, v)
                        }
                for (a in n)
                    if (i = n[a],
                        v = l[a],
                        n.hasOwnProperty(a) && (i != null || v != null))
                        switch (a) {
                            case "value":
                                z = i;
                                break;
                            case "defaultValue":
                                h = i;
                                break;
                            case "multiple":
                                s = i;
                            default:
                                i !== v && Tt(t, e, a, i, n, v)
                        }
                e = h,
                    l = s,
                    n = C,
                    z != null ? yn(t, !!l, z, !1) : !!n != !!l && (e != null ? yn(t, !!l, e, !0) : yn(t, !!l, l ? [] : "", !1));
                return;
            case "textarea":
                C = z = null;
                for (h in l)
                    if (a = l[h],
                        l.hasOwnProperty(h) && a != null && !n.hasOwnProperty(h))
                        switch (h) {
                            case "value":
                                break;
                            case "children":
                                break;
                            default:
                                Tt(t, e, h, null, n, a)
                        }
                for (s in n)
                    if (a = n[s],
                        i = l[s],
                        n.hasOwnProperty(s) && (a != null || i != null))
                        switch (s) {
                            case "value":
                                z = a;
                                break;
                            case "defaultValue":
                                C = a;
                                break;
                            case "children":
                                break;
                            case "dangerouslySetInnerHTML":
                                if (a != null)
                                    throw Error(f(91));
                                break;
                            default:
                                a !== i && Tt(t, e, s, a, n, i)
                        }
                Pr(t, z, C);
                return;
            case "option":
                for (var J in l)
                    z = l[J],
                        l.hasOwnProperty(J) && z != null && !n.hasOwnProperty(J) && (J === "selected" ? t.selected = !1 : Tt(t, e, J, null, n, z));
                for (v in n)
                    z = n[v],
                        C = l[v],
                        n.hasOwnProperty(v) && z !== C && (z != null || C != null) && (v === "selected" ? t.selected = z && typeof z != "function" && typeof z != "symbol" : Tt(t, e, v, z, n, C));
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var P in l)
                    z = l[P],
                        l.hasOwnProperty(P) && z != null && !n.hasOwnProperty(P) && Tt(t, e, P, null, n, z);
                for (O in n)
                    if (z = n[O],
                        C = l[O],
                        n.hasOwnProperty(O) && z !== C && (z != null || C != null))
                        switch (O) {
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (z != null)
                                    throw Error(f(137, e));
                                break;
                            default:
                                Tt(t, e, O, z, n, C)
                        }
                return;
            default:
                if (Ii(e)) {
                    for (var Rt in l)
                        z = l[Rt],
                            l.hasOwnProperty(Rt) && z !== void 0 && !n.hasOwnProperty(Rt) && Yf(t, e, Rt, void 0, n, z);
                    for (M in n)
                        z = n[M],
                            C = l[M],
                            !n.hasOwnProperty(M) || z === C || z === void 0 && C === void 0 || Yf(t, e, M, z, n, C);
                    return
                }
        }
        for (var R in l)
            z = l[R],
                l.hasOwnProperty(R) && z != null && !n.hasOwnProperty(R) && Tt(t, e, R, null, n, z);
        for (B in n)
            z = n[B],
                C = l[B],
                !n.hasOwnProperty(B) || z === C || z == null && C == null || Tt(t, e, B, z, n, C)
    }
    function nh(t) {
        switch (t) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
                return !0;
            default:
                return !1
        }
    }
    function Wp() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
                var a = l[n]
                    , i = a.transferSize
                    , s = a.initiatorType
                    , h = a.duration;
                if (i && h && nh(s)) {
                    for (s = 0,
                        h = a.responseEnd,
                        n += 1; n < l.length; n++) {
                        var v = l[n]
                            , O = v.startTime;
                        if (O > h)
                            break;
                        var M = v.transferSize
                            , B = v.initiatorType;
                        M && nh(B) && (v = v.responseEnd,
                            s += M * (v < h ? 1 : (h - O) / (v - O)))
                    }
                    if (--n,
                        e += 8 * (i + s) / (a.duration / 1e3),
                        t++,
                        10 < t)
                        break
                }
            }
            if (0 < t)
                return e / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink,
            typeof t == "number") ? t : 5
    }
    var Gf = null
        , Xf = null;
    function fi(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    function ah(t) {
        switch (t) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }
    function uh(t, e) {
        if (t === 0)
            switch (e) {
                case "svg":
                    return 1;
                case "math":
                    return 2;
                default:
                    return 0
            }
        return t === 1 && e === "foreignObject" ? 0 : t
    }
    function Qf(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Vf = null;
    function Pp() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Vf ? !1 : (Vf = t,
            !0) : (Vf = null,
                !1)
    }
    var ih = typeof setTimeout == "function" ? setTimeout : void 0
        , Ip = typeof clearTimeout == "function" ? clearTimeout : void 0
        , ch = typeof Promise == "function" ? Promise : void 0
        , t0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ch < "u" ? function (t) {
            return ch.resolve(null).then(t).catch(e0)
        }
            : ih;
    function e0(t) {
        setTimeout(function () {
            throw t
        })
    }
    function jl(t) {
        return t === "head"
    }
    function fh(t, e) {
        var l = e
            , n = 0;
        do {
            var a = l.nextSibling;
            if (t.removeChild(l),
                a && a.nodeType === 8)
                if (l = a.data,
                    l === "/$" || l === "/&") {
                    if (n === 0) {
                        t.removeChild(a),
                            Jn(e);
                        return
                    }
                    n--
                } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
                    n++;
                else if (l === "html")
                    La(t.ownerDocument.documentElement);
                else if (l === "head") {
                    l = t.ownerDocument.head,
                        La(l);
                    for (var i = l.firstChild; i;) {
                        var s = i.nextSibling
                            , h = i.nodeName;
                        i[na] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i),
                            i = s
                    }
                } else
                    l === "body" && La(t.ownerDocument.body);
            l = a
        } while (l);
        Jn(e)
    }
    function rh(t, e) {
        var l = t;
        t = 0;
        do {
            var n = l.nextSibling;
            if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display,
                l.style.display = "none") : (l.style.display = l._stashedDisplay || "",
                    l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue,
                        l.nodeValue = "") : l.nodeValue = l._stashedText || ""),
                n && n.nodeType === 8)
                if (l = n.data,
                    l === "/$") {
                    if (t === 0)
                        break;
                    t--
                } else
                    l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
            l = n
        } while (l)
    }
    function Zf(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
            var l = e;
            switch (e = e.nextSibling,
            l.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Zf(l),
                        $i(l);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (l.rel.toLowerCase() === "stylesheet")
                        continue
            }
            t.removeChild(l)
        }
    }
    function l0(t, e, l, n) {
        for (; t.nodeType === 1;) {
            var a = l;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
                    break
            } else if (n) {
                if (!t[na])
                    switch (e) {
                        case "meta":
                            if (!t.hasAttribute("itemprop"))
                                break;
                            return t;
                        case "link":
                            if (i = t.getAttribute("rel"),
                                i === "stylesheet" && t.hasAttribute("data-precedence"))
                                break;
                            if (i !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                                break;
                            return t;
                        case "style":
                            if (t.hasAttribute("data-precedence"))
                                break;
                            return t;
                        case "script":
                            if (i = t.getAttribute("src"),
                                (i !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                                break;
                            return t;
                        default:
                            return t
                    }
            } else if (e === "input" && t.type === "hidden") {
                var i = a.name == null ? null : "" + a.name;
                if (a.type === "hidden" && t.getAttribute("name") === i)
                    return t
            } else
                return t;
            if (t = Me(t.nextSibling),
                t === null)
                break
        }
        return null
    }
    function n0(t, e, l) {
        if (e === "")
            return null;
        for (; t.nodeType !== 3;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Me(t.nextSibling),
                t === null))
                return null;
        return t
    }
    function sh(t, e) {
        for (; t.nodeType !== 8;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Me(t.nextSibling),
                t === null))
                return null;
        return t
    }
    function Kf(t) {
        return t.data === "$?" || t.data === "$~"
    }
    function Jf(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }
    function a0(t, e) {
        var l = t.ownerDocument;
        if (t.data === "$~")
            t._reactRetry = e;
        else if (t.data !== "$?" || l.readyState !== "loading")
            e();
        else {
            var n = function () {
                e(),
                    l.removeEventListener("DOMContentLoaded", n)
            };
            l.addEventListener("DOMContentLoaded", n),
                t._reactRetry = n
        }
    }
    function Me(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3)
                break;
            if (e === 8) {
                if (e = t.data,
                    e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
                    break;
                if (e === "/$" || e === "/&")
                    return null
            }
        }
        return t
    }
    var Ff = null;
    function oh(t) {
        t = t.nextSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var l = t.data;
                if (l === "/$" || l === "/&") {
                    if (e === 0)
                        return Me(t.nextSibling);
                    e--
                } else
                    l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++
            }
            t = t.nextSibling
        }
        return null
    }
    function dh(t) {
        t = t.previousSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var l = t.data;
                if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
                    if (e === 0)
                        return t;
                    e--
                } else
                    l !== "/$" && l !== "/&" || e++
            }
            t = t.previousSibling
        }
        return null
    }
    function hh(t, e, l) {
        switch (e = fi(l),
        t) {
            case "html":
                if (t = e.documentElement,
                    !t)
                    throw Error(f(452));
                return t;
            case "head":
                if (t = e.head,
                    !t)
                    throw Error(f(453));
                return t;
            case "body":
                if (t = e.body,
                    !t)
                    throw Error(f(454));
                return t;
            default:
                throw Error(f(451))
        }
    }
    function La(t) {
        for (var e = t.attributes; e.length;)
            t.removeAttributeNode(e[0]);
        $i(t)
    }
    var Ne = new Map
        , mh = new Set;
    function ri(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var rl = G.d;
    G.d = {
        f: u0,
        r: i0,
        D: c0,
        C: f0,
        L: r0,
        m: s0,
        X: d0,
        S: o0,
        M: h0
    };
    function u0() {
        var t = rl.f()
            , e = ti();
        return t || e
    }
    function i0(t) {
        var e = dn(t);
        e !== null && e.tag === 5 && e.type === "form" ? Uo(e) : rl.r(t)
    }
    var Vn = typeof document > "u" ? null : document;
    function yh(t, e, l) {
        var n = Vn;
        if (n && typeof e == "string" && e) {
            var a = Oe(e);
            a = 'link[rel="' + t + '"][href="' + a + '"]',
                typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
                mh.has(a) || (mh.add(a),
                    t = {
                        rel: t,
                        crossOrigin: l,
                        href: e
                    },
                    n.querySelector(a) === null && (e = n.createElement("link"),
                        kt(e, "link", t),
                        Qt(e),
                        n.head.appendChild(e)))
        }
    }
    function c0(t) {
        rl.D(t),
            yh("dns-prefetch", t, null)
    }
    function f0(t, e) {
        rl.C(t, e),
            yh("preconnect", t, e)
    }
    function r0(t, e, l) {
        rl.L(t, e, l);
        var n = Vn;
        if (n && t && e) {
            var a = 'link[rel="preload"][as="' + Oe(e) + '"]';
            e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + Oe(l.imageSrcSet) + '"]',
                typeof l.imageSizes == "string" && (a += '[imagesizes="' + Oe(l.imageSizes) + '"]')) : a += '[href="' + Oe(t) + '"]';
            var i = a;
            switch (e) {
                case "style":
                    i = Zn(t);
                    break;
                case "script":
                    i = Kn(t)
            }
            Ne.has(i) || (t = T({
                rel: "preload",
                href: e === "image" && l && l.imageSrcSet ? void 0 : t,
                as: e
            }, l),
                Ne.set(i, t),
                n.querySelector(a) !== null || e === "style" && n.querySelector(Ya(i)) || e === "script" && n.querySelector(Ga(i)) || (e = n.createElement("link"),
                    kt(e, "link", t),
                    Qt(e),
                    n.head.appendChild(e)))
        }
    }
    function s0(t, e) {
        rl.m(t, e);
        var l = Vn;
        if (l && t) {
            var n = e && typeof e.as == "string" ? e.as : "script"
                , a = 'link[rel="modulepreload"][as="' + Oe(n) + '"][href="' + Oe(t) + '"]'
                , i = a;
            switch (n) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    i = Kn(t)
            }
            if (!Ne.has(i) && (t = T({
                rel: "modulepreload",
                href: t
            }, e),
                Ne.set(i, t),
                l.querySelector(a) === null)) {
                switch (n) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (l.querySelector(Ga(i)))
                            return
                }
                n = l.createElement("link"),
                    kt(n, "link", t),
                    Qt(n),
                    l.head.appendChild(n)
            }
        }
    }
    function o0(t, e, l) {
        rl.S(t, e, l);
        var n = Vn;
        if (n && t) {
            var a = hn(n).hoistableStyles
                , i = Zn(t);
            e = e || "default";
            var s = a.get(i);
            if (!s) {
                var h = {
                    loading: 0,
                    preload: null
                };
                if (s = n.querySelector(Ya(i)))
                    h.loading = 5;
                else {
                    t = T({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, l),
                        (l = Ne.get(i)) && $f(t, l);
                    var v = s = n.createElement("link");
                    Qt(v),
                        kt(v, "link", t),
                        v._p = new Promise(function (O, M) {
                            v.onload = O,
                                v.onerror = M
                        }
                        ),
                        v.addEventListener("load", function () {
                            h.loading |= 1
                        }),
                        v.addEventListener("error", function () {
                            h.loading |= 2
                        }),
                        h.loading |= 4,
                        si(s, e, n)
                }
                s = {
                    type: "stylesheet",
                    instance: s,
                    count: 1,
                    state: h
                },
                    a.set(i, s)
            }
        }
    }
    function d0(t, e) {
        rl.X(t, e);
        var l = Vn;
        if (l && t) {
            var n = hn(l).hoistableScripts
                , a = Kn(t)
                , i = n.get(a);
            i || (i = l.querySelector(Ga(a)),
                i || (t = T({
                    src: t,
                    async: !0
                }, e),
                    (e = Ne.get(a)) && kf(t, e),
                    i = l.createElement("script"),
                    Qt(i),
                    kt(i, "link", t),
                    l.head.appendChild(i)),
                i = {
                    type: "script",
                    instance: i,
                    count: 1,
                    state: null
                },
                n.set(a, i))
        }
    }
    function h0(t, e) {
        rl.M(t, e);
        var l = Vn;
        if (l && t) {
            var n = hn(l).hoistableScripts
                , a = Kn(t)
                , i = n.get(a);
            i || (i = l.querySelector(Ga(a)),
                i || (t = T({
                    src: t,
                    async: !0,
                    type: "module"
                }, e),
                    (e = Ne.get(a)) && kf(t, e),
                    i = l.createElement("script"),
                    Qt(i),
                    kt(i, "link", t),
                    l.head.appendChild(i)),
                i = {
                    type: "script",
                    instance: i,
                    count: 1,
                    state: null
                },
                n.set(a, i))
        }
    }
    function ph(t, e, l, n) {
        var a = (a = it.current) ? ri(a) : null;
        if (!a)
            throw Error(f(446));
        switch (t) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof l.precedence == "string" && typeof l.href == "string" ? (e = Zn(l.href),
                    l = hn(a).hoistableStyles,
                    n = l.get(e),
                    n || (n = {
                        type: "style",
                        instance: null,
                        count: 0,
                        state: null
                    },
                        l.set(e, n)),
                    n) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
                    t = Zn(l.href);
                    var i = hn(a).hoistableStyles
                        , s = i.get(t);
                    if (s || (a = a.ownerDocument || a,
                        s = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        },
                        i.set(t, s),
                        (i = a.querySelector(Ya(t))) && !i._p && (s.instance = i,
                            s.state.loading = 5),
                        Ne.has(t) || (l = {
                            rel: "preload",
                            as: "style",
                            href: l.href,
                            crossOrigin: l.crossOrigin,
                            integrity: l.integrity,
                            media: l.media,
                            hrefLang: l.hrefLang,
                            referrerPolicy: l.referrerPolicy
                        },
                            Ne.set(t, l),
                            i || m0(a, t, l, s.state))),
                        e && n === null)
                        throw Error(f(528, ""));
                    return s
                }
                if (e && n !== null)
                    throw Error(f(529, ""));
                return null;
            case "script":
                return e = l.async,
                    l = l.src,
                    typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = Kn(l),
                        l = hn(a).hoistableScripts,
                        n = l.get(e),
                        n || (n = {
                            type: "script",
                            instance: null,
                            count: 0,
                            state: null
                        },
                            l.set(e, n)),
                        n) : {
                        type: "void",
                        instance: null,
                        count: 0,
                        state: null
                    };
            default:
                throw Error(f(444, t))
        }
    }
    function Zn(t) {
        return 'href="' + Oe(t) + '"'
    }
    function Ya(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }
    function vh(t) {
        return T({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }
    function m0(t, e, l, n) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? n.loading = 1 : (e = t.createElement("link"),
            n.preload = e,
            e.addEventListener("load", function () {
                return n.loading |= 1
            }),
            e.addEventListener("error", function () {
                return n.loading |= 2
            }),
            kt(e, "link", l),
            Qt(e),
            t.head.appendChild(e))
    }
    function Kn(t) {
        return '[src="' + Oe(t) + '"]'
    }
    function Ga(t) {
        return "script[async]" + t
    }
    function gh(t, e, l) {
        if (e.count++,
            e.instance === null)
            switch (e.type) {
                case "style":
                    var n = t.querySelector('style[data-href~="' + Oe(l.href) + '"]');
                    if (n)
                        return e.instance = n,
                            Qt(n),
                            n;
                    var a = T({}, l, {
                        "data-href": l.href,
                        "data-precedence": l.precedence,
                        href: null,
                        precedence: null
                    });
                    return n = (t.ownerDocument || t).createElement("style"),
                        Qt(n),
                        kt(n, "style", a),
                        si(n, l.precedence, t),
                        e.instance = n;
                case "stylesheet":
                    a = Zn(l.href);
                    var i = t.querySelector(Ya(a));
                    if (i)
                        return e.state.loading |= 4,
                            e.instance = i,
                            Qt(i),
                            i;
                    n = vh(l),
                        (a = Ne.get(a)) && $f(n, a),
                        i = (t.ownerDocument || t).createElement("link"),
                        Qt(i);
                    var s = i;
                    return s._p = new Promise(function (h, v) {
                        s.onload = h,
                            s.onerror = v
                    }
                    ),
                        kt(i, "link", n),
                        e.state.loading |= 4,
                        si(i, l.precedence, t),
                        e.instance = i;
                case "script":
                    return i = Kn(l.src),
                        (a = t.querySelector(Ga(i))) ? (e.instance = a,
                            Qt(a),
                            a) : (n = l,
                                (a = Ne.get(i)) && (n = T({}, l),
                                    kf(n, a)),
                                t = t.ownerDocument || t,
                                a = t.createElement("script"),
                                Qt(a),
                                kt(a, "link", n),
                                t.head.appendChild(a),
                                e.instance = a);
                case "void":
                    return null;
                default:
                    throw Error(f(443, e.type))
            }
        else
            e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance,
                e.state.loading |= 4,
                si(n, l.precedence, t));
        return e.instance
    }
    function si(t, e, l) {
        for (var n = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), a = n.length ? n[n.length - 1] : null, i = a, s = 0; s < n.length; s++) {
            var h = n[s];
            if (h.dataset.precedence === e)
                i = h;
            else if (i !== a)
                break
        }
        i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l,
            e.insertBefore(t, e.firstChild))
    }
    function $f(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
            t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
            t.title == null && (t.title = e.title)
    }
    function kf(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
            t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
            t.integrity == null && (t.integrity = e.integrity)
    }
    var oi = null;
    function Sh(t, e, l) {
        if (oi === null) {
            var n = new Map
                , a = oi = new Map;
            a.set(l, n)
        } else
            a = oi,
                n = a.get(l),
                n || (n = new Map,
                    a.set(l, n));
        if (n.has(t))
            return n;
        for (n.set(t, null),
            l = l.getElementsByTagName(t),
            a = 0; a < l.length; a++) {
            var i = l[a];
            if (!(i[na] || i[Kt] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
                var s = i.getAttribute(e) || "";
                s = t + s;
                var h = n.get(s);
                h ? h.push(i) : n.set(s, [i])
            }
        }
        return n
    }
    function bh(t, e, l) {
        t = t.ownerDocument || t,
            t.head.insertBefore(l, e === "title" ? t.querySelector("head > title") : null)
    }
    function y0(t, e, l) {
        if (l === 1 || e.itemProp != null)
            return !1;
        switch (t) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
                    break;
                return !0;
            case "link":
                if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
                    break;
                return e.rel === "stylesheet" ? (t = e.disabled,
                    typeof e.precedence == "string" && t == null) : !0;
            case "script":
                if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
                    return !0
        }
        return !1
    }
    function Eh(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    function p0(t, e, l, n) {
        if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
            if (l.instance === null) {
                var a = Zn(n.href)
                    , i = e.querySelector(Ya(a));
                if (i) {
                    e = i._p,
                        e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++,
                            t = di.bind(t),
                            e.then(t, t)),
                        l.state.loading |= 4,
                        l.instance = i,
                        Qt(i);
                    return
                }
                i = e.ownerDocument || e,
                    n = vh(n),
                    (a = Ne.get(a)) && $f(n, a),
                    i = i.createElement("link"),
                    Qt(i);
                var s = i;
                s._p = new Promise(function (h, v) {
                    s.onload = h,
                        s.onerror = v
                }
                ),
                    kt(i, "link", n),
                    l.instance = i
            }
            t.stylesheets === null && (t.stylesheets = new Map),
                t.stylesheets.set(l, e),
                (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++,
                    l = di.bind(t),
                    e.addEventListener("load", l),
                    e.addEventListener("error", l))
        }
    }
    var Wf = 0;
    function v0(t, e) {
        return t.stylesheets && t.count === 0 && mi(t, t.stylesheets),
            0 < t.count || 0 < t.imgCount ? function (l) {
                var n = setTimeout(function () {
                    if (t.stylesheets && mi(t, t.stylesheets),
                        t.unsuspend) {
                        var i = t.unsuspend;
                        t.unsuspend = null,
                            i()
                    }
                }, 6e4 + e);
                0 < t.imgBytes && Wf === 0 && (Wf = 62500 * Wp());
                var a = setTimeout(function () {
                    if (t.waitingForImages = !1,
                        t.count === 0 && (t.stylesheets && mi(t, t.stylesheets),
                            t.unsuspend)) {
                        var i = t.unsuspend;
                        t.unsuspend = null,
                            i()
                    }
                }, (t.imgBytes > Wf ? 50 : 800) + e);
                return t.unsuspend = l,
                    function () {
                        t.unsuspend = null,
                            clearTimeout(n),
                            clearTimeout(a)
                    }
            }
                : null
    }
    function di() {
        if (this.count--,
            this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                mi(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null,
                    t()
            }
        }
    }
    var hi = null;
    function mi(t, e) {
        t.stylesheets = null,
            t.unsuspend !== null && (t.count++,
                hi = new Map,
                e.forEach(g0, t),
                hi = null,
                di.call(t))
    }
    function g0(t, e) {
        if (!(e.state.loading & 4)) {
            var l = hi.get(t);
            if (l)
                var n = l.get(null);
            else {
                l = new Map,
                    hi.set(t, l);
                for (var a = t.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < a.length; i++) {
                    var s = a[i];
                    (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s),
                        n = s)
                }
                n && l.set(null, n)
            }
            a = e.instance,
                s = a.getAttribute("data-precedence"),
                i = l.get(s) || n,
                i === n && l.set(null, a),
                l.set(s, a),
                this.count++,
                n = di.bind(this),
                a.addEventListener("load", n),
                a.addEventListener("error", n),
                i ? i.parentNode.insertBefore(a, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t,
                    t.insertBefore(a, t.firstChild)),
                e.state.loading |= 4
        }
    }
    var Xa = {
        $$typeof: K,
        Provider: null,
        Consumer: null,
        _currentValue: $,
        _currentValue2: $,
        _threadCount: 0
    };
    function S0(t, e, l, n, a, i, s, h, v) {
        this.tag = 1,
            this.containerInfo = t,
            this.pingCache = this.current = this.pendingChildren = null,
            this.timeoutHandle = -1,
            this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
            this.callbackPriority = 0,
            this.expirationTimes = Zi(-1),
            this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
            this.entanglements = Zi(0),
            this.hiddenUpdates = Zi(null),
            this.identifierPrefix = n,
            this.onUncaughtError = a,
            this.onCaughtError = i,
            this.onRecoverableError = s,
            this.pooledCache = null,
            this.pooledCacheLanes = 0,
            this.formState = v,
            this.incompleteTransitions = new Map
    }
    function Th(t, e, l, n, a, i, s, h, v, O, M, B) {
        return t = new S0(t, e, l, s, v, O, M, B, h),
            e = 1,
            i === !0 && (e |= 24),
            i = ge(3, null, null, e),
            t.current = i,
            i.stateNode = t,
            e = Cc(),
            e.refCount++,
            t.pooledCache = e,
            e.refCount++,
            i.memoizedState = {
                element: n,
                isDehydrated: l,
                cache: e
            },
            Nc(i),
            t
    }
    function Rh(t) {
        return t ? (t = Rn,
            t) : Rn
    }
    function Ah(t, e, l, n, a, i) {
        a = Rh(a),
            n.context === null ? n.context = a : n.pendingContext = a,
            n = Rl(e),
            n.payload = {
                element: l
            },
            i = i === void 0 ? null : i,
            i !== null && (n.callback = i),
            l = Al(t, n, e),
            l !== null && (re(l, t, e),
                ba(l, t, e))
    }
    function Oh(t, e) {
        if (t = t.memoizedState,
            t !== null && t.dehydrated !== null) {
            var l = t.retryLane;
            t.retryLane = l !== 0 && l < e ? l : e
        }
    }
    function Pf(t, e) {
        Oh(t, e),
            (t = t.alternate) && Oh(t, e)
    }
    function zh(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = Kl(t, 67108864);
            e !== null && re(e, t, 67108864),
                Pf(t, 67108864)
        }
    }
    function _h(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = Re();
            e = Ki(e);
            var l = Kl(t, e);
            l !== null && re(l, t, e),
                Pf(t, e)
        }
    }
    var yi = !0;
    function b0(t, e, l, n) {
        var a = U.T;
        U.T = null;
        var i = G.p;
        try {
            G.p = 2,
                If(t, e, l, n)
        } finally {
            G.p = i,
                U.T = a
        }
    }
    function E0(t, e, l, n) {
        var a = U.T;
        U.T = null;
        var i = G.p;
        try {
            G.p = 8,
                If(t, e, l, n)
        } finally {
            G.p = i,
                U.T = a
        }
    }
    function If(t, e, l, n) {
        if (yi) {
            var a = tr(n);
            if (a === null)
                Lf(t, e, n, pi, l),
                    Ch(t, n);
            else if (R0(a, t, e, l, n))
                n.stopPropagation();
            else if (Ch(t, n),
                e & 4 && -1 < T0.indexOf(t)) {
                for (; a !== null;) {
                    var i = dn(a);
                    if (i !== null)
                        switch (i.tag) {
                            case 3:
                                if (i = i.stateNode,
                                    i.current.memoizedState.isDehydrated) {
                                    var s = Gl(i.pendingLanes);
                                    if (s !== 0) {
                                        var h = i;
                                        for (h.pendingLanes |= 2,
                                            h.entangledLanes |= 2; s;) {
                                            var v = 1 << 31 - pe(s);
                                            h.entanglements[1] |= v,
                                                s &= ~v
                                        }
                                        Ve(i),
                                            (yt & 6) === 0 && (Pu = me() + 500,
                                                Ba(0))
                                    }
                                }
                                break;
                            case 31:
                            case 13:
                                h = Kl(i, 2),
                                    h !== null && re(h, i, 2),
                                    ti(),
                                    Pf(i, 2)
                        }
                    if (i = tr(n),
                        i === null && Lf(t, e, n, pi, l),
                        i === a)
                        break;
                    a = i
                }
                a !== null && n.stopPropagation()
            } else
                Lf(t, e, n, null, l)
        }
    }
    function tr(t) {
        return t = ec(t),
            er(t)
    }
    var pi = null;
    function er(t) {
        if (pi = null,
            t = on(t),
            t !== null) {
            var e = d(t);
            if (e === null)
                t = null;
            else {
                var l = e.tag;
                if (l === 13) {
                    if (t = m(e),
                        t !== null)
                        return t;
                    t = null
                } else if (l === 31) {
                    if (t = p(e),
                        t !== null)
                        return t;
                    t = null
                } else if (l === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated)
                        return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else
                    e !== t && (t = null)
            }
        }
        return pi = t,
            null
    }
    function xh(t) {
        switch (t) {
            case "beforetoggle":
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
            case "toggle":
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
                return 2;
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
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (cy()) {
                    case Hr:
                        return 2;
                    case Br:
                        return 8;
                    case uu:
                    case fy:
                        return 32;
                    case wr:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var lr = !1
        , Hl = null
        , Bl = null
        , wl = null
        , Qa = new Map
        , Va = new Map
        , ql = []
        , T0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Ch(t, e) {
        switch (t) {
            case "focusin":
            case "focusout":
                Hl = null;
                break;
            case "dragenter":
            case "dragleave":
                Bl = null;
                break;
            case "mouseover":
            case "mouseout":
                wl = null;
                break;
            case "pointerover":
            case "pointerout":
                Qa.delete(e.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                Va.delete(e.pointerId)
        }
    }
    function Za(t, e, l, n, a, i) {
        return t === null || t.nativeEvent !== i ? (t = {
            blockedOn: e,
            domEventName: l,
            eventSystemFlags: n,
            nativeEvent: i,
            targetContainers: [a]
        },
            e !== null && (e = dn(e),
                e !== null && zh(e)),
            t) : (t.eventSystemFlags |= n,
                e = t.targetContainers,
                a !== null && e.indexOf(a) === -1 && e.push(a),
                t)
    }
    function R0(t, e, l, n, a) {
        switch (e) {
            case "focusin":
                return Hl = Za(Hl, t, e, l, n, a),
                    !0;
            case "dragenter":
                return Bl = Za(Bl, t, e, l, n, a),
                    !0;
            case "mouseover":
                return wl = Za(wl, t, e, l, n, a),
                    !0;
            case "pointerover":
                var i = a.pointerId;
                return Qa.set(i, Za(Qa.get(i) || null, t, e, l, n, a)),
                    !0;
            case "gotpointercapture":
                return i = a.pointerId,
                    Va.set(i, Za(Va.get(i) || null, t, e, l, n, a)),
                    !0
        }
        return !1
    }
    function Dh(t) {
        var e = on(t.target);
        if (e !== null) {
            var l = d(e);
            if (l !== null) {
                if (e = l.tag,
                    e === 13) {
                    if (e = m(l),
                        e !== null) {
                        t.blockedOn = e,
                            Qr(t.priority, function () {
                                _h(l)
                            });
                        return
                    }
                } else if (e === 31) {
                    if (e = p(l),
                        e !== null) {
                        t.blockedOn = e,
                            Qr(t.priority, function () {
                                _h(l)
                            });
                        return
                    }
                } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }
    function vi(t) {
        if (t.blockedOn !== null)
            return !1;
        for (var e = t.targetContainers; 0 < e.length;) {
            var l = tr(t.nativeEvent);
            if (l === null) {
                l = t.nativeEvent;
                var n = new l.constructor(l.type, l);
                tc = n,
                    l.target.dispatchEvent(n),
                    tc = null
            } else
                return e = dn(l),
                    e !== null && zh(e),
                    t.blockedOn = l,
                    !1;
            e.shift()
        }
        return !0
    }
    function Uh(t, e, l) {
        vi(t) && l.delete(e)
    }
    function A0() {
        lr = !1,
            Hl !== null && vi(Hl) && (Hl = null),
            Bl !== null && vi(Bl) && (Bl = null),
            wl !== null && vi(wl) && (wl = null),
            Qa.forEach(Uh),
            Va.forEach(Uh)
    }
    function gi(t, e) {
        t.blockedOn === e && (t.blockedOn = null,
            lr || (lr = !0,
                u.unstable_scheduleCallback(u.unstable_NormalPriority, A0)))
    }
    var Si = null;
    function Mh(t) {
        Si !== t && (Si = t,
            u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
                Si === t && (Si = null);
                for (var e = 0; e < t.length; e += 3) {
                    var l = t[e]
                        , n = t[e + 1]
                        , a = t[e + 2];
                    if (typeof n != "function") {
                        if (er(n || l) === null)
                            continue;
                        break
                    }
                    var i = dn(l);
                    i !== null && (t.splice(e, 3),
                        e -= 3,
                        Ic(i, {
                            pending: !0,
                            data: a,
                            method: l.method,
                            action: n
                        }, n, a))
                }
            }))
    }
    function Jn(t) {
        function e(v) {
            return gi(v, t)
        }
        Hl !== null && gi(Hl, t),
            Bl !== null && gi(Bl, t),
            wl !== null && gi(wl, t),
            Qa.forEach(e),
            Va.forEach(e);
        for (var l = 0; l < ql.length; l++) {
            var n = ql[l];
            n.blockedOn === t && (n.blockedOn = null)
        }
        for (; 0 < ql.length && (l = ql[0],
            l.blockedOn === null);)
            Dh(l),
                l.blockedOn === null && ql.shift();
        if (l = (t.ownerDocument || t).$$reactFormReplay,
            l != null)
            for (n = 0; n < l.length; n += 3) {
                var a = l[n]
                    , i = l[n + 1]
                    , s = a[ne] || null;
                if (typeof i == "function")
                    s || Mh(l);
                else if (s) {
                    var h = null;
                    if (i && i.hasAttribute("formAction")) {
                        if (a = i,
                            s = i[ne] || null)
                            h = s.formAction;
                        else if (er(a) !== null)
                            continue
                    } else
                        h = s.action;
                    typeof h == "function" ? l[n + 1] = h : (l.splice(n, 3),
                        n -= 3),
                        Mh(l)
                }
            }
    }
    function Nh() {
        function t(i) {
            i.canIntercept && i.info === "react-transition" && i.intercept({
                handler: function () {
                    return new Promise(function (s) {
                        return a = s
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function e() {
            a !== null && (a(),
                a = null),
                n || setTimeout(l, 20)
        }
        function l() {
            if (!n && !navigation.transition) {
                var i = navigation.currentEntry;
                i && i.url != null && navigation.navigate(i.url, {
                    state: i.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var n = !1
                , a = null;
            return navigation.addEventListener("navigate", t),
                navigation.addEventListener("navigatesuccess", e),
                navigation.addEventListener("navigateerror", e),
                setTimeout(l, 100),
                function () {
                    n = !0,
                        navigation.removeEventListener("navigate", t),
                        navigation.removeEventListener("navigatesuccess", e),
                        navigation.removeEventListener("navigateerror", e),
                        a !== null && (a(),
                            a = null)
                }
        }
    }
    function nr(t) {
        this._internalRoot = t
    }
    bi.prototype.render = nr.prototype.render = function (t) {
        var e = this._internalRoot;
        if (e === null)
            throw Error(f(409));
        var l = e.current
            , n = Re();
        Ah(l, n, t, e, null, null)
    }
        ,
        bi.prototype.unmount = nr.prototype.unmount = function () {
            var t = this._internalRoot;
            if (t !== null) {
                this._internalRoot = null;
                var e = t.containerInfo;
                Ah(t.current, 2, null, t, null, null),
                    ti(),
                    e[sn] = null
            }
        }
        ;
    function bi(t) {
        this._internalRoot = t
    }
    bi.prototype.unstable_scheduleHydration = function (t) {
        if (t) {
            var e = Xr();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var l = 0; l < ql.length && e !== 0 && e < ql[l].priority; l++)
                ;
            ql.splice(l, 0, t),
                l === 0 && Dh(t)
        }
    }
        ;
    var jh = c.version;
    if (jh !== "19.2.3")
        throw Error(f(527, jh, "19.2.3"));
    G.findDOMNode = function (t) {
        var e = t._reactInternals;
        if (e === void 0)
            throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","),
                Error(f(268, t)));
        return t = y(e),
            t = t !== null ? b(t) : null,
            t = t === null ? null : t.stateNode,
            t
    }
        ;
    var O0 = {
        bundleType: 0,
        version: "19.2.3",
        rendererPackageName: "react-dom",
        currentDispatcherRef: U,
        reconcilerVersion: "19.2.3"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Ei = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Ei.isDisabled && Ei.supportsFiber)
            try {
                ta = Ei.inject(O0),
                    ye = Ei
            } catch { }
    }
    return Ja.createRoot = function (t, e) {
        if (!o(t))
            throw Error(f(299));
        var l = !1
            , n = ""
            , a = Go
            , i = Xo
            , s = Qo;
        return e != null && (e.unstable_strictMode === !0 && (l = !0),
            e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
            e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
            e.onCaughtError !== void 0 && (i = e.onCaughtError),
            e.onRecoverableError !== void 0 && (s = e.onRecoverableError)),
            e = Th(t, 1, !1, null, null, l, n, null, a, i, s, Nh),
            t[sn] = e.current,
            qf(t),
            new nr(e)
    }
        ,
        Ja.hydrateRoot = function (t, e, l) {
            if (!o(t))
                throw Error(f(299));
            var n = !1
                , a = ""
                , i = Go
                , s = Xo
                , h = Qo
                , v = null;
            return l != null && (l.unstable_strictMode === !0 && (n = !0),
                l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
                l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
                l.onCaughtError !== void 0 && (s = l.onCaughtError),
                l.onRecoverableError !== void 0 && (h = l.onRecoverableError),
                l.formState !== void 0 && (v = l.formState)),
                e = Th(t, 1, !0, e, l ?? null, n, a, v, i, s, h, Nh),
                e.context = Rh(null),
                l = e.current,
                n = Re(),
                n = Ki(n),
                a = Rl(n),
                a.callback = null,
                Al(l, a, n),
                l = n,
                e.current.lanes = l,
                la(e, l),
                Ve(e),
                t[sn] = e.current,
                qf(t),
                new bi(e)
        }
        ,
        Ja.version = "19.2.3",
        Ja
}
var Vh;
function H0() {
    if (Vh)
        return ir.exports;
    Vh = 1;
    function u() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)
            } catch (c) {
                console.error(c)
            }
    }
    return u(),
        ir.exports = j0(),
        ir.exports
}
var B0 = H0();
var Zh = "popstate";
function w0(u = {}) {
    function c(f, o) {
        let { pathname: d, search: m, hash: p } = f.location;
        return pr("", {
            pathname: d,
            search: m,
            hash: p
        }, o.state && o.state.usr || null, o.state && o.state.key || "default")
    }
    function r(f, o) {
        return typeof o == "string" ? o : ka(o)
    }
    return L0(c, r, null, u)
}
function Ct(u, c) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(c)
}
function Le(u, c) {
    if (!u) {
        typeof console < "u" && console.warn(c);
        try {
            throw new Error(c)
        } catch { }
    }
}
function q0() {
    return Math.random().toString(36).substring(2, 10)
}
function Kh(u, c) {
    return {
        usr: u.state,
        key: u.key,
        idx: c
    }
}
function pr(u, c, r = null, f) {
    return {
        pathname: typeof u == "string" ? u : u.pathname,
        search: "",
        hash: "",
        ...typeof c == "string" ? $n(c) : c,
        state: r,
        key: c && c.key || f || q0()
    }
}
function ka({ pathname: u = "/", search: c = "", hash: r = "" }) {
    return c && c !== "?" && (u += c.charAt(0) === "?" ? c : "?" + c),
        r && r !== "#" && (u += r.charAt(0) === "#" ? r : "#" + r),
        u
}
function $n(u) {
    let c = {};
    if (u) {
        let r = u.indexOf("#");
        r >= 0 && (c.hash = u.substring(r),
            u = u.substring(0, r));
        let f = u.indexOf("?");
        f >= 0 && (c.search = u.substring(f),
            u = u.substring(0, f)),
            u && (c.pathname = u)
    }
    return c
}
function L0(u, c, r, f = {}) {
    let { window: o = document.defaultView, v5Compat: d = !1 } = f
        , m = o.history
        , p = "POP"
        , g = null
        , y = b();
    y == null && (y = 0,
        m.replaceState({
            ...m.state,
            idx: y
        }, ""));
    function b() {
        return (m.state || {
            idx: null
        }).idx
    }
    function T() {
        p = "POP";
        let H = b()
            , Y = H == null ? null : H - y;
        y = H,
            g && g({
                action: p,
                location: L.location,
                delta: Y
            })
    }
    function q(H, Y) {
        p = "PUSH";
        let V = pr(L.location, H, Y);
        y = b() + 1;
        let K = Kh(V, y)
            , at = L.createHref(V);
        try {
            m.pushState(K, "", at)
        } catch (ut) {
            if (ut instanceof DOMException && ut.name === "DataCloneError")
                throw ut;
            o.location.assign(at)
        }
        d && g && g({
            action: p,
            location: L.location,
            delta: 1
        })
    }
    function Q(H, Y) {
        p = "REPLACE";
        let V = pr(L.location, H, Y);
        y = b();
        let K = Kh(V, y)
            , at = L.createHref(V);
        m.replaceState(K, "", at),
            d && g && g({
                action: p,
                location: L.location,
                delta: 0
            })
    }
    function x(H) {
        return Y0(H)
    }
    let L = {
        get action() {
            return p
        },
        get location() {
            return u(o, m)
        },
        listen(H) {
            if (g)
                throw new Error("A history only accepts one active listener");
            return o.addEventListener(Zh, T),
                g = H,
                () => {
                    o.removeEventListener(Zh, T),
                        g = null
                }
        },
        createHref(H) {
            return c(o, H)
        },
        createURL: x,
        encodeLocation(H) {
            let Y = x(H);
            return {
                pathname: Y.pathname,
                search: Y.search,
                hash: Y.hash
            }
        },
        push: q,
        replace: Q,
        go(H) {
            return m.go(H)
        }
    };
    return L
}
function Y0(u, c = !1) {
    let r = "http://localhost";
    typeof window < "u" && (r = window.location.origin !== "null" ? window.location.origin : window.location.href),
        Ct(r, "No window.location.(origin|href) available to create URL");
    let f = typeof u == "string" ? u : ka(u);
    return f = f.replace(/ $/, "%20"),
        !c && f.startsWith("//") && (f = r + f),
        new URL(f, r)
}
function hm(u, c, r = "/") {
    return G0(u, c, r, !1)
}
function G0(u, c, r, f) {
    let o = typeof c == "string" ? $n(c) : c
        , d = dl(o.pathname || "/", r);
    if (d == null)
        return null;
    let m = mm(u);
    X0(m);
    let p = null;
    for (let g = 0; p == null && g < m.length; ++g) {
        let y = I0(d);
        p = W0(m[g], y, f)
    }
    return p
}
function mm(u, c = [], r = [], f = "", o = !1) {
    let d = (m, p, g = o, y) => {
        let b = {
            relativePath: y === void 0 ? m.path || "" : y,
            caseSensitive: m.caseSensitive === !0,
            childrenIndex: p,
            route: m
        };
        if (b.relativePath.startsWith("/")) {
            if (!b.relativePath.startsWith(f) && g)
                return;
            Ct(b.relativePath.startsWith(f), `Absolute route path "${b.relativePath}" nested under path "${f}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),
                b.relativePath = b.relativePath.slice(f.length)
        }
        let T = ol([f, b.relativePath])
            , q = r.concat(b);
        m.children && m.children.length > 0 && (Ct(m.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${T}".`),
            mm(m.children, c, q, T, g)),
            !(m.path == null && !m.index) && c.push({
                path: T,
                score: $0(T, m.index),
                routesMeta: q
            })
    }
        ;
    return u.forEach((m, p) => {
        if (m.path === "" || !m.path?.includes("?"))
            d(m, p);
        else
            for (let g of ym(m.path))
                d(m, p, !0, g)
    }
    ),
        c
}
function ym(u) {
    let c = u.split("/");
    if (c.length === 0)
        return [];
    let [r, ...f] = c
        , o = r.endsWith("?")
        , d = r.replace(/\?$/, "");
    if (f.length === 0)
        return o ? [d, ""] : [d];
    let m = ym(f.join("/"))
        , p = [];
    return p.push(...m.map(g => g === "" ? d : [d, g].join("/"))),
        o && p.push(...m),
        p.map(g => u.startsWith("/") && g === "" ? "/" : g)
}
function X0(u) {
    u.sort((c, r) => c.score !== r.score ? r.score - c.score : k0(c.routesMeta.map(f => f.childrenIndex), r.routesMeta.map(f => f.childrenIndex)))
}
var Q0 = /^:[\w-]+$/
    , V0 = 3
    , Z0 = 2
    , K0 = 1
    , J0 = 10
    , F0 = -2
    , Jh = u => u === "*";
function $0(u, c) {
    let r = u.split("/")
        , f = r.length;
    return r.some(Jh) && (f += F0),
        c && (f += Z0),
        r.filter(o => !Jh(o)).reduce((o, d) => o + (Q0.test(d) ? V0 : d === "" ? K0 : J0), f)
}
function k0(u, c) {
    return u.length === c.length && u.slice(0, -1).every((f, o) => f === c[o]) ? u[u.length - 1] - c[c.length - 1] : 0
}
function W0(u, c, r = !1) {
    let { routesMeta: f } = u
        , o = {}
        , d = "/"
        , m = [];
    for (let p = 0; p < f.length; ++p) {
        let g = f[p]
            , y = p === f.length - 1
            , b = d === "/" ? c : c.slice(d.length) || "/"
            , T = Ci({
                path: g.relativePath,
                caseSensitive: g.caseSensitive,
                end: y
            }, b)
            , q = g.route;
        if (!T && y && r && !f[f.length - 1].route.index && (T = Ci({
            path: g.relativePath,
            caseSensitive: g.caseSensitive,
            end: !1
        }, b)),
            !T)
            return null;
        Object.assign(o, T.params),
            m.push({
                params: o,
                pathname: ol([d, T.pathname]),
                pathnameBase: nv(ol([d, T.pathnameBase])),
                route: q
            }),
            T.pathnameBase !== "/" && (d = ol([d, T.pathnameBase]))
    }
    return m
}
function Ci(u, c) {
    typeof u == "string" && (u = {
        path: u,
        caseSensitive: !1,
        end: !0
    });
    let [r, f] = P0(u.path, u.caseSensitive, u.end)
        , o = c.match(r);
    if (!o)
        return null;
    let d = o[0]
        , m = d.replace(/(.)\/+$/, "$1")
        , p = o.slice(1);
    return {
        params: f.reduce((y, { paramName: b, isOptional: T }, q) => {
            if (b === "*") {
                let x = p[q] || "";
                m = d.slice(0, d.length - x.length).replace(/(.)\/+$/, "$1")
            }
            const Q = p[q];
            return T && !Q ? y[b] = void 0 : y[b] = (Q || "").replace(/%2F/g, "/"),
                y
        }
            , {}),
        pathname: d,
        pathnameBase: m,
        pattern: u
    }
}
function P0(u, c = !1, r = !0) {
    Le(u === "*" || !u.endsWith("*") || u.endsWith("/*"), `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`);
    let f = []
        , o = "^" + u.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (m, p, g) => (f.push({
            paramName: p,
            isOptional: g != null
        }),
            g ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return u.endsWith("*") ? (f.push({
        paramName: "*"
    }),
        o += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? o += "\\/*$" : u !== "" && u !== "/" && (o += "(?:(?=\\/|$))"),
        [new RegExp(o, c ? void 0 : "i"), f]
}
function I0(u) {
    try {
        return u.split("/").map(c => decodeURIComponent(c).replace(/\//g, "%2F")).join("/")
    } catch (c) {
        return Le(!1, `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),
            u
    }
}
function dl(u, c) {
    if (c === "/")
        return u;
    if (!u.toLowerCase().startsWith(c.toLowerCase()))
        return null;
    let r = c.endsWith("/") ? c.length - 1 : c.length
        , f = u.charAt(r);
    return f && f !== "/" ? null : u.slice(r) || "/"
}
var pm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
    , tv = u => pm.test(u);
function ev(u, c = "/") {
    let { pathname: r, search: f = "", hash: o = "" } = typeof u == "string" ? $n(u) : u, d;
    if (r)
        if (tv(r))
            d = r;
        else {
            if (r.includes("//")) {
                let m = r;
                r = r.replace(/\/\/+/g, "/"),
                    Le(!1, `Pathnames cannot have embedded double slashes - normalizing ${m} -> ${r}`)
            }
            r.startsWith("/") ? d = Fh(r.substring(1), "/") : d = Fh(r, c)
        }
    else
        d = c;
    return {
        pathname: d,
        search: av(f),
        hash: uv(o)
    }
}
function Fh(u, c) {
    let r = c.replace(/\/+$/, "").split("/");
    return u.split("/").forEach(o => {
        o === ".." ? r.length > 1 && r.pop() : o !== "." && r.push(o)
    }
    ),
        r.length > 1 ? r.join("/") : "/"
}
function sr(u, c, r, f) {
    return `Cannot include a '${u}' character in a manually specified \`to.${c}\` field [${JSON.stringify(f)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}
function lv(u) {
    return u.filter((c, r) => r === 0 || c.route.path && c.route.path.length > 0)
}
function vm(u) {
    let c = lv(u);
    return c.map((r, f) => f === c.length - 1 ? r.pathname : r.pathnameBase)
}
function gm(u, c, r, f = !1) {
    let o;
    typeof u == "string" ? o = $n(u) : (o = {
        ...u
    },
        Ct(!o.pathname || !o.pathname.includes("?"), sr("?", "pathname", "search", o)),
        Ct(!o.pathname || !o.pathname.includes("#"), sr("#", "pathname", "hash", o)),
        Ct(!o.search || !o.search.includes("#"), sr("#", "search", "hash", o)));
    let d = u === "" || o.pathname === "", m = d ? "/" : o.pathname, p;
    if (m == null)
        p = r;
    else {
        let T = c.length - 1;
        if (!f && m.startsWith("..")) {
            let q = m.split("/");
            for (; q[0] === "..";)
                q.shift(),
                    T -= 1;
            o.pathname = q.join("/")
        }
        p = T >= 0 ? c[T] : "/"
    }
    let g = ev(o, p)
        , y = m && m !== "/" && m.endsWith("/")
        , b = (d || m === ".") && r.endsWith("/");
    return !g.pathname.endsWith("/") && (y || b) && (g.pathname += "/"),
        g
}
var ol = u => u.join("/").replace(/\/\/+/g, "/")
    , nv = u => u.replace(/\/+$/, "").replace(/^\/*/, "/")
    , av = u => !u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u
    , uv = u => !u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u
    , iv = class {
        constructor(u, c, r, f = !1) {
            this.status = u,
                this.statusText = c || "",
                this.internal = f,
                r instanceof Error ? (this.data = r.toString(),
                    this.error = r) : this.data = r
        }
    }
    ;
function cv(u) {
    return u != null && typeof u.status == "number" && typeof u.statusText == "string" && typeof u.internal == "boolean" && "data" in u
}
function fv(u) {
    return u.map(c => c.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var Sm = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function bm(u, c) {
    let r = u;
    if (typeof r != "string" || !pm.test(r))
        return {
            absoluteURL: void 0,
            isExternal: !1,
            to: r
        };
    let f = r
        , o = !1;
    if (Sm)
        try {
            let d = new URL(window.location.href)
                , m = r.startsWith("//") ? new URL(d.protocol + r) : new URL(r)
                , p = dl(m.pathname, c);
            m.origin === d.origin && p != null ? r = p + m.search + m.hash : o = !0
        } catch {
            Le(!1, `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
    return {
        absoluteURL: f,
        isExternal: o,
        to: r
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Em = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Em);
var rv = ["GET", ...Em];
new Set(rv);
var kn = D.createContext(null);
kn.displayName = "DataRouter";
var Ui = D.createContext(null);
Ui.displayName = "DataRouterState";
var sv = D.createContext(!1)
    , Tm = D.createContext({
        isTransitioning: !1
    });
Tm.displayName = "ViewTransition";
var ov = D.createContext(new Map);
ov.displayName = "Fetchers";
var dv = D.createContext(null);
dv.displayName = "Await";
var He = D.createContext(null);
He.displayName = "Navigation";
var Wa = D.createContext(null);
Wa.displayName = "Location";
var ml = D.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
ml.displayName = "Route";
var Rr = D.createContext(null);
Rr.displayName = "RouteError";
var Rm = "REACT_ROUTER_ERROR"
    , hv = "REDIRECT"
    , mv = "ROUTE_ERROR_RESPONSE";
function yv(u) {
    if (u.startsWith(`${Rm}:${hv}:{`))
        try {
            let c = JSON.parse(u.slice(28));
            if (typeof c == "object" && c && typeof c.status == "number" && typeof c.statusText == "string" && typeof c.location == "string" && typeof c.reloadDocument == "boolean" && typeof c.replace == "boolean")
                return c
        } catch { }
}
function pv(u) {
    if (u.startsWith(`${Rm}:${mv}:{`))
        try {
            let c = JSON.parse(u.slice(40));
            if (typeof c == "object" && c && typeof c.status == "number" && typeof c.statusText == "string")
                return new iv(c.status, c.statusText, c.data)
        } catch { }
}
function vv(u, { relative: c } = {}) {
    Ct(Pa(), "useHref() may be used only in the context of a <Router> component.");
    let { basename: r, navigator: f } = D.useContext(He)
        , { hash: o, pathname: d, search: m } = Ia(u, {
            relative: c
        })
        , p = d;
    return r !== "/" && (p = d === "/" ? r : ol([r, d])),
        f.createHref({
            pathname: p,
            search: m,
            hash: o
        })
}
function Pa() {
    return D.useContext(Wa) != null
}
function rn() {
    return Ct(Pa(), "useLocation() may be used only in the context of a <Router> component."),
        D.useContext(Wa).location
}
var Am = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Om(u) {
    D.useContext(He).static || D.useLayoutEffect(u)
}
function Ar() {
    let { isDataRoute: u } = D.useContext(ml);
    return u ? Dv() : gv()
}
function gv() {
    Ct(Pa(), "useNavigate() may be used only in the context of a <Router> component.");
    let u = D.useContext(kn)
        , { basename: c, navigator: r } = D.useContext(He)
        , { matches: f } = D.useContext(ml)
        , { pathname: o } = rn()
        , d = JSON.stringify(vm(f))
        , m = D.useRef(!1);
    return Om(() => {
        m.current = !0
    }
    ),
        D.useCallback((g, y = {}) => {
            if (Le(m.current, Am),
                !m.current)
                return;
            if (typeof g == "number") {
                r.go(g);
                return
            }
            let b = gm(g, JSON.parse(d), o, y.relative === "path");
            u == null && c !== "/" && (b.pathname = b.pathname === "/" ? c : ol([c, b.pathname])),
                (y.replace ? r.replace : r.push)(b, y.state, y)
        }
            , [c, r, d, o, u])
}
D.createContext(null);
function Ia(u, { relative: c } = {}) {
    let { matches: r } = D.useContext(ml)
        , { pathname: f } = rn()
        , o = JSON.stringify(vm(r));
    return D.useMemo(() => gm(u, JSON.parse(o), f, c === "path"), [u, o, f, c])
}
function Sv(u, c) {
    return zm(u, c)
}
function zm(u, c, r, f, o) {
    Ct(Pa(), "useRoutes() may be used only in the context of a <Router> component.");
    let { navigator: d } = D.useContext(He)
        , { matches: m } = D.useContext(ml)
        , p = m[m.length - 1]
        , g = p ? p.params : {}
        , y = p ? p.pathname : "/"
        , b = p ? p.pathnameBase : "/"
        , T = p && p.route;
    {
        let V = T && T.path || "";
        xm(y, !T || V.endsWith("*") || V.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${V}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${V}"> to <Route path="${V === "/" ? "*" : `${V}/*`}">.`)
    }
    let q = rn(), Q;
    if (c) {
        let V = typeof c == "string" ? $n(c) : c;
        Ct(b === "/" || V.pathname?.startsWith(b), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${V.pathname}" was given in the \`location\` prop.`),
            Q = V
    } else
        Q = q;
    let x = Q.pathname || "/"
        , L = x;
    if (b !== "/") {
        let V = b.replace(/^\//, "").split("/");
        L = "/" + x.replace(/^\//, "").split("/").slice(V.length).join("/")
    }
    let H = hm(u, {
        pathname: L
    });
    Le(T || H != null, `No routes matched location "${Q.pathname}${Q.search}${Q.hash}" `),
        Le(H == null || H[H.length - 1].route.element !== void 0 || H[H.length - 1].route.Component !== void 0 || H[H.length - 1].route.lazy !== void 0, `Matched leaf route at location "${Q.pathname}${Q.search}${Q.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
    let Y = Av(H && H.map(V => Object.assign({}, V, {
        params: Object.assign({}, g, V.params),
        pathname: ol([b, d.encodeLocation ? d.encodeLocation(V.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : V.pathname]),
        pathnameBase: V.pathnameBase === "/" ? b : ol([b, d.encodeLocation ? d.encodeLocation(V.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : V.pathnameBase])
    })), m, r, f, o);
    return c && Y ? D.createElement(Wa.Provider, {
        value: {
            location: {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
                ...Q
            },
            navigationType: "POP"
        }
    }, Y) : Y
}
function bv() {
    let u = Cv()
        , c = cv(u) ? `${u.status} ${u.statusText}` : u instanceof Error ? u.message : JSON.stringify(u)
        , r = u instanceof Error ? u.stack : null
        , f = "rgba(200,200,200, 0.5)"
        , o = {
            padding: "0.5rem",
            backgroundColor: f
        }
        , d = {
            padding: "2px 4px",
            backgroundColor: f
        }
        , m = null;
    return console.error("Error handled by React Router default ErrorBoundary:", u),
        m = D.createElement(D.Fragment, null, D.createElement("p", null, "💿 Hey developer 👋"), D.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", D.createElement("code", {
            style: d
        }, "ErrorBoundary"), " or", " ", D.createElement("code", {
            style: d
        }, "errorElement"), " prop on your route.")),
        D.createElement(D.Fragment, null, D.createElement("h2", null, "Unexpected Application Error!"), D.createElement("h3", {
            style: {
                fontStyle: "italic"
            }
        }, c), r ? D.createElement("pre", {
            style: o
        }, r) : null, m)
}
var Ev = D.createElement(bv, null)
    , _m = class extends D.Component {
        constructor(u) {
            super(u),
                this.state = {
                    location: u.location,
                    revalidation: u.revalidation,
                    error: u.error
                }
        }
        static getDerivedStateFromError(u) {
            return {
                error: u
            }
        }
        static getDerivedStateFromProps(u, c) {
            return c.location !== u.location || c.revalidation !== "idle" && u.revalidation === "idle" ? {
                error: u.error,
                location: u.location,
                revalidation: u.revalidation
            } : {
                error: u.error !== void 0 ? u.error : c.error,
                location: c.location,
                revalidation: u.revalidation || c.revalidation
            }
        }
        componentDidCatch(u, c) {
            this.props.onError ? this.props.onError(u, c) : console.error("React Router caught the following error during render", u)
        }
        render() {
            let u = this.state.error;
            if (this.context && typeof u == "object" && u && "digest" in u && typeof u.digest == "string") {
                const r = pv(u.digest);
                r && (u = r)
            }
            let c = u !== void 0 ? D.createElement(ml.Provider, {
                value: this.props.routeContext
            }, D.createElement(Rr.Provider, {
                value: u,
                children: this.props.component
            })) : this.props.children;
            return this.context ? D.createElement(Tv, {
                error: u
            }, c) : c
        }
    }
    ;
_m.contextType = sv;
var or = new WeakMap;
function Tv({ children: u, error: c }) {
    let { basename: r } = D.useContext(He);
    if (typeof c == "object" && c && "digest" in c && typeof c.digest == "string") {
        let f = yv(c.digest);
        if (f) {
            let o = or.get(c);
            if (o)
                throw o;
            let d = bm(f.location, r);
            if (Sm && !or.get(c))
                if (d.isExternal || f.reloadDocument)
                    window.location.href = d.absoluteURL || d.to;
                else {
                    const m = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(d.to, {
                        replace: f.replace
                    }));
                    throw or.set(c, m),
                    m
                }
            return D.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${d.absoluteURL || d.to}`
            })
        }
    }
    return u
}
function Rv({ routeContext: u, match: c, children: r }) {
    let f = D.useContext(kn);
    return f && f.static && f.staticContext && (c.route.errorElement || c.route.ErrorBoundary) && (f.staticContext._deepestRenderedBoundaryId = c.route.id),
        D.createElement(ml.Provider, {
            value: u
        }, r)
}
function Av(u, c = [], r = null, f = null, o = null) {
    if (u == null) {
        if (!r)
            return null;
        if (r.errors)
            u = r.matches;
        else if (c.length === 0 && !r.initialized && r.matches.length > 0)
            u = r.matches;
        else
            return null
    }
    let d = u
        , m = r?.errors;
    if (m != null) {
        let b = d.findIndex(T => T.route.id && m?.[T.route.id] !== void 0);
        Ct(b >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(m).join(",")}`),
            d = d.slice(0, Math.min(d.length, b + 1))
    }
    let p = !1
        , g = -1;
    if (r)
        for (let b = 0; b < d.length; b++) {
            let T = d[b];
            if ((T.route.HydrateFallback || T.route.hydrateFallbackElement) && (g = b),
                T.route.id) {
                let { loaderData: q, errors: Q } = r
                    , x = T.route.loader && !q.hasOwnProperty(T.route.id) && (!Q || Q[T.route.id] === void 0);
                if (T.route.lazy || x) {
                    p = !0,
                        g >= 0 ? d = d.slice(0, g + 1) : d = [d[0]];
                    break
                }
            }
        }
    let y = r && f ? (b, T) => {
        f(b, {
            location: r.location,
            params: r.matches?.[0]?.params ?? {},
            unstable_pattern: fv(r.matches),
            errorInfo: T
        })
    }
        : void 0;
    return d.reduceRight((b, T, q) => {
        let Q, x = !1, L = null, H = null;
        r && (Q = m && T.route.id ? m[T.route.id] : void 0,
            L = T.route.errorElement || Ev,
            p && (g < 0 && q === 0 ? (xm("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
                x = !0,
                H = null) : g === q && (x = !0,
                    H = T.route.hydrateFallbackElement || null)));
        let Y = c.concat(d.slice(0, q + 1))
            , V = () => {
                let K;
                return Q ? K = L : x ? K = H : T.route.Component ? K = D.createElement(T.route.Component, null) : T.route.element ? K = T.route.element : K = b,
                    D.createElement(Rv, {
                        match: T,
                        routeContext: {
                            outlet: b,
                            matches: Y,
                            isDataRoute: r != null
                        },
                        children: K
                    })
            }
            ;
        return r && (T.route.ErrorBoundary || T.route.errorElement || q === 0) ? D.createElement(_m, {
            location: r.location,
            revalidation: r.revalidation,
            component: L,
            error: Q,
            children: V(),
            routeContext: {
                outlet: null,
                matches: Y,
                isDataRoute: !0
            },
            onError: y
        }) : V()
    }
        , null)
}
function Or(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Ov(u) {
    let c = D.useContext(kn);
    return Ct(c, Or(u)),
        c
}
function zv(u) {
    let c = D.useContext(Ui);
    return Ct(c, Or(u)),
        c
}
function _v(u) {
    let c = D.useContext(ml);
    return Ct(c, Or(u)),
        c
}
function zr(u) {
    let c = _v(u)
        , r = c.matches[c.matches.length - 1];
    return Ct(r.route.id, `${u} can only be used on routes that contain a unique "id"`),
        r.route.id
}
function xv() {
    return zr("useRouteId")
}
function Cv() {
    let u = D.useContext(Rr)
        , c = zv("useRouteError")
        , r = zr("useRouteError");
    return u !== void 0 ? u : c.errors?.[r]
}
function Dv() {
    let { router: u } = Ov("useNavigate")
        , c = zr("useNavigate")
        , r = D.useRef(!1);
    return Om(() => {
        r.current = !0
    }
    ),
        D.useCallback(async (o, d = {}) => {
            Le(r.current, Am),
                r.current && (typeof o == "number" ? await u.navigate(o) : await u.navigate(o, {
                    fromRouteId: c,
                    ...d
                }))
        }
            , [u, c])
}
var $h = {};
function xm(u, c, r) {
    !c && !$h[u] && ($h[u] = !0,
        Le(!1, r))
}
D.memo(Uv);
function Uv({ routes: u, future: c, state: r, onError: f }) {
    return zm(u, void 0, r, f, c)
}
function sl(u) {
    Ct(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")
}
function Mv({ basename: u = "/", children: c = null, location: r, navigationType: f = "POP", navigator: o, static: d = !1, unstable_useTransitions: m }) {
    Ct(!Pa(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let p = u.replace(/^\/*/, "/")
        , g = D.useMemo(() => ({
            basename: p,
            navigator: o,
            static: d,
            unstable_useTransitions: m,
            future: {}
        }), [p, o, d, m]);
    typeof r == "string" && (r = $n(r));
    let { pathname: y = "/", search: b = "", hash: T = "", state: q = null, key: Q = "default" } = r
        , x = D.useMemo(() => {
            let L = dl(y, p);
            return L == null ? null : {
                location: {
                    pathname: L,
                    search: b,
                    hash: T,
                    state: q,
                    key: Q
                },
                navigationType: f
            }
        }
            , [p, y, b, T, q, Q, f]);
    return Le(x != null, `<Router basename="${p}"> is not able to match the URL "${y}${b}${T}" because it does not start with the basename, so the <Router> won't render anything.`),
        x == null ? null : D.createElement(He.Provider, {
            value: g
        }, D.createElement(Wa.Provider, {
            children: c,
            value: x
        }))
}
function Nv({ children: u, location: c }) {
    return Sv(vr(u), c)
}
function vr(u, c = []) {
    let r = [];
    return D.Children.forEach(u, (f, o) => {
        if (!D.isValidElement(f))
            return;
        let d = [...c, o];
        if (f.type === D.Fragment) {
            r.push.apply(r, vr(f.props.children, d));
            return
        }
        Ct(f.type === sl, `[${typeof f.type == "string" ? f.type : f.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),
            Ct(!f.props.index || !f.props.children, "An index route cannot have child routes.");
        let m = {
            id: f.props.id || d.join("-"),
            caseSensitive: f.props.caseSensitive,
            element: f.props.element,
            Component: f.props.Component,
            index: f.props.index,
            path: f.props.path,
            middleware: f.props.middleware,
            loader: f.props.loader,
            action: f.props.action,
            hydrateFallbackElement: f.props.hydrateFallbackElement,
            HydrateFallback: f.props.HydrateFallback,
            errorElement: f.props.errorElement,
            ErrorBoundary: f.props.ErrorBoundary,
            hasErrorBoundary: f.props.hasErrorBoundary === !0 || f.props.ErrorBoundary != null || f.props.errorElement != null,
            shouldRevalidate: f.props.shouldRevalidate,
            handle: f.props.handle,
            lazy: f.props.lazy
        };
        f.props.children && (m.children = vr(f.props.children, d)),
            r.push(m)
    }
    ),
        r
}
var Ai = "get"
    , Oi = "application/x-www-form-urlencoded";
function Mi(u) {
    return typeof HTMLElement < "u" && u instanceof HTMLElement
}
function jv(u) {
    return Mi(u) && u.tagName.toLowerCase() === "button"
}
function Hv(u) {
    return Mi(u) && u.tagName.toLowerCase() === "form"
}
function Bv(u) {
    return Mi(u) && u.tagName.toLowerCase() === "input"
}
function wv(u) {
    return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey)
}
function qv(u, c) {
    return u.button === 0 && (!c || c === "_self") && !wv(u)
}
var Ti = null;
function Lv() {
    if (Ti === null)
        try {
            new FormData(document.createElement("form"), 0),
                Ti = !1
        } catch {
            Ti = !0
        }
    return Ti
}
var Yv = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function dr(u) {
    return u != null && !Yv.has(u) ? (Le(!1, `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Oi}"`),
        null) : u
}
function Gv(u, c) {
    let r, f, o, d, m;
    if (Hv(u)) {
        let p = u.getAttribute("action");
        f = p ? dl(p, c) : null,
            r = u.getAttribute("method") || Ai,
            o = dr(u.getAttribute("enctype")) || Oi,
            d = new FormData(u)
    } else if (jv(u) || Bv(u) && (u.type === "submit" || u.type === "image")) {
        let p = u.form;
        if (p == null)
            throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let g = u.getAttribute("formaction") || p.getAttribute("action");
        if (f = g ? dl(g, c) : null,
            r = u.getAttribute("formmethod") || p.getAttribute("method") || Ai,
            o = dr(u.getAttribute("formenctype")) || dr(p.getAttribute("enctype")) || Oi,
            d = new FormData(p, u),
            !Lv()) {
            let { name: y, type: b, value: T } = u;
            if (b === "image") {
                let q = y ? `${y}.` : "";
                d.append(`${q}x`, "0"),
                    d.append(`${q}y`, "0")
            } else
                y && d.append(y, T)
        }
    } else {
        if (Mi(u))
            throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        r = Ai,
            f = null,
            o = Oi,
            m = u
    }
    return d && o === "text/plain" && (m = d,
        d = void 0),
    {
        action: f,
        method: r.toLowerCase(),
        encType: o,
        formData: d,
        body: m
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function _r(u, c) {
    if (u === !1 || u === null || typeof u > "u")
        throw new Error(c)
}
function Xv(u, c, r) {
    let f = typeof u == "string" ? new URL(u, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : u;
    return f.pathname === "/" ? f.pathname = `_root.${r}` : c && dl(f.pathname, c) === "/" ? f.pathname = `${c.replace(/\/$/, "")}/_root.${r}` : f.pathname = `${f.pathname.replace(/\/$/, "")}.${r}`,
        f
}
async function Qv(u, c) {
    if (u.id in c)
        return c[u.id];
    try {
        let r = await import(u.module);
        return c[u.id] = r,
            r
    } catch (r) {
        return console.error(`Error loading route module \`${u.module}\`, reloading page...`),
            console.error(r),
            window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
            window.location.reload(),
            new Promise(() => { }
            )
    }
}
function Vv(u) {
    return u == null ? !1 : u.href == null ? u.rel === "preload" && typeof u.imageSrcSet == "string" && typeof u.imageSizes == "string" : typeof u.rel == "string" && typeof u.href == "string"
}
async function Zv(u, c, r) {
    let f = await Promise.all(u.map(async o => {
        let d = c.routes[o.route.id];
        if (d) {
            let m = await Qv(d, r);
            return m.links ? m.links() : []
        }
        return []
    }
    ));
    return $v(f.flat(1).filter(Vv).filter(o => o.rel === "stylesheet" || o.rel === "preload").map(o => o.rel === "stylesheet" ? {
        ...o,
        rel: "prefetch",
        as: "style"
    } : {
        ...o,
        rel: "prefetch"
    }))
}
function kh(u, c, r, f, o, d) {
    let m = (g, y) => r[y] ? g.route.id !== r[y].route.id : !0
        , p = (g, y) => r[y].pathname !== g.pathname || r[y].route.path?.endsWith("*") && r[y].params["*"] !== g.params["*"];
    return d === "assets" ? c.filter((g, y) => m(g, y) || p(g, y)) : d === "data" ? c.filter((g, y) => {
        let b = f.routes[g.route.id];
        if (!b || !b.hasLoader)
            return !1;
        if (m(g, y) || p(g, y))
            return !0;
        if (g.route.shouldRevalidate) {
            let T = g.route.shouldRevalidate({
                currentUrl: new URL(o.pathname + o.search + o.hash, window.origin),
                currentParams: r[0]?.params || {},
                nextUrl: new URL(u, window.origin),
                nextParams: g.params,
                defaultShouldRevalidate: !0
            });
            if (typeof T == "boolean")
                return T
        }
        return !0
    }
    ) : []
}
function Kv(u, c, { includeHydrateFallback: r } = {}) {
    return Jv(u.map(f => {
        let o = c.routes[f.route.id];
        if (!o)
            return [];
        let d = [o.module];
        return o.clientActionModule && (d = d.concat(o.clientActionModule)),
            o.clientLoaderModule && (d = d.concat(o.clientLoaderModule)),
            r && o.hydrateFallbackModule && (d = d.concat(o.hydrateFallbackModule)),
            o.imports && (d = d.concat(o.imports)),
            d
    }
    ).flat(1))
}
function Jv(u) {
    return [...new Set(u)]
}
function Fv(u) {
    let c = {}
        , r = Object.keys(u).sort();
    for (let f of r)
        c[f] = u[f];
    return c
}
function $v(u, c) {
    let r = new Set;
    return new Set(c),
        u.reduce((f, o) => {
            let d = JSON.stringify(Fv(o));
            return r.has(d) || (r.add(d),
                f.push({
                    key: d,
                    link: o
                })),
                f
        }
            , [])
}
function Cm() {
    let u = D.useContext(kn);
    return _r(u, "You must render this element inside a <DataRouterContext.Provider> element"),
        u
}
function kv() {
    let u = D.useContext(Ui);
    return _r(u, "You must render this element inside a <DataRouterStateContext.Provider> element"),
        u
}
var xr = D.createContext(void 0);
xr.displayName = "FrameworkContext";
function Dm() {
    let u = D.useContext(xr);
    return _r(u, "You must render this element inside a <HydratedRouter> element"),
        u
}
function Wv(u, c) {
    let r = D.useContext(xr)
        , [f, o] = D.useState(!1)
        , [d, m] = D.useState(!1)
        , { onFocus: p, onBlur: g, onMouseEnter: y, onMouseLeave: b, onTouchStart: T } = c
        , q = D.useRef(null);
    D.useEffect(() => {
        if (u === "render" && m(!0),
            u === "viewport") {
            let L = Y => {
                Y.forEach(V => {
                    m(V.isIntersecting)
                }
                )
            }
                , H = new IntersectionObserver(L, {
                    threshold: .5
                });
            return q.current && H.observe(q.current),
                () => {
                    H.disconnect()
                }
        }
    }
        , [u]),
        D.useEffect(() => {
            if (f) {
                let L = setTimeout(() => {
                    m(!0)
                }
                    , 100);
                return () => {
                    clearTimeout(L)
                }
            }
        }
            , [f]);
    let Q = () => {
        o(!0)
    }
        , x = () => {
            o(!1),
                m(!1)
        }
        ;
    return r ? u !== "intent" ? [d, q, {}] : [d, q, {
        onFocus: Fa(p, Q),
        onBlur: Fa(g, x),
        onMouseEnter: Fa(y, Q),
        onMouseLeave: Fa(b, x),
        onTouchStart: Fa(T, Q)
    }] : [!1, q, {}]
}
function Fa(u, c) {
    return r => {
        u && u(r),
            r.defaultPrevented || c(r)
    }
}
function Pv({ page: u, ...c }) {
    let { router: r } = Cm()
        , f = D.useMemo(() => hm(r.routes, u, r.basename), [r.routes, u, r.basename]);
    return f ? D.createElement(tg, {
        page: u,
        matches: f,
        ...c
    }) : null
}
function Iv(u) {
    let { manifest: c, routeModules: r } = Dm()
        , [f, o] = D.useState([]);
    return D.useEffect(() => {
        let d = !1;
        return Zv(u, c, r).then(m => {
            d || o(m)
        }
        ),
            () => {
                d = !0
            }
    }
        , [u, c, r]),
        f
}
function tg({ page: u, matches: c, ...r }) {
    let f = rn()
        , { manifest: o, routeModules: d } = Dm()
        , { basename: m } = Cm()
        , { loaderData: p, matches: g } = kv()
        , y = D.useMemo(() => kh(u, c, g, o, f, "data"), [u, c, g, o, f])
        , b = D.useMemo(() => kh(u, c, g, o, f, "assets"), [u, c, g, o, f])
        , T = D.useMemo(() => {
            if (u === f.pathname + f.search + f.hash)
                return [];
            let x = new Set
                , L = !1;
            if (c.forEach(Y => {
                let V = o.routes[Y.route.id];
                !V || !V.hasLoader || (!y.some(K => K.route.id === Y.route.id) && Y.route.id in p && d[Y.route.id]?.shouldRevalidate || V.hasClientLoader ? L = !0 : x.add(Y.route.id))
            }
            ),
                x.size === 0)
                return [];
            let H = Xv(u, m, "data");
            return L && x.size > 0 && H.searchParams.set("_routes", c.filter(Y => x.has(Y.route.id)).map(Y => Y.route.id).join(",")),
                [H.pathname + H.search]
        }
            , [m, p, f, o, y, c, u, d])
        , q = D.useMemo(() => Kv(b, o), [b, o])
        , Q = Iv(b);
    return D.createElement(D.Fragment, null, T.map(x => D.createElement("link", {
        key: x,
        rel: "prefetch",
        as: "fetch",
        href: x,
        ...r
    })), q.map(x => D.createElement("link", {
        key: x,
        rel: "modulepreload",
        href: x,
        ...r
    })), Q.map(({ key: x, link: L }) => D.createElement("link", {
        key: x,
        nonce: r.nonce,
        ...L
    })))
}
function eg(...u) {
    return c => {
        u.forEach(r => {
            typeof r == "function" ? r(c) : r != null && (r.current = c)
        }
        )
    }
}
var lg = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    lg && (window.__reactRouterVersion = "7.11.0")
} catch { }
function ng({ basename: u, children: c, unstable_useTransitions: r, window: f }) {
    let o = D.useRef();
    o.current == null && (o.current = w0({
        window: f,
        v5Compat: !0
    }));
    let d = o.current
        , [m, p] = D.useState({
            action: d.action,
            location: d.location
        })
        , g = D.useCallback(y => {
            r === !1 ? p(y) : D.startTransition(() => p(y))
        }
            , [r]);
    return D.useLayoutEffect(() => d.listen(g), [d, g]),
        D.createElement(Mv, {
            basename: u,
            children: c,
            location: m.location,
            navigationType: m.action,
            navigator: d,
            unstable_useTransitions: r
        })
}
var Um = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
    , je = D.forwardRef(function ({ onClick: c, discover: r = "render", prefetch: f = "none", relative: o, reloadDocument: d, replace: m, state: p, target: g, to: y, preventScrollReset: b, viewTransition: T, unstable_defaultShouldRevalidate: q, ...Q }, x) {
        let { basename: L, unstable_useTransitions: H } = D.useContext(He)
            , Y = typeof y == "string" && Um.test(y)
            , V = bm(y, L);
        y = V.to;
        let K = vv(y, {
            relative: o
        })
            , [at, ut, pt] = Wv(f, Q)
            , k = cg(y, {
                replace: m,
                state: p,
                target: g,
                preventScrollReset: b,
                relative: o,
                viewTransition: T,
                unstable_defaultShouldRevalidate: q,
                unstable_useTransitions: H
            });
        function Ot(It) {
            c && c(It),
                It.defaultPrevented || k(It)
        }
        let Ut = D.createElement("a", {
            ...Q,
            ...pt,
            href: V.absoluteURL || K,
            onClick: V.isExternal || d ? c : Ot,
            ref: eg(x, ut),
            target: g,
            "data-discover": !Y && r === "render" ? "true" : void 0
        });
        return at && !Y ? D.createElement(D.Fragment, null, Ut, D.createElement(Pv, {
            page: K
        })) : Ut
    });
je.displayName = "Link";
var ag = D.forwardRef(function ({ "aria-current": c = "page", caseSensitive: r = !1, className: f = "", end: o = !1, style: d, to: m, viewTransition: p, children: g, ...y }, b) {
    let T = Ia(m, {
        relative: y.relative
    })
        , q = rn()
        , Q = D.useContext(Ui)
        , { navigator: x, basename: L } = D.useContext(He)
        , H = Q != null && dg(T) && p === !0
        , Y = x.encodeLocation ? x.encodeLocation(T).pathname : T.pathname
        , V = q.pathname
        , K = Q && Q.navigation && Q.navigation.location ? Q.navigation.location.pathname : null;
    r || (V = V.toLowerCase(),
        K = K ? K.toLowerCase() : null,
        Y = Y.toLowerCase()),
        K && L && (K = dl(K, L) || K);
    const at = Y !== "/" && Y.endsWith("/") ? Y.length - 1 : Y.length;
    let ut = V === Y || !o && V.startsWith(Y) && V.charAt(at) === "/", pt = K != null && (K === Y || !o && K.startsWith(Y) && K.charAt(Y.length) === "/"), k = {
        isActive: ut,
        isPending: pt,
        isTransitioning: H
    }, Ot = ut ? c : void 0, Ut;
    typeof f == "function" ? Ut = f(k) : Ut = [f, ut ? "active" : null, pt ? "pending" : null, H ? "transitioning" : null].filter(Boolean).join(" ");
    let It = typeof d == "function" ? d(k) : d;
    return D.createElement(je, {
        ...y,
        "aria-current": Ot,
        className: Ut,
        ref: b,
        style: It,
        to: m,
        viewTransition: p
    }, typeof g == "function" ? g(k) : g)
});
ag.displayName = "NavLink";
var ug = D.forwardRef(({ discover: u = "render", fetcherKey: c, navigate: r, reloadDocument: f, replace: o, state: d, method: m = Ai, action: p, onSubmit: g, relative: y, preventScrollReset: b, viewTransition: T, unstable_defaultShouldRevalidate: q, ...Q }, x) => {
    let { unstable_useTransitions: L } = D.useContext(He)
        , H = sg()
        , Y = og(p, {
            relative: y
        })
        , V = m.toLowerCase() === "get" ? "get" : "post"
        , K = typeof p == "string" && Um.test(p)
        , at = ut => {
            if (g && g(ut),
                ut.defaultPrevented)
                return;
            ut.preventDefault();
            let pt = ut.nativeEvent.submitter
                , k = pt?.getAttribute("formmethod") || m
                , Ot = () => H(pt || ut.currentTarget, {
                    fetcherKey: c,
                    method: k,
                    navigate: r,
                    replace: o,
                    state: d,
                    relative: y,
                    preventScrollReset: b,
                    viewTransition: T,
                    unstable_defaultShouldRevalidate: q
                });
            L && r !== !1 ? D.startTransition(() => Ot()) : Ot()
        }
        ;
    return D.createElement("form", {
        ref: x,
        method: V,
        action: Y,
        onSubmit: f ? g : at,
        ...Q,
        "data-discover": !K && u === "render" ? "true" : void 0
    })
}
);
ug.displayName = "Form";
function ig(u) {
    return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}
function Mm(u) {
    let c = D.useContext(kn);
    return Ct(c, ig(u)),
        c
}
function cg(u, { target: c, replace: r, state: f, preventScrollReset: o, relative: d, viewTransition: m, unstable_defaultShouldRevalidate: p, unstable_useTransitions: g } = {}) {
    let y = Ar()
        , b = rn()
        , T = Ia(u, {
            relative: d
        });
    return D.useCallback(q => {
        if (qv(q, c)) {
            q.preventDefault();
            let Q = r !== void 0 ? r : ka(b) === ka(T)
                , x = () => y(u, {
                    replace: Q,
                    state: f,
                    preventScrollReset: o,
                    relative: d,
                    viewTransition: m,
                    unstable_defaultShouldRevalidate: p
                });
            g ? D.startTransition(() => x()) : x()
        }
    }
        , [b, y, T, r, f, c, u, o, d, m, p, g])
}
var fg = 0
    , rg = () => `__${String(++fg)}__`;
function sg() {
    let { router: u } = Mm("useSubmit")
        , { basename: c } = D.useContext(He)
        , r = xv()
        , f = u.fetch
        , o = u.navigate;
    return D.useCallback(async (d, m = {}) => {
        let { action: p, method: g, encType: y, formData: b, body: T } = Gv(d, c);
        if (m.navigate === !1) {
            let q = m.fetcherKey || rg();
            await f(q, r, m.action || p, {
                unstable_defaultShouldRevalidate: m.unstable_defaultShouldRevalidate,
                preventScrollReset: m.preventScrollReset,
                formData: b,
                body: T,
                formMethod: m.method || g,
                formEncType: m.encType || y,
                flushSync: m.flushSync
            })
        } else
            await o(m.action || p, {
                unstable_defaultShouldRevalidate: m.unstable_defaultShouldRevalidate,
                preventScrollReset: m.preventScrollReset,
                formData: b,
                body: T,
                formMethod: m.method || g,
                formEncType: m.encType || y,
                replace: m.replace,
                state: m.state,
                fromRouteId: r,
                flushSync: m.flushSync,
                viewTransition: m.viewTransition
            })
    }
        , [f, o, c, r])
}
function og(u, { relative: c } = {}) {
    let { basename: r } = D.useContext(He)
        , f = D.useContext(ml);
    Ct(f, "useFormAction must be used inside a RouteContext");
    let [o] = f.matches.slice(-1)
        , d = {
            ...Ia(u || ".", {
                relative: c
            })
        }
        , m = rn();
    if (u == null) {
        d.search = m.search;
        let p = new URLSearchParams(d.search)
            , g = p.getAll("index");
        if (g.some(b => b === "")) {
            p.delete("index"),
                g.filter(T => T).forEach(T => p.append("index", T));
            let b = p.toString();
            d.search = b ? `?${b}` : ""
        }
    }
    return (!u || u === ".") && o.route.index && (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"),
        r !== "/" && (d.pathname = d.pathname === "/" ? r : ol([r, d.pathname])),
        ka(d)
}
function dg(u, { relative: c } = {}) {
    let r = D.useContext(Tm);
    Ct(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let { basename: f } = Mm("useViewTransitionState")
        , o = Ia(u, {
            relative: c
        });
    if (!r.isTransitioning)
        return !1;
    let d = dl(r.currentLocation.pathname, f) || r.currentLocation.pathname
        , m = dl(r.nextLocation.pathname, f) || r.nextLocation.pathname;
    return Ci(o.pathname, m) != null || Ci(o.pathname, d) != null
}
function Nm(u, c) {
    return function () {
        return u.apply(c, arguments)
    }
}
const { toString: hg } = Object.prototype
    , { getPrototypeOf: Cr } = Object
    , { iterator: Ni, toStringTag: jm } = Symbol
    , ji = (u => c => {
        const r = hg.call(c);
        return u[r] || (u[r] = r.slice(8, -1).toLowerCase())
    }
    )(Object.create(null))
    , Ye = u => (u = u.toLowerCase(),
        c => ji(c) === u)
    , Hi = u => c => typeof c === u
    , { isArray: Wn } = Array
    , Fn = Hi("undefined");
function tu(u) {
    return u !== null && !Fn(u) && u.constructor !== null && !Fn(u.constructor) && se(u.constructor.isBuffer) && u.constructor.isBuffer(u)
}
const Hm = Ye("ArrayBuffer");
function mg(u) {
    let c;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? c = ArrayBuffer.isView(u) : c = u && u.buffer && Hm(u.buffer),
        c
}
const yg = Hi("string")
    , se = Hi("function")
    , Bm = Hi("number")
    , eu = u => u !== null && typeof u == "object"
    , pg = u => u === !0 || u === !1
    , zi = u => {
        if (ji(u) !== "object")
            return !1;
        const c = Cr(u);
        return (c === null || c === Object.prototype || Object.getPrototypeOf(c) === null) && !(jm in u) && !(Ni in u)
    }
    , vg = u => {
        if (!eu(u) || tu(u))
            return !1;
        try {
            return Object.keys(u).length === 0 && Object.getPrototypeOf(u) === Object.prototype
        } catch {
            return !1
        }
    }
    , gg = Ye("Date")
    , Sg = Ye("File")
    , bg = Ye("Blob")
    , Eg = Ye("FileList")
    , Tg = u => eu(u) && se(u.pipe)
    , Rg = u => {
        let c;
        return u && (typeof FormData == "function" && u instanceof FormData || se(u.append) && ((c = ji(u)) === "formdata" || c === "object" && se(u.toString) && u.toString() === "[object FormData]"))
    }
    , Ag = Ye("URLSearchParams")
    , [Og, zg, _g, xg] = ["ReadableStream", "Request", "Response", "Headers"].map(Ye)
    , Cg = u => u.trim ? u.trim() : u.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function lu(u, c, { allOwnKeys: r = !1 } = {}) {
    if (u === null || typeof u > "u")
        return;
    let f, o;
    if (typeof u != "object" && (u = [u]),
        Wn(u))
        for (f = 0,
            o = u.length; f < o; f++)
            c.call(null, u[f], f, u);
    else {
        if (tu(u))
            return;
        const d = r ? Object.getOwnPropertyNames(u) : Object.keys(u)
            , m = d.length;
        let p;
        for (f = 0; f < m; f++)
            p = d[f],
                c.call(null, u[p], p, u)
    }
}
function wm(u, c) {
    if (tu(u))
        return null;
    c = c.toLowerCase();
    const r = Object.keys(u);
    let f = r.length, o;
    for (; f-- > 0;)
        if (o = r[f],
            c === o.toLowerCase())
            return o;
    return null
}
const un = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global
    , qm = u => !Fn(u) && u !== un;
function gr() {
    const { caseless: u, skipUndefined: c } = qm(this) && this || {}
        , r = {}
        , f = (o, d) => {
            const m = u && wm(r, d) || d;
            zi(r[m]) && zi(o) ? r[m] = gr(r[m], o) : zi(o) ? r[m] = gr({}, o) : Wn(o) ? r[m] = o.slice() : (!c || !Fn(o)) && (r[m] = o)
        }
        ;
    for (let o = 0, d = arguments.length; o < d; o++)
        arguments[o] && lu(arguments[o], f);
    return r
}
const Dg = (u, c, r, { allOwnKeys: f } = {}) => (lu(c, (o, d) => {
    r && se(o) ? u[d] = Nm(o, r) : u[d] = o
}
    , {
        allOwnKeys: f
    }),
    u)
    , Ug = u => (u.charCodeAt(0) === 65279 && (u = u.slice(1)),
        u)
    , Mg = (u, c, r, f) => {
        u.prototype = Object.create(c.prototype, f),
            u.prototype.constructor = u,
            Object.defineProperty(u, "super", {
                value: c.prototype
            }),
            r && Object.assign(u.prototype, r)
    }
    , Ng = (u, c, r, f) => {
        let o, d, m;
        const p = {};
        if (c = c || {},
            u == null)
            return c;
        do {
            for (o = Object.getOwnPropertyNames(u),
                d = o.length; d-- > 0;)
                m = o[d],
                    (!f || f(m, u, c)) && !p[m] && (c[m] = u[m],
                        p[m] = !0);
            u = r !== !1 && Cr(u)
        } while (u && (!r || r(u, c)) && u !== Object.prototype);
        return c
    }
    , jg = (u, c, r) => {
        u = String(u),
            (r === void 0 || r > u.length) && (r = u.length),
            r -= c.length;
        const f = u.indexOf(c, r);
        return f !== -1 && f === r
    }
    , Hg = u => {
        if (!u)
            return null;
        if (Wn(u))
            return u;
        let c = u.length;
        if (!Bm(c))
            return null;
        const r = new Array(c);
        for (; c-- > 0;)
            r[c] = u[c];
        return r
    }
    , Bg = (u => c => u && c instanceof u)(typeof Uint8Array < "u" && Cr(Uint8Array))
    , wg = (u, c) => {
        const f = (u && u[Ni]).call(u);
        let o;
        for (; (o = f.next()) && !o.done;) {
            const d = o.value;
            c.call(u, d[0], d[1])
        }
    }
    , qg = (u, c) => {
        let r;
        const f = [];
        for (; (r = u.exec(c)) !== null;)
            f.push(r);
        return f
    }
    , Lg = Ye("HTMLFormElement")
    , Yg = u => u.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (r, f, o) {
        return f.toUpperCase() + o
    })
    , Wh = (({ hasOwnProperty: u }) => (c, r) => u.call(c, r))(Object.prototype)
    , Gg = Ye("RegExp")
    , Lm = (u, c) => {
        const r = Object.getOwnPropertyDescriptors(u)
            , f = {};
        lu(r, (o, d) => {
            let m;
            (m = c(o, d, u)) !== !1 && (f[d] = m || o)
        }
        ),
            Object.defineProperties(u, f)
    }
    , Xg = u => {
        Lm(u, (c, r) => {
            if (se(u) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
                return !1;
            const f = u[r];
            if (se(f)) {
                if (c.enumerable = !1,
                    "writable" in c) {
                    c.writable = !1;
                    return
                }
                c.set || (c.set = () => {
                    throw Error("Can not rewrite read-only method '" + r + "'")
                }
                )
            }
        }
        )
    }
    , Qg = (u, c) => {
        const r = {}
            , f = o => {
                o.forEach(d => {
                    r[d] = !0
                }
                )
            }
            ;
        return Wn(u) ? f(u) : f(String(u).split(c)),
            r
    }
    , Vg = () => { }
    , Zg = (u, c) => u != null && Number.isFinite(u = +u) ? u : c;
function Kg(u) {
    return !!(u && se(u.append) && u[jm] === "FormData" && u[Ni])
}
const Jg = u => {
    const c = new Array(10)
        , r = (f, o) => {
            if (eu(f)) {
                if (c.indexOf(f) >= 0)
                    return;
                if (tu(f))
                    return f;
                if (!("toJSON" in f)) {
                    c[o] = f;
                    const d = Wn(f) ? [] : {};
                    return lu(f, (m, p) => {
                        const g = r(m, o + 1);
                        !Fn(g) && (d[p] = g)
                    }
                    ),
                        c[o] = void 0,
                        d
                }
            }
            return f
        }
        ;
    return r(u, 0)
}
    , Fg = Ye("AsyncFunction")
    , $g = u => u && (eu(u) || se(u)) && se(u.then) && se(u.catch)
    , Ym = ((u, c) => u ? setImmediate : c ? ((r, f) => (un.addEventListener("message", ({ source: o, data: d }) => {
        o === un && d === r && f.length && f.shift()()
    }
        , !1),
        o => {
            f.push(o),
                un.postMessage(r, "*")
        }
    ))(`axios@${Math.random()}`, []) : r => setTimeout(r))(typeof setImmediate == "function", se(un.postMessage))
    , kg = typeof queueMicrotask < "u" ? queueMicrotask.bind(un) : typeof process < "u" && process.nextTick || Ym
    , Wg = u => u != null && se(u[Ni])
    , _ = {
        isArray: Wn,
        isArrayBuffer: Hm,
        isBuffer: tu,
        isFormData: Rg,
        isArrayBufferView: mg,
        isString: yg,
        isNumber: Bm,
        isBoolean: pg,
        isObject: eu,
        isPlainObject: zi,
        isEmptyObject: vg,
        isReadableStream: Og,
        isRequest: zg,
        isResponse: _g,
        isHeaders: xg,
        isUndefined: Fn,
        isDate: gg,
        isFile: Sg,
        isBlob: bg,
        isRegExp: Gg,
        isFunction: se,
        isStream: Tg,
        isURLSearchParams: Ag,
        isTypedArray: Bg,
        isFileList: Eg,
        forEach: lu,
        merge: gr,
        extend: Dg,
        trim: Cg,
        stripBOM: Ug,
        inherits: Mg,
        toFlatObject: Ng,
        kindOf: ji,
        kindOfTest: Ye,
        endsWith: jg,
        toArray: Hg,
        forEachEntry: wg,
        matchAll: qg,
        isHTMLForm: Lg,
        hasOwnProperty: Wh,
        hasOwnProp: Wh,
        reduceDescriptors: Lm,
        freezeMethods: Xg,
        toObjectSet: Qg,
        toCamelCase: Yg,
        noop: Vg,
        toFiniteNumber: Zg,
        findKey: wm,
        global: un,
        isContextDefined: qm,
        isSpecCompliantForm: Kg,
        toJSONObject: Jg,
        isAsyncFn: Fg,
        isThenable: $g,
        setImmediate: Ym,
        asap: kg,
        isIterable: Wg
    };
function lt(u, c, r, f, o) {
    Error.call(this),
        Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack,
        this.message = u,
        this.name = "AxiosError",
        c && (this.code = c),
        r && (this.config = r),
        f && (this.request = f),
        o && (this.response = o,
            this.status = o.status ? o.status : null)
}
_.inherits(lt, Error, {
    toJSON: function () {
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: _.toJSONObject(this.config),
            code: this.code,
            status: this.status
        }
    }
});
const Gm = lt.prototype
    , Xm = {};
["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach(u => {
    Xm[u] = {
        value: u
    }
}
);
Object.defineProperties(lt, Xm);
Object.defineProperty(Gm, "isAxiosError", {
    value: !0
});
lt.from = (u, c, r, f, o, d) => {
    const m = Object.create(Gm);
    _.toFlatObject(u, m, function (b) {
        return b !== Error.prototype
    }, y => y !== "isAxiosError");
    const p = u && u.message ? u.message : "Error"
        , g = c == null && u ? u.code : c;
    return lt.call(m, p, g, r, f, o),
        u && m.cause == null && Object.defineProperty(m, "cause", {
            value: u,
            configurable: !0
        }),
        m.name = u && u.name || "Error",
        d && Object.assign(m, d),
        m
}
    ;
const Pg = null;
function Sr(u) {
    return _.isPlainObject(u) || _.isArray(u)
}
function Qm(u) {
    return _.endsWith(u, "[]") ? u.slice(0, -2) : u
}
function Ph(u, c, r) {
    return u ? u.concat(c).map(function (o, d) {
        return o = Qm(o),
            !r && d ? "[" + o + "]" : o
    }).join(r ? "." : "") : c
}
function Ig(u) {
    return _.isArray(u) && !u.some(Sr)
}
const t1 = _.toFlatObject(_, {}, null, function (c) {
    return /^is[A-Z]/.test(c)
});
function Bi(u, c, r) {
    if (!_.isObject(u))
        throw new TypeError("target must be an object");
    c = c || new FormData,
        r = _.toFlatObject(r, {
            metaTokens: !0,
            dots: !1,
            indexes: !1
        }, !1, function (L, H) {
            return !_.isUndefined(H[L])
        });
    const f = r.metaTokens
        , o = r.visitor || b
        , d = r.dots
        , m = r.indexes
        , g = (r.Blob || typeof Blob < "u" && Blob) && _.isSpecCompliantForm(c);
    if (!_.isFunction(o))
        throw new TypeError("visitor must be a function");
    function y(x) {
        if (x === null)
            return "";
        if (_.isDate(x))
            return x.toISOString();
        if (_.isBoolean(x))
            return x.toString();
        if (!g && _.isBlob(x))
            throw new lt("Blob is not supported. Use a Buffer instead.");
        return _.isArrayBuffer(x) || _.isTypedArray(x) ? g && typeof Blob == "function" ? new Blob([x]) : Buffer.from(x) : x
    }
    function b(x, L, H) {
        let Y = x;
        if (x && !H && typeof x == "object") {
            if (_.endsWith(L, "{}"))
                L = f ? L : L.slice(0, -2),
                    x = JSON.stringify(x);
            else if (_.isArray(x) && Ig(x) || (_.isFileList(x) || _.endsWith(L, "[]")) && (Y = _.toArray(x)))
                return L = Qm(L),
                    Y.forEach(function (K, at) {
                        !(_.isUndefined(K) || K === null) && c.append(m === !0 ? Ph([L], at, d) : m === null ? L : L + "[]", y(K))
                    }),
                    !1
        }
        return Sr(x) ? !0 : (c.append(Ph(H, L, d), y(x)),
            !1)
    }
    const T = []
        , q = Object.assign(t1, {
            defaultVisitor: b,
            convertValue: y,
            isVisitable: Sr
        });
    function Q(x, L) {
        if (!_.isUndefined(x)) {
            if (T.indexOf(x) !== -1)
                throw Error("Circular reference detected in " + L.join("."));
            T.push(x),
                _.forEach(x, function (Y, V) {
                    (!(_.isUndefined(Y) || Y === null) && o.call(c, Y, _.isString(V) ? V.trim() : V, L, q)) === !0 && Q(Y, L ? L.concat(V) : [V])
                }),
                T.pop()
        }
    }
    if (!_.isObject(u))
        throw new TypeError("data must be an object");
    return Q(u),
        c
}
function Ih(u) {
    const c = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+",
        "%00": "\0"
    };
    return encodeURIComponent(u).replace(/[!'()~]|%20|%00/g, function (f) {
        return c[f]
    })
}
function Dr(u, c) {
    this._pairs = [],
        u && Bi(u, this, c)
}
const Vm = Dr.prototype;
Vm.append = function (c, r) {
    this._pairs.push([c, r])
}
    ;
Vm.toString = function (c) {
    const r = c ? function (f) {
        return c.call(this, f, Ih)
    }
        : Ih;
    return this._pairs.map(function (o) {
        return r(o[0]) + "=" + r(o[1])
    }, "").join("&")
}
    ;
function e1(u) {
    return encodeURIComponent(u).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}
function Zm(u, c, r) {
    if (!c)
        return u;
    const f = r && r.encode || e1;
    _.isFunction(r) && (r = {
        serialize: r
    });
    const o = r && r.serialize;
    let d;
    if (o ? d = o(c, r) : d = _.isURLSearchParams(c) ? c.toString() : new Dr(c, r).toString(f),
        d) {
        const m = u.indexOf("#");
        m !== -1 && (u = u.slice(0, m)),
            u += (u.indexOf("?") === -1 ? "?" : "&") + d
    }
    return u
}
class tm {
    constructor() {
        this.handlers = []
    }
    use(c, r, f) {
        return this.handlers.push({
            fulfilled: c,
            rejected: r,
            synchronous: f ? f.synchronous : !1,
            runWhen: f ? f.runWhen : null
        }),
            this.handlers.length - 1
    }
    eject(c) {
        this.handlers[c] && (this.handlers[c] = null)
    }
    clear() {
        this.handlers && (this.handlers = [])
    }
    forEach(c) {
        _.forEach(this.handlers, function (f) {
            f !== null && c(f)
        })
    }
}
const Km = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1
}
    , l1 = typeof URLSearchParams < "u" ? URLSearchParams : Dr
    , n1 = typeof FormData < "u" ? FormData : null
    , a1 = typeof Blob < "u" ? Blob : null
    , u1 = {
        isBrowser: !0,
        classes: {
            URLSearchParams: l1,
            FormData: n1,
            Blob: a1
        },
        protocols: ["http", "https", "file", "blob", "url", "data"]
    }
    , Ur = typeof window < "u" && typeof document < "u"
    , br = typeof navigator == "object" && navigator || void 0
    , i1 = Ur && (!br || ["ReactNative", "NativeScript", "NS"].indexOf(br.product) < 0)
    , c1 = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function"
    , f1 = Ur && window.location.href || "http://localhost"
    , r1 = Object.freeze(Object.defineProperty({
        __proto__: null,
        hasBrowserEnv: Ur,
        hasStandardBrowserEnv: i1,
        hasStandardBrowserWebWorkerEnv: c1,
        navigator: br,
        origin: f1
    }, Symbol.toStringTag, {
        value: "Module"
    }))
    , Pt = {
        ...r1,
        ...u1
    };
function s1(u, c) {
    return Bi(u, new Pt.classes.URLSearchParams, {
        visitor: function (r, f, o, d) {
            return Pt.isNode && _.isBuffer(r) ? (this.append(f, r.toString("base64")),
                !1) : d.defaultVisitor.apply(this, arguments)
        },
        ...c
    })
}
function o1(u) {
    return _.matchAll(/\w+|\[(\w*)]/g, u).map(c => c[0] === "[]" ? "" : c[1] || c[0])
}
function d1(u) {
    const c = {}
        , r = Object.keys(u);
    let f;
    const o = r.length;
    let d;
    for (f = 0; f < o; f++)
        d = r[f],
            c[d] = u[d];
    return c
}
function Jm(u) {
    function c(r, f, o, d) {
        let m = r[d++];
        if (m === "__proto__")
            return !0;
        const p = Number.isFinite(+m)
            , g = d >= r.length;
        return m = !m && _.isArray(o) ? o.length : m,
            g ? (_.hasOwnProp(o, m) ? o[m] = [o[m], f] : o[m] = f,
                !p) : ((!o[m] || !_.isObject(o[m])) && (o[m] = []),
                    c(r, f, o[m], d) && _.isArray(o[m]) && (o[m] = d1(o[m])),
                    !p)
    }
    if (_.isFormData(u) && _.isFunction(u.entries)) {
        const r = {};
        return _.forEachEntry(u, (f, o) => {
            c(o1(f), o, r, 0)
        }
        ),
            r
    }
    return null
}
function h1(u, c, r) {
    if (_.isString(u))
        try {
            return (c || JSON.parse)(u),
                _.trim(u)
        } catch (f) {
            if (f.name !== "SyntaxError")
                throw f
        }
    return (r || JSON.stringify)(u)
}
const nu = {
    transitional: Km,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function (c, r) {
        const f = r.getContentType() || ""
            , o = f.indexOf("application/json") > -1
            , d = _.isObject(c);
        if (d && _.isHTMLForm(c) && (c = new FormData(c)),
            _.isFormData(c))
            return o ? JSON.stringify(Jm(c)) : c;
        if (_.isArrayBuffer(c) || _.isBuffer(c) || _.isStream(c) || _.isFile(c) || _.isBlob(c) || _.isReadableStream(c))
            return c;
        if (_.isArrayBufferView(c))
            return c.buffer;
        if (_.isURLSearchParams(c))
            return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
                c.toString();
        let p;
        if (d) {
            if (f.indexOf("application/x-www-form-urlencoded") > -1)
                return s1(c, this.formSerializer).toString();
            if ((p = _.isFileList(c)) || f.indexOf("multipart/form-data") > -1) {
                const g = this.env && this.env.FormData;
                return Bi(p ? {
                    "files[]": c
                } : c, g && new g, this.formSerializer)
            }
        }
        return d || o ? (r.setContentType("application/json", !1),
            h1(c)) : c
    }
    ],
    transformResponse: [function (c) {
        const r = this.transitional || nu.transitional
            , f = r && r.forcedJSONParsing
            , o = this.responseType === "json";
        if (_.isResponse(c) || _.isReadableStream(c))
            return c;
        if (c && _.isString(c) && (f && !this.responseType || o)) {
            const m = !(r && r.silentJSONParsing) && o;
            try {
                return JSON.parse(c, this.parseReviver)
            } catch (p) {
                if (m)
                    throw p.name === "SyntaxError" ? lt.from(p, lt.ERR_BAD_RESPONSE, this, null, this.response) : p
            }
        }
        return c
    }
    ],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: Pt.classes.FormData,
        Blob: Pt.classes.Blob
    },
    validateStatus: function (c) {
        return c >= 200 && c < 300
    },
    headers: {
        common: {
            Accept: "application/json, text/plain, */*",
            "Content-Type": void 0
        }
    }
};
_.forEach(["delete", "get", "head", "post", "put", "patch"], u => {
    nu.headers[u] = {}
}
);
const m1 = _.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
    , y1 = u => {
        const c = {};
        let r, f, o;
        return u && u.split(`
`).forEach(function (m) {
            o = m.indexOf(":"),
                r = m.substring(0, o).trim().toLowerCase(),
                f = m.substring(o + 1).trim(),
                !(!r || c[r] && m1[r]) && (r === "set-cookie" ? c[r] ? c[r].push(f) : c[r] = [f] : c[r] = c[r] ? c[r] + ", " + f : f)
        }),
            c
    }
    , em = Symbol("internals");
function $a(u) {
    return u && String(u).trim().toLowerCase()
}
function _i(u) {
    return u === !1 || u == null ? u : _.isArray(u) ? u.map(_i) : String(u)
}
function p1(u) {
    const c = Object.create(null)
        , r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let f;
    for (; f = r.exec(u);)
        c[f[1]] = f[2];
    return c
}
const v1 = u => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(u.trim());
function hr(u, c, r, f, o) {
    if (_.isFunction(f))
        return f.call(this, c, r);
    if (o && (c = r),
        !!_.isString(c)) {
        if (_.isString(f))
            return c.indexOf(f) !== -1;
        if (_.isRegExp(f))
            return f.test(c)
    }
}
function g1(u) {
    return u.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (c, r, f) => r.toUpperCase() + f)
}
function S1(u, c) {
    const r = _.toCamelCase(" " + c);
    ["get", "set", "has"].forEach(f => {
        Object.defineProperty(u, f + r, {
            value: function (o, d, m) {
                return this[f].call(this, c, o, d, m)
            },
            configurable: !0
        })
    }
    )
}
let oe = class {
    constructor(c) {
        c && this.set(c)
    }
    set(c, r, f) {
        const o = this;
        function d(p, g, y) {
            const b = $a(g);
            if (!b)
                throw new Error("header name must be a non-empty string");
            const T = _.findKey(o, b);
            (!T || o[T] === void 0 || y === !0 || y === void 0 && o[T] !== !1) && (o[T || g] = _i(p))
        }
        const m = (p, g) => _.forEach(p, (y, b) => d(y, b, g));
        if (_.isPlainObject(c) || c instanceof this.constructor)
            m(c, r);
        else if (_.isString(c) && (c = c.trim()) && !v1(c))
            m(y1(c), r);
        else if (_.isObject(c) && _.isIterable(c)) {
            let p = {}, g, y;
            for (const b of c) {
                if (!_.isArray(b))
                    throw TypeError("Object iterator must return a key-value pair");
                p[y = b[0]] = (g = p[y]) ? _.isArray(g) ? [...g, b[1]] : [g, b[1]] : b[1]
            }
            m(p, r)
        } else
            c != null && d(r, c, f);
        return this
    }
    get(c, r) {
        if (c = $a(c),
            c) {
            const f = _.findKey(this, c);
            if (f) {
                const o = this[f];
                if (!r)
                    return o;
                if (r === !0)
                    return p1(o);
                if (_.isFunction(r))
                    return r.call(this, o, f);
                if (_.isRegExp(r))
                    return r.exec(o);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(c, r) {
        if (c = $a(c),
            c) {
            const f = _.findKey(this, c);
            return !!(f && this[f] !== void 0 && (!r || hr(this, this[f], f, r)))
        }
        return !1
    }
    delete(c, r) {
        const f = this;
        let o = !1;
        function d(m) {
            if (m = $a(m),
                m) {
                const p = _.findKey(f, m);
                p && (!r || hr(f, f[p], p, r)) && (delete f[p],
                    o = !0)
            }
        }
        return _.isArray(c) ? c.forEach(d) : d(c),
            o
    }
    clear(c) {
        const r = Object.keys(this);
        let f = r.length
            , o = !1;
        for (; f--;) {
            const d = r[f];
            (!c || hr(this, this[d], d, c, !0)) && (delete this[d],
                o = !0)
        }
        return o
    }
    normalize(c) {
        const r = this
            , f = {};
        return _.forEach(this, (o, d) => {
            const m = _.findKey(f, d);
            if (m) {
                r[m] = _i(o),
                    delete r[d];
                return
            }
            const p = c ? g1(d) : String(d).trim();
            p !== d && delete r[d],
                r[p] = _i(o),
                f[p] = !0
        }
        ),
            this
    }
    concat(...c) {
        return this.constructor.concat(this, ...c)
    }
    toJSON(c) {
        const r = Object.create(null);
        return _.forEach(this, (f, o) => {
            f != null && f !== !1 && (r[o] = c && _.isArray(f) ? f.join(", ") : f)
        }
        ),
            r
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map(([c, r]) => c + ": " + r).join(`
`)
    }
    getSetCookie() {
        return this.get("set-cookie") || []
    }
    get [Symbol.toStringTag]() {
        return "AxiosHeaders"
    }
    static from(c) {
        return c instanceof this ? c : new this(c)
    }
    static concat(c, ...r) {
        const f = new this(c);
        return r.forEach(o => f.set(o)),
            f
    }
    static accessor(c) {
        const f = (this[em] = this[em] = {
            accessors: {}
        }).accessors
            , o = this.prototype;
        function d(m) {
            const p = $a(m);
            f[p] || (S1(o, m),
                f[p] = !0)
        }
        return _.isArray(c) ? c.forEach(d) : d(c),
            this
    }
}
    ;
oe.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
_.reduceDescriptors(oe.prototype, ({ value: u }, c) => {
    let r = c[0].toUpperCase() + c.slice(1);
    return {
        get: () => u,
        set(f) {
            this[r] = f
        }
    }
}
);
_.freezeMethods(oe);
function mr(u, c) {
    const r = this || nu
        , f = c || r
        , o = oe.from(f.headers);
    let d = f.data;
    return _.forEach(u, function (p) {
        d = p.call(r, d, o.normalize(), c ? c.status : void 0)
    }),
        o.normalize(),
        d
}
function Fm(u) {
    return !!(u && u.__CANCEL__)
}
function Pn(u, c, r) {
    lt.call(this, u ?? "canceled", lt.ERR_CANCELED, c, r),
        this.name = "CanceledError"
}
_.inherits(Pn, lt, {
    __CANCEL__: !0
});
function $m(u, c, r) {
    const f = r.config.validateStatus;
    !r.status || !f || f(r.status) ? u(r) : c(new lt("Request failed with status code " + r.status, [lt.ERR_BAD_REQUEST, lt.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4], r.config, r.request, r))
}
function b1(u) {
    const c = /^([-+\w]{1,25})(:?\/\/|:)/.exec(u);
    return c && c[1] || ""
}
function E1(u, c) {
    u = u || 10;
    const r = new Array(u)
        , f = new Array(u);
    let o = 0, d = 0, m;
    return c = c !== void 0 ? c : 1e3,
        function (g) {
            const y = Date.now()
                , b = f[d];
            m || (m = y),
                r[o] = g,
                f[o] = y;
            let T = d
                , q = 0;
            for (; T !== o;)
                q += r[T++],
                    T = T % u;
            if (o = (o + 1) % u,
                o === d && (d = (d + 1) % u),
                y - m < c)
                return;
            const Q = b && y - b;
            return Q ? Math.round(q * 1e3 / Q) : void 0
        }
}
function T1(u, c) {
    let r = 0, f = 1e3 / c, o, d;
    const m = (y, b = Date.now()) => {
        r = b,
            o = null,
            d && (clearTimeout(d),
                d = null),
            u(...y)
    }
        ;
    return [(...y) => {
        const b = Date.now()
            , T = b - r;
        T >= f ? m(y, b) : (o = y,
            d || (d = setTimeout(() => {
                d = null,
                    m(o)
            }
                , f - T)))
    }
        , () => o && m(o)]
}
const Di = (u, c, r = 3) => {
    let f = 0;
    const o = E1(50, 250);
    return T1(d => {
        const m = d.loaded
            , p = d.lengthComputable ? d.total : void 0
            , g = m - f
            , y = o(g)
            , b = m <= p;
        f = m;
        const T = {
            loaded: m,
            total: p,
            progress: p ? m / p : void 0,
            bytes: g,
            rate: y || void 0,
            estimated: y && p && b ? (p - m) / y : void 0,
            event: d,
            lengthComputable: p != null,
            [c ? "download" : "upload"]: !0
        };
        u(T)
    }
        , r)
}
    , lm = (u, c) => {
        const r = u != null;
        return [f => c[0]({
            lengthComputable: r,
            total: u,
            loaded: f
        }), c[1]]
    }
    , nm = u => (...c) => _.asap(() => u(...c))
    , R1 = Pt.hasStandardBrowserEnv ? ((u, c) => r => (r = new URL(r, Pt.origin),
        u.protocol === r.protocol && u.host === r.host && (c || u.port === r.port)))(new URL(Pt.origin), Pt.navigator && /(msie|trident)/i.test(Pt.navigator.userAgent)) : () => !0
    , A1 = Pt.hasStandardBrowserEnv ? {
        write(u, c, r, f, o, d, m) {
            if (typeof document > "u")
                return;
            const p = [`${u}=${encodeURIComponent(c)}`];
            _.isNumber(r) && p.push(`expires=${new Date(r).toUTCString()}`),
                _.isString(f) && p.push(`path=${f}`),
                _.isString(o) && p.push(`domain=${o}`),
                d === !0 && p.push("secure"),
                _.isString(m) && p.push(`SameSite=${m}`),
                document.cookie = p.join("; ")
        },
        read(u) {
            if (typeof document > "u")
                return null;
            const c = document.cookie.match(new RegExp("(?:^|; )" + u + "=([^;]*)"));
            return c ? decodeURIComponent(c[1]) : null
        },
        remove(u) {
            this.write(u, "", Date.now() - 864e5, "/")
        }
    } : {
        write() { },
        read() {
            return null
        },
        remove() { }
    };
function O1(u) {
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(u)
}
function z1(u, c) {
    return c ? u.replace(/\/?\/$/, "") + "/" + c.replace(/^\/+/, "") : u
}
function km(u, c, r) {
    let f = !O1(c);
    return u && (f || r == !1) ? z1(u, c) : c
}
const am = u => u instanceof oe ? {
    ...u
} : u;
function fn(u, c) {
    c = c || {};
    const r = {};
    function f(y, b, T, q) {
        return _.isPlainObject(y) && _.isPlainObject(b) ? _.merge.call({
            caseless: q
        }, y, b) : _.isPlainObject(b) ? _.merge({}, b) : _.isArray(b) ? b.slice() : b
    }
    function o(y, b, T, q) {
        if (_.isUndefined(b)) {
            if (!_.isUndefined(y))
                return f(void 0, y, T, q)
        } else
            return f(y, b, T, q)
    }
    function d(y, b) {
        if (!_.isUndefined(b))
            return f(void 0, b)
    }
    function m(y, b) {
        if (_.isUndefined(b)) {
            if (!_.isUndefined(y))
                return f(void 0, y)
        } else
            return f(void 0, b)
    }
    function p(y, b, T) {
        if (T in c)
            return f(y, b);
        if (T in u)
            return f(void 0, y)
    }
    const g = {
        url: d,
        method: d,
        data: d,
        baseURL: m,
        transformRequest: m,
        transformResponse: m,
        paramsSerializer: m,
        timeout: m,
        timeoutMessage: m,
        withCredentials: m,
        withXSRFToken: m,
        adapter: m,
        responseType: m,
        xsrfCookieName: m,
        xsrfHeaderName: m,
        onUploadProgress: m,
        onDownloadProgress: m,
        decompress: m,
        maxContentLength: m,
        maxBodyLength: m,
        beforeRedirect: m,
        transport: m,
        httpAgent: m,
        httpsAgent: m,
        cancelToken: m,
        socketPath: m,
        responseEncoding: m,
        validateStatus: p,
        headers: (y, b, T) => o(am(y), am(b), T, !0)
    };
    return _.forEach(Object.keys({
        ...u,
        ...c
    }), function (b) {
        const T = g[b] || o
            , q = T(u[b], c[b], b);
        _.isUndefined(q) && T !== p || (r[b] = q)
    }),
        r
}
const Wm = u => {
    const c = fn({}, u);
    let { data: r, withXSRFToken: f, xsrfHeaderName: o, xsrfCookieName: d, headers: m, auth: p } = c;
    if (c.headers = m = oe.from(m),
        c.url = Zm(km(c.baseURL, c.url, c.allowAbsoluteUrls), u.params, u.paramsSerializer),
        p && m.set("Authorization", "Basic " + btoa((p.username || "") + ":" + (p.password ? unescape(encodeURIComponent(p.password)) : ""))),
        _.isFormData(r)) {
        if (Pt.hasStandardBrowserEnv || Pt.hasStandardBrowserWebWorkerEnv)
            m.setContentType(void 0);
        else if (_.isFunction(r.getHeaders)) {
            const g = r.getHeaders()
                , y = ["content-type", "content-length"];
            Object.entries(g).forEach(([b, T]) => {
                y.includes(b.toLowerCase()) && m.set(b, T)
            }
            )
        }
    }
    if (Pt.hasStandardBrowserEnv && (f && _.isFunction(f) && (f = f(c)),
        f || f !== !1 && R1(c.url))) {
        const g = o && d && A1.read(d);
        g && m.set(o, g)
    }
    return c
}
    , _1 = typeof XMLHttpRequest < "u"
    , x1 = _1 && function (u) {
        return new Promise(function (r, f) {
            const o = Wm(u);
            let d = o.data;
            const m = oe.from(o.headers).normalize();
            let { responseType: p, onUploadProgress: g, onDownloadProgress: y } = o, b, T, q, Q, x;
            function L() {
                Q && Q(),
                    x && x(),
                    o.cancelToken && o.cancelToken.unsubscribe(b),
                    o.signal && o.signal.removeEventListener("abort", b)
            }
            let H = new XMLHttpRequest;
            H.open(o.method.toUpperCase(), o.url, !0),
                H.timeout = o.timeout;
            function Y() {
                if (!H)
                    return;
                const K = oe.from("getAllResponseHeaders" in H && H.getAllResponseHeaders())
                    , ut = {
                        data: !p || p === "text" || p === "json" ? H.responseText : H.response,
                        status: H.status,
                        statusText: H.statusText,
                        headers: K,
                        config: u,
                        request: H
                    };
                $m(function (k) {
                    r(k),
                        L()
                }, function (k) {
                    f(k),
                        L()
                }, ut),
                    H = null
            }
            "onloadend" in H ? H.onloadend = Y : H.onreadystatechange = function () {
                !H || H.readyState !== 4 || H.status === 0 && !(H.responseURL && H.responseURL.indexOf("file:") === 0) || setTimeout(Y)
            }
                ,
                H.onabort = function () {
                    H && (f(new lt("Request aborted", lt.ECONNABORTED, u, H)),
                        H = null)
                }
                ,
                H.onerror = function (at) {
                    const ut = at && at.message ? at.message : "Network Error"
                        , pt = new lt(ut, lt.ERR_NETWORK, u, H);
                    pt.event = at || null,
                        f(pt),
                        H = null
                }
                ,
                H.ontimeout = function () {
                    let at = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
                    const ut = o.transitional || Km;
                    o.timeoutErrorMessage && (at = o.timeoutErrorMessage),
                        f(new lt(at, ut.clarifyTimeoutError ? lt.ETIMEDOUT : lt.ECONNABORTED, u, H)),
                        H = null
                }
                ,
                d === void 0 && m.setContentType(null),
                "setRequestHeader" in H && _.forEach(m.toJSON(), function (at, ut) {
                    H.setRequestHeader(ut, at)
                }),
                _.isUndefined(o.withCredentials) || (H.withCredentials = !!o.withCredentials),
                p && p !== "json" && (H.responseType = o.responseType),
                y && ([q, x] = Di(y, !0),
                    H.addEventListener("progress", q)),
                g && H.upload && ([T, Q] = Di(g),
                    H.upload.addEventListener("progress", T),
                    H.upload.addEventListener("loadend", Q)),
                (o.cancelToken || o.signal) && (b = K => {
                    H && (f(!K || K.type ? new Pn(null, u, H) : K),
                        H.abort(),
                        H = null)
                }
                    ,
                    o.cancelToken && o.cancelToken.subscribe(b),
                    o.signal && (o.signal.aborted ? b() : o.signal.addEventListener("abort", b)));
            const V = b1(o.url);
            if (V && Pt.protocols.indexOf(V) === -1) {
                f(new lt("Unsupported protocol " + V + ":", lt.ERR_BAD_REQUEST, u));
                return
            }
            H.send(d || null)
        }
        )
    }
    , C1 = (u, c) => {
        const { length: r } = u = u ? u.filter(Boolean) : [];
        if (c || r) {
            let f = new AbortController, o;
            const d = function (y) {
                if (!o) {
                    o = !0,
                        p();
                    const b = y instanceof Error ? y : this.reason;
                    f.abort(b instanceof lt ? b : new Pn(b instanceof Error ? b.message : b))
                }
            };
            let m = c && setTimeout(() => {
                m = null,
                    d(new lt(`timeout ${c} of ms exceeded`, lt.ETIMEDOUT))
            }
                , c);
            const p = () => {
                u && (m && clearTimeout(m),
                    m = null,
                    u.forEach(y => {
                        y.unsubscribe ? y.unsubscribe(d) : y.removeEventListener("abort", d)
                    }
                    ),
                    u = null)
            }
                ;
            u.forEach(y => y.addEventListener("abort", d));
            const { signal: g } = f;
            return g.unsubscribe = () => _.asap(p),
                g
        }
    }
    , D1 = function* (u, c) {
        let r = u.byteLength;
        if (r < c) {
            yield u;
            return
        }
        let f = 0, o;
        for (; f < r;)
            o = f + c,
                yield u.slice(f, o),
                f = o
    }
    , U1 = async function* (u, c) {
        for await (const r of M1(u))
            yield* D1(r, c)
    }
    , M1 = async function* (u) {
        if (u[Symbol.asyncIterator]) {
            yield* u;
            return
        }
        const c = u.getReader();
        try {
            for (; ;) {
                const { done: r, value: f } = await c.read();
                if (r)
                    break;
                yield f
            }
        } finally {
            await c.cancel()
        }
    }
    , um = (u, c, r, f) => {
        const o = U1(u, c);
        let d = 0, m, p = g => {
            m || (m = !0,
                f && f(g))
        }
            ;
        return new ReadableStream({
            async pull(g) {
                try {
                    const { done: y, value: b } = await o.next();
                    if (y) {
                        p(),
                            g.close();
                        return
                    }
                    let T = b.byteLength;
                    if (r) {
                        let q = d += T;
                        r(q)
                    }
                    g.enqueue(new Uint8Array(b))
                } catch (y) {
                    throw p(y),
                    y
                }
            },
            cancel(g) {
                return p(g),
                    o.return()
            }
        }, {
            highWaterMark: 2
        })
    }
    , im = 64 * 1024
    , { isFunction: Ri } = _
    , N1 = (({ Request: u, Response: c }) => ({
        Request: u,
        Response: c
    }))(_.global)
    , { ReadableStream: cm, TextEncoder: fm } = _.global
    , rm = (u, ...c) => {
        try {
            return !!u(...c)
        } catch {
            return !1
        }
    }
    , j1 = u => {
        u = _.merge.call({
            skipUndefined: !0
        }, N1, u);
        const { fetch: c, Request: r, Response: f } = u
            , o = c ? Ri(c) : typeof fetch == "function"
            , d = Ri(r)
            , m = Ri(f);
        if (!o)
            return !1;
        const p = o && Ri(cm)
            , g = o && (typeof fm == "function" ? (x => L => x.encode(L))(new fm) : async x => new Uint8Array(await new r(x).arrayBuffer()))
            , y = d && p && rm(() => {
                let x = !1;
                const L = new r(Pt.origin, {
                    body: new cm,
                    method: "POST",
                    get duplex() {
                        return x = !0,
                            "half"
                    }
                }).headers.has("Content-Type");
                return x && !L
            }
            )
            , b = m && p && rm(() => _.isReadableStream(new f("").body))
            , T = {
                stream: b && (x => x.body)
            };
        o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(x => {
            !T[x] && (T[x] = (L, H) => {
                let Y = L && L[x];
                if (Y)
                    return Y.call(L);
                throw new lt(`Response type '${x}' is not supported`, lt.ERR_NOT_SUPPORT, H)
            }
            )
        }
        );
        const q = async x => {
            if (x == null)
                return 0;
            if (_.isBlob(x))
                return x.size;
            if (_.isSpecCompliantForm(x))
                return (await new r(Pt.origin, {
                    method: "POST",
                    body: x
                }).arrayBuffer()).byteLength;
            if (_.isArrayBufferView(x) || _.isArrayBuffer(x))
                return x.byteLength;
            if (_.isURLSearchParams(x) && (x = x + ""),
                _.isString(x))
                return (await g(x)).byteLength
        }
            , Q = async (x, L) => {
                const H = _.toFiniteNumber(x.getContentLength());
                return H ?? q(L)
            }
            ;
        return async x => {
            let { url: L, method: H, data: Y, signal: V, cancelToken: K, timeout: at, onDownloadProgress: ut, onUploadProgress: pt, responseType: k, headers: Ot, withCredentials: Ut = "same-origin", fetchOptions: It } = Wm(x)
                , de = c || fetch;
            k = k ? (k + "").toLowerCase() : "text";
            let Gt = C1([V, K && K.toAbortSignal()], at)
                , he = null;
            const Zt = Gt && Gt.unsubscribe && (() => {
                Gt.unsubscribe()
            }
            );
            let le;
            try {
                if (pt && y && H !== "get" && H !== "head" && (le = await Q(Ot, Y)) !== 0) {
                    let S = new r(L, {
                        method: "POST",
                        body: Y,
                        duplex: "half"
                    }), j;
                    if (_.isFormData(Y) && (j = S.headers.get("content-type")) && Ot.setContentType(j),
                        S.body) {
                        const [X, Z] = lm(le, Di(nm(pt)));
                        Y = um(S.body, im, X, Z)
                    }
                }
                _.isString(Ut) || (Ut = Ut ? "include" : "omit");
                const U = d && "credentials" in r.prototype
                    , G = {
                        ...It,
                        signal: Gt,
                        method: H.toUpperCase(),
                        headers: Ot.normalize().toJSON(),
                        body: Y,
                        duplex: "half",
                        credentials: U ? Ut : void 0
                    };
                he = d && new r(L, G);
                let $ = await (d ? de(he, It) : de(L, G));
                const mt = b && (k === "stream" || k === "response");
                if (b && (ut || mt && Zt)) {
                    const S = {};
                    ["status", "statusText", "headers"].forEach(I => {
                        S[I] = $[I]
                    }
                    );
                    const j = _.toFiniteNumber($.headers.get("content-length"))
                        , [X, Z] = ut && lm(j, Di(nm(ut), !0)) || [];
                    $ = new f(um($.body, im, X, () => {
                        Z && Z(),
                            Zt && Zt()
                    }
                    ), S)
                }
                k = k || "text";
                let gt = await T[_.findKey(T, k) || "text"]($, x);
                return !mt && Zt && Zt(),
                    await new Promise((S, j) => {
                        $m(S, j, {
                            data: gt,
                            headers: oe.from($.headers),
                            status: $.status,
                            statusText: $.statusText,
                            config: x,
                            request: he
                        })
                    }
                    )
            } catch (U) {
                throw Zt && Zt(),
                U && U.name === "TypeError" && /Load failed|fetch/i.test(U.message) ? Object.assign(new lt("Network Error", lt.ERR_NETWORK, x, he), {
                    cause: U.cause || U
                }) : lt.from(U, U && U.code, x, he)
            }
        }
    }
    , H1 = new Map
    , Pm = u => {
        let c = u && u.env || {};
        const { fetch: r, Request: f, Response: o } = c
            , d = [f, o, r];
        let m = d.length, p = m, g, y, b = H1;
        for (; p--;)
            g = d[p],
                y = b.get(g),
                y === void 0 && b.set(g, y = p ? new Map : j1(c)),
                b = y;
        return y
    }
    ;
Pm();
const Mr = {
    http: Pg,
    xhr: x1,
    fetch: {
        get: Pm
    }
};
_.forEach(Mr, (u, c) => {
    if (u) {
        try {
            Object.defineProperty(u, "name", {
                value: c
            })
        } catch { }
        Object.defineProperty(u, "adapterName", {
            value: c
        })
    }
}
);
const sm = u => `- ${u}`
    , B1 = u => _.isFunction(u) || u === null || u === !1;
function w1(u, c) {
    u = _.isArray(u) ? u : [u];
    const { length: r } = u;
    let f, o;
    const d = {};
    for (let m = 0; m < r; m++) {
        f = u[m];
        let p;
        if (o = f,
            !B1(f) && (o = Mr[(p = String(f)).toLowerCase()],
                o === void 0))
            throw new lt(`Unknown adapter '${p}'`);
        if (o && (_.isFunction(o) || (o = o.get(c))))
            break;
        d[p || "#" + m] = o
    }
    if (!o) {
        const m = Object.entries(d).map(([g, y]) => `adapter ${g} ` + (y === !1 ? "is not supported by the environment" : "is not available in the build"));
        let p = r ? m.length > 1 ? `since :
` + m.map(sm).join(`
`) : " " + sm(m[0]) : "as no adapter specified";
        throw new lt("There is no suitable adapter to dispatch the request " + p, "ERR_NOT_SUPPORT")
    }
    return o
}
const Im = {
    getAdapter: w1,
    adapters: Mr
};
function yr(u) {
    if (u.cancelToken && u.cancelToken.throwIfRequested(),
        u.signal && u.signal.aborted)
        throw new Pn(null, u)
}
function om(u) {
    return yr(u),
        u.headers = oe.from(u.headers),
        u.data = mr.call(u, u.transformRequest),
        ["post", "put", "patch"].indexOf(u.method) !== -1 && u.headers.setContentType("application/x-www-form-urlencoded", !1),
        Im.getAdapter(u.adapter || nu.adapter, u)(u).then(function (f) {
            return yr(u),
                f.data = mr.call(u, u.transformResponse, f),
                f.headers = oe.from(f.headers),
                f
        }, function (f) {
            return Fm(f) || (yr(u),
                f && f.response && (f.response.data = mr.call(u, u.transformResponse, f.response),
                    f.response.headers = oe.from(f.response.headers))),
                Promise.reject(f)
        })
}
const ty = "1.13.2"
    , wi = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((u, c) => {
    wi[u] = function (f) {
        return typeof f === u || "a" + (c < 1 ? "n " : " ") + u
    }
}
);
const dm = {};
wi.transitional = function (c, r, f) {
    function o(d, m) {
        return "[Axios v" + ty + "] Transitional option '" + d + "'" + m + (f ? ". " + f : "")
    }
    return (d, m, p) => {
        if (c === !1)
            throw new lt(o(m, " has been removed" + (r ? " in " + r : "")), lt.ERR_DEPRECATED);
        return r && !dm[m] && (dm[m] = !0,
            console.warn(o(m, " has been deprecated since v" + r + " and will be removed in the near future"))),
            c ? c(d, m, p) : !0
    }
}
    ;
wi.spelling = function (c) {
    return (r, f) => (console.warn(`${f} is likely a misspelling of ${c}`),
        !0)
}
    ;
function q1(u, c, r) {
    if (typeof u != "object")
        throw new lt("options must be an object", lt.ERR_BAD_OPTION_VALUE);
    const f = Object.keys(u);
    let o = f.length;
    for (; o-- > 0;) {
        const d = f[o]
            , m = c[d];
        if (m) {
            const p = u[d]
                , g = p === void 0 || m(p, d, u);
            if (g !== !0)
                throw new lt("option " + d + " must be " + g, lt.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (r !== !0)
            throw new lt("Unknown option " + d, lt.ERR_BAD_OPTION)
    }
}
const xi = {
    assertOptions: q1,
    validators: wi
}
    , Ze = xi.validators;
let cn = class {
    constructor(c) {
        this.defaults = c || {},
            this.interceptors = {
                request: new tm,
                response: new tm
            }
    }
    async request(c, r) {
        try {
            return await this._request(c, r)
        } catch (f) {
            if (f instanceof Error) {
                let o = {};
                Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error;
                const d = o.stack ? o.stack.replace(/^.+\n/, "") : "";
                try {
                    f.stack ? d && !String(f.stack).endsWith(d.replace(/^.+\n.+\n/, "")) && (f.stack += `
` + d) : f.stack = d
                } catch { }
            }
            throw f
        }
    }
    _request(c, r) {
        typeof c == "string" ? (r = r || {},
            r.url = c) : r = c || {},
            r = fn(this.defaults, r);
        const { transitional: f, paramsSerializer: o, headers: d } = r;
        f !== void 0 && xi.assertOptions(f, {
            silentJSONParsing: Ze.transitional(Ze.boolean),
            forcedJSONParsing: Ze.transitional(Ze.boolean),
            clarifyTimeoutError: Ze.transitional(Ze.boolean)
        }, !1),
            o != null && (_.isFunction(o) ? r.paramsSerializer = {
                serialize: o
            } : xi.assertOptions(o, {
                encode: Ze.function,
                serialize: Ze.function
            }, !0)),
            r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0),
            xi.assertOptions(r, {
                baseUrl: Ze.spelling("baseURL"),
                withXsrfToken: Ze.spelling("withXSRFToken")
            }, !0),
            r.method = (r.method || this.defaults.method || "get").toLowerCase();
        let m = d && _.merge(d.common, d[r.method]);
        d && _.forEach(["delete", "get", "head", "post", "put", "patch", "common"], x => {
            delete d[x]
        }
        ),
            r.headers = oe.concat(m, d);
        const p = [];
        let g = !0;
        this.interceptors.request.forEach(function (L) {
            typeof L.runWhen == "function" && L.runWhen(r) === !1 || (g = g && L.synchronous,
                p.unshift(L.fulfilled, L.rejected))
        });
        const y = [];
        this.interceptors.response.forEach(function (L) {
            y.push(L.fulfilled, L.rejected)
        });
        let b, T = 0, q;
        if (!g) {
            const x = [om.bind(this), void 0];
            for (x.unshift(...p),
                x.push(...y),
                q = x.length,
                b = Promise.resolve(r); T < q;)
                b = b.then(x[T++], x[T++]);
            return b
        }
        q = p.length;
        let Q = r;
        for (; T < q;) {
            const x = p[T++]
                , L = p[T++];
            try {
                Q = x(Q)
            } catch (H) {
                L.call(this, H);
                break
            }
        }
        try {
            b = om.call(this, Q)
        } catch (x) {
            return Promise.reject(x)
        }
        for (T = 0,
            q = y.length; T < q;)
            b = b.then(y[T++], y[T++]);
        return b
    }
    getUri(c) {
        c = fn(this.defaults, c);
        const r = km(c.baseURL, c.url, c.allowAbsoluteUrls);
        return Zm(r, c.params, c.paramsSerializer)
    }
}
    ;
_.forEach(["delete", "get", "head", "options"], function (c) {
    cn.prototype[c] = function (r, f) {
        return this.request(fn(f || {}, {
            method: c,
            url: r,
            data: (f || {}).data
        }))
    }
});
_.forEach(["post", "put", "patch"], function (c) {
    function r(f) {
        return function (d, m, p) {
            return this.request(fn(p || {}, {
                method: c,
                headers: f ? {
                    "Content-Type": "multipart/form-data"
                } : {},
                url: d,
                data: m
            }))
        }
    }
    cn.prototype[c] = r(),
        cn.prototype[c + "Form"] = r(!0)
});
let L1 = class ey {
    constructor(c) {
        if (typeof c != "function")
            throw new TypeError("executor must be a function.");
        let r;
        this.promise = new Promise(function (d) {
            r = d
        }
        );
        const f = this;
        this.promise.then(o => {
            if (!f._listeners)
                return;
            let d = f._listeners.length;
            for (; d-- > 0;)
                f._listeners[d](o);
            f._listeners = null
        }
        ),
            this.promise.then = o => {
                let d;
                const m = new Promise(p => {
                    f.subscribe(p),
                        d = p
                }
                ).then(o);
                return m.cancel = function () {
                    f.unsubscribe(d)
                }
                    ,
                    m
            }
            ,
            c(function (d, m, p) {
                f.reason || (f.reason = new Pn(d, m, p),
                    r(f.reason))
            })
    }
    throwIfRequested() {
        if (this.reason)
            throw this.reason
    }
    subscribe(c) {
        if (this.reason) {
            c(this.reason);
            return
        }
        this._listeners ? this._listeners.push(c) : this._listeners = [c]
    }
    unsubscribe(c) {
        if (!this._listeners)
            return;
        const r = this._listeners.indexOf(c);
        r !== -1 && this._listeners.splice(r, 1)
    }
    toAbortSignal() {
        const c = new AbortController
            , r = f => {
                c.abort(f)
            }
            ;
        return this.subscribe(r),
            c.signal.unsubscribe = () => this.unsubscribe(r),
            c.signal
    }
    static source() {
        let c;
        return {
            token: new ey(function (o) {
                c = o
            }
            ),
            cancel: c
        }
    }
}
    ;
function Y1(u) {
    return function (r) {
        return u.apply(null, r)
    }
}
function G1(u) {
    return _.isObject(u) && u.isAxiosError === !0
}
const Er = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(Er).forEach(([u, c]) => {
    Er[c] = u
}
);
function ly(u) {
    const c = new cn(u)
        , r = Nm(cn.prototype.request, c);
    return _.extend(r, cn.prototype, c, {
        allOwnKeys: !0
    }),
        _.extend(r, c, null, {
            allOwnKeys: !0
        }),
        r.create = function (o) {
            return ly(fn(u, o))
        }
        ,
        r
}
const Dt = ly(nu);
Dt.Axios = cn;
Dt.CanceledError = Pn;
Dt.CancelToken = L1;
Dt.isCancel = Fm;
Dt.VERSION = ty;
Dt.toFormData = Bi;
Dt.AxiosError = lt;
Dt.Cancel = Dt.CanceledError;
Dt.all = function (c) {
    return Promise.all(c)
}
    ;
Dt.spread = Y1;
Dt.isAxiosError = G1;
Dt.mergeConfig = fn;
Dt.AxiosHeaders = oe;
Dt.formToJSON = u => Jm(_.isHTMLForm(u) ? new FormData(u) : u);
Dt.getAdapter = Im.getAdapter;
Dt.HttpStatusCode = Er;
Dt.default = Dt;
const { Axios: nS, AxiosError: aS, CanceledError: uS, isCancel: iS, CancelToken: cS, VERSION: fS, all: rS, Cancel: sS, isAxiosError: oS, spread: dS, toFormData: hS, AxiosHeaders: mS, HttpStatusCode: yS, formToJSON: pS, getAdapter: vS, mergeConfig: gS } = Dt
    , ny = Dt.create({
        baseURL: void 0
    })
    , hl = Dt.create({
        baseURL: void 0
    });
hl.interceptors.request.use(u => {
    const c = localStorage.getItem("access");
    return c && (u.headers.Authorization = `Bearer ${c}`),
        u
}
);
hl.interceptors.response.use(u => u, async u => {
    const c = u.config;
    if (u.response.status === 401 && !c._retry) {
        c._retry = !0;
        try {
            const r = localStorage.getItem("refresh")
                , f = await Dt.post("http://localhost:8000/api/token/refresh/", {
                    refresh: r
                });
            return localStorage.setItem("access", f.data.access),
                c.headers.Authorization = `Bearer ${f.data.access}`,
                hl(c)
        } catch (r) {
            console.error("Refresh token failed:", r),
                alert("please logout and login again your session has expired")
        }
    }
    return Promise.reject(u)
}
);
const qi = D.createContext();
function X1({ children: u }) {
    const [c, r] = D.useState(null)
        , f = async (d, m) => {
            const p = await ny.post("accounts/login/", {
                email: d,
                password: m
            });
            localStorage.setItem("access", p.data.access),
                localStorage.setItem("refresh", p.data.refresh);
            const g = await hl.get("accounts/me/");
            r(g.data)
        }
        , o = () => {
            localStorage.clear(),
                r(null)
        }
        ;
    return w.jsx(qi.Provider, {
        value: {
            user: c,
            login: f,
            logout: o
        },
        children: u
    })
}
function Q1() {
    const { login: u } = D.useContext(qi)
        , c = Ar()
        , [r, f] = D.useState("")
        , [o, d] = D.useState("")
        , [m, p] = D.useState("")
        , g = async y => {
            y.preventDefault(),
                p("");
            try {
                await u(r, o),
                    c("/dashboard")
            } catch {
                p("Invalid email or password")
            }
        }
        ;
    return w.jsxs("div", {
        className: "auth-container",
        children: [w.jsx("h1", {
            children: "Login"
        }), m && w.jsx("p", {
            className: "error",
            children: m
        }), w.jsxs("form", {
            onSubmit: g,
            children: [w.jsx("input", {
                type: "email",
                placeholder: "Email",
                value: r,
                onChange: y => f(y.target.value),
                required: !0
            }), w.jsx("input", {
                type: "password",
                placeholder: "Password",
                value: o,
                onChange: y => d(y.target.value),
                required: !0
            }), w.jsx("button", {
                type: "submit",
                children: "Login"
            })]
        })]
    })
}
function V1() {
    const [u, c] = D.useState([]);
    return D.useEffect(() => {
        hl.get("programs/").then(r => c(r.data)).catch(r => console.error(r))
    }
        , []),
        w.jsxs("div", {
            children: [w.jsx("h1", {
                children: "Programs"
            }), u.map(r => w.jsxs("div", {
                children: [w.jsx("h3", {
                    children: r.title
                }), w.jsx("p", {
                    children: r.description
                }), w.jsxs("small", {
                    children: [r.category, " • ", r.level]
                })]
            }, r.id))]
        })
}
function Z1() {
    const u = Ar()
        , [c, r] = D.useState({
            email: "",
            username: "",
            password: ""
        })
        , [f, o] = D.useState("")
        , d = p => {
            r({
                ...c,
                [p.target.name]: p.target.value
            })
        }
        , m = async p => {
            p.preventDefault(),
                o("");
            try {
                const g = await ny.post("accounts/register/", c);
                u("/login"),
                    console.log(g.data)
            } catch {
                o("Registration failed. Try again.")
            }
        }
        ;
    return w.jsxs("div", {
        className: "auth-container",
        children: [w.jsx("h1", {
            children: "Register"
        }), f && w.jsx("p", {
            className: "error",
            children: f
        }), w.jsxs("form", {
            onSubmit: m,
            children: [w.jsx("input", {
                name: "email",
                type: "email",
                placeholder: "Email",
                onChange: d,
                required: !0
            }), w.jsx("input", {
                name: "username",
                placeholder: "Username",
                onChange: d,
                required: !0
            }), w.jsx("input", {
                name: "password",
                type: "password",
                placeholder: "Password",
                onChange: d,
                required: !0
            }), w.jsx("button", {
                type: "submit",
                children: "Create Account"
            })]
        })]
    })
}
function K1() {
    const { user: u } = D.useContext(qi);
    return u ? w.jsxs("div", {
        children: [w.jsx("h1", {
            children: "Dashboard"
        }), w.jsxs("p", {
            children: ["Welcome, ", u.email]
        }), w.jsxs("p", {
            children: ["Role: ", u.role]
        }), u.role === "admin" && w.jsx("p", {
            children: "You have admin access."
        })]
    }) : w.jsx("p", {
        children: "Loading..."
    })
}
function J1() {
    const [u, c] = D.useState([]);
    return D.useEffect(() => {
        hl.get("events/").then(r => c(r.data)).catch(r => console.error(r))
    }
        , []),
        w.jsxs("div", {
            children: [w.jsx("h1", {
                children: "Events"
            }), u.map(r => w.jsxs("div", {
                children: [w.jsx("h3", {
                    children: r.title
                }), w.jsx("p", {
                    children: r.description
                }), w.jsxs("small", {
                    children: [new Date(r.date).toLocaleString(), " • ", r.mode]
                })]
            }, r.id))]
        })
}
function F1() {
    const [u, c] = D.useState([]);
    return D.useEffect(() => {
        hl.get("resources/").then(r => c(r.data)).catch(r => console.error(r))
    }
        , []),
        w.jsxs("div", {
            children: [w.jsx("h1", {
                children: "Resources"
            }), u.map(r => w.jsxs("div", {
                children: [w.jsx("h3", {
                    children: r.title
                }), r.file && w.jsx("a", {
                    href: r.file,
                    target: "_blank",
                    children: "Download"
                }), r.url && w.jsx("a", {
                    href: r.url,
                    target: "_blank",
                    children: "Visit"
                })]
            }, r.id))]
        })
}
const $1 = "/assets/hero-engineers-HxnrRdaz.jpg";
function k1() {
    return w.jsxs("div", {
        className: "home-page",
        children: [w.jsxs("section", {
            className: "home-hero",
            children: [w.jsxs("div", {
                className: "home-hero-content",
                children: [w.jsx("h1", {
                    className: "home-hero-title",
                    children: "ChemProcess Engineers Connect"
                }), w.jsx("p", {
                    className: "home-hero-subtitle",
                    children: "A community for Chemical and Process Engineering students to learn, grow, and connect beyond the classroom."
                }), w.jsxs("div", {
                    className: "home-hero-actions",
                    children: [w.jsx(je, {
                        to: "/register",
                        className: "btn btn-primary",
                        children: "Join CPEC"
                    }), w.jsx(je, {
                        to: "/programs",
                        className: "btn btn-secondary",
                        children: "Explore Programs"
                    })]
                })]
            }), w.jsx("div", {
                className: "home-hero-image-wrapper",
                children: w.jsx("img", {
                    src: $1,
                    alt: "Chemical and process engineering students collaborating",
                    className: "home-hero-image"
                })
            })]
        }), w.jsxs("section", {
            className: "home-features",
            children: [w.jsxs("div", {
                className: "home-feature-card",
                children: [w.jsx("h3", {
                    className: "home-feature-title",
                    children: "Software & Skills"
                }), w.jsx("p", {
                    className: "home-feature-text",
                    children: "Learn Aspen, MATLAB, and industry-relevant tools together."
                })]
            }), w.jsxs("div", {
                className: "home-feature-card",
                children: [w.jsx("h3", {
                    className: "home-feature-title",
                    children: "Mentorship"
                }), w.jsx("p", {
                    className: "home-feature-text",
                    children: "Get guidance from seniors, alumni, and professionals."
                })]
            }), w.jsxs("div", {
                className: "home-feature-card",
                children: [w.jsx("h3", {
                    className: "home-feature-title",
                    children: "Career Growth"
                }), w.jsx("p", {
                    className: "home-feature-text",
                    children: "Internships, projects, and real-world engineering exposure."
                })]
            })]
        })]
    })
}
function W1() {
    const { user: u, logout: c } = D.useContext(qi);
    return w.jsxs("nav", {
        className: "navbar",
        children: [w.jsx("h2", {
            children: "CPEC"
        }), w.jsxs("div", {
            className: "nav-links",
            children: [w.jsx(je, {
                to: "/",
                children: "Home"
            }), w.jsx(je, {
                to: "/programs",
                children: "Programs"
            }), w.jsx(je, {
                to: "/mentorship",
                children: "Mentorship"
            }), w.jsx(je, {
                to: "/events",
                children: "Events"
            }), w.jsx(je, {
                to: "/resources",
                children: "Resources"
            }), u ? w.jsxs(w.Fragment, {
                children: [w.jsx(je, {
                    to: "/dashboard",
                    children: "Dashboard"
                }), w.jsx("button", {
                    onClick: c,
                    children: "Logout"
                })]
            }) : w.jsxs(w.Fragment, {
                children: [w.jsx(je, {
                    to: "/login",
                    children: "Login"
                }), w.jsx(je, {
                    to: "/register",
                    children: "Join"
                })]
            })]
        })]
    })
}
const P1 = "/assets/mentorship-DUI896ar.jpg";
function I1() {
    const [u, c] = D.useState([])
        , [r, f] = D.useState("")
        , [o, d] = D.useState(null);
    D.useEffect(() => {
        hl.get("mentorship/mentors/").then(p => c(p.data)).catch(p => console.error(p))
    }
        , []);
    const m = async () => {
        !o || !r || (await hl.post("mentorship/requests/", {
            mentor: o,
            focus_area: r
        }),
            alert("Mentorship request sent!"),
            f(""),
            d(null))
    }
        ;
    return w.jsxs("div", {
        className: "mentorship-page",
        children: [w.jsx("h1", {
            className: "mentorship-title",
            children: "Mentorship"
        }), w.jsx("img", {
            src: P1,
            alt: "Mentorship and engineering guidance",
            className: "mentorship-hero-image"
        }), w.jsx("div", {
            className: "mentor-grid",
            children: u.map(p => w.jsxs("div", {
                className: `mentor-card ${o === p.user ? "selected" : ""}`,
                onClick: () => d(p.user),
                children: [w.jsx("h3", {
                    children: p.user_email
                }), w.jsx("p", {
                    children: p.expertise
                })]
            }, p.id))
        }), w.jsxs("div", {
            className: "mentorship-form",
            children: [w.jsx("h3", {
                children: "Request Mentorship"
            }), w.jsx("input", {
                placeholder: "Focus area (e.g Aspen, Career guidance)",
                value: r,
                onChange: p => f(p.target.value)
            }), w.jsx("button", {
                onClick: m,
                children: "Send Request"
            })]
        })]
    })
}
function tS() {
    return w.jsxs(ng, {
        children: [w.jsx(W1, {}), w.jsxs(Nv, {
            children: [w.jsx(sl, {
                path: "/",
                element: w.jsx(k1, {})
            }), w.jsx(sl, {
                path: "/login",
                element: w.jsx(Q1, {})
            }), w.jsx(sl, {
                path: "/register",
                element: w.jsx(Z1, {})
            }), w.jsx(sl, {
                path: "/dashboard",
                element: w.jsx(K1, {})
            }), w.jsx(sl, {
                path: "/programs",
                element: w.jsx(V1, {})
            }), w.jsx(sl, {
                path: "/events",
                element: w.jsx(J1, {})
            }), w.jsx(sl, {
                path: "/resources",
                element: w.jsx(F1, {})
            }), w.jsx(sl, {
                path: "/mentorship",
                element: w.jsx(I1, {})
            })]
        })]
    })
}
B0.createRoot(document.getElementById("root")).render(w.jsx(D.StrictMode, {
    children: w.jsx(X1, {
        children: w.jsx(tS, {})
    })
}));



