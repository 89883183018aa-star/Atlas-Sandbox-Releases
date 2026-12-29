"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../workspace/scratch/bcf21ec027c3/build12/node_modules/splaytree/dist/splaytree.umd.cjs
var require_splaytree_umd = __commonJS({
  "../../workspace/scratch/bcf21ec027c3/build12/node_modules/splaytree/dist/splaytree.umd.cjs"(exports2, module2) {
    (function(e, t) {
      typeof exports2 == `object` && typeof module2 < `u` ? module2.exports = t() : typeof define == `function` && define.amd ? define([], t) : (e = typeof globalThis < `u` ? globalThis : e || self, e.SplayTree = t());
    })(exports2, function() {
      var e = class {
        constructor(e2, t2) {
          this.next = null, this.key = e2, this.data = t2, this.left = null, this.right = null;
        }
      };
      function t(e2, t2) {
        return e2 > t2 ? 1 : e2 < t2 ? -1 : 0;
      }
      function n(t2, n2, r2) {
        let i2 = new e(null, null), a2 = i2, o2 = i2;
        for (; ; ) {
          let e2 = r2(t2, n2.key);
          if (e2 < 0) {
            if (n2.left === null) break;
            if (r2(t2, n2.left.key) < 0) {
              let e3 = n2.left;
              if (n2.left = e3.right, e3.right = n2, n2 = e3, n2.left === null) break;
            }
            o2.left = n2, o2 = n2, n2 = n2.left;
          } else if (e2 > 0) {
            if (n2.right === null) break;
            if (r2(t2, n2.right.key) > 0) {
              let e3 = n2.right;
              if (n2.right = e3.left, e3.left = n2, n2 = e3, n2.right === null) break;
            }
            a2.right = n2, a2 = n2, n2 = n2.right;
          } else break;
        }
        return a2.right = n2.left, o2.left = n2.right, n2.left = i2.right, n2.right = i2.left, n2;
      }
      function r(t2, r2, i2, a2) {
        let o2 = new e(t2, r2);
        if (i2 === null) return o2.left = o2.right = null, o2;
        i2 = n(t2, i2, a2);
        let s2 = a2(t2, i2.key);
        return s2 < 0 ? (o2.left = i2.left, o2.right = i2, i2.left = null) : s2 >= 0 && (o2.right = i2.right, o2.left = i2, i2.right = null), o2;
      }
      function i(e2, t2, r2) {
        let i2 = null, a2 = null;
        if (t2) {
          t2 = n(e2, t2, r2);
          let o2 = r2(t2.key, e2);
          o2 === 0 ? (i2 = t2.left, a2 = t2.right) : o2 < 0 ? (a2 = t2.right, t2.right = null, i2 = t2) : (i2 = t2.left, t2.left = null, a2 = t2);
        }
        return { left: i2, right: a2 };
      }
      function a(e2, t2, r2) {
        return t2 === null ? e2 : e2 === null ? t2 : (t2 = n(e2.key, t2, r2), t2.left = e2, t2);
      }
      function o(e2, t2, n2, r2, i2) {
        if (e2) {
          r2(`${t2}${n2 ? `\u2514\u2500\u2500 ` : `\u251C\u2500\u2500 `}${i2(e2)}
`);
          let a2 = t2 + (n2 ? `    ` : `\u2502   `);
          e2.left && o(e2.left, a2, false, r2, i2), e2.right && o(e2.right, a2, true, r2, i2);
        }
      }
      var s = class {
        constructor(e2 = t) {
          this._root = null, this._size = 0, this._comparator = e2;
        }
        insert(e2, t2) {
          return this._size++, this._root = r(e2, t2, this._root, this._comparator);
        }
        add(t2, r2) {
          let i2 = new e(t2, r2);
          this._root === null && (i2.left = i2.right = null, this._size++, this._root = i2);
          let a2 = this._comparator, o2 = n(t2, this._root, a2), s2 = a2(t2, o2.key);
          return s2 === 0 ? this._root = o2 : (s2 < 0 ? (i2.left = o2.left, i2.right = o2, o2.left = null) : s2 > 0 && (i2.right = o2.right, i2.left = o2, o2.right = null), this._size++, this._root = i2), this._root;
        }
        remove(e2) {
          this._root = this._remove(e2, this._root, this._comparator);
        }
        _remove(e2, t2, r2) {
          let i2;
          return t2 === null ? null : (t2 = n(e2, t2, r2), r2(e2, t2.key) === 0 ? (t2.left === null ? i2 = t2.right : (i2 = n(e2, t2.left, r2), i2.right = t2.right), this._size--, i2) : t2);
        }
        pop() {
          let e2 = this._root;
          if (e2) {
            for (; e2.left; ) e2 = e2.left;
            return this._root = n(e2.key, this._root, this._comparator), this._root = this._remove(e2.key, this._root, this._comparator), { key: e2.key, data: e2.data };
          }
          return null;
        }
        findStatic(e2) {
          let t2 = this._root, n2 = this._comparator;
          for (; t2; ) {
            let r2 = n2(e2, t2.key);
            if (r2 === 0) return t2;
            t2 = r2 < 0 ? t2.left : t2.right;
          }
          return null;
        }
        find(e2) {
          return this._root && (this._root = n(e2, this._root, this._comparator), this._comparator(e2, this._root.key) !== 0) ? null : this._root;
        }
        contains(e2) {
          let t2 = this._root, n2 = this._comparator;
          for (; t2; ) {
            let r2 = n2(e2, t2.key);
            if (r2 === 0) return true;
            t2 = r2 < 0 ? t2.left : t2.right;
          }
          return false;
        }
        forEach(e2, t2) {
          let n2 = this._root, r2 = [], i2 = false;
          for (; !i2; ) n2 === null ? r2.length === 0 ? i2 = true : (n2 = r2.pop(), e2.call(t2, n2), n2 = n2.right) : (r2.push(n2), n2 = n2.left);
          return this;
        }
        range(e2, t2, n2, r2) {
          let i2 = [], a2 = this._comparator, o2 = this._root, s2;
          for (; i2.length !== 0 || o2; ) if (o2) i2.push(o2), o2 = o2.left;
          else {
            if (o2 = i2.pop(), s2 = a2(o2.key, t2), s2 > 0) break;
            if (a2(o2.key, e2) >= 0 && n2.call(r2, o2)) return this;
            o2 = o2.right;
          }
          return this;
        }
        keys() {
          let e2 = [];
          return this.forEach(({ key: t2 }) => {
            e2.push(t2);
          }), e2;
        }
        values() {
          let e2 = [];
          return this.forEach(({ data: t2 }) => {
            e2.push(t2);
          }), e2;
        }
        min() {
          return this._root ? this.minNode(this._root).key : null;
        }
        max() {
          return this._root ? this.maxNode(this._root).key : null;
        }
        minNode(e2 = this._root) {
          if (e2) for (; e2.left; ) e2 = e2.left;
          return e2;
        }
        maxNode(e2 = this._root) {
          if (e2) for (; e2.right; ) e2 = e2.right;
          return e2;
        }
        at(e2) {
          let t2 = this._root, n2 = false, r2 = 0, i2 = [];
          for (; !n2; ) if (t2) i2.push(t2), t2 = t2.left;
          else if (i2.length > 0) {
            if (t2 = i2.pop(), r2 === e2) return t2;
            r2++, t2 = t2.right;
          } else n2 = true;
          return null;
        }
        next(e2) {
          let t2 = this._root, n2 = null;
          if (e2.right) {
            for (n2 = e2.right; n2.left; ) n2 = n2.left;
            return n2;
          }
          let r2 = this._comparator;
          for (; t2; ) {
            let i2 = r2(e2.key, t2.key);
            if (i2 === 0) break;
            i2 < 0 ? (n2 = t2, t2 = t2.left) : t2 = t2.right;
          }
          return n2;
        }
        prev(e2) {
          let t2 = this._root, n2 = null;
          if (e2.left !== null) {
            for (n2 = e2.left; n2.right; ) n2 = n2.right;
            return n2;
          }
          let r2 = this._comparator;
          for (; t2; ) {
            let i2 = r2(e2.key, t2.key);
            if (i2 === 0) break;
            i2 < 0 ? t2 = t2.left : (n2 = t2, t2 = t2.right);
          }
          return n2;
        }
        clear() {
          return this._root = null, this._size = 0, this;
        }
        toList() {
          return u(this._root);
        }
        load(e2, t2 = [], n2 = false) {
          let r2 = e2.length, i2 = this._comparator;
          if (n2 && p(e2, t2, 0, r2 - 1, i2), this._root === null) this._root = c(e2, t2, 0, r2), this._size = r2;
          else {
            let n3 = f(this.toList(), l(e2, t2), i2);
            r2 = this._size + r2, this._root = d({ head: n3 }, 0, r2), this._size = r2;
          }
          return this;
        }
        isEmpty() {
          return this._root === null;
        }
        get size() {
          return this._size;
        }
        get root() {
          return this._root;
        }
        toString(e2 = (e3) => String(e3.key)) {
          let t2 = [];
          return o(this._root, ``, true, (e3) => t2.push(e3), e2), t2.join(``);
        }
        update(e2, t2, o2) {
          let s2 = this._comparator;
          this._root === null ? this._size++ : (this._root = n(e2, this._root, s2), s2(e2, this._root.key) !== 0 && this._size++);
          let { left: c2, right: l2 } = i(e2, this._root, s2);
          s2(e2, t2) < 0 ? l2 = r(t2, o2, l2, s2) : c2 = r(t2, o2, c2, s2), this._root = a(c2, l2, s2);
        }
        split(e2) {
          return i(e2, this._root, this._comparator);
        }
        *[Symbol.iterator]() {
          let e2 = this._root, t2 = [], n2 = false;
          for (; !n2; ) e2 === null ? t2.length === 0 ? n2 = true : (e2 = t2.pop(), yield e2, e2 = e2.right) : (t2.push(e2), e2 = e2.left);
        }
      };
      function c(t2, n2, r2, i2) {
        let a2 = i2 - r2;
        if (a2 > 0) {
          let o2 = r2 + Math.floor(a2 / 2), s2 = t2[o2], l2 = n2[o2], u2 = new e(s2, l2);
          return u2.left = c(t2, n2, r2, o2), u2.right = c(t2, n2, o2 + 1, i2), u2;
        }
        return null;
      }
      function l(t2, n2) {
        let r2 = new e(null, null), i2 = r2;
        for (let r3 = 0; r3 < t2.length; r3++) i2 = i2.next = new e(t2[r3], n2[r3]);
        return i2.next = null, r2.next;
      }
      function u(t2) {
        let n2 = t2, r2 = [], i2 = false, a2 = new e(null, null), o2 = a2;
        for (; !i2; ) n2 ? (r2.push(n2), n2 = n2.left) : r2.length > 0 ? (n2 = o2 = o2.next = r2.pop(), n2 = n2.right) : i2 = true;
        return o2.next = null, a2.next;
      }
      function d(e2, t2, n2) {
        let r2 = n2 - t2;
        if (r2 > 0) {
          let i2 = t2 + Math.floor(r2 / 2), a2 = d(e2, t2, i2), o2 = e2.head;
          return o2.left = a2, e2.head = e2.head.next, o2.right = d(e2, i2 + 1, n2), o2;
        }
        return null;
      }
      function f(t2, n2, r2) {
        let i2 = new e(null, null), a2 = i2, o2 = t2, s2 = n2;
        for (; o2 !== null && s2 !== null; ) r2(o2.key, s2.key) < 0 ? (a2.next = o2, o2 = o2.next) : (a2.next = s2, s2 = s2.next), a2 = a2.next;
        return o2 === null ? s2 !== null && (a2.next = s2) : a2.next = o2, i2.next;
      }
      function p(e2, t2, n2, r2, i2) {
        if (n2 >= r2) return;
        let a2 = e2[n2 + r2 >> 1], o2 = n2 - 1, s2 = r2 + 1;
        for (; ; ) {
          do
            o2++;
          while (i2(e2[o2], a2) < 0);
          do
            s2--;
          while (i2(e2[s2], a2) > 0);
          if (o2 >= s2) break;
          let n3 = e2[o2];
          e2[o2] = e2[s2], e2[s2] = n3, n3 = t2[o2], t2[o2] = t2[s2], t2[s2] = n3;
        }
        p(e2, t2, n2, s2, i2), p(e2, t2, s2 + 1, r2, i2);
      }
      return s;
    });
  }
});

// ../../workspace/scratch/bcf21ec027c3/build12/node_modules/polygon-clipping/dist/polygon-clipping.cjs.js
var require_polygon_clipping_cjs = __commonJS({
  "../../workspace/scratch/bcf21ec027c3/build12/node_modules/polygon-clipping/dist/polygon-clipping.cjs.js"(exports2, module2) {
    "use strict";
    var SplayTree = require_splaytree_umd();
    function _interopDefaultLegacy(e) {
      return e && typeof e === "object" && "default" in e ? e : { "default": e };
    }
    var SplayTree__default = /* @__PURE__ */ _interopDefaultLegacy(SplayTree);
    var isInBbox = (bbox2, point) => {
      return bbox2.ll.x <= point.x && point.x <= bbox2.ur.x && bbox2.ll.y <= point.y && point.y <= bbox2.ur.y;
    };
    var getBboxOverlap = (b1, b2) => {
      if (b2.ur.x < b1.ll.x || b1.ur.x < b2.ll.x || b2.ur.y < b1.ll.y || b1.ur.y < b2.ll.y) return null;
      const lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
      const upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
      const lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
      const upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
      return {
        ll: {
          x: lowerX,
          y: lowerY
        },
        ur: {
          x: upperX,
          y: upperY
        }
      };
    };
    var epsilon$1 = Number.EPSILON;
    if (epsilon$1 === void 0) epsilon$1 = Math.pow(2, -52);
    var EPSILON_SQ = epsilon$1 * epsilon$1;
    var cmp = (a, b) => {
      if (-epsilon$1 < a && a < epsilon$1) {
        if (-epsilon$1 < b && b < epsilon$1) {
          return 0;
        }
      }
      const ab = a - b;
      if (ab * ab < EPSILON_SQ * a * b) {
        return 0;
      }
      return a < b ? -1 : 1;
    };
    var PtRounder = class {
      constructor() {
        this.reset();
      }
      reset() {
        this.xRounder = new CoordRounder();
        this.yRounder = new CoordRounder();
      }
      round(x, y) {
        return {
          x: this.xRounder.round(x),
          y: this.yRounder.round(y)
        };
      }
    };
    var CoordRounder = class {
      constructor() {
        this.tree = new SplayTree__default["default"]();
        this.round(0);
      }
      // Note: this can rounds input values backwards or forwards.
      //       You might ask, why not restrict this to just rounding
      //       forwards? Wouldn't that allow left endpoints to always
      //       remain left endpoints during splitting (never change to
      //       right). No - it wouldn't, because we snap intersections
      //       to endpoints (to establish independence from the segment
      //       angle for t-intersections).
      round(coord) {
        const node = this.tree.add(coord);
        const prevNode = this.tree.prev(node);
        if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
          this.tree.remove(coord);
          return prevNode.key;
        }
        const nextNode = this.tree.next(node);
        if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
          this.tree.remove(coord);
          return nextNode.key;
        }
        return coord;
      }
    };
    var rounder = new PtRounder();
    var epsilon = 11102230246251565e-32;
    var splitter = 134217729;
    var resulterrbound = (3 + 8 * epsilon) * epsilon;
    function sum(elen, e, flen, f, h) {
      let Q, Qnew, hh, bvirt;
      let enow = e[0];
      let fnow = f[0];
      let eindex = 0;
      let findex = 0;
      if (fnow > enow === fnow > -enow) {
        Q = enow;
        enow = e[++eindex];
      } else {
        Q = fnow;
        fnow = f[++findex];
      }
      let hindex = 0;
      if (eindex < elen && findex < flen) {
        if (fnow > enow === fnow > -enow) {
          Qnew = enow + Q;
          hh = Q - (Qnew - enow);
          enow = e[++eindex];
        } else {
          Qnew = fnow + Q;
          hh = Q - (Qnew - fnow);
          fnow = f[++findex];
        }
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
        while (eindex < elen && findex < flen) {
          if (fnow > enow === fnow > -enow) {
            Qnew = Q + enow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (enow - bvirt);
            enow = e[++eindex];
          } else {
            Qnew = Q + fnow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (fnow - bvirt);
            fnow = f[++findex];
          }
          Q = Qnew;
          if (hh !== 0) {
            h[hindex++] = hh;
          }
        }
      }
      while (eindex < elen) {
        Qnew = Q + enow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (enow - bvirt);
        enow = e[++eindex];
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
      }
      while (findex < flen) {
        Qnew = Q + fnow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (fnow - bvirt);
        fnow = f[++findex];
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
      }
      if (Q !== 0 || hindex === 0) {
        h[hindex++] = Q;
      }
      return hindex;
    }
    function estimate(elen, e) {
      let Q = e[0];
      for (let i = 1; i < elen; i++) Q += e[i];
      return Q;
    }
    function vec(n) {
      return new Float64Array(n);
    }
    var ccwerrboundA = (3 + 16 * epsilon) * epsilon;
    var ccwerrboundB = (2 + 12 * epsilon) * epsilon;
    var ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
    var B = vec(4);
    var C1 = vec(8);
    var C2 = vec(12);
    var D = vec(16);
    var u = vec(4);
    function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
      let acxtail, acytail, bcxtail, bcytail;
      let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u3;
      const acx = ax - cx;
      const bcx = bx - cx;
      const acy = ay - cy;
      const bcy = by - cy;
      s1 = acx * bcy;
      c = splitter * acx;
      ahi = c - (c - acx);
      alo = acx - ahi;
      c = splitter * bcy;
      bhi = c - (c - bcy);
      blo = bcy - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acy * bcx;
      c = splitter * acy;
      ahi = c - (c - acy);
      alo = acy - ahi;
      c = splitter * bcx;
      bhi = c - (c - bcx);
      blo = bcx - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      B[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      B[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      B[2] = _j - (u3 - bvirt) + (_i - bvirt);
      B[3] = u3;
      let det = estimate(4, B);
      let errbound = ccwerrboundB * detsum;
      if (det >= errbound || -det >= errbound) {
        return det;
      }
      bvirt = ax - acx;
      acxtail = ax - (acx + bvirt) + (bvirt - cx);
      bvirt = bx - bcx;
      bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
      bvirt = ay - acy;
      acytail = ay - (acy + bvirt) + (bvirt - cy);
      bvirt = by - bcy;
      bcytail = by - (bcy + bvirt) + (bvirt - cy);
      if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
        return det;
      }
      errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
      det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
      if (det >= errbound || -det >= errbound) return det;
      s1 = acxtail * bcy;
      c = splitter * acxtail;
      ahi = c - (c - acxtail);
      alo = acxtail - ahi;
      c = splitter * bcy;
      bhi = c - (c - bcy);
      blo = bcy - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acytail * bcx;
      c = splitter * acytail;
      ahi = c - (c - acytail);
      alo = acytail - ahi;
      c = splitter * bcx;
      bhi = c - (c - bcx);
      blo = bcx - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const C1len = sum(4, B, 4, u, C1);
      s1 = acx * bcytail;
      c = splitter * acx;
      ahi = c - (c - acx);
      alo = acx - ahi;
      c = splitter * bcytail;
      bhi = c - (c - bcytail);
      blo = bcytail - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acy * bcxtail;
      c = splitter * acy;
      ahi = c - (c - acy);
      alo = acy - ahi;
      c = splitter * bcxtail;
      bhi = c - (c - bcxtail);
      blo = bcxtail - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const C2len = sum(C1len, C1, 4, u, C2);
      s1 = acxtail * bcytail;
      c = splitter * acxtail;
      ahi = c - (c - acxtail);
      alo = acxtail - ahi;
      c = splitter * bcytail;
      bhi = c - (c - bcytail);
      blo = bcytail - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acytail * bcxtail;
      c = splitter * acytail;
      ahi = c - (c - acytail);
      alo = acytail - ahi;
      c = splitter * bcxtail;
      bhi = c - (c - bcxtail);
      blo = bcxtail - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const Dlen = sum(C2len, C2, 4, u, D);
      return D[Dlen - 1];
    }
    function orient2d(ax, ay, bx, by, cx, cy) {
      const detleft = (ay - cy) * (bx - cx);
      const detright = (ax - cx) * (by - cy);
      const det = detleft - detright;
      const detsum = Math.abs(detleft + detright);
      if (Math.abs(det) >= ccwerrboundA * detsum) return det;
      return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
    }
    var crossProduct = (a, b) => a.x * b.y - a.y * b.x;
    var dotProduct = (a, b) => a.x * b.x + a.y * b.y;
    var compareVectorAngles = (basePt, endPt1, endPt2) => {
      const res = orient2d(basePt.x, basePt.y, endPt1.x, endPt1.y, endPt2.x, endPt2.y);
      if (res > 0) return -1;
      if (res < 0) return 1;
      return 0;
    };
    var length = (v) => Math.sqrt(dotProduct(v, v));
    var sineOfAngle = (pShared, pBase, pAngle) => {
      const vBase = {
        x: pBase.x - pShared.x,
        y: pBase.y - pShared.y
      };
      const vAngle = {
        x: pAngle.x - pShared.x,
        y: pAngle.y - pShared.y
      };
      return crossProduct(vAngle, vBase) / length(vAngle) / length(vBase);
    };
    var cosineOfAngle = (pShared, pBase, pAngle) => {
      const vBase = {
        x: pBase.x - pShared.x,
        y: pBase.y - pShared.y
      };
      const vAngle = {
        x: pAngle.x - pShared.x,
        y: pAngle.y - pShared.y
      };
      return dotProduct(vAngle, vBase) / length(vAngle) / length(vBase);
    };
    var horizontalIntersection = (pt, v, y) => {
      if (v.y === 0) return null;
      return {
        x: pt.x + v.x / v.y * (y - pt.y),
        y
      };
    };
    var verticalIntersection = (pt, v, x) => {
      if (v.x === 0) return null;
      return {
        x,
        y: pt.y + v.y / v.x * (x - pt.x)
      };
    };
    var intersection$1 = (pt1, v1, pt2, v2) => {
      if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
      if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
      if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
      if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
      const kross = crossProduct(v1, v2);
      if (kross == 0) return null;
      const ve = {
        x: pt2.x - pt1.x,
        y: pt2.y - pt1.y
      };
      const d1 = crossProduct(ve, v1) / kross;
      const d2 = crossProduct(ve, v2) / kross;
      const x1 = pt1.x + d2 * v1.x, x2 = pt2.x + d1 * v2.x;
      const y1 = pt1.y + d2 * v1.y, y2 = pt2.y + d1 * v2.y;
      const x = (x1 + x2) / 2;
      const y = (y1 + y2) / 2;
      return {
        x,
        y
      };
    };
    var SweepEvent = class _SweepEvent {
      // for ordering sweep events in the sweep event queue
      static compare(a, b) {
        const ptCmp = _SweepEvent.comparePoints(a.point, b.point);
        if (ptCmp !== 0) return ptCmp;
        if (a.point !== b.point) a.link(b);
        if (a.isLeft !== b.isLeft) return a.isLeft ? 1 : -1;
        return Segment.compare(a.segment, b.segment);
      }
      // for ordering points in sweep line order
      static comparePoints(aPt, bPt) {
        if (aPt.x < bPt.x) return -1;
        if (aPt.x > bPt.x) return 1;
        if (aPt.y < bPt.y) return -1;
        if (aPt.y > bPt.y) return 1;
        return 0;
      }
      // Warning: 'point' input will be modified and re-used (for performance)
      constructor(point, isLeft) {
        if (point.events === void 0) point.events = [this];
        else point.events.push(this);
        this.point = point;
        this.isLeft = isLeft;
      }
      link(other) {
        if (other.point === this.point) {
          throw new Error("Tried to link already linked events");
        }
        const otherEvents = other.point.events;
        for (let i = 0, iMax = otherEvents.length; i < iMax; i++) {
          const evt = otherEvents[i];
          this.point.events.push(evt);
          evt.point = this.point;
        }
        this.checkForConsuming();
      }
      /* Do a pass over our linked events and check to see if any pair
       * of segments match, and should be consumed. */
      checkForConsuming() {
        const numEvents = this.point.events.length;
        for (let i = 0; i < numEvents; i++) {
          const evt1 = this.point.events[i];
          if (evt1.segment.consumedBy !== void 0) continue;
          for (let j = i + 1; j < numEvents; j++) {
            const evt2 = this.point.events[j];
            if (evt2.consumedBy !== void 0) continue;
            if (evt1.otherSE.point.events !== evt2.otherSE.point.events) continue;
            evt1.segment.consume(evt2.segment);
          }
        }
      }
      getAvailableLinkedEvents() {
        const events = [];
        for (let i = 0, iMax = this.point.events.length; i < iMax; i++) {
          const evt = this.point.events[i];
          if (evt !== this && !evt.segment.ringOut && evt.segment.isInResult()) {
            events.push(evt);
          }
        }
        return events;
      }
      /**
       * Returns a comparator function for sorting linked events that will
       * favor the event that will give us the smallest left-side angle.
       * All ring construction starts as low as possible heading to the right,
       * so by always turning left as sharp as possible we'll get polygons
       * without uncessary loops & holes.
       *
       * The comparator function has a compute cache such that it avoids
       * re-computing already-computed values.
       */
      getLeftmostComparator(baseEvent) {
        const cache = /* @__PURE__ */ new Map();
        const fillCache = (linkedEvent) => {
          const nextEvent = linkedEvent.otherSE;
          cache.set(linkedEvent, {
            sine: sineOfAngle(this.point, baseEvent.point, nextEvent.point),
            cosine: cosineOfAngle(this.point, baseEvent.point, nextEvent.point)
          });
        };
        return (a, b) => {
          if (!cache.has(a)) fillCache(a);
          if (!cache.has(b)) fillCache(b);
          const {
            sine: asine,
            cosine: acosine
          } = cache.get(a);
          const {
            sine: bsine,
            cosine: bcosine
          } = cache.get(b);
          if (asine >= 0 && bsine >= 0) {
            if (acosine < bcosine) return 1;
            if (acosine > bcosine) return -1;
            return 0;
          }
          if (asine < 0 && bsine < 0) {
            if (acosine < bcosine) return -1;
            if (acosine > bcosine) return 1;
            return 0;
          }
          if (bsine < asine) return -1;
          if (bsine > asine) return 1;
          return 0;
        };
      }
    };
    var segmentId = 0;
    var Segment = class _Segment {
      /* This compare() function is for ordering segments in the sweep
       * line tree, and does so according to the following criteria:
       *
       * Consider the vertical line that lies an infinestimal step to the
       * right of the right-more of the two left endpoints of the input
       * segments. Imagine slowly moving a point up from negative infinity
       * in the increasing y direction. Which of the two segments will that
       * point intersect first? That segment comes 'before' the other one.
       *
       * If neither segment would be intersected by such a line, (if one
       * or more of the segments are vertical) then the line to be considered
       * is directly on the right-more of the two left inputs.
       */
      static compare(a, b) {
        const alx = a.leftSE.point.x;
        const blx = b.leftSE.point.x;
        const arx = a.rightSE.point.x;
        const brx = b.rightSE.point.x;
        if (brx < alx) return 1;
        if (arx < blx) return -1;
        const aly = a.leftSE.point.y;
        const bly = b.leftSE.point.y;
        const ary = a.rightSE.point.y;
        const bry = b.rightSE.point.y;
        if (alx < blx) {
          if (bly < aly && bly < ary) return 1;
          if (bly > aly && bly > ary) return -1;
          const aCmpBLeft = a.comparePoint(b.leftSE.point);
          if (aCmpBLeft < 0) return 1;
          if (aCmpBLeft > 0) return -1;
          const bCmpARight = b.comparePoint(a.rightSE.point);
          if (bCmpARight !== 0) return bCmpARight;
          return -1;
        }
        if (alx > blx) {
          if (aly < bly && aly < bry) return -1;
          if (aly > bly && aly > bry) return 1;
          const bCmpALeft = b.comparePoint(a.leftSE.point);
          if (bCmpALeft !== 0) return bCmpALeft;
          const aCmpBRight = a.comparePoint(b.rightSE.point);
          if (aCmpBRight < 0) return 1;
          if (aCmpBRight > 0) return -1;
          return 1;
        }
        if (aly < bly) return -1;
        if (aly > bly) return 1;
        if (arx < brx) {
          const bCmpARight = b.comparePoint(a.rightSE.point);
          if (bCmpARight !== 0) return bCmpARight;
        }
        if (arx > brx) {
          const aCmpBRight = a.comparePoint(b.rightSE.point);
          if (aCmpBRight < 0) return 1;
          if (aCmpBRight > 0) return -1;
        }
        if (arx !== brx) {
          const ay = ary - aly;
          const ax = arx - alx;
          const by = bry - bly;
          const bx = brx - blx;
          if (ay > ax && by < bx) return 1;
          if (ay < ax && by > bx) return -1;
        }
        if (arx > brx) return 1;
        if (arx < brx) return -1;
        if (ary < bry) return -1;
        if (ary > bry) return 1;
        if (a.id < b.id) return -1;
        if (a.id > b.id) return 1;
        return 0;
      }
      /* Warning: a reference to ringWindings input will be stored,
       *  and possibly will be later modified */
      constructor(leftSE, rightSE, rings, windings) {
        this.id = ++segmentId;
        this.leftSE = leftSE;
        leftSE.segment = this;
        leftSE.otherSE = rightSE;
        this.rightSE = rightSE;
        rightSE.segment = this;
        rightSE.otherSE = leftSE;
        this.rings = rings;
        this.windings = windings;
      }
      static fromRing(pt1, pt2, ring) {
        let leftPt, rightPt, winding;
        const cmpPts = SweepEvent.comparePoints(pt1, pt2);
        if (cmpPts < 0) {
          leftPt = pt1;
          rightPt = pt2;
          winding = 1;
        } else if (cmpPts > 0) {
          leftPt = pt2;
          rightPt = pt1;
          winding = -1;
        } else throw new Error(`Tried to create degenerate segment at [${pt1.x}, ${pt1.y}]`);
        const leftSE = new SweepEvent(leftPt, true);
        const rightSE = new SweepEvent(rightPt, false);
        return new _Segment(leftSE, rightSE, [ring], [winding]);
      }
      /* When a segment is split, the rightSE is replaced with a new sweep event */
      replaceRightSE(newRightSE) {
        this.rightSE = newRightSE;
        this.rightSE.segment = this;
        this.rightSE.otherSE = this.leftSE;
        this.leftSE.otherSE = this.rightSE;
      }
      bbox() {
        const y1 = this.leftSE.point.y;
        const y2 = this.rightSE.point.y;
        return {
          ll: {
            x: this.leftSE.point.x,
            y: y1 < y2 ? y1 : y2
          },
          ur: {
            x: this.rightSE.point.x,
            y: y1 > y2 ? y1 : y2
          }
        };
      }
      /* A vector from the left point to the right */
      vector() {
        return {
          x: this.rightSE.point.x - this.leftSE.point.x,
          y: this.rightSE.point.y - this.leftSE.point.y
        };
      }
      isAnEndpoint(pt) {
        return pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y || pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y;
      }
      /* Compare this segment with a point.
       *
       * A point P is considered to be colinear to a segment if there
       * exists a distance D such that if we travel along the segment
       * from one * endpoint towards the other a distance D, we find
       * ourselves at point P.
       *
       * Return value indicates:
       *
       *   1: point lies above the segment (to the left of vertical)
       *   0: point is colinear to segment
       *  -1: point lies below the segment (to the right of vertical)
       */
      comparePoint(point) {
        if (this.isAnEndpoint(point)) return 0;
        const lPt = this.leftSE.point;
        const rPt = this.rightSE.point;
        const v = this.vector();
        if (lPt.x === rPt.x) {
          if (point.x === lPt.x) return 0;
          return point.x < lPt.x ? 1 : -1;
        }
        const yDist = (point.y - lPt.y) / v.y;
        const xFromYDist = lPt.x + yDist * v.x;
        if (point.x === xFromYDist) return 0;
        const xDist = (point.x - lPt.x) / v.x;
        const yFromXDist = lPt.y + xDist * v.y;
        if (point.y === yFromXDist) return 0;
        return point.y < yFromXDist ? -1 : 1;
      }
      /**
       * Given another segment, returns the first non-trivial intersection
       * between the two segments (in terms of sweep line ordering), if it exists.
       *
       * A 'non-trivial' intersection is one that will cause one or both of the
       * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
       *
       *   * endpoint of segA with endpoint of segB --> trivial
       *   * endpoint of segA with point along segB --> non-trivial
       *   * endpoint of segB with point along segA --> non-trivial
       *   * point along segA with point along segB --> non-trivial
       *
       * If no non-trivial intersection exists, return null
       * Else, return null.
       */
      getIntersection(other) {
        const tBbox = this.bbox();
        const oBbox = other.bbox();
        const bboxOverlap = getBboxOverlap(tBbox, oBbox);
        if (bboxOverlap === null) return null;
        const tlp = this.leftSE.point;
        const trp = this.rightSE.point;
        const olp = other.leftSE.point;
        const orp = other.rightSE.point;
        const touchesOtherLSE = isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
        const touchesThisLSE = isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
        const touchesOtherRSE = isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
        const touchesThisRSE = isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
        if (touchesThisLSE && touchesOtherLSE) {
          if (touchesThisRSE && !touchesOtherRSE) return trp;
          if (!touchesThisRSE && touchesOtherRSE) return orp;
          return null;
        }
        if (touchesThisLSE) {
          if (touchesOtherRSE) {
            if (tlp.x === orp.x && tlp.y === orp.y) return null;
          }
          return tlp;
        }
        if (touchesOtherLSE) {
          if (touchesThisRSE) {
            if (trp.x === olp.x && trp.y === olp.y) return null;
          }
          return olp;
        }
        if (touchesThisRSE && touchesOtherRSE) return null;
        if (touchesThisRSE) return trp;
        if (touchesOtherRSE) return orp;
        const pt = intersection$1(tlp, this.vector(), olp, other.vector());
        if (pt === null) return null;
        if (!isInBbox(bboxOverlap, pt)) return null;
        return rounder.round(pt.x, pt.y);
      }
      /**
       * Split the given segment into multiple segments on the given points.
       *  * Each existing segment will retain its leftSE and a new rightSE will be
       *    generated for it.
       *  * A new segment will be generated which will adopt the original segment's
       *    rightSE, and a new leftSE will be generated for it.
       *  * If there are more than two points given to split on, new segments
       *    in the middle will be generated with new leftSE and rightSE's.
       *  * An array of the newly generated SweepEvents will be returned.
       *
       * Warning: input array of points is modified
       */
      split(point) {
        const newEvents = [];
        const alreadyLinked = point.events !== void 0;
        const newLeftSE = new SweepEvent(point, true);
        const newRightSE = new SweepEvent(point, false);
        const oldRightSE = this.rightSE;
        this.replaceRightSE(newRightSE);
        newEvents.push(newRightSE);
        newEvents.push(newLeftSE);
        const newSeg = new _Segment(newLeftSE, oldRightSE, this.rings.slice(), this.windings.slice());
        if (SweepEvent.comparePoints(newSeg.leftSE.point, newSeg.rightSE.point) > 0) {
          newSeg.swapEvents();
        }
        if (SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0) {
          this.swapEvents();
        }
        if (alreadyLinked) {
          newLeftSE.checkForConsuming();
          newRightSE.checkForConsuming();
        }
        return newEvents;
      }
      /* Swap which event is left and right */
      swapEvents() {
        const tmpEvt = this.rightSE;
        this.rightSE = this.leftSE;
        this.leftSE = tmpEvt;
        this.leftSE.isLeft = true;
        this.rightSE.isLeft = false;
        for (let i = 0, iMax = this.windings.length; i < iMax; i++) {
          this.windings[i] *= -1;
        }
      }
      /* Consume another segment. We take their rings under our wing
       * and mark them as consumed. Use for perfectly overlapping segments */
      consume(other) {
        let consumer = this;
        let consumee = other;
        while (consumer.consumedBy) consumer = consumer.consumedBy;
        while (consumee.consumedBy) consumee = consumee.consumedBy;
        const cmp2 = _Segment.compare(consumer, consumee);
        if (cmp2 === 0) return;
        if (cmp2 > 0) {
          const tmp = consumer;
          consumer = consumee;
          consumee = tmp;
        }
        if (consumer.prev === consumee) {
          const tmp = consumer;
          consumer = consumee;
          consumee = tmp;
        }
        for (let i = 0, iMax = consumee.rings.length; i < iMax; i++) {
          const ring = consumee.rings[i];
          const winding = consumee.windings[i];
          const index2 = consumer.rings.indexOf(ring);
          if (index2 === -1) {
            consumer.rings.push(ring);
            consumer.windings.push(winding);
          } else consumer.windings[index2] += winding;
        }
        consumee.rings = null;
        consumee.windings = null;
        consumee.consumedBy = consumer;
        consumee.leftSE.consumedBy = consumer.leftSE;
        consumee.rightSE.consumedBy = consumer.rightSE;
      }
      /* The first segment previous segment chain that is in the result */
      prevInResult() {
        if (this._prevInResult !== void 0) return this._prevInResult;
        if (!this.prev) this._prevInResult = null;
        else if (this.prev.isInResult()) this._prevInResult = this.prev;
        else this._prevInResult = this.prev.prevInResult();
        return this._prevInResult;
      }
      beforeState() {
        if (this._beforeState !== void 0) return this._beforeState;
        if (!this.prev) this._beforeState = {
          rings: [],
          windings: [],
          multiPolys: []
        };
        else {
          const seg = this.prev.consumedBy || this.prev;
          this._beforeState = seg.afterState();
        }
        return this._beforeState;
      }
      afterState() {
        if (this._afterState !== void 0) return this._afterState;
        const beforeState = this.beforeState();
        this._afterState = {
          rings: beforeState.rings.slice(0),
          windings: beforeState.windings.slice(0),
          multiPolys: []
        };
        const ringsAfter = this._afterState.rings;
        const windingsAfter = this._afterState.windings;
        const mpsAfter = this._afterState.multiPolys;
        for (let i = 0, iMax = this.rings.length; i < iMax; i++) {
          const ring = this.rings[i];
          const winding = this.windings[i];
          const index2 = ringsAfter.indexOf(ring);
          if (index2 === -1) {
            ringsAfter.push(ring);
            windingsAfter.push(winding);
          } else windingsAfter[index2] += winding;
        }
        const polysAfter = [];
        const polysExclude = [];
        for (let i = 0, iMax = ringsAfter.length; i < iMax; i++) {
          if (windingsAfter[i] === 0) continue;
          const ring = ringsAfter[i];
          const poly = ring.poly;
          if (polysExclude.indexOf(poly) !== -1) continue;
          if (ring.isExterior) polysAfter.push(poly);
          else {
            if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
            const index2 = polysAfter.indexOf(ring.poly);
            if (index2 !== -1) polysAfter.splice(index2, 1);
          }
        }
        for (let i = 0, iMax = polysAfter.length; i < iMax; i++) {
          const mp = polysAfter[i].multiPoly;
          if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
        }
        return this._afterState;
      }
      /* Is this segment part of the final result? */
      isInResult() {
        if (this.consumedBy) return false;
        if (this._isInResult !== void 0) return this._isInResult;
        const mpsBefore = this.beforeState().multiPolys;
        const mpsAfter = this.afterState().multiPolys;
        switch (operation.type) {
          case "union": {
            const noBefores = mpsBefore.length === 0;
            const noAfters = mpsAfter.length === 0;
            this._isInResult = noBefores !== noAfters;
            break;
          }
          case "intersection": {
            let least;
            let most;
            if (mpsBefore.length < mpsAfter.length) {
              least = mpsBefore.length;
              most = mpsAfter.length;
            } else {
              least = mpsAfter.length;
              most = mpsBefore.length;
            }
            this._isInResult = most === operation.numMultiPolys && least < most;
            break;
          }
          case "xor": {
            const diff = Math.abs(mpsBefore.length - mpsAfter.length);
            this._isInResult = diff % 2 === 1;
            break;
          }
          case "difference": {
            const isJustSubject = (mps) => mps.length === 1 && mps[0].isSubject;
            this._isInResult = isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
            break;
          }
          default:
            throw new Error(`Unrecognized operation type found ${operation.type}`);
        }
        return this._isInResult;
      }
    };
    var RingIn = class {
      constructor(geomRing, poly, isExterior) {
        if (!Array.isArray(geomRing) || geomRing.length === 0) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        this.poly = poly;
        this.isExterior = isExterior;
        this.segments = [];
        if (typeof geomRing[0][0] !== "number" || typeof geomRing[0][1] !== "number") {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        const firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
        this.bbox = {
          ll: {
            x: firstPoint.x,
            y: firstPoint.y
          },
          ur: {
            x: firstPoint.x,
            y: firstPoint.y
          }
        };
        let prevPoint = firstPoint;
        for (let i = 1, iMax = geomRing.length; i < iMax; i++) {
          if (typeof geomRing[i][0] !== "number" || typeof geomRing[i][1] !== "number") {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          let point = rounder.round(geomRing[i][0], geomRing[i][1]);
          if (point.x === prevPoint.x && point.y === prevPoint.y) continue;
          this.segments.push(Segment.fromRing(prevPoint, point, this));
          if (point.x < this.bbox.ll.x) this.bbox.ll.x = point.x;
          if (point.y < this.bbox.ll.y) this.bbox.ll.y = point.y;
          if (point.x > this.bbox.ur.x) this.bbox.ur.x = point.x;
          if (point.y > this.bbox.ur.y) this.bbox.ur.y = point.y;
          prevPoint = point;
        }
        if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
          this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
        }
      }
      getSweepEvents() {
        const sweepEvents = [];
        for (let i = 0, iMax = this.segments.length; i < iMax; i++) {
          const segment = this.segments[i];
          sweepEvents.push(segment.leftSE);
          sweepEvents.push(segment.rightSE);
        }
        return sweepEvents;
      }
    };
    var PolyIn = class {
      constructor(geomPoly, multiPoly) {
        if (!Array.isArray(geomPoly)) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        this.exteriorRing = new RingIn(geomPoly[0], this, true);
        this.bbox = {
          ll: {
            x: this.exteriorRing.bbox.ll.x,
            y: this.exteriorRing.bbox.ll.y
          },
          ur: {
            x: this.exteriorRing.bbox.ur.x,
            y: this.exteriorRing.bbox.ur.y
          }
        };
        this.interiorRings = [];
        for (let i = 1, iMax = geomPoly.length; i < iMax; i++) {
          const ring = new RingIn(geomPoly[i], this, false);
          if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
          if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
          if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
          if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
          this.interiorRings.push(ring);
        }
        this.multiPoly = multiPoly;
      }
      getSweepEvents() {
        const sweepEvents = this.exteriorRing.getSweepEvents();
        for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          const ringSweepEvents = this.interiorRings[i].getSweepEvents();
          for (let j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
            sweepEvents.push(ringSweepEvents[j]);
          }
        }
        return sweepEvents;
      }
    };
    var MultiPolyIn = class {
      constructor(geom, isSubject) {
        if (!Array.isArray(geom)) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        try {
          if (typeof geom[0][0][0] === "number") geom = [geom];
        } catch (ex) {
        }
        this.polys = [];
        this.bbox = {
          ll: {
            x: Number.POSITIVE_INFINITY,
            y: Number.POSITIVE_INFINITY
          },
          ur: {
            x: Number.NEGATIVE_INFINITY,
            y: Number.NEGATIVE_INFINITY
          }
        };
        for (let i = 0, iMax = geom.length; i < iMax; i++) {
          const poly = new PolyIn(geom[i], this);
          if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
          if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
          if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
          if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
          this.polys.push(poly);
        }
        this.isSubject = isSubject;
      }
      getSweepEvents() {
        const sweepEvents = [];
        for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
          const polySweepEvents = this.polys[i].getSweepEvents();
          for (let j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
            sweepEvents.push(polySweepEvents[j]);
          }
        }
        return sweepEvents;
      }
    };
    var RingOut = class _RingOut {
      /* Given the segments from the sweep line pass, compute & return a series
       * of closed rings from all the segments marked to be part of the result */
      static factory(allSegments) {
        const ringsOut = [];
        for (let i = 0, iMax = allSegments.length; i < iMax; i++) {
          const segment = allSegments[i];
          if (!segment.isInResult() || segment.ringOut) continue;
          let prevEvent = null;
          let event = segment.leftSE;
          let nextEvent = segment.rightSE;
          const events = [event];
          const startingPoint = event.point;
          const intersectionLEs = [];
          while (true) {
            prevEvent = event;
            event = nextEvent;
            events.push(event);
            if (event.point === startingPoint) break;
            while (true) {
              const availableLEs = event.getAvailableLinkedEvents();
              if (availableLEs.length === 0) {
                const firstPt = events[0].point;
                const lastPt = events[events.length - 1].point;
                throw new Error(`Unable to complete output ring starting at [${firstPt.x}, ${firstPt.y}]. Last matching segment found ends at [${lastPt.x}, ${lastPt.y}].`);
              }
              if (availableLEs.length === 1) {
                nextEvent = availableLEs[0].otherSE;
                break;
              }
              let indexLE = null;
              for (let j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
                if (intersectionLEs[j].point === event.point) {
                  indexLE = j;
                  break;
                }
              }
              if (indexLE !== null) {
                const intersectionLE = intersectionLEs.splice(indexLE)[0];
                const ringEvents = events.splice(intersectionLE.index);
                ringEvents.unshift(ringEvents[0].otherSE);
                ringsOut.push(new _RingOut(ringEvents.reverse()));
                continue;
              }
              intersectionLEs.push({
                index: events.length,
                point: event.point
              });
              const comparator = event.getLeftmostComparator(prevEvent);
              nextEvent = availableLEs.sort(comparator)[0].otherSE;
              break;
            }
          }
          ringsOut.push(new _RingOut(events));
        }
        return ringsOut;
      }
      constructor(events) {
        this.events = events;
        for (let i = 0, iMax = events.length; i < iMax; i++) {
          events[i].segment.ringOut = this;
        }
        this.poly = null;
      }
      getGeom() {
        let prevPt = this.events[0].point;
        const points = [prevPt];
        for (let i = 1, iMax = this.events.length - 1; i < iMax; i++) {
          const pt2 = this.events[i].point;
          const nextPt2 = this.events[i + 1].point;
          if (compareVectorAngles(pt2, prevPt, nextPt2) === 0) continue;
          points.push(pt2);
          prevPt = pt2;
        }
        if (points.length === 1) return null;
        const pt = points[0];
        const nextPt = points[1];
        if (compareVectorAngles(pt, prevPt, nextPt) === 0) points.shift();
        points.push(points[0]);
        const step = this.isExteriorRing() ? 1 : -1;
        const iStart = this.isExteriorRing() ? 0 : points.length - 1;
        const iEnd = this.isExteriorRing() ? points.length : -1;
        const orderedPoints = [];
        for (let i = iStart; i != iEnd; i += step) orderedPoints.push([points[i].x, points[i].y]);
        return orderedPoints;
      }
      isExteriorRing() {
        if (this._isExteriorRing === void 0) {
          const enclosing = this.enclosingRing();
          this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
        }
        return this._isExteriorRing;
      }
      enclosingRing() {
        if (this._enclosingRing === void 0) {
          this._enclosingRing = this._calcEnclosingRing();
        }
        return this._enclosingRing;
      }
      /* Returns the ring that encloses this one, if any */
      _calcEnclosingRing() {
        let leftMostEvt = this.events[0];
        for (let i = 1, iMax = this.events.length; i < iMax; i++) {
          const evt = this.events[i];
          if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
        }
        let prevSeg = leftMostEvt.segment.prevInResult();
        let prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        while (true) {
          if (!prevSeg) return null;
          if (!prevPrevSeg) return prevSeg.ringOut;
          if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
            if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
              return prevSeg.ringOut;
            } else return prevSeg.ringOut.enclosingRing();
          }
          prevSeg = prevPrevSeg.prevInResult();
          prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        }
      }
    };
    var PolyOut = class {
      constructor(exteriorRing) {
        this.exteriorRing = exteriorRing;
        exteriorRing.poly = this;
        this.interiorRings = [];
      }
      addInterior(ring) {
        this.interiorRings.push(ring);
        ring.poly = this;
      }
      getGeom() {
        const geom = [this.exteriorRing.getGeom()];
        if (geom[0] === null) return null;
        for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          const ringGeom = this.interiorRings[i].getGeom();
          if (ringGeom === null) continue;
          geom.push(ringGeom);
        }
        return geom;
      }
    };
    var MultiPolyOut = class {
      constructor(rings) {
        this.rings = rings;
        this.polys = this._composePolys(rings);
      }
      getGeom() {
        const geom = [];
        for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
          const polyGeom = this.polys[i].getGeom();
          if (polyGeom === null) continue;
          geom.push(polyGeom);
        }
        return geom;
      }
      _composePolys(rings) {
        const polys = [];
        for (let i = 0, iMax = rings.length; i < iMax; i++) {
          const ring = rings[i];
          if (ring.poly) continue;
          if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
          else {
            const enclosingRing = ring.enclosingRing();
            if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
            enclosingRing.poly.addInterior(ring);
          }
        }
        return polys;
      }
    };
    var SweepLine = class {
      constructor(queue) {
        let comparator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Segment.compare;
        this.queue = queue;
        this.tree = new SplayTree__default["default"](comparator);
        this.segments = [];
      }
      process(event) {
        const segment = event.segment;
        const newEvents = [];
        if (event.consumedBy) {
          if (event.isLeft) this.queue.remove(event.otherSE);
          else this.tree.remove(segment);
          return newEvents;
        }
        const node = event.isLeft ? this.tree.add(segment) : this.tree.find(segment);
        if (!node) throw new Error(`Unable to find segment #${segment.id} [${segment.leftSE.point.x}, ${segment.leftSE.point.y}] -> [${segment.rightSE.point.x}, ${segment.rightSE.point.y}] in SweepLine tree.`);
        let prevNode = node;
        let nextNode = node;
        let prevSeg = void 0;
        let nextSeg = void 0;
        while (prevSeg === void 0) {
          prevNode = this.tree.prev(prevNode);
          if (prevNode === null) prevSeg = null;
          else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
        }
        while (nextSeg === void 0) {
          nextNode = this.tree.next(nextNode);
          if (nextNode === null) nextSeg = null;
          else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
        }
        if (event.isLeft) {
          let prevMySplitter = null;
          if (prevSeg) {
            const prevInter = prevSeg.getIntersection(segment);
            if (prevInter !== null) {
              if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
              if (!prevSeg.isAnEndpoint(prevInter)) {
                const newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          let nextMySplitter = null;
          if (nextSeg) {
            const nextInter = nextSeg.getIntersection(segment);
            if (nextInter !== null) {
              if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
              if (!nextSeg.isAnEndpoint(nextInter)) {
                const newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          if (prevMySplitter !== null || nextMySplitter !== null) {
            let mySplitter = null;
            if (prevMySplitter === null) mySplitter = nextMySplitter;
            else if (nextMySplitter === null) mySplitter = prevMySplitter;
            else {
              const cmpSplitters = SweepEvent.comparePoints(prevMySplitter, nextMySplitter);
              mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
            }
            this.queue.remove(segment.rightSE);
            newEvents.push(segment.rightSE);
            const newEventsFromSplit = segment.split(mySplitter);
            for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
              newEvents.push(newEventsFromSplit[i]);
            }
          }
          if (newEvents.length > 0) {
            this.tree.remove(segment);
            newEvents.push(event);
          } else {
            this.segments.push(segment);
            segment.prev = prevSeg;
          }
        } else {
          if (prevSeg && nextSeg) {
            const inter = prevSeg.getIntersection(nextSeg);
            if (inter !== null) {
              if (!prevSeg.isAnEndpoint(inter)) {
                const newEventsFromSplit = this._splitSafely(prevSeg, inter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
              if (!nextSeg.isAnEndpoint(inter)) {
                const newEventsFromSplit = this._splitSafely(nextSeg, inter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          this.tree.remove(segment);
        }
        return newEvents;
      }
      /* Safely split a segment that is currently in the datastructures
       * IE - a segment other than the one that is currently being processed. */
      _splitSafely(seg, pt) {
        this.tree.remove(seg);
        const rightSE = seg.rightSE;
        this.queue.remove(rightSE);
        const newEvents = seg.split(pt);
        newEvents.push(rightSE);
        if (seg.consumedBy === void 0) this.tree.add(seg);
        return newEvents;
      }
    };
    var POLYGON_CLIPPING_MAX_QUEUE_SIZE = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6;
    var POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
    var Operation = class {
      run(type, geom, moreGeoms) {
        operation.type = type;
        rounder.reset();
        const multipolys = [new MultiPolyIn(geom, true)];
        for (let i = 0, iMax = moreGeoms.length; i < iMax; i++) {
          multipolys.push(new MultiPolyIn(moreGeoms[i], false));
        }
        operation.numMultiPolys = multipolys.length;
        if (operation.type === "difference") {
          const subject = multipolys[0];
          let i = 1;
          while (i < multipolys.length) {
            if (getBboxOverlap(multipolys[i].bbox, subject.bbox) !== null) i++;
            else multipolys.splice(i, 1);
          }
        }
        if (operation.type === "intersection") {
          for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
            const mpA = multipolys[i];
            for (let j = i + 1, jMax = multipolys.length; j < jMax; j++) {
              if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null) return [];
            }
          }
        }
        const queue = new SplayTree__default["default"](SweepEvent.compare);
        for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
          const sweepEvents = multipolys[i].getSweepEvents();
          for (let j = 0, jMax = sweepEvents.length; j < jMax; j++) {
            queue.insert(sweepEvents[j]);
            if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
              throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
            }
          }
        }
        const sweepLine = new SweepLine(queue);
        let prevQueueSize = queue.size;
        let node = queue.pop();
        while (node) {
          const evt = node.key;
          if (queue.size === prevQueueSize) {
            const seg = evt.segment;
            throw new Error(`Unable to pop() ${evt.isLeft ? "left" : "right"} SweepEvent [${evt.point.x}, ${evt.point.y}] from segment #${seg.id} [${seg.leftSE.point.x}, ${seg.leftSE.point.y}] -> [${seg.rightSE.point.x}, ${seg.rightSE.point.y}] from queue.`);
          }
          if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
            throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
          }
          if (sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) {
            throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
          }
          const newEvents = sweepLine.process(evt);
          for (let i = 0, iMax = newEvents.length; i < iMax; i++) {
            const evt2 = newEvents[i];
            if (evt2.consumedBy === void 0) queue.insert(evt2);
          }
          prevQueueSize = queue.size;
          node = queue.pop();
        }
        rounder.reset();
        const ringsOut = RingOut.factory(sweepLine.segments);
        const result = new MultiPolyOut(ringsOut);
        return result.getGeom();
      }
    };
    var operation = new Operation();
    var union = function(geom) {
      for (var _len = arguments.length, moreGeoms = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        moreGeoms[_key - 1] = arguments[_key];
      }
      return operation.run("union", geom, moreGeoms);
    };
    var intersection = function(geom) {
      for (var _len2 = arguments.length, moreGeoms = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        moreGeoms[_key2 - 1] = arguments[_key2];
      }
      return operation.run("intersection", geom, moreGeoms);
    };
    var xor = function(geom) {
      for (var _len3 = arguments.length, moreGeoms = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
        moreGeoms[_key3 - 1] = arguments[_key3];
      }
      return operation.run("xor", geom, moreGeoms);
    };
    var difference = function(subjectGeom) {
      for (var _len4 = arguments.length, clippingGeoms = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
        clippingGeoms[_key4 - 1] = arguments[_key4];
      }
      return operation.run("difference", subjectGeom, clippingGeoms);
    };
    var index = {
      union,
      intersection,
      xor,
      difference
    };
    module2.exports = index;
  }
});

// tests/dev29-real-packs.ts
var import_node_fs = __toESM(require("node:fs"));
var import_node_zlib = require("node:zlib");
var import_node_assert = require("node:assert");

// frontend/coverage-mask.ts
var import_polygon_clipping = __toESM(require_polygon_clipping_cjs());
var bounds = (a) => {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of a) {
    b[0] = Math.min(b[0], x);
    b[1] = Math.min(b[1], y);
    b[2] = Math.max(b[2], x);
    b[3] = Math.max(b[3], y);
  }
  return b;
};
var overlaps = (a, b) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
var asMulti = (g) => g.type === "Polygon" ? [g.coordinates] : g.coordinates;
var same = (a, b) => Math.abs(a[0] - b[0]) < 1e-10 && Math.abs(a[1] - b[1]) < 1e-10;
var CELL = 0.1;
var CoverageMask = class {
  polygons;
  box;
  edges = [];
  bins = /* @__PURE__ */ new Map();
  long = [];
  constructor(g) {
    this.polygons = asMulti(g);
    this.box = bounds(this.polygons.flat(2));
    for (const ring of this.polygons.flat()) for (let i = 1; i < ring.length; i++) {
      const a = ring[i - 1], b = ring[i], e = { a, b, box: bounds([a, b]) };
      this.edges.push(e);
      const low = Math.floor(e.box[1] / CELL), high = Math.floor(e.box[3] / CELL);
      if (high - low > 64) {
        this.long.push(e);
        continue;
      }
      for (let y = low; y <= high; y++) {
        let arr = this.bins.get(y);
        if (!arr) this.bins.set(y, arr = []);
        arr.push(e);
      }
    }
  }
  contains(p) {
    if (!overlaps(this.box, [...p, ...p])) return false;
    let inside = false;
    for (const list of [this.bins.get(Math.floor(p[1] / CELL)) || [], this.long]) for (const { a, b } of list) if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    return inside;
  }
  subtractPolygon(g) {
    const poly = asMulti(g);
    if (!overlaps(bounds(poly.flat(2)), this.box)) return { type: "MultiPolygon", coordinates: poly };
    const result = import_polygon_clipping.default.difference(poly, this.polygons);
    return result.length ? { type: "MultiPolygon", coordinates: result } : null;
  }
  subtractLine(path) {
    if (!overlaps(bounds(path), this.box)) return [path];
    const out = [];
    let line = [];
    const emit = () => {
      if (line.length >= 2) out.push(line);
      line = [];
    };
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i], bb = bounds([a, b]);
      if (same(a, b)) continue;
      if (!overlaps(bb, this.box)) {
        if (line.length && !same(line.at(-1), a)) emit();
        if (!line.length) line.push(a);
        line.push(b);
        continue;
      }
      const dx = b[0] - a[0], dy = b[1] - a[1], ts = [0, 1], low = Math.floor(bb[1] / CELL), high = Math.floor(bb[3] / CELL);
      const candidates = /* @__PURE__ */ new Set();
      if (high - low > 128) {
        for (const e of this.edges) candidates.add(e);
      } else {
        for (let y = low; y <= high; y++) for (const e of this.bins.get(y) || []) candidates.add(e);
        for (const e of this.long) candidates.add(e);
      }
      for (const e of candidates) {
        if (!overlaps(bb, e.box)) continue;
        const ex = e.b[0] - e.a[0], ey = e.b[1] - e.a[1], det = dx * ey - dy * ex, ux = e.a[0] - a[0], uy = e.a[1] - a[1];
        if (Math.abs(det) < 1e-16) continue;
        const t = (ux * ey - uy * ex) / det, u = (ux * dy - uy * dx) / det;
        if (t > 0 && t < 1 && u >= -1e-10 && u <= 1 + 1e-10) ts.push(t);
      }
      ts.sort((a2, b2) => a2 - b2);
      for (let j = 1; j < ts.length; j++) {
        const t = ts[j - 1], u = ts[j];
        if (u - t < 1e-12) continue;
        const p = (v2) => [a[0] + dx * v2, a[1] + dy * v2];
        if (this.contains(p((t + u) / 2))) {
          emit();
          continue;
        }
        const v = p(t), w = p(u);
        if (line.length && !same(line.at(-1), v)) emit();
        if (!line.length) line.push(v);
        line.push(w);
      }
    }
    emit();
    return out;
  }
};

// frontend/pack-data.ts
var MAX_COORDS = 65e4;
var MAX_FEATURES = 9e4;
var worldId = (p) => p.world?.id ?? (["kuban-adygea", "slavyansky", "earth"].includes(p.scope) ? "earth" : "legacy-" + p.scope);
var validCategoryId = (p) => typeof p === "string" && /^[a-z0-9][a-z0-9._-]{0,39}$/.test(p);
function geometryRings(g) {
  switch (g.type) {
    case "Polygon":
      return g.coordinates;
    case "MultiPolygon":
      return g.coordinates.flat();
    case "LineString":
      return [g.coordinates];
    case "MultiLineString":
      return g.coordinates;
    default:
      return [];
  }
}
var finiteCoord = (p) => Array.isArray(p) && p.length === 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 85.051129;
var validText = (p, max = 200) => typeof p === "string" && p.length > 0 && p.length <= max;
function validatePack(value) {
  const v = value;
  if (!v || v.schema !== 2 || !validCategoryId(v.scope) || !Array.isArray(v.categories) || !v.categories.length || v.categories.length > 100 || !v.coverage || !validText(v.id, 80) || !/^[a-z0-9][a-z0-9._-]*$/.test(v.id) || !validText(v.name) || !validText(v.source, 1500) || !Array.isArray(v.bounds) || v.bounds.length !== 4 || !finiteCoord(v.bounds.slice(0, 2)) || !finiteCoord(v.bounds.slice(2)) || v.bounds[0] >= v.bounds[2] || v.bounds[1] >= v.bounds[3] || !Array.isArray(v.features) || !Array.isArray(v.routes) || !Number.isInteger(v.routeZoom) || v.routeZoom < 0 || v.routeZoom > 15 || v.features.length + v.routes.length > MAX_FEATURES) throw Error("\u041D\u0443\u0436\u0435\u043D \u0441\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0433\u0435\u043E\u043F\u0430\u043A\u0435\u0442 Atlas v2");
  if (v.world !== void 0 && (!v.world || !validCategoryId(v.world.id) || !validText(v.world.name, 120))) throw Error("\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043C\u0438\u0440 \u0433\u0435\u043E\u043F\u0430\u043A\u0435\u0442\u0430");
  if (v.view && (!Number.isFinite(v.view.min) || !Number.isFinite(v.view.max) || v.view.min < 0 || v.view.max > 22 || v.view.min >= v.view.max || v.view.start !== null && (!Number.isFinite(v.view.start) || v.view.start < v.view.min || v.view.start > v.view.max))) throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430");
  const categories2 = /* @__PURE__ */ new Map();
  for (const c of v.categories) {
    if (!c || !validCategoryId(c.id) || categories2.has(c.id) || !validText(c.label, 120) || !["area", "line"].includes(c.geometry) || c.role !== void 0 && !["country", "region", "district", "settlement", "boundary", "other"].includes(c.role) || c.minZoom !== void 0 && (!Number.isFinite(c.minZoom) || c.minZoom < 0 || c.minZoom > 20)) throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F \u0433\u0435\u043E\u043F\u0430\u043A\u0435\u0442\u0430");
    categories2.set(c.id, c);
  }
  let count = 0;
  const ids = /* @__PURE__ */ new Set();
  const check = (a, min, closed = false) => {
    if (!Array.isArray(a) || a.length < min || (count += a.length) > MAX_COORDS || !a.every(finiteCoord)) throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0433\u0435\u043E\u043F\u0430\u043A\u0435\u0442\u0430");
    if (closed && (a[0][0] !== a[a.length - 1][0] || a[0][1] !== a[a.length - 1][1])) throw Error("\u041A\u043E\u043D\u0442\u0443\u0440 \u0433\u0435\u043E\u043F\u0430\u043A\u0435\u0442\u0430 \u043D\u0435 \u0437\u0430\u043C\u043A\u043D\u0443\u0442");
  };
  if (!["Polygon", "MultiPolygon"].includes(v.coverage.type)) throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430 \u043A\u0430\u0440\u0442\u044B");
  const scopeRings = geometryRings(v.coverage);
  if (!scopeRings.length) throw Error("\u041F\u0443\u0441\u0442\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043A\u0430\u0440\u0442\u044B");
  for (const r of scopeRings) check(r, 4, true);
  for (const f of v.features) {
    const g = f?.geometry, p = f?.properties;
    if (f?.type !== "Feature" || !p || !validText(p.id) || !validText(p.name) || !validText(p.source, 1500) || !categories2.has(p.kind ?? "") || ids.has(p.id) || !g || !["LineString", "MultiLineString", "Polygon", "MultiPolygon"].includes(g.type)) throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0433\u0435\u043E\u043E\u0431\u044A\u0435\u043A\u0442");
    ids.add(p.id);
    const a = geometryRings(g), poly = g.type === "Polygon" || g.type === "MultiPolygon";
    if (!a.length) throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 \u0433\u0435\u043E\u043E\u0431\u044A\u0435\u043A\u0442");
    for (const r of a) check(r, poly ? 4 : 2, poly);
    if (categories2.get(p.kind).geometry === "area" !== poly) throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0442\u0438\u043F \u0433\u0435\u043E\u043E\u0431\u044A\u0435\u043A\u0442\u0430");
  }
  for (const r of v.routes) {
    if (!r || !validText(r.key) || ids.has(r.key) || !["road", "rail", "river"].includes(r.mode) || !validText(r.class, 80)) throw Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u043D\u044B\u0439 \u0441\u043B\u043E\u0439");
    ids.add(r.key);
    check(r.coords, 2);
  }
  return v;
}
var bbox = (a) => {
  const b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of a) {
    b[0] = Math.min(b[0], x);
    b[1] = Math.min(b[1], y);
    b[2] = Math.max(b[2], x);
    b[3] = Math.max(b[3], y);
  }
  return b;
};
var overlaps2 = (a, b) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
var cell = 0.05;
var data = [];
var revision = 0;
var features = [];
var featureGroups = /* @__PURE__ */ new Map();
var categories = [];
var routeFeatures = [];
var routeIndex = /* @__PURE__ */ new Map();
var long = [];
var routeBoxes = [];
var listeners = /* @__PURE__ */ new Set();
var availableCategories = () => [...categories];
function composePackData(next) {
  const checked = next.map(validatePack);
  if (checked.some((p) => worldId(p) !== worldId(checked[0]))) throw Error("\u041D\u0435\u043B\u044C\u0437\u044F \u0441\u043C\u0435\u0448\u0438\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u043D\u044B\u0435 \u043C\u0438\u0440\u044B");
  const definitions = /* @__PURE__ */ new Map();
  for (const p of checked) for (const c of p.categories) {
    const old = definitions.get(c.id);
    if (old && old.geometry !== c.geometry) throw Error("\u041D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: " + c.id);
    definitions.set(c.id, c);
  }
  let vertices = 0;
  for (const p of checked) {
    for (const f of p.features) for (const r of geometryRings(f.geometry)) vertices += r.length;
    for (const r of p.routes) vertices += r.coords.length;
    for (const r of geometryRings(p.coverage)) vertices += r.length;
  }
  if (vertices > MAX_COORDS * 2) throw Error("\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043E \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E. \u041E\u0442\u043A\u043B\u044E\u0447\u0438 \u0447\u0430\u0441\u0442\u044C \u043F\u0430\u043A\u0435\u0442\u043E\u0432.");
  const masks = checked.map((p, i) => i < checked.length - 1 ? new CoverageMask(p.coverage) : null), kinds = checked.map((p) => new Set(p.features.map((f) => f.properties.kind))), modes = checked.map((p) => new Set(p.routes.map((r) => r.mode)));
  const out = [], routes = [], seen = /* @__PURE__ */ new Set();
  let derived = 0;
  for (const [i, p] of checked.entries()) {
    for (const f of p.features) {
      const id = p.id + ":" + f.properties.id;
      if (seen.has(id)) continue;
      seen.add(id);
      let g = f.geometry;
      for (let j = 0; j < i && g; j++) if (kinds[j].has(f.properties.kind)) {
        if (g.type === "Polygon" || g.type === "MultiPolygon") g = masks[j].subtractPolygon(g);
        else {
          const pieces = (g.type === "LineString" ? [g.coordinates] : g.coordinates).flatMap((r) => masks[j].subtractLine(r));
          g = pieces.length ? { type: "MultiLineString", coordinates: pieces } : null;
        }
      }
      if (g) {
        derived += geometryRings(g).reduce((n, r) => n + r.length, 0);
        out.push({ ...f, geometry: g, id, properties: { ...f.properties, id, canonical: true } });
      }
    }
    for (const r of p.routes) {
      const key = p.id + ":" + r.key;
      if (seen.has(key)) continue;
      seen.add(key);
      let lines = [r.coords];
      for (let j = 0; j < i && lines.length; j++) if (modes[j].has(r.mode)) lines = lines.flatMap((a) => masks[j].subtractLine(a));
      for (const [j, coords] of lines.entries()) {
        derived += coords.length;
        routes.push({ ...r, key: key + (lines.length > 1 ? ":" + j : ""), coords, seamMeters: r.mode === "road" ? Math.min(8, Math.max(0.15, 400750167e-1 / 2 ** p.routeZoom / 4096 * 1.35)) : void 0 });
      }
    }
  }
  if (derived > MAX_COORDS * 2) throw Error("\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438 \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u0430\u043A\u0435\u0442\u043E\u0432");
  return { features: out, routes };
}
function installPackData(checked, composition) {
  data = checked;
  features = composition.features;
  featureGroups = /* @__PURE__ */ new Map();
  for (const f of features) {
    const k = f.properties.kind;
    const a = featureGroups.get(k);
    if (a) a.push(f);
    else featureGroups.set(k, [f]);
  }
  categories = [...new Map([...checked].reverse().flatMap((p) => p.categories).map((c) => [c.id, c])).values()].filter((c) => featureGroups.has(c.id));
  routeFeatures = composition.routes;
  routeIndex = /* @__PURE__ */ new Map();
  long = [];
  routeBoxes = [];
  for (const r of routeFeatures) {
    const i = routeBoxes.push(bbox(r.coords)) - 1, b = routeBoxes[i], x = Math.floor(b[0] / cell), xx = Math.floor(b[2] / cell), y = Math.floor(b[1] / cell), yy = Math.floor(b[3] / cell);
    if ((xx - x + 1) * (yy - y + 1) > 256) {
      long.push(i);
      continue;
    }
    for (let u = x; u <= xx; u++) for (let v = y; v <= yy; v++) {
      const k = u + "," + v, a = routeIndex.get(k);
      if (a) a.push(i);
      else routeIndex.set(k, [i]);
    }
  }
  revision++;
  for (const fn of listeners) fn();
}
function setPackData(next) {
  installPackData(next, composePackData(next));
}
var packFeatures = (kind) => ({ type: "FeatureCollection", features: featureGroups.get(kind) || [] });
function packRoutes(mode, box, budget = 25e3) {
  if (mode === "admin" || mode === "city") {
    const out = [], cats = new Map(availableCategories().map((c) => [c.id, c]));
    for (const f of features) {
      const k = f.properties.kind;
      const c = cats.get(k ?? "");
      if (mode === "city" ? c?.role !== "settlement" : !["country", "region", "district", "boundary"].includes(c?.role ?? "")) continue;
      for (const [i, r] of geometryRings(f.geometry).entries()) {
        if (overlaps2(bbox(r), box)) out.push({ key: f.properties.id + ":" + i, coords: r });
      }
    }
    return out;
  }
  if (!["road", "rail", "river"].includes(mode)) return [];
  const x = Math.floor(box[0] / cell), xx = Math.floor(box[2] / cell), y = Math.floor(box[1] / cell), yy = Math.floor(box[3] / cell), ids = new Set(long);
  if ((xx - x + 1) * (yy - y + 1) > 1e4) {
    for (let i = 0; i < routeFeatures.length; i++) ids.add(i);
  } else {
    for (let u = x; u <= xx; u++) for (let v = y; v <= yy; v++) for (const i of routeIndex.get(u + "," + v) || []) ids.add(i);
  }
  const result = [];
  let n = 0;
  const eligible = [...ids].filter((i) => routeFeatures[i].mode === mode && overlaps2(routeBoxes[i], box));
  if (eligible.reduce((n2, i) => n2 + routeFeatures[i].coords.length, 0) > budget) {
    const x2 = (box[0] + box[2]) / 2, y2 = (box[1] + box[3]) / 2, score = (i) => {
      const b = routeBoxes[i];
      return Math.max(0, b[0] - x2, x2 - b[2]) ** 2 + Math.max(0, b[1] - y2, y2 - b[3]) ** 2;
    };
    eligible.sort((a, b) => score(a) - score(b));
  }
  for (const i of eligible) {
    const r = routeFeatures[i];
    if (n + r.coords.length > budget) continue;
    n += r.coords.length;
    result.push(r);
  }
  return result;
}

// frontend/motion.ts
var same2 = (a, b) => a[0] === b[0] && a[1] === b[1];
var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function nearestRoute(p, paths2, radius, project, lock) {
  let best = null, min = radius, work = 0;
  for (const path of paths2) {
    if (lock && path.key !== lock) continue;
    const a = path.coords;
    if (!a.length) continue;
    for (let i = 0; i < Math.max(1, a.length - 1); i++) {
      if (++work > 25e3) return best;
      const c = a[i], d = a[i + 1] || c;
      if (Math.abs(c[0] - d[0]) > 180) continue;
      const u = project(c), v = project(d), dx = v.x - u.x, dy = v.y - u.y, t = Math.max(0, Math.min(1, ((p.x - u.x) * dx + (p.y - u.y) * dy) / (dx * dx + dy * dy || 1))), distance = Math.hypot(u.x + t * dx - p.x, u.y + t * dy - p.y);
      if (distance < min) {
        min = distance;
        best = { path, segment: i, t, coord: t <= 1e-8 ? c : t >= 1 - 1e-8 ? d : [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t], distance };
      }
    }
  }
  return best;
}
function connectedRoute(start, end, candidates, project, maxSteps = 128, maxWork = 25e3) {
  const paths2 = [...candidates, start.path, end.path];
  const coords = [], projected = [], adj = [], nodes = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set();
  const node = (p, key = p.map((n) => Math.round(n * 1e7)).join(",")) => {
    let i = nodes.get(key);
    if (i === void 0) {
      i = coords.length;
      nodes.set(key, i);
      coords.push(p);
      projected.push(project(p));
      adj.push([]);
    }
    return i;
  };
  const edge = (a2, b2) => {
    if (a2 === b2) return;
    const w = dist(projected[a2], projected[b2]);
    if (!Number.isFinite(w)) return;
    adj[a2].push({ to: b2, w });
    adj[b2].push({ to: a2, w });
  };
  const S = node(start.coord, "@start"), T = node(end.coord, "@end");
  let work = 0;
  const repair = [];
  function attach(h, n) {
    const a2 = h.path.coords[h.segment], b2 = h.path.coords[h.segment + 1];
    if (!a2 || !b2 || Math.abs(a2[0] - b2[0]) > 180) return;
    edge(n, node(a2));
    edge(n, node(b2));
  }
  for (const path of paths2) {
    const c = path.coords;
    if (c.length < 2) continue;
    const sig = path.key + ":" + c[0].join(",") + ":" + c[c.length - 1].join(",") + ":" + c.length;
    if (seen.has(sig)) continue;
    seen.add(sig);
    if ((work += c.length) > maxWork) return null;
    for (let i = 1; i < c.length; i++) if (Math.abs(c[i][0] - c[i - 1][0]) <= 180) edge(node(c[i - 1]), node(c[i]));
    if (path.seamMeters && path.class) {
      for (const i of [0, c.length - 1]) repair.push({ id: node(c[i]), path: path.key, cls: path.class, meters: path.seamMeters, end: true });
    }
  }
  const grid = /* @__PURE__ */ new Map(), cell2 = 1e-4;
  const cellOf = (p) => [Math.floor(p[0] / cell2), Math.floor(p[1] / cell2)];
  for (const a2 of repair) {
    const [x, y] = cellOf(coords[a2.id]), k = x + "," + y;
    const arr = grid.get(k);
    if (arr) arr.push(a2);
    else grid.set(k, [a2]);
  }
  for (const a2 of repair) {
    const p = coords[a2.id], [x, y] = cellOf(p), rx = Math.min(12, Math.ceil(a2.meters / (111320 * Math.max(0.08, Math.cos(p[1] * Math.PI / 180)) * cell2)));
    let best, min = Infinity, ambiguous = false;
    for (let u = x - rx; u <= x + rx; u++) for (let v = y - 1; v <= y + 1; v++) for (const b2 of grid.get(u + "," + v) || []) {
      if (a2.id === b2.id || a2.path === b2.path || a2.cls !== b2.cls) continue;
      const q = coords[b2.id], meters = Math.hypot((q[0] - p[0]) * 111320 * Math.cos((q[1] + p[1]) * Math.PI / 360), (q[1] - p[1]) * 111320);
      if (meters > Math.min(a2.meters, b2.meters)) continue;
      if (meters < min - 0.15) {
        best = b2;
        min = meters;
        ambiguous = false;
      } else if (best && b2.id !== best.id && Math.abs(meters - min) <= 0.15) ambiguous = true;
    }
    if (best && !ambiguous) edge(a2.id, best.id);
  }
  attach(start, S);
  attach(end, T);
  const a = start.path.coords, b = end.path.coords;
  if (start.segment === end.segment && same2(a[start.segment], b[end.segment]) && same2(a[start.segment + 1], b[end.segment + 1])) edge(S, T);
  const d = new Float64Array(coords.length).fill(Infinity), prev = new Int32Array(coords.length).fill(-1);
  d[S] = 0;
  const heap = [];
  const push = (v) => {
    let i = heap.push(v) - 1;
    while (i) {
      const p = i - 1 >> 1;
      if (heap[p][0] <= v[0]) break;
      heap[i] = heap[p];
      i = p;
    }
    heap[i] = v;
  };
  const pop = () => {
    const v = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (i * 2 + 1 < heap.length) {
        let c = i * 2 + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    return v;
  };
  push([0, S]);
  while (heap.length) {
    const [w, u] = pop();
    if (w !== d[u]) continue;
    if (u === T) break;
    for (const e of adj[u]) {
      const n = w + e.w;
      if (n < d[e.to]) {
        d[e.to] = n;
        prev[e.to] = u;
        push([n, e.to]);
      }
    }
  }
  if (!Number.isFinite(d[T])) return null;
  const out = [];
  for (let u = T; u !== S; u = prev[u]) {
    if (u < 0 || out.length >= maxSteps) return null;
    out.push(coords[u]);
  }
  return out.reverse().filter((p, i, all) => i === 0 ? !same2(p, start.coord) : !same2(p, all[i - 1]));
}
var layerIds = {
  road: ["overview-highways", ...["geo-", "metro-"].flatMap((prefix) => ["motorway", "trail", "track", "secondary"].map((r) => prefix + r)), "geo-major-roads", "geo-minor-roads", "metro-major-roads", "metro-minor-roads", "ofm-minor-road", "ofm-major-road"],
  rail: ["geo-rail", "metro-rail", "ofm-minor-road"],
  river: ["geo-waterline", "metro-waterline", "ofm-waterway", "rivers", "rivers-detail"],
  admin: ["stable-regions", ...["geo-", "metro-"].flatMap((prefix) => ["country", "region", "county", "locality"].map((kind) => prefix + "boundaries-" + kind)), "geo-disputed-boundaries", "metro-disputed-boundaries", "ofm-borders", "ofm-disputed-borders", "borders", "admin-lines", "admin-disputed", "disputed-lines"],
  city: ["geo-boundaries-locality", "metro-boundaries-locality"],
  line: ["edges"],
  polygon: ["edges"],
  marker: ["markers", "marker-circles", "custom-markers"]
};

// tests/dev29-real-packs.ts
var read = (path) => {
  const fd = import_node_fs.default.openSync(path, "r");
  try {
    const h = Buffer.alloc(127);
    import_node_fs.default.readSync(fd, h, 0, 127, 0);
    import_node_assert.strict.equal(h.subarray(0, 7).toString(), "PMTiles");
    const off = Number(h.readBigUInt64LE(24)), len = Number(h.readBigUInt64LE(32));
    (0, import_node_assert.strict)(len < 16 * 1024 * 1024);
    const b = Buffer.alloc(len);
    import_node_fs.default.readSync(fd, b, 0, len, off);
    return validatePack(JSON.parse((h[97] === 2 ? (0, import_node_zlib.gunzipSync)(b) : b).toString()).atlas);
  } finally {
    import_node_fs.default.closeSync(fd);
  }
};
var world = read(process.argv[2]);
import_node_assert.strict.equal(worldId(world), "earth");
(0, import_node_assert.strict)(world.features.length >= 200);
setPackData([world]);
import_node_assert.strict.equal(packFeatures("countries").features.length, world.features.length);
console.log("PASS real optional Earth PMTiles:", world.features.length, "country and territory geographies, one canonical source");
if (process.argv[3]) {
  const region = read(process.argv[3]);
  import_node_assert.strict.equal(worldId(region), "earth");
  setPackData([region, world]);
  import_node_assert.strict.equal(packFeatures("countries").features.length, world.features.length);
  (0, import_node_assert.strict)(availableCategories().some((c) => c.role === "district") && availableCategories().some((c) => c.role === "settlement"));
  const bounds2 = region.bounds;
  const routes = packRoutes("road", bounds2, 15e4);
  (0, import_node_assert.strict)(routes.length > 10);
  const project = ([x, y]) => ({ x: x * 1e4, y: y * 1e4 });
  let ok = 0;
  for (const road of routes.filter((r) => r.coords.length >= 3).slice(0, 40)) {
    const a = nearestRoute(project(road.coords[0]), [road], 1, project), b = nearestRoute(project(road.coords.at(-1)), [road], 1, project);
    if (a && b && connectedRoute(a, b, [road], project, 4e3)) ok++;
  }
  (0, import_node_assert.strict)(ok > 10);
  console.log("PASS actual Dev27.3 regional metadata with world root:", region.features.length, "local features,", routes.length, "road paths,", ok, "native road path traversals");
}
/*! Bundled license information:

splaytree/dist/splaytree.umd.cjs:
  (**
   * splaytree v3.2.4
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <alex@milevski.co>
   * @license MIT
   * @preserve
   *)
*/
