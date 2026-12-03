var Zd = Object.create;
var { getPrototypeOf: Od, defineProperty: Hl, getOwnPropertyNames: Gd } = Object;
var Id = Object.prototype.hasOwnProperty;
var Ve = (A, e, n) => {
  n = A != null ? Zd(Od(A)) : {};
  let t = e || !A || !A.__esModule ? Hl(n, "default", { value: A, enumerable: !0 }) : n;
  for (let r of Gd(A)) if (!Id.call(t, r)) Hl(t, r, { get: () => A[r], enumerable: !0 });
  return t;
};
var ar = (A, e) => () => (e || A((e = { exports: {} }).exports, e), e.exports);
var xd = (A, e) => {
  for (var n in e) Hl(A, n, { get: e[n], enumerable: !0, configurable: !0, set: (t) => (e[n] = () => t) });
};
var qd = (A, e) => () => (A && (e = A((A = 0))), e);
var bn = ar((fp) => {
  var jn = Symbol.for("react.element"),
    Jd = Symbol.for("react.portal"),
    jd = Symbol.for("react.fragment"),
    bd = Symbol.for("react.strict_mode"),
    _d = Symbol.for("react.profiler"),
    $d = Symbol.for("react.provider"),
    Ap = Symbol.for("react.context"),
    ep = Symbol.for("react.forward_ref"),
    np = Symbol.for("react.suspense"),
    tp = Symbol.for("react.memo"),
    rp = Symbol.for("react.lazy"),
    ji = Symbol.iterator;
  function lp(A) {
    if (A === null || typeof A !== "object") return null;
    return ((A = (ji && A[ji]) || A["@@iterator"]), typeof A === "function" ? A : null);
  }
  var $i = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Aa = Object.assign,
    ea = {};
  function an(A, e, n) {
    ((this.props = A), (this.context = e), (this.refs = ea), (this.updater = n || $i));
  }
  an.prototype.isReactComponent = {};
  an.prototype.setState = function (A, e) {
    if (typeof A !== "object" && typeof A !== "function" && A != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, A, e, "setState");
  };
  an.prototype.forceUpdate = function (A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function na() {}
  na.prototype = an.prototype;
  function Ol(A, e, n) {
    ((this.props = A), (this.context = e), (this.refs = ea), (this.updater = n || $i));
  }
  var Gl = (Ol.prototype = new na());
  Gl.constructor = Ol;
  Aa(Gl, an.prototype);
  Gl.isPureReactComponent = !0;
  var bi = Array.isArray,
    ta = Object.prototype.hasOwnProperty,
    Il = { current: null },
    ra = { key: !0, ref: !0, __self: !0, __source: !0 };
  function la(A, e, n) {
    var t,
      r = {},
      l = null,
      u = null;
    if (e != null) for (t in (e.ref !== void 0 && (u = e.ref), e.key !== void 0 && (l = "" + e.key), e)) ta.call(e, t) && !ra.hasOwnProperty(t) && (r[t] = e[t]);
    var o = arguments.length - 2;
    if (o === 1) r.children = n;
    else if (1 < o) {
      for (var a = Array(o), s = 0; s < o; s++) a[s] = arguments[s + 2];
      r.children = a;
    }
    if (A && A.defaultProps) for (t in ((o = A.defaultProps), o)) r[t] === void 0 && (r[t] = o[t]);
    return { $$typeof: jn, type: A, key: l, ref: u, props: r, _owner: Il.current };
  }
  function up(A, e) {
    return { $$typeof: jn, type: A.type, key: e, ref: A.ref, props: A.props, _owner: A._owner };
  }
  function xl(A) {
    return typeof A === "object" && A !== null && A.$$typeof === jn;
  }
  function op(A) {
    var e = { "=": "=0", ":": "=2" };
    return (
      "$" +
      A.replace(/[=:]/g, function (n) {
        return e[n];
      })
    );
  }
  var _i = /\/+/g;
  function Zl(A, e) {
    return typeof A === "object" && A !== null && A.key != null ? op("" + A.key) : e.toString(36);
  }
  function cr(A, e, n, t, r) {
    var l = typeof A;
    if (l === "undefined" || l === "boolean") A = null;
    var u = !1;
    if (A === null) u = !0;
    else
      switch (l) {
        case "string":
        case "number":
          u = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case jn:
            case Jd:
              u = !0;
          }
      }
    if (u)
      return (
        (u = A),
        (r = r(u)),
        (A = t === "" ? "." + Zl(u, 0) : t),
        bi(r)
          ? ((n = ""),
            A != null && (n = A.replace(_i, "$&/") + "/"),
            cr(r, e, n, "", function (s) {
              return s;
            }))
          : r != null && (xl(r) && (r = up(r, n + (!r.key || (u && u.key === r.key) ? "" : ("" + r.key).replace(_i, "$&/") + "/") + A)), e.push(r)),
        1
      );
    if (((u = 0), (t = t === "" ? "." : t + ":"), bi(A)))
      for (var o = 0; o < A.length; o++) {
        l = A[o];
        var a = t + Zl(l, o);
        u += cr(l, e, n, a, r);
      }
    else if (((a = lp(A)), typeof a === "function")) for (A = a.call(A), o = 0; !(l = A.next()).done;) ((l = l.value), (a = t + Zl(l, o++)), (u += cr(l, e, n, a, r)));
    else if (l === "object") throw ((e = String(A)), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
    return u;
  }
  function fr(A, e, n) {
    if (A == null) return A;
    var t = [],
      r = 0;
    return (
      cr(A, t, "", "", function (l) {
        return e.call(n, l, r++);
      }),
      t
    );
  }
  function ip(A) {
    if (A._status === -1) {
      var e = A._result;
      ((e = e()),
        e.then(
          function (n) {
            if (A._status === 0 || A._status === -1) ((A._status = 1), (A._result = n));
          },
          function (n) {
            if (A._status === 0 || A._status === -1) ((A._status = 2), (A._result = n));
          },
        ),
        A._status === -1 && ((A._status = 0), (A._result = e)));
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var vA = { current: null },
    sr = { transition: null },
    ap = { ReactCurrentDispatcher: vA, ReactCurrentBatchConfig: sr, ReactCurrentOwner: Il };
  function ua() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  fp.Children = {
    map: fr,
    forEach: function (A, e, n) {
      fr(
        A,
        function () {
          e.apply(this, arguments);
        },
        n,
      );
    },
    count: function (A) {
      var e = 0;
      return (
        fr(A, function () {
          e++;
        }),
        e
      );
    },
    toArray: function (A) {
      return (
        fr(A, function (e) {
          return e;
        }) || []
      );
    },
    only: function (A) {
      if (!xl(A)) throw Error("React.Children.only expected to receive a single React element child.");
      return A;
    },
  };
  fp.Component = an;
  fp.Fragment = jd;
  fp.Profiler = _d;
  fp.PureComponent = Ol;
  fp.StrictMode = bd;
  fp.Suspense = np;
  fp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ap;
  fp.act = ua;
  fp.cloneElement = function (A, e, n) {
    if (A === null || A === void 0) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
    var t = Aa({}, A.props),
      r = A.key,
      l = A.ref,
      u = A._owner;
    if (e != null) {
      if ((e.ref !== void 0 && ((l = e.ref), (u = Il.current)), e.key !== void 0 && (r = "" + e.key), A.type && A.type.defaultProps)) var o = A.type.defaultProps;
      for (a in e) ta.call(e, a) && !ra.hasOwnProperty(a) && (t[a] = e[a] === void 0 && o !== void 0 ? o[a] : e[a]);
    }
    var a = arguments.length - 2;
    if (a === 1) t.children = n;
    else if (1 < a) {
      o = Array(a);
      for (var s = 0; s < a; s++) o[s] = arguments[s + 2];
      t.children = o;
    }
    return { $$typeof: jn, type: A.type, key: r, ref: l, props: t, _owner: u };
  };
  fp.createContext = function (A) {
    return ((A = { $$typeof: Ap, _currentValue: A, _currentValue2: A, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }), (A.Provider = { $$typeof: $d, _context: A }), (A.Consumer = A));
  };
  fp.createElement = la;
  fp.createFactory = function (A) {
    var e = la.bind(null, A);
    return ((e.type = A), e);
  };
  fp.createRef = function () {
    return { current: null };
  };
  fp.forwardRef = function (A) {
    return { $$typeof: ep, render: A };
  };
  fp.isValidElement = xl;
  fp.lazy = function (A) {
    return { $$typeof: rp, _payload: { _status: -1, _result: A }, _init: ip };
  };
  fp.memo = function (A, e) {
    return { $$typeof: tp, type: A, compare: e === void 0 ? null : e };
  };
  fp.startTransition = function (A) {
    var e = sr.transition;
    sr.transition = {};
    try {
      A();
    } finally {
      sr.transition = e;
    }
  };
  fp.unstable_act = ua;
  fp.useCallback = function (A, e) {
    return vA.current.useCallback(A, e);
  };
  fp.useContext = function (A) {
    return vA.current.useContext(A);
  };
  fp.useDebugValue = function () {};
  fp.useDeferredValue = function (A) {
    return vA.current.useDeferredValue(A);
  };
  fp.useEffect = function (A, e) {
    return vA.current.useEffect(A, e);
  };
  fp.useId = function () {
    return vA.current.useId();
  };
  fp.useImperativeHandle = function (A, e, n) {
    return vA.current.useImperativeHandle(A, e, n);
  };
  fp.useInsertionEffect = function (A, e) {
    return vA.current.useInsertionEffect(A, e);
  };
  fp.useLayoutEffect = function (A, e) {
    return vA.current.useLayoutEffect(A, e);
  };
  fp.useMemo = function (A, e) {
    return vA.current.useMemo(A, e);
  };
  fp.useReducer = function (A, e, n) {
    return vA.current.useReducer(A, e, n);
  };
  fp.useRef = function (A) {
    return vA.current.useRef(A);
  };
  fp.useState = function (A) {
    return vA.current.useState(A);
  };
  fp.useSyncExternalStore = function (A, e, n) {
    return vA.current.useSyncExternalStore(A, e, n);
  };
  fp.useTransition = function () {
    return vA.current.useTransition();
  };
  fp.version = "18.3.1";
});
var da = ar((qp) => {
  function Jl(A, e) {
    var n = A.length;
    A.push(e);
    A: for (; 0 < n;) {
      var t = (n - 1) >>> 1,
        r = A[t];
      if (0 < dr(r, e)) ((A[t] = e), (A[n] = r), (n = t));
      else break A;
    }
  }
  function BA(A) {
    return A.length === 0 ? null : A[0];
  }
  function hr(A) {
    if (A.length === 0) return null;
    var e = A[0],
      n = A.pop();
    if (n !== e) {
      A[0] = n;
      A: for (var t = 0, r = A.length, l = r >>> 1; t < l;) {
        var u = 2 * (t + 1) - 1,
          o = A[u],
          a = u + 1,
          s = A[a];
        if (0 > dr(o, n)) a < r && 0 > dr(s, o) ? ((A[t] = s), (A[a] = n), (t = a)) : ((A[t] = o), (A[u] = n), (t = u));
        else if (a < r && 0 > dr(s, n)) ((A[t] = s), (A[a] = n), (t = a));
        else break A;
      }
    }
    return e;
  }
  function dr(A, e) {
    var n = A.sortIndex - e.sortIndex;
    return n !== 0 ? n : A.id - e.id;
  }
  if (typeof performance === "object" && typeof performance.now === "function")
    ((jl = performance),
      (qp.unstable_now = function () {
        return jl.now();
      }));
  else
    ((pr = Date),
      (bl = pr.now()),
      (qp.unstable_now = function () {
        return pr.now() - bl;
      }));
  var jl,
    pr,
    bl,
    JA = [],
    he = [],
    xp = 1,
    LA = null,
    iA = 3,
    mr = !1,
    He = !1,
    $n = !1,
    ia = typeof setTimeout === "function" ? setTimeout : null,
    aa = typeof clearTimeout === "function" ? clearTimeout : null,
    oa = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function _l(A) {
    for (var e = BA(he); e !== null;) {
      if (e.callback === null) hr(he);
      else if (e.startTime <= A) (hr(he), (e.sortIndex = e.expirationTime), Jl(JA, e));
      else break;
      e = BA(he);
    }
  }
  function Au(A) {
    if ((($n = !1), _l(A), !He))
      if (BA(JA) !== null) ((He = !0), nu(eu));
      else {
        var e = BA(he);
        e !== null && tu(Au, e.startTime - A);
      }
  }
  function eu(A, e) {
    ((He = !1), $n && (($n = !1), aa(At), (At = -1)), (mr = !0));
    var n = iA;
    try {
      _l(e);
      for (LA = BA(JA); LA !== null && (!(LA.expirationTime > e) || (A && !sa()));) {
        var t = LA.callback;
        if (typeof t === "function") {
          ((LA.callback = null), (iA = LA.priorityLevel));
          var r = t(LA.expirationTime <= e);
          ((e = qp.unstable_now()), typeof r === "function" ? (LA.callback = r) : LA === BA(JA) && hr(JA), _l(e));
        } else hr(JA);
        LA = BA(JA);
      }
      if (LA !== null) var l = !0;
      else {
        var u = BA(he);
        (u !== null && tu(Au, u.startTime - e), (l = !1));
      }
      return l;
    } finally {
      ((LA = null), (iA = n), (mr = !1));
    }
  }
  var gr = !1,
    vr = null,
    At = -1,
    fa = 5,
    ca = -1;
  function sa() {
    return qp.unstable_now() - ca < fa ? !1 : !0;
  }
  function ql() {
    if (vr !== null) {
      var A = qp.unstable_now();
      ca = A;
      var e = !0;
      try {
        e = vr(!0, A);
      } finally {
        e ? _n() : ((gr = !1), (vr = null));
      }
    } else gr = !1;
  }
  var _n;
  if (typeof oa === "function")
    _n = function () {
      oa(ql);
    };
  else if (typeof MessageChannel < "u")
    ((yr = new MessageChannel()),
      ($l = yr.port2),
      (yr.port1.onmessage = ql),
      (_n = function () {
        $l.postMessage(null);
      }));
  else
    _n = function () {
      ia(ql, 0);
    };
  var yr, $l;
  function nu(A) {
    ((vr = A), gr || ((gr = !0), _n()));
  }
  function tu(A, e) {
    At = ia(function () {
      A(qp.unstable_now());
    }, e);
  }
  qp.unstable_IdlePriority = 5;
  qp.unstable_ImmediatePriority = 1;
  qp.unstable_LowPriority = 4;
  qp.unstable_NormalPriority = 3;
  qp.unstable_Profiling = null;
  qp.unstable_UserBlockingPriority = 2;
  qp.unstable_cancelCallback = function (A) {
    A.callback = null;
  };
  qp.unstable_continueExecution = function () {
    He || mr || ((He = !0), nu(eu));
  };
  qp.unstable_forceFrameRate = function (A) {
    0 > A || 125 < A ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : (fa = 0 < A ? Math.floor(1000 / A) : 5);
  };
  qp.unstable_getCurrentPriorityLevel = function () {
    return iA;
  };
  qp.unstable_getFirstCallbackNode = function () {
    return BA(JA);
  };
  qp.unstable_next = function (A) {
    switch (iA) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = iA;
    }
    var n = iA;
    iA = e;
    try {
      return A();
    } finally {
      iA = n;
    }
  };
  qp.unstable_pauseExecution = function () {};
  qp.unstable_requestPaint = function () {};
  qp.unstable_runWithPriority = function (A, e) {
    switch (A) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        A = 3;
    }
    var n = iA;
    iA = A;
    try {
      return e();
    } finally {
      iA = n;
    }
  };
  qp.unstable_scheduleCallback = function (A, e, n) {
    var t = qp.unstable_now();
    switch ((typeof n === "object" && n !== null ? ((n = n.delay), (n = typeof n === "number" && 0 < n ? t + n : t)) : (n = t), A)) {
      case 1:
        var r = -1;
        break;
      case 2:
        r = 250;
        break;
      case 5:
        r = 1073741823;
        break;
      case 4:
        r = 1e4;
        break;
      default:
        r = 5000;
    }
    return ((r = n + r), (A = { id: xp++, callback: e, priorityLevel: A, startTime: n, expirationTime: r, sortIndex: -1 }), n > t ? ((A.sortIndex = n), Jl(he, A), BA(JA) === null && A === BA(he) && ($n ? (aa(At), (At = -1)) : ($n = !0), tu(Au, n - t))) : ((A.sortIndex = r), Jl(JA, A), He || mr || ((He = !0), nu(eu))), A);
  };
  qp.unstable_shouldYield = sa;
  qp.unstable_wrapCallback = function (A) {
    var e = iA;
    return function () {
      var n = iA;
      iA = e;
      try {
        return A.apply(this, arguments);
      } finally {
        iA = n;
      }
    };
  };
});
var fi = {};
xd(fi, { version: () => Ds, unstable_renderSubtreeIntoContainer: () => Ss, unstable_batchedUpdates: () => Cs, unmountComponentAtNode: () => ks, render: () => Ps, hydrateRoot: () => zs, hydrate: () => Es, flushSync: () => Ns, findDOMNode: () => ws, createRoot: () => gs, createPortal: () => ms, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => hs });
function E(A) {
  for (var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + A, n = 1; n < arguments.length; n++) e += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + A + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function nn(A, e) {
  (Xn(A, e), Xn(A + "Capture", e));
}
function Xn(A, e) {
  kt[A] = e;
  for (A = 0; A < e.length; A++) wf.add(e[A]);
}
function pv(A) {
  if (ku.call(va, A)) return !0;
  if (ku.call(pa, A)) return !1;
  if (dv.test(A)) return (va[A] = !0);
  return ((pa[A] = !0), !1);
}
function vv(A, e, n, t) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof e) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      if (t) return !1;
      if (n !== null) return !n.acceptsBooleans;
      return ((A = A.toLowerCase().slice(0, 5)), A !== "data-" && A !== "aria-");
    default:
      return !1;
  }
}
function yv(A, e, n, t) {
  if (e === null || typeof e > "u" || vv(A, e, n, t)) return !0;
  if (t) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !e;
      case 4:
        return e === !1;
      case 5:
        return isNaN(e);
      case 6:
        return isNaN(e) || 1 > e;
    }
  return !1;
}
function mA(A, e, n, t, r, l, u) {
  ((this.acceptsBooleans = e === 2 || e === 3 || e === 4), (this.attributeName = t), (this.attributeNamespace = r), (this.mustUseProperty = n), (this.propertyName = A), (this.type = e), (this.sanitizeURL = l), (this.removeEmptyString = u));
}
function No(A) {
  return A[1].toUpperCase();
}
function Eo(A, e, n, t) {
  var r = uA.hasOwnProperty(e) ? uA[e] : null;
  if (r !== null ? r.type !== 0 : t || !(2 < e.length) || (e[0] !== "o" && e[0] !== "O") || (e[1] !== "n" && e[1] !== "N"))
    (yv(e, n, r, t) && (n = null),
      t || r === null ? pv(e) && (n === null ? A.removeAttribute(e) : A.setAttribute(e, "" + n)) : r.mustUseProperty ? (A[r.propertyName] = n === null ? (r.type === 3 ? !1 : "") : n) : ((e = r.attributeName), (t = r.attributeNamespace), n === null ? A.removeAttribute(e) : ((r = r.type), (n = r === 3 || (r === 4 && n === !0) ? "" : "" + n), t ? A.setAttributeNS(t, e, n) : A.setAttribute(e, n))));
}
function et(A) {
  if (A === null || typeof A !== "object") return null;
  return ((A = (ya && A[ya]) || A["@@iterator"]), typeof A === "function" ? A : null);
}
function it(A) {
  if (ru === void 0)
    try {
      throw Error();
    } catch (n) {
      var e = n.stack.trim().match(/\n( *(at )?)/);
      ru = (e && e[1]) || "";
    }
  return `` + ru + A;
}
function uu(A, e) {
  if (!A || lu) return "";
  lu = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (e)
      if (
        ((e = function () {
          throw Error();
        }),
        Object.defineProperty(e.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect === "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(e, []);
        } catch (s) {
          var t = s;
        }
        Reflect.construct(A, [], e);
      } else {
        try {
          e.call();
        } catch (s) {
          t = s;
        }
        A.call(e.prototype);
      }
    else {
      try {
        throw Error();
      } catch (s) {
        t = s;
      }
      A();
    }
  } catch (s) {
    if (s && t && typeof s.stack === "string") {
      for (var r = s.stack.split(``), l = t.stack.split(``), u = r.length - 1, o = l.length - 1; 1 <= u && 0 <= o && r[u] !== l[o];) o--;
      for (; 1 <= u && 0 <= o; u--, o--)
        if (r[u] !== l[o]) {
          if (u !== 1 || o !== 1)
            do
              if ((u--, o--, 0 > o || r[u] !== l[o])) {
                var a = `` + r[u].replace(" at new ", " at ");
                return (A.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", A.displayName)), a);
              }
            while (1 <= u && 0 <= o);
          break;
        }
    }
  } finally {
    ((lu = !1), (Error.prepareStackTrace = n));
  }
  return (A = A ? A.displayName || A.name : "") ? it(A) : "";
}
function hv(A) {
  switch (A.tag) {
    case 5:
      return it(A.type);
    case 16:
      return it("Lazy");
    case 13:
      return it("Suspense");
    case 19:
      return it("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((A = uu(A.type, !1)), A);
    case 11:
      return ((A = uu(A.type.render, !1)), A);
    case 1:
      return ((A = uu(A.type, !0)), A);
    default:
      return "";
  }
}
function Wu(A) {
  if (A == null) return null;
  if (typeof A === "function") return A.displayName || A.name || null;
  if (typeof A === "string") return A;
  switch (A) {
    case pn:
      return "Fragment";
    case dn:
      return "Portal";
    case Cu:
      return "Profiler";
    case zo:
      return "StrictMode";
    case Su:
      return "Suspense";
    case Du:
      return "SuspenseList";
  }
  if (typeof A === "object")
    switch (A.$$typeof) {
      case Ef:
        return (A.displayName || "Context") + ".Consumer";
      case Nf:
        return (A._context.displayName || "Context") + ".Provider";
      case Po:
        var e = A.render;
        return ((A = A.displayName), A || ((A = e.displayName || e.name || ""), (A = A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef")), A);
      case ko:
        return ((e = A.displayName || null), e !== null ? e : Wu(A.type) || "Memo");
      case ge:
        ((e = A._payload), (A = A._init));
        try {
          return Wu(A(e));
        } catch (n) {}
    }
  return null;
}
function mv(A) {
  var e = A.type;
  switch (A.tag) {
    case 24:
      return "Cache";
    case 9:
      return (e.displayName || "Context") + ".Consumer";
    case 10:
      return (e._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return ((A = e.render), (A = A.displayName || A.name || ""), e.displayName || (A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef"));
    case 7:
      return "Fragment";
    case 5:
      return e;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Wu(e);
    case 8:
      return e === zo ? "StrictMode" : "Mode";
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
      if (typeof e === "function") return e.displayName || e.name || null;
      if (typeof e === "string") return e;
  }
  return null;
}
function Qe(A) {
  switch (typeof A) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return A;
    case "object":
      return A;
    default:
      return "";
  }
}
function Pf(A) {
  var e = A.type;
  return (A = A.nodeName) && A.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
}
function gv(A) {
  var e = Pf(A) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(A.constructor.prototype, e),
    t = "" + A[e];
  if (!A.hasOwnProperty(e) && typeof n < "u" && typeof n.get === "function" && typeof n.set === "function") {
    var { get: r, set: l } = n;
    return (
      Object.defineProperty(A, e, {
        configurable: !0,
        get: function () {
          return r.call(this);
        },
        set: function (u) {
          ((t = "" + u), l.call(this, u));
        },
      }),
      Object.defineProperty(A, e, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return t;
        },
        setValue: function (u) {
          t = "" + u;
        },
        stopTracking: function () {
          ((A._valueTracker = null), delete A[e]);
        },
      }
    );
  }
}
function Nr(A) {
  A._valueTracker || (A._valueTracker = gv(A));
}
function kf(A) {
  if (!A) return !1;
  var e = A._valueTracker;
  if (!e) return !0;
  var n = e.getValue(),
    t = "";
  return (A && (t = Pf(A) ? (A.checked ? "true" : "false") : A.value), (A = t), A !== n ? (e.setValue(A), !0) : !1);
}
function Ir(A) {
  if (((A = A || (typeof document < "u" ? document : void 0)), typeof A > "u")) return null;
  try {
    return A.activeElement || A.body;
  } catch (e) {
    return A.body;
  }
}
function Lu(A, e) {
  var n = e.checked;
  return q({}, e, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n != null ? n : A._wrapperState.initialChecked });
}
function ha(A, e) {
  var n = e.defaultValue == null ? "" : e.defaultValue,
    t = e.checked != null ? e.checked : e.defaultChecked;
  ((n = Qe(e.value != null ? e.value : n)), (A._wrapperState = { initialChecked: t, initialValue: n, controlled: e.type === "checkbox" || e.type === "radio" ? e.checked != null : e.value != null }));
}
function Cf(A, e) {
  ((e = e.checked), e != null && Eo(A, "checked", e, !1));
}
function Xu(A, e) {
  Cf(A, e);
  var n = Qe(e.value),
    t = e.type;
  if (n != null)
    if (t === "number") {
      if ((n === 0 && A.value === "") || A.value != n) A.value = "" + n;
    } else A.value !== "" + n && (A.value = "" + n);
  else if (t === "submit" || t === "reset") {
    A.removeAttribute("value");
    return;
  }
  (e.hasOwnProperty("value") ? Tu(A, e.type, n) : e.hasOwnProperty("defaultValue") && Tu(A, e.type, Qe(e.defaultValue)), e.checked == null && e.defaultChecked != null && (A.defaultChecked = !!e.defaultChecked));
}
function ma(A, e, n) {
  if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
    var t = e.type;
    if (!((t !== "submit" && t !== "reset") || (e.value !== void 0 && e.value !== null))) return;
    ((e = "" + A._wrapperState.initialValue), n || e === A.value || (A.value = e), (A.defaultValue = e));
  }
  ((n = A.name), n !== "" && (A.name = ""), (A.defaultChecked = !!A._wrapperState.initialChecked), n !== "" && (A.name = n));
}
function Tu(A, e, n) {
  if (e !== "number" || Ir(A.ownerDocument) !== A) n == null ? (A.defaultValue = "" + A._wrapperState.initialValue) : A.defaultValue !== "" + n && (A.defaultValue = "" + n);
}
function kn(A, e, n, t) {
  if (((A = A.options), e)) {
    e = {};
    for (var r = 0; r < n.length; r++) e["$" + n[r]] = !0;
    for (n = 0; n < A.length; n++) ((r = e.hasOwnProperty("$" + A[n].value)), A[n].selected !== r && (A[n].selected = r), r && t && (A[n].defaultSelected = !0));
  } else {
    ((n = "" + Qe(n)), (e = null));
    for (r = 0; r < A.length; r++) {
      if (A[r].value === n) {
        ((A[r].selected = !0), t && (A[r].defaultSelected = !0));
        return;
      }
      e !== null || A[r].disabled || (e = A[r]);
    }
    e !== null && (e.selected = !0);
  }
}
function Qu(A, e) {
  if (e.dangerouslySetInnerHTML != null) throw Error(E(91));
  return q({}, e, { value: void 0, defaultValue: void 0, children: "" + A._wrapperState.initialValue });
}
function ga(A, e) {
  var n = e.value;
  if (n == null) {
    if (((n = e.children), (e = e.defaultValue), n != null)) {
      if (e != null) throw Error(E(92));
      if (at(n)) {
        if (1 < n.length) throw Error(E(93));
        n = n[0];
      }
      e = n;
    }
    (e == null && (e = ""), (n = e));
  }
  A._wrapperState = { initialValue: Qe(n) };
}
function Sf(A, e) {
  var n = Qe(e.value),
    t = Qe(e.defaultValue);
  (n != null && ((n = "" + n), n !== A.value && (A.value = n), e.defaultValue == null && A.defaultValue !== n && (A.defaultValue = n)), t != null && (A.defaultValue = "" + t));
}
function wa(A) {
  var e = A.textContent;
  e === A._wrapperState.initialValue && e !== "" && e !== null && (A.value = e);
}
function Df(A) {
  switch (A) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Mu(A, e) {
  return A == null || A === "http://www.w3.org/1999/xhtml" ? Df(e) : A === "http://www.w3.org/2000/svg" && e === "foreignObject" ? "http://www.w3.org/1999/xhtml" : A;
}
function Ct(A, e) {
  if (e) {
    var n = A.firstChild;
    if (n && n === A.lastChild && n.nodeType === 3) {
      n.nodeValue = e;
      return;
    }
  }
  A.textContent = e;
}
function Lf(A, e, n) {
  return e == null || typeof e === "boolean" || e === "" ? "" : n || typeof e !== "number" || e === 0 || (yt.hasOwnProperty(A) && yt[A]) ? ("" + e).trim() : e + "px";
}
function Xf(A, e) {
  A = A.style;
  for (var n in e)
    if (e.hasOwnProperty(n)) {
      var t = n.indexOf("--") === 0,
        r = Lf(n, e[n], t);
      (n === "float" && (n = "cssFloat"), t ? A.setProperty(n, r) : (A[n] = r));
    }
}
function Ru(A, e) {
  if (e) {
    if (Nv[A] && (e.children != null || e.dangerouslySetInnerHTML != null)) throw Error(E(137, A));
    if (e.dangerouslySetInnerHTML != null) {
      if (e.children != null) throw Error(E(60));
      if (typeof e.dangerouslySetInnerHTML !== "object" || !("__html" in e.dangerouslySetInnerHTML)) throw Error(E(61));
    }
    if (e.style != null && typeof e.style !== "object") throw Error(E(62));
  }
}
function Yu(A, e) {
  if (A.indexOf("-") === -1) return typeof e.is === "string";
  switch (A) {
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
      return !0;
  }
}
function Co(A) {
  return ((A = A.target || A.srcElement || window), A.correspondingUseElement && (A = A.correspondingUseElement), A.nodeType === 3 ? A.parentNode : A);
}
function Na(A) {
  if ((A = Ot(A))) {
    if (typeof Ku !== "function") throw Error(E(280));
    var e = A.stateNode;
    e && ((e = wl(e)), Ku(A.stateNode, A.type, e));
  }
}
function Tf(A) {
  Cn ? (Sn ? Sn.push(A) : (Sn = [A])) : (Cn = A);
}
function Qf() {
  if (Cn) {
    var A = Cn,
      e = Sn;
    if (((Sn = Cn = null), Na(A), e)) for (A = 0; A < e.length; A++) Na(e[A]);
  }
}
function Mf(A, e) {
  return A(e);
}
function Rf() {}
function Yf(A, e, n) {
  if (ou) return A(e, n);
  ou = !0;
  try {
    return Mf(A, e, n);
  } finally {
    if (((ou = !1), Cn !== null || Sn !== null)) (Rf(), Qf());
  }
}
function St(A, e) {
  var n = A.stateNode;
  if (n === null) return null;
  var t = wl(n);
  if (t === null) return null;
  n = t[e];
  A: switch (e) {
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
      ((t = !t.disabled) || ((A = A.type), (t = !(A === "button" || A === "input" || A === "select" || A === "textarea"))), (A = !t));
      break A;
    default:
      A = !1;
  }
  if (A) return null;
  if (n && typeof n !== "function") throw Error(E(231, e, typeof n));
  return n;
}
function Ev(A, e, n, t, r, l, u, o, a) {
  var s = Array.prototype.slice.call(arguments, 3);
  try {
    e.apply(n, s);
  } catch (m) {
    this.onError(m);
  }
}
function Pv(A, e, n, t, r, l, u, o, a) {
  ((ht = !1), (xr = null), Ev.apply(zv, arguments));
}
function kv(A, e, n, t, r, l, u, o, a) {
  if ((Pv.apply(this, arguments), ht)) {
    if (ht) {
      var s = xr;
      ((ht = !1), (xr = null));
    } else throw Error(E(198));
    qr || ((qr = !0), (Uu = s));
  }
}
function tn(A) {
  var e = A,
    n = A;
  if (A.alternate) for (; e.return;) e = e.return;
  else {
    A = e;
    do ((e = A), (e.flags & 4098) !== 0 && (n = e.return), (A = e.return));
    while (A);
  }
  return e.tag === 3 ? n : null;
}
function Ff(A) {
  if (A.tag === 13) {
    var e = A.memoizedState;
    if ((e === null && ((A = A.alternate), A !== null && (e = A.memoizedState)), e !== null)) return e.dehydrated;
  }
  return null;
}
function Ea(A) {
  if (tn(A) !== A) throw Error(E(188));
}
function Cv(A) {
  var e = A.alternate;
  if (!e) {
    if (((e = tn(A)), e === null)) throw Error(E(188));
    return e !== A ? null : A;
  }
  for (var n = A, t = e; ;) {
    var r = n.return;
    if (r === null) break;
    var l = r.alternate;
    if (l === null) {
      if (((t = r.return), t !== null)) {
        n = t;
        continue;
      }
      break;
    }
    if (r.child === l.child) {
      for (l = r.child; l;) {
        if (l === n) return (Ea(r), A);
        if (l === t) return (Ea(r), e);
        l = l.sibling;
      }
      throw Error(E(188));
    }
    if (n.return !== t.return) ((n = r), (t = l));
    else {
      for (var u = !1, o = r.child; o;) {
        if (o === n) {
          ((u = !0), (n = r), (t = l));
          break;
        }
        if (o === t) {
          ((u = !0), (t = r), (n = l));
          break;
        }
        o = o.sibling;
      }
      if (!u) {
        for (o = l.child; o;) {
          if (o === n) {
            ((u = !0), (n = l), (t = r));
            break;
          }
          if (o === t) {
            ((u = !0), (t = l), (n = r));
            break;
          }
          o = o.sibling;
        }
        if (!u) throw Error(E(189));
      }
    }
    if (n.alternate !== t) throw Error(E(190));
  }
  if (n.tag !== 3) throw Error(E(188));
  return n.stateNode.current === n ? A : e;
}
function Kf(A) {
  return ((A = Cv(A)), A !== null ? Bf(A) : null);
}
function Bf(A) {
  if (A.tag === 5 || A.tag === 6) return A;
  for (A = A.child; A !== null;) {
    var e = Bf(A);
    if (e !== null) return e;
    A = A.sibling;
  }
  return null;
}
function Xv(A) {
  if ($A && typeof $A.onCommitFiberRoot === "function")
    try {
      $A.onCommitFiberRoot(yl, A, void 0, (A.current.flags & 128) === 128);
    } catch (e) {}
}
function Mv(A) {
  return ((A >>>= 0), A === 0 ? 32 : (31 - ((Tv(A) / Qv) | 0)) | 0);
}
function ft(A) {
  switch (A & -A) {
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
      return A & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return A & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return A;
  }
}
function jr(A, e) {
  var n = A.pendingLanes;
  if (n === 0) return 0;
  var t = 0,
    r = A.suspendedLanes,
    l = A.pingedLanes,
    u = n & 268435455;
  if (u !== 0) {
    var o = u & ~r;
    o !== 0 ? (t = ft(o)) : ((l &= u), l !== 0 && (t = ft(l)));
  } else ((u = n & ~r), u !== 0 ? (t = ft(u)) : l !== 0 && (t = ft(l)));
  if (t === 0) return 0;
  if (e !== 0 && e !== t && (e & r) === 0 && ((r = t & -t), (l = e & -e), r >= l || (r === 16 && (l & 4194240) !== 0))) return e;
  if (((t & 4) !== 0 && (t |= n & 16), (e = A.entangledLanes), e !== 0)) for (A = A.entanglements, e &= t; 0 < e;) ((n = 31 - OA(e)), (r = 1 << n), (t |= A[n]), (e &= ~r));
  return t;
}
function Rv(A, e) {
  switch (A) {
    case 1:
    case 2:
    case 4:
      return e + 250;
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
      return e + 5000;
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
      return -1;
  }
}
function Yv(A, e) {
  for (var { suspendedLanes: n, pingedLanes: t, expirationTimes: r, pendingLanes: l } = A; 0 < l;) {
    var u = 31 - OA(l),
      o = 1 << u,
      a = r[u];
    if (a === -1) {
      if ((o & n) === 0 || (o & t) !== 0) r[u] = Rv(o, e);
    } else a <= e && (A.expiredLanes |= o);
    l &= ~o;
  }
}
function Vu(A) {
  return ((A = A.pendingLanes & -1073741825), A !== 0 ? A : A & 1073741824 ? 1073741824 : 0);
}
function Zf() {
  var A = zr;
  return ((zr <<= 1), (zr & 4194240) === 0 && (zr = 64), A);
}
function iu(A) {
  for (var e = [], n = 0; 31 > n; n++) e.push(A);
  return e;
}
function Ht(A, e, n) {
  ((A.pendingLanes |= e), e !== 536870912 && ((A.suspendedLanes = 0), (A.pingedLanes = 0)), (A = A.eventTimes), (e = 31 - OA(e)), (A[e] = n));
}
function Fv(A, e) {
  var n = A.pendingLanes & ~e;
  ((A.pendingLanes = e), (A.suspendedLanes = 0), (A.pingedLanes = 0), (A.expiredLanes &= e), (A.mutableReadLanes &= e), (A.entangledLanes &= e), (e = A.entanglements));
  var t = A.eventTimes;
  for (A = A.expirationTimes; 0 < n;) {
    var r = 31 - OA(n),
      l = 1 << r;
    ((e[r] = 0), (t[r] = -1), (A[r] = -1), (n &= ~l));
  }
}
function Do(A, e) {
  var n = (A.entangledLanes |= e);
  for (A = A.entanglements; n;) {
    var t = 31 - OA(n),
      r = 1 << t;
    ((r & e) | (A[t] & e) && (A[t] |= e), (n &= ~r));
  }
}
function Of(A) {
  return ((A &= -A), 1 < A ? (4 < A ? ((A & 268435455) !== 0 ? 16 : 536870912) : 4) : 1);
}
function Pa(A, e) {
  switch (A) {
    case "focusin":
    case "focusout":
      ke = null;
      break;
    case "dragenter":
    case "dragleave":
      Ce = null;
      break;
    case "mouseover":
    case "mouseout":
      Se = null;
      break;
    case "pointerover":
    case "pointerout":
      Dt.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Wt.delete(e.pointerId);
  }
}
function nt(A, e, n, t, r, l) {
  if (A === null || A.nativeEvent !== l) return ((A = { blockedOn: e, domEventName: n, eventSystemFlags: t, nativeEvent: l, targetContainers: [r] }), e !== null && ((e = Ot(e)), e !== null && Wo(e)), A);
  return ((A.eventSystemFlags |= t), (e = A.targetContainers), r !== null && e.indexOf(r) === -1 && e.push(r), A);
}
function Bv(A, e, n, t, r) {
  switch (e) {
    case "focusin":
      return ((ke = nt(ke, A, e, n, t, r)), !0);
    case "dragenter":
      return ((Ce = nt(Ce, A, e, n, t, r)), !0);
    case "mouseover":
      return ((Se = nt(Se, A, e, n, t, r)), !0);
    case "pointerover":
      var l = r.pointerId;
      return (Dt.set(l, nt(Dt.get(l) || null, A, e, n, t, r)), !0);
    case "gotpointercapture":
      return ((l = r.pointerId), Wt.set(l, nt(Wt.get(l) || null, A, e, n, t, r)), !0);
  }
  return !1;
}
function Jf(A) {
  var e = Ie(A.target);
  if (e !== null) {
    var n = tn(e);
    if (n !== null) {
      if (((e = n.tag), e === 13)) {
        if (((e = Ff(n)), e !== null)) {
          ((A.blockedOn = e),
            qf(A.priority, function () {
              If(n);
            }));
          return;
        }
      } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        A.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  A.blockedOn = null;
}
function Rr(A) {
  if (A.blockedOn !== null) return !1;
  for (var e = A.targetContainers; 0 < e.length;) {
    var n = Zu(A.domEventName, A.eventSystemFlags, e[0], A.nativeEvent);
    if (n === null) {
      n = A.nativeEvent;
      var t = new n.constructor(n.type, n);
      ((Fu = t), n.target.dispatchEvent(t), (Fu = null));
    } else return ((e = Ot(n)), e !== null && Wo(e), (A.blockedOn = n), !1);
    e.shift();
  }
  return !0;
}
function ka(A, e, n) {
  Rr(A) && n.delete(e);
}
function Uv() {
  ((Hu = !1), ke !== null && Rr(ke) && (ke = null), Ce !== null && Rr(Ce) && (Ce = null), Se !== null && Rr(Se) && (Se = null), Dt.forEach(ka), Wt.forEach(ka));
}
function tt(A, e) {
  A.blockedOn === e && ((A.blockedOn = null), Hu || ((Hu = !0), O.unstable_scheduleCallback(O.unstable_NormalPriority, Uv)));
}
function Lt(A) {
  function e(r) {
    return tt(r, A);
  }
  if (0 < kr.length) {
    tt(kr[0], A);
    for (var n = 1; n < kr.length; n++) {
      var t = kr[n];
      t.blockedOn === A && (t.blockedOn = null);
    }
  }
  (ke !== null && tt(ke, A), Ce !== null && tt(Ce, A), Se !== null && tt(Se, A), Dt.forEach(e), Wt.forEach(e));
  for (n = 0; n < Ne.length; n++) ((t = Ne[n]), t.blockedOn === A && (t.blockedOn = null));
  for (; 0 < Ne.length && ((n = Ne[0]), n.blockedOn === null);) (Jf(n), n.blockedOn === null && Ne.shift());
}
function Vv(A, e, n, t) {
  var r = B,
    l = Dn.transition;
  Dn.transition = null;
  try {
    ((B = 1), Lo(A, e, n, t));
  } finally {
    ((B = r), (Dn.transition = l));
  }
}
function Hv(A, e, n, t) {
  var r = B,
    l = Dn.transition;
  Dn.transition = null;
  try {
    ((B = 4), Lo(A, e, n, t));
  } finally {
    ((B = r), (Dn.transition = l));
  }
}
function Lo(A, e, n, t) {
  if (br) {
    var r = Zu(A, e, n, t);
    if (r === null) (pu(A, e, t, _r, n), Pa(A, t));
    else if (Bv(r, A, e, n, t)) t.stopPropagation();
    else if ((Pa(A, t), e & 4 && -1 < Kv.indexOf(A))) {
      for (; r !== null;) {
        var l = Ot(r);
        if ((l !== null && Gf(l), (l = Zu(A, e, n, t)), l === null && pu(A, e, t, _r, n), l === r)) break;
        r = l;
      }
      r !== null && t.stopPropagation();
    } else pu(A, e, t, null, n);
  }
}
function Zu(A, e, n, t) {
  if (((_r = null), (A = Co(t)), (A = Ie(A)), A !== null))
    if (((e = tn(A)), e === null)) A = null;
    else if (((n = e.tag), n === 13)) {
      if (((A = Ff(e)), A !== null)) return A;
      A = null;
    } else if (n === 3) {
      if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
      A = null;
    } else e !== A && (A = null);
  return ((_r = A), null);
}
function jf(A) {
  switch (A) {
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
      switch (Wv()) {
        case So:
          return 1;
        case Vf:
          return 4;
        case Jr:
        case Lv:
          return 16;
        case Hf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
function bf() {
  if (Yr) return Yr;
  var A,
    e = Xo,
    n = e.length,
    t,
    r = "value" in ze ? ze.value : ze.textContent,
    l = r.length;
  for (A = 0; A < n && e[A] === r[A]; A++);
  var u = n - A;
  for (t = 1; t <= u && e[n - t] === r[l - t]; t++);
  return (Yr = r.slice(A, 1 < t ? 1 - t : void 0));
}
function Fr(A) {
  var e = A.keyCode;
  return ("charCode" in A ? ((A = A.charCode), A === 0 && e === 13 && (A = 13)) : (A = e), A === 10 && (A = 13), 32 <= A || A === 13 ? A : 0);
}
function Cr() {
  return !0;
}
function Ca() {
  return !1;
}
function DA(A) {
  function e(n, t, r, l, u) {
    ((this._reactName = n), (this._targetInst = r), (this.type = t), (this.nativeEvent = l), (this.target = u), (this.currentTarget = null));
    for (var o in A) A.hasOwnProperty(o) && ((n = A[o]), (this[o] = n ? n(l) : l[o]));
    return ((this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? Cr : Ca), (this.isPropagationStopped = Ca), this);
  }
  return (
    q(e.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue !== "unknown" && (n.returnValue = !1), (this.isDefaultPrevented = Cr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble !== "unknown" && (n.cancelBubble = !0), (this.isPropagationStopped = Cr));
      },
      persist: function () {},
      isPersistent: Cr,
    }),
    e
  );
}
function e0(A) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(A) : (A = A0[A]) ? !!e[A] : !1;
}
function Qo() {
  return e0;
}
function $f(A, e) {
  switch (A) {
    case "keyup":
      return c0.indexOf(e.keyCode) !== -1;
    case "keydown":
      return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ac(A) {
  return ((A = A.detail), typeof A === "object" && "data" in A ? A.data : null);
}
function d0(A, e) {
  switch (A) {
    case "compositionend":
      return Ac(e);
    case "keypress":
      if (e.which !== 32) return null;
      return ((Xa = !0), La);
    case "textInput":
      return ((A = e.data), A === La && Xa ? null : A);
    default:
      return null;
  }
}
function p0(A, e) {
  if (vn) return A === "compositionend" || (!Mo && $f(A, e)) ? ((A = bf()), (Yr = Xo = ze = null), (vn = !1), A) : null;
  switch (A) {
    case "paste":
      return null;
    case "keypress":
      if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
        if (e.char && 1 < e.char.length) return e.char;
        if (e.which) return String.fromCharCode(e.which);
      }
      return null;
    case "compositionend":
      return _f && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
function Ta(A) {
  var e = A && A.nodeName && A.nodeName.toLowerCase();
  return e === "input" ? !!v0[A.type] : e === "textarea" ? !0 : !1;
}
function ec(A, e, n, t) {
  (Tf(t), (e = $r(e, "onChange")), 0 < e.length && ((n = new To("onChange", "change", null, n, t)), A.push({ event: n, listeners: e })));
}
function y0(A) {
  sc(A, 0);
}
function ml(A) {
  var e = mn(A);
  if (kf(e)) return A;
}
function h0(A, e) {
  if (A === "change") return e;
}
function Qa() {
  gt && (gt.detachEvent("onpropertychange", tc), (Xt = gt = null));
}
function tc(A) {
  if (A.propertyName === "value" && ml(Xt)) {
    var e = [];
    (ec(e, Xt, A, Co(A)), Yf(y0, e));
  }
}
function m0(A, e, n) {
  A === "focusin" ? (Qa(), (gt = e), (Xt = n), gt.attachEvent("onpropertychange", tc)) : A === "focusout" && Qa();
}
function g0(A) {
  if (A === "selectionchange" || A === "keyup" || A === "keydown") return ml(Xt);
}
function w0(A, e) {
  if (A === "click") return ml(e);
}
function N0(A, e) {
  if (A === "input" || A === "change") return ml(e);
}
function E0(A, e) {
  return (A === e && (A !== 0 || 1 / A === 1 / e)) || (A !== A && e !== e);
}
function Tt(A, e) {
  if (IA(A, e)) return !0;
  if (typeof A !== "object" || A === null || typeof e !== "object" || e === null) return !1;
  var n = Object.keys(A),
    t = Object.keys(e);
  if (n.length !== t.length) return !1;
  for (t = 0; t < n.length; t++) {
    var r = n[t];
    if (!ku.call(e, r) || !IA(A[r], e[r])) return !1;
  }
  return !0;
}
function Ma(A) {
  for (; A && A.firstChild;) A = A.firstChild;
  return A;
}
function Ra(A, e) {
  var n = Ma(A);
  A = 0;
  for (var t; n;) {
    if (n.nodeType === 3) {
      if (((t = A + n.textContent.length), A <= e && t >= e)) return { node: n, offset: e - A };
      A = t;
    }
    A: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break A;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Ma(n);
  }
}
function rc(A, e) {
  return A && e ? (A === e ? !0 : A && A.nodeType === 3 ? !1 : e && e.nodeType === 3 ? rc(A, e.parentNode) : "contains" in A ? A.contains(e) : A.compareDocumentPosition ? !!(A.compareDocumentPosition(e) & 16) : !1) : !1;
}
function lc() {
  for (var A = window, e = Ir(); e instanceof A.HTMLIFrameElement;) {
    try {
      var n = typeof e.contentWindow.location.href === "string";
    } catch (t) {
      n = !1;
    }
    if (n) A = e.contentWindow;
    else break;
    e = Ir(A.document);
  }
  return e;
}
function Ro(A) {
  var e = A && A.nodeName && A.nodeName.toLowerCase();
  return e && ((e === "input" && (A.type === "text" || A.type === "search" || A.type === "tel" || A.type === "url" || A.type === "password")) || e === "textarea" || A.contentEditable === "true");
}
function z0(A) {
  var e = lc(),
    n = A.focusedElem,
    t = A.selectionRange;
  if (e !== n && n && n.ownerDocument && rc(n.ownerDocument.documentElement, n)) {
    if (t !== null && Ro(n)) {
      if (((e = t.start), (A = t.end), A === void 0 && (A = e), "selectionStart" in n)) ((n.selectionStart = e), (n.selectionEnd = Math.min(A, n.value.length)));
      else if (((A = ((e = n.ownerDocument || document) && e.defaultView) || window), A.getSelection)) {
        A = A.getSelection();
        var r = n.textContent.length,
          l = Math.min(t.start, r);
        ((t = t.end === void 0 ? l : Math.min(t.end, r)), !A.extend && l > t && ((r = t), (t = l), (l = r)), (r = Ra(n, l)));
        var u = Ra(n, t);
        r && u && (A.rangeCount !== 1 || A.anchorNode !== r.node || A.anchorOffset !== r.offset || A.focusNode !== u.node || A.focusOffset !== u.offset) && ((e = e.createRange()), e.setStart(r.node, r.offset), A.removeAllRanges(), l > t ? (A.addRange(e), A.extend(u.node, u.offset)) : (e.setEnd(u.node, u.offset), A.addRange(e)));
      }
    }
    e = [];
    for (A = n; (A = A.parentNode);) A.nodeType === 1 && e.push({ element: A, left: A.scrollLeft, top: A.scrollTop });
    typeof n.focus === "function" && n.focus();
    for (n = 0; n < e.length; n++) ((A = e[n]), (A.element.scrollLeft = A.left), (A.element.scrollTop = A.top));
  }
}
function Ya(A, e, n) {
  var t = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Gu ||
    yn == null ||
    yn !== Ir(t) ||
    ((t = yn),
    "selectionStart" in t && Ro(t) ? (t = { start: t.selectionStart, end: t.selectionEnd }) : ((t = ((t.ownerDocument && t.ownerDocument.defaultView) || window).getSelection()), (t = { anchorNode: t.anchorNode, anchorOffset: t.anchorOffset, focusNode: t.focusNode, focusOffset: t.focusOffset })),
    (wt && Tt(wt, t)) || ((wt = t), (t = $r(Ou, "onSelect")), 0 < t.length && ((e = new To("onSelect", "select", null, e, n)), A.push({ event: e, listeners: t }), (e.target = yn))));
}
function Sr(A, e) {
  var n = {};
  return ((n[A.toLowerCase()] = e.toLowerCase()), (n["Webkit" + A] = "webkit" + e), (n["Moz" + A] = "moz" + e), n);
}
function gl(A) {
  if (su[A]) return su[A];
  if (!hn[A]) return A;
  var e = hn[A],
    n;
  for (n in e) if (e.hasOwnProperty(n) && n in uc) return (su[A] = e[n]);
  return A;
}
function Re(A, e) {
  (cc.set(A, e), nn(e, [A]));
}
function Ka(A, e, n) {
  var t = A.type || "unknown-event";
  ((A.currentTarget = n), kv(t, e, void 0, A), (A.currentTarget = null));
}
function sc(A, e) {
  e = (e & 4) !== 0;
  for (var n = 0; n < A.length; n++) {
    var t = A[n],
      r = t.event;
    t = t.listeners;
    A: {
      var l = void 0;
      if (e)
        for (var u = t.length - 1; 0 <= u; u--) {
          var o = t[u],
            a = o.instance,
            s = o.currentTarget;
          if (((o = o.listener), a !== l && r.isPropagationStopped())) break A;
          (Ka(r, o, s), (l = a));
        }
      else
        for (u = 0; u < t.length; u++) {
          if (((o = t[u]), (a = o.instance), (s = o.currentTarget), (o = o.listener), a !== l && r.isPropagationStopped())) break A;
          (Ka(r, o, s), (l = a));
        }
    }
  }
  if (qr) throw ((A = Uu), (qr = !1), (Uu = null), A);
}
function V(A, e) {
  var n = e[_u];
  n === void 0 && (n = e[_u] = new Set());
  var t = A + "__bubble";
  n.has(t) || (dc(e, A, 2, !1), n.add(t));
}
function du(A, e, n) {
  var t = 0;
  (e && (t |= 4), dc(n, A, t, e));
}
function Qt(A) {
  if (!A[Dr]) {
    ((A[Dr] = !0),
      wf.forEach(function (n) {
        n !== "selectionchange" && (k0.has(n) || du(n, !1, A), du(n, !0, A));
      }));
    var e = A.nodeType === 9 ? A : A.ownerDocument;
    e === null || e[Dr] || ((e[Dr] = !0), du("selectionchange", !1, e));
  }
}
function dc(A, e, n, t) {
  switch (jf(e)) {
    case 1:
      var r = Vv;
      break;
    case 4:
      r = Hv;
      break;
    default:
      r = Lo;
  }
  ((n = r.bind(null, e, n, A)), (r = void 0), !Bu || (e !== "touchstart" && e !== "touchmove" && e !== "wheel") || (r = !0), t ? (r !== void 0 ? A.addEventListener(e, n, { capture: !0, passive: r }) : A.addEventListener(e, n, !0)) : r !== void 0 ? A.addEventListener(e, n, { passive: r }) : A.addEventListener(e, n, !1));
}
function pu(A, e, n, t, r) {
  var l = t;
  if ((e & 1) === 0 && (e & 2) === 0 && t !== null)
    A: for (;;) {
      if (t === null) return;
      var u = t.tag;
      if (u === 3 || u === 4) {
        var o = t.stateNode.containerInfo;
        if (o === r || (o.nodeType === 8 && o.parentNode === r)) break;
        if (u === 4)
          for (u = t.return; u !== null;) {
            var a = u.tag;
            if (a === 3 || a === 4) {
              if (((a = u.stateNode.containerInfo), a === r || (a.nodeType === 8 && a.parentNode === r))) return;
            }
            u = u.return;
          }
        for (; o !== null;) {
          if (((u = Ie(o)), u === null)) return;
          if (((a = u.tag), a === 5 || a === 6)) {
            t = l = u;
            continue A;
          }
          o = o.parentNode;
        }
      }
      t = t.return;
    }
  Yf(function () {
    var s = l,
      m = Co(n),
      g = [];
    A: {
      var v = cc.get(A);
      if (v !== void 0) {
        var z = To,
          w = A;
        switch (A) {
          case "keypress":
            if (Fr(n) === 0) break A;
          case "keydown":
          case "keyup":
            z = t0;
            break;
          case "focusin":
            ((w = "focus"), (z = cu));
            break;
          case "focusout":
            ((w = "blur"), (z = cu));
            break;
          case "beforeblur":
          case "afterblur":
            z = cu;
            break;
          case "click":
            if (n.button === 2) break A;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            z = Sa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            z = Gv;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            z = u0;
            break;
          case oc:
          case ic:
          case ac:
            z = qv;
            break;
          case fc:
            z = i0;
            break;
          case "scroll":
            z = Zv;
            break;
          case "wheel":
            z = f0;
            break;
          case "copy":
          case "cut":
          case "paste":
            z = jv;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            z = Wa;
        }
        var P = (e & 4) !== 0,
          R = !P && A === "scroll",
          d = P ? (v !== null ? v + "Capture" : null) : v;
        P = [];
        for (var f = s, p; f !== null;) {
          p = f;
          var N = p.stateNode;
          if ((p.tag === 5 && N !== null && ((p = N), d !== null && ((N = St(f, d)), N != null && P.push(Mt(f, N, p)))), R)) break;
          f = f.return;
        }
        0 < P.length && ((v = new z(v, w, null, n, m)), g.push({ event: v, listeners: P }));
      }
    }
    if ((e & 7) === 0) {
      A: {
        if (((v = A === "mouseover" || A === "pointerover"), (z = A === "mouseout" || A === "pointerout"), v && n !== Fu && (w = n.relatedTarget || n.fromElement) && (Ie(w) || w[oe]))) break A;
        if (z || v) {
          if (((v = m.window === m ? m : (v = m.ownerDocument) ? v.defaultView || v.parentWindow : window), z)) {
            if (((w = n.relatedTarget || n.toElement), (z = s), (w = w ? Ie(w) : null), w !== null && ((R = tn(w)), w !== R || (w.tag !== 5 && w.tag !== 6)))) w = null;
          } else ((z = null), (w = s));
          if (z !== w) {
            if (((P = Sa), (N = "onMouseLeave"), (d = "onMouseEnter"), (f = "mouse"), A === "pointerout" || A === "pointerover")) ((P = Wa), (N = "onPointerLeave"), (d = "onPointerEnter"), (f = "pointer"));
            if (((R = z == null ? v : mn(z)), (p = w == null ? v : mn(w)), (v = new P(N, f + "leave", z, n, m)), (v.target = R), (v.relatedTarget = p), (N = null), Ie(m) === s && ((P = new P(d, f + "enter", w, n, m)), (P.target = p), (P.relatedTarget = R), (N = P)), (R = N), z && w))
              e: {
                ((P = z), (d = w), (f = 0));
                for (p = P; p; p = cn(p)) f++;
                p = 0;
                for (N = d; N; N = cn(N)) p++;
                for (; 0 < f - p;) ((P = cn(P)), f--);
                for (; 0 < p - f;) ((d = cn(d)), p--);
                for (; f--;) {
                  if (P === d || (d !== null && P === d.alternate)) break e;
                  ((P = cn(P)), (d = cn(d)));
                }
                P = null;
              }
            else P = null;
            (z !== null && Ba(g, v, z, P, !1), w !== null && R !== null && Ba(g, R, w, P, !0));
          }
        }
      }
      A: {
        if (((v = s ? mn(s) : window), (z = v.nodeName && v.nodeName.toLowerCase()), z === "select" || (z === "input" && v.type === "file"))) var D = h0;
        else if (Ta(v))
          if (nc) D = N0;
          else {
            D = g0;
            var W = m0;
          }
        else (z = v.nodeName) && z.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (D = w0);
        if (D && (D = D(A, s))) {
          ec(g, D, n, m);
          break A;
        }
        (W && W(A, v, s), A === "focusout" && (W = v._wrapperState) && W.controlled && v.type === "number" && Tu(v, "number", v.value));
      }
      switch (((W = s ? mn(s) : window), A)) {
        case "focusin":
          if (Ta(W) || W.contentEditable === "true") ((yn = W), (Ou = s), (wt = null));
          break;
        case "focusout":
          wt = Ou = yn = null;
          break;
        case "mousedown":
          Gu = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((Gu = !1), Ya(g, n, m));
          break;
        case "selectionchange":
          if (P0) break;
        case "keydown":
        case "keyup":
          Ya(g, n, m);
      }
      var T;
      if (Mo)
        A: {
          switch (A) {
            case "compositionstart":
              var L = "onCompositionStart";
              break A;
            case "compositionend":
              L = "onCompositionEnd";
              break A;
            case "compositionupdate":
              L = "onCompositionUpdate";
              break A;
          }
          L = void 0;
        }
      else vn ? $f(A, n) && (L = "onCompositionEnd") : A === "keydown" && n.keyCode === 229 && (L = "onCompositionStart");
      if ((L && (_f && n.locale !== "ko" && (vn || L !== "onCompositionStart" ? L === "onCompositionEnd" && vn && (T = bf()) : ((ze = m), (Xo = "value" in ze ? ze.value : ze.textContent), (vn = !0))), (W = $r(s, L)), 0 < W.length && ((L = new Da(L, A, null, n, m)), g.push({ event: L, listeners: W }), T ? (L.data = T) : ((T = Ac(n)), T !== null && (L.data = T)))), (T = s0 ? d0(A, n) : p0(A, n))))
        ((s = $r(s, "onBeforeInput")), 0 < s.length && ((m = new Da("onBeforeInput", "beforeinput", null, n, m)), g.push({ event: m, listeners: s }), (m.data = T)));
    }
    sc(g, e);
  });
}
function Mt(A, e, n) {
  return { instance: A, listener: e, currentTarget: n };
}
function $r(A, e) {
  for (var n = e + "Capture", t = []; A !== null;) {
    var r = A,
      l = r.stateNode;
    (r.tag === 5 && l !== null && ((r = l), (l = St(A, n)), l != null && t.unshift(Mt(A, l, r)), (l = St(A, e)), l != null && t.push(Mt(A, l, r))), (A = A.return));
  }
  return t;
}
function cn(A) {
  if (A === null) return null;
  do A = A.return;
  while (A && A.tag !== 5);
  return A ? A : null;
}
function Ba(A, e, n, t, r) {
  for (var l = e._reactName, u = []; n !== null && n !== t;) {
    var o = n,
      a = o.alternate,
      s = o.stateNode;
    if (a !== null && a === t) break;
    (o.tag === 5 && s !== null && ((o = s), r ? ((a = St(n, l)), a != null && u.unshift(Mt(n, a, o))) : r || ((a = St(n, l)), a != null && u.push(Mt(n, a, o)))), (n = n.return));
  }
  u.length !== 0 && A.push({ event: e, listeners: u });
}
function Ua(A) {
  return (typeof A === "string" ? A : "" + A).replace(C0, ``).replace(S0, "");
}
function Wr(A, e, n) {
  if (((e = Ua(e)), Ua(A) !== e && n)) throw Error(E(425));
}
function Al() {}
function ju(A, e) {
  return A === "textarea" || A === "noscript" || typeof e.children === "string" || typeof e.children === "number" || (typeof e.dangerouslySetInnerHTML === "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null);
}
function L0(A) {
  setTimeout(function () {
    throw A;
  });
}
function vu(A, e) {
  var n = e,
    t = 0;
  do {
    var r = n.nextSibling;
    if ((A.removeChild(n), r && r.nodeType === 8))
      if (((n = r.data), n === "/$")) {
        if (t === 0) {
          (A.removeChild(r), Lt(e));
          return;
        }
        t--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || t++;
    n = r;
  } while (n);
  Lt(e);
}
function De(A) {
  for (; A != null; A = A.nextSibling) {
    var e = A.nodeType;
    if (e === 1 || e === 3) break;
    if (e === 8) {
      if (((e = A.data), e === "$" || e === "$!" || e === "$?")) break;
      if (e === "/$") return null;
    }
  }
  return A;
}
function Ha(A) {
  A = A.previousSibling;
  for (var e = 0; A;) {
    if (A.nodeType === 8) {
      var n = A.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (e === 0) return A;
        e--;
      } else n === "/$" && e++;
    }
    A = A.previousSibling;
  }
  return null;
}
function Ie(A) {
  var e = A[_A];
  if (e) return e;
  for (var n = A.parentNode; n;) {
    if ((e = n[oe] || n[_A])) {
      if (((n = e.alternate), e.child !== null || (n !== null && n.child !== null)))
        for (A = Ha(A); A !== null;) {
          if ((n = A[_A])) return n;
          A = Ha(A);
        }
      return e;
    }
    ((A = n), (n = A.parentNode));
  }
  return null;
}
function Ot(A) {
  return ((A = A[_A] || A[oe]), !A || (A.tag !== 5 && A.tag !== 6 && A.tag !== 13 && A.tag !== 3) ? null : A);
}
function mn(A) {
  if (A.tag === 5 || A.tag === 6) return A.stateNode;
  throw Error(E(33));
}
function wl(A) {
  return A[Rt] || null;
}
function Ye(A) {
  return { current: A };
}
function H(A) {
  0 > gn || ((A.current = $u[gn]), ($u[gn] = null), gn--);
}
function U(A, e) {
  (gn++, ($u[gn] = A.current), (A.current = e));
}
function Tn(A, e) {
  var n = A.type.contextTypes;
  if (!n) return Me;
  var t = A.stateNode;
  if (t && t.__reactInternalMemoizedUnmaskedChildContext === e) return t.__reactInternalMemoizedMaskedChildContext;
  var r = {},
    l;
  for (l in n) r[l] = e[l];
  return (t && ((A = A.stateNode), (A.__reactInternalMemoizedUnmaskedChildContext = e), (A.__reactInternalMemoizedMaskedChildContext = r)), r);
}
function zA(A) {
  return ((A = A.childContextTypes), A !== null && A !== void 0);
}
function el() {
  (H(EA), H(sA));
}
function Za(A, e, n) {
  if (sA.current !== Me) throw Error(E(168));
  (U(sA, e), U(EA, n));
}
function pc(A, e, n) {
  var t = A.stateNode;
  if (((e = e.childContextTypes), typeof t.getChildContext !== "function")) return n;
  t = t.getChildContext();
  for (var r in t) if (!(r in e)) throw Error(E(108, mv(A) || "Unknown", r));
  return q({}, n, t);
}
function nl(A) {
  return ((A = ((A = A.stateNode) && A.__reactInternalMemoizedMergedChildContext) || Me), (be = sA.current), U(sA, A), U(EA, EA.current), !0);
}
function Oa(A, e, n) {
  var t = A.stateNode;
  if (!t) throw Error(E(169));
  (n ? ((A = pc(A, e, be)), (t.__reactInternalMemoizedMergedChildContext = A), H(EA), H(sA), U(sA, A)) : H(EA), U(EA, n));
}
function vc(A) {
  ne === null ? (ne = [A]) : ne.push(A);
}
function Q0(A) {
  ((Nl = !0), vc(A));
}
function Fe() {
  if (!yu && ne !== null) {
    yu = !0;
    var A = 0,
      e = B;
    try {
      var n = ne;
      for (B = 1; A < n.length; A++) {
        var t = n[A];
        do t = t(!0);
        while (t !== null);
      }
      ((ne = null), (Nl = !1));
    } catch (r) {
      throw (ne !== null && (ne = ne.slice(A + 1)), Uf(So, Fe), r);
    } finally {
      ((B = e), (yu = !1));
    }
  }
  return null;
}
function Oe(A, e) {
  ((wn[Nn++] = rl), (wn[Nn++] = tl), (tl = A), (rl = e));
}
function yc(A, e, n) {
  ((XA[TA++] = te), (XA[TA++] = re), (XA[TA++] = _e), (_e = A));
  var t = te;
  A = re;
  var r = 32 - OA(t) - 1;
  ((t &= ~(1 << r)), (n += 1));
  var l = 32 - OA(e) + r;
  if (30 < l) {
    var u = r - (r % 5);
    ((l = (t & ((1 << u) - 1)).toString(32)), (t >>= u), (r -= u), (te = (1 << (32 - OA(e) + r)) | (n << r) | t), (re = l + A));
  } else ((te = (1 << l) | (n << r) | t), (re = A));
}
function Yo(A) {
  A.return !== null && (Oe(A, 1), yc(A, 1, 0));
}
function Fo(A) {
  for (; A === tl;) ((tl = wn[--Nn]), (wn[Nn] = null), (rl = wn[--Nn]), (wn[Nn] = null));
  for (; A === _e;) ((_e = XA[--TA]), (XA[TA] = null), (re = XA[--TA]), (XA[TA] = null), (te = XA[--TA]), (XA[TA] = null));
}
function hc(A, e) {
  var n = QA(5, null, null, 0);
  ((n.elementType = "DELETED"), (n.stateNode = e), (n.return = A), (e = A.deletions), e === null ? ((A.deletions = [n]), (A.flags |= 16)) : e.push(n));
}
function Ga(A, e) {
  switch (A.tag) {
    case 5:
      var n = A.type;
      return ((e = e.nodeType !== 1 || n.toLowerCase() !== e.nodeName.toLowerCase() ? null : e), e !== null ? ((A.stateNode = e), (SA = A), (CA = De(e.firstChild)), !0) : !1);
    case 6:
      return ((e = A.pendingProps === "" || e.nodeType !== 3 ? null : e), e !== null ? ((A.stateNode = e), (SA = A), (CA = null), !0) : !1);
    case 13:
      return ((e = e.nodeType !== 8 ? null : e), e !== null ? ((n = _e !== null ? { id: te, overflow: re } : null), (A.memoizedState = { dehydrated: e, treeContext: n, retryLane: 1073741824 }), (n = QA(18, null, null, 0)), (n.stateNode = e), (n.return = A), (A.child = n), (SA = A), (CA = null), !0) : !1);
    default:
      return !1;
  }
}
function Ao(A) {
  return (A.mode & 1) !== 0 && (A.flags & 128) === 0;
}
function eo(A) {
  if (Z) {
    var e = CA;
    if (e) {
      var n = e;
      if (!Ga(A, e)) {
        if (Ao(A)) throw Error(E(418));
        e = De(n.nextSibling);
        var t = SA;
        e && Ga(A, e) ? hc(t, n) : ((A.flags = (A.flags & -4097) | 2), (Z = !1), (SA = A));
      }
    } else {
      if (Ao(A)) throw Error(E(418));
      ((A.flags = (A.flags & -4097) | 2), (Z = !1), (SA = A));
    }
  }
}
function Ia(A) {
  for (A = A.return; A !== null && A.tag !== 5 && A.tag !== 3 && A.tag !== 13;) A = A.return;
  SA = A;
}
function Lr(A) {
  if (A !== SA) return !1;
  if (!Z) return (Ia(A), (Z = !0), !1);
  var e;
  if (((e = A.tag !== 3) && !(e = A.tag !== 5) && ((e = A.type), (e = e !== "head" && e !== "body" && !ju(A.type, A.memoizedProps))), e && (e = CA))) {
    if (Ao(A)) throw (mc(), Error(E(418)));
    for (; e;) (hc(A, e), (e = De(e.nextSibling)));
  }
  if ((Ia(A), A.tag === 13)) {
    if (((A = A.memoizedState), (A = A !== null ? A.dehydrated : null), !A)) throw Error(E(317));
    A: {
      A = A.nextSibling;
      for (e = 0; A;) {
        if (A.nodeType === 8) {
          var n = A.data;
          if (n === "/$") {
            if (e === 0) {
              CA = De(A.nextSibling);
              break A;
            }
            e--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || e++;
        }
        A = A.nextSibling;
      }
      CA = null;
    }
  } else CA = SA ? De(A.stateNode.nextSibling) : null;
  return !0;
}
function mc() {
  for (var A = CA; A;) A = De(A.nextSibling);
}
function Qn() {
  ((CA = SA = null), (Z = !1));
}
function Ko(A) {
  ZA === null ? (ZA = [A]) : ZA.push(A);
}
function lt(A, e, n) {
  if (((A = n.ref), A !== null && typeof A !== "function" && typeof A !== "object")) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(E(309));
        var t = n.stateNode;
      }
      if (!t) throw Error(E(147, A));
      var r = t,
        l = "" + A;
      if (e !== null && e.ref !== null && typeof e.ref === "function" && e.ref._stringRef === l) return e.ref;
      return (
        (e = function (u) {
          var o = r.refs;
          u === null ? delete o[l] : (o[l] = u);
        }),
        (e._stringRef = l),
        e
      );
    }
    if (typeof A !== "string") throw Error(E(284));
    if (!n._owner) throw Error(E(290, A));
  }
  return A;
}
function Xr(A, e) {
  throw ((A = Object.prototype.toString.call(e)), Error(E(31, A === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : A)));
}
function xa(A) {
  var e = A._init;
  return e(A._payload);
}
function gc(A) {
  function e(d, f) {
    if (A) {
      var p = d.deletions;
      p === null ? ((d.deletions = [f]), (d.flags |= 16)) : p.push(f);
    }
  }
  function n(d, f) {
    if (!A) return null;
    for (; f !== null;) (e(d, f), (f = f.sibling));
    return null;
  }
  function t(d, f) {
    for (d = new Map(); f !== null;) (f.key !== null ? d.set(f.key, f) : d.set(f.index, f), (f = f.sibling));
    return d;
  }
  function r(d, f) {
    return ((d = Te(d, f)), (d.index = 0), (d.sibling = null), d);
  }
  function l(d, f, p) {
    if (((d.index = p), !A)) return ((d.flags |= 1048576), f);
    if (((p = d.alternate), p !== null)) return ((p = p.index), p < f ? ((d.flags |= 2), f) : p);
    return ((d.flags |= 2), f);
  }
  function u(d) {
    return (A && d.alternate === null && (d.flags |= 2), d);
  }
  function o(d, f, p, N) {
    if (f === null || f.tag !== 6) return ((f = zu(p, d.mode, N)), (f.return = d), f);
    return ((f = r(f, p)), (f.return = d), f);
  }
  function a(d, f, p, N) {
    var D = p.type;
    if (D === pn) return m(d, f, p.props.children, N, p.key);
    if (f !== null && (f.elementType === D || (typeof D === "object" && D !== null && D.$$typeof === ge && xa(D) === f.type))) return ((N = r(f, p.props)), (N.ref = lt(d, f, p)), (N.return = d), N);
    return ((N = Gr(p.type, p.key, p.props, null, d.mode, N)), (N.ref = lt(d, f, p)), (N.return = d), N);
  }
  function s(d, f, p, N) {
    if (f === null || f.tag !== 4 || f.stateNode.containerInfo !== p.containerInfo || f.stateNode.implementation !== p.implementation) return ((f = Pu(p, d.mode, N)), (f.return = d), f);
    return ((f = r(f, p.children || [])), (f.return = d), f);
  }
  function m(d, f, p, N, D) {
    if (f === null || f.tag !== 7) return ((f = je(p, d.mode, N, D)), (f.return = d), f);
    return ((f = r(f, p)), (f.return = d), f);
  }
  function g(d, f, p) {
    if ((typeof f === "string" && f !== "") || typeof f === "number") return ((f = zu("" + f, d.mode, p)), (f.return = d), f);
    if (typeof f === "object" && f !== null) {
      switch (f.$$typeof) {
        case wr:
          return ((p = Gr(f.type, f.key, f.props, null, d.mode, p)), (p.ref = lt(d, null, f)), (p.return = d), p);
        case dn:
          return ((f = Pu(f, d.mode, p)), (f.return = d), f);
        case ge:
          var N = f._init;
          return g(d, N(f._payload), p);
      }
      if (at(f) || et(f)) return ((f = je(f, d.mode, p, null)), (f.return = d), f);
      Xr(d, f);
    }
    return null;
  }
  function v(d, f, p, N) {
    var D = f !== null ? f.key : null;
    if ((typeof p === "string" && p !== "") || typeof p === "number") return D !== null ? null : o(d, f, "" + p, N);
    if (typeof p === "object" && p !== null) {
      switch (p.$$typeof) {
        case wr:
          return p.key === D ? a(d, f, p, N) : null;
        case dn:
          return p.key === D ? s(d, f, p, N) : null;
        case ge:
          return ((D = p._init), v(d, f, D(p._payload), N));
      }
      if (at(p) || et(p)) return D !== null ? null : m(d, f, p, N, null);
      Xr(d, p);
    }
    return null;
  }
  function z(d, f, p, N, D) {
    if ((typeof N === "string" && N !== "") || typeof N === "number") return ((d = d.get(p) || null), o(f, d, "" + N, D));
    if (typeof N === "object" && N !== null) {
      switch (N.$$typeof) {
        case wr:
          return ((d = d.get(N.key === null ? p : N.key) || null), a(f, d, N, D));
        case dn:
          return ((d = d.get(N.key === null ? p : N.key) || null), s(f, d, N, D));
        case ge:
          var W = N._init;
          return z(d, f, p, W(N._payload), D);
      }
      if (at(N) || et(N)) return ((d = d.get(p) || null), m(f, d, N, D, null));
      Xr(f, N);
    }
    return null;
  }
  function w(d, f, p, N) {
    for (var D = null, W = null, T = f, L = (f = 0), G = null; T !== null && L < p.length; L++) {
      T.index > L ? ((G = T), (T = null)) : (G = T.sibling);
      var Q = v(d, T, p[L], N);
      if (Q === null) {
        T === null && (T = G);
        break;
      }
      (A && T && Q.alternate === null && e(d, T), (f = l(Q, f, L)), W === null ? (D = Q) : (W.sibling = Q), (W = Q), (T = G));
    }
    if (L === p.length) return (n(d, T), Z && Oe(d, L), D);
    if (T === null) {
      for (; L < p.length; L++) ((T = g(d, p[L], N)), T !== null && ((f = l(T, f, L)), W === null ? (D = T) : (W.sibling = T), (W = T)));
      return (Z && Oe(d, L), D);
    }
    for (T = t(d, T); L < p.length; L++) ((G = z(T, d, L, p[L], N)), G !== null && (A && G.alternate !== null && T.delete(G.key === null ? L : G.key), (f = l(G, f, L)), W === null ? (D = G) : (W.sibling = G), (W = G)));
    return (
      A &&
        T.forEach(function (WA) {
          return e(d, WA);
        }),
      Z && Oe(d, L),
      D
    );
  }
  function P(d, f, p, N) {
    var D = et(p);
    if (typeof D !== "function") throw Error(E(150));
    if (((p = D.call(p)), p == null)) throw Error(E(151));
    for (var W = (D = null), T = f, L = (f = 0), G = null, Q = p.next(); T !== null && !Q.done; L++, Q = p.next()) {
      T.index > L ? ((G = T), (T = null)) : (G = T.sibling);
      var WA = v(d, T, Q.value, N);
      if (WA === null) {
        T === null && (T = G);
        break;
      }
      (A && T && WA.alternate === null && e(d, T), (f = l(WA, f, L)), W === null ? (D = WA) : (W.sibling = WA), (W = WA), (T = G));
    }
    if (Q.done) return (n(d, T), Z && Oe(d, L), D);
    if (T === null) {
      for (; !Q.done; L++, Q = p.next()) ((Q = g(d, Q.value, N)), Q !== null && ((f = l(Q, f, L)), W === null ? (D = Q) : (W.sibling = Q), (W = Q)));
      return (Z && Oe(d, L), D);
    }
    for (T = t(d, T); !Q.done; L++, Q = p.next()) ((Q = z(T, d, L, Q.value, N)), Q !== null && (A && Q.alternate !== null && T.delete(Q.key === null ? L : Q.key), (f = l(Q, f, L)), W === null ? (D = Q) : (W.sibling = Q), (W = Q)));
    return (
      A &&
        T.forEach(function (qt) {
          return e(d, qt);
        }),
      Z && Oe(d, L),
      D
    );
  }
  function R(d, f, p, N) {
    if ((typeof p === "object" && p !== null && p.type === pn && p.key === null && (p = p.props.children), typeof p === "object" && p !== null)) {
      switch (p.$$typeof) {
        case wr:
          A: {
            for (var D = p.key, W = f; W !== null;) {
              if (W.key === D) {
                if (((D = p.type), D === pn)) {
                  if (W.tag === 7) {
                    (n(d, W.sibling), (f = r(W, p.props.children)), (f.return = d), (d = f));
                    break A;
                  }
                } else if (W.elementType === D || (typeof D === "object" && D !== null && D.$$typeof === ge && xa(D) === W.type)) {
                  (n(d, W.sibling), (f = r(W, p.props)), (f.ref = lt(d, W, p)), (f.return = d), (d = f));
                  break A;
                }
                n(d, W);
                break;
              } else e(d, W);
              W = W.sibling;
            }
            p.type === pn ? ((f = je(p.props.children, d.mode, N, p.key)), (f.return = d), (d = f)) : ((N = Gr(p.type, p.key, p.props, null, d.mode, N)), (N.ref = lt(d, f, p)), (N.return = d), (d = N));
          }
          return u(d);
        case dn:
          A: {
            for (W = p.key; f !== null;) {
              if (f.key === W)
                if (f.tag === 4 && f.stateNode.containerInfo === p.containerInfo && f.stateNode.implementation === p.implementation) {
                  (n(d, f.sibling), (f = r(f, p.children || [])), (f.return = d), (d = f));
                  break A;
                } else {
                  n(d, f);
                  break;
                }
              else e(d, f);
              f = f.sibling;
            }
            ((f = Pu(p, d.mode, N)), (f.return = d), (d = f));
          }
          return u(d);
        case ge:
          return ((W = p._init), R(d, f, W(p._payload), N));
      }
      if (at(p)) return w(d, f, p, N);
      if (et(p)) return P(d, f, p, N);
      Xr(d, p);
    }
    return (typeof p === "string" && p !== "") || typeof p === "number" ? ((p = "" + p), f !== null && f.tag === 6 ? (n(d, f.sibling), (f = r(f, p)), (f.return = d), (d = f)) : (n(d, f), (f = zu(p, d.mode, N)), (f.return = d), (d = f)), u(d)) : n(d, f);
  }
  return R;
}
function Uo() {
  Bo = En = ul = null;
}
function Vo(A) {
  var e = ll.current;
  (H(ll), (A._currentValue = e));
}
function no(A, e, n) {
  for (; A !== null;) {
    var t = A.alternate;
    if (((A.childLanes & e) !== e ? ((A.childLanes |= e), t !== null && (t.childLanes |= e)) : t !== null && (t.childLanes & e) !== e && (t.childLanes |= e), A === n)) break;
    A = A.return;
  }
}
function Wn(A, e) {
  ((ul = A), (Bo = En = null), (A = A.dependencies), A !== null && A.firstContext !== null && ((A.lanes & e) !== 0 && (NA = !0), (A.firstContext = null)));
}
function RA(A) {
  var e = A._currentValue;
  if (Bo !== A)
    if (((A = { context: A, memoizedValue: e, next: null }), En === null)) {
      if (ul === null) throw Error(E(308));
      ((En = A), (ul.dependencies = { lanes: 0, firstContext: A }));
    } else En = En.next = A;
  return e;
}
function Ho(A) {
  xe === null ? (xe = [A]) : xe.push(A);
}
function Nc(A, e, n, t) {
  var r = e.interleaved;
  return (r === null ? ((n.next = n), Ho(e)) : ((n.next = r.next), (r.next = n)), (e.interleaved = n), ie(A, t));
}
function ie(A, e) {
  A.lanes |= e;
  var n = A.alternate;
  (n !== null && (n.lanes |= e), (n = A));
  for (A = A.return; A !== null;) ((A.childLanes |= e), (n = A.alternate), n !== null && (n.childLanes |= e), (n = A), (A = A.return));
  return n.tag === 3 ? n.stateNode : null;
}
function Zo(A) {
  A.updateQueue = { baseState: A.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Ec(A, e) {
  ((A = A.updateQueue), e.updateQueue === A && (e.updateQueue = { baseState: A.baseState, firstBaseUpdate: A.firstBaseUpdate, lastBaseUpdate: A.lastBaseUpdate, shared: A.shared, effects: A.effects }));
}
function le(A, e) {
  return { eventTime: A, lane: e, tag: 0, payload: null, callback: null, next: null };
}
function We(A, e, n) {
  var t = A.updateQueue;
  if (t === null) return null;
  if (((t = t.shared), (Y & 2) !== 0)) {
    var r = t.pending;
    return (r === null ? (e.next = e) : ((e.next = r.next), (r.next = e)), (t.pending = e), ie(A, n));
  }
  return ((r = t.interleaved), r === null ? ((e.next = e), Ho(t)) : ((e.next = r.next), (r.next = e)), (t.interleaved = e), ie(A, n));
}
function Br(A, e, n) {
  if (((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194240) !== 0))) {
    var t = e.lanes;
    ((t &= A.pendingLanes), (n |= t), (e.lanes = n), Do(A, n));
  }
}
function qa(A, e) {
  var { updateQueue: n, alternate: t } = A;
  if (t !== null && ((t = t.updateQueue), n === t)) {
    var r = null,
      l = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        (l === null ? (r = l = u) : (l = l.next = u), (n = n.next));
      } while (n !== null);
      l === null ? (r = l = e) : (l = l.next = e);
    } else r = l = e;
    ((n = { baseState: t.baseState, firstBaseUpdate: r, lastBaseUpdate: l, shared: t.shared, effects: t.effects }), (A.updateQueue = n));
    return;
  }
  ((A = n.lastBaseUpdate), A === null ? (n.firstBaseUpdate = e) : (A.next = e), (n.lastBaseUpdate = e));
}
function ol(A, e, n, t) {
  var r = A.updateQueue;
  we = !1;
  var { firstBaseUpdate: l, lastBaseUpdate: u } = r,
    o = r.shared.pending;
  if (o !== null) {
    r.shared.pending = null;
    var a = o,
      s = a.next;
    ((a.next = null), u === null ? (l = s) : (u.next = s), (u = a));
    var m = A.alternate;
    m !== null && ((m = m.updateQueue), (o = m.lastBaseUpdate), o !== u && (o === null ? (m.firstBaseUpdate = s) : (o.next = s), (m.lastBaseUpdate = a)));
  }
  if (l !== null) {
    var g = r.baseState;
    ((u = 0), (m = s = a = null), (o = l));
    do {
      var { lane: v, eventTime: z } = o;
      if ((t & v) === v) {
        m !== null && (m = m.next = { eventTime: z, lane: 0, tag: o.tag, payload: o.payload, callback: o.callback, next: null });
        A: {
          var w = A,
            P = o;
          switch (((v = e), (z = n), P.tag)) {
            case 1:
              if (((w = P.payload), typeof w === "function")) {
                g = w.call(z, g, v);
                break A;
              }
              g = w;
              break A;
            case 3:
              w.flags = (w.flags & -65537) | 128;
            case 0:
              if (((w = P.payload), (v = typeof w === "function" ? w.call(z, g, v) : w), v === null || v === void 0)) break A;
              g = q({}, g, v);
              break A;
            case 2:
              we = !0;
          }
        }
        o.callback !== null && o.lane !== 0 && ((A.flags |= 64), (v = r.effects), v === null ? (r.effects = [o]) : v.push(o));
      } else ((z = { eventTime: z, lane: v, tag: o.tag, payload: o.payload, callback: o.callback, next: null }), m === null ? ((s = m = z), (a = g)) : (m = m.next = z), (u |= v));
      if (((o = o.next), o === null))
        if (((o = r.shared.pending), o === null)) break;
        else ((v = o), (o = v.next), (v.next = null), (r.lastBaseUpdate = v), (r.shared.pending = null));
    } while (1);
    if ((m === null && (a = g), (r.baseState = a), (r.firstBaseUpdate = s), (r.lastBaseUpdate = m), (e = r.shared.interleaved), e !== null)) {
      r = e;
      do ((u |= r.lane), (r = r.next));
      while (r !== e);
    } else l === null && (r.shared.lanes = 0);
    ((An |= u), (A.lanes = u), (A.memoizedState = g));
  }
}
function Ja(A, e, n) {
  if (((A = e.effects), (e.effects = null), A !== null))
    for (e = 0; e < A.length; e++) {
      var t = A[e],
        r = t.callback;
      if (r !== null) {
        if (((t.callback = null), (t = n), typeof r !== "function")) throw Error(E(191, r));
        r.call(t);
      }
    }
}
function qe(A) {
  if (A === Gt) throw Error(E(174));
  return A;
}
function Oo(A, e) {
  switch ((U(Ft, e), U(Yt, A), U(Ae, Gt), (A = e.nodeType), A)) {
    case 9:
    case 11:
      e = (e = e.documentElement) ? e.namespaceURI : Mu(null, "");
      break;
    default:
      ((A = A === 8 ? e.parentNode : e), (e = A.namespaceURI || null), (A = A.tagName), (e = Mu(e, A)));
  }
  (H(Ae), U(Ae, e));
}
function Rn() {
  (H(Ae), H(Yt), H(Ft));
}
function zc(A) {
  qe(Ft.current);
  var e = qe(Ae.current),
    n = Mu(e, A.type);
  e !== n && (U(Yt, A), U(Ae, n));
}
function Go(A) {
  Yt.current === A && (H(Ae), H(Yt));
}
function il(A) {
  for (var e = A; e !== null;) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n !== null && ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")) return e;
    } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
      if ((e.flags & 128) !== 0) return e;
    } else if (e.child !== null) {
      ((e.child.return = e), (e = e.child));
      continue;
    }
    if (e === A) break;
    for (; e.sibling === null;) {
      if (e.return === null || e.return === A) return null;
      e = e.return;
    }
    ((e.sibling.return = e.return), (e = e.sibling));
  }
  return null;
}
function Io() {
  for (var A = 0; A < hu.length; A++) hu[A]._workInProgressVersionPrimary = null;
  hu.length = 0;
}
function aA() {
  throw Error(E(321));
}
function xo(A, e) {
  if (e === null) return !1;
  for (var n = 0; n < e.length && n < A.length; n++) if (!IA(A[n], e[n])) return !1;
  return !0;
}
function qo(A, e, n, t, r, l) {
  if ((($e = l), (x = e), (e.memoizedState = null), (e.updateQueue = null), (e.lanes = 0), (Ur.current = A === null || A.memoizedState === null ? B0 : U0), (A = n(t, r)), Nt)) {
    l = 0;
    do {
      if (((Nt = !1), (Kt = 0), 25 <= l)) throw Error(E(301));
      ((l += 1), (nA = $ = null), (e.updateQueue = null), (Ur.current = V0), (A = n(t, r)));
    } while (Nt);
  }
  if (((Ur.current = fl), (e = $ !== null && $.next !== null), ($e = 0), (nA = $ = x = null), (al = !1), e)) throw Error(E(300));
  return A;
}
function Jo() {
  var A = Kt !== 0;
  return ((Kt = 0), A);
}
function bA() {
  var A = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return (nA === null ? (x.memoizedState = nA = A) : (nA = nA.next = A), nA);
}
function YA() {
  if ($ === null) {
    var A = x.alternate;
    A = A !== null ? A.memoizedState : null;
  } else A = $.next;
  var e = nA === null ? x.memoizedState : nA.next;
  if (e !== null) ((nA = e), ($ = A));
  else {
    if (A === null) throw Error(E(310));
    (($ = A), (A = { memoizedState: $.memoizedState, baseState: $.baseState, baseQueue: $.baseQueue, queue: $.queue, next: null }), nA === null ? (x.memoizedState = nA = A) : (nA = nA.next = A));
  }
  return nA;
}
function Bt(A, e) {
  return typeof e === "function" ? e(A) : e;
}
function gu(A) {
  var e = YA(),
    n = e.queue;
  if (n === null) throw Error(E(311));
  n.lastRenderedReducer = A;
  var t = $,
    r = t.baseQueue,
    l = n.pending;
  if (l !== null) {
    if (r !== null) {
      var u = r.next;
      ((r.next = l.next), (l.next = u));
    }
    ((t.baseQueue = r = l), (n.pending = null));
  }
  if (r !== null) {
    ((l = r.next), (t = t.baseState));
    var o = (u = null),
      a = null,
      s = l;
    do {
      var m = s.lane;
      if (($e & m) === m) (a !== null && (a = a.next = { lane: 0, action: s.action, hasEagerState: s.hasEagerState, eagerState: s.eagerState, next: null }), (t = s.hasEagerState ? s.eagerState : A(t, s.action)));
      else {
        var g = { lane: m, action: s.action, hasEagerState: s.hasEagerState, eagerState: s.eagerState, next: null };
        (a === null ? ((o = a = g), (u = t)) : (a = a.next = g), (x.lanes |= m), (An |= m));
      }
      s = s.next;
    } while (s !== null && s !== l);
    (a === null ? (u = t) : (a.next = o), IA(t, e.memoizedState) || (NA = !0), (e.memoizedState = t), (e.baseState = u), (e.baseQueue = a), (n.lastRenderedState = t));
  }
  if (((A = n.interleaved), A !== null)) {
    r = A;
    do ((l = r.lane), (x.lanes |= l), (An |= l), (r = r.next));
    while (r !== A);
  } else r === null && (n.lanes = 0);
  return [e.memoizedState, n.dispatch];
}
function wu(A) {
  var e = YA(),
    n = e.queue;
  if (n === null) throw Error(E(311));
  n.lastRenderedReducer = A;
  var { dispatch: t, pending: r } = n,
    l = e.memoizedState;
  if (r !== null) {
    n.pending = null;
    var u = (r = r.next);
    do ((l = A(l, u.action)), (u = u.next));
    while (u !== r);
    (IA(l, e.memoizedState) || (NA = !0), (e.memoizedState = l), e.baseQueue === null && (e.baseState = l), (n.lastRenderedState = l));
  }
  return [l, t];
}
function Pc() {}
function kc(A, e) {
  var n = x,
    t = YA(),
    r = e(),
    l = !IA(t.memoizedState, r);
  if ((l && ((t.memoizedState = r), (NA = !0)), (t = t.queue), jo(Dc.bind(null, n, t, A), [A]), t.getSnapshot !== e || l || (nA !== null && nA.memoizedState.tag & 1))) {
    if (((n.flags |= 2048), Ut(9, Sc.bind(null, n, t, r, e), void 0, null), tA === null)) throw Error(E(349));
    ($e & 30) !== 0 || Cc(n, e, r);
  }
  return r;
}
function Cc(A, e, n) {
  ((A.flags |= 16384), (A = { getSnapshot: e, value: n }), (e = x.updateQueue), e === null ? ((e = { lastEffect: null, stores: null }), (x.updateQueue = e), (e.stores = [A])) : ((n = e.stores), n === null ? (e.stores = [A]) : n.push(A)));
}
function Sc(A, e, n, t) {
  ((e.value = n), (e.getSnapshot = t), Wc(e) && Lc(A));
}
function Dc(A, e, n) {
  return n(function () {
    Wc(e) && Lc(A);
  });
}
function Wc(A) {
  var e = A.getSnapshot;
  A = A.value;
  try {
    var n = e();
    return !IA(A, n);
  } catch (t) {
    return !0;
  }
}
function Lc(A) {
  var e = ie(A, 1);
  e !== null && GA(e, A, 1, -1);
}
function ja(A) {
  var e = bA();
  return (typeof A === "function" && (A = A()), (e.memoizedState = e.baseState = A), (A = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Bt, lastRenderedState: A }), (e.queue = A), (A = A.dispatch = K0.bind(null, x, A)), [e.memoizedState, A]);
}
function Ut(A, e, n, t) {
  return ((A = { tag: A, create: e, destroy: n, deps: t, next: null }), (e = x.updateQueue), e === null ? ((e = { lastEffect: null, stores: null }), (x.updateQueue = e), (e.lastEffect = A.next = A)) : ((n = e.lastEffect), n === null ? (e.lastEffect = A.next = A) : ((t = n.next), (n.next = A), (A.next = t), (e.lastEffect = A))), A);
}
function Xc() {
  return YA().memoizedState;
}
function Vr(A, e, n, t) {
  var r = bA();
  ((x.flags |= A), (r.memoizedState = Ut(1 | e, n, void 0, t === void 0 ? null : t)));
}
function El(A, e, n, t) {
  var r = YA();
  t = t === void 0 ? null : t;
  var l = void 0;
  if ($ !== null) {
    var u = $.memoizedState;
    if (((l = u.destroy), t !== null && xo(t, u.deps))) {
      r.memoizedState = Ut(e, n, l, t);
      return;
    }
  }
  ((x.flags |= A), (r.memoizedState = Ut(1 | e, n, l, t)));
}
function ba(A, e) {
  return Vr(8390656, 8, A, e);
}
function jo(A, e) {
  return El(2048, 8, A, e);
}
function Tc(A, e) {
  return El(4, 2, A, e);
}
function Qc(A, e) {
  return El(4, 4, A, e);
}
function Mc(A, e) {
  if (typeof e === "function")
    return (
      (A = A()),
      e(A),
      function () {
        e(null);
      }
    );
  if (e !== null && e !== void 0)
    return (
      (A = A()),
      (e.current = A),
      function () {
        e.current = null;
      }
    );
}
function Rc(A, e, n) {
  return ((n = n !== null && n !== void 0 ? n.concat([A]) : null), El(4, 4, Mc.bind(null, e, A), n));
}
function bo() {}
function Yc(A, e) {
  var n = YA();
  e = e === void 0 ? null : e;
  var t = n.memoizedState;
  if (t !== null && e !== null && xo(e, t[1])) return t[0];
  return ((n.memoizedState = [A, e]), A);
}
function Fc(A, e) {
  var n = YA();
  e = e === void 0 ? null : e;
  var t = n.memoizedState;
  if (t !== null && e !== null && xo(e, t[1])) return t[0];
  return ((A = A()), (n.memoizedState = [A, e]), A);
}
function Kc(A, e, n) {
  if (($e & 21) === 0) return (A.baseState && ((A.baseState = !1), (NA = !0)), (A.memoizedState = n));
  return (IA(n, e) || ((n = Zf()), (x.lanes |= n), (An |= n), (A.baseState = !0)), e);
}
function Y0(A, e) {
  var n = B;
  ((B = n !== 0 && 4 > n ? n : 4), A(!0));
  var t = mu.transition;
  mu.transition = {};
  try {
    (A(!1), e());
  } finally {
    ((B = n), (mu.transition = t));
  }
}
function Bc() {
  return YA().memoizedState;
}
function F0(A, e, n) {
  var t = Xe(A);
  if (((n = { lane: t, action: n, hasEagerState: !1, eagerState: null, next: null }), Uc(A))) Vc(e, n);
  else if (((n = Nc(A, e, n, t)), n !== null)) {
    var r = hA();
    (GA(n, A, t, r), Hc(n, e, t));
  }
}
function K0(A, e, n) {
  var t = Xe(A),
    r = { lane: t, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Uc(A)) Vc(e, r);
  else {
    var l = A.alternate;
    if (A.lanes === 0 && (l === null || l.lanes === 0) && ((l = e.lastRenderedReducer), l !== null))
      try {
        var u = e.lastRenderedState,
          o = l(u, n);
        if (((r.hasEagerState = !0), (r.eagerState = o), IA(o, u))) {
          var a = e.interleaved;
          (a === null ? ((r.next = r), Ho(e)) : ((r.next = a.next), (a.next = r)), (e.interleaved = r));
          return;
        }
      } catch (s) {
      } finally {
      }
    ((n = Nc(A, e, r, t)), n !== null && ((r = hA()), GA(n, A, t, r), Hc(n, e, t)));
  }
}
function Uc(A) {
  var e = A.alternate;
  return A === x || (e !== null && e === x);
}
function Vc(A, e) {
  Nt = al = !0;
  var n = A.pending;
  (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)), (A.pending = e));
}
function Hc(A, e, n) {
  if ((n & 4194240) !== 0) {
    var t = e.lanes;
    ((t &= A.pendingLanes), (n |= t), (e.lanes = n), Do(A, n));
  }
}
function VA(A, e) {
  if (A && A.defaultProps) {
    ((e = q({}, e)), (A = A.defaultProps));
    for (var n in A) e[n] === void 0 && (e[n] = A[n]);
    return e;
  }
  return e;
}
function to(A, e, n, t) {
  ((e = A.memoizedState), (n = n(t, e)), (n = n === null || n === void 0 ? e : q({}, e, n)), (A.memoizedState = n), A.lanes === 0 && (A.updateQueue.baseState = n));
}
function _a(A, e, n, t, r, l, u) {
  return ((A = A.stateNode), typeof A.shouldComponentUpdate === "function" ? A.shouldComponentUpdate(t, l, u) : e.prototype && e.prototype.isPureReactComponent ? !Tt(n, t) || !Tt(r, l) : !0);
}
function Zc(A, e, n) {
  var t = !1,
    r = Me,
    l = e.contextType;
  return (
    typeof l === "object" && l !== null ? (l = RA(l)) : ((r = zA(e) ? be : sA.current), (t = e.contextTypes), (l = (t = t !== null && t !== void 0) ? Tn(A, r) : Me)),
    (e = new e(n, l)),
    (A.memoizedState = e.state !== null && e.state !== void 0 ? e.state : null),
    (e.updater = zl),
    (A.stateNode = e),
    (e._reactInternals = A),
    t && ((A = A.stateNode), (A.__reactInternalMemoizedUnmaskedChildContext = r), (A.__reactInternalMemoizedMaskedChildContext = l)),
    e
  );
}
function $a(A, e, n, t) {
  ((A = e.state), typeof e.componentWillReceiveProps === "function" && e.componentWillReceiveProps(n, t), typeof e.UNSAFE_componentWillReceiveProps === "function" && e.UNSAFE_componentWillReceiveProps(n, t), e.state !== A && zl.enqueueReplaceState(e, e.state, null));
}
function ro(A, e, n, t) {
  var r = A.stateNode;
  ((r.props = n), (r.state = A.memoizedState), (r.refs = {}), Zo(A));
  var l = e.contextType;
  (typeof l === "object" && l !== null ? (r.context = RA(l)) : ((l = zA(e) ? be : sA.current), (r.context = Tn(A, l))),
    (r.state = A.memoizedState),
    (l = e.getDerivedStateFromProps),
    typeof l === "function" && (to(A, e, l, n), (r.state = A.memoizedState)),
    typeof e.getDerivedStateFromProps === "function" ||
      typeof r.getSnapshotBeforeUpdate === "function" ||
      (typeof r.UNSAFE_componentWillMount !== "function" && typeof r.componentWillMount !== "function") ||
      ((e = r.state), typeof r.componentWillMount === "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount === "function" && r.UNSAFE_componentWillMount(), e !== r.state && zl.enqueueReplaceState(r, r.state, null), ol(A, n, r, t), (r.state = A.memoizedState)),
    typeof r.componentDidMount === "function" && (A.flags |= 4194308));
}
function Yn(A, e) {
  try {
    var n = "",
      t = e;
    do ((n += hv(t)), (t = t.return));
    while (t);
    var r = n;
  } catch (l) {
    r = `Error generating stack: ` + l.message + `` + l.stack;
  }
  return { value: A, source: e, stack: r, digest: null };
}
function Nu(A, e, n) {
  return { value: A, source: null, stack: n != null ? n : null, digest: e != null ? e : null };
}
function lo(A, e) {
  try {
    console.error(e.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
function Oc(A, e, n) {
  ((n = le(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var t = e.value;
  return (
    (n.callback = function () {
      (sl || ((sl = !0), (yo = t)), lo(A, e));
    }),
    n
  );
}
function Gc(A, e, n) {
  ((n = le(-1, n)), (n.tag = 3));
  var t = A.type.getDerivedStateFromError;
  if (typeof t === "function") {
    var r = e.value;
    ((n.payload = function () {
      return t(r);
    }),
      (n.callback = function () {
        lo(A, e);
      }));
  }
  var l = A.stateNode;
  return (
    l !== null &&
      typeof l.componentDidCatch === "function" &&
      (n.callback = function () {
        (lo(A, e), typeof t !== "function" && (Le === null ? (Le = new Set([this])) : Le.add(this)));
        var u = e.stack;
        this.componentDidCatch(e.value, { componentStack: u !== null ? u : "" });
      }),
    n
  );
}
function Af(A, e, n) {
  var t = A.pingCache;
  if (t === null) {
    t = A.pingCache = new H0();
    var r = new Set();
    t.set(e, r);
  } else ((r = t.get(e)), r === void 0 && ((r = new Set()), t.set(e, r)));
  r.has(n) || (r.add(n), (A = n1.bind(null, A, e, n)), e.then(A, A));
}
function ef(A) {
  do {
    var e;
    if ((e = A.tag === 13)) ((e = A.memoizedState), (e = e !== null ? (e.dehydrated !== null ? !0 : !1) : !0));
    if (e) return A;
    A = A.return;
  } while (A !== null);
  return null;
}
function nf(A, e, n, t, r) {
  if ((A.mode & 1) === 0) return (A === e ? (A.flags |= 65536) : ((A.flags |= 128), (n.flags |= 131072), (n.flags &= -52805), n.tag === 1 && (n.alternate === null ? (n.tag = 17) : ((e = le(-1, 1)), (e.tag = 2), We(n, e, 1))), (n.lanes |= 1)), A);
  return ((A.flags |= 65536), (A.lanes = r), A);
}
function yA(A, e, n, t) {
  e.child = A === null ? wc(e, null, n, t) : Mn(e, A.child, n, t);
}
function tf(A, e, n, t, r) {
  n = n.render;
  var l = e.ref;
  if ((Wn(e, r), (t = qo(A, e, n, t, l, r)), (n = Jo()), A !== null && !NA)) return ((e.updateQueue = A.updateQueue), (e.flags &= -2053), (A.lanes &= ~r), ae(A, e, r));
  return (Z && n && Yo(e), (e.flags |= 1), yA(A, e, t, r), e.child);
}
function rf(A, e, n, t, r) {
  if (A === null) {
    var l = n.type;
    if (typeof l === "function" && !li(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0) return ((e.tag = 15), (e.type = l), Ic(A, e, l, t, r));
    return ((A = Gr(n.type, null, t, e, e.mode, r)), (A.ref = e.ref), (A.return = e), (e.child = A));
  }
  if (((l = A.child), (A.lanes & r) === 0)) {
    var u = l.memoizedProps;
    if (((n = n.compare), (n = n !== null ? n : Tt), n(u, t) && A.ref === e.ref)) return ae(A, e, r);
  }
  return ((e.flags |= 1), (A = Te(l, t)), (A.ref = e.ref), (A.return = e), (e.child = A));
}
function Ic(A, e, n, t, r) {
  if (A !== null) {
    var l = A.memoizedProps;
    if (Tt(l, t) && A.ref === e.ref)
      if (((NA = !1), (e.pendingProps = t = l), (A.lanes & r) !== 0)) (A.flags & 131072) !== 0 && (NA = !0);
      else return ((e.lanes = A.lanes), ae(A, e, r));
  }
  return uo(A, e, n, t, r);
}
function xc(A, e, n) {
  var t = e.pendingProps,
    r = t.children,
    l = A !== null ? A.memoizedState : null;
  if (t.mode === "hidden")
    if ((e.mode & 1) === 0) ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }), U(Pn, kA), (kA |= n));
    else {
      if ((n & 1073741824) === 0) return ((A = l !== null ? l.baseLanes | n : n), (e.lanes = e.childLanes = 1073741824), (e.memoizedState = { baseLanes: A, cachePool: null, transitions: null }), (e.updateQueue = null), U(Pn, kA), (kA |= A), null);
      ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }), (t = l !== null ? l.baseLanes : n), U(Pn, kA), (kA |= t));
    }
  else (l !== null ? ((t = l.baseLanes | n), (e.memoizedState = null)) : (t = n), U(Pn, kA), (kA |= t));
  return (yA(A, e, r, n), e.child);
}
function qc(A, e) {
  var n = e.ref;
  if ((A === null && n !== null) || (A !== null && A.ref !== n)) ((e.flags |= 512), (e.flags |= 2097152));
}
function uo(A, e, n, t, r) {
  var l = zA(n) ? be : sA.current;
  if (((l = Tn(e, l)), Wn(e, r), (n = qo(A, e, n, t, l, r)), (t = Jo()), A !== null && !NA)) return ((e.updateQueue = A.updateQueue), (e.flags &= -2053), (A.lanes &= ~r), ae(A, e, r));
  return (Z && t && Yo(e), (e.flags |= 1), yA(A, e, n, r), e.child);
}
function lf(A, e, n, t, r) {
  if (zA(n)) {
    var l = !0;
    nl(e);
  } else l = !1;
  if ((Wn(e, r), e.stateNode === null)) (Hr(A, e), Zc(e, n, t), ro(e, n, t, r), (t = !0));
  else if (A === null) {
    var { stateNode: u, memoizedProps: o } = e;
    u.props = o;
    var a = u.context,
      s = n.contextType;
    typeof s === "object" && s !== null ? (s = RA(s)) : ((s = zA(n) ? be : sA.current), (s = Tn(e, s)));
    var m = n.getDerivedStateFromProps,
      g = typeof m === "function" || typeof u.getSnapshotBeforeUpdate === "function";
    (g || (typeof u.UNSAFE_componentWillReceiveProps !== "function" && typeof u.componentWillReceiveProps !== "function") || ((o !== t || a !== s) && $a(e, u, t, s)), (we = !1));
    var v = e.memoizedState;
    ((u.state = v),
      ol(e, t, u, r),
      (a = e.memoizedState),
      o !== t || v !== a || EA.current || we
        ? (typeof m === "function" && (to(e, n, m, t), (a = e.memoizedState)),
          (o = we || _a(e, n, o, t, v, a, s))
            ? (g || (typeof u.UNSAFE_componentWillMount !== "function" && typeof u.componentWillMount !== "function") || (typeof u.componentWillMount === "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount === "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount === "function" && (e.flags |= 4194308))
            : (typeof u.componentDidMount === "function" && (e.flags |= 4194308), (e.memoizedProps = t), (e.memoizedState = a)),
          (u.props = t),
          (u.state = a),
          (u.context = s),
          (t = o))
        : (typeof u.componentDidMount === "function" && (e.flags |= 4194308), (t = !1)));
  } else {
    ((u = e.stateNode), Ec(A, e), (o = e.memoizedProps), (s = e.type === e.elementType ? o : VA(e.type, o)), (u.props = s), (g = e.pendingProps), (v = u.context), (a = n.contextType), typeof a === "object" && a !== null ? (a = RA(a)) : ((a = zA(n) ? be : sA.current), (a = Tn(e, a))));
    var z = n.getDerivedStateFromProps;
    ((m = typeof z === "function" || typeof u.getSnapshotBeforeUpdate === "function") || (typeof u.UNSAFE_componentWillReceiveProps !== "function" && typeof u.componentWillReceiveProps !== "function") || ((o !== g || v !== a) && $a(e, u, t, a)), (we = !1), (v = e.memoizedState), (u.state = v), ol(e, t, u, r));
    var w = e.memoizedState;
    o !== g || v !== w || EA.current || we
      ? (typeof z === "function" && (to(e, n, z, t), (w = e.memoizedState)),
        (s = we || _a(e, n, s, t, v, w, a) || !1)
          ? (m || (typeof u.UNSAFE_componentWillUpdate !== "function" && typeof u.componentWillUpdate !== "function") || (typeof u.componentWillUpdate === "function" && u.componentWillUpdate(t, w, a), typeof u.UNSAFE_componentWillUpdate === "function" && u.UNSAFE_componentWillUpdate(t, w, a)),
            typeof u.componentDidUpdate === "function" && (e.flags |= 4),
            typeof u.getSnapshotBeforeUpdate === "function" && (e.flags |= 1024))
          : (typeof u.componentDidUpdate !== "function" || (o === A.memoizedProps && v === A.memoizedState) || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate !== "function" || (o === A.memoizedProps && v === A.memoizedState) || (e.flags |= 1024), (e.memoizedProps = t), (e.memoizedState = w)),
        (u.props = t),
        (u.state = w),
        (u.context = a),
        (t = s))
      : (typeof u.componentDidUpdate !== "function" || (o === A.memoizedProps && v === A.memoizedState) || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate !== "function" || (o === A.memoizedProps && v === A.memoizedState) || (e.flags |= 1024), (t = !1));
  }
  return oo(A, e, n, t, l, r);
}
function oo(A, e, n, t, r, l) {
  qc(A, e);
  var u = (e.flags & 128) !== 0;
  if (!t && !u) return (r && Oa(e, n, !1), ae(A, e, l));
  ((t = e.stateNode), (Z0.current = e));
  var o = u && typeof n.getDerivedStateFromError !== "function" ? null : t.render();
  return ((e.flags |= 1), A !== null && u ? ((e.child = Mn(e, A.child, null, l)), (e.child = Mn(e, null, o, l))) : yA(A, e, o, l), (e.memoizedState = t.state), r && Oa(e, n, !0), e.child);
}
function Jc(A) {
  var e = A.stateNode;
  (e.pendingContext ? Za(A, e.pendingContext, e.pendingContext !== e.context) : e.context && Za(A, e.context, !1), Oo(A, e.containerInfo));
}
function uf(A, e, n, t, r) {
  return (Qn(), Ko(r), (e.flags |= 256), yA(A, e, n, t), e.child);
}
function ao(A) {
  return { baseLanes: A, cachePool: null, transitions: null };
}
function jc(A, e, n) {
  var t = e.pendingProps,
    r = I.current,
    l = !1,
    u = (e.flags & 128) !== 0,
    o;
  if (((o = u) || (o = A !== null && A.memoizedState === null ? !1 : (r & 2) !== 0), o)) ((l = !0), (e.flags &= -129));
  else if (A === null || A.memoizedState !== null) r |= 1;
  if ((U(I, r & 1), A === null)) {
    if ((eo(e), (A = e.memoizedState), A !== null && ((A = A.dehydrated), A !== null))) return ((e.mode & 1) === 0 ? (e.lanes = 1) : A.data === "$!" ? (e.lanes = 8) : (e.lanes = 1073741824), null);
    return ((u = t.children), (A = t.fallback), l ? ((t = e.mode), (l = e.child), (u = { mode: "hidden", children: u }), (t & 1) === 0 && l !== null ? ((l.childLanes = 0), (l.pendingProps = u)) : (l = Cl(u, t, 0, null)), (A = je(A, t, n, null)), (l.return = e), (A.return = e), (l.sibling = A), (e.child = l), (e.child.memoizedState = ao(n)), (e.memoizedState = io), A) : _o(e, u));
  }
  if (((r = A.memoizedState), r !== null && ((o = r.dehydrated), o !== null))) return O0(A, e, u, t, o, r, n);
  if (l) {
    ((l = t.fallback), (u = e.mode), (r = A.child), (o = r.sibling));
    var a = { mode: "hidden", children: t.children };
    return (
      (u & 1) === 0 && e.child !== r ? ((t = e.child), (t.childLanes = 0), (t.pendingProps = a), (e.deletions = null)) : ((t = Te(r, a)), (t.subtreeFlags = r.subtreeFlags & 14680064)),
      o !== null ? (l = Te(o, l)) : ((l = je(l, u, n, null)), (l.flags |= 2)),
      (l.return = e),
      (t.return = e),
      (t.sibling = l),
      (e.child = t),
      (t = l),
      (l = e.child),
      (u = A.child.memoizedState),
      (u = u === null ? ao(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }),
      (l.memoizedState = u),
      (l.childLanes = A.childLanes & ~n),
      (e.memoizedState = io),
      t
    );
  }
  return ((l = A.child), (A = l.sibling), (t = Te(l, { mode: "visible", children: t.children })), (e.mode & 1) === 0 && (t.lanes = n), (t.return = e), (t.sibling = null), A !== null && ((n = e.deletions), n === null ? ((e.deletions = [A]), (e.flags |= 16)) : n.push(A)), (e.child = t), (e.memoizedState = null), t);
}
function _o(A, e) {
  return ((e = Cl({ mode: "visible", children: e }, A.mode, 0, null)), (e.return = A), (A.child = e));
}
function Tr(A, e, n, t) {
  return (t !== null && Ko(t), Mn(e, A.child, null, n), (A = _o(e, e.pendingProps.children)), (A.flags |= 2), (e.memoizedState = null), A);
}
function O0(A, e, n, t, r, l, u) {
  if (n) {
    if (e.flags & 256) return ((e.flags &= -257), (t = Nu(Error(E(422)))), Tr(A, e, u, t));
    if (e.memoizedState !== null) return ((e.child = A.child), (e.flags |= 128), null);
    return ((l = t.fallback), (r = e.mode), (t = Cl({ mode: "visible", children: t.children }, r, 0, null)), (l = je(l, r, u, null)), (l.flags |= 2), (t.return = e), (l.return = e), (t.sibling = l), (e.child = t), (e.mode & 1) !== 0 && Mn(e, A.child, null, u), (e.child.memoizedState = ao(u)), (e.memoizedState = io), l);
  }
  if ((e.mode & 1) === 0) return Tr(A, e, u, null);
  if (r.data === "$!") {
    if (((t = r.nextSibling && r.nextSibling.dataset), t)) var o = t.dgst;
    return ((t = o), (l = Error(E(419))), (t = Nu(l, t, void 0)), Tr(A, e, u, t));
  }
  if (((o = (u & A.childLanes) !== 0), NA || o)) {
    if (((t = tA), t !== null)) {
      switch (u & -u) {
        case 4:
          r = 2;
          break;
        case 16:
          r = 8;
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
          r = 32;
          break;
        case 536870912:
          r = 268435456;
          break;
        default:
          r = 0;
      }
      ((r = (r & (t.suspendedLanes | u)) !== 0 ? 0 : r), r !== 0 && r !== l.retryLane && ((l.retryLane = r), ie(A, r), GA(t, A, r, -1)));
    }
    return (ri(), (t = Nu(Error(E(421)))), Tr(A, e, u, t));
  }
  if (r.data === "$?") return ((e.flags |= 128), (e.child = A.child), (e = t1.bind(null, A)), (r._reactRetry = e), null);
  return ((A = l.treeContext), (CA = De(r.nextSibling)), (SA = e), (Z = !0), (ZA = null), A !== null && ((XA[TA++] = te), (XA[TA++] = re), (XA[TA++] = _e), (te = A.id), (re = A.overflow), (_e = e)), (e = _o(e, t.children)), (e.flags |= 4096), e);
}
function of(A, e, n) {
  A.lanes |= e;
  var t = A.alternate;
  (t !== null && (t.lanes |= e), no(A.return, e, n));
}
function Eu(A, e, n, t, r) {
  var l = A.memoizedState;
  l === null ? (A.memoizedState = { isBackwards: e, rendering: null, renderingStartTime: 0, last: t, tail: n, tailMode: r }) : ((l.isBackwards = e), (l.rendering = null), (l.renderingStartTime = 0), (l.last = t), (l.tail = n), (l.tailMode = r));
}
function bc(A, e, n) {
  var t = e.pendingProps,
    r = t.revealOrder,
    l = t.tail;
  if ((yA(A, e, t.children, n), (t = I.current), (t & 2) !== 0)) ((t = (t & 1) | 2), (e.flags |= 128));
  else {
    if (A !== null && (A.flags & 128) !== 0)
      A: for (A = e.child; A !== null;) {
        if (A.tag === 13) A.memoizedState !== null && of(A, n, e);
        else if (A.tag === 19) of(A, n, e);
        else if (A.child !== null) {
          ((A.child.return = A), (A = A.child));
          continue;
        }
        if (A === e) break A;
        for (; A.sibling === null;) {
          if (A.return === null || A.return === e) break A;
          A = A.return;
        }
        ((A.sibling.return = A.return), (A = A.sibling));
      }
    t &= 1;
  }
  if ((U(I, t), (e.mode & 1) === 0)) e.memoizedState = null;
  else
    switch (r) {
      case "forwards":
        n = e.child;
        for (r = null; n !== null;) ((A = n.alternate), A !== null && il(A) === null && (r = n), (n = n.sibling));
        ((n = r), n === null ? ((r = e.child), (e.child = null)) : ((r = n.sibling), (n.sibling = null)), Eu(e, !1, r, n, l));
        break;
      case "backwards":
        ((n = null), (r = e.child));
        for (e.child = null; r !== null;) {
          if (((A = r.alternate), A !== null && il(A) === null)) {
            e.child = r;
            break;
          }
          ((A = r.sibling), (r.sibling = n), (n = r), (r = A));
        }
        Eu(e, !0, n, null, l);
        break;
      case "together":
        Eu(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
  return e.child;
}
function Hr(A, e) {
  (e.mode & 1) === 0 && A !== null && ((A.alternate = null), (e.alternate = null), (e.flags |= 2));
}
function ae(A, e, n) {
  if ((A !== null && (e.dependencies = A.dependencies), (An |= e.lanes), (n & e.childLanes) === 0)) return null;
  if (A !== null && e.child !== A.child) throw Error(E(153));
  if (e.child !== null) {
    ((A = e.child), (n = Te(A, A.pendingProps)), (e.child = n));
    for (n.return = e; A.sibling !== null;) ((A = A.sibling), (n = n.sibling = Te(A, A.pendingProps)), (n.return = e));
    n.sibling = null;
  }
  return e.child;
}
function G0(A, e, n) {
  switch (e.tag) {
    case 3:
      (Jc(e), Qn());
      break;
    case 5:
      zc(e);
      break;
    case 1:
      zA(e.type) && nl(e);
      break;
    case 4:
      Oo(e, e.stateNode.containerInfo);
      break;
    case 10:
      var t = e.type._context,
        r = e.memoizedProps.value;
      (U(ll, t._currentValue), (t._currentValue = r));
      break;
    case 13:
      if (((t = e.memoizedState), t !== null)) {
        if (t.dehydrated !== null) return (U(I, I.current & 1), (e.flags |= 128), null);
        if ((n & e.child.childLanes) !== 0) return jc(A, e, n);
        return (U(I, I.current & 1), (A = ae(A, e, n)), A !== null ? A.sibling : null);
      }
      U(I, I.current & 1);
      break;
    case 19:
      if (((t = (n & e.childLanes) !== 0), (A.flags & 128) !== 0)) {
        if (t) return bc(A, e, n);
        e.flags |= 128;
      }
      if (((r = e.memoizedState), r !== null && ((r.rendering = null), (r.tail = null), (r.lastEffect = null)), U(I, I.current), t)) break;
      else return null;
    case 22:
    case 23:
      return ((e.lanes = 0), xc(A, e, n));
  }
  return ae(A, e, n);
}
function ut(A, e) {
  if (!Z)
    switch (A.tailMode) {
      case "hidden":
        e = A.tail;
        for (var n = null; e !== null;) (e.alternate !== null && (n = e), (e = e.sibling));
        n === null ? (A.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = A.tail;
        for (var t = null; n !== null;) (n.alternate !== null && (t = n), (n = n.sibling));
        t === null ? (e || A.tail === null ? (A.tail = null) : (A.tail.sibling = null)) : (t.sibling = null);
    }
}
function fA(A) {
  var e = A.alternate !== null && A.alternate.child === A.child,
    n = 0,
    t = 0;
  if (e) for (var r = A.child; r !== null;) ((n |= r.lanes | r.childLanes), (t |= r.subtreeFlags & 14680064), (t |= r.flags & 14680064), (r.return = A), (r = r.sibling));
  else for (r = A.child; r !== null;) ((n |= r.lanes | r.childLanes), (t |= r.subtreeFlags), (t |= r.flags), (r.return = A), (r = r.sibling));
  return ((A.subtreeFlags |= t), (A.childLanes = n), e);
}
function I0(A, e, n) {
  var t = e.pendingProps;
  switch ((Fo(e), e.tag)) {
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
      return (fA(e), null);
    case 1:
      return (zA(e.type) && el(), fA(e), null);
    case 3:
      if (((t = e.stateNode), Rn(), H(EA), H(sA), Io(), t.pendingContext && ((t.context = t.pendingContext), (t.pendingContext = null)), A === null || A.child === null)) Lr(e) ? (e.flags |= 4) : A === null || (A.memoizedState.isDehydrated && (e.flags & 256) === 0) || ((e.flags |= 1024), ZA !== null && (go(ZA), (ZA = null)));
      return (fo(A, e), fA(e), null);
    case 5:
      Go(e);
      var r = qe(Ft.current);
      if (((n = e.type), A !== null && e.stateNode != null)) ($c(A, e, n, t, r), A.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152)));
      else {
        if (!t) {
          if (e.stateNode === null) throw Error(E(166));
          return (fA(e), null);
        }
        if (((A = qe(Ae.current)), Lr(e))) {
          ((t = e.stateNode), (n = e.type));
          var l = e.memoizedProps;
          switch (((t[_A] = e), (t[Rt] = l), (A = (e.mode & 1) !== 0), n)) {
            case "dialog":
              (V("cancel", t), V("close", t));
              break;
            case "iframe":
            case "object":
            case "embed":
              V("load", t);
              break;
            case "video":
            case "audio":
              for (r = 0; r < vt.length; r++) V(vt[r], t);
              break;
            case "source":
              V("error", t);
              break;
            case "img":
            case "image":
            case "link":
              (V("error", t), V("load", t));
              break;
            case "details":
              V("toggle", t);
              break;
            case "input":
              (ha(t, l), V("invalid", t));
              break;
            case "select":
              ((t._wrapperState = { wasMultiple: !!l.multiple }), V("invalid", t));
              break;
            case "textarea":
              (ga(t, l), V("invalid", t));
          }
          (Ru(n, l), (r = null));
          for (var u in l)
            if (l.hasOwnProperty(u)) {
              var o = l[u];
              u === "children" ? (typeof o === "string" ? t.textContent !== o && (l.suppressHydrationWarning !== !0 && Wr(t.textContent, o, A), (r = ["children", o])) : typeof o === "number" && t.textContent !== "" + o && (l.suppressHydrationWarning !== !0 && Wr(t.textContent, o, A), (r = ["children", "" + o]))) : kt.hasOwnProperty(u) && o != null && u === "onScroll" && V("scroll", t);
            }
          switch (n) {
            case "input":
              (Nr(t), ma(t, l, !0));
              break;
            case "textarea":
              (Nr(t), wa(t));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick === "function" && (t.onclick = Al);
          }
          ((t = r), (e.updateQueue = t), t !== null && (e.flags |= 4));
        } else {
          ((u = r.nodeType === 9 ? r : r.ownerDocument),
            A === "http://www.w3.org/1999/xhtml" && (A = Df(n)),
            A === "http://www.w3.org/1999/xhtml" ? (n === "script" ? ((A = u.createElement("div")), (A.innerHTML = "<script><\/script>"), (A = A.removeChild(A.firstChild))) : typeof t.is === "string" ? (A = u.createElement(n, { is: t.is })) : ((A = u.createElement(n)), n === "select" && ((u = A), t.multiple ? (u.multiple = !0) : t.size && (u.size = t.size)))) : (A = u.createElementNS(A, n)),
            (A[_A] = e),
            (A[Rt] = t),
            _c(A, e, !1, !1),
            (e.stateNode = A));
          A: {
            switch (((u = Yu(n, t)), n)) {
              case "dialog":
                (V("cancel", A), V("close", A), (r = t));
                break;
              case "iframe":
              case "object":
              case "embed":
                (V("load", A), (r = t));
                break;
              case "video":
              case "audio":
                for (r = 0; r < vt.length; r++) V(vt[r], A);
                r = t;
                break;
              case "source":
                (V("error", A), (r = t));
                break;
              case "img":
              case "image":
              case "link":
                (V("error", A), V("load", A), (r = t));
                break;
              case "details":
                (V("toggle", A), (r = t));
                break;
              case "input":
                (ha(A, t), (r = Lu(A, t)), V("invalid", A));
                break;
              case "option":
                r = t;
                break;
              case "select":
                ((A._wrapperState = { wasMultiple: !!t.multiple }), (r = q({}, t, { value: void 0 })), V("invalid", A));
                break;
              case "textarea":
                (ga(A, t), (r = Qu(A, t)), V("invalid", A));
                break;
              default:
                r = t;
            }
            (Ru(n, r), (o = r));
            for (l in o)
              if (o.hasOwnProperty(l)) {
                var a = o[l];
                l === "style"
                  ? Xf(A, a)
                  : l === "dangerouslySetInnerHTML"
                    ? ((a = a ? a.__html : void 0), a != null && Wf(A, a))
                    : l === "children"
                      ? typeof a === "string"
                        ? (n !== "textarea" || a !== "") && Ct(A, a)
                        : typeof a === "number" && Ct(A, "" + a)
                      : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (kt.hasOwnProperty(l) ? a != null && l === "onScroll" && V("scroll", A) : a != null && Eo(A, l, a, u));
              }
            switch (n) {
              case "input":
                (Nr(A), ma(A, t, !1));
                break;
              case "textarea":
                (Nr(A), wa(A));
                break;
              case "option":
                t.value != null && A.setAttribute("value", "" + Qe(t.value));
                break;
              case "select":
                ((A.multiple = !!t.multiple), (l = t.value), l != null ? kn(A, !!t.multiple, l, !1) : t.defaultValue != null && kn(A, !!t.multiple, t.defaultValue, !0));
                break;
              default:
                typeof r.onClick === "function" && (A.onclick = Al);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!t.autoFocus;
                break A;
              case "img":
                t = !0;
                break A;
              default:
                t = !1;
            }
          }
          t && (e.flags |= 4);
        }
        e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
      }
      return (fA(e), null);
    case 6:
      if (A && e.stateNode != null) As(A, e, A.memoizedProps, t);
      else {
        if (typeof t !== "string" && e.stateNode === null) throw Error(E(166));
        if (((n = qe(Ft.current)), qe(Ae.current), Lr(e))) {
          if (((t = e.stateNode), (n = e.memoizedProps), (t[_A] = e), (l = t.nodeValue !== n))) {
            if (((A = SA), A !== null))
              switch (A.tag) {
                case 3:
                  Wr(t.nodeValue, n, (A.mode & 1) !== 0);
                  break;
                case 5:
                  A.memoizedProps.suppressHydrationWarning !== !0 && Wr(t.nodeValue, n, (A.mode & 1) !== 0);
              }
          }
          l && (e.flags |= 4);
        } else ((t = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(t)), (t[_A] = e), (e.stateNode = t));
      }
      return (fA(e), null);
    case 13:
      if ((H(I), (t = e.memoizedState), A === null || (A.memoizedState !== null && A.memoizedState.dehydrated !== null))) {
        if (Z && CA !== null && (e.mode & 1) !== 0 && (e.flags & 128) === 0) (mc(), Qn(), (e.flags |= 98560), (l = !1));
        else if (((l = Lr(e)), t !== null && t.dehydrated !== null)) {
          if (A === null) {
            if (!l) throw Error(E(318));
            if (((l = e.memoizedState), (l = l !== null ? l.dehydrated : null), !l)) throw Error(E(317));
            l[_A] = e;
          } else (Qn(), (e.flags & 128) === 0 && (e.memoizedState = null), (e.flags |= 4));
          (fA(e), (l = !1));
        } else (ZA !== null && (go(ZA), (ZA = null)), (l = !0));
        if (!l) return e.flags & 65536 ? e : null;
      }
      if ((e.flags & 128) !== 0) return ((e.lanes = n), e);
      return ((t = t !== null), t !== (A !== null && A.memoizedState !== null) && t && ((e.child.flags |= 8192), (e.mode & 1) !== 0 && (A === null || (I.current & 1) !== 0 ? AA === 0 && (AA = 3) : ri())), e.updateQueue !== null && (e.flags |= 4), fA(e), null);
    case 4:
      return (Rn(), fo(A, e), A === null && Qt(e.stateNode.containerInfo), fA(e), null);
    case 10:
      return (Vo(e.type._context), fA(e), null);
    case 17:
      return (zA(e.type) && el(), fA(e), null);
    case 19:
      if ((H(I), (l = e.memoizedState), l === null)) return (fA(e), null);
      if (((t = (e.flags & 128) !== 0), (u = l.rendering), u === null))
        if (t) ut(l, !1);
        else {
          if (AA !== 0 || (A !== null && (A.flags & 128) !== 0))
            for (A = e.child; A !== null;) {
              if (((u = il(A)), u !== null)) {
                ((e.flags |= 128), ut(l, !1), (t = u.updateQueue), t !== null && ((e.updateQueue = t), (e.flags |= 4)), (e.subtreeFlags = 0), (t = n));
                for (n = e.child; n !== null;)
                  ((l = n),
                    (A = t),
                    (l.flags &= 14680066),
                    (u = l.alternate),
                    u === null
                      ? ((l.childLanes = 0), (l.lanes = A), (l.child = null), (l.subtreeFlags = 0), (l.memoizedProps = null), (l.memoizedState = null), (l.updateQueue = null), (l.dependencies = null), (l.stateNode = null))
                      : ((l.childLanes = u.childLanes), (l.lanes = u.lanes), (l.child = u.child), (l.subtreeFlags = 0), (l.deletions = null), (l.memoizedProps = u.memoizedProps), (l.memoizedState = u.memoizedState), (l.updateQueue = u.updateQueue), (l.type = u.type), (A = u.dependencies), (l.dependencies = A === null ? null : { lanes: A.lanes, firstContext: A.firstContext })),
                    (n = n.sibling));
                return (U(I, (I.current & 1) | 2), e.child);
              }
              A = A.sibling;
            }
          l.tail !== null && j() > Fn && ((e.flags |= 128), (t = !0), ut(l, !1), (e.lanes = 4194304));
        }
      else {
        if (!t)
          if (((A = il(u)), A !== null)) {
            if (((e.flags |= 128), (t = !0), (n = A.updateQueue), n !== null && ((e.updateQueue = n), (e.flags |= 4)), ut(l, !0), l.tail === null && l.tailMode === "hidden" && !u.alternate && !Z)) return (fA(e), null);
          } else 2 * j() - l.renderingStartTime > Fn && n !== 1073741824 && ((e.flags |= 128), (t = !0), ut(l, !1), (e.lanes = 4194304));
        l.isBackwards ? ((u.sibling = e.child), (e.child = u)) : ((n = l.last), n !== null ? (n.sibling = u) : (e.child = u), (l.last = u));
      }
      if (l.tail !== null) return ((e = l.tail), (l.rendering = e), (l.tail = e.sibling), (l.renderingStartTime = j()), (e.sibling = null), (n = I.current), U(I, t ? (n & 1) | 2 : n & 1), e);
      return (fA(e), null);
    case 22:
    case 23:
      return (ti(), (t = e.memoizedState !== null), A !== null && (A.memoizedState !== null) !== t && (e.flags |= 8192), t && (e.mode & 1) !== 0 ? (kA & 1073741824) !== 0 && (fA(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : fA(e), null);
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(E(156, e.tag));
}
function x0(A, e) {
  switch ((Fo(e), e.tag)) {
    case 1:
      return (zA(e.type) && el(), (A = e.flags), A & 65536 ? ((e.flags = (A & -65537) | 128), e) : null);
    case 3:
      return (Rn(), H(EA), H(sA), Io(), (A = e.flags), (A & 65536) !== 0 && (A & 128) === 0 ? ((e.flags = (A & -65537) | 128), e) : null);
    case 5:
      return (Go(e), null);
    case 13:
      if ((H(I), (A = e.memoizedState), A !== null && A.dehydrated !== null)) {
        if (e.alternate === null) throw Error(E(340));
        Qn();
      }
      return ((A = e.flags), A & 65536 ? ((e.flags = (A & -65537) | 128), e) : null);
    case 19:
      return (H(I), null);
    case 4:
      return (Rn(), null);
    case 10:
      return (Vo(e.type._context), null);
    case 22:
    case 23:
      return (ti(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
function zn(A, e) {
  var n = A.ref;
  if (n !== null)
    if (typeof n === "function")
      try {
        n(null);
      } catch (t) {
        J(A, e, t);
      }
    else n.current = null;
}
function co(A, e, n) {
  try {
    n();
  } catch (t) {
    J(A, e, t);
  }
}
function J0(A, e) {
  if (((qu = br), (A = lc()), Ro(A))) {
    if ("selectionStart" in A) var n = { start: A.selectionStart, end: A.selectionEnd };
    else
      A: {
        n = ((n = A.ownerDocument) && n.defaultView) || window;
        var t = n.getSelection && n.getSelection();
        if (t && t.rangeCount !== 0) {
          n = t.anchorNode;
          var { anchorOffset: r, focusNode: l } = t;
          t = t.focusOffset;
          try {
            (n.nodeType, l.nodeType);
          } catch (N) {
            n = null;
            break A;
          }
          var u = 0,
            o = -1,
            a = -1,
            s = 0,
            m = 0,
            g = A,
            v = null;
          e: for (;;) {
            for (var z; ;) {
              if ((g !== n || (r !== 0 && g.nodeType !== 3) || (o = u + r), g !== l || (t !== 0 && g.nodeType !== 3) || (a = u + t), g.nodeType === 3 && (u += g.nodeValue.length), (z = g.firstChild) === null)) break;
              ((v = g), (g = z));
            }
            for (;;) {
              if (g === A) break e;
              if ((v === n && ++s === r && (o = u), v === l && ++m === t && (a = u), (z = g.nextSibling) !== null)) break;
              ((g = v), (v = g.parentNode));
            }
            g = z;
          }
          n = o === -1 || a === -1 ? null : { start: o, end: a };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  ((Ju = { focusedElem: A, selectionRange: n }), (br = !1));
  for (S = e; S !== null;)
    if (((e = S), (A = e.child), (e.subtreeFlags & 1028) !== 0 && A !== null)) ((A.return = e), (S = A));
    else
      for (; S !== null;) {
        e = S;
        try {
          var w = e.alternate;
          if ((e.flags & 1024) !== 0)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (w !== null) {
                  var { memoizedProps: P, memoizedState: R } = w,
                    d = e.stateNode,
                    f = d.getSnapshotBeforeUpdate(e.elementType === e.type ? P : VA(e.type, P), R);
                  d.__reactInternalSnapshotBeforeUpdate = f;
                }
                break;
              case 3:
                var p = e.stateNode.containerInfo;
                p.nodeType === 1 ? (p.textContent = "") : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(E(163));
            }
        } catch (N) {
          J(e, e.return, N);
        }
        if (((A = e.sibling), A !== null)) {
          ((A.return = e.return), (S = A));
          break;
        }
        S = e.return;
      }
  return ((w = af), (af = !1), w);
}
function Et(A, e, n) {
  var t = e.updateQueue;
  if (((t = t !== null ? t.lastEffect : null), t !== null)) {
    var r = (t = t.next);
    do {
      if ((r.tag & A) === A) {
        var l = r.destroy;
        ((r.destroy = void 0), l !== void 0 && co(e, n, l));
      }
      r = r.next;
    } while (r !== t);
  }
}
function Pl(A, e) {
  if (((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)) {
    var n = (e = e.next);
    do {
      if ((n.tag & A) === A) {
        var t = n.create;
        n.destroy = t();
      }
      n = n.next;
    } while (n !== e);
  }
}
function so(A) {
  var e = A.ref;
  if (e !== null) {
    var n = A.stateNode;
    switch (A.tag) {
      case 5:
        A = n;
        break;
      default:
        A = n;
    }
    typeof e === "function" ? e(A) : (e.current = A);
  }
}
function es(A) {
  var e = A.alternate;
  (e !== null && ((A.alternate = null), es(e)),
    (A.child = null),
    (A.deletions = null),
    (A.sibling = null),
    A.tag === 5 && ((e = A.stateNode), e !== null && (delete e[_A], delete e[Rt], delete e[_u], delete e[X0], delete e[T0])),
    (A.stateNode = null),
    (A.return = null),
    (A.dependencies = null),
    (A.memoizedProps = null),
    (A.memoizedState = null),
    (A.pendingProps = null),
    (A.stateNode = null),
    (A.updateQueue = null));
}
function ns(A) {
  return A.tag === 5 || A.tag === 3 || A.tag === 4;
}
function ff(A) {
  A: for (;;) {
    for (; A.sibling === null;) {
      if (A.return === null || ns(A.return)) return null;
      A = A.return;
    }
    A.sibling.return = A.return;
    for (A = A.sibling; A.tag !== 5 && A.tag !== 6 && A.tag !== 18;) {
      if (A.flags & 2) continue A;
      if (A.child === null || A.tag === 4) continue A;
      else ((A.child.return = A), (A = A.child));
    }
    if (!(A.flags & 2)) return A.stateNode;
  }
}
function po(A, e, n) {
  var t = A.tag;
  if (t === 5 || t === 6) ((A = A.stateNode), e ? (n.nodeType === 8 ? n.parentNode.insertBefore(A, e) : n.insertBefore(A, e)) : (n.nodeType === 8 ? ((e = n.parentNode), e.insertBefore(A, n)) : ((e = n), e.appendChild(A)), (n = n._reactRootContainer), (n !== null && n !== void 0) || e.onclick !== null || (e.onclick = Al)));
  else if (t !== 4 && ((A = A.child), A !== null)) for (po(A, e, n), A = A.sibling; A !== null;) (po(A, e, n), (A = A.sibling));
}
function vo(A, e, n) {
  var t = A.tag;
  if (t === 5 || t === 6) ((A = A.stateNode), e ? n.insertBefore(A, e) : n.appendChild(A));
  else if (t !== 4 && ((A = A.child), A !== null)) for (vo(A, e, n), A = A.sibling; A !== null;) (vo(A, e, n), (A = A.sibling));
}
function me(A, e, n) {
  for (n = n.child; n !== null;) (ts(A, e, n), (n = n.sibling));
}
function ts(A, e, n) {
  if ($A && typeof $A.onCommitFiberUnmount === "function")
    try {
      $A.onCommitFiberUnmount(yl, n);
    } catch (o) {}
  switch (n.tag) {
    case 5:
      cA || zn(n, e);
    case 6:
      var t = rA,
        r = HA;
      ((rA = null), me(A, e, n), (rA = t), (HA = r), rA !== null && (HA ? ((A = rA), (n = n.stateNode), A.nodeType === 8 ? A.parentNode.removeChild(n) : A.removeChild(n)) : rA.removeChild(n.stateNode)));
      break;
    case 18:
      rA !== null && (HA ? ((A = rA), (n = n.stateNode), A.nodeType === 8 ? vu(A.parentNode, n) : A.nodeType === 1 && vu(A, n), Lt(A)) : vu(rA, n.stateNode));
      break;
    case 4:
      ((t = rA), (r = HA), (rA = n.stateNode.containerInfo), (HA = !0), me(A, e, n), (rA = t), (HA = r));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!cA && ((t = n.updateQueue), t !== null && ((t = t.lastEffect), t !== null))) {
        r = t = t.next;
        do {
          var l = r,
            u = l.destroy;
          ((l = l.tag), u !== void 0 && ((l & 2) !== 0 ? co(n, e, u) : (l & 4) !== 0 && co(n, e, u)), (r = r.next));
        } while (r !== t);
      }
      me(A, e, n);
      break;
    case 1:
      if (!cA && (zn(n, e), (t = n.stateNode), typeof t.componentWillUnmount === "function"))
        try {
          ((t.props = n.memoizedProps), (t.state = n.memoizedState), t.componentWillUnmount());
        } catch (o) {
          J(n, e, o);
        }
      me(A, e, n);
      break;
    case 21:
      me(A, e, n);
      break;
    case 22:
      n.mode & 1 ? ((cA = (t = cA) || n.memoizedState !== null), me(A, e, n), (cA = t)) : me(A, e, n);
      break;
    default:
      me(A, e, n);
  }
}
function cf(A) {
  var e = A.updateQueue;
  if (e !== null) {
    A.updateQueue = null;
    var n = A.stateNode;
    (n === null && (n = A.stateNode = new q0()),
      e.forEach(function (t) {
        var r = r1.bind(null, A, t);
        n.has(t) || (n.add(t), t.then(r, r));
      }));
  }
}
function UA(A, e) {
  var n = e.deletions;
  if (n !== null)
    for (var t = 0; t < n.length; t++) {
      var r = n[t];
      try {
        var l = A,
          u = e,
          o = u;
        A: for (; o !== null;) {
          switch (o.tag) {
            case 5:
              ((rA = o.stateNode), (HA = !1));
              break A;
            case 3:
              ((rA = o.stateNode.containerInfo), (HA = !0));
              break A;
            case 4:
              ((rA = o.stateNode.containerInfo), (HA = !0));
              break A;
          }
          o = o.return;
        }
        if (rA === null) throw Error(E(160));
        (ts(l, u, r), (rA = null), (HA = !1));
        var a = r.alternate;
        (a !== null && (a.return = null), (r.return = null));
      } catch (s) {
        J(r, e, s);
      }
    }
  if (e.subtreeFlags & 12854) for (e = e.child; e !== null;) (rs(e, A), (e = e.sibling));
}
function rs(A, e) {
  var { alternate: n, flags: t } = A;
  switch (A.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((UA(e, A), jA(A), t & 4)) {
        try {
          (Et(3, A, A.return), Pl(3, A));
        } catch (P) {
          J(A, A.return, P);
        }
        try {
          Et(5, A, A.return);
        } catch (P) {
          J(A, A.return, P);
        }
      }
      break;
    case 1:
      (UA(e, A), jA(A), t & 512 && n !== null && zn(n, n.return));
      break;
    case 5:
      if ((UA(e, A), jA(A), t & 512 && n !== null && zn(n, n.return), A.flags & 32)) {
        var r = A.stateNode;
        try {
          Ct(r, "");
        } catch (P) {
          J(A, A.return, P);
        }
      }
      if (t & 4 && ((r = A.stateNode), r != null)) {
        var l = A.memoizedProps,
          u = n !== null ? n.memoizedProps : l,
          o = A.type,
          a = A.updateQueue;
        if (((A.updateQueue = null), a !== null))
          try {
            (o === "input" && l.type === "radio" && l.name != null && Cf(r, l), Yu(o, u));
            var s = Yu(o, l);
            for (u = 0; u < a.length; u += 2) {
              var m = a[u],
                g = a[u + 1];
              m === "style" ? Xf(r, g) : m === "dangerouslySetInnerHTML" ? Wf(r, g) : m === "children" ? Ct(r, g) : Eo(r, m, g, s);
            }
            switch (o) {
              case "input":
                Xu(r, l);
                break;
              case "textarea":
                Sf(r, l);
                break;
              case "select":
                var v = r._wrapperState.wasMultiple;
                r._wrapperState.wasMultiple = !!l.multiple;
                var z = l.value;
                z != null ? kn(r, !!l.multiple, z, !1) : v !== !!l.multiple && (l.defaultValue != null ? kn(r, !!l.multiple, l.defaultValue, !0) : kn(r, !!l.multiple, l.multiple ? [] : "", !1));
            }
            r[Rt] = l;
          } catch (P) {
            J(A, A.return, P);
          }
      }
      break;
    case 6:
      if ((UA(e, A), jA(A), t & 4)) {
        if (A.stateNode === null) throw Error(E(162));
        ((r = A.stateNode), (l = A.memoizedProps));
        try {
          r.nodeValue = l;
        } catch (P) {
          J(A, A.return, P);
        }
      }
      break;
    case 3:
      if ((UA(e, A), jA(A), t & 4 && n !== null && n.memoizedState.isDehydrated))
        try {
          Lt(e.containerInfo);
        } catch (P) {
          J(A, A.return, P);
        }
      break;
    case 4:
      (UA(e, A), jA(A));
      break;
    case 13:
      (UA(e, A), jA(A), (r = A.child), r.flags & 8192 && ((l = r.memoizedState !== null), (r.stateNode.isHidden = l), !l || (r.alternate !== null && r.alternate.memoizedState !== null) || (ei = j())), t & 4 && cf(A));
      break;
    case 22:
      if (((m = n !== null && n.memoizedState !== null), A.mode & 1 ? ((cA = (s = cA) || m), UA(e, A), (cA = s)) : UA(e, A), jA(A), t & 8192)) {
        if (((s = A.memoizedState !== null), (A.stateNode.isHidden = s) && !m && (A.mode & 1) !== 0))
          for (S = A, m = A.child; m !== null;) {
            for (g = S = m; S !== null;) {
              switch (((v = S), (z = v.child), v.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Et(4, v, v.return);
                  break;
                case 1:
                  zn(v, v.return);
                  var w = v.stateNode;
                  if (typeof w.componentWillUnmount === "function") {
                    ((t = v), (n = v.return));
                    try {
                      ((e = t), (w.props = e.memoizedProps), (w.state = e.memoizedState), w.componentWillUnmount());
                    } catch (P) {
                      J(t, n, P);
                    }
                  }
                  break;
                case 5:
                  zn(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    df(g);
                    continue;
                  }
              }
              z !== null ? ((z.return = v), (S = z)) : df(g);
            }
            m = m.sibling;
          }
        A: for (m = null, g = A; ;) {
          if (g.tag === 5) {
            if (m === null) {
              m = g;
              try {
                ((r = g.stateNode), s ? ((l = r.style), typeof l.setProperty === "function" ? l.setProperty("display", "none", "important") : (l.display = "none")) : ((o = g.stateNode), (a = g.memoizedProps.style), (u = a !== void 0 && a !== null && a.hasOwnProperty("display") ? a.display : null), (o.style.display = Lf("display", u))));
              } catch (P) {
                J(A, A.return, P);
              }
            }
          } else if (g.tag === 6) {
            if (m === null)
              try {
                g.stateNode.nodeValue = s ? "" : g.memoizedProps;
              } catch (P) {
                J(A, A.return, P);
              }
          } else if (((g.tag !== 22 && g.tag !== 23) || g.memoizedState === null || g === A) && g.child !== null) {
            ((g.child.return = g), (g = g.child));
            continue;
          }
          if (g === A) break A;
          for (; g.sibling === null;) {
            if (g.return === null || g.return === A) break A;
            (m === g && (m = null), (g = g.return));
          }
          (m === g && (m = null), (g.sibling.return = g.return), (g = g.sibling));
        }
      }
      break;
    case 19:
      (UA(e, A), jA(A), t & 4 && cf(A));
      break;
    case 21:
      break;
    default:
      (UA(e, A), jA(A));
  }
}
function jA(A) {
  var e = A.flags;
  if (e & 2) {
    try {
      A: {
        for (var n = A.return; n !== null;) {
          if (ns(n)) {
            var t = n;
            break A;
          }
          n = n.return;
        }
        throw Error(E(160));
      }
      switch (t.tag) {
        case 5:
          var r = t.stateNode;
          t.flags & 32 && (Ct(r, ""), (t.flags &= -33));
          var l = ff(A);
          vo(A, l, r);
          break;
        case 3:
        case 4:
          var u = t.stateNode.containerInfo,
            o = ff(A);
          po(A, o, u);
          break;
        default:
          throw Error(E(161));
      }
    } catch (a) {
      J(A, A.return, a);
    }
    A.flags &= -3;
  }
  e & 4096 && (A.flags &= -4097);
}
function j0(A, e, n) {
  ((S = A), ls(A, e, n));
}
function ls(A, e, n) {
  for (var t = (A.mode & 1) !== 0; S !== null;) {
    var r = S,
      l = r.child;
    if (r.tag === 22 && t) {
      var u = r.memoizedState !== null || Qr;
      if (!u) {
        var o = r.alternate,
          a = (o !== null && o.memoizedState !== null) || cA;
        o = Qr;
        var s = cA;
        if (((Qr = u), (cA = a) && !s)) for (S = r; S !== null;) ((u = S), (a = u.child), u.tag === 22 && u.memoizedState !== null ? pf(r) : a !== null ? ((a.return = u), (S = a)) : pf(r));
        for (; l !== null;) ((S = l), ls(l, e, n), (l = l.sibling));
        ((S = r), (Qr = o), (cA = s));
      }
      sf(A, e, n);
    } else (r.subtreeFlags & 8772) !== 0 && l !== null ? ((l.return = r), (S = l)) : sf(A, e, n);
  }
}
function sf(A) {
  for (; S !== null;) {
    var e = S;
    if ((e.flags & 8772) !== 0) {
      var n = e.alternate;
      try {
        if ((e.flags & 8772) !== 0)
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              cA || Pl(5, e);
              break;
            case 1:
              var t = e.stateNode;
              if (e.flags & 4 && !cA)
                if (n === null) t.componentDidMount();
                else {
                  var r = e.elementType === e.type ? n.memoizedProps : VA(e.type, n.memoizedProps);
                  t.componentDidUpdate(r, n.memoizedState, t.__reactInternalSnapshotBeforeUpdate);
                }
              var l = e.updateQueue;
              l !== null && Ja(e, l, t);
              break;
            case 3:
              var u = e.updateQueue;
              if (u !== null) {
                if (((n = null), e.child !== null))
                  switch (e.child.tag) {
                    case 5:
                      n = e.child.stateNode;
                      break;
                    case 1:
                      n = e.child.stateNode;
                  }
                Ja(e, u, n);
              }
              break;
            case 5:
              var o = e.stateNode;
              if (n === null && e.flags & 4) {
                n = o;
                var a = e.memoizedProps;
                switch (e.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src);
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
              if (e.memoizedState === null) {
                var s = e.alternate;
                if (s !== null) {
                  var m = s.memoizedState;
                  if (m !== null) {
                    var g = m.dehydrated;
                    g !== null && Lt(g);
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
              throw Error(E(163));
          }
        cA || (e.flags & 512 && so(e));
      } catch (v) {
        J(e, e.return, v);
      }
    }
    if (e === A) {
      S = null;
      break;
    }
    if (((n = e.sibling), n !== null)) {
      ((n.return = e.return), (S = n));
      break;
    }
    S = e.return;
  }
}
function df(A) {
  for (; S !== null;) {
    var e = S;
    if (e === A) {
      S = null;
      break;
    }
    var n = e.sibling;
    if (n !== null) {
      ((n.return = e.return), (S = n));
      break;
    }
    S = e.return;
  }
}
function pf(A) {
  for (; S !== null;) {
    var e = S;
    try {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          var n = e.return;
          try {
            Pl(4, e);
          } catch (a) {
            J(e, n, a);
          }
          break;
        case 1:
          var t = e.stateNode;
          if (typeof t.componentDidMount === "function") {
            var r = e.return;
            try {
              t.componentDidMount();
            } catch (a) {
              J(e, r, a);
            }
          }
          var l = e.return;
          try {
            so(e);
          } catch (a) {
            J(e, l, a);
          }
          break;
        case 5:
          var u = e.return;
          try {
            so(e);
          } catch (a) {
            J(e, u, a);
          }
      }
    } catch (a) {
      J(e, e.return, a);
    }
    if (e === A) {
      S = null;
      break;
    }
    var o = e.sibling;
    if (o !== null) {
      ((o.return = e.return), (S = o));
      break;
    }
    S = e.return;
  }
}
function hA() {
  return (Y & 6) !== 0 ? j() : Zr !== -1 ? Zr : (Zr = j());
}
function Xe(A) {
  if ((A.mode & 1) === 0) return 1;
  if ((Y & 2) !== 0 && lA !== 0) return lA & -lA;
  if (M0.transition !== null) return (Or === 0 && (Or = Zf()), Or);
  if (((A = B), A !== 0)) return A;
  return ((A = window.event), (A = A === void 0 ? 16 : jf(A.type)), A);
}
function GA(A, e, n, t) {
  if (50 < Pt) throw ((Pt = 0), (ho = null), Error(E(185)));
  if ((Ht(A, n, t), (Y & 2) === 0 || A !== tA)) (A === tA && ((Y & 2) === 0 && (kl |= n), AA === 4 && Ee(A, lA)), PA(A, t), n === 1 && Y === 0 && (e.mode & 1) === 0 && ((Fn = j() + 500), Nl && Fe()));
}
function PA(A, e) {
  var n = A.callbackNode;
  Yv(A, e);
  var t = jr(A, A === tA ? lA : 0);
  if (t === 0) (n !== null && za(n), (A.callbackNode = null), (A.callbackPriority = 0));
  else if (((e = t & -t), A.callbackPriority !== e)) {
    if ((n != null && za(n), e === 1))
      (A.tag === 0 ? Q0(vf.bind(null, A)) : vc(vf.bind(null, A)),
        W0(function () {
          (Y & 6) === 0 && Fe();
        }),
        (n = null));
    else {
      switch (Of(t)) {
        case 1:
          n = So;
          break;
        case 4:
          n = Vf;
          break;
        case 16:
          n = Jr;
          break;
        case 536870912:
          n = Hf;
          break;
        default:
          n = Jr;
      }
      n = ds(n, us.bind(null, A));
    }
    ((A.callbackPriority = e), (A.callbackNode = n));
  }
}
function us(A, e) {
  if (((Zr = -1), (Or = 0), (Y & 6) !== 0)) throw Error(E(327));
  var n = A.callbackNode;
  if (Ln() && A.callbackNode !== n) return null;
  var t = jr(A, A === tA ? lA : 0);
  if (t === 0) return null;
  if ((t & 30) !== 0 || (t & A.expiredLanes) !== 0 || e) e = pl(A, t);
  else {
    e = t;
    var r = Y;
    Y |= 2;
    var l = is();
    if (tA !== A || lA !== e) ((ee = null), (Fn = j() + 500), Je(A, e));
    do
      try {
        A1();
        break;
      } catch (o) {
        os(A, o);
      }
    while (1);
    (Uo(), (cl.current = l), (Y = r), b !== null ? (e = 0) : ((tA = null), (lA = 0), (e = AA)));
  }
  if (e !== 0) {
    if ((e === 2 && ((r = Vu(A)), r !== 0 && ((t = r), (e = mo(A, r)))), e === 1)) throw ((n = Vt), Je(A, 0), Ee(A, t), PA(A, j()), n);
    if (e === 6) Ee(A, t);
    else {
      if (((r = A.current.alternate), (t & 30) === 0 && !_0(r) && ((e = pl(A, t)), e === 2 && ((l = Vu(A)), l !== 0 && ((t = l), (e = mo(A, l)))), e === 1))) throw ((n = Vt), Je(A, 0), Ee(A, t), PA(A, j()), n);
      switch (((A.finishedWork = r), (A.finishedLanes = t), e)) {
        case 0:
        case 1:
          throw Error(E(345));
        case 2:
          Ge(A, wA, ee);
          break;
        case 3:
          if ((Ee(A, t), (t & 130023424) === t && ((e = ei + 500 - j()), 10 < e))) {
            if (jr(A, 0) !== 0) break;
            if (((r = A.suspendedLanes), (r & t) !== t)) {
              (hA(), (A.pingedLanes |= A.suspendedLanes & r));
              break;
            }
            A.timeoutHandle = bu(Ge.bind(null, A, wA, ee), e);
            break;
          }
          Ge(A, wA, ee);
          break;
        case 4:
          if ((Ee(A, t), (t & 4194240) === t)) break;
          e = A.eventTimes;
          for (r = -1; 0 < t;) {
            var u = 31 - OA(t);
            ((l = 1 << u), (u = e[u]), u > r && (r = u), (t &= ~l));
          }
          if (((t = r), (t = j() - t), (t = (120 > t ? 120 : 480 > t ? 480 : 1080 > t ? 1080 : 1920 > t ? 1920 : 3000 > t ? 3000 : 4320 > t ? 4320 : 1960 * b0(t / 1960)) - t), 10 < t)) {
            A.timeoutHandle = bu(Ge.bind(null, A, wA, ee), t);
            break;
          }
          Ge(A, wA, ee);
          break;
        case 5:
          Ge(A, wA, ee);
          break;
        default:
          throw Error(E(329));
      }
    }
  }
  return (PA(A, j()), A.callbackNode === n ? us.bind(null, A) : null);
}
function mo(A, e) {
  var n = zt;
  return (A.current.memoizedState.isDehydrated && (Je(A, e).flags |= 256), (A = pl(A, e)), A !== 2 && ((e = wA), (wA = n), e !== null && go(e)), A);
}
function go(A) {
  wA === null ? (wA = A) : wA.push.apply(wA, A);
}
function _0(A) {
  for (var e = A; ;) {
    if (e.flags & 16384) {
      var n = e.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var t = 0; t < n.length; t++) {
          var r = n[t],
            l = r.getSnapshot;
          r = r.value;
          try {
            if (!IA(l(), r)) return !1;
          } catch (u) {
            return !1;
          }
        }
    }
    if (((n = e.child), e.subtreeFlags & 16384 && n !== null)) ((n.return = e), (e = n));
    else {
      if (e === A) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === A) return !0;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
  }
  return !0;
}
function Ee(A, e) {
  ((e &= ~Ai), (e &= ~kl), (A.suspendedLanes |= e), (A.pingedLanes &= ~e));
  for (A = A.expirationTimes; 0 < e;) {
    var n = 31 - OA(e),
      t = 1 << n;
    ((A[n] = -1), (e &= ~t));
  }
}
function vf(A) {
  if ((Y & 6) !== 0) throw Error(E(327));
  Ln();
  var e = jr(A, 0);
  if ((e & 1) === 0) return (PA(A, j()), null);
  var n = pl(A, e);
  if (A.tag !== 0 && n === 2) {
    var t = Vu(A);
    t !== 0 && ((e = t), (n = mo(A, t)));
  }
  if (n === 1) throw ((n = Vt), Je(A, 0), Ee(A, e), PA(A, j()), n);
  if (n === 6) throw Error(E(345));
  return ((A.finishedWork = A.current.alternate), (A.finishedLanes = e), Ge(A, wA, ee), PA(A, j()), null);
}
function ni(A, e) {
  var n = Y;
  Y |= 1;
  try {
    return A(e);
  } finally {
    ((Y = n), Y === 0 && ((Fn = j() + 500), Nl && Fe()));
  }
}
function en(A) {
  Pe !== null && Pe.tag === 0 && (Y & 6) === 0 && Ln();
  var e = Y;
  Y |= 1;
  var n = MA.transition,
    t = B;
  try {
    if (((MA.transition = null), (B = 1), A)) return A();
  } finally {
    ((B = t), (MA.transition = n), (Y = e), (Y & 6) === 0 && Fe());
  }
}
function ti() {
  ((kA = Pn.current), H(Pn));
}
function Je(A, e) {
  ((A.finishedWork = null), (A.finishedLanes = 0));
  var n = A.timeoutHandle;
  if ((n !== -1 && ((A.timeoutHandle = -1), D0(n)), b !== null))
    for (n = b.return; n !== null;) {
      var t = n;
      switch ((Fo(t), t.tag)) {
        case 1:
          ((t = t.type.childContextTypes), t !== null && t !== void 0 && el());
          break;
        case 3:
          (Rn(), H(EA), H(sA), Io());
          break;
        case 5:
          Go(t);
          break;
        case 4:
          Rn();
          break;
        case 13:
          H(I);
          break;
        case 19:
          H(I);
          break;
        case 10:
          Vo(t.type._context);
          break;
        case 22:
        case 23:
          ti();
      }
      n = n.return;
    }
  if (((tA = A), (b = A = Te(A.current, null)), (lA = kA = e), (AA = 0), (Vt = null), (Ai = kl = An = 0), (wA = zt = null), xe !== null)) {
    for (e = 0; e < xe.length; e++)
      if (((n = xe[e]), (t = n.interleaved), t !== null)) {
        n.interleaved = null;
        var r = t.next,
          l = n.pending;
        if (l !== null) {
          var u = l.next;
          ((l.next = r), (t.next = u));
        }
        n.pending = t;
      }
    xe = null;
  }
  return A;
}
function os(A, e) {
  do {
    var n = b;
    try {
      if ((Uo(), (Ur.current = fl), al)) {
        for (var t = x.memoizedState; t !== null;) {
          var r = t.queue;
          (r !== null && (r.pending = null), (t = t.next));
        }
        al = !1;
      }
      if ((($e = 0), (nA = $ = x = null), (Nt = !1), (Kt = 0), ($o.current = null), n === null || n.return === null)) {
        ((AA = 1), (Vt = e), (b = null));
        break;
      }
      A: {
        var l = A,
          u = n.return,
          o = n,
          a = e;
        if (((e = lA), (o.flags |= 32768), a !== null && typeof a === "object" && typeof a.then === "function")) {
          var s = a,
            m = o,
            g = m.tag;
          if ((m.mode & 1) === 0 && (g === 0 || g === 11 || g === 15)) {
            var v = m.alternate;
            v ? ((m.updateQueue = v.updateQueue), (m.memoizedState = v.memoizedState), (m.lanes = v.lanes)) : ((m.updateQueue = null), (m.memoizedState = null));
          }
          var z = ef(u);
          if (z !== null) {
            ((z.flags &= -257), nf(z, u, o, l, e), z.mode & 1 && Af(l, s, e), (e = z), (a = s));
            var w = e.updateQueue;
            if (w === null) {
              var P = new Set();
              (P.add(a), (e.updateQueue = P));
            } else w.add(a);
            break A;
          } else {
            if ((e & 1) === 0) {
              (Af(l, s, e), ri());
              break A;
            }
            a = Error(E(426));
          }
        } else if (Z && o.mode & 1) {
          var R = ef(u);
          if (R !== null) {
            ((R.flags & 65536) === 0 && (R.flags |= 256), nf(R, u, o, l, e), Ko(Yn(a, o)));
            break A;
          }
        }
        ((l = a = Yn(a, o)), AA !== 4 && (AA = 2), zt === null ? (zt = [l]) : zt.push(l), (l = u));
        do {
          switch (l.tag) {
            case 3:
              ((l.flags |= 65536), (e &= -e), (l.lanes |= e));
              var d = Oc(l, a, e);
              qa(l, d);
              break A;
            case 1:
              o = a;
              var { type: f, stateNode: p } = l;
              if ((l.flags & 128) === 0 && (typeof f.getDerivedStateFromError === "function" || (p !== null && typeof p.componentDidCatch === "function" && (Le === null || !Le.has(p))))) {
                ((l.flags |= 65536), (e &= -e), (l.lanes |= e));
                var N = Gc(l, o, e);
                qa(l, N);
                break A;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      fs(n);
    } catch (D) {
      ((e = D), b === n && n !== null && (b = n = n.return));
      continue;
    }
    break;
  } while (1);
}
function is() {
  var A = cl.current;
  return ((cl.current = fl), A === null ? fl : A);
}
function ri() {
  if (AA === 0 || AA === 3 || AA === 2) AA = 4;
  tA === null || ((An & 268435455) === 0 && (kl & 268435455) === 0) || Ee(tA, lA);
}
function pl(A, e) {
  var n = Y;
  Y |= 2;
  var t = is();
  if (tA !== A || lA !== e) ((ee = null), Je(A, e));
  do
    try {
      $0();
      break;
    } catch (r) {
      os(A, r);
    }
  while (1);
  if ((Uo(), (Y = n), (cl.current = t), b !== null)) throw Error(E(261));
  return ((tA = null), (lA = 0), AA);
}
function $0() {
  for (; b !== null;) as(b);
}
function A1() {
  for (; b !== null && !Sv();) as(b);
}
function as(A) {
  var e = ss(A.alternate, A, kA);
  ((A.memoizedProps = A.pendingProps), e === null ? fs(A) : (b = e), ($o.current = null));
}
function fs(A) {
  var e = A;
  do {
    var n = e.alternate;
    if (((A = e.return), (e.flags & 32768) === 0)) {
      if (((n = I0(n, e, kA)), n !== null)) {
        b = n;
        return;
      }
    } else {
      if (((n = x0(n, e)), n !== null)) {
        ((n.flags &= 32767), (b = n));
        return;
      }
      if (A !== null) ((A.flags |= 32768), (A.subtreeFlags = 0), (A.deletions = null));
      else {
        ((AA = 6), (b = null));
        return;
      }
    }
    if (((e = e.sibling), e !== null)) {
      b = e;
      return;
    }
    b = e = A;
  } while (e !== null);
  AA === 0 && (AA = 5);
}
function Ge(A, e, n) {
  var t = B,
    r = MA.transition;
  try {
    ((MA.transition = null), (B = 1), e1(A, e, n, t));
  } finally {
    ((MA.transition = r), (B = t));
  }
  return null;
}
function e1(A, e, n, t) {
  do Ln();
  while (Pe !== null);
  if ((Y & 6) !== 0) throw Error(E(327));
  n = A.finishedWork;
  var r = A.finishedLanes;
  if (n === null) return null;
  if (((A.finishedWork = null), (A.finishedLanes = 0), n === A.current)) throw Error(E(177));
  ((A.callbackNode = null), (A.callbackPriority = 0));
  var l = n.lanes | n.childLanes;
  if (
    (Fv(A, l),
    A === tA && ((b = tA = null), (lA = 0)),
    ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
      Mr ||
      ((Mr = !0),
      ds(Jr, function () {
        return (Ln(), null);
      })),
    (l = (n.flags & 15990) !== 0),
    (n.subtreeFlags & 15990) !== 0 || l)
  ) {
    ((l = MA.transition), (MA.transition = null));
    var u = B;
    B = 1;
    var o = Y;
    ((Y |= 4), ($o.current = null), J0(A, n), rs(n, A), z0(Ju), (br = !!qu), (Ju = qu = null), (A.current = n), j0(n, A, r), Dv(), (Y = o), (B = u), (MA.transition = l));
  } else A.current = n;
  if ((Mr && ((Mr = !1), (Pe = A), (dl = r)), (l = A.pendingLanes), l === 0 && (Le = null), Xv(n.stateNode, t), PA(A, j()), e !== null)) for (t = A.onRecoverableError, n = 0; n < e.length; n++) ((r = e[n]), t(r.value, { componentStack: r.stack, digest: r.digest }));
  if (sl) throw ((sl = !1), (A = yo), (yo = null), A);
  return ((dl & 1) !== 0 && A.tag !== 0 && Ln(), (l = A.pendingLanes), (l & 1) !== 0 ? (A === ho ? Pt++ : ((Pt = 0), (ho = A))) : (Pt = 0), Fe(), null);
}
function Ln() {
  if (Pe !== null) {
    var A = Of(dl),
      e = MA.transition,
      n = B;
    try {
      if (((MA.transition = null), (B = 16 > A ? 16 : A), Pe === null)) var t = !1;
      else {
        if (((A = Pe), (Pe = null), (dl = 0), (Y & 6) !== 0)) throw Error(E(331));
        var r = Y;
        Y |= 4;
        for (S = A.current; S !== null;) {
          var l = S,
            u = l.child;
          if ((S.flags & 16) !== 0) {
            var o = l.deletions;
            if (o !== null) {
              for (var a = 0; a < o.length; a++) {
                var s = o[a];
                for (S = s; S !== null;) {
                  var m = S;
                  switch (m.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Et(8, m, l);
                  }
                  var g = m.child;
                  if (g !== null) ((g.return = m), (S = g));
                  else
                    for (; S !== null;) {
                      m = S;
                      var { sibling: v, return: z } = m;
                      if ((es(m), m === s)) {
                        S = null;
                        break;
                      }
                      if (v !== null) {
                        ((v.return = z), (S = v));
                        break;
                      }
                      S = z;
                    }
                }
              }
              var w = l.alternate;
              if (w !== null) {
                var P = w.child;
                if (P !== null) {
                  w.child = null;
                  do {
                    var R = P.sibling;
                    ((P.sibling = null), (P = R));
                  } while (P !== null);
                }
              }
              S = l;
            }
          }
          if ((l.subtreeFlags & 2064) !== 0 && u !== null) ((u.return = l), (S = u));
          else
            A: for (; S !== null;) {
              if (((l = S), (l.flags & 2048) !== 0))
                switch (l.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Et(9, l, l.return);
                }
              var d = l.sibling;
              if (d !== null) {
                ((d.return = l.return), (S = d));
                break A;
              }
              S = l.return;
            }
        }
        var f = A.current;
        for (S = f; S !== null;) {
          u = S;
          var p = u.child;
          if ((u.subtreeFlags & 2064) !== 0 && p !== null) ((p.return = u), (S = p));
          else
            A: for (u = f; S !== null;) {
              if (((o = S), (o.flags & 2048) !== 0))
                try {
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pl(9, o);
                  }
                } catch (D) {
                  J(o, o.return, D);
                }
              if (o === u) {
                S = null;
                break A;
              }
              var N = o.sibling;
              if (N !== null) {
                ((N.return = o.return), (S = N));
                break A;
              }
              S = o.return;
            }
        }
        if (((Y = r), Fe(), $A && typeof $A.onPostCommitFiberRoot === "function"))
          try {
            $A.onPostCommitFiberRoot(yl, A);
          } catch (D) {}
        t = !0;
      }
      return t;
    } finally {
      ((B = n), (MA.transition = e));
    }
  }
  return !1;
}
function yf(A, e, n) {
  ((e = Yn(n, e)), (e = Oc(A, e, 1)), (A = We(A, e, 1)), (e = hA()), A !== null && (Ht(A, 1, e), PA(A, e)));
}
function J(A, e, n) {
  if (A.tag === 3) yf(A, A, n);
  else
    for (; e !== null;) {
      if (e.tag === 3) {
        yf(e, A, n);
        break;
      } else if (e.tag === 1) {
        var t = e.stateNode;
        if (typeof e.type.getDerivedStateFromError === "function" || (typeof t.componentDidCatch === "function" && (Le === null || !Le.has(t)))) {
          ((A = Yn(n, A)), (A = Gc(e, A, 1)), (e = We(e, A, 1)), (A = hA()), e !== null && (Ht(e, 1, A), PA(e, A)));
          break;
        }
      }
      e = e.return;
    }
}
function n1(A, e, n) {
  var t = A.pingCache;
  (t !== null && t.delete(e), (e = hA()), (A.pingedLanes |= A.suspendedLanes & n), tA === A && (lA & n) === n && (AA === 4 || (AA === 3 && (lA & 130023424) === lA && 500 > j() - ei) ? Je(A, 0) : (Ai |= n)), PA(A, e));
}
function cs(A, e) {
  e === 0 && ((A.mode & 1) === 0 ? (e = 1) : ((e = Pr), (Pr <<= 1), (Pr & 130023424) === 0 && (Pr = 4194304)));
  var n = hA();
  ((A = ie(A, e)), A !== null && (Ht(A, e, n), PA(A, n)));
}
function t1(A) {
  var e = A.memoizedState,
    n = 0;
  (e !== null && (n = e.retryLane), cs(A, n));
}
function r1(A, e) {
  var n = 0;
  switch (A.tag) {
    case 13:
      var { stateNode: t, memoizedState: r } = A;
      r !== null && (n = r.retryLane);
      break;
    case 19:
      t = A.stateNode;
      break;
    default:
      throw Error(E(314));
  }
  (t !== null && t.delete(e), cs(A, n));
}
function ds(A, e) {
  return Uf(A, e);
}
function l1(A, e, n, t) {
  ((this.tag = A),
    (this.key = n),
    (this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = e),
    (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
    (this.mode = t),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function QA(A, e, n, t) {
  return new l1(A, e, n, t);
}
function li(A) {
  return ((A = A.prototype), !(!A || !A.isReactComponent));
}
function u1(A) {
  if (typeof A === "function") return li(A) ? 1 : 0;
  if (A !== void 0 && A !== null) {
    if (((A = A.$$typeof), A === Po)) return 11;
    if (A === ko) return 14;
  }
  return 2;
}
function Te(A, e) {
  var n = A.alternate;
  return (
    n === null ? ((n = QA(A.tag, e, A.key, A.mode)), (n.elementType = A.elementType), (n.type = A.type), (n.stateNode = A.stateNode), (n.alternate = A), (A.alternate = n)) : ((n.pendingProps = e), (n.type = A.type), (n.flags = 0), (n.subtreeFlags = 0), (n.deletions = null)),
    (n.flags = A.flags & 14680064),
    (n.childLanes = A.childLanes),
    (n.lanes = A.lanes),
    (n.child = A.child),
    (n.memoizedProps = A.memoizedProps),
    (n.memoizedState = A.memoizedState),
    (n.updateQueue = A.updateQueue),
    (e = A.dependencies),
    (n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
    (n.sibling = A.sibling),
    (n.index = A.index),
    (n.ref = A.ref),
    n
  );
}
function Gr(A, e, n, t, r, l) {
  var u = 2;
  if (((t = A), typeof A === "function")) li(A) && (u = 1);
  else if (typeof A === "string") u = 5;
  else
    A: switch (A) {
      case pn:
        return je(n.children, r, l, e);
      case zo:
        ((u = 8), (r |= 8));
        break;
      case Cu:
        return ((A = QA(12, n, e, r | 2)), (A.elementType = Cu), (A.lanes = l), A);
      case Su:
        return ((A = QA(13, n, e, r)), (A.elementType = Su), (A.lanes = l), A);
      case Du:
        return ((A = QA(19, n, e, r)), (A.elementType = Du), (A.lanes = l), A);
      case zf:
        return Cl(n, r, l, e);
      default:
        if (typeof A === "object" && A !== null)
          switch (A.$$typeof) {
            case Nf:
              u = 10;
              break A;
            case Ef:
              u = 9;
              break A;
            case Po:
              u = 11;
              break A;
            case ko:
              u = 14;
              break A;
            case ge:
              ((u = 16), (t = null));
              break A;
          }
        throw Error(E(130, A == null ? A : typeof A, ""));
    }
  return ((e = QA(u, n, e, r)), (e.elementType = A), (e.type = t), (e.lanes = l), e);
}
function je(A, e, n, t) {
  return ((A = QA(7, A, t, e)), (A.lanes = n), A);
}
function Cl(A, e, n, t) {
  return ((A = QA(22, A, t, e)), (A.elementType = zf), (A.lanes = n), (A.stateNode = { isHidden: !1 }), A);
}
function zu(A, e, n) {
  return ((A = QA(6, A, null, e)), (A.lanes = n), A);
}
function Pu(A, e, n) {
  return ((e = QA(4, A.children !== null ? A.children : [], A.key, e)), (e.lanes = n), (e.stateNode = { containerInfo: A.containerInfo, pendingChildren: null, implementation: A.implementation }), e);
}
function o1(A, e, n, t, r) {
  ((this.tag = e),
    (this.containerInfo = A),
    (this.finishedWork = this.pingCache = this.current = this.pendingChildren = null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = iu(0)),
    (this.expirationTimes = iu(-1)),
    (this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0),
    (this.entanglements = iu(0)),
    (this.identifierPrefix = t),
    (this.onRecoverableError = r),
    (this.mutableSourceEagerHydrationData = null));
}
function ui(A, e, n, t, r, l, u, o, a) {
  return ((A = new o1(A, e, n, o, a)), e === 1 ? ((e = 1), l === !0 && (e |= 8)) : (e = 0), (l = QA(3, null, null, e)), (A.current = l), (l.stateNode = A), (l.memoizedState = { element: t, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }), Zo(l), A);
}
function i1(A, e, n) {
  var t = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: dn, key: t == null ? null : "" + t, children: A, containerInfo: e, implementation: n };
}
function ps(A) {
  if (!A) return Me;
  A = A._reactInternals;
  A: {
    if (tn(A) !== A || A.tag !== 1) throw Error(E(170));
    var e = A;
    do {
      switch (e.tag) {
        case 3:
          e = e.stateNode.context;
          break A;
        case 1:
          if (zA(e.type)) {
            e = e.stateNode.__reactInternalMemoizedMergedChildContext;
            break A;
          }
      }
      e = e.return;
    } while (e !== null);
    throw Error(E(171));
  }
  if (A.tag === 1) {
    var n = A.type;
    if (zA(n)) return pc(A, n, e);
  }
  return e;
}
function vs(A, e, n, t, r, l, u, o, a) {
  return ((A = ui(n, t, !0, A, r, l, u, o, a)), (A.context = ps(null)), (n = A.current), (t = hA()), (r = Xe(n)), (l = le(t, r)), (l.callback = e !== void 0 && e !== null ? e : null), We(n, l, r), (A.current.lanes = r), Ht(A, r, t), PA(A, t), A);
}
function Sl(A, e, n, t) {
  var r = e.current,
    l = hA(),
    u = Xe(r);
  return ((n = ps(n)), e.context === null ? (e.context = n) : (e.pendingContext = n), (e = le(l, u)), (e.payload = { element: A }), (t = t === void 0 ? null : t), t !== null && (e.callback = t), (A = We(r, e, u)), A !== null && (GA(A, r, u, l), Br(A, r, u)), u);
}
function vl(A) {
  if (((A = A.current), !A.child)) return null;
  switch (A.child.tag) {
    case 5:
      return A.child.stateNode;
    default:
      return A.child.stateNode;
  }
}
function hf(A, e) {
  if (((A = A.memoizedState), A !== null && A.dehydrated !== null)) {
    var n = A.retryLane;
    A.retryLane = n !== 0 && n < e ? n : e;
  }
}
function oi(A, e) {
  (hf(A, e), (A = A.alternate) && hf(A, e));
}
function a1() {
  return null;
}
function ii(A) {
  this._internalRoot = A;
}
function Dl(A) {
  this._internalRoot = A;
}
function ai(A) {
  return !(!A || (A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11));
}
function Wl(A) {
  return !(!A || (A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11 && (A.nodeType !== 8 || A.nodeValue !== " react-mount-point-unstable ")));
}
function mf() {}
function f1(A, e, n, t, r) {
  if (r) {
    if (typeof t === "function") {
      var l = t;
      t = function () {
        var s = vl(u);
        l.call(s);
      };
    }
    var u = vs(e, t, A, 0, null, !1, !1, "", mf);
    return ((A._reactRootContainer = u), (A[oe] = u.current), Qt(A.nodeType === 8 ? A.parentNode : A), en(), u);
  }
  for (; (r = A.lastChild);) A.removeChild(r);
  if (typeof t === "function") {
    var o = t;
    t = function () {
      var s = vl(a);
      o.call(s);
    };
  }
  var a = ui(A, 0, !1, null, null, !1, !1, "", mf);
  return (
    (A._reactRootContainer = a),
    (A[oe] = a.current),
    Qt(A.nodeType === 8 ? A.parentNode : A),
    en(function () {
      Sl(e, a, n, t);
    }),
    a
  );
}
function Ll(A, e, n, t, r) {
  var l = n._reactRootContainer;
  if (l) {
    var u = l;
    if (typeof r === "function") {
      var o = r;
      r = function () {
        var a = vl(u);
        o.call(a);
      };
    }
    Sl(e, u, A, r);
  } else u = f1(n, e, A, r, t);
  return vl(u);
}
var gf,
  O,
  wf,
  kt,
  ue,
  ku,
  dv,
  pa,
  va,
  uA,
  wo,
  fe,
  wr,
  dn,
  pn,
  zo,
  Cu,
  Nf,
  Ef,
  Po,
  Su,
  Du,
  ko,
  ge,
  zf,
  ya,
  q,
  ru,
  lu = !1,
  at,
  Er,
  Wf,
  yt,
  wv,
  Nv,
  Fu = null,
  Ku = null,
  Cn = null,
  Sn = null,
  ou = !1,
  Bu = !1,
  Ze,
  ht = !1,
  xr = null,
  qr = !1,
  Uu = null,
  zv,
  Uf,
  za,
  Sv,
  Dv,
  j,
  Wv,
  So,
  Vf,
  Jr,
  Lv,
  Hf,
  yl = null,
  $A = null,
  OA,
  Tv,
  Qv,
  zr = 64,
  Pr = 4194304,
  B = 0,
  Gf,
  Wo,
  If,
  xf,
  qf,
  Hu = !1,
  kr,
  ke = null,
  Ce = null,
  Se = null,
  Dt,
  Wt,
  Ne,
  Kv,
  Dn,
  br = !0,
  _r = null,
  ze = null,
  Xo = null,
  Yr = null,
  Kn,
  To,
  Zt,
  Zv,
  au,
  fu,
  rt,
  hl,
  Sa,
  Ov,
  Gv,
  Iv,
  cu,
  xv,
  qv,
  Jv,
  jv,
  bv,
  Da,
  _v,
  $v,
  A0,
  n0,
  t0,
  r0,
  Wa,
  l0,
  u0,
  o0,
  i0,
  a0,
  f0,
  c0,
  Mo,
  mt = null,
  s0,
  _f,
  La,
  Xa = !1,
  vn = !1,
  v0,
  gt = null,
  Xt = null,
  nc = !1,
  ct,
  st,
  Kr,
  IA,
  P0,
  yn = null,
  Ou = null,
  wt = null,
  Gu = !1,
  hn,
  su,
  uc,
  oc,
  ic,
  ac,
  fc,
  cc,
  Fa,
  pt,
  Iu,
  xu,
  dt,
  vt,
  k0,
  Dr,
  C0,
  S0,
  qu = null,
  Ju = null,
  bu,
  D0,
  Va,
  W0,
  Bn,
  _A,
  Rt,
  oe,
  _u,
  X0,
  T0,
  $u,
  gn = -1,
  Me,
  sA,
  EA,
  be,
  ne = null,
  Nl = !1,
  yu = !1,
  wn,
  Nn = 0,
  tl = null,
  rl = 0,
  XA,
  TA = 0,
  _e = null,
  te = 1,
  re = "",
  SA = null,
  CA = null,
  Z = !1,
  ZA = null,
  M0,
  Mn,
  wc,
  ll,
  ul = null,
  En = null,
  Bo = null,
  xe = null,
  we = !1,
  Gt,
  Ae,
  Yt,
  Ft,
  I,
  hu,
  Ur,
  mu,
  $e = 0,
  x = null,
  $ = null,
  nA = null,
  al = !1,
  Nt = !1,
  Kt = 0,
  R0 = 0,
  fl,
  B0,
  U0,
  V0,
  zl,
  H0,
  Z0,
  NA = !1,
  io,
  _c,
  fo,
  $c,
  As,
  Qr = !1,
  cA = !1,
  q0,
  S = null,
  af = !1,
  rA = null,
  HA = !1,
  b0,
  cl,
  $o,
  MA,
  Y = 0,
  tA = null,
  b = null,
  lA = 0,
  kA = 0,
  Pn,
  AA = 0,
  Vt = null,
  An = 0,
  kl = 0,
  Ai = 0,
  zt = null,
  wA = null,
  ei = 0,
  Fn = 1 / 0,
  ee = null,
  sl = !1,
  yo = null,
  Le = null,
  Mr = !1,
  Pe = null,
  dl = 0,
  Pt = 0,
  ho = null,
  Zr = -1,
  Or = 0,
  ss,
  ys,
  c1,
  ot,
  s1,
  sn,
  hs,
  ms = function (A, e) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ai(e)) throw Error(E(200));
    return i1(A, e, null, n);
  },
  gs = function (A, e) {
    if (!ai(A)) throw Error(E(299));
    var n = !1,
      t = "",
      r = ys;
    return (e !== null && e !== void 0 && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (t = e.identifierPrefix), e.onRecoverableError !== void 0 && (r = e.onRecoverableError)), (e = ui(A, 1, !1, null, null, n, !1, t, r)), (A[oe] = e.current), Qt(A.nodeType === 8 ? A.parentNode : A), new ii(e));
  },
  ws = function (A) {
    if (A == null) return null;
    if (A.nodeType === 1) return A;
    var e = A._reactInternals;
    if (e === void 0) {
      if (typeof A.render === "function") throw Error(E(188));
      throw ((A = Object.keys(A).join(",")), Error(E(268, A)));
    }
    return ((A = Kf(e)), (A = A === null ? null : A.stateNode), A);
  },
  Ns = function (A) {
    return en(A);
  },
  Es = function (A, e, n) {
    if (!Wl(e)) throw Error(E(200));
    return Ll(null, A, e, !0, n);
  },
  zs = function (A, e, n) {
    if (!ai(A)) throw Error(E(405));
    var t = (n != null && n.hydratedSources) || null,
      r = !1,
      l = "",
      u = ys;
    if ((n !== null && n !== void 0 && (n.unstable_strictMode === !0 && (r = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), (e = vs(e, null, A, 1, n != null ? n : null, r, !1, l, u)), (A[oe] = e.current), Qt(A), t))
      for (A = 0; A < t.length; A++) ((n = t[A]), (r = n._getVersion), (r = r(n._source)), e.mutableSourceEagerHydrationData == null ? (e.mutableSourceEagerHydrationData = [n, r]) : e.mutableSourceEagerHydrationData.push(n, r));
    return new Dl(e);
  },
  Ps = function (A, e, n) {
    if (!Wl(e)) throw Error(E(200));
    return Ll(null, A, e, !1, n);
  },
  ks = function (A) {
    if (!Wl(A)) throw Error(E(40));
    return A._reactRootContainer
      ? (en(function () {
          Ll(null, null, A, !1, function () {
            ((A._reactRootContainer = null), (A[oe] = null));
          });
        }),
        !0)
      : !1;
  },
  Cs,
  Ss = function (A, e, n, t) {
    if (!Wl(n)) throw Error(E(200));
    if (A == null || A._reactInternals === void 0) throw Error(E(38));
    return Ll(A, e, n, !1, t);
  },
  Ds = "18.3.1-next-f1338f8080-20240426";
var Ws = qd(() => {
  ((gf = Ve(bn(), 1)), (O = Ve(da(), 1)));
  ((wf = new Set()), (kt = {}));
  ((ue = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")),
    (ku = Object.prototype.hasOwnProperty),
    (dv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/),
    (pa = {}),
    (va = {}));
  uA = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (A) {
    uA[A] = new mA(A, 0, !1, A, null, !1, !1);
  });
  [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
  ].forEach(function (A) {
    var e = A[0];
    uA[e] = new mA(e, 1, !1, A[1], null, !1, !1);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (A) {
    uA[A] = new mA(A, 2, !1, A.toLowerCase(), null, !1, !1);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (A) {
    uA[A] = new mA(A, 2, !1, A, null, !1, !1);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (A) {
    uA[A] = new mA(A, 3, !1, A.toLowerCase(), null, !1, !1);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function (A) {
    uA[A] = new mA(A, 3, !0, A, null, !1, !1);
  });
  ["capture", "download"].forEach(function (A) {
    uA[A] = new mA(A, 4, !1, A, null, !1, !1);
  });
  ["cols", "rows", "size", "span"].forEach(function (A) {
    uA[A] = new mA(A, 6, !1, A, null, !1, !1);
  });
  ["rowSpan", "start"].forEach(function (A) {
    uA[A] = new mA(A, 5, !1, A.toLowerCase(), null, !1, !1);
  });
  wo = /[\-:]([a-z])/g;
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (A) {
      var e = A.replace(wo, No);
      uA[e] = new mA(e, 1, !1, A, null, !1, !1);
    });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (A) {
    var e = A.replace(wo, No);
    uA[e] = new mA(e, 1, !1, A, "http://www.w3.org/1999/xlink", !1, !1);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function (A) {
    var e = A.replace(wo, No);
    uA[e] = new mA(e, 1, !1, A, "http://www.w3.org/XML/1998/namespace", !1, !1);
  });
  ["tabIndex", "crossOrigin"].forEach(function (A) {
    uA[A] = new mA(A, 1, !1, A.toLowerCase(), null, !1, !1);
  });
  uA.xlinkHref = new mA("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
  ["src", "href", "action", "formAction"].forEach(function (A) {
    uA[A] = new mA(A, 1, !1, A.toLowerCase(), null, !0, !0);
  });
  ((fe = gf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED),
    (wr = Symbol.for("react.element")),
    (dn = Symbol.for("react.portal")),
    (pn = Symbol.for("react.fragment")),
    (zo = Symbol.for("react.strict_mode")),
    (Cu = Symbol.for("react.profiler")),
    (Nf = Symbol.for("react.provider")),
    (Ef = Symbol.for("react.context")),
    (Po = Symbol.for("react.forward_ref")),
    (Su = Symbol.for("react.suspense")),
    (Du = Symbol.for("react.suspense_list")),
    (ko = Symbol.for("react.memo")),
    (ge = Symbol.for("react.lazy")),
    (zf = Symbol.for("react.offscreen")),
    (ya = Symbol.iterator));
  q = Object.assign;
  at = Array.isArray;
  Wf = (function (A) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (e, n, t, r) {
          MSApp.execUnsafeLocalFunction(function () {
            return A(e, n, t, r);
          });
        }
      : A;
  })(function (A, e) {
    if (A.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in A) A.innerHTML = e;
    else {
      ((Er = Er || document.createElement("div")), (Er.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>"));
      for (e = Er.firstChild; A.firstChild;) A.removeChild(A.firstChild);
      for (; e.firstChild;) A.appendChild(e.firstChild);
    }
  });
  ((yt = {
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
    strokeWidth: !0,
  }),
    (wv = ["Webkit", "ms", "Moz", "O"]));
  Object.keys(yt).forEach(function (A) {
    wv.forEach(function (e) {
      ((e = e + A.charAt(0).toUpperCase() + A.substring(1)), (yt[e] = yt[A]));
    });
  });
  Nv = q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  if (ue)
    try {
      ((Ze = {}),
        Object.defineProperty(Ze, "passive", {
          get: function () {
            Bu = !0;
          },
        }),
        window.addEventListener("test", Ze, Ze),
        window.removeEventListener("test", Ze, Ze));
    } catch (A) {
      Bu = !1;
    }
  zv = {
    onError: function (A) {
      ((ht = !0), (xr = A));
    },
  };
  ((Uf = O.unstable_scheduleCallback), (za = O.unstable_cancelCallback), (Sv = O.unstable_shouldYield), (Dv = O.unstable_requestPaint), (j = O.unstable_now), (Wv = O.unstable_getCurrentPriorityLevel), (So = O.unstable_ImmediatePriority), (Vf = O.unstable_UserBlockingPriority), (Jr = O.unstable_NormalPriority), (Lv = O.unstable_LowPriority), (Hf = O.unstable_IdlePriority));
  ((OA = Math.clz32 ? Math.clz32 : Mv), (Tv = Math.log), (Qv = Math.LN2));
  ((kr = []), (Dt = new Map()), (Wt = new Map()), (Ne = []), (Kv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ")));
  Dn = fe.ReactCurrentBatchConfig;
  ((Kn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (A) {
      return A.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  }),
    (To = DA(Kn)),
    (Zt = q({}, Kn, { view: 0, detail: 0 })),
    (Zv = DA(Zt)),
    (hl = q({}, Zt, {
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
      getModifierState: Qo,
      button: 0,
      buttons: 0,
      relatedTarget: function (A) {
        return A.relatedTarget === void 0 ? (A.fromElement === A.srcElement ? A.toElement : A.fromElement) : A.relatedTarget;
      },
      movementX: function (A) {
        if ("movementX" in A) return A.movementX;
        return (A !== rt && (rt && A.type === "mousemove" ? ((au = A.screenX - rt.screenX), (fu = A.screenY - rt.screenY)) : (fu = au = 0), (rt = A)), au);
      },
      movementY: function (A) {
        return "movementY" in A ? A.movementY : fu;
      },
    })),
    (Sa = DA(hl)),
    (Ov = q({}, hl, { dataTransfer: 0 })),
    (Gv = DA(Ov)),
    (Iv = q({}, Zt, { relatedTarget: 0 })),
    (cu = DA(Iv)),
    (xv = q({}, Kn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
    (qv = DA(xv)),
    (Jv = q({}, Kn, {
      clipboardData: function (A) {
        return "clipboardData" in A ? A.clipboardData : window.clipboardData;
      },
    })),
    (jv = DA(Jv)),
    (bv = q({}, Kn, { data: 0 })),
    (Da = DA(bv)),
    (_v = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }),
    ($v = {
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
      224: "Meta",
    }),
    (A0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" }));
  ((n0 = q({}, Zt, {
    key: function (A) {
      if (A.key) {
        var e = _v[A.key] || A.key;
        if (e !== "Unidentified") return e;
      }
      return A.type === "keypress" ? ((A = Fr(A)), A === 13 ? "Enter" : String.fromCharCode(A)) : A.type === "keydown" || A.type === "keyup" ? $v[A.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qo,
    charCode: function (A) {
      return A.type === "keypress" ? Fr(A) : 0;
    },
    keyCode: function (A) {
      return A.type === "keydown" || A.type === "keyup" ? A.keyCode : 0;
    },
    which: function (A) {
      return A.type === "keypress" ? Fr(A) : A.type === "keydown" || A.type === "keyup" ? A.keyCode : 0;
    },
  })),
    (t0 = DA(n0)),
    (r0 = q({}, hl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })),
    (Wa = DA(r0)),
    (l0 = q({}, Zt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Qo })),
    (u0 = DA(l0)),
    (o0 = q({}, Kn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
    (i0 = DA(o0)),
    (a0 = q({}, hl, {
      deltaX: function (A) {
        return "deltaX" in A ? A.deltaX : "wheelDeltaX" in A ? -A.wheelDeltaX : 0;
      },
      deltaY: function (A) {
        return "deltaY" in A ? A.deltaY : "wheelDeltaY" in A ? -A.wheelDeltaY : "wheelDelta" in A ? -A.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    })),
    (f0 = DA(a0)),
    (c0 = [9, 13, 27, 32]),
    (Mo = ue && "CompositionEvent" in window));
  ue && "documentMode" in document && (mt = document.documentMode);
  ((s0 = ue && "TextEvent" in window && !mt), (_f = ue && (!Mo || (mt && 8 < mt && 11 >= mt))), (La = String.fromCharCode(32)));
  v0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  if (ue) {
    if (ue) {
      if (((st = "oninput" in document), !st)) ((Kr = document.createElement("div")), Kr.setAttribute("oninput", "return;"), (st = typeof Kr.oninput === "function"));
      ct = st;
    } else ct = !1;
    nc = ct && (!document.documentMode || 9 < document.documentMode);
  }
  IA = typeof Object.is === "function" ? Object.is : E0;
  P0 = ue && "documentMode" in document && 11 >= document.documentMode;
  ((hn = { animationend: Sr("Animation", "AnimationEnd"), animationiteration: Sr("Animation", "AnimationIteration"), animationstart: Sr("Animation", "AnimationStart"), transitionend: Sr("Transition", "TransitionEnd") }), (su = {}), (uc = {}));
  ue && ((uc = document.createElement("div").style), "AnimationEvent" in window || (delete hn.animationend.animation, delete hn.animationiteration.animation, delete hn.animationstart.animation), "TransitionEvent" in window || delete hn.transitionend.transition);
  ((oc = gl("animationend")),
    (ic = gl("animationiteration")),
    (ac = gl("animationstart")),
    (fc = gl("transitionend")),
    (cc = new Map()),
    (Fa =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      )));
  for (dt = 0; dt < Fa.length; dt++) ((pt = Fa[dt]), (Iu = pt.toLowerCase()), (xu = pt[0].toUpperCase() + pt.slice(1)), Re(Iu, "on" + xu));
  Re(oc, "onAnimationEnd");
  Re(ic, "onAnimationIteration");
  Re(ac, "onAnimationStart");
  Re("dblclick", "onDoubleClick");
  Re("focusin", "onFocus");
  Re("focusout", "onBlur");
  Re(fc, "onTransitionEnd");
  Xn("onMouseEnter", ["mouseout", "mouseover"]);
  Xn("onMouseLeave", ["mouseout", "mouseover"]);
  Xn("onPointerEnter", ["pointerout", "pointerover"]);
  Xn("onPointerLeave", ["pointerout", "pointerover"]);
  nn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  nn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  nn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  nn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  nn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  nn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  ((vt = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")), (k0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(vt))));
  Dr = "_reactListening" + Math.random().toString(36).slice(2);
  ((C0 = /\r\n?/g), (S0 = /\u0000|\uFFFD/g));
  ((bu = typeof setTimeout === "function" ? setTimeout : void 0),
    (D0 = typeof clearTimeout === "function" ? clearTimeout : void 0),
    (Va = typeof Promise === "function" ? Promise : void 0),
    (W0 =
      typeof queueMicrotask === "function"
        ? queueMicrotask
        : typeof Va < "u"
          ? function (A) {
              return Va.resolve(null).then(A).catch(L0);
            }
          : bu));
  ((Bn = Math.random().toString(36).slice(2)), (_A = "__reactFiber$" + Bn), (Rt = "__reactProps$" + Bn), (oe = "__reactContainer$" + Bn), (_u = "__reactEvents$" + Bn), (X0 = "__reactListeners$" + Bn), (T0 = "__reactHandles$" + Bn));
  $u = [];
  ((Me = {}), (sA = Ye(Me)), (EA = Ye(!1)), (be = Me));
  ((wn = []), (XA = []));
  M0 = fe.ReactCurrentBatchConfig;
  ((Mn = gc(!0)), (wc = gc(!1)), (ll = Ye(null)));
  ((Gt = {}), (Ae = Ye(Gt)), (Yt = Ye(Gt)), (Ft = Ye(Gt)));
  I = Ye(0);
  hu = [];
  ((Ur = fe.ReactCurrentDispatcher), (mu = fe.ReactCurrentBatchConfig));
  ((fl = { readContext: RA, useCallback: aA, useContext: aA, useEffect: aA, useImperativeHandle: aA, useInsertionEffect: aA, useLayoutEffect: aA, useMemo: aA, useReducer: aA, useRef: aA, useState: aA, useDebugValue: aA, useDeferredValue: aA, useTransition: aA, useMutableSource: aA, useSyncExternalStore: aA, useId: aA, unstable_isNewReconciler: !1 }),
    (B0 = {
      readContext: RA,
      useCallback: function (A, e) {
        return ((bA().memoizedState = [A, e === void 0 ? null : e]), A);
      },
      useContext: RA,
      useEffect: ba,
      useImperativeHandle: function (A, e, n) {
        return ((n = n !== null && n !== void 0 ? n.concat([A]) : null), Vr(4194308, 4, Mc.bind(null, e, A), n));
      },
      useLayoutEffect: function (A, e) {
        return Vr(4194308, 4, A, e);
      },
      useInsertionEffect: function (A, e) {
        return Vr(4, 2, A, e);
      },
      useMemo: function (A, e) {
        var n = bA();
        return ((e = e === void 0 ? null : e), (A = A()), (n.memoizedState = [A, e]), A);
      },
      useReducer: function (A, e, n) {
        var t = bA();
        return ((e = n !== void 0 ? n(e) : e), (t.memoizedState = t.baseState = e), (A = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: A, lastRenderedState: e }), (t.queue = A), (A = A.dispatch = F0.bind(null, x, A)), [t.memoizedState, A]);
      },
      useRef: function (A) {
        var e = bA();
        return ((A = { current: A }), (e.memoizedState = A));
      },
      useState: ja,
      useDebugValue: bo,
      useDeferredValue: function (A) {
        return (bA().memoizedState = A);
      },
      useTransition: function () {
        var A = ja(!1),
          e = A[0];
        return ((A = Y0.bind(null, A[1])), (bA().memoizedState = A), [e, A]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (A, e, n) {
        var t = x,
          r = bA();
        if (Z) {
          if (n === void 0) throw Error(E(407));
          n = n();
        } else {
          if (((n = e()), tA === null)) throw Error(E(349));
          ($e & 30) !== 0 || Cc(t, e, n);
        }
        r.memoizedState = n;
        var l = { value: n, getSnapshot: e };
        return ((r.queue = l), ba(Dc.bind(null, t, l, A), [A]), (t.flags |= 2048), Ut(9, Sc.bind(null, t, l, n, e), void 0, null), n);
      },
      useId: function () {
        var A = bA(),
          e = tA.identifierPrefix;
        if (Z) {
          var n = re,
            t = te;
          ((n = (t & ~(1 << (32 - OA(t) - 1))).toString(32) + n), (e = ":" + e + "R" + n), (n = Kt++), 0 < n && (e += "H" + n.toString(32)), (e += ":"));
        } else ((n = R0++), (e = ":" + e + "r" + n.toString(32) + ":"));
        return (A.memoizedState = e);
      },
      unstable_isNewReconciler: !1,
    }),
    (U0 = {
      readContext: RA,
      useCallback: Yc,
      useContext: RA,
      useEffect: jo,
      useImperativeHandle: Rc,
      useInsertionEffect: Tc,
      useLayoutEffect: Qc,
      useMemo: Fc,
      useReducer: gu,
      useRef: Xc,
      useState: function () {
        return gu(Bt);
      },
      useDebugValue: bo,
      useDeferredValue: function (A) {
        var e = YA();
        return Kc(e, $.memoizedState, A);
      },
      useTransition: function () {
        var A = gu(Bt)[0],
          e = YA().memoizedState;
        return [A, e];
      },
      useMutableSource: Pc,
      useSyncExternalStore: kc,
      useId: Bc,
      unstable_isNewReconciler: !1,
    }),
    (V0 = {
      readContext: RA,
      useCallback: Yc,
      useContext: RA,
      useEffect: jo,
      useImperativeHandle: Rc,
      useInsertionEffect: Tc,
      useLayoutEffect: Qc,
      useMemo: Fc,
      useReducer: wu,
      useRef: Xc,
      useState: function () {
        return wu(Bt);
      },
      useDebugValue: bo,
      useDeferredValue: function (A) {
        var e = YA();
        return $ === null ? (e.memoizedState = A) : Kc(e, $.memoizedState, A);
      },
      useTransition: function () {
        var A = wu(Bt)[0],
          e = YA().memoizedState;
        return [A, e];
      },
      useMutableSource: Pc,
      useSyncExternalStore: kc,
      useId: Bc,
      unstable_isNewReconciler: !1,
    }));
  zl = {
    isMounted: function (A) {
      return (A = A._reactInternals) ? tn(A) === A : !1;
    },
    enqueueSetState: function (A, e, n) {
      A = A._reactInternals;
      var t = hA(),
        r = Xe(A),
        l = le(t, r);
      ((l.payload = e), n !== void 0 && n !== null && (l.callback = n), (e = We(A, l, r)), e !== null && (GA(e, A, r, t), Br(e, A, r)));
    },
    enqueueReplaceState: function (A, e, n) {
      A = A._reactInternals;
      var t = hA(),
        r = Xe(A),
        l = le(t, r);
      ((l.tag = 1), (l.payload = e), n !== void 0 && n !== null && (l.callback = n), (e = We(A, l, r)), e !== null && (GA(e, A, r, t), Br(e, A, r)));
    },
    enqueueForceUpdate: function (A, e) {
      A = A._reactInternals;
      var n = hA(),
        t = Xe(A),
        r = le(n, t);
      ((r.tag = 2), e !== void 0 && e !== null && (r.callback = e), (e = We(A, r, t)), e !== null && (GA(e, A, t, n), Br(e, A, t)));
    },
  };
  H0 = typeof WeakMap === "function" ? WeakMap : Map;
  Z0 = fe.ReactCurrentOwner;
  io = { dehydrated: null, treeContext: null, retryLane: 0 };
  _c = function (A, e) {
    for (var n = e.child; n !== null;) {
      if (n.tag === 5 || n.tag === 6) A.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === e) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  };
  fo = function () {};
  $c = function (A, e, n, t) {
    var r = A.memoizedProps;
    if (r !== t) {
      ((A = e.stateNode), qe(Ae.current));
      var l = null;
      switch (n) {
        case "input":
          ((r = Lu(A, r)), (t = Lu(A, t)), (l = []));
          break;
        case "select":
          ((r = q({}, r, { value: void 0 })), (t = q({}, t, { value: void 0 })), (l = []));
          break;
        case "textarea":
          ((r = Qu(A, r)), (t = Qu(A, t)), (l = []));
          break;
        default:
          typeof r.onClick !== "function" && typeof t.onClick === "function" && (A.onclick = Al);
      }
      Ru(n, t);
      var u;
      n = null;
      for (s in r)
        if (!t.hasOwnProperty(s) && r.hasOwnProperty(s) && r[s] != null)
          if (s === "style") {
            var o = r[s];
            for (u in o) o.hasOwnProperty(u) && (n || (n = {}), (n[u] = ""));
          } else s !== "dangerouslySetInnerHTML" && s !== "children" && s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (kt.hasOwnProperty(s) ? l || (l = []) : (l = l || []).push(s, null));
      for (s in t) {
        var a = t[s];
        if (((o = r != null ? r[s] : void 0), t.hasOwnProperty(s) && a !== o && (a != null || o != null)))
          if (s === "style")
            if (o) {
              for (u in o) !o.hasOwnProperty(u) || (a && a.hasOwnProperty(u)) || (n || (n = {}), (n[u] = ""));
              for (u in a) a.hasOwnProperty(u) && o[u] !== a[u] && (n || (n = {}), (n[u] = a[u]));
            } else (n || (l || (l = []), l.push(s, n)), (n = a));
          else
            s === "dangerouslySetInnerHTML"
              ? ((a = a ? a.__html : void 0), (o = o ? o.__html : void 0), a != null && o !== a && (l = l || []).push(s, a))
              : s === "children"
                ? (typeof a !== "string" && typeof a !== "number") || (l = l || []).push(s, "" + a)
                : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && (kt.hasOwnProperty(s) ? (a != null && s === "onScroll" && V("scroll", A), l || o === a || (l = [])) : (l = l || []).push(s, a));
      }
      n && (l = l || []).push("style", n);
      var s = l;
      if ((e.updateQueue = s)) e.flags |= 4;
    }
  };
  As = function (A, e, n, t) {
    n !== t && (e.flags |= 4);
  };
  q0 = typeof WeakSet === "function" ? WeakSet : Set;
  ((b0 = Math.ceil), (cl = fe.ReactCurrentDispatcher), ($o = fe.ReactCurrentOwner), (MA = fe.ReactCurrentBatchConfig), (Pn = Ye(0)));
  ss = function (A, e, n) {
    if (A !== null)
      if (A.memoizedProps !== e.pendingProps || EA.current) NA = !0;
      else {
        if ((A.lanes & n) === 0 && (e.flags & 128) === 0) return ((NA = !1), G0(A, e, n));
        NA = (A.flags & 131072) !== 0 ? !0 : !1;
      }
    else ((NA = !1), Z && (e.flags & 1048576) !== 0 && yc(e, rl, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 2:
        var t = e.type;
        (Hr(A, e), (A = e.pendingProps));
        var r = Tn(e, sA.current);
        (Wn(e, n), (r = qo(null, e, t, A, r, n)));
        var l = Jo();
        return (
          (e.flags |= 1),
          typeof r === "object" && r !== null && typeof r.render === "function" && r.$$typeof === void 0
            ? ((e.tag = 1), (e.memoizedState = null), (e.updateQueue = null), zA(t) ? ((l = !0), nl(e)) : (l = !1), (e.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null), Zo(e), (r.updater = zl), (e.stateNode = r), (r._reactInternals = e), ro(e, t, A, n), (e = oo(null, e, t, !0, l, n)))
            : ((e.tag = 0), Z && l && Yo(e), yA(null, e, r, n), (e = e.child)),
          e
        );
      case 16:
        t = e.elementType;
        A: {
          switch ((Hr(A, e), (A = e.pendingProps), (r = t._init), (t = r(t._payload)), (e.type = t), (r = e.tag = u1(t)), (A = VA(t, A)), r)) {
            case 0:
              e = uo(null, e, t, A, n);
              break A;
            case 1:
              e = lf(null, e, t, A, n);
              break A;
            case 11:
              e = tf(null, e, t, A, n);
              break A;
            case 14:
              e = rf(null, e, t, VA(t.type, A), n);
              break A;
          }
          throw Error(E(306, t, ""));
        }
        return e;
      case 0:
        return ((t = e.type), (r = e.pendingProps), (r = e.elementType === t ? r : VA(t, r)), uo(A, e, t, r, n));
      case 1:
        return ((t = e.type), (r = e.pendingProps), (r = e.elementType === t ? r : VA(t, r)), lf(A, e, t, r, n));
      case 3:
        A: {
          if ((Jc(e), A === null)) throw Error(E(387));
          ((t = e.pendingProps), (l = e.memoizedState), (r = l.element), Ec(A, e), ol(e, t, null, n));
          var u = e.memoizedState;
          if (((t = u.element), l.isDehydrated))
            if (((l = { element: t, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }), (e.updateQueue.baseState = l), (e.memoizedState = l), e.flags & 256)) {
              ((r = Yn(Error(E(423)), e)), (e = uf(A, e, t, n, r)));
              break A;
            } else if (t !== r) {
              ((r = Yn(Error(E(424)), e)), (e = uf(A, e, t, n, r)));
              break A;
            } else for (CA = De(e.stateNode.containerInfo.firstChild), SA = e, Z = !0, ZA = null, n = wc(e, null, t, n), e.child = n; n;) ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Qn(), t === r)) {
              e = ae(A, e, n);
              break A;
            }
            yA(A, e, t, n);
          }
          e = e.child;
        }
        return e;
      case 5:
        return (zc(e), A === null && eo(e), (t = e.type), (r = e.pendingProps), (l = A !== null ? A.memoizedProps : null), (u = r.children), ju(t, r) ? (u = null) : l !== null && ju(t, l) && (e.flags |= 32), qc(A, e), yA(A, e, u, n), e.child);
      case 6:
        return (A === null && eo(e), null);
      case 13:
        return jc(A, e, n);
      case 4:
        return (Oo(e, e.stateNode.containerInfo), (t = e.pendingProps), A === null ? (e.child = Mn(e, null, t, n)) : yA(A, e, t, n), e.child);
      case 11:
        return ((t = e.type), (r = e.pendingProps), (r = e.elementType === t ? r : VA(t, r)), tf(A, e, t, r, n));
      case 7:
        return (yA(A, e, e.pendingProps, n), e.child);
      case 8:
        return (yA(A, e, e.pendingProps.children, n), e.child);
      case 12:
        return (yA(A, e, e.pendingProps.children, n), e.child);
      case 10:
        A: {
          if (((t = e.type._context), (r = e.pendingProps), (l = e.memoizedProps), (u = r.value), U(ll, t._currentValue), (t._currentValue = u), l !== null))
            if (IA(l.value, u)) {
              if (l.children === r.children && !EA.current) {
                e = ae(A, e, n);
                break A;
              }
            } else
              for (l = e.child, l !== null && (l.return = e); l !== null;) {
                var o = l.dependencies;
                if (o !== null) {
                  u = l.child;
                  for (var a = o.firstContext; a !== null;) {
                    if (a.context === t) {
                      if (l.tag === 1) {
                        ((a = le(-1, n & -n)), (a.tag = 2));
                        var s = l.updateQueue;
                        if (s !== null) {
                          s = s.shared;
                          var m = s.pending;
                          (m === null ? (a.next = a) : ((a.next = m.next), (m.next = a)), (s.pending = a));
                        }
                      }
                      ((l.lanes |= n), (a = l.alternate), a !== null && (a.lanes |= n), no(l.return, n, e), (o.lanes |= n));
                      break;
                    }
                    a = a.next;
                  }
                } else if (l.tag === 10) u = l.type === e.type ? null : l.child;
                else if (l.tag === 18) {
                  if (((u = l.return), u === null)) throw Error(E(341));
                  ((u.lanes |= n), (o = u.alternate), o !== null && (o.lanes |= n), no(u, n, e), (u = l.sibling));
                } else u = l.child;
                if (u !== null) u.return = l;
                else
                  for (u = l; u !== null;) {
                    if (u === e) {
                      u = null;
                      break;
                    }
                    if (((l = u.sibling), l !== null)) {
                      ((l.return = u.return), (u = l));
                      break;
                    }
                    u = u.return;
                  }
                l = u;
              }
          (yA(A, e, r.children, n), (e = e.child));
        }
        return e;
      case 9:
        return ((r = e.type), (t = e.pendingProps.children), Wn(e, n), (r = RA(r)), (t = t(r)), (e.flags |= 1), yA(A, e, t, n), e.child);
      case 14:
        return ((t = e.type), (r = VA(t, e.pendingProps)), (r = VA(t.type, r)), rf(A, e, t, r, n));
      case 15:
        return Ic(A, e, e.type, e.pendingProps, n);
      case 17:
        return ((t = e.type), (r = e.pendingProps), (r = e.elementType === t ? r : VA(t, r)), Hr(A, e), (e.tag = 1), zA(t) ? ((A = !0), nl(e)) : (A = !1), Wn(e, n), Zc(e, t, r), ro(e, t, r, n), oo(null, e, t, !0, A, n));
      case 19:
        return bc(A, e, n);
      case 22:
        return xc(A, e, n);
    }
    throw Error(E(156, e.tag));
  };
  ys =
    typeof reportError === "function"
      ? reportError
      : function (A) {
          console.error(A);
        };
  Dl.prototype.render = ii.prototype.render = function (A) {
    var e = this._internalRoot;
    if (e === null) throw Error(E(409));
    Sl(A, e, null, null);
  };
  Dl.prototype.unmount = ii.prototype.unmount = function () {
    var A = this._internalRoot;
    if (A !== null) {
      this._internalRoot = null;
      var e = A.containerInfo;
      (en(function () {
        Sl(null, A, null, null);
      }),
        (e[oe] = null));
    }
  };
  Dl.prototype.unstable_scheduleHydration = function (A) {
    if (A) {
      var e = xf();
      A = { blockedOn: null, target: A, priority: e };
      for (var n = 0; n < Ne.length && e !== 0 && e < Ne[n].priority; n++);
      (Ne.splice(n, 0, A), n === 0 && Jf(A));
    }
  };
  Gf = function (A) {
    switch (A.tag) {
      case 3:
        var e = A.stateNode;
        if (e.current.memoizedState.isDehydrated) {
          var n = ft(e.pendingLanes);
          n !== 0 && (Do(e, n | 1), PA(e, j()), (Y & 6) === 0 && ((Fn = j() + 500), Fe()));
        }
        break;
      case 13:
        (en(function () {
          var t = ie(A, 1);
          if (t !== null) {
            var r = hA();
            GA(t, A, 1, r);
          }
        }),
          oi(A, 1));
    }
  };
  Wo = function (A) {
    if (A.tag === 13) {
      var e = ie(A, 134217728);
      if (e !== null) {
        var n = hA();
        GA(e, A, 134217728, n);
      }
      oi(A, 134217728);
    }
  };
  If = function (A) {
    if (A.tag === 13) {
      var e = Xe(A),
        n = ie(A, e);
      if (n !== null) {
        var t = hA();
        GA(n, A, e, t);
      }
      oi(A, e);
    }
  };
  xf = function () {
    return B;
  };
  qf = function (A, e) {
    var n = B;
    try {
      return ((B = A), e());
    } finally {
      B = n;
    }
  };
  Ku = function (A, e, n) {
    switch (e) {
      case "input":
        if ((Xu(A, n), (e = n.name), n.type === "radio" && e != null)) {
          for (n = A; n.parentNode;) n = n.parentNode;
          n = n.querySelectorAll("input[name=" + JSON.stringify("" + e) + '][type="radio"]');
          for (e = 0; e < n.length; e++) {
            var t = n[e];
            if (t !== A && t.form === A.form) {
              var r = wl(t);
              if (!r) throw Error(E(90));
              (kf(t), Xu(t, r));
            }
          }
        }
        break;
      case "textarea":
        Sf(A, n);
        break;
      case "select":
        ((e = n.value), e != null && kn(A, !!n.multiple, e, !1));
    }
  };
  Mf = ni;
  Rf = en;
  ((c1 = { usingClientEntryPoint: !1, Events: [Ot, mn, wl, Tf, Qf, ni] }),
    (ot = { findFiberByHostInstance: Ie, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }),
    (s1 = {
      bundleType: ot.bundleType,
      version: ot.version,
      rendererPackageName: ot.rendererPackageName,
      rendererConfig: ot.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: fe.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (A) {
        return ((A = Kf(A)), A === null ? null : A.stateNode);
      },
      findFiberByHostInstance: ot.findFiberByHostInstance || a1,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    }));
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    if (((sn = __REACT_DEVTOOLS_GLOBAL_HOOK__), !sn.isDisabled && sn.supportsFiber))
      try {
        ((yl = sn.inject(s1)), ($A = sn));
      } catch (A) {}
  }
  ((hs = c1), (Cs = ni));
});
var Ts = ar((L1, Xs) => {
  Ws();
  function Ls() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ls);
    } catch (A) {
      console.error(A);
    }
  }
  (Ls(), (Xs.exports = fi));
});
var Qs = ar((p1) => {
  var It = Ve(Ts(), 1);
  ((p1.createRoot = It.createRoot), (p1.hydrateRoot = It.hydrateRoot));
  var d1;
});
var Hs = Ve(bn(), 1),
  Zs = Ve(Qs(), 1);
var X = Ve(bn(), 1);
var Ms = "./icons/hero-original.webp";
var Rs = Ve(bn(), 1),
  v1 = Symbol.for("react.element"),
  y1 = Symbol.for("react.fragment"),
  h1 = Object.prototype.hasOwnProperty,
  m1 = Rs.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  g1 = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ys(A, e, n) {
  var t,
    r = {},
    l = null,
    u = null;
  (n !== void 0 && (l = "" + n), e.key !== void 0 && (l = "" + e.key), e.ref !== void 0 && (u = e.ref));
  for (t in e) h1.call(e, t) && !g1.hasOwnProperty(t) && (r[t] = e[t]);
  if (A && A.defaultProps) for (t in ((e = A.defaultProps), e)) r[t] === void 0 && (r[t] = e[t]);
  return { $$typeof: v1, type: A, key: l, ref: u, props: r, _owner: m1.current };
}
var ce = y1,
  c = Ys,
  y = Ys;
var se = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." },
  Fs = {
    A: "ANCHOR",
    B: "BOAT",
    C: "CAPTAIN",
    D: "DOLPHIN",
    E: "EEL",
    F: "FOG",
    G: "GULL",
    H: "HARBOUR",
    I: "ISLAND",
    J: "JELLYFISH",
    K: "KRAKEN",
    L: "LAMP",
    M: "MERMAID",
    N: "NORTH",
    O: "OCEAN",
    P: "PIRATE",
    Q: "QUEEN",
    R: "RADIO",
    S: "SHIP",
    T: "TIDE",
    U: "U-BOAT",
    V: "VESSEL",
    W: "WHALE",
    X: "X-RAY",
    Y: "YACHT",
    Z: "ZULU",
    0: "ZERO",
    1: "ONE",
    2: "TWO",
    3: "THREE",
    4: "FOUR",
    5: "FIVE",
    6: "SIX",
    7: "SEVEN",
    8: "EIGHT",
    9: "NINE",
  },
  Ks = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
  gA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  w1 = "0123456789".split(""),
  xt = [
    { id: "whale", label: "\uD83D\uDC33 Whale", line: "The whale hums a very off-key sea shanty!", clean: "Shoo Whale" },
    { id: "parrot", label: "\uD83E\uDD9C Parrot", line: "Squawk! The parrot keeps repeating your last signal!", clean: "Shoo Parrot" },
    { id: "alien", label: "\uD83D\uDC7D Alien", line: "Bleep bloop! The alien is beaming in static!", clean: "Shoo Alien" },
    { id: "crab", label: "\uD83E\uDD80 Crab DJ", line: "The crab DJ drops a beat right over the signal!", clean: "Shoo Crab DJ" },
    { id: "ghost", label: "\uD83D\uDC7B Ghost Ship", line: "Woooo! The ghost ship drifts through the frequency!", clean: "Shoo Ghost Ship" },
  ],
  N1 = [
    { code: "... --- ...", label: "SOS", meaning: "Distress" },
    { code: "--... ...--", label: "73", meaning: "Best regards" },
    { code: "--.- --.- --.-", label: "QQQ", meaning: "Unknown" },
  ],
  Bs = [
    "SHIP",
    "WHALE",
    "OCEAN",
    "RADIO",
    "ANCHOR",
    "CAPTAIN",
    "BOAT",
    "FOG",
    "GULL",
    "HARBOUR",
    "ISLAND",
    "JELLYFISH",
    "KRAKEN",
    "LAMP",
    "MERMAID",
    "NORTH",
    "PIRATE",
    "QUEEN",
    "TIDE",
    "VESSEL",
    "YACHT",
    "ZULU",
    "DOLPHIN",
    "EEL",
    "SEA",
    "SOS",
    "HELP",
    "GO",
    "NORTH",
    "SOUTH",
    "EAST",
    "WEST",
    "SHIP AT SEA",
    "HELP ME",
    "GO NORTH",
    "GO WEST",
    "AT SEA",
    "ON WATCH",
    "ALL CLEAR",
    "SHIP AHOY",
    "CALL HOME",
    "TO THE NORTH",
    "SEA FOG",
    "BIG WHALE",
    "CAPTAIN SEA",
  ],
  E1 = [
    { n: 1, rank: "CADET", tier: "JUNIOR", icon: "⚓", color: "bg-[#3E8B84] text-white", chip: "bg-[#3E8B84]" },
    { n: 2, rank: "CADET", tier: "JUNIOR", icon: "\uD83D\uDEDF", color: "bg-[#3E8B84] text-white", chip: "bg-[#3E8B84]" },
    { n: 3, rank: "OFFICER", tier: "INTERMEDIATE", icon: "\uD83C\uDF96️", color: "bg-[#C9A86A] text-[#1E2419]", chip: "bg-[#C9A86A]" },
    { n: 4, rank: "OFFICER", tier: "INTERMEDIATE", icon: "\uD83E\uDDED", color: "bg-[#C9A86A] text-[#1E2419]", chip: "bg-[#C9A86A]" },
    { n: 5, rank: "COMMANDER", tier: "SENIOR", icon: "⭐", color: "bg-[#A83A2E] text-white", chip: "bg-[#A83A2E]" },
    { n: 6, rank: "COMMANDER", tier: "SENIOR", icon: "\uD83D\uDC51", color: "bg-[#A83A2E] text-white", chip: "bg-[#A83A2E]" },
  ];
function xA(A) {
  return Math.min(6, Math.max(1, Math.ceil(A / 10)));
}
function pi(A) {
  return ((A - 1) % 10) + 1;
}
function Us(A) {
  let e = xA(A);
  return e <= 2 ? "JUNIOR" : e <= 4 ? "INTERMEDIATE" : "SENIOR";
}
function z1(A) {
  let e = xA(A);
  return e <= 2 ? "CADET" : e <= 4 ? "OFFICER" : "COMMANDER";
}
function P1(A) {
  let e = xA(A);
  return e <= 2 ? 25 : e <= 4 ? 20 : 15;
}
function Vs(A) {
  let e = (A * 2654435761) % 233280;
  return () => {
    return ((e = (e * 9301 + 49297) % 233280), e / 233280);
  };
}
var runSeed =
  (Math.floor(Math.random() * 7919) + 1) * 34;
function ci(A) {
  let e = Vs(A * 7 + 3 + runSeed),
    n = xA(A),
    t = pi(A),
    r = 1;
  if (n <= 2) r = 1;
  else if (n <= 4) r = 1 + Math.floor(e() * 2);
  else r = 2 + Math.floor(e() * 2);
  if (A === 1) r = 1;
  let l = gA[Math.floor(e() * 26)],
    u = 1 + Math.floor(e() * 20),
    o = n <= 2 ? ["N", "E", "S", "W"][Math.floor(e() * 4)] : Ks[Math.floor(e() * Ks.length)],
    a = ["count", "location", "direction"];
  if (A === 1) a = ["location"];
  else if (n <= 2) {
    let w = [...["count", "location", "direction"]].sort(() => e() - 0.5),
      P = A <= 10 ? 1 : e() > 0.5 ? 2 : 1;
    if (((a = w.slice(0, P)), !a.includes("location") && e() > 0.4)) a = ["location", ...w.filter((R) => R !== "location").slice(0, P - 1)];
  } else if (n <= 4) {
    let w = [...["count", "location", "direction"]].sort(() => e() - 0.5);
    if (((a = w.slice(0, 2)), !a.includes("location"))) a = ["location", w.find((P) => P !== "location")];
  } else a = ["count", "location", "direction"];
  let s = null;
  if (A > 1)
    if (n <= 2) s = e() > 0.82 ? xt[0] : null;
    else if (n <= 4) s = e() > 0.55 ? xt[Math.floor(e() * 2)] : null;
    else s = e() > 0.35 ? xt[Math.floor(e() * xt.length)] : null;
  let m = 0;
  if (n <= 2) m = 0;
  else if (n <= 4) m = Math.floor(e() * 3);
  else m = Math.floor(e() * 6);
  let g = 1 + Math.floor(e() * 9),
    v = `${gA[Math.floor(e() * 26)]}-${1 + Math.floor(e() * 20)}`;
  return { idx: A, count: r, col: l, row: u, direction: o, garbage: s, template: m, hidden: a, decoyCount: g, decoyLoc: v };
}
function k1(A) {
  return A.toUpperCase()
    .split("")
    .filter((e) => se[e])
    .map((e) => se[e])
    .join(" ");
}
function si(A) {
  return A.split("").map((e, n) => {
    if (e === " ") return c("span", { style: { display: "inline-block", width: "7px" }, "aria-hidden": "true" }, n);
    return y("span", { className: e === "-" ? "morse-dash" : "morse-dot", children: [e === "." ? "•" : "—", n < A.length - 1 ? " " : ""] }, n);
  });
}
function _(A) {
  return `${A.col}-${A.row}`;
}
function Xl(A) {
  let e = "SHIP";
  for (let n = 0; n < 12; n++) {
    let t = Bs[Math.floor(Math.random() * Bs.length)];
    if (t !== A) {
      e = t;
      break;
    }
  }
  return e;
}
async function di(A, e) {
  let n = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: A, args: e }) }),
    t = await n.json().catch(() => ({}));
  if (!n.ok || t.error) throw Error(t.error || `Request failed (${n.status})`);
  return t.data;
}
function vi() {
  let [A, e] = X.useState("landing"),
    [n, t] = X.useState({ level: 1, score: 0, discovered: [], mode: "sound" }),
    [r, l] = X.useState(null),
    [u, o] = X.useState(!1),
    [a, s] = X.useState(!1),
    [m, g] = X.useState(1),
    [v, z] = X.useState(() => ci(1)),
    [w, P] = X.useState({ count: !0, location: !1, direction: !0 }),
    [R, d] = X.useState("location"),
    [f, p] = X.useState(""),
    [N, D] = X.useState(null),
    [W, T] = X.useState(!1),
    [L, G] = X.useState(0),
    [Q, WA] = X.useState(!1),
    [Vy, vy] = X.useState(!1),
    [Ey, ey] = X.useState(!1),
    [Hy, hy] = X.useState(0),
    [Ay, ay] = X.useState(!1),
    [qt, M] = X.useState("Sam: Tap a yellow ??? to hear its signal."),
    [C1, de] = X.useState(!1),
    [Os, Un] = X.useState(!1),
    [Jt, jt] = X.useState(null),
    [oA, rn] = X.useState(null),
    [Vn, yi] = X.useState(!1),
    [hi, Gs] = X.useState(3),
    [Is, xs] = X.useState("The whale salutes you!"),
    [qs, Js] = X.useState("\uD83C\uDF0A Swell rolling in\u2026"),
    pe = X.useRef([]),
    bt = X.useRef(!1),
    [_t, mi] = X.useState(!1),
    [gi, ln] = X.useState(""),
    [js, wi] = X.useState(!1),
    [bs, Ni] = X.useState(["Signal log ready. Decode a mission to add entries."]),
    [Ke, Ei] = X.useState(null),
    [_s, $s] = X.useState(null),
    [Ad, ed] = X.useState(-1),
    Hn = [1, 1.5, 2, 2.5],
    [Zn, $t] = X.useState(1),
    [Ar, Tl] = X.useState({ x: 50, y: 50 }),
    zi = () => {
      let i = Hn.indexOf(Zn);
      if (i < Hn.length - 1) $t(Hn[i + 1]);
    },
    nd = () => {
      let i = Hn.indexOf(Zn);
      if (i > 0) $t(Hn[i - 1]);
      if (Zn <= 1.5) Tl({ x: 50, y: 50 });
    },
    Pi = () => {
      ($t(1), Tl({ x: 50, y: 50 }));
    },
    [On, td] = X.useState(() => Xl()),
    [er, ki] = X.useState(0),
    [Gn, Be] = X.useState(""),
    [Ci, Ql] = X.useState(0),
    [rd, FA] = X.useState("Sam: Listen to the word, then follow the code letter by letter."),
    [ld, In] = X.useState(-1),
    [ud, Si] = X.useState(!1),
    [Ml, nr] = X.useState(!1),
    [Di, Wi] = X.useState(!1),
    Rl = X.useRef(null),
    un = X.useRef(null),
    tr = X.useRef(n);
  tr.current = n;
  let qA = xA(m),
    rr = pi(m),
    Li = Us(m),
    xn = P1(m),
    Yl = `${Li} • Session ${qA} • Mission ${rr}/10`,
    on = rr === 10,
    od = Math.min(60, Math.max(0, n.level - 1)),
    id = n.level >= 61 ? "GRAND COMMANDER" : z1(Math.min(60, n.level)),
    ad = X.useCallback(
      async (i) => {
        try {
          localStorage.setItem("morse-progress-v1", JSON.stringify(i));
        } catch {}
        try {
          if (r) await di("records.replace", { collection: "morse-progress", id: r, value: i });
          else {
            let h = await di("records.create", { collection: "morse-progress", value: i, idempotency_key: "morse-progress-main" });
            if (h?.id) l(h.id);
          }
        } catch {}
      },
      [r],
    );
  (X.useEffect(() => {
    (async () => {
      let saved = null,
        savedId = null;
      try {
        saved = JSON.parse(localStorage.getItem("morse-progress-v1") || "null");
      } catch {}
      if (!saved) {
        try {
          let h = (await di("records.list", { collection: "morse-progress" }))?.records?.[0];
          saved = h?.value || null;
          savedId = h?.id || null;
        } catch {}
      }
      if (saved) {
        let k = saved,
          C = k.level || 1;
        (t({ level: C, score: k.score || 0, discovered: Array.isArray(k.discovered) ? k.discovered : [], mode: k.mode === "vibrate" ? "vibrate" : "sound" }), l(savedId));
        let K = Math.min(60, Math.max(1, C));
        g(K);
        let F = ci(K);
        (z(F), P({ count: !F.hidden.includes("count"), location: !F.hidden.includes("location"), direction: !F.hidden.includes("direction") }), d(F.hidden[0] || "location"));
      } else ay(!0);
      o(!0);
    })();
  }, []),
    X.useEffect(() => {
      if (u) ad(tr.current);
    }, [n.level, n.score, n.discovered, n.mode, u]),
    X.useEffect(() => {
      if (L > 0 && !Q && !Jt && !oA && !Os)
        return (
          (Rl.current = window.setTimeout(() => G((i) => i - 1), 1000)),
          () => {
            if (Rl.current) clearTimeout(Rl.current);
          }
        );
      if (Vy && L === 0 && !Q && !Jt && !oA && !Os) (vy(!1), WA(!0), M("Sam: Signal lost! The ships slipped away. Tap the \uD83D\uDCCD chip for new coordinates."), de(!0));
    }, [L, Vy, w.location, W, Q, Jt, oA, Os]),
    X.useEffect(() => {
      let i = ["\uD83D\uDC0B Whale spotted!", "\uD83C\uDF0A Swell rolling in…", "\uD83D\uDCA5 Distant battle NW...", "\uD83D\uDEA2 Patrol boat passing...", "\uD83D\uDEA2 Cargo ship crossing...", "\uD83D\uDD4A️ Seagulls over the harbour...", "\uD83D\uDC1F Fish jumping near the wrecks...", "\uD83D\uDCA1 Lighthouse beam sweeping..."],
        h = 0,
        k = window.setInterval(() => {
          ((h = (h + 1) % i.length), Js(i[h]));
        }, 4500);
      return () => clearInterval(k);
    }, []));
  let qn = X.useCallback(async (i) => {
      if (tr.current.mode === "vibrate") {
        try {
          navigator.vibrate?.(i === "-" ? 250 : 80);
        } catch {}
        await new Promise((h) => setTimeout(h, i === "-" ? 360 : 120));
        return;
      }
      try {
        if (!un.current) un.current = new (window.AudioContext || window.webkitAudioContext)();
        let h = un.current;
        if (h.state === "suspended") await h.resume();
        let k = h.createOscillator(),
          C = h.createGain();
        (k.connect(C), C.connect(h.destination), (k.frequency.value = 740), (k.type = "sine"), (C.gain.value = 0.12));
        let K = i === "-" ? 0.36 : 0.12,
          F = h.currentTime;
        (k.start(F), C.gain.setValueAtTime(0.12, F), C.gain.exponentialRampToValueAtTime(0.001, F + K), k.stop(F + K + 0.02), await new Promise((dA) => setTimeout(dA, (K + 0.12) * 1000)));
      } catch {}
    }, []),
    ve = X.useCallback(
      async (i) => {
        for (let h of i)
          if (h === "." || h === "-") await qn(h);
          else if (h === " ") await new Promise((k) => setTimeout(k, 220));
      },
      [qn],
    ),
    Xi = X.useCallback(
      async (i, h) => {
        let k = i
          .toUpperCase()
          .split("")
          .filter((C) => se[C]);
        for (let C = 0; C < k.length; C++) (h?.(C), await ve(se[k[C]]), await new Promise((K) => setTimeout(K, 260)));
        h?.(-1);
      },
      [ve],
    ),
    Ti = (i, h) => (i === "count" ? String(h.count) : i === "location" ? _(h) : h.direction),
    lr = (i, h) => k1(Ti(i, h));
  function Jn(i, h = !1) {
    (pe.current.forEach((eA) => clearTimeout(eA)), (pe.current = []), (bt.current = !1), rn(null), yi(!1), Pi(), vy(!1), hy(0));
    let k = ci(i);
    (z(k), g(i));
    let C = { count: !k.hidden.includes("count"), location: !k.hidden.includes("location"), direction: !k.hidden.includes("direction") };
    (P(C), d(k.hidden[0] || "location"), p(""), D(null), T(!1), G(0), WA(!1), mi(!1), ln(""), wi(!1));
    let K = k.hidden[0],
      F = Us(i),
      dA = xA(i),
      pA = pi(i);
    if (i === 1) M("Sam: Only the LOCATION is blank. Tap ??? to hear it.");
    else if (F === "JUNIOR") M("Sam: Key the code, confirm \uD83D\uDCCD, then LAUNCH.");
    else if (F === "INTERMEDIATE") M("Sam: Two blanks this time. Decode both, then confirm and fire.");
    else M("Sam: Multi-ship, confusing signal. Watch for decoys!");
    if ((jt(null), Un(!1), h)) t((eA) => (eA.level < i ? { ...eA, level: i } : eA));
  }
  function fd() {
    (s(!1), t((i) => ({ ...i, level: 1, score: 0 })), Jn(1), e("game"));
  }
  function Qi() {
    let i = Math.min(60, Math.max(1, n.level));
    (Jn(i), e("game"));
  }
  function cd(i) {
    if (!(i === 1 || n.level > (i - 1) * 10 || n.level >= 61)) return;
    let k = xA(Math.min(60, n.level)),
      C = i === k ? Math.min(60, Math.max(1, n.level)) : (i - 1) * 10 + 1;
    (Jn(C), e("game"));
  }
  function sd(i) {
    t((h) => (h.discovered.includes(i) ? h : { ...h, discovered: [...h.discovered, i] }));
  }
  function Fl(i) {
    let h = lr(R, v).replace(/ /g, ""),
      k = i.replace(/ /g, "");
    if (k === h) {
      let C = { ...w, [R]: !0 };
      (P(C), p(""));
      let F = ["count", "location", "direction"].find((dA) => !C[dA]);
      if (R === "location") (G(xn), vy(!0), M(`Sam: Tap \uD83D\uDCCD to confirm — first! ${xn}s on the clock!`), de(!0));
      else if (R === "count") M("Sam: Count decoded! Nice work, Commander.");
      else if (R === "direction") M("Sam: Direction decoded! Ready to confirm + LAUNCH.");
      if (F) d(F);
      else M(`Sam: All decoded! Confirm the \uD83D\uDCCD chip, then LAUNCH! (${Yl})`);
      Ni((dA) => [...dA, `MSG decoded: ${R.toUpperCase()} = ${Ti(R, v)}`]);
    } else if (!h.startsWith(k) || k.length >= h.length) {
      let eA = i.slice(-1) === "." ? "DOT" : "DASH";
      (p(""), M(`Sam: Not quite — that ${eA} breaks the code, so it is cleared. Listen again and key it from the start.`));
    }
  }
  function dd() {
    let i = f + ".";
    (p(i), qn("."), Fl(i));
  }
  function pd() {
    let i = f + "-";
    (p(i), qn("-"), Fl(i));
  }
  function Kl(i) {
    if (w[i]) return;
    (d(i), p(""), ve(lr(i, v)), M(`Sam: Listening to ${i.toUpperCase()}… tap • and — to match it.`));
  }
  function Bl() {
    (Xi(`${v.count} SHIP${v.count === 1 ? "" : "S"} AT ${_(v)} HEADING ${v.direction}`), M("Sam: Replaying the whole message…"));
  }
  function vd() {
    if (w[R]) return;
    if (Hy >= 2) {
      M("Sam: Both hints for this mission are used. Trust your ears, Commander.");
      return;
    }
    (hy(Hy + 1), t((eA) => ({ ...eA, score: Math.max(0, eA.score - 5) })));
    let i = lr(R, v).replace(/ /g, ""),
      h = i.slice(0, f.length + 1);
    if (
      (p(h),
      wi(!0),
      M(
        `Sam: Hint (${Hy + 1}/2, -5 pts) — your code starts ${h
          .split("")
          .map((k) => (k === "-" ? "—" : "•"))
          .join(" ")}`,
      ),
      h === i)
    )
      Fl(h);
  }
  function Mi() {
    if (!v.garbage || _t) return;
    (mi(!0), ln(`✨ ${v.garbage.label} shooed away! +5`), t((i) => ({ ...i, score: i.score + 5 })), M(`Sam: ${v.garbage.line}`), setTimeout(() => ln(""), 2200));
  }
  function yd() {
    (p(""), M("Sam: Cleared. Listen again with ???"));
  }
  function Ri() {
    if (Q) {
      let k = Vs(m * 99 + v.row),
        C = gA[Math.max(0, Math.min(25, gA.indexOf(v.col) + (k() > 0.5 ? 1 : -1) * (1 + Math.floor(k() * 2))))],
        K = Math.max(1, Math.min(20, v.row + (k() > 0.5 ? 1 : -1) * (1 + Math.floor(k() * 2))));
      (z({ ...v, col: C, row: K }), P((F) => ({ ...F, location: !1 })), d("location"), p(""), WA(!1), T(!1), vy(!1), hy(0), t((F) => ({ ...F, score: Math.max(0, F.score - 5) })), M("Sam: Updated coordinates in! Decode the new LOCATION — fresh clock when you do."), de(!1));
      return;
    }
    if (!w.location) {
      M("Sam: Decode LOCATION first, then tap its chip.");
      return;
    }
    (T(!0), de(!1));
    let i = ((gA.indexOf(v.col) + 0.5) / 26) * 100,
      h = ((v.row - 0.5) / 20) * 100;
    (Tl({ x: i, y: h }), $t(2), M(`Sam: ✓ Location confirmed! ${_(v)} centred — now hit LAUNCH!`));
  }
  function hd(i) {
    if ((D(i), w.location && i === _(v) && !W && !Q)) {
      Ri();
      return;
    }
    if (i === _(v) && w.location) M("Sam: That is the target cell!");
    else M("Sam: Crosshair on " + i + ". Keep scanning.");
  }
  let Yi = () => {
      (pe.current.forEach((i) => clearTimeout(i)), (pe.current = []));
    },
    Fi = () => {
      if (bt.current) return;
      ((bt.current = !0), t((i) => ({ ...i, score: i.score + 50 })), ln("\uD83D\uDCA5 DIRECT HIT!"), Ni((i) => [...i, `HIT • ${v.count} SHIP${v.count === 1 ? "" : "S"} at ${_(v)} heading ${v.direction}`]));
    },
    md = async () => {
      try {
        if (tr.current.mode === "vibrate") {
          try {
            navigator.vibrate?.([80, 60, 80, 60, 220]);
          } catch {}
          return;
        }
        if (!un.current) un.current = new (window.AudioContext || window.webkitAudioContext)();
        let i = un.current;
        if (i.state === "suspended") await i.resume();
        let h = i.createOscillator(),
          k = i.createGain();
        (h.connect(k), k.connect(i.destination), (h.type = "sine"));
        let C = i.currentTime;
        (h.frequency.setValueAtTime(520, C), h.frequency.linearRampToValueAtTime(1450, C + 0.9), k.gain.setValueAtTime(0.08, C), k.gain.exponentialRampToValueAtTime(0.001, C + 1), h.start(C), h.stop(C + 1.05));
      } catch {}
    },
    Ki = (i) => {
      if ((Yi(), rn(null), vy(!1), i)) (T(!1), D(null), M("Sam: \uD83D\uDCA6 MISS — DRIP! Crosshair cleared; your decoded coordinates still stand. Re-confirm \uD83D\uDCCD and fire again."));
      else if ((jt("hit"), on && qA === 6)) M("Sam: \uD83C\uDFC6 GRAND COMMANDER! All 6 Sessions complete!");
      else if (on) M(`Sam: \uD83C\uDF89 Session ${qA} complete! Celebration time, Commander!`);
      else M("Sam: Bullseye, Commander!");
    },
    gd = (i) => {
      ((bt.current = !1), yi(i), rn("launch"), G(0), vy(!1), de(!1), Gs(L >= Math.ceil(xn * 0.6) ? 3 : L >= Math.ceil(xn * 0.3) ? 2 : 1));
      let h = ["The whale salutes you!", "Kraken applauds!", "Seagulls cheer overhead!", "The lighthouse blinks approval!"];
      (xs(h[Math.floor(Math.random() * h.length)]),
        M("Sam: MISSILES AWAY!"),
        md(),
        pe.current.push(
          window.setTimeout(() => {
            (rn("flight"), M("Sam: INCOMING..."));
          }, 1500),
        ),
        pe.current.push(
          window.setTimeout(() => {
            if ((rn("hit"), !i)) Fi();
            else ln("\uD83D\uDCA6 MISS — DRIP!");
            M(i ? "Sam: \uD83D\uDCA6 MISS — DRIP!" : "Sam: \uD83D\uDCA5 DIRECT HIT!");
          }, 3500),
        ),
        pe.current.push(
          window.setTimeout(() => {
            if ((rn("celebrate"), !i)) M("Sam: Bullseye, Commander!");
          }, 6000),
        ),
        pe.current.push(
          window.setTimeout(() => {
            Ki(i);
          }, 8000),
        ));
    },
    wd = () => {
      let i = Vn;
      if ((Yi(), !i)) Fi();
      Ki(i);
    };
  function Nd() {
    let i = w.count && w.location && w.direction;
    if (oA) return;
    if (Q) {
      M("Sam: LAUNCH is locked — signal lost. Request new coordinates.");
      return;
    }
    if (!i) {
      (M("Sam: Decode all blanks first — then confirm + LAUNCH!"), de(!0));
      return;
    }
    if (!W) {
      (M("Sam: Tap \uD83D\uDCCD to confirm first!"), de(!0), setTimeout(() => de(!1), 1800));
      return;
    }
    let h = !!(N && N !== _(v));
    gd(h);
  }
  function Ed() {
    if (m >= 60) {
      (t((h) => ({ ...h, level: 61 })), jt(null), Un(!1), e("sessions"), M("Sam: \uD83C\uDFC6 GRAND COMMANDER! All 6 Sessions complete — pick any session from the map to replay."));
      return;
    }
    let i = m + 1;
    if ((Jn(i, !0), rr === 10)) M(`Sam: Session ${qA} complete! On to Session ${xA(i)}.`);
  }
  function zd() {
    if (!w.location) {
      M("Sam: Decode the LOCATION first — then I can mark it on the sea.");
      return;
    }
    (Un(!1), jt(null), D(_(v)), M("Sam: Target marked on the Sea — see the crosshair."));
  }
  let Ul = (w.count ? 1 : 0) + (w.location ? 1 : 0) + (w.direction ? 1 : 0),
    KA = On.split(""),
    Bi = KA.map((i, h) => (i === " " ? -1 : h)).filter((i) => i >= 0),
    Ui = Bi.length,
    Vi = Bi.filter((i) => i < er).length,
    ur = er < KA.length ? er : KA.length,
    ye = KA[ur] || "",
    Ue = ye ? se[ye.toUpperCase()] || "" : "",
    Hi = (i) => {
      let h = i + 1;
      while (h < KA.length && KA[h] === " ") h++;
      return h;
    };
  function Vl(i) {
    (td(i), ki(i.startsWith(" ") ? Hi(-1) : 0), Be(""), In(-1), Si(!1), nr(!1), FA(`Sam: New word — listen and follow the code for “${i}”.`));
  }
  function Zi() {
    Vl(Xl(On));
  }
  function Pd() {
    if (!ye) return;
    (In(ur),
      FA(
        `Sam: Listening to “${ye}” — ${Ue.split("")
          .map((i) => (i === "-" ? "—" : "•"))
          .join(" ")}`,
      ),
      ve(Ue).then(() => In(-1)));
  }
  async function kd() {
    if (Di) return;
    (Wi(!0), FA("Sam: Listen & follow — letter by letter…"));
    for (let i = 0; i < KA.length; i++) {
      let h = KA[i];
      if (h === " ") {
        await new Promise((k) => setTimeout(k, 320));
        continue;
      }
      (In(i), await ve(se[h.toUpperCase()] || ""), await new Promise((k) => setTimeout(k, 260)));
    }
    (In(-1), Wi(!1), FA("Sam: Your turn — follow the code for the highlighted letter."));
  }
  function Cd() {
    let i = Ci + 1;
    if ((Ql(i), i >= 5)) (nr(!0), FA("Sam: ⭐ Training complete — 5 words done! Brilliant work, Commander."));
    else {
      let h = Xl(On);
      (FA("Sam: Word done! ⭐ Next word coming up…"), Vl(h), Ql(i));
    }
  }
  function Oi(i) {
    let h = Ue,
      k = i.replace(/ /g, "");
    if (k === h) {
      Be("");
      let C = Hi(ur);
      if (C >= KA.length) Cd();
      else (ki(C), FA(`Sam: “${ye}” done! Now follow “${KA[C]}”.`));
    } else if (!h.startsWith(k)) (Be(""), FA("Sam: Not quite — listen again and match the CODE for this letter."));
    else if (k.length >= h.length) (Be(""), FA("Sam: Not quite — listen again and match the CODE for this letter."));
  }
  function Gi(i) {
    let h = Gn + i;
    (Be(h), qn(i), Oi(h));
  }
  function Sd() {
    Gi(".");
  }
  function Dd() {
    Gi("-");
  }
  function Wd() {
    if (!ye) return;
    let i = Ue.slice(0, Gn.length + 1);
    if (
      (Be(i),
      Si(!0),
      FA(
        `Sam: Hint — this letter starts ${i
          .split("")
          .map((h) => (h === "-" ? "—" : "•"))
          .join(" ")}`,
      ),
      i === Ue)
    )
      Oi(i);
  }
  function Ii() {
    (Be(""), FA("Sam: Cleared. Listen again with Play Letter."));
  }
  function Ld() {
    Zi();
  }
  function Xd() {
    (Ql(0), nr(!1), Vl(Xl(On)));
  }
  function Td(i, h, k) {
    let C = (K, F, dA) => {
      if (!K) return y("span", { children: [F, " "] }, dA);
      if (h[K]) return y("span", { className: "text-[#2F6F68] font-black", children: [F, " "] }, K);
      return c("button", { onClick: () => k(K), className: "mx-0.5 px-1.5 py-0.5 rounded bg-[#E8C33A] border-2 border-[#8A7A52] font-black text-[clamp(13px,3.8vw,15px)] leading-none", children: "???" }, K);
    };
    if (i.template === 0) return y("div", { className: "leading-tight", children: [C("count", String(i.count), 0), " SHIP", i.count === 1 ? "" : "S", " AT ", C("location", _(i), 1), " HEADING ", C("direction", i.direction, 2)] });
    if (i.template === 1) return y("div", { className: "leading-tight", children: ["SPOTTED: ", C("count", String(i.count), 0), " SHIP", i.count === 1 ? "" : "S", " • ", C("location", _(i), 1), " • COURSE ", C("direction", i.direction, 2)] });
    if (i.template === 2) return y("div", { className: "leading-tight", children: [C("count", String(i.count), 0), " ENEMY SHIP", i.count === 1 ? "" : "S", " NEAR ", C("location", _(i), 1), " — MOVING ", C("direction", i.direction, 2)] });
    if (i.template === 3) return y("div", { className: "leading-tight", children: ["ALERT! ", C("count", String(i.count), 0), " SHIP", i.count === 1 ? "" : "S", " AT ", C("location", _(i), 1), " HEADING ", C("direction", i.direction, 2)] });
    if (i.template === 4) return y("div", { className: "leading-tight", children: ["HEADING ", C("direction", i.direction, 2), " — ", C("count", String(i.count), 0), " SHIP", i.count === 1 ? "" : "S", " — AT ", C("location", _(i), 1), " — VERIFY?"] });
    return y("div", { className: "leading-tight", children: ["IGNORE ", i.decoyCount, " SHIP", i.decoyCount === 1 ? "" : "S", " AT ", i.decoyLoc, " — REAL: ", C("count", String(i.count), 0), " SHIP", i.count === 1 ? "" : "S", " AT ", C("location", _(i), 1), " HEADING ", C("direction", i.direction, 2)] });
  }
  let Qd = [...gA, ...w1],
    or = Ke ? Fs[Ke] : null,
    Md = () => {
      let i = n.mode === "sound" ? "vibrate" : "sound";
      t((h) => ({ ...h, mode: i }));
      try {
        let k = new (window.AudioContext || window.webkitAudioContext)(),
          C = k.createOscillator(),
          K = k.createGain();
        (C.connect(K), K.connect(k.destination), (C.frequency.value = 740), (K.gain.value = 0.12), C.start(), C.stop(k.currentTime + 0.12), setTimeout(() => k.close().catch(() => {}), 200));
      } catch {}
      if (i === "vibrate") {
        try {
          navigator.vibrate?.(80);
        } catch {}
        M("Sam: Vibrate on — feel the DOT.");
      } else M("Sam: Sound on — hear the DOT.");
    },
    xi = (i) => {
      if (n.level >= 61) return 10;
      if (i < xA(n.level)) return 10;
      if (i === xA(n.level)) return Math.max(0, Math.min(10, n.level - (i - 1) * 10 - 1));
      return 0;
    },
    Rd = (i) => {
      let h = xi(i);
      return h >= 10 ? 3 : h >= 6 ? 2 : h >= 3 ? 1 : 0;
    },
    Yd = (i) => i === 1 || n.level > (i - 1) * 10 || n.level >= 61,
    qi = (i, h) => {
      let k = E1[i - 1],
        C = xi(i),
        K = Rd(i),
        F = Yd(i),
        dA = i === xA(Math.min(60, n.level)) && n.level < 61;
      return y(
        "button",
        {
          disabled: !F,
          onClick: () => cd(i),
          style: { opacity: 1 },
          className: `text-left rounded-lg border-2 p-1.5 flex flex-col gap-1 min-h-0 ${F ? "bg-[#EFE4C6] text-[#1E2419] border-[#8A7A52]" : "bg-[#EFE4C6] text-[#5B5A48] border-[#8A7A52]"}`,
          children: [
            y("div", { className: "flex items-center justify-between gap-1", children: [c("span", { className: "text-[15px] leading-none", children: F ? k.icon : "\uD83D\uDD12" }), c("span", { className: `text-[9px] font-black px-1 py-0.5 rounded ${k.chip} ${i <= 2 ? "text-white" : i <= 4 ? "text-[#1E2419]" : "text-white"}`, children: k.tier })] }),
            y("div", { className: "leading-none mt-1", children: [y("div", { className: "font-black text-[12px]", children: ["S", i, " • ", k.rank] }), y("div", { className: "text-[10px] text-[#5B5A48]", children: [dA ? "▶ Current" : "", !F ? "Locked — finish S" + (i - 1) : ""] })] }),
            y("div", { className: "flex items-center justify-between mt-1", children: [y("span", { className: "text-[11px] font-bold", children: [C, "/10"] }), c("span", { className: "text-[10px] text-[#C96A2B] font-black", children: K > 0 ? "★".repeat(K) + "☆".repeat(3 - K) : "☆☆☆" })] }),
            c("div", { className: "h-[5px] rounded-full bg-[#C8B994] overflow-hidden mt-auto", children: c("div", { className: `h-full ${k.chip}`, style: { width: `${C * 10}%` } }) }),
          ],
        },
        i,
      );
    },
    Fd = y("header", {
      "data-safe-area-sticky-top": !0,
      style: { top: "var(--safe-area-inset-top)" },
      className: "sticky z-30 h-[40px] shrink-0 flex items-center justify-between px-2 bg-[#101D2B] text-[#E8DCC0] border-b-2 border-[#C9A86A]",
      children: [
        A === "landing"
          ? c("div", { className: "w-[62px] shrink-0" })
          : c("button", { onClick: () => e("landing"), className: "px-2 py-1 rounded bg-white/10 text-[15px] font-bold shrink-0", "aria-label": "Back to menu", children: "← Back" }),
        y("div", {
          className: "text-center leading-none min-w-0 px-1",
          children: [
            c("div", { className: "font-stencil font-black text-[13px] tracking-wide truncate", children: "MORSE COMMANDER" }),
            y("div", {
              className: "text-[11px] text-[#E8C33A] truncate",
              children: A === "landing" ? [id, " • ⭐ ", n.score] : ["S", qA, " • M", rr, "/10 • ", Li, " • ⭐ ", n.score],
            }),
          ],
        }),
        c("button", { onClick: Md, className: "px-2 py-1 rounded bg-[#3E8B84] text-[14px] font-bold shrink-0", "aria-label": "Toggle sound vibrate", children: n.mode === "sound" ? "\uD83D\uDD0A Sound" : "\uD83D\uDCF3 Vibrate" }),
      ],
    }),
    Kd = (i, h, k) => {
      let C = ((gA.indexOf(i.col) + 0.5) / 26) * 100,
        K = ((i.row - 0.5) / 20) * 100,
        F = 50 - Ar.x,
        dA = 50 - Ar.y;
      return y("div", {
        className: `relative h-full min-h-0 flex flex-col p-1 ${oA === "hit" ? "shake-small" : ""}`,
        children: [
          y("div", { className: "absolute top-1 left-1 z-40 bg-[#101D2B]/90 text-[#E8DCC0] text-[11px] font-black px-2 py-0.5 rounded-full border border-[#C9A86A]", children: ["\uD83D\uDD0D Zoom: ", Zn, "x"] }),
          y("div", {
            className: "absolute top-1 right-1 z-40 flex gap-1",
            children: [
              c("button", { onClick: nd, "aria-label": "Zoom out", className: "w-[28px] h-[28px] rounded-lg bg-[#E8DCC0] text-[#1E2419] font-black text-[18px] leading-none border-2 border-[#8A7A52]", children: "−" }),
              c("button", { onClick: zi, "aria-label": "Zoom in", className: "w-[28px] h-[28px] rounded-lg bg-[#E8C33A] text-[#1E2419] font-black text-[18px] leading-none border-2 border-[#8A7A52]", children: "+" }),
              c("button", { onClick: Pi, "aria-label": "Reset zoom", className: "h-[28px] px-1.5 rounded-lg bg-[#101D2B] text-[#E8DCC0] font-black text-[11px] border border-[#C9A86A]", children: "⤢ Reset" }),
            ],
          }),
          oA && c("button", { onClick: wd, className: "absolute top-9 right-1 z-40 px-2 py-0.5 rounded-full bg-[#101D2B]/90 text-[#E8DCC0] text-[11px] font-black border border-[#C9A86A]", children: "⏩ Skip" }),
          c("div", {
            className: "relative flex-1 min-h-0 overflow-hidden",
            onDoubleClick: () => zi(),
            children: c("div", {
              className: "absolute inset-0",
              style: { transform: `translate(${F}%, ${dA}%)` },
              children: y("div", {
                className: "absolute inset-0 flex flex-col",
                style: { transform: `scale(${Zn})`, transformOrigin: `${Ar.x}% ${Ar.y}%` },
                children: [
                  c("div", { className: "flex pl-[16px] shrink-0", children: gA.map((pA) => c("span", { className: `flex-1 text-center leading-none font-bold ${pA === i.col ? "text-[#E8C33A]" : "text-[#7FB3AD]"}`, style: { fontSize: 7 }, children: pA }, pA)) }),
                  y("div", {
                    className: "flex flex-1 min-h-0",
                    children: [
                      c("div", { className: "w-[16px] shrink-0 flex flex-col justify-between py-0.5", children: Array.from({ length: 20 }, (pA, eA) => eA + 1).map((pA) => c("span", { className: "text-center leading-none text-[#7FB3AD] font-bold", style: { fontSize: 7 }, children: pA }, pA)) }),
                      y("div", {
                        className: "flex-1 grid relative",
                        style: { gridTemplateColumns: "repeat(26,1fr)", gridTemplateRows: "repeat(20,1fr)" },
                        children: [
                          Array.from({ length: 520 }, (pA, eA) => {
                            let Ud = eA % 26,
                              Vd = Math.floor(eA / 26) + 1,
                              ir = `${gA[Ud]}-${Vd}`,
                              Hd = ir === _(i),
                              Ji = ir === h;
                            return y(
                              "button",
                              {
                                onClick: () => k(ir),
                                "aria-label": `Sea cell ${ir}`,
                                className: `border border-white/10 relative ${Ji ? "bg-[#E8C33A]/70" : ""}`,
                                children: [Hd && c("span", { className: "absolute inset-0 flex items-center justify-center text-[10px] bob", children: "\uD83D\uDEA2" }), Ji && c("span", { className: "absolute inset-0 flex items-center justify-center text-[9px]", children: "✚" })],
                              },
                              eA,
                            );
                          }),
                          W &&
                            y("div", {
                              className: "absolute z-20 pointer-events-none",
                              style: { left: `${C}%`, top: `${K}%` },
                              children: [
                                c("div", { className: "absolute left-0 top-0 rounded-full border-[3px] border-[#E8C33A] target-pulse", style: { width: 38, height: 38, transform: "translate(-50%,-50%)" } }),
                                y("div", { className: "absolute left-0 top-0 whitespace-nowrap bg-[#E8C33A] text-[#1E2419] text-[10px] font-black px-1.5 py-0.5 rounded-full border border-[#8A7A52]", style: { transform: "translate(-50%, 24px)" }, children: ["\uD83D\uDCCD ", _(i), " CONFIRMED"] }),
                              ],
                            }),
                          c("div", { className: "absolute left-[8%] top-[12%] text-[16px] pointer-events-none opacity-90", children: "\uD83C\uDFDD️" }),
                          c("div", { className: "absolute right-[10%] bottom-[18%] text-[14px] pointer-events-none opacity-90", children: "\uD83C\uDFDD️" }),
                          c("div", { className: "absolute left-[38%] bottom-[8%] text-[12px] pointer-events-none", children: "⛵" }),
                          y("div", {
                            className: "absolute inset-0 pointer-events-none overflow-hidden",
                            "aria-hidden": "true",
                            style: { transform: `translate(${((i.idx * 29 + runSeed) % 13) - 6}%, ${((i.idx * 17 + runSeed) % 11) - 5}%)` },
                            children: [
                              y("div", { className: "absolute text-[13px] opacity-70", style: { left: `${2 + (i.idx * 5) % 12}%`, top: `${46 + (i.idx * 7) % 16}%` }, children: "⚓" }),
                              y("div", { className: "absolute text-[12px] opacity-60", style: { left: `${70 + (i.idx * 3) % 18}%`, top: `${62 + (i.idx * 5) % 14}%` }, children: "\uD83D\uDEE2️" }),
                              c("div", { className: "absolute text-[12px] opacity-50", style: { left: `${54 + (i.idx * 9) % 10}%`, top: `${78 + (i.idx * 4) % 8}%` }, children: "\uD83E\uDEB5" }),
                              c("div", { className: "absolute text-[11px] opacity-40", style: { left: `${64 + (i.idx * 6) % 12}%`, top: `${38 + (i.idx * 8) % 12}%` }, children: "〰️" }),
                              c("div", { className: "absolute text-[15px] opacity-70", style: { left: `${1 + (i.idx * 2) % 6}%`, top: `${28 + (i.idx * 6) % 12}%` }, children: "\uD83D\uDDFC" }),
                              c("div", { className: "absolute text-[13px] opacity-40", style: { left: `${70 + (i.idx * 11) % 22}%`, top: `${6 + (i.idx * 3) % 6}%` }, children: "☁️" }),
                              c("div", { className: "absolute text-[11px] opacity-40", style: { left: `${34 + (i.idx * 13) % 26}%`, top: `${8 + (i.idx * 5) % 6}%` }, children: "\uD83D\uDD4A️" }),
                              c("div", { className: "absolute z-20 text-[14px] opacity-50", style: { left: `${6 + (i.idx * 15) % 18}%`, top: `${20 + (i.idx * 23) % 34}%` }, children: "\uD83D\uDEA4" }),
                              c("div", { className: "absolute z-20 text-[15px] opacity-50", style: { left: `${58 + (i.idx * 19) % 24}%`, top: `${48 + (i.idx * 17) % 26}%` }, children: "\uD83D\uDEA2" }),
                              y("div", { className: "absolute text-[10px] opacity-60", style: { left: `${74 + (i.idx * 7) % 18}%`, top: `${30 + (i.idx * 9) % 14}%` }, children: ["\uD83D\uDCA5", c("span", { className: "text-[8px]", children: " battle" })] }),
                            ],
                          }),
                          y("button", {
                            onClick: () => {
                              (M("Sam: \uD83D\uDC0B Splash! The whale blows a spout and dives — show-off!"), ln("\uD83D\uDC0B Splash!"));
                            },
                            "aria-label": "Tap the whale",
                            className: "absolute z-20 text-[20px]",
                            style: { left: `${36 + (i.idx * 7 + runSeed) % 32}%`, top: `${26 + (i.idx * 11 + runSeed) % 18}%` },
                            children: ["\uD83D\uDC33", i.idx % 3 === 0 && c("span", { className: "text-[12px] align-top", children: "\uD83D\uDC0B" }), c("span", { className: "absolute -top-2 left-2 text-[12px]", children: "\uD83D\uDCA6" })],
                          }),
                          oA &&
                            y("div", {
                              className: "absolute inset-0 z-30 pointer-events-none overflow-hidden",
                              children: [
                                (oA === "launch" || oA === "flight") &&
                                  y(ce, {
                                    children: [
                                      y("div", { className: "absolute left-[2%] bottom-[2%] text-[16px]", children: ["\uD83D\uDCA5", c("span", { className: "text-[10px]", children: " shore battery" })] }),
                                      Array.from({ length: Math.min(3, Math.max(1, i.count)) }, (pA, eA) =>
                                        y("div", { className: "absolute missile-fly text-[17px]", style: { "--tx": `${((gA.indexOf(i.col) + 0.5) / 26) * 100}%`, "--ty": `${((i.row - 0.5) / 20) * 100}%`, animationDelay: `${eA * 0.18}s` }, children: ["\uD83D\uDE80", c("span", { className: "text-[10px]", children: "\uD83D\uDCA8" })] }, eA),
                                      ),
                                      c("div", { className: "absolute left-1/2 top-[16%] -translate-x-1/2 -translate-y-1/2 w-[46px] h-[46px] rounded-full border-[3px] border-red-500/70 target-pulse" }),
                                      c("div", { className: "absolute inset-x-0 top-1 text-center", children: c("span", { className: "bg-[#A83A2E] text-white text-[11px] font-black px-2 py-0.5 rounded-full", children: oA === "launch" ? "\uD83D\uDE80 MISSILES AWAY!" : "\uD83D\uDCE1 INCOMING..." }) }),
                                    ],
                                  }),
                                (oA === "hit" || oA === "celebrate") &&
                                  y(ce, {
                                    children: [
                                      Vn
                                        ? c("div", { className: "absolute splash-up text-[42px]", style: { left: `${((gA.indexOf(i.col) + 0.5) / 26) * 100}%`, top: `${((i.row - 0.5) / 20) * 100}%` }, children: "\uD83D\uDCA6" })
                                        : y(ce, {
                                            children: [
                                              c("div", { className: "absolute rounded-full border-4 border-orange-400 shock-ring", style: { left: `${((gA.indexOf(i.col) + 0.5) / 26) * 100}%`, top: `${((i.row - 0.5) / 20) * 100}%`, width: 44, height: 44 } }),
                                              c("div", { className: "absolute explosion-burst text-[44px]", style: { left: `${((gA.indexOf(i.col) + 0.5) / 26) * 100}%`, top: `${((i.row - 0.5) / 20) * 100}%` }, children: "\uD83D\uDD25" }),
                                              c("div", { className: "absolute text-[26px] sink-ship", style: { left: `${((gA.indexOf(i.col) + 0.5) / 26) * 100}%`, top: `${((i.row - 0.5) / 20) * 100}%` }, children: "\uD83D\uDEA2" }),
                                              c("div", { className: "absolute text-[14px]", style: { left: `${((gA.indexOf(i.col) + 0.5) / 26) * 100 + 4}%`, top: `${((i.row - 0.5) / 20) * 100}%` }, children: "\uD83D\uDCA8" }),
                                            ],
                                          }),
                                      c("div", { className: "absolute inset-x-0 top-1 text-center", children: c("span", { className: "bg-[#A83A2E] text-white text-[11px] font-black px-2 py-0.5 rounded-full", children: Vn ? "\uD83D\uDCA6 MISS — DRIP!" : "\uD83D\uDCA5 DIRECT HIT!" }) }),
                                    ],
                                  }),
                                oA === "celebrate" &&
                                  !Vn &&
                                  y(ce, {
                                    children: [
                                      ["\uD83C\uDF89", "⭐", "\uD83C\uDF8A", "✨", "\uD83C\uDF89", "⭐"].map((pA, eA) => c("span", { className: "absolute confetti-fall text-[15px]", style: { left: `${8 + eA * 15}%`, top: "4%", animationDelay: `${eA * 0.22}s` }, children: pA }, eA)),
                                      y("div", { className: "absolute left-1/2 bottom-2 -translate-x-1/2 text-center bg-[#101D2B]/90 text-[#E8C33A] text-[11px] font-black px-2 py-1 rounded-lg whitespace-nowrap", children: ["\uD83D\uDCA5 DIRECT HIT! +50 • ", "★".repeat(hi), "☆".repeat(3 - hi), " • ", Is] }),
                                      c("div", { className: "absolute left-[10%] top-[12%] text-[13px] gull-fly", children: "\uD83D\uDD4A️" }),
                                    ],
                                  }),
                                oA === "celebrate" && Vn && c("div", { className: "absolute left-1/2 bottom-2 -translate-x-1/2 bg-[#101D2B]/90 text-white text-[11px] font-black px-2 py-1 rounded-lg whitespace-nowrap", children: "\uD83D\uDCA6 MISS — the ship slips away…" }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
          y("div", { className: "relative h-[22px] shrink-0 pointer-events-none", children: [c("div", { className: "absolute left-1 top-0 text-[16px] drift", children: "\uD83D\uDC33" }), c("div", { className: "absolute right-1 top-0 text-[12px] sparkle", children: "✨" })] }),
        ],
      });
    },
    Bd = (i, h) =>
      c("div", { className: "absolute bottom-0 left-0 right-0 z-20 bg-[#101D2B]/90 border-t border-[#C9A86A]/70 px-2 h-[20px] flex items-center text-[11px] leading-none text-[#E8DCC0] overflow-hidden", children: y("span", { className: "truncate", children: [c("b", { children: "Sam:" }), " ", i.replace("Sam: ", ""), " ", y("span", { className: "text-[#E8C33A]", children: ["• ", qs] })] }) });
  return y("div", {
    "data-safe-area-inset-root": !0,
    style: { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" },
    className: "h-[100dvh] w-full max-w-[520px] mx-auto bg-[#101D2B] text-[#E8DCC0] flex flex-col overflow-clip relative grain",
    children: [
      Fd,
      A === "landing" &&
        y(ce, {
          children: [
            y("main", {
              className: "flex-1 min-h-0 flex flex-col px-3 pt-2 pb-2 gap-2 overflow-y-auto thin-scroll",
              style: { paddingBottom: 58 },
              children: [
                y("div", {
                  className: "relative shrink-0 rounded-xl overflow-hidden border-2 border-[#C9A86A] h-[clamp(104px,16dvh,138px)] vignette grain",
                  children: [
                    c("img", { src: Ms, alt: "Sgt. Sam at a Morse key with yellow lamp, teal waves and a red enemy ship", className: "w-full h-full object-cover sepia-[.25]" }),
                    y("div", {
                      className: "absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#101D2B]/90 to-transparent px-2 pt-4 pb-1 text-center",
                      children: [c("div", { className: "font-stencil font-black text-[16px] leading-none tracking-wide", children: "MORSE COMMANDER" }), y("div", { className: "text-[11px] text-[#E8DCC0]", children: ["Decode the broken signal. Confirm. ", c("span", { className: "text-[#E8C33A] font-bold", children: "LAUNCH!" })] })],
                    }),
                  ],
                }),
                y("div", {
                  className: "flex flex-col gap-2 shrink-0",
                  children: [
                    c("button", { onClick: Qi, className: "w-full py-2.5 rounded-xl bg-[#3E8B84] font-black text-[17px] border-b-4 border-[#2F6F68] font-stencil", children: "▶ CONTINUE GAME" }),
                    c("button", { onClick: () => s(!0), className: "w-full py-2 rounded-xl bg-[#E8DCC0] text-[#1E2419] font-black text-[15px] border-2 border-[#C9A86A] font-stencil", children: "\u21BA NEW GAME" }),
                    y("div", {
                      className: "flex gap-2",
                      children: [
                        c("button", {
                          onClick: () => {
                            (nr(!1), e("training"));
                          },
                          className: "flex-1 py-2 rounded-xl bg-[#E8C33A] text-[#1E2419] font-black text-[13px] font-stencil",
                          children: "\uD83C\uDF93 TRAINING",
                        }),
                        c("button", { onClick: () => e("dictionary"), className: "flex-1 py-2 rounded-xl bg-white/10 border border-[#C9A86A] font-black text-[13px] font-stencil", children: "\uD83D\uDCD6 CODEBOOK" }),
                        c("button", { onClick: () => ay(!0), className: "flex-1 py-2 rounded-xl bg-[#A83A2E] text-white font-black text-[13px] font-stencil", "aria-label": "How to play", children: "\u2753 HELP" }),
                      ],
                    }),
                  ],
                }),
                y("section", {
                  className: "flex-1 min-h-0 paper-panel rounded-xl p-2 flex flex-col",
                  children: [
                    y("div", {
                      className: "flex items-center justify-between shrink-0",
                      children: [c("h2", { className: "font-stencil font-black text-[13px] leading-none shrink-0", children: "\uD83D\uDDFA️ SESSION MAP" }), c("button", { onClick: () => e("sessions"), className: "px-2 py-1 rounded-lg bg-[#101D2B] text-[#E8DCC0] text-[11px] font-bold shrink-0", children: "All Sessions →" })],
                    }),
                    c("p", { className: "text-[11px] text-[#5B5A48] shrink-0 leading-tight mt-0.5", children: "Junior 1–2 • Intermediate 3–4 • Senior 5–6 — tap an unlocked session to jump in." }),
                    c("div", { className: "shrink-0 grid grid-cols-2 gap-1.5 mt-1.5", children: [1, 2, 3, 4, 5, 6].map((i) => qi(i, !0)) }),
                  ],
                }),
                y("div", {
                  className: "shrink-0 rounded-xl bg-[#101D2B] border border-[#C9A86A] px-2 py-1.5 text-center",
                  children: [y("div", { className: "text-[11px] font-bold leading-tight", children: ["⭐ ", n.score, "  •  ", id, "  •  ", od, "/60 missions cleared  •  1942 • Radio Room"] }), c("div", { className: "text-[10px] text-white/60 leading-tight mt-0.5", children: "Tip: Tap ??? to replay that blank.  •  Finish a session to unlock the next." })],
                }),
              ],
            }),
            a &&
              c("div", {
                className: "fixed inset-0 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6 bg-black/70 z-50",
                children: c("div", {
                  className: "min-h-full flex items-center justify-center p-4",
                  children: y("div", {
                    className: "paper-panel rounded-2xl p-4 w-full max-w-[360px]",
                    children: [
                      c("h2", { className: "font-black text-[18px] font-stencil", children: "Start a fresh run?" }),
                      c("p", { className: "text-[14px] mt-1 leading-snug", children: "Your progress will restart at Session 1 • Mission 1." }),
                      y("div", { className: "flex gap-2 mt-3", children: [c("button", { onClick: fd, className: "flex-1 py-2 rounded-xl bg-[#A83A2E] text-white font-black", children: "Start Fresh" }), c("button", { onClick: () => s(!1), className: "flex-1 py-2 rounded-xl bg-[#D6C9A8] font-black", children: "Cancel" })] }),
                    ],
                  }),
                }),
              }),
            Ay &&
              c("div", {
                className: "fixed inset-0 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6 bg-black/70 z-50",
                children: c("div", {
                  className: "min-h-full flex items-center justify-center p-3",
                  children: y("div", {
                    className: "paper-panel rounded-2xl p-4 w-full max-w-[380px] max-h-[92dvh] overflow-y-auto thin-scroll",
                    children: [
                      y("div", {
                        className: "flex justify-between items-center",
                        children: [c("h2", { className: "font-stencil font-black text-[18px] leading-none", children: "\u2753 HOW TO PLAY" }), c("button", { onClick: () => ay(!1), className: "px-2 py-1 bg-[#D6C9A8] rounded-lg font-bold", "aria-label": "Close help", children: "\u2715" })],
                      }),
                      y("div", { className: "mt-2 text-[13px] leading-snug", children: [
                        c("div", { children: [c("b", { children: "1. Read the signal." }), " The message has blanks marked ", c("span", { className: "bg-[#E8C33A] px-1 rounded font-black", children: "???" }), " — those are what you decode."] }),
                        c("div", { className: "mt-1", children: [c("b", { children: "2. Tap a yellow ??? to hear it." }), " It plays in Morse: a short beep is a DOT, a long beep is a DASH, and a longer pause means the next letter starts."] }),
                        c("div", { className: "mt-1", children: [c("b", { children: "3. Key it back." }), " Tap ", c("span", { className: "font-black", children: "\u2022 DOT" }), " / ", c("span", { className: "font-black", children: "\u2014 DASH" }), " in the same order. A wrong symbol clears your entry straight away, so just listen again."] }),
                        c("div", { className: "mt-1", children: [c("b", { children: "4. Confirm, then fire." }), " When all blanks show \u2713, tap the ", c("span", { className: "font-black", children: "\uD83D\uDCCD" }), " chip to lock the target, then LAUNCH."] }),
                      ]}),
                      y("div", {
                        className: "mt-2 rounded-xl bg-[#101D2B] text-[#E8DCC0] p-2",
                        children: [
                          c("div", { className: "font-black text-[12px] text-[#E8C33A]", children: "MORSE IN 20 SECONDS" }),
                          c("div", { className: "text-[12px] leading-snug mt-1", children: "Each letter is a short pattern of dots and dashes. The useful starters:" }),
                          c("div", {
                            className: "grid grid-cols-2 gap-1 mt-1 text-[12px] font-bold",
                            children: [["E", "\u2022"], ["T", "\u2014"], ["A", "\u2022\u2014"], ["I", "\u2022\u2022"], ["M", "\u2014\u2014"], ["S", "\u2022\u2022\u2022"], ["O", "\u2014\u2014\u2014"], ["N", "\u2014\u2022"]].map((pA, eA) =>
                              c("div", { className: "bg-white/10 rounded px-1 py-0.5 text-center", children: [pA[0], " = ", pA[1]] }, eA),
                            ),
                          }),
                          y("div", {
                            className: "flex gap-1.5 mt-2",
                            children: [
                              c("button", { onClick: () => qn("."), className: "flex-1 py-1 rounded-lg bg-[#3E8B84] text-white font-black text-[12px]", children: "\u25B6 Hear a DOT" }),
                              c("button", { onClick: () => qn("-"), className: "flex-1 py-1 rounded-lg bg-[#C96A2B] text-white font-black text-[12px]", children: "\u25B6 Hear a DASH" }),
                            ],
                          }),
                        ],
                      }),
                      c("p", { className: "text-[11px] text-[#5B5A48] mt-2 leading-snug", children: "Tip: \uD83D\uDCA1 Hint gives the next symbol twice per mission (-5 pts each). The \u23F1 window starts once the location is decoded and pauses while the log is open." }),
                      y("div", {
                        className: "flex gap-2 mt-3",
                        children: [
                          c("button", {
                            onClick: () => {
                              (ay(!1), nr(!1), e("training"));
                            },
                            className: "flex-1 py-2 rounded-xl bg-[#E8C33A] text-[#1E2419] font-black text-[13px]",
                            children: "\uD83C\uDF93 Practise",
                          }),
                          c("button", { onClick: () => ay(!1), className: "flex-1 py-2 rounded-xl bg-[#3E8B84] text-white font-black text-[13px]", children: "GOT IT" }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
          ],
        }),
      A === "sessions" &&
        y("main", {
          className: "flex-1 min-h-0 flex flex-col px-3 pt-2 pb-2 gap-2 overflow-hidden",
          children: [
            y("div", { className: "shrink-0 paper-panel rounded-xl px-3 py-2", children: [c("div", { className: "font-stencil font-black text-[16px] leading-none", children: "\uD83D\uDDFA️ SESSION MAP" }), c("div", { className: "text-[12px] leading-tight mt-0.5", children: "6 Sessions • 10 missions each • 60 total. Junior is gentle, Senior is multi-ship + decoys." })] }),
            c("div", { className: "flex-1 min-h-0 grid grid-cols-2 grid-rows-3 gap-2", children: [1, 2, 3, 4, 5, 6].map((i) => qi(i, !1)) }),
            y("div", {
              className: "shrink-0 flex gap-2",
              children: [c("button", { onClick: Qi, className: "flex-1 py-2.5 rounded-xl bg-[#3E8B84] text-white font-black text-[14px]", children: "▶ Continue Current" }), c("button", { onClick: () => e("landing"), className: "flex-1 py-2.5 rounded-xl bg-[#E8DCC0] text-[#1E2419] font-black text-[14px] border-2 border-[#C9A86A]", children: "Close → Landing" })],
            }),
          ],
        }),
      A === "training" &&
        c("main", {
          className: "flex-1 min-h-0 flex items-center justify-center px-3 py-2 overflow-hidden",
          children: c("section", {
            className: "paper-panel rounded-xl px-3 py-3 w-[min(92vw,420px)] max-h-full text-center flex flex-col items-center justify-center gap-[7px] overflow-hidden",
            children: Ml
              ? y(ce, {
                  children: [
                    c("div", { className: "text-[clamp(32px,9vw,44px)] leading-none", children: "⭐\uD83C\uDF89" }),
                    y("h2", { className: "font-stencil font-black text-[clamp(17px,5vw,20px)] leading-tight", children: ["TRAINING COMPLETE", c("br", {}), "AFTER 5 WORDS ⭐"] }),
                    c("p", { className: "text-[clamp(12px,3.5vw,13px)] leading-snug [overflow-wrap:anywhere]", children: "You followed the code for 5 words. Keep practising, or take the code to the real game." }),
                    y("div", {
                      className: "flex flex-wrap justify-center gap-1.5 w-full",
                      children: [
                        c("button", { onClick: Xd, className: "px-3 py-2 rounded-xl bg-[#E8C33A] text-[#1E2419] font-black text-[clamp(13px,3.8vw,14px)]", children: "\uD83C\uDFB2 Keep Practising" }),
                        c("button", { onClick: () => e("landing"), className: "px-3 py-2 rounded-xl bg-[#E8DCC0] text-[#1E2419] font-black text-[clamp(13px,3.8vw,14px)] border-2 border-[#8A7A52]", children: "\uD83C\uDFE0 Landing" }),
                        c("button", { onClick: () => e("game"), className: "px-3 py-2 rounded-xl bg-[#3E8B84] text-white font-black text-[clamp(13px,3.8vw,14px)]", children: "▶ Play Game" }),
                      ],
                    }),
                  ],
                })
              : y(ce, {
                  children: [
                    y("p", { className: "text-[clamp(12px,3.5vw,13px)] leading-snug [overflow-wrap:anywhere]", children: [c("b", { children: "Sam:" }), " ", rd.replace("Sam: ", "")] }),
                    c("div", {
                      className: "flex flex-wrap gap-1 justify-center",
                      "aria-label": `Target word ${On}`,
                      children: KA.map((i, h) => {
                        if (i === " ") return c("span", { className: "w-[8px]" }, h);
                        let k = h < er;
                        return y(
                          "span",
                          {
                            className: `min-w-[30px] h-[38px] px-0.5 flex items-center justify-center rounded-lg font-black text-[clamp(19px,5.5vw,22px)] border-2 ${k ? "bg-[#2F6F68] text-white border-[#2F6F68]" : h === ur ? "bg-[#E8C33A] text-[#1E2419] border-[#A83A2E] pulse-chip" : h === ld ? "bg-[#E8C33A] text-[#1E2419] border-[#A83A2E]" : "bg-[#EFE4C6] text-[#1E2419] border-[#D6C9A8]"}`,
                            children: [i, k && c("span", { className: "text-[11px] ml-0.5", children: "✓" })],
                          },
                          h,
                        );
                      }),
                    }),
                    y("div", {
                      className: "text-center",
                      children: [
                        y("div", {
                          className: "font-black text-[clamp(16px,5vw,20px)] leading-tight",
                          children: [
                            "Current ",
                            ye || "—",
                            " = ",
                            Ue.split("")
                              .map((i) => (i === "-" ? "—" : "•"))
                              .join(" ") || "—",
                          ],
                        }),
                        c("div", {
                          className: "flex items-center justify-center gap-1 mt-1",
                          "aria-label": `Code for ${ye}`,
                          children: Ue.split("").map((i, h) => {
                            let k = h < Gn.length,
                              C = h === Gn.length;
                            return c("span", { className: `w-[26px] h-[26px] flex items-center justify-center rounded-full border-2 text-[16px] font-black ${k ? "bg-[#2F6F68] text-white border-[#2F6F68]" : C ? "bg-[#E8C33A] text-[#1E2419] border-[#A83A2E]" : "bg-[#EFE4C6] text-[#5B5A48] border-[#D6C9A8]"}`, children: i === "." ? "•" : "—" }, h);
                          }),
                        }),
                        y("div", { className: "text-[11px] text-[#5B5A48] mt-0.5", children: ["Letter ", Vi + 1, " of ", Ui] }),
                      ],
                    }),
                    y("div", {
                      className: "flex items-center justify-center gap-2 flex-wrap text-[clamp(12px,3.6vw,13px)]",
                      children: [
                        y("span", {
                          children: [
                            "Your code: ",
                            c("b", {
                              className: "text-[15px]",
                              children:
                                Gn.split("")
                                  .map((i) => (i === "-" ? "—" : "•"))
                                  .join(" ") || "—",
                            }),
                          ],
                        }),
                        c("button", { onClick: Ii, className: "px-2 py-1 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: "Clear" }),
                      ],
                    }),
                    y("div", {
                      className: "flex gap-2 justify-center w-full max-w-[300px]",
                      children: [
                        c("button", { onClick: Sd, disabled: Ml, className: "flex-1 h-[clamp(40px,6dvh,46px)] rounded-xl bg-[#101D2B] text-white font-black text-[clamp(14px,4vw,16px)] border-2 border-white/30", children: "• DOT" }),
                        c("button", { onClick: Dd, disabled: Ml, className: "flex-1 h-[clamp(40px,6dvh,46px)] rounded-xl bg-[#C96A2B] text-white font-black text-[clamp(14px,4vw,16px)] border-2 border-[#E8C33A]", children: "— DASH" }),
                      ],
                    }),
                    y("div", {
                      className: "flex flex-wrap justify-center gap-1.5",
                      children: [
                        c("button", { onClick: Pd, className: "px-2.5 py-1.5 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: "▶ Play Letter" }),
                        c("button", { onClick: kd, disabled: Di, className: "px-2.5 py-1.5 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: "▶ Play Again" }),
                        c("button", { onClick: Ii, className: "px-2.5 py-1.5 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: "\uD83E\uDDF9 Clean" }),
                        y("button", { onClick: Wd, className: "px-2.5 py-1.5 rounded-lg bg-[#E8C33A] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: ["\uD83D\uDCA1 Hint ", ud ? "✓" : ""] }),
                      ],
                    }),
                    y("div", {
                      className: "flex flex-wrap justify-center gap-1.5",
                      children: [c("button", { onClick: Zi, className: "px-2.5 py-1.5 rounded-lg bg-[#3E8B84] text-white font-bold text-[12px] border border-[#2F6F68]", children: "\uD83C\uDFB2 New Word" }), c("button", { onClick: Ld, className: "px-2.5 py-1.5 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: "⏭ Skip" })],
                    }),
                    y("div", { className: "text-[11px] font-bold text-[#5B5A48]", children: ["Letters: ", Vi, "/", Ui, " • Words done: ", Ci, " / 5"] }),
                  ],
                }),
          }),
        }),
      A === "dictionary" &&
        y("main", {
          className: "flex-1 min-h-0 flex flex-col px-3 pt-2 pb-2 gap-2",
          children: [
            y("div", {
              className: "shrink-0 paper-panel rounded-xl px-3 py-2 flex items-center justify-between",
              children: [y("div", { children: [c("div", { className: "font-stencil font-black text-[16px] leading-none", children: "\uD83D\uDCD6 CODEBOOK • 1942" }), c("div", { className: "text-[12px]", children: "Tap any row to hear it." })] }), y("div", { className: "font-black text-[13px] bg-[#E8C33A] px-2 py-1 rounded-lg", children: ["Discovered: ", n.discovered.length, "/36"] })],
            }),
            y("div", {
              className: "flex-1 min-h-0 overflow-y-auto thin-scroll paper-panel rounded-2xl p-2",
              children: [
                Ke &&
                  y("div", {
                    className: "sticky top-0 bg-[#101D2B] text-[#E8DCC0] rounded-xl p-2 mb-2 z-10",
                    children: [
                      y("div", { className: "flex justify-between items-center", children: [y("b", { className: "text-[16px]", children: [Ke, " • ", or, " ", n.discovered.includes(Ke) ? "⭐" : ""] }), c("button", { onClick: () => Ei(null), className: "px-2 py-1 bg-white/20 rounded", children: "✕" })] }),
                      c("div", { className: "text-[15px] mt-1", children: si(se[Ke]) }),
                      c("button", {
                        onClick: () => {
                          ($s(or || null), Xi(or || "", (i) => ed(i)));
                        },
                        className: "mt-2 w-full py-2 rounded-lg bg-[#3E8B84] font-black",
                        children: "▶ Play Discovery Word",
                      }),
                      _s && c("div", { className: "mt-2 flex flex-wrap gap-1 justify-center", children: or?.split("").map((i, h) => c("span", { className: `px-1.5 py-0.5 rounded font-black text-[14px] ${Ad === h ? "bg-[#E8C33A] text-[#1E2419]" : "bg-white/15"}`, children: i }, h)) }),
                    ],
                  }),
                c("div", {
                  className: "grid grid-cols-1 gap-1",
                  children: Qd.map((i) => {
                    let h = n.discovered.includes(i);
                    return y(
                      "button",
                      {
                        onClick: () => {
                          (Ei(i), sd(i), ve(se[i]));
                        },
                        className: `flex items-center justify-between px-2 py-1.5 rounded-lg border text-left ${Ke === i ? "bg-[#F3E9C6] border-[#8A7A52]" : "bg-[#EFE4C6] border-[#D6C9A8]"}`,
                        children: [c("span", { className: "font-black text-[16px] w-[28px]", children: i }), c("span", { className: "flex-1 text-[16px] tracking-wide", children: si(se[i]) }), c("span", { className: "text-[13px] font-bold truncate max-w-[110px]", children: h ? Fs[i] : "?" }), c("span", { className: "w-[22px] text-center", children: h ? "⭐" : "" })],
                      },
                      i,
                    );
                  }),
                }),
                y("div", {
                  className: "mt-3",
                  children: [
                    c("h3", { className: "font-stencil font-black text-[15px]", children: "\uD83D\uDD10 Secret Combos" }),
                    c("div", {
                      className: "grid grid-cols-3 gap-1 mt-1",
                      children: N1.map((i) =>
                        y(
                          "button",
                          {
                            onClick: () => {
                              (ve(i.code), M(`Secret: ${i.label} = ${i.meaning}`));
                            },
                            className: "bg-[#101D2B] text-[#E8DCC0] rounded-lg p-2 text-center",
                            children: [c("div", { className: "font-black", children: i.label }), c("div", { className: "text-[11px] leading-tight", children: i.meaning }), c("div", { className: "text-[10px] text-[#E8C33A] mt-0.5", children: i.code })],
                          },
                          i.label,
                        ),
                      ),
                    }),
                    c("h3", { className: "font-stencil font-black text-[15px] mt-3", children: "\uD83C\uDFAA Garbage Gallery" }),
                    c("div", {
                      className: "grid grid-cols-1 gap-1 mt-1",
                      children: xt.map((i) =>
                        y(
                          "button",
                          {
                            onClick: () => {
                              (M(`Sam: ${i.line}`), ve("..-."));
                            },
                            className: "bg-[#F3E9C6] border border-[#8A7A52] rounded-lg px-2 py-1.5 text-left font-bold text-[13px]",
                            children: [i.label, " ", c("span", { className: "font-normal text-[#5B5A48]", children: "— tap for its funny line" })],
                          },
                          i.id,
                        ),
                      ),
                    }),
                    y("p", { className: "text-[12px] text-[#5B5A48] mt-2 leading-snug bg-[#EFE4C6] rounded-lg p-2", children: [c("b", { children: "Sam:" }), " ", qt.replace("Sam: ", "")] }),
                  ],
                }),
              ],
            }),
            c("button", { onClick: () => e("landing"), className: "shrink-0 py-2 rounded-xl bg-[#E8DCC0] text-[#1E2419] font-black border-2 border-[#C9A86A]", children: "Close → Landing" }),
          ],
        }),
      A === "game" &&
        y("main", {
          className: "flex-1 min-h-0 flex flex-col px-2 pt-1.5 pb-1.5 gap-[5px] overflow-hidden",
          children: [
            y("section", { className: "relative rounded-xl overflow-hidden border-2 border-[#C9A86A] bg-[#16293D] flex flex-col shrink-0", style: { flex: "1 1 auto", minHeight: 150 }, children: [c("div", { className: "absolute inset-0 pointer-events-none", style: { opacity: 0.45, backgroundImage: "repeating-linear-gradient(0deg, rgba(127,179,173,0.10) 0px, rgba(127,179,173,0.10) 2px, transparent 2px, transparent 11px)" } }), Kd(v, N, hd), Bd(qt, v)] }),
            y("section", {
              className: "shrink-0 paper-panel rounded-xl px-2 py-1.5 flex flex-col overflow-hidden gap-[5px]",
              children: [
                y("div", {
                  className: "flex items-center justify-between shrink-0 gap-1",
                  children: [
                    y("h2", { className: "font-stencil font-black text-[clamp(11px,3.2vw,12px)] leading-none shrink-0", children: ["\uD83D\uDCFB MSG ", Math.min(3, Ul + 1), "/3"] }),
                    y("div", {
                      className: "flex gap-1 shrink-0 items-center",
                      children: [
                        y("span", { className: "px-1.5 py-0.5 rounded bg-[#101D2B] text-[#E8DCC0] font-bold text-[11px]", children: ["⏱ ", L > 0 ? `${L}s` : "—"] }),
                        c("button", { onClick: Bl, className: "px-1.5 py-0.5 rounded bg-[#D6C9A8] font-bold text-[11px]", "aria-label": "Replay the whole message", children: "↻" }),
                        c("button", { onClick: () => Un(!0), className: "px-1.5 py-0.5 rounded bg-[#101D2B] text-white font-bold text-[11px]", children: "\uD83D\uDCCB LOG" }),
                      ],
                    }),
                  ],
                }),
                y("div", { className: "text-[10px] font-bold leading-none text-[#5B5A48] shrink-0 whitespace-nowrap", children: [Yl.toUpperCase(), " \u2022 ", Vy ? `\u23F1 ${L}s LEFT` : `${xn}s ONCE \uD83D\uDCCD`] }),
                y("div", { className: "text-[clamp(14px,4.2vw,16px)] font-bold mt-1 leading-tight font-type", children: [Td(v, w, Kl), " ", v.garbage && y("button", { onClick: Mi, className: `ml-1 px-1 py-0.5 rounded text-[11px] font-black border ${_t ? "bg-green-100 border-green-600 line-through" : "bg-pink-100 border-pink-500"}`, children: [v.garbage.label, " +5", _t ? " \u2713" : ""] })] }),
                y("div", {
                  className: "flex items-center justify-between gap-2 shrink-0",
                  children: [
                    y("div", {
                      className: "text-[clamp(13px,4vw,16px)] leading-tight min-w-0 flex items-center gap-1 flex-wrap",
                      children: [
                        "Decoding ",
                        y("span", { className: "font-black", children: R.toUpperCase() }),
                        c("button", {
                          onClick: () => {
                            (d(R), p(""), ve(lr(R, v)), M(`Sam: Listening to ${R.toUpperCase()}… tap \u2022 and — to match it.`));
                          },
                          className: "px-1.5 py-0.5 rounded bg-[#101D2B] text-white text-[11px] font-bold",
                          "aria-label": `Hear the ${R} code`,
                          children: "\uD83C\uDFA7",
                        }),
                        c("button", {
                          onClick: () => ey(!Ey),
                          className: "px-1.5 py-0.5 rounded bg-[#D6C9A8] text-[#1E2419] text-[11px] font-bold",
                          "aria-label": "Toggle the visible code (accessibility aid)",
                          children: Ey ? "\uD83D\uDE48" : "\uD83D\uDC41",
                        }),
                        Ey && y("span", { className: "font-black", children: si(lr(R, v)) }),
                      ],
                    }),
                    y("div", {
                      className: "text-right shrink-0",
                      children: [
                        y("div", {
                          className: "text-[clamp(12px,3.6vw,13px)] leading-tight",
                          children: [
                            "Your code: ",
                            c("b", {
                              className: "text-[16px]",
                              children:
                                f
                                  .split("")
                                  .map((i) => (i === "-" ? "—" : "•"))
                                  .join(" ") || "—",
                            }),
                          ],
                        }),
                        c("button", { onClick: () => p(""), className: "px-2 py-0.5 rounded bg-[#D6C9A8] font-bold text-[11px]", children: "Clear" }),
                      ],
                    }),
                  ],
                }),
                n.level <= 20
                  ? y("div", {
                      className: "text-[11px] leading-tight shrink-0 flex items-center gap-1.5",
                      children: [
                        c("span", { className: "px-1 py-0.5 rounded bg-[#2F6F68] text-white font-black shrink-0", children: ["STEP ", W ? 3 : w.location ? 2 : 1, "/3"] }),
                        c("span", { className: "font-bold leading-tight", children: W ? "Now hit \uD83D\uDE80 LAUNCH!" : w.location ? "Tap the \uD83D\uDCCD chip to confirm." : `Hear the ${R === "count" ? "count" : R === "location" ? "square" : "heading"} ???, key • / — in order.` }),
                      ],
                    })
                  : y("div", { className: "text-[11px] leading-tight shrink-0", children: ["Decoded ", Ul, "/3 • Count ", w.count ? "✓" : "???", " Location ", w.location ? "✓" : "???", " Direction ", w.direction ? "✓" : "???", c("span", { className: "text-[#5B5A48]", children: " • tap ??? to hear" })] }),
                gi && c("div", { className: "text-[11px] font-black text-[#2F6F68] leading-none shrink-0", children: gi }),
                y("div", {
                  className: "flex gap-2 shrink-0",
                  children: [
                    c("button", { onClick: dd, className: "flex-1 h-[clamp(42px,6dvh,48px)] rounded-xl bg-[#101D2B] text-white font-black text-[clamp(14px,4vw,16px)] border-2 border-white/30", children: "• DOT" }),
                    c("button", { onClick: pd, className: "flex-1 h-[clamp(42px,6dvh,48px)] rounded-xl bg-[#C96A2B] text-white font-black text-[clamp(14px,4vw,16px)] border-2 border-[#E8C33A]", children: "— DASH" }),
                  ],
                }),
                y("div", {
                  className: "flex gap-1.5",
                  children: [
                    y("button", { onClick: yd, className: "flex-1 py-1 rounded-lg bg-[#E8DCC0] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", children: ["\uD83E\uDDF9 Clean"] }),
                    y("button", { onClick: vd, className: "flex-1 py-1 rounded-lg bg-[#E8C33A] text-[#1E2419] font-bold text-[12px] border border-[#8A7A52]", disabled: Hy >= 2, children: ["\uD83D\uDCA1 Hint ", 2 - Hy > 0 ? `(${2 - Hy})` : "none"] }),
                  ],
                }),
                y("div", {
                  className: "flex gap-1.5",
                  children: [
                    y("button", {
                      onClick: () => {
                        if ((d("count"), !w.count)) Kl("count");
                      },
                      className: `flex-1 py-1 rounded-lg font-bold text-[11px] border ${w.count ? "bg-[#2F6F68] text-white border-[#2F6F68]" : "bg-[#E8DCC0] text-[#1E2419] border-[#8A7A52]"}`,
                      children: ["Count ", w.count ? `✓ ${v.count}` : "???"],
                    }),
                    c("button", {
                      onClick: Ri,
                      className: `flex-1 py-1 rounded-lg font-black text-[11px] border ${Q ? "bg-[#A83A2E] text-white border-white pulse-chip" : W ? "bg-[#2F6F68] text-white border-[#2F6F68]" : w.location ? "bg-[#E8C33A] text-[#1E2419] border-[#A83A2E] pulse-chip" : "bg-[#E8DCC0] text-[#1E2419] border-[#8A7A52]"}`,
                      children: Q ? "\uD83D\uDCCD LOST \u2014 TAP" : W ? `\u2713 ${_(v)}` : w.location ? `\uD83D\uDCCD ${_(v)} \u2022 CONFIRM${Vy ? ` ${L}s` : ""}` : "\uD83D\uDCCD Square ???",
                    }),
                    y("button", {
                      onClick: () => {
                        if ((d("direction"), !w.direction)) Kl("direction");
                      },
                      className: `flex-1 py-1 rounded-lg font-bold text-[11px] border ${w.direction ? "bg-[#2F6F68] text-white border-[#2F6F68]" : "bg-[#E8DCC0] text-[#1E2419] border-[#8A7A52]"}`,
                      children: ["Direction ", w.direction ? "✓" : "???"],
                    }),
                  ],
                }),
                y("button", { onClick: Nd, disabled: Q || !!oA, className: "shrink-0 w-full py-1.5 rounded-xl bg-[#A83A2E] text-white font-black text-[clamp(14px,4vw,15px)] border-2 border-[#E8C33A]", children: [oA ? "\uD83D\uDE80 MISSILES FLYING..." : "\uD83D\uDE80 LAUNCH MISSILES!", " ", L > 0 && y("span", { className: "text-[11px]", children: ["• ", L, "s"] })] }),
              ],
            }),
          ],
        }),
      Os &&
        c("div", {
          className: "fixed inset-0 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6 bg-black/70 z-50",
          children: c("div", {
            className: "min-h-full flex items-center justify-center p-3",
            children: y("div", {
              className: "paper-panel rounded-2xl p-3 w-full max-w-[380px] max-h-[92dvh] overflow-y-auto thin-scroll",
              children: [
                y("div", { className: "flex justify-between items-center", children: [c("h2", { className: "font-stencil font-black text-[17px]", children: "\uD83D\uDCCB Signal Log" }), c("button", { onClick: () => Un(!1), className: "px-2 py-1 bg-[#D6C9A8] rounded-lg font-bold", children: "✕" })] }),
                y("div", { className: "mt-2 bg-[#101D2B] text-[#E8DCC0] rounded-xl p-2 text-[13px] leading-snug", children: [c("b", { children: "TARGET SUMMARY" }), c("br", {}), w.count ? v.count : "???", " SHIP", v.count === 1 ? "" : "S", " \u2022 ", w.location ? _(v) : "???", " \u2022 HEADING ", w.direction ? v.direction : "???", c("br", {}), "Decoded ", Ul, "/3 \u2022 Score \u2B50 ", n.score, " \u2022 ", Yl] }),
                c("div", { className: "mt-2 space-y-1", children: bs.slice(-8).map((i, h) => c("div", { className: "bg-[#EFE4C6] border rounded-lg px-2 py-1 text-[12px] leading-snug", children: i }, h)) }),
                y("div", { className: "flex gap-2 mt-3", children: [c("button", { onClick: Bl, className: "flex-1 py-2 rounded-xl bg-[#3E8B84] text-white font-black text-[13px]", children: "↻ Replay Message" }), c("button", { onClick: zd, className: "flex-1 py-2 rounded-xl bg-[#101D2B] text-white font-black text-[13px]", children: "\uD83D\uDCCD Show on Sea" })] }),
                c("p", { className: "text-[11px] text-[#5B5A48] mt-2", children: "MSG 1: Count • MSG 2: Location • MSG 3: Direction" }),
              ],
            }),
          }),
        }),
      Jt === "hit" &&
        c("div", {
          className: "fixed inset-0 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))] pb-6 bg-black/80 z-50",
          children: c("div", {
            className: "min-h-full flex items-center justify-center p-4",
            children: y("div", {
              className: "paper-panel rounded-2xl p-4 w-full max-w-[360px] text-center",
              children: [
                c("div", { className: "text-[54px] explode", children: "\uD83D\uDCA5" }),
                c("h2", { className: "font-stencil font-black text-[22px] leading-none", children: "DIRECT HIT!" }),
                on && c("div", { className: "mt-2 bg-[#E8C33A] rounded-lg px-2 py-1 font-black text-[13px]", children: qA === 6 ? "\uD83C\uDFC6 GRAND COMMANDER! ALL 6 SESSIONS COMPLETE!" : `\uD83C\uDF89 SESSION ${qA} COMPLETE!` }),
                y("p", { className: "text-[13px] mt-1 leading-snug", children: [v.count, " SHIP", v.count === 1 ? "" : "S", " at ", _(v), " heading ", v.direction, " \u2022 +50", c("br", {}), qA === 6 && on ? "\uD83C\uDFC6 GRAND COMMANDER! 60/60!" : on ? `Session ${qA} done — on to Session ${Math.min(6, qA + 1)}!` : "Sam: Brilliant targeting, Commander!"] }),
                y("div", {
                  className: "flex gap-2 mt-3",
                  children: [
                    c("button", {
                      onClick: () => {
                        (jt(null), Un(!0));
                      },
                      className: "flex-1 py-2.5 rounded-xl bg-[#101D2B] text-white font-black text-[13px]",
                      children: "\uD83D\uDCCB Review Log",
                    }),
                    c("button", { onClick: Ed, className: "flex-1 py-2.5 rounded-xl bg-[#3E8B84] text-white font-black text-[13px]", children: m >= 60 ? "↩ Replay Sessions" : on ? "➡ Next Session" : "➡ Next Level" }),
                  ],
                }),
              ],
            }),
          }),
        }),
    ],
  });
}
Zs.createRoot(document.getElementById("root")).render(c(Hs.default.StrictMode, { children: c(vi, {}) }));

