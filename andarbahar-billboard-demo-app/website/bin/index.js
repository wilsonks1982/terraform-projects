(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from2, except, desc) => {
    if (from2 && typeof from2 === "object" || typeof from2 === "function") {
      for (let key of __getOwnPropNames(from2))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from2[key], enumerable: !(desc = __getOwnPropDesc(from2, key)) || desc.enumerable });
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

  // node_modules/mithril/render/vnode.js
  var require_vnode = __commonJS({
    "node_modules/mithril/render/vnode.js"(exports, module) {
      "use strict";
      function Vnode(tag, key, attrs, children, text, dom) {
        return { tag, key, attrs, children, text, dom, is: void 0, domSize: void 0, state: void 0, events: void 0, instance: void 0 };
      }
      Vnode.normalize = function(node2) {
        if (Array.isArray(node2)) return Vnode("[", void 0, void 0, Vnode.normalizeChildren(node2), void 0, void 0);
        if (node2 == null || typeof node2 === "boolean") return null;
        if (typeof node2 === "object") return node2;
        return Vnode("#", void 0, void 0, String(node2), void 0, void 0);
      };
      Vnode.normalizeChildren = function(input) {
        var children = [];
        if (input.length) {
          var isKeyed = input[0] != null && input[0].key != null;
          for (var i = 1; i < input.length; i++) {
            if ((input[i] != null && input[i].key != null) !== isKeyed) {
              throw new TypeError(
                isKeyed && (input[i] != null || typeof input[i] === "boolean") ? "In fragments, vnodes must either all have keys or none have keys. You may wish to consider using an explicit keyed empty fragment, m.fragment({key: ...}), instead of a hole." : "In fragments, vnodes must either all have keys or none have keys."
              );
            }
          }
          for (var i = 0; i < input.length; i++) {
            children[i] = Vnode.normalize(input[i]);
          }
        }
        return children;
      };
      module.exports = Vnode;
    }
  });

  // node_modules/mithril/render/hyperscriptVnode.js
  var require_hyperscriptVnode = __commonJS({
    "node_modules/mithril/render/hyperscriptVnode.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      module.exports = function() {
        var attrs = arguments[this], start = this + 1, children;
        if (attrs == null) {
          attrs = {};
        } else if (typeof attrs !== "object" || attrs.tag != null || Array.isArray(attrs)) {
          attrs = {};
          start = this;
        }
        if (arguments.length === start + 1) {
          children = arguments[start];
          if (!Array.isArray(children)) children = [children];
        } else {
          children = [];
          while (start < arguments.length) children.push(arguments[start++]);
        }
        return Vnode("", attrs.key, attrs, children);
      };
    }
  });

  // node_modules/mithril/util/hasOwn.js
  var require_hasOwn = __commonJS({
    "node_modules/mithril/util/hasOwn.js"(exports, module) {
      "use strict";
      module.exports = {}.hasOwnProperty;
    }
  });

  // node_modules/mithril/render/hyperscript.js
  var require_hyperscript = __commonJS({
    "node_modules/mithril/render/hyperscript.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      var hyperscriptVnode = require_hyperscriptVnode();
      var hasOwn = require_hasOwn();
      var selectorParser = /(?:(^|#|\.)([^#\.\[\]]+))|(\[(.+?)(?:\s*=\s*("|'|)((?:\\["'\]]|.)*?)\5)?\])/g;
      var selectorCache = /* @__PURE__ */ Object.create(null);
      function isEmpty(object) {
        for (var key in object) if (hasOwn.call(object, key)) return false;
        return true;
      }
      function compileSelector(selector) {
        var match2, tag = "div", classes = [], attrs = {};
        while (match2 = selectorParser.exec(selector)) {
          var type = match2[1], value = match2[2];
          if (type === "" && value !== "") tag = value;
          else if (type === "#") attrs.id = value;
          else if (type === ".") classes.push(value);
          else if (match2[3][0] === "[") {
            var attrValue = match2[6];
            if (attrValue) attrValue = attrValue.replace(/\\(["'])/g, "$1").replace(/\\\\/g, "\\");
            if (match2[4] === "class") classes.push(attrValue);
            else attrs[match2[4]] = attrValue === "" ? attrValue : attrValue || true;
          }
        }
        if (classes.length > 0) attrs.className = classes.join(" ");
        if (isEmpty(attrs)) attrs = null;
        return selectorCache[selector] = { tag, attrs };
      }
      function execSelector(state2, vnode) {
        var attrs = vnode.attrs;
        var hasClass = hasOwn.call(attrs, "class");
        var className = hasClass ? attrs.class : attrs.className;
        vnode.tag = state2.tag;
        if (state2.attrs != null) {
          attrs = Object.assign({}, state2.attrs, attrs);
          if (className != null || state2.attrs.className != null) attrs.className = className != null ? state2.attrs.className != null ? String(state2.attrs.className) + " " + String(className) : className : state2.attrs.className != null ? state2.attrs.className : null;
        } else {
          if (className != null) attrs.className = className;
        }
        if (hasClass) attrs.class = null;
        if (state2.tag === "input" && hasOwn.call(attrs, "type")) {
          attrs = Object.assign({ type: attrs.type }, attrs);
        }
        vnode.is = attrs.is;
        vnode.attrs = attrs;
        return vnode;
      }
      function hyperscript(selector) {
        if (selector == null || typeof selector !== "string" && typeof selector !== "function" && typeof selector.view !== "function") {
          throw Error("The selector must be either a string or a component.");
        }
        var vnode = hyperscriptVnode.apply(1, arguments);
        if (typeof selector === "string") {
          vnode.children = Vnode.normalizeChildren(vnode.children);
          if (selector !== "[") return execSelector(selectorCache[selector] || compileSelector(selector), vnode);
        }
        vnode.tag = selector;
        return vnode;
      }
      module.exports = hyperscript;
    }
  });

  // node_modules/mithril/render/trust.js
  var require_trust = __commonJS({
    "node_modules/mithril/render/trust.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      module.exports = function(html) {
        if (html == null) html = "";
        return Vnode("<", void 0, void 0, html, void 0, void 0);
      };
    }
  });

  // node_modules/mithril/render/fragment.js
  var require_fragment = __commonJS({
    "node_modules/mithril/render/fragment.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      var hyperscriptVnode = require_hyperscriptVnode();
      module.exports = function() {
        var vnode = hyperscriptVnode.apply(0, arguments);
        vnode.tag = "[";
        vnode.children = Vnode.normalizeChildren(vnode.children);
        return vnode;
      };
    }
  });

  // node_modules/mithril/hyperscript.js
  var require_hyperscript2 = __commonJS({
    "node_modules/mithril/hyperscript.js"(exports, module) {
      "use strict";
      var hyperscript = require_hyperscript();
      hyperscript.trust = require_trust();
      hyperscript.fragment = require_fragment();
      module.exports = hyperscript;
    }
  });

  // node_modules/mithril/render/domFor.js
  var require_domFor = __commonJS({
    "node_modules/mithril/render/domFor.js"(exports, module) {
      "use strict";
      var delayedRemoval = /* @__PURE__ */ new WeakMap();
      function* domFor(vnode) {
        var dom = vnode.dom;
        var domSize = vnode.domSize;
        var generation = delayedRemoval.get(dom);
        if (dom != null) do {
          var nextSibling = dom.nextSibling;
          if (delayedRemoval.get(dom) === generation) {
            yield dom;
            domSize--;
          }
          dom = nextSibling;
        } while (domSize);
      }
      module.exports = {
        delayedRemoval,
        domFor
      };
    }
  });

  // node_modules/mithril/render/render.js
  var require_render = __commonJS({
    "node_modules/mithril/render/render.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      var df = require_domFor();
      var delayedRemoval = df.delayedRemoval;
      var domFor = df.domFor;
      module.exports = function() {
        var nameSpace = {
          svg: "http://www.w3.org/2000/svg",
          math: "http://www.w3.org/1998/Math/MathML"
        };
        var currentRedraw;
        var currentRender;
        function getDocument(dom) {
          return dom.ownerDocument;
        }
        function getNameSpace(vnode) {
          return vnode.attrs && vnode.attrs.xmlns || nameSpace[vnode.tag];
        }
        function checkState(vnode, original) {
          if (vnode.state !== original) throw new Error("'vnode.state' must not be modified.");
        }
        function callHook(vnode) {
          var original = vnode.state;
          try {
            return this.apply(original, arguments);
          } finally {
            checkState(vnode, original);
          }
        }
        function activeElement(dom) {
          try {
            return getDocument(dom).activeElement;
          } catch (e) {
            return null;
          }
        }
        function createNodes(parent, vnodes, start, end, hooks, nextSibling, ns) {
          for (var i = start; i < end; i++) {
            var vnode = vnodes[i];
            if (vnode != null) {
              createNode(parent, vnode, hooks, ns, nextSibling);
            }
          }
        }
        function createNode(parent, vnode, hooks, ns, nextSibling) {
          var tag = vnode.tag;
          if (typeof tag === "string") {
            vnode.state = {};
            if (vnode.attrs != null) initLifecycle(vnode.attrs, vnode, hooks);
            switch (tag) {
              case "#":
                createText(parent, vnode, nextSibling);
                break;
              case "<":
                createHTML(parent, vnode, ns, nextSibling);
                break;
              case "[":
                createFragment(parent, vnode, hooks, ns, nextSibling);
                break;
              default:
                createElement(parent, vnode, hooks, ns, nextSibling);
            }
          } else createComponent(parent, vnode, hooks, ns, nextSibling);
        }
        function createText(parent, vnode, nextSibling) {
          vnode.dom = getDocument(parent).createTextNode(vnode.children);
          insertDOM(parent, vnode.dom, nextSibling);
        }
        var possibleParents = { caption: "table", thead: "table", tbody: "table", tfoot: "table", tr: "tbody", th: "tr", td: "tr", colgroup: "table", col: "colgroup" };
        function createHTML(parent, vnode, ns, nextSibling) {
          var match2 = vnode.children.match(/^\s*?<(\w+)/im) || [];
          var temp = getDocument(parent).createElement(possibleParents[match2[1]] || "div");
          if (ns === "http://www.w3.org/2000/svg") {
            temp.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + vnode.children + "</svg>";
            temp = temp.firstChild;
          } else {
            temp.innerHTML = vnode.children;
          }
          vnode.dom = temp.firstChild;
          vnode.domSize = temp.childNodes.length;
          var fragment = getDocument(parent).createDocumentFragment();
          var child;
          while (child = temp.firstChild) {
            fragment.appendChild(child);
          }
          insertDOM(parent, fragment, nextSibling);
        }
        function createFragment(parent, vnode, hooks, ns, nextSibling) {
          var fragment = getDocument(parent).createDocumentFragment();
          if (vnode.children != null) {
            var children = vnode.children;
            createNodes(fragment, children, 0, children.length, hooks, null, ns);
          }
          vnode.dom = fragment.firstChild;
          vnode.domSize = fragment.childNodes.length;
          insertDOM(parent, fragment, nextSibling);
        }
        function createElement(parent, vnode, hooks, ns, nextSibling) {
          var tag = vnode.tag;
          var attrs = vnode.attrs;
          var is = vnode.is;
          ns = getNameSpace(vnode) || ns;
          var element = ns ? is ? getDocument(parent).createElementNS(ns, tag, { is }) : getDocument(parent).createElementNS(ns, tag) : is ? getDocument(parent).createElement(tag, { is }) : getDocument(parent).createElement(tag);
          vnode.dom = element;
          if (attrs != null) {
            setAttrs(vnode, attrs, ns);
          }
          insertDOM(parent, element, nextSibling);
          if (!maybeSetContentEditable(vnode)) {
            if (vnode.children != null) {
              var children = vnode.children;
              createNodes(element, children, 0, children.length, hooks, null, ns);
              if (vnode.tag === "select" && attrs != null) setLateSelectAttrs(vnode, attrs);
            }
          }
        }
        function initComponent(vnode, hooks) {
          var sentinel;
          if (typeof vnode.tag.view === "function") {
            vnode.state = Object.create(vnode.tag);
            sentinel = vnode.state.view;
            if (sentinel.$$reentrantLock$$ != null) return;
            sentinel.$$reentrantLock$$ = true;
          } else {
            vnode.state = void 0;
            sentinel = vnode.tag;
            if (sentinel.$$reentrantLock$$ != null) return;
            sentinel.$$reentrantLock$$ = true;
            vnode.state = vnode.tag.prototype != null && typeof vnode.tag.prototype.view === "function" ? new vnode.tag(vnode) : vnode.tag(vnode);
          }
          initLifecycle(vnode.state, vnode, hooks);
          if (vnode.attrs != null) initLifecycle(vnode.attrs, vnode, hooks);
          vnode.instance = Vnode.normalize(callHook.call(vnode.state.view, vnode));
          if (vnode.instance === vnode) throw Error("A view cannot return the vnode it received as argument");
          sentinel.$$reentrantLock$$ = null;
        }
        function createComponent(parent, vnode, hooks, ns, nextSibling) {
          initComponent(vnode, hooks);
          if (vnode.instance != null) {
            createNode(parent, vnode.instance, hooks, ns, nextSibling);
            vnode.dom = vnode.instance.dom;
            vnode.domSize = vnode.dom != null ? vnode.instance.domSize : 0;
          } else {
            vnode.domSize = 0;
          }
        }
        function updateNodes(parent, old, vnodes, hooks, nextSibling, ns) {
          if (old === vnodes || old == null && vnodes == null) return;
          else if (old == null || old.length === 0) createNodes(parent, vnodes, 0, vnodes.length, hooks, nextSibling, ns);
          else if (vnodes == null || vnodes.length === 0) removeNodes(parent, old, 0, old.length);
          else {
            var isOldKeyed = old[0] != null && old[0].key != null;
            var isKeyed = vnodes[0] != null && vnodes[0].key != null;
            var start = 0, oldStart = 0;
            if (!isOldKeyed) while (oldStart < old.length && old[oldStart] == null) oldStart++;
            if (!isKeyed) while (start < vnodes.length && vnodes[start] == null) start++;
            if (isOldKeyed !== isKeyed) {
              removeNodes(parent, old, oldStart, old.length);
              createNodes(parent, vnodes, start, vnodes.length, hooks, nextSibling, ns);
            } else if (!isKeyed) {
              var commonLength = old.length < vnodes.length ? old.length : vnodes.length;
              start = start < oldStart ? start : oldStart;
              for (; start < commonLength; start++) {
                o = old[start];
                v = vnodes[start];
                if (o === v || o == null && v == null) continue;
                else if (o == null) createNode(parent, v, hooks, ns, getNextSibling(old, start + 1, nextSibling));
                else if (v == null) removeNode(parent, o);
                else updateNode(parent, o, v, hooks, getNextSibling(old, start + 1, nextSibling), ns);
              }
              if (old.length > commonLength) removeNodes(parent, old, start, old.length);
              if (vnodes.length > commonLength) createNodes(parent, vnodes, start, vnodes.length, hooks, nextSibling, ns);
            } else {
              var oldEnd = old.length - 1, end = vnodes.length - 1, map, o, v, oe, ve, topSibling;
              while (oldEnd >= oldStart && end >= start) {
                oe = old[oldEnd];
                ve = vnodes[end];
                if (oe.key !== ve.key) break;
                if (oe !== ve) updateNode(parent, oe, ve, hooks, nextSibling, ns);
                if (ve.dom != null) nextSibling = ve.dom;
                oldEnd--, end--;
              }
              while (oldEnd >= oldStart && end >= start) {
                o = old[oldStart];
                v = vnodes[start];
                if (o.key !== v.key) break;
                oldStart++, start++;
                if (o !== v) updateNode(parent, o, v, hooks, getNextSibling(old, oldStart, nextSibling), ns);
              }
              while (oldEnd >= oldStart && end >= start) {
                if (start === end) break;
                if (o.key !== ve.key || oe.key !== v.key) break;
                topSibling = getNextSibling(old, oldStart, nextSibling);
                moveDOM(parent, oe, topSibling);
                if (oe !== v) updateNode(parent, oe, v, hooks, topSibling, ns);
                if (++start <= --end) moveDOM(parent, o, nextSibling);
                if (o !== ve) updateNode(parent, o, ve, hooks, nextSibling, ns);
                if (ve.dom != null) nextSibling = ve.dom;
                oldStart++;
                oldEnd--;
                oe = old[oldEnd];
                ve = vnodes[end];
                o = old[oldStart];
                v = vnodes[start];
              }
              while (oldEnd >= oldStart && end >= start) {
                if (oe.key !== ve.key) break;
                if (oe !== ve) updateNode(parent, oe, ve, hooks, nextSibling, ns);
                if (ve.dom != null) nextSibling = ve.dom;
                oldEnd--, end--;
                oe = old[oldEnd];
                ve = vnodes[end];
              }
              if (start > end) removeNodes(parent, old, oldStart, oldEnd + 1);
              else if (oldStart > oldEnd) createNodes(parent, vnodes, start, end + 1, hooks, nextSibling, ns);
              else {
                var originalNextSibling = nextSibling, vnodesLength = end - start + 1, oldIndices = new Array(vnodesLength), li = 0, i = 0, pos = 2147483647, matched = 0, map, lisIndices;
                for (i = 0; i < vnodesLength; i++) oldIndices[i] = -1;
                for (i = end; i >= start; i--) {
                  if (map == null) map = getKeyMap(old, oldStart, oldEnd + 1);
                  ve = vnodes[i];
                  var oldIndex = map[ve.key];
                  if (oldIndex != null) {
                    pos = oldIndex < pos ? oldIndex : -1;
                    oldIndices[i - start] = oldIndex;
                    oe = old[oldIndex];
                    old[oldIndex] = null;
                    if (oe !== ve) updateNode(parent, oe, ve, hooks, nextSibling, ns);
                    if (ve.dom != null) nextSibling = ve.dom;
                    matched++;
                  }
                }
                nextSibling = originalNextSibling;
                if (matched !== oldEnd - oldStart + 1) removeNodes(parent, old, oldStart, oldEnd + 1);
                if (matched === 0) createNodes(parent, vnodes, start, end + 1, hooks, nextSibling, ns);
                else {
                  if (pos === -1) {
                    lisIndices = makeLisIndices(oldIndices);
                    li = lisIndices.length - 1;
                    for (i = end; i >= start; i--) {
                      v = vnodes[i];
                      if (oldIndices[i - start] === -1) createNode(parent, v, hooks, ns, nextSibling);
                      else {
                        if (lisIndices[li] === i - start) li--;
                        else moveDOM(parent, v, nextSibling);
                      }
                      if (v.dom != null) nextSibling = vnodes[i].dom;
                    }
                  } else {
                    for (i = end; i >= start; i--) {
                      v = vnodes[i];
                      if (oldIndices[i - start] === -1) createNode(parent, v, hooks, ns, nextSibling);
                      if (v.dom != null) nextSibling = vnodes[i].dom;
                    }
                  }
                }
              }
            }
          }
        }
        function updateNode(parent, old, vnode, hooks, nextSibling, ns) {
          var oldTag = old.tag, tag = vnode.tag;
          if (oldTag === tag && old.is === vnode.is) {
            vnode.state = old.state;
            vnode.events = old.events;
            if (shouldNotUpdate(vnode, old)) return;
            if (typeof oldTag === "string") {
              if (vnode.attrs != null) {
                updateLifecycle(vnode.attrs, vnode, hooks);
              }
              switch (oldTag) {
                case "#":
                  updateText(old, vnode);
                  break;
                case "<":
                  updateHTML(parent, old, vnode, ns, nextSibling);
                  break;
                case "[":
                  updateFragment(parent, old, vnode, hooks, nextSibling, ns);
                  break;
                default:
                  updateElement(old, vnode, hooks, ns);
              }
            } else updateComponent(parent, old, vnode, hooks, nextSibling, ns);
          } else {
            removeNode(parent, old);
            createNode(parent, vnode, hooks, ns, nextSibling);
          }
        }
        function updateText(old, vnode) {
          if (old.children.toString() !== vnode.children.toString()) {
            old.dom.nodeValue = vnode.children;
          }
          vnode.dom = old.dom;
        }
        function updateHTML(parent, old, vnode, ns, nextSibling) {
          if (old.children !== vnode.children) {
            removeDOM(parent, old);
            createHTML(parent, vnode, ns, nextSibling);
          } else {
            vnode.dom = old.dom;
            vnode.domSize = old.domSize;
          }
        }
        function updateFragment(parent, old, vnode, hooks, nextSibling, ns) {
          updateNodes(parent, old.children, vnode.children, hooks, nextSibling, ns);
          var domSize = 0, children = vnode.children;
          vnode.dom = null;
          if (children != null) {
            for (var i = 0; i < children.length; i++) {
              var child = children[i];
              if (child != null && child.dom != null) {
                if (vnode.dom == null) vnode.dom = child.dom;
                domSize += child.domSize || 1;
              }
            }
            if (domSize !== 1) vnode.domSize = domSize;
          }
        }
        function updateElement(old, vnode, hooks, ns) {
          var element = vnode.dom = old.dom;
          ns = getNameSpace(vnode) || ns;
          updateAttrs(vnode, old.attrs, vnode.attrs, ns);
          if (!maybeSetContentEditable(vnode)) {
            updateNodes(element, old.children, vnode.children, hooks, null, ns);
          }
        }
        function updateComponent(parent, old, vnode, hooks, nextSibling, ns) {
          vnode.instance = Vnode.normalize(callHook.call(vnode.state.view, vnode));
          if (vnode.instance === vnode) throw Error("A view cannot return the vnode it received as argument");
          updateLifecycle(vnode.state, vnode, hooks);
          if (vnode.attrs != null) updateLifecycle(vnode.attrs, vnode, hooks);
          if (vnode.instance != null) {
            if (old.instance == null) createNode(parent, vnode.instance, hooks, ns, nextSibling);
            else updateNode(parent, old.instance, vnode.instance, hooks, nextSibling, ns);
            vnode.dom = vnode.instance.dom;
            vnode.domSize = vnode.instance.domSize;
          } else if (old.instance != null) {
            removeNode(parent, old.instance);
            vnode.dom = void 0;
            vnode.domSize = 0;
          } else {
            vnode.dom = old.dom;
            vnode.domSize = old.domSize;
          }
        }
        function getKeyMap(vnodes, start, end) {
          var map = /* @__PURE__ */ Object.create(null);
          for (; start < end; start++) {
            var vnode = vnodes[start];
            if (vnode != null) {
              var key = vnode.key;
              if (key != null) map[key] = start;
            }
          }
          return map;
        }
        var lisTemp = [];
        function makeLisIndices(a) {
          var result = [0];
          var u = 0, v = 0, i = 0;
          var il = lisTemp.length = a.length;
          for (var i = 0; i < il; i++) lisTemp[i] = a[i];
          for (var i = 0; i < il; ++i) {
            if (a[i] === -1) continue;
            var j = result[result.length - 1];
            if (a[j] < a[i]) {
              lisTemp[i] = j;
              result.push(i);
              continue;
            }
            u = 0;
            v = result.length - 1;
            while (u < v) {
              var c = (u >>> 1) + (v >>> 1) + (u & v & 1);
              if (a[result[c]] < a[i]) {
                u = c + 1;
              } else {
                v = c;
              }
            }
            if (a[i] < a[result[u]]) {
              if (u > 0) lisTemp[i] = result[u - 1];
              result[u] = i;
            }
          }
          u = result.length;
          v = result[u - 1];
          while (u-- > 0) {
            result[u] = v;
            v = lisTemp[v];
          }
          lisTemp.length = 0;
          return result;
        }
        function getNextSibling(vnodes, i, nextSibling) {
          for (; i < vnodes.length; i++) {
            if (vnodes[i] != null && vnodes[i].dom != null) return vnodes[i].dom;
          }
          return nextSibling;
        }
        function moveDOM(parent, vnode, nextSibling) {
          if (vnode.dom != null) {
            var target;
            if (vnode.domSize == null) {
              target = vnode.dom;
            } else {
              target = getDocument(parent).createDocumentFragment();
              for (var dom of domFor(vnode)) target.appendChild(dom);
            }
            insertDOM(parent, target, nextSibling);
          }
        }
        function insertDOM(parent, dom, nextSibling) {
          if (nextSibling != null) parent.insertBefore(dom, nextSibling);
          else parent.appendChild(dom);
        }
        function maybeSetContentEditable(vnode) {
          if (vnode.attrs == null || vnode.attrs.contenteditable == null && // attribute
          vnode.attrs.contentEditable == null) return false;
          var children = vnode.children;
          if (children != null && children.length === 1 && children[0].tag === "<") {
            var content = children[0].children;
            if (vnode.dom.innerHTML !== content) vnode.dom.innerHTML = content;
          } else if (children != null && children.length !== 0) throw new Error("Child node of a contenteditable must be trusted.");
          return true;
        }
        function removeNodes(parent, vnodes, start, end) {
          for (var i = start; i < end; i++) {
            var vnode = vnodes[i];
            if (vnode != null) removeNode(parent, vnode);
          }
        }
        function tryBlockRemove(parent, vnode, source, counter) {
          var original = vnode.state;
          var result = callHook.call(source.onbeforeremove, vnode);
          if (result == null) return;
          var generation = currentRender;
          for (var dom of domFor(vnode)) delayedRemoval.set(dom, generation);
          counter.v++;
          Promise.resolve(result).finally(function() {
            checkState(vnode, original);
            tryResumeRemove(parent, vnode, counter);
          });
        }
        function tryResumeRemove(parent, vnode, counter) {
          if (--counter.v === 0) {
            onremove(vnode);
            removeDOM(parent, vnode);
          }
        }
        function removeNode(parent, vnode) {
          var counter = { v: 1 };
          if (typeof vnode.tag !== "string" && typeof vnode.state.onbeforeremove === "function") tryBlockRemove(parent, vnode, vnode.state, counter);
          if (vnode.attrs && typeof vnode.attrs.onbeforeremove === "function") tryBlockRemove(parent, vnode, vnode.attrs, counter);
          tryResumeRemove(parent, vnode, counter);
        }
        function removeDOM(parent, vnode) {
          if (vnode.dom == null) return;
          if (vnode.domSize == null) {
            parent.removeChild(vnode.dom);
          } else {
            for (var dom of domFor(vnode)) parent.removeChild(dom);
          }
        }
        function onremove(vnode) {
          if (typeof vnode.tag !== "string" && typeof vnode.state.onremove === "function") callHook.call(vnode.state.onremove, vnode);
          if (vnode.attrs && typeof vnode.attrs.onremove === "function") callHook.call(vnode.attrs.onremove, vnode);
          if (typeof vnode.tag !== "string") {
            if (vnode.instance != null) onremove(vnode.instance);
          } else {
            var children = vnode.children;
            if (Array.isArray(children)) {
              for (var i = 0; i < children.length; i++) {
                var child = children[i];
                if (child != null) onremove(child);
              }
            }
          }
        }
        function setAttrs(vnode, attrs, ns) {
          for (var key in attrs) {
            setAttr(vnode, key, null, attrs[key], ns);
          }
        }
        function setAttr(vnode, key, old, value, ns) {
          if (key === "key" || value == null || isLifecycleMethod(key) || old === value && !isFormAttribute(vnode, key) && typeof value !== "object") return;
          if (key[0] === "o" && key[1] === "n") return updateEvent(vnode, key, value);
          if (key.slice(0, 6) === "xlink:") vnode.dom.setAttributeNS("http://www.w3.org/1999/xlink", key.slice(6), value);
          else if (key === "style") updateStyle(vnode.dom, old, value);
          else if (hasPropertyKey(vnode, key, ns)) {
            if (key === "value") {
              if ((vnode.tag === "input" || vnode.tag === "textarea") && vnode.dom.value === "" + value) return;
              if (vnode.tag === "select" && old !== null && vnode.dom.value === "" + value) return;
              if (vnode.tag === "option" && old !== null && vnode.dom.value === "" + value) return;
              if (vnode.tag === "input" && vnode.attrs.type === "file" && "" + value !== "") {
                console.error("`value` is read-only on file inputs!");
                return;
              }
            }
            if (vnode.tag === "input" && key === "type") vnode.dom.setAttribute(key, value);
            else vnode.dom[key] = value;
          } else {
            if (typeof value === "boolean") {
              if (value) vnode.dom.setAttribute(key, "");
              else vnode.dom.removeAttribute(key);
            } else vnode.dom.setAttribute(key === "className" ? "class" : key, value);
          }
        }
        function removeAttr(vnode, key, old, ns) {
          if (key === "key" || old == null || isLifecycleMethod(key)) return;
          if (key[0] === "o" && key[1] === "n") updateEvent(vnode, key, void 0);
          else if (key === "style") updateStyle(vnode.dom, old, null);
          else if (hasPropertyKey(vnode, key, ns) && key !== "className" && key !== "title" && !(key === "value" && (vnode.tag === "option" || vnode.tag === "select" && vnode.dom.selectedIndex === -1 && vnode.dom === activeElement(vnode.dom))) && !(vnode.tag === "input" && key === "type")) {
            vnode.dom[key] = null;
          } else {
            var nsLastIndex = key.indexOf(":");
            if (nsLastIndex !== -1) key = key.slice(nsLastIndex + 1);
            if (old !== false) vnode.dom.removeAttribute(key === "className" ? "class" : key);
          }
        }
        function setLateSelectAttrs(vnode, attrs) {
          if ("value" in attrs) {
            if (attrs.value === null) {
              if (vnode.dom.selectedIndex !== -1) vnode.dom.value = null;
            } else {
              var normalized = "" + attrs.value;
              if (vnode.dom.value !== normalized || vnode.dom.selectedIndex === -1) {
                vnode.dom.value = normalized;
              }
            }
          }
          if ("selectedIndex" in attrs) setAttr(vnode, "selectedIndex", null, attrs.selectedIndex, void 0);
        }
        function updateAttrs(vnode, old, attrs, ns) {
          var val;
          if (old != null) {
            if (old === attrs) {
              console.warn("Don't reuse attrs object, use new object for every redraw, this will throw in next major");
            }
            for (var key in old) {
              if ((val = old[key]) != null && (attrs == null || attrs[key] == null)) {
                removeAttr(vnode, key, val, ns);
              }
            }
          }
          if (attrs != null) {
            for (var key in attrs) {
              setAttr(vnode, key, old && old[key], attrs[key], ns);
            }
          }
        }
        function isFormAttribute(vnode, attr) {
          return attr === "value" || attr === "checked" || attr === "selectedIndex" || attr === "selected" && (vnode.dom === activeElement(vnode.dom) || vnode.tag === "option" && vnode.dom.parentNode === activeElement(vnode.dom));
        }
        function isLifecycleMethod(attr) {
          return attr === "oninit" || attr === "oncreate" || attr === "onupdate" || attr === "onremove" || attr === "onbeforeremove" || attr === "onbeforeupdate";
        }
        function hasPropertyKey(vnode, key, ns) {
          return ns === void 0 && // If it's a custom element, just keep it.
          (vnode.tag.indexOf("-") > -1 || vnode.is || // If it's a normal element, let's try to avoid a few browser bugs.
          key !== "href" && key !== "list" && key !== "form" && key !== "width" && key !== "height") && key in vnode.dom;
        }
        function updateStyle(element, old, style) {
          if (old === style) {
          } else if (style == null) {
            element.style = "";
          } else if (typeof style !== "object") {
            element.style = style;
          } else if (old == null || typeof old !== "object") {
            element.style = "";
            for (var key in style) {
              var value = style[key];
              if (value != null) {
                if (key.includes("-")) element.style.setProperty(key, String(value));
                else element.style[key] = String(value);
              }
            }
          } else {
            for (var key in old) {
              if (old[key] != null && style[key] == null) {
                if (key.includes("-")) element.style.removeProperty(key);
                else element.style[key] = "";
              }
            }
            for (var key in style) {
              var value = style[key];
              if (value != null && (value = String(value)) !== String(old[key])) {
                if (key.includes("-")) element.style.setProperty(key, value);
                else element.style[key] = value;
              }
            }
          }
        }
        function EventDict() {
          this._ = currentRedraw;
        }
        EventDict.prototype = /* @__PURE__ */ Object.create(null);
        EventDict.prototype.handleEvent = function(ev) {
          var handler = this["on" + ev.type];
          var result;
          if (typeof handler === "function") result = handler.call(ev.currentTarget, ev);
          else if (typeof handler.handleEvent === "function") handler.handleEvent(ev);
          if (this._ && ev.redraw !== false) (0, this._)();
          if (result === false) {
            ev.preventDefault();
            ev.stopPropagation();
          }
        };
        function updateEvent(vnode, key, value) {
          if (vnode.events != null) {
            vnode.events._ = currentRedraw;
            if (vnode.events[key] === value) return;
            if (value != null && (typeof value === "function" || typeof value === "object")) {
              if (vnode.events[key] == null) vnode.dom.addEventListener(key.slice(2), vnode.events, false);
              vnode.events[key] = value;
            } else {
              if (vnode.events[key] != null) vnode.dom.removeEventListener(key.slice(2), vnode.events, false);
              vnode.events[key] = void 0;
            }
          } else if (value != null && (typeof value === "function" || typeof value === "object")) {
            vnode.events = new EventDict();
            vnode.dom.addEventListener(key.slice(2), vnode.events, false);
            vnode.events[key] = value;
          }
        }
        function initLifecycle(source, vnode, hooks) {
          if (typeof source.oninit === "function") callHook.call(source.oninit, vnode);
          if (typeof source.oncreate === "function") hooks.push(callHook.bind(source.oncreate, vnode));
        }
        function updateLifecycle(source, vnode, hooks) {
          if (typeof source.onupdate === "function") hooks.push(callHook.bind(source.onupdate, vnode));
        }
        function shouldNotUpdate(vnode, old) {
          do {
            if (vnode.attrs != null && typeof vnode.attrs.onbeforeupdate === "function") {
              var force = callHook.call(vnode.attrs.onbeforeupdate, vnode, old);
              if (force !== void 0 && !force) break;
            }
            if (typeof vnode.tag !== "string" && typeof vnode.state.onbeforeupdate === "function") {
              var force = callHook.call(vnode.state.onbeforeupdate, vnode, old);
              if (force !== void 0 && !force) break;
            }
            return false;
          } while (false);
          vnode.dom = old.dom;
          vnode.domSize = old.domSize;
          vnode.instance = old.instance;
          vnode.attrs = old.attrs;
          vnode.children = old.children;
          vnode.text = old.text;
          return true;
        }
        var currentDOM;
        return function(dom, vnodes, redraw) {
          if (!dom) throw new TypeError("DOM element being rendered to does not exist.");
          if (currentDOM != null && dom.contains(currentDOM)) {
            throw new TypeError("Node is currently being rendered to and thus is locked.");
          }
          var prevRedraw = currentRedraw;
          var prevDOM = currentDOM;
          var hooks = [];
          var active = activeElement(dom);
          var namespace = dom.namespaceURI;
          currentDOM = dom;
          currentRedraw = typeof redraw === "function" ? redraw : void 0;
          currentRender = {};
          try {
            if (dom.vnodes == null) dom.textContent = "";
            vnodes = Vnode.normalizeChildren(Array.isArray(vnodes) ? vnodes : [vnodes]);
            updateNodes(dom, dom.vnodes, vnodes, hooks, null, namespace === "http://www.w3.org/1999/xhtml" ? void 0 : namespace);
            dom.vnodes = vnodes;
            if (active != null && activeElement(dom) !== active && typeof active.focus === "function") active.focus();
            for (var i = 0; i < hooks.length; i++) hooks[i]();
          } finally {
            currentRedraw = prevRedraw;
            currentDOM = prevDOM;
          }
        };
      };
    }
  });

  // node_modules/mithril/render.js
  var require_render2 = __commonJS({
    "node_modules/mithril/render.js"(exports, module) {
      "use strict";
      module.exports = require_render()(typeof window !== "undefined" ? window : null);
    }
  });

  // node_modules/mithril/api/mount-redraw.js
  var require_mount_redraw = __commonJS({
    "node_modules/mithril/api/mount-redraw.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      module.exports = function(render, schedule, console2) {
        var subscriptions = [];
        var pending = false;
        var offset = -1;
        function sync() {
          for (offset = 0; offset < subscriptions.length; offset += 2) {
            try {
              render(subscriptions[offset], Vnode(subscriptions[offset + 1]), redraw);
            } catch (e) {
              console2.error(e);
            }
          }
          offset = -1;
        }
        function redraw() {
          if (!pending) {
            pending = true;
            schedule(function() {
              pending = false;
              sync();
            });
          }
        }
        redraw.sync = sync;
        function mount(root, component) {
          if (component != null && component.view == null && typeof component !== "function") {
            throw new TypeError("m.mount expects a component, not a vnode.");
          }
          var index = subscriptions.indexOf(root);
          if (index >= 0) {
            subscriptions.splice(index, 2);
            if (index <= offset) offset -= 2;
            render(root, []);
          }
          if (component != null) {
            subscriptions.push(root, component);
            render(root, Vnode(component), redraw);
          }
        }
        return { mount, redraw };
      };
    }
  });

  // node_modules/mithril/mount-redraw.js
  var require_mount_redraw2 = __commonJS({
    "node_modules/mithril/mount-redraw.js"(exports, module) {
      "use strict";
      var render = require_render2();
      module.exports = require_mount_redraw()(render, typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : null, typeof console !== "undefined" ? console : null);
    }
  });

  // node_modules/mithril/querystring/build.js
  var require_build = __commonJS({
    "node_modules/mithril/querystring/build.js"(exports, module) {
      "use strict";
      module.exports = function(object) {
        if (Object.prototype.toString.call(object) !== "[object Object]") return "";
        var args = [];
        for (var key in object) {
          destructure(key, object[key]);
        }
        return args.join("&");
        function destructure(key2, value) {
          if (Array.isArray(value)) {
            for (var i = 0; i < value.length; i++) {
              destructure(key2 + "[" + i + "]", value[i]);
            }
          } else if (Object.prototype.toString.call(value) === "[object Object]") {
            for (var i in value) {
              destructure(key2 + "[" + i + "]", value[i]);
            }
          } else args.push(encodeURIComponent(key2) + (value != null && value !== "" ? "=" + encodeURIComponent(value) : ""));
        }
      };
    }
  });

  // node_modules/mithril/pathname/build.js
  var require_build2 = __commonJS({
    "node_modules/mithril/pathname/build.js"(exports, module) {
      "use strict";
      var buildQueryString = require_build();
      module.exports = function(template, params) {
        if (/:([^\/\.-]+)(\.{3})?:/.test(template)) {
          throw new SyntaxError("Template parameter names must be separated by either a '/', '-', or '.'.");
        }
        if (params == null) return template;
        var queryIndex = template.indexOf("?");
        var hashIndex = template.indexOf("#");
        var queryEnd = hashIndex < 0 ? template.length : hashIndex;
        var pathEnd = queryIndex < 0 ? queryEnd : queryIndex;
        var path = template.slice(0, pathEnd);
        var query = {};
        Object.assign(query, params);
        var resolved = path.replace(/:([^\/\.-]+)(\.{3})?/g, function(m8, key, variadic) {
          delete query[key];
          if (params[key] == null) return m8;
          return variadic ? params[key] : encodeURIComponent(String(params[key]));
        });
        var newQueryIndex = resolved.indexOf("?");
        var newHashIndex = resolved.indexOf("#");
        var newQueryEnd = newHashIndex < 0 ? resolved.length : newHashIndex;
        var newPathEnd = newQueryIndex < 0 ? newQueryEnd : newQueryIndex;
        var result = resolved.slice(0, newPathEnd);
        if (queryIndex >= 0) result += template.slice(queryIndex, queryEnd);
        if (newQueryIndex >= 0) result += (queryIndex < 0 ? "?" : "&") + resolved.slice(newQueryIndex, newQueryEnd);
        var querystring = buildQueryString(query);
        if (querystring) result += (queryIndex < 0 && newQueryIndex < 0 ? "?" : "&") + querystring;
        if (hashIndex >= 0) result += template.slice(hashIndex);
        if (newHashIndex >= 0) result += (hashIndex < 0 ? "" : "&") + resolved.slice(newHashIndex);
        return result;
      };
    }
  });

  // node_modules/mithril/request/request.js
  var require_request = __commonJS({
    "node_modules/mithril/request/request.js"(exports, module) {
      "use strict";
      var buildPathname = require_build2();
      var hasOwn = require_hasOwn();
      module.exports = function($window, oncompletion) {
        function PromiseProxy(executor) {
          return new Promise(executor);
        }
        function makeRequest(url, args) {
          return new Promise(function(resolve, reject) {
            url = buildPathname(url, args.params);
            var method = args.method != null ? args.method.toUpperCase() : "GET";
            var body = args.body;
            var assumeJSON = (args.serialize == null || args.serialize === JSON.serialize) && !(body instanceof $window.FormData || body instanceof $window.URLSearchParams);
            var responseType = args.responseType || (typeof args.extract === "function" ? "" : "json");
            var xhr = new $window.XMLHttpRequest(), aborted = false, isTimeout = false;
            var original = xhr, replacedAbort;
            var abort = xhr.abort;
            xhr.abort = function() {
              aborted = true;
              abort.call(this);
            };
            xhr.open(method, url, args.async !== false, typeof args.user === "string" ? args.user : void 0, typeof args.password === "string" ? args.password : void 0);
            if (assumeJSON && body != null && !hasHeader(args, "content-type")) {
              xhr.setRequestHeader("Content-Type", "application/json; charset=utf-8");
            }
            if (typeof args.deserialize !== "function" && !hasHeader(args, "accept")) {
              xhr.setRequestHeader("Accept", "application/json, text/*");
            }
            if (args.withCredentials) xhr.withCredentials = args.withCredentials;
            if (args.timeout) xhr.timeout = args.timeout;
            xhr.responseType = responseType;
            for (var key in args.headers) {
              if (hasOwn.call(args.headers, key)) {
                xhr.setRequestHeader(key, args.headers[key]);
              }
            }
            xhr.onreadystatechange = function(ev) {
              if (aborted) return;
              if (ev.target.readyState === 4) {
                try {
                  var success = ev.target.status >= 200 && ev.target.status < 300 || ev.target.status === 304 || /^file:\/\//i.test(url);
                  var response = ev.target.response, message;
                  if (responseType === "json") {
                    if (!ev.target.responseType && typeof args.extract !== "function") {
                      try {
                        response = JSON.parse(ev.target.responseText);
                      } catch (e) {
                        response = null;
                      }
                    }
                  } else if (!responseType || responseType === "text") {
                    if (response == null) response = ev.target.responseText;
                  }
                  if (typeof args.extract === "function") {
                    response = args.extract(ev.target, args);
                    success = true;
                  } else if (typeof args.deserialize === "function") {
                    response = args.deserialize(response);
                  }
                  if (success) {
                    if (typeof args.type === "function") {
                      if (Array.isArray(response)) {
                        for (var i = 0; i < response.length; i++) {
                          response[i] = new args.type(response[i]);
                        }
                      } else response = new args.type(response);
                    }
                    resolve(response);
                  } else {
                    var completeErrorResponse = function() {
                      try {
                        message = ev.target.responseText;
                      } catch (e) {
                        message = response;
                      }
                      var error = new Error(message);
                      error.code = ev.target.status;
                      error.response = response;
                      reject(error);
                    };
                    if (xhr.status === 0) {
                      setTimeout(function() {
                        if (isTimeout) return;
                        completeErrorResponse();
                      });
                    } else completeErrorResponse();
                  }
                } catch (e) {
                  reject(e);
                }
              }
            };
            xhr.ontimeout = function(ev) {
              isTimeout = true;
              var error = new Error("Request timed out");
              error.code = ev.target.status;
              reject(error);
            };
            if (typeof args.config === "function") {
              xhr = args.config(xhr, args, url) || xhr;
              if (xhr !== original) {
                replacedAbort = xhr.abort;
                xhr.abort = function() {
                  aborted = true;
                  replacedAbort.call(this);
                };
              }
            }
            if (body == null) xhr.send();
            else if (typeof args.serialize === "function") xhr.send(args.serialize(body));
            else if (body instanceof $window.FormData || body instanceof $window.URLSearchParams) xhr.send(body);
            else xhr.send(JSON.stringify(body));
          });
        }
        PromiseProxy.prototype = Promise.prototype;
        PromiseProxy.__proto__ = Promise;
        function hasHeader(args, name) {
          for (var key in args.headers) {
            if (hasOwn.call(args.headers, key) && key.toLowerCase() === name) return true;
          }
          return false;
        }
        return {
          request: function(url, args) {
            if (typeof url !== "string") {
              args = url;
              url = url.url;
            } else if (args == null) args = {};
            var promise = makeRequest(url, args);
            if (args.background === true) return promise;
            var count = 0;
            function complete() {
              if (--count === 0 && typeof oncompletion === "function") oncompletion();
            }
            return wrap(promise);
            function wrap(promise2) {
              var then = promise2.then;
              promise2.constructor = PromiseProxy;
              promise2.then = function() {
                count++;
                var next2 = then.apply(promise2, arguments);
                next2.then(complete, function(e) {
                  complete();
                  if (count === 0) throw e;
                });
                return wrap(next2);
              };
              return promise2;
            }
          }
        };
      };
    }
  });

  // node_modules/mithril/request.js
  var require_request2 = __commonJS({
    "node_modules/mithril/request.js"(exports, module) {
      "use strict";
      var mountRedraw = require_mount_redraw2();
      module.exports = require_request()(typeof window !== "undefined" ? window : null, mountRedraw.redraw);
    }
  });

  // node_modules/mithril/querystring/parse.js
  var require_parse = __commonJS({
    "node_modules/mithril/querystring/parse.js"(exports, module) {
      "use strict";
      function decodeURIComponentSave(str) {
        try {
          return decodeURIComponent(str);
        } catch (err) {
          return str;
        }
      }
      module.exports = function(string) {
        if (string === "" || string == null) return {};
        if (string.charAt(0) === "?") string = string.slice(1);
        var entries = string.split("&"), counters = {}, data = {};
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i].split("=");
          var key = decodeURIComponentSave(entry[0]);
          var value = entry.length === 2 ? decodeURIComponentSave(entry[1]) : "";
          if (value === "true") value = true;
          else if (value === "false") value = false;
          var levels = key.split(/\]\[?|\[/);
          var cursor2 = data;
          if (key.indexOf("[") > -1) levels.pop();
          for (var j = 0; j < levels.length; j++) {
            var level = levels[j], nextLevel = levels[j + 1];
            var isNumber = nextLevel == "" || !isNaN(parseInt(nextLevel, 10));
            if (level === "") {
              var key = levels.slice(0, j).join();
              if (counters[key] == null) {
                counters[key] = Array.isArray(cursor2) ? cursor2.length : 0;
              }
              level = counters[key]++;
            } else if (level === "__proto__") break;
            if (j === levels.length - 1) cursor2[level] = value;
            else {
              var desc = Object.getOwnPropertyDescriptor(cursor2, level);
              if (desc != null) desc = desc.value;
              if (desc == null) cursor2[level] = desc = isNumber ? [] : {};
              cursor2 = desc;
            }
          }
        }
        return data;
      };
    }
  });

  // node_modules/mithril/pathname/parse.js
  var require_parse2 = __commonJS({
    "node_modules/mithril/pathname/parse.js"(exports, module) {
      "use strict";
      var parseQueryString = require_parse();
      module.exports = function(url) {
        var queryIndex = url.indexOf("?");
        var hashIndex = url.indexOf("#");
        var queryEnd = hashIndex < 0 ? url.length : hashIndex;
        var pathEnd = queryIndex < 0 ? queryEnd : queryIndex;
        var path = url.slice(0, pathEnd).replace(/\/{2,}/g, "/");
        if (!path) path = "/";
        else {
          if (path[0] !== "/") path = "/" + path;
        }
        return {
          path,
          params: queryIndex < 0 ? {} : parseQueryString(url.slice(queryIndex + 1, queryEnd))
        };
      };
    }
  });

  // node_modules/mithril/pathname/compileTemplate.js
  var require_compileTemplate = __commonJS({
    "node_modules/mithril/pathname/compileTemplate.js"(exports, module) {
      "use strict";
      var parsePathname = require_parse2();
      module.exports = function(template) {
        var templateData = parsePathname(template);
        var templateKeys = Object.keys(templateData.params);
        var keys = [];
        var regexp = new RegExp("^" + templateData.path.replace(
          // I escape literal text so people can use things like `:file.:ext` or
          // `:lang-:locale` in routes. This is all merged into one pass so I
          // don't also accidentally escape `-` and make it harder to detect it to
          // ban it from template parameters.
          /:([^\/.-]+)(\.{3}|\.(?!\.)|-)?|[\\^$*+.()|\[\]{}]/g,
          function(m8, key, extra) {
            if (key == null) return "\\" + m8;
            keys.push({ k: key, r: extra === "..." });
            if (extra === "...") return "(.*)";
            if (extra === ".") return "([^/]+)\\.";
            return "([^/]+)" + (extra || "");
          }
        ) + "$");
        return function(data) {
          for (var i = 0; i < templateKeys.length; i++) {
            if (templateData.params[templateKeys[i]] !== data.params[templateKeys[i]]) return false;
          }
          if (!keys.length) return regexp.test(data.path);
          var values = regexp.exec(data.path);
          if (values == null) return false;
          for (var i = 0; i < keys.length; i++) {
            data.params[keys[i].k] = keys[i].r ? values[i + 1] : decodeURIComponent(values[i + 1]);
          }
          return true;
        };
      };
    }
  });

  // node_modules/mithril/util/censor.js
  var require_censor = __commonJS({
    "node_modules/mithril/util/censor.js"(exports, module) {
      "use strict";
      var hasOwn = require_hasOwn();
      var magic = new RegExp("^(?:key|oninit|oncreate|onbeforeupdate|onupdate|onbeforeremove|onremove)$");
      module.exports = function(attrs, extras) {
        var result = {};
        if (extras != null) {
          for (var key in attrs) {
            if (hasOwn.call(attrs, key) && !magic.test(key) && extras.indexOf(key) < 0) {
              result[key] = attrs[key];
            }
          }
        } else {
          for (var key in attrs) {
            if (hasOwn.call(attrs, key) && !magic.test(key)) {
              result[key] = attrs[key];
            }
          }
        }
        return result;
      };
    }
  });

  // node_modules/mithril/api/router.js
  var require_router = __commonJS({
    "node_modules/mithril/api/router.js"(exports, module) {
      "use strict";
      var Vnode = require_vnode();
      var m8 = require_hyperscript();
      var buildPathname = require_build2();
      var parsePathname = require_parse2();
      var compileTemplate = require_compileTemplate();
      var censor = require_censor();
      var sentinel = {};
      function decodeURIComponentSave(component) {
        try {
          return decodeURIComponent(component);
        } catch (e) {
          return component;
        }
      }
      module.exports = function($window, mountRedraw) {
        var callAsync = $window == null ? null : typeof $window.setImmediate === "function" ? $window.setImmediate : $window.setTimeout;
        var p = Promise.resolve();
        var scheduled = false;
        var ready = false;
        var state2 = 0;
        var compiled, fallbackRoute;
        var currentResolver = sentinel, component, attrs, currentPath, lastUpdate;
        var RouterRoot = {
          onbeforeupdate: function() {
            state2 = state2 ? 2 : 1;
            return !(!state2 || sentinel === currentResolver);
          },
          onremove: function() {
            $window.removeEventListener("popstate", fireAsync, false);
            $window.removeEventListener("hashchange", resolveRoute, false);
          },
          view: function() {
            if (!state2 || sentinel === currentResolver) return;
            var vnode = [Vnode(component, attrs.key, attrs)];
            if (currentResolver) vnode = currentResolver.render(vnode[0]);
            return vnode;
          }
        };
        var SKIP = route.SKIP = {};
        function resolveRoute() {
          scheduled = false;
          var prefix2 = $window.location.hash;
          if (route.prefix[0] !== "#") {
            prefix2 = $window.location.search + prefix2;
            if (route.prefix[0] !== "?") {
              prefix2 = $window.location.pathname + prefix2;
              if (prefix2[0] !== "/") prefix2 = "/" + prefix2;
            }
          }
          var path = prefix2.concat().replace(/(?:%[a-f89][a-f0-9])+/gim, decodeURIComponentSave).slice(route.prefix.length);
          var data = parsePathname(path);
          Object.assign(data.params, $window.history.state);
          function reject(e) {
            console.error(e);
            setPath(fallbackRoute, null, { replace: true });
          }
          loop(0);
          function loop(i) {
            for (; i < compiled.length; i++) {
              if (compiled[i].check(data)) {
                var payload = compiled[i].component;
                var matchedRoute = compiled[i].route;
                var localComp = payload;
                var update2 = lastUpdate = function(comp) {
                  if (update2 !== lastUpdate) return;
                  if (comp === SKIP) return loop(i + 1);
                  component = comp != null && (typeof comp.view === "function" || typeof comp === "function") ? comp : "div";
                  attrs = data.params, currentPath = path, lastUpdate = null;
                  currentResolver = payload.render ? payload : null;
                  if (state2 === 2) mountRedraw.redraw();
                  else {
                    state2 = 2;
                    mountRedraw.redraw.sync();
                  }
                };
                if (payload.view || typeof payload === "function") {
                  payload = {};
                  update2(localComp);
                } else if (payload.onmatch) {
                  p.then(function() {
                    return payload.onmatch(data.params, path, matchedRoute);
                  }).then(update2, path === fallbackRoute ? null : reject);
                } else update2("div");
                return;
              }
            }
            if (path === fallbackRoute) {
              throw new Error("Could not resolve default route " + fallbackRoute + ".");
            }
            setPath(fallbackRoute, null, { replace: true });
          }
        }
        function fireAsync() {
          if (!scheduled) {
            scheduled = true;
            callAsync(resolveRoute);
          }
        }
        function setPath(path, data, options) {
          path = buildPathname(path, data);
          if (ready) {
            fireAsync();
            var state3 = options ? options.state : null;
            var title = options ? options.title : null;
            if (options && options.replace) $window.history.replaceState(state3, title, route.prefix + path);
            else $window.history.pushState(state3, title, route.prefix + path);
          } else {
            $window.location.href = route.prefix + path;
          }
        }
        function route(root, defaultRoute, routes) {
          if (!root) throw new TypeError("DOM element being rendered to does not exist.");
          compiled = Object.keys(routes).map(function(route2) {
            if (route2[0] !== "/") throw new SyntaxError("Routes must start with a '/'.");
            if (/:([^\/\.-]+)(\.{3})?:/.test(route2)) {
              throw new SyntaxError("Route parameter names must be separated with either '/', '.', or '-'.");
            }
            return {
              route: route2,
              component: routes[route2],
              check: compileTemplate(route2)
            };
          });
          fallbackRoute = defaultRoute;
          if (defaultRoute != null) {
            var defaultData = parsePathname(defaultRoute);
            if (!compiled.some(function(i) {
              return i.check(defaultData);
            })) {
              throw new ReferenceError("Default route doesn't match any known routes.");
            }
          }
          if (typeof $window.history.pushState === "function") {
            $window.addEventListener("popstate", fireAsync, false);
          } else if (route.prefix[0] === "#") {
            $window.addEventListener("hashchange", resolveRoute, false);
          }
          ready = true;
          mountRedraw.mount(root, RouterRoot);
          resolveRoute();
        }
        route.set = function(path, data, options) {
          if (lastUpdate != null) {
            options = options || {};
            options.replace = true;
          }
          lastUpdate = null;
          setPath(path, data, options);
        };
        route.get = function() {
          return currentPath;
        };
        route.prefix = "#!";
        route.Link = {
          view: function(vnode) {
            var child = m8(
              vnode.attrs.selector || "a",
              censor(vnode.attrs, ["options", "params", "selector", "onclick"]),
              vnode.children
            );
            var options, onclick, href;
            if (child.attrs.disabled = Boolean(child.attrs.disabled)) {
              child.attrs.href = null;
              child.attrs["aria-disabled"] = "true";
            } else {
              options = vnode.attrs.options;
              onclick = vnode.attrs.onclick;
              href = buildPathname(child.attrs.href, vnode.attrs.params);
              child.attrs.href = route.prefix + href;
              child.attrs.onclick = function(e) {
                var result;
                if (typeof onclick === "function") {
                  result = onclick.call(e.currentTarget, e);
                } else if (onclick == null || typeof onclick !== "object") {
                } else if (typeof onclick.handleEvent === "function") {
                  onclick.handleEvent(e);
                }
                if (
                  // Skip if `onclick` prevented default
                  result !== false && !e.defaultPrevented && // Ignore everything but left clicks
                  (e.button === 0 || e.which === 0 || e.which === 1) && // Let the browser handle `target=_blank`, etc.
                  (!e.currentTarget.target || e.currentTarget.target === "_self") && // No modifier keys
                  !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey
                ) {
                  e.preventDefault();
                  e.redraw = false;
                  route.set(href, null, options);
                }
              };
            }
            return child;
          }
        };
        route.param = function(key) {
          return attrs && key != null ? attrs[key] : attrs;
        };
        return route;
      };
    }
  });

  // node_modules/mithril/route.js
  var require_route = __commonJS({
    "node_modules/mithril/route.js"(exports, module) {
      "use strict";
      var mountRedraw = require_mount_redraw2();
      module.exports = require_router()(typeof window !== "undefined" ? window : null, mountRedraw);
    }
  });

  // node_modules/mithril/index.js
  var require_mithril = __commonJS({
    "node_modules/mithril/index.js"(exports, module) {
      "use strict";
      var hyperscript = require_hyperscript2();
      var request = require_request2();
      var mountRedraw = require_mount_redraw2();
      var domFor = require_domFor();
      var m8 = function m9() {
        return hyperscript.apply(this, arguments);
      };
      m8.m = hyperscript;
      m8.trust = hyperscript.trust;
      m8.fragment = hyperscript.fragment;
      m8.Fragment = "[";
      m8.mount = mountRedraw.mount;
      m8.route = require_route();
      m8.render = require_render2();
      m8.redraw = mountRedraw.redraw;
      m8.request = request.request;
      m8.parseQueryString = require_parse();
      m8.buildQueryString = require_build();
      m8.parsePathname = require_parse2();
      m8.buildPathname = require_build2();
      m8.vnode = require_vnode();
      m8.censor = require_censor();
      m8.domFor = domFor.domFor;
      module.exports = m8;
    }
  });

  // node_modules/import-lazy/index.js
  var require_import_lazy = __commonJS({
    "node_modules/import-lazy/index.js"(exports, module) {
      "use strict";
      var lazy = (importedModule, importFn, moduleId) => importedModule === void 0 ? importFn(moduleId) : importedModule;
      module.exports = (importFn) => {
        return (moduleId) => {
          let importedModule;
          const handler = {
            get: (target, property) => {
              importedModule = lazy(importedModule, importFn, moduleId);
              return Reflect.get(importedModule, property);
            },
            apply: (target, thisArgument, argumentsList) => {
              importedModule = lazy(importedModule, importFn, moduleId);
              return Reflect.apply(importedModule, thisArgument, argumentsList);
            },
            construct: (target, argumentsList) => {
              importedModule = lazy(importedModule, importFn, moduleId);
              return Reflect.construct(importedModule, argumentsList);
            }
          };
          return new Proxy(function() {
          }, handler);
        };
      };
    }
  });

  // node_modules/animejs/lib/anime.cjs
  var require_anime = __commonJS({
    "node_modules/animejs/lib/anime.cjs"(exports) {
      "use strict";
      var isBrowser2 = typeof window !== "undefined";
      var win = isBrowser2 ? window : null;
      var doc = isBrowser2 ? document : null;
      var tweenTypes = { OBJECT: 0, ATTRIBUTE: 1, CSS: 2, TRANSFORM: 3, CSS_VAR: 4 };
      var valueTypes = { NUMBER: 0, UNIT: 1, COLOR: 2, COMPLEX: 3 };
      var tickModes = { NONE: 0, AUTO: 1, FORCE: 2 };
      var compositionTypes = { replace: 0, none: 1, blend: 2 };
      var isRegisteredTargetSymbol = Symbol();
      var isDomSymbol = Symbol();
      var isSvgSymbol = Symbol();
      var transformsSymbol = Symbol();
      var morphPointsSymbol = Symbol();
      var proxyTargetSymbol = Symbol();
      var minValue = 1e-11;
      var maxValue = 1e12;
      var K = 1e3;
      var maxFps = 120;
      var emptyString = "";
      var shortTransforms = /* @__PURE__ */ new Map();
      shortTransforms.set("x", "translateX");
      shortTransforms.set("y", "translateY");
      shortTransforms.set("z", "translateZ");
      var validTransforms = ["translateX", "translateY", "translateZ", "rotate", "rotateX", "rotateY", "rotateZ", "scale", "scaleX", "scaleY", "scaleZ", "skew", "skewX", "skewY", "perspective", "matrix", "matrix3d"];
      var transformsFragmentStrings = validTransforms.reduce((a, v) => ({ ...a, [v]: v + "(" }), {});
      var noop = () => {
      };
      var hexTestRgx = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i;
      var rgbExecRgx = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i;
      var rgbaExecRgx = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i;
      var hslExecRgx = /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i;
      var hslaExecRgx = /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i;
      var digitWithExponentRgx = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi;
      var unitsExecRgx = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i;
      var lowerCaseRgx = /([a-z])([A-Z])/g;
      var transformsExecRgx = /(\w+)(\([^)]+\)+)/g;
      var relativeValuesExecRgx = /(\*=|\+=|-=)/;
      var defaults = { id: null, keyframes: null, playbackEase: null, playbackRate: 1, frameRate: maxFps, loop: 0, reversed: false, alternate: false, autoplay: true, duration: K, delay: 0, loopDelay: 0, ease: "out(2)", composition: compositionTypes.replace, modifier: (v) => v, onBegin: noop, onBeforeUpdate: noop, onUpdate: noop, onLoop: noop, onPause: noop, onComplete: noop, onRender: noop };
      var globals = { defaults, root: doc, scope: null, precision: 4, timeScale: 1, tickThreshold: 200 };
      var globalVersions = { version: "4.0.2", engine: null };
      if (isBrowser2) {
        if (!win.AnimeJS) win.AnimeJS = [];
        win.AnimeJS.push(globalVersions);
      }
      var toLowerCase = (str) => str.replace(lowerCaseRgx, "$1-$2").toLowerCase();
      var stringStartsWith = (str, sub) => str.indexOf(sub) === 0;
      var now = Date.now;
      var isArr = Array.isArray;
      var isObj = (a) => a && a.constructor === Object;
      var isNum = (a) => typeof a === "number" && !isNaN(a);
      var isStr = (a) => typeof a === "string";
      var isFnc = (a) => typeof a === "function";
      var isUnd = (a) => typeof a === "undefined";
      var isNil = (a) => isUnd(a) || a === null;
      var isSvg = (a) => isBrowser2 && a instanceof SVGElement;
      var isHex = (a) => hexTestRgx.test(a);
      var isRgb = (a) => stringStartsWith(a, "rgb");
      var isHsl = (a) => stringStartsWith(a, "hsl");
      var isCol = (a) => isHex(a) || isRgb(a) || isHsl(a);
      var isKey = (a) => !globals.defaults.hasOwnProperty(a);
      var parseNumber = (str) => isStr(str) ? parseFloat(str) : str;
      var pow = Math.pow;
      var sqrt = Math.sqrt;
      var sin = Math.sin;
      var cos = Math.cos;
      var abs2 = Math.abs;
      var exp = Math.exp;
      var ceil = Math.ceil;
      var floor = Math.floor;
      var asin = Math.asin;
      var max = Math.max;
      var atan2 = Math.atan2;
      var PI = Math.PI;
      var _round = Math.round;
      var clamp = (v, min, max2) => v < min ? min : v > max2 ? max2 : v;
      var powCache = {};
      var round = (v, decimalLength) => {
        if (decimalLength < 0) return v;
        if (!decimalLength) return _round(v);
        let p = powCache[decimalLength];
        if (!p) p = powCache[decimalLength] = 10 ** decimalLength;
        return _round(v * p) / p;
      };
      var snap = (v, increment) => isArr(increment) ? increment.reduce((closest, cv) => abs2(cv - v) < abs2(closest - v) ? cv : closest) : increment ? _round(v / increment) * increment : v;
      var interpolate = (start, end, progress) => start + (end - start) * progress;
      var clampInfinity = (v) => v === Infinity ? maxValue : v === -Infinity ? -1e12 : v;
      var normalizeTime = (v) => v <= minValue ? minValue : clampInfinity(round(v, 11));
      var cloneArray = (a) => isArr(a) ? [...a] : a;
      var mergeObjects = (o1, o2) => {
        const merged = { ...o1 };
        for (let p in o2) {
          const o1p = o1[p];
          merged[p] = isUnd(o1p) ? o2[p] : o1p;
        }
        return merged;
      };
      var forEachChildren = (parent, callback, reverse, prevProp = "_prev", nextProp = "_next") => {
        let next2 = parent._head;
        let adjustedNextProp = nextProp;
        if (reverse) {
          next2 = parent._tail;
          adjustedNextProp = prevProp;
        }
        while (next2) {
          const currentNext = next2[adjustedNextProp];
          callback(next2);
          next2 = currentNext;
        }
      };
      var removeChild = (parent, child, prevProp = "_prev", nextProp = "_next") => {
        const prev2 = child[prevProp];
        const next2 = child[nextProp];
        prev2 ? prev2[nextProp] = next2 : parent._head = next2;
        next2 ? next2[prevProp] = prev2 : parent._tail = prev2;
        child[prevProp] = null;
        child[nextProp] = null;
      };
      var addChild = (parent, child, sortMethod, prevProp = "_prev", nextProp = "_next") => {
        let prev2 = parent._tail;
        while (prev2 && sortMethod && sortMethod(prev2, child)) prev2 = prev2[prevProp];
        const next2 = prev2 ? prev2[nextProp] : parent._head;
        prev2 ? prev2[nextProp] = child : parent._head = child;
        next2 ? next2[prevProp] = child : parent._tail = child;
        child[prevProp] = prev2;
        child[nextProp] = next2;
      };
      var Clock = class {
        constructor(initTime = 0) {
          this.deltaTime = 0;
          this._currentTime = initTime;
          this._elapsedTime = initTime;
          this._startTime = initTime;
          this._lastTime = initTime;
          this._scheduledTime = 0;
          this._frameDuration = round(K / maxFps, 0);
          this._fps = maxFps;
          this._speed = 1;
          this._hasChildren = false;
          this._head = null;
          this._tail = null;
        }
        get fps() {
          return this._fps;
        }
        set fps(frameRate) {
          const previousFrameDuration = this._frameDuration;
          const fr = +frameRate;
          const fps = fr < minValue ? minValue : fr;
          const frameDuration = round(K / fps, 0);
          this._fps = fps;
          this._frameDuration = frameDuration;
          this._scheduledTime += frameDuration - previousFrameDuration;
        }
        get speed() {
          return this._speed;
        }
        set speed(playbackRate) {
          const pbr = +playbackRate;
          this._speed = pbr < minValue ? minValue : pbr;
        }
        requestTick(time) {
          const scheduledTime = this._scheduledTime;
          const elapsedTime = this._elapsedTime;
          this._elapsedTime += time - elapsedTime;
          if (elapsedTime < scheduledTime) return tickModes.NONE;
          const frameDuration = this._frameDuration;
          const frameDelta = elapsedTime - scheduledTime;
          this._scheduledTime += frameDelta < frameDuration ? frameDuration : frameDelta;
          return tickModes.AUTO;
        }
        computeDeltaTime(time) {
          const delta = time - this._lastTime;
          this.deltaTime = delta;
          this._lastTime = time;
          return delta;
        }
      };
      var render = (tickable, time, muteCallbacks, internalRender, tickMode) => {
        const parent = tickable.parent;
        const duration = tickable.duration;
        const completed = tickable.completed;
        const iterationDuration = tickable.iterationDuration;
        const iterationCount = tickable.iterationCount;
        const _currentIteration = tickable._currentIteration;
        const _loopDelay = tickable._loopDelay;
        const _reversed = tickable._reversed;
        const _alternate = tickable._alternate;
        const _hasChildren = tickable._hasChildren;
        const tickableDelay = tickable._delay;
        const tickablePrevAbsoluteTime = tickable._currentTime;
        const tickableEndTime = tickableDelay + iterationDuration;
        const tickableAbsoluteTime = time - tickableDelay;
        const tickablePrevTime = clamp(tickablePrevAbsoluteTime, -tickableDelay, duration);
        const tickableCurrentTime = clamp(tickableAbsoluteTime, -tickableDelay, duration);
        const deltaTime = tickableAbsoluteTime - tickablePrevAbsoluteTime;
        const isCurrentTimeAboveZero = tickableCurrentTime > 0;
        const isCurrentTimeEqualOrAboveDuration = tickableCurrentTime >= duration;
        const isSetter = duration <= minValue;
        const forcedTick = tickMode === tickModes.FORCE;
        let isOdd = 0;
        let iterationElapsedTime = tickableAbsoluteTime;
        let hasRendered = 0;
        if (iterationCount > 1) {
          const currentIteration = ~~(tickableCurrentTime / (iterationDuration + (isCurrentTimeEqualOrAboveDuration ? 0 : _loopDelay)));
          tickable._currentIteration = clamp(currentIteration, 0, iterationCount);
          if (isCurrentTimeEqualOrAboveDuration) tickable._currentIteration--;
          isOdd = tickable._currentIteration % 2;
          iterationElapsedTime = tickableCurrentTime % (iterationDuration + _loopDelay) || 0;
        }
        const isReversed = _reversed ^ (_alternate && isOdd);
        const _ease = tickable._ease;
        let iterationTime = isCurrentTimeEqualOrAboveDuration ? isReversed ? 0 : duration : isReversed ? iterationDuration - iterationElapsedTime : iterationElapsedTime;
        if (_ease) iterationTime = iterationDuration * _ease(iterationTime / iterationDuration) || 0;
        const isRunningBackwards = (parent ? parent.backwards : tickableAbsoluteTime < tickablePrevAbsoluteTime) ? !isReversed : !!isReversed;
        tickable._currentTime = tickableAbsoluteTime;
        tickable._iterationTime = iterationTime;
        tickable.backwards = isRunningBackwards;
        if (isCurrentTimeAboveZero && !tickable.began) {
          tickable.began = true;
          if (!muteCallbacks && !(parent && (isRunningBackwards || !parent.began))) {
            tickable.onBegin(tickable);
          }
        } else if (tickableAbsoluteTime <= 0) {
          tickable.began = false;
        }
        if (!muteCallbacks && !_hasChildren && isCurrentTimeAboveZero && tickable._currentIteration !== _currentIteration) {
          tickable.onLoop(tickable);
        }
        if (forcedTick || tickMode === tickModes.AUTO && (time >= tickableDelay && time <= tickableEndTime || time <= tickableDelay && tickablePrevTime > tickableDelay || time >= tickableEndTime && tickablePrevTime !== duration) || iterationTime >= tickableEndTime && tickablePrevTime !== duration || iterationTime <= tickableDelay && tickablePrevTime > 0 || time <= tickablePrevTime && tickablePrevTime === duration && completed || isCurrentTimeEqualOrAboveDuration && !completed && isSetter) {
          if (isCurrentTimeAboveZero) {
            tickable.computeDeltaTime(tickablePrevTime);
            if (!muteCallbacks) tickable.onBeforeUpdate(tickable);
          }
          if (!_hasChildren) {
            const forcedRender = forcedTick || (isRunningBackwards ? deltaTime * -1 : deltaTime) >= globals.tickThreshold;
            const absoluteTime = tickable._offset + (parent ? parent._offset : 0) + tickableDelay + iterationTime;
            let tween = tickable._head;
            let tweenTarget;
            let tweenStyle;
            let tweenTargetTransforms;
            let tweenTargetTransformsProperties;
            let tweenTransformsNeedUpdate = 0;
            while (tween) {
              const tweenComposition = tween._composition;
              const tweenCurrentTime = tween._currentTime;
              const tweenChangeDuration = tween._changeDuration;
              const tweenAbsEndTime = tween._absoluteStartTime + tween._changeDuration;
              const tweenNextRep = tween._nextRep;
              const tweenPrevRep = tween._prevRep;
              const tweenHasComposition = tweenComposition !== compositionTypes.none;
              if ((forcedRender || (tweenCurrentTime !== tweenChangeDuration || absoluteTime <= tweenAbsEndTime + (tweenNextRep ? tweenNextRep._delay : 0)) && (tweenCurrentTime !== 0 || absoluteTime >= tween._absoluteStartTime)) && (!tweenHasComposition || !tween._isOverridden && (!tween._isOverlapped || absoluteTime <= tweenAbsEndTime) && (!tweenNextRep || (tweenNextRep._isOverridden || absoluteTime <= tweenNextRep._absoluteStartTime)) && (!tweenPrevRep || (tweenPrevRep._isOverridden || absoluteTime >= tweenPrevRep._absoluteStartTime + tweenPrevRep._changeDuration + tween._delay)))) {
                const tweenNewTime = tween._currentTime = clamp(iterationTime - tween._startTime, 0, tweenChangeDuration);
                const tweenProgress = tween._ease(tweenNewTime / tween._updateDuration);
                const tweenModifier = tween._modifier;
                const tweenValueType = tween._valueType;
                const tweenType = tween._tweenType;
                const tweenIsObject = tweenType === tweenTypes.OBJECT;
                const tweenIsNumber = tweenValueType === valueTypes.NUMBER;
                const tweenPrecision = tweenIsNumber && tweenIsObject || tweenProgress === 0 || tweenProgress === 1 ? -1 : globals.precision;
                let value;
                let number;
                if (tweenIsNumber) {
                  value = number = tweenModifier(round(interpolate(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision));
                } else if (tweenValueType === valueTypes.UNIT) {
                  number = tweenModifier(round(interpolate(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision));
                  value = `${number}${tween._unit}`;
                } else if (tweenValueType === valueTypes.COLOR) {
                  const fn = tween._fromNumbers;
                  const tn = tween._toNumbers;
                  const r = round(clamp(tweenModifier(interpolate(fn[0], tn[0], tweenProgress)), 0, 255), 0);
                  const g = round(clamp(tweenModifier(interpolate(fn[1], tn[1], tweenProgress)), 0, 255), 0);
                  const b = round(clamp(tweenModifier(interpolate(fn[2], tn[2], tweenProgress)), 0, 255), 0);
                  const a = clamp(tweenModifier(round(interpolate(fn[3], tn[3], tweenProgress), tweenPrecision)), 0, 1);
                  value = `rgba(${r},${g},${b},${a})`;
                  if (tweenHasComposition) {
                    const ns = tween._numbers;
                    ns[0] = r;
                    ns[1] = g;
                    ns[2] = b;
                    ns[3] = a;
                  }
                } else if (tweenValueType === valueTypes.COMPLEX) {
                  value = tween._strings[0];
                  for (let j = 0, l = tween._toNumbers.length; j < l; j++) {
                    const n = tweenModifier(round(interpolate(tween._fromNumbers[j], tween._toNumbers[j], tweenProgress), tweenPrecision));
                    const s = tween._strings[j + 1];
                    value += `${s ? n + s : n}`;
                    if (tweenHasComposition) {
                      tween._numbers[j] = n;
                    }
                  }
                }
                if (tweenHasComposition) {
                  tween._number = number;
                }
                if (!internalRender && tweenComposition !== compositionTypes.blend) {
                  const tweenProperty = tween.property;
                  tweenTarget = tween.target;
                  if (tweenIsObject) {
                    tweenTarget[tweenProperty] = value;
                  } else if (tweenType === tweenTypes.ATTRIBUTE) {
                    tweenTarget.setAttribute(tweenProperty, value);
                  } else {
                    tweenStyle = tweenTarget.style;
                    if (tweenType === tweenTypes.TRANSFORM) {
                      if (tweenTarget !== tweenTargetTransforms) {
                        tweenTargetTransforms = tweenTarget;
                        tweenTargetTransformsProperties = tweenTarget[transformsSymbol];
                      }
                      tweenTargetTransformsProperties[tweenProperty] = value;
                      tweenTransformsNeedUpdate = 1;
                    } else if (tweenType === tweenTypes.CSS) {
                      tweenStyle[tweenProperty] = value;
                    } else if (tweenType === tweenTypes.CSS_VAR) {
                      tweenStyle.setProperty(tweenProperty, value);
                    }
                  }
                  if (isCurrentTimeAboveZero) hasRendered = 1;
                } else {
                  tween._value = value;
                }
              }
              if (tweenTransformsNeedUpdate && tween._renderTransforms) {
                let str = emptyString;
                for (let key2 in tweenTargetTransformsProperties) {
                  str += `${transformsFragmentStrings[key2]}${tweenTargetTransformsProperties[key2]}) `;
                }
                tweenStyle.transform = str;
                tweenTransformsNeedUpdate = 0;
              }
              tween = tween._next;
            }
            if (!muteCallbacks && hasRendered) {
              tickable.onRender(tickable);
            }
          }
          if (!muteCallbacks && isCurrentTimeAboveZero) {
            tickable.onUpdate(tickable);
          }
        }
        if (parent && isSetter) {
          if (!muteCallbacks && (parent.began && !isRunningBackwards && tickableAbsoluteTime >= duration && !completed || isRunningBackwards && tickableAbsoluteTime <= minValue && completed)) {
            tickable.onComplete(tickable);
            tickable.completed = !isRunningBackwards;
          }
        } else if (isCurrentTimeAboveZero && isCurrentTimeEqualOrAboveDuration) {
          if (iterationCount === Infinity) {
            tickable._startTime += tickable.duration;
          } else if (tickable._currentIteration >= iterationCount - 1) {
            tickable.paused = true;
            if (!completed && !_hasChildren) {
              tickable.completed = true;
              if (!muteCallbacks && !(parent && (isRunningBackwards || !parent.began))) {
                tickable.onComplete(tickable);
                tickable._resolve(tickable);
              }
            }
          }
        } else {
          tickable.completed = false;
        }
        return hasRendered;
      };
      var tick = (tickable, time, muteCallbacks, internalRender, tickMode) => {
        const _currentIteration = tickable._currentIteration;
        render(tickable, time, muteCallbacks, internalRender, tickMode);
        if (tickable._hasChildren) {
          const tl = tickable;
          const tlIsRunningBackwards = tl.backwards;
          const tlChildrenTime = internalRender ? time : tl._iterationTime;
          const tlCildrenTickTime = now();
          let tlChildrenHasRendered = 0;
          let tlChildrenHaveCompleted = true;
          if (!internalRender && tl._currentIteration !== _currentIteration) {
            const tlIterationDuration = tl.iterationDuration;
            forEachChildren(tl, (child) => {
              if (!tlIsRunningBackwards) {
                if (!child.completed && !child.backwards && child._currentTime < child.iterationDuration) {
                  render(child, tlIterationDuration, muteCallbacks, 1, tickModes.FORCE);
                }
                child.began = false;
                child.completed = false;
              } else {
                const childDuration = child.duration;
                const childStartTime = child._offset + child._delay;
                const childEndTime = childStartTime + childDuration;
                if (!muteCallbacks && childDuration <= minValue && (!childStartTime || childEndTime === tlIterationDuration)) {
                  child.onComplete(child);
                }
              }
            });
            if (!muteCallbacks) tl.onLoop(tl);
          }
          forEachChildren(tl, (child) => {
            const childTime = round((tlChildrenTime - child._offset) * child._speed, 12);
            const childTickMode = child._fps < tl._fps ? child.requestTick(tlCildrenTickTime) : tickMode;
            tlChildrenHasRendered += render(child, childTime, muteCallbacks, internalRender, childTickMode);
            if (!child.completed && tlChildrenHaveCompleted) tlChildrenHaveCompleted = false;
          }, tlIsRunningBackwards);
          if (!muteCallbacks && tlChildrenHasRendered) tl.onRender(tl);
          if (tlChildrenHaveCompleted && tl._currentTime >= tl.duration) {
            tl.paused = true;
            if (!tl.completed) {
              tl.completed = true;
              if (!muteCallbacks) {
                tl.onComplete(tl);
                tl._resolve(tl);
              }
            }
          }
        }
      };
      var additive = { animation: null, update: noop };
      var addAdditiveAnimation = (lookups2) => {
        let animation = additive.animation;
        if (!animation) {
          animation = { duration: minValue, computeDeltaTime: noop, _offset: 0, _delay: 0, _head: null, _tail: null };
          additive.animation = animation;
          additive.update = () => {
            lookups2.forEach((propertyAnimation) => {
              for (let propertyName in propertyAnimation) {
                const tweens = propertyAnimation[propertyName];
                const lookupTween = tweens._head;
                if (lookupTween) {
                  const valueType = lookupTween._valueType;
                  const additiveValues = valueType === valueTypes.COMPLEX || valueType === valueTypes.COLOR ? cloneArray(lookupTween._fromNumbers) : null;
                  let additiveValue = lookupTween._fromNumber;
                  let tween = tweens._tail;
                  while (tween && tween !== lookupTween) {
                    if (additiveValues) {
                      for (let i = 0, l = tween._numbers.length; i < l; i++) additiveValues[i] += tween._numbers[i];
                    } else {
                      additiveValue += tween._number;
                    }
                    tween = tween._prevAdd;
                  }
                  lookupTween._toNumber = additiveValue;
                  lookupTween._toNumbers = additiveValues;
                }
              }
            });
            render(animation, 1, 1, 0, tickModes.FORCE);
          };
        }
        return animation;
      };
      var engineTickMethod = isBrowser2 ? requestAnimationFrame : setImmediate;
      var engineCancelMethod = isBrowser2 ? cancelAnimationFrame : clearImmediate;
      var Engine = class extends Clock {
        constructor(initTime) {
          super(initTime);
          this.useDefaultMainLoop = true;
          this.pauseOnDocumentHidden = true;
          this.defaults = defaults;
          this.paused = isBrowser2 && doc.hidden ? true : false;
          this.reqId = null;
        }
        update() {
          const time = this._currentTime = now();
          if (this.requestTick(time)) {
            this.computeDeltaTime(time);
            const engineSpeed = this._speed;
            const engineFps = this._fps;
            let activeTickable = this._head;
            while (activeTickable) {
              const nextTickable = activeTickable._next;
              if (!activeTickable.paused) {
                tick(activeTickable, (time - activeTickable._startTime) * activeTickable._speed * engineSpeed, 0, 0, activeTickable._fps < engineFps ? activeTickable.requestTick(time) : tickModes.AUTO);
              } else {
                removeChild(this, activeTickable);
                this._hasChildren = !!this._tail;
                activeTickable._running = false;
                if (activeTickable.completed && !activeTickable._cancelled) {
                  activeTickable.cancel();
                }
              }
              activeTickable = nextTickable;
            }
            additive.update();
          }
        }
        wake() {
          if (this.useDefaultMainLoop && !this.reqId && !this.paused) {
            this.reqId = engineTickMethod(tickEngine);
          }
          return this;
        }
        pause() {
          this.paused = true;
          return killEngine();
        }
        resume() {
          if (!this.paused) return;
          this.paused = false;
          forEachChildren(this, (child) => child.resetTime());
          return this.wake();
        }
        get speed() {
          return this._speed * (globals.timeScale === 1 ? 1 : K);
        }
        set speed(playbackRate) {
          this._speed = playbackRate * globals.timeScale;
          forEachChildren(this, (child) => child.speed = child._speed);
        }
        get timeUnit() {
          return globals.timeScale === 1 ? "ms" : "s";
        }
        set timeUnit(unit) {
          const secondsScale = 1e-3;
          const isSecond = unit === "s";
          const newScale = isSecond ? secondsScale : 1;
          if (globals.timeScale !== newScale) {
            globals.timeScale = newScale;
            globals.tickThreshold = 200 * newScale;
            const scaleFactor = isSecond ? secondsScale : K;
            this.defaults.duration *= scaleFactor;
            this._speed *= scaleFactor;
          }
        }
        get precision() {
          return globals.precision;
        }
        set precision(precision) {
          globals.precision = precision;
        }
      };
      var engine = (() => {
        const engine2 = new Engine(now());
        if (isBrowser2) {
          globalVersions.engine = engine2;
          doc.addEventListener("visibilitychange", () => {
            if (!engine2.pauseOnDocumentHidden) return;
            doc.hidden ? engine2.pause() : engine2.resume();
          });
        }
        return engine2;
      })();
      var tickEngine = () => {
        if (engine._head) {
          engine.reqId = engineTickMethod(tickEngine);
          engine.update();
        } else {
          engine.reqId = 0;
        }
      };
      var killEngine = () => {
        engineCancelMethod(engine.reqId);
        engine.reqId = 0;
        return engine;
      };
      var parseInlineTransforms = (target, propName, animationInlineStyles) => {
        const inlineTransforms = target.style.transform;
        let inlinedStylesPropertyValue;
        if (inlineTransforms) {
          const cachedTransforms = target[transformsSymbol];
          let t;
          while (t = transformsExecRgx.exec(inlineTransforms)) {
            const inlinePropertyName = t[1];
            const inlinePropertyValue = t[2].slice(1, -1);
            cachedTransforms[inlinePropertyName] = inlinePropertyValue;
            if (inlinePropertyName === propName) {
              inlinedStylesPropertyValue = inlinePropertyValue;
              if (animationInlineStyles) {
                animationInlineStyles[propName] = inlinePropertyValue;
              }
            }
          }
        }
        return inlineTransforms && !isUnd(inlinedStylesPropertyValue) ? inlinedStylesPropertyValue : stringStartsWith(propName, "scale") ? "1" : stringStartsWith(propName, "rotate") || stringStartsWith(propName, "skew") ? "0deg" : "0px";
      };
      function getNodeList(v) {
        const n = isStr(v) ? globals.root.querySelectorAll(v) : v;
        if (n instanceof NodeList || n instanceof HTMLCollection) return n;
      }
      function parseTargets(targets) {
        if (isNil(targets)) return [];
        if (isArr(targets)) {
          const flattened = targets.flat(Infinity);
          const parsed = [];
          for (let i = 0, l = flattened.length; i < l; i++) {
            const item = flattened[i];
            if (!isNil(item)) {
              const nodeList2 = getNodeList(item);
              if (nodeList2) {
                for (let j = 0, jl = nodeList2.length; j < jl; j++) {
                  const subItem = nodeList2[j];
                  if (!isNil(subItem)) {
                    let isDuplicate = false;
                    for (let k = 0, kl = parsed.length; k < kl; k++) {
                      if (parsed[k] === subItem) {
                        isDuplicate = true;
                        break;
                      }
                    }
                    if (!isDuplicate) {
                      parsed.push(subItem);
                    }
                  }
                }
              } else {
                let isDuplicate = false;
                for (let j = 0, jl = parsed.length; j < jl; j++) {
                  if (parsed[j] === item) {
                    isDuplicate = true;
                    break;
                  }
                }
                if (!isDuplicate) {
                  parsed.push(item);
                }
              }
            }
          }
          return parsed;
        }
        if (!isBrowser2) return [targets];
        const nodeList = getNodeList(targets);
        if (nodeList) return Array.from(nodeList);
        return [targets];
      }
      function registerTargets(targets) {
        const parsedTargetsArray = parseTargets(targets);
        const parsedTargetsLength = parsedTargetsArray.length;
        if (parsedTargetsLength) {
          for (let i = 0; i < parsedTargetsLength; i++) {
            const target = parsedTargetsArray[i];
            if (!target[isRegisteredTargetSymbol]) {
              target[isRegisteredTargetSymbol] = true;
              const isSvgType = isSvg(target);
              const isDom = target.nodeType || isSvgType;
              if (isDom) {
                target[isDomSymbol] = true;
                target[isSvgSymbol] = isSvgType;
                target[transformsSymbol] = {};
              }
            }
          }
        }
        return parsedTargetsArray;
      }
      var getPath = (path) => {
        const parsedTargets = parseTargets(path);
        const $parsedSvg = parsedTargets[0];
        if (!$parsedSvg || !isSvg($parsedSvg)) return;
        return $parsedSvg;
      };
      var morphTo = (path2, precision = 0.33) => ($path1) => {
        const $path2 = getPath(path2);
        if (!$path2) return;
        const isPath = $path1.tagName === "path";
        const separator = isPath ? " " : ",";
        const previousPoints = $path1[morphPointsSymbol];
        if (previousPoints) $path1.setAttribute(isPath ? "d" : "points", previousPoints);
        let v1 = "", v2 = "";
        if (!precision) {
          v1 = $path1.getAttribute(isPath ? "d" : "points");
          v2 = $path2.getAttribute(isPath ? "d" : "points");
        } else {
          const length1 = $path1.getTotalLength();
          const length2 = $path2.getTotalLength();
          const maxPoints = Math.max(Math.ceil(length1 * precision), Math.ceil(length2 * precision));
          for (let i = 0; i < maxPoints; i++) {
            const t = i / (maxPoints - 1);
            const pointOnPath1 = $path1.getPointAtLength(length1 * t);
            const pointOnPath2 = $path2.getPointAtLength(length2 * t);
            const prefix2 = isPath ? i === 0 ? "M" : "L" : "";
            v1 += prefix2 + round(pointOnPath1.x, 3) + separator + pointOnPath1.y + " ";
            v2 += prefix2 + round(pointOnPath2.x, 3) + separator + pointOnPath2.y + " ";
          }
        }
        $path1[morphPointsSymbol] = v2;
        return [v1, v2];
      };
      var getScaleFactor = ($el) => {
        let scaleFactor = 1;
        if ($el && $el.getCTM) {
          const ctm = $el.getCTM();
          if (ctm) {
            const scaleX = sqrt(ctm.a * ctm.a + ctm.b * ctm.b);
            const scaleY = sqrt(ctm.c * ctm.c + ctm.d * ctm.d);
            scaleFactor = (scaleX + scaleY) / 2;
          }
        }
        return scaleFactor;
      };
      var createDrawableProxy = ($el, start, end) => {
        const pathLength = K;
        const computedStyles = getComputedStyle($el);
        const strokeLineCap = computedStyles.strokeLinecap;
        const $scalled = computedStyles.vectorEffect === "non-scaling-stroke" ? $el : null;
        let currentCap = strokeLineCap;
        const proxy = new Proxy($el, { get(target, property) {
          const value = target[property];
          if (property === proxyTargetSymbol) return target;
          if (property === "setAttribute") {
            return (...args) => {
              if (args[0] === "draw") {
                const value2 = args[1];
                const values = value2.split(" ");
                const v1 = +values[0];
                const v2 = +values[1];
                const scaleFactor = getScaleFactor($scalled);
                const os = v1 * -1e3 * scaleFactor;
                const d1 = v2 * pathLength * scaleFactor + os;
                const d2 = pathLength * scaleFactor + (v1 === 0 && v2 === 1 || v1 === 1 && v2 === 0 ? 0 : 10 * scaleFactor) - d1;
                if (strokeLineCap !== "butt") {
                  const newCap = v1 === v2 ? "butt" : strokeLineCap;
                  if (currentCap !== newCap) {
                    target.style.strokeLinecap = `${newCap}`;
                    currentCap = newCap;
                  }
                }
                target.setAttribute("stroke-dashoffset", `${os}`);
                target.setAttribute("stroke-dasharray", `${d1} ${d2}`);
              }
              return Reflect.apply(value, target, args);
            };
          }
          if (isFnc(value)) {
            return (...args) => Reflect.apply(value, target, args);
          } else {
            return value;
          }
        } });
        if ($el.getAttribute("pathLength") !== `${pathLength}`) {
          $el.setAttribute("pathLength", `${pathLength}`);
          proxy.setAttribute("draw", `${start} ${end}`);
        }
        return proxy;
      };
      var createDrawable = (selector, start = 0, end = 0) => {
        const els = parseTargets(selector);
        return els.map(($el) => createDrawableProxy($el, start, end));
      };
      var getPathPoint = ($path, progress, lookup = 0) => $path.getPointAtLength(progress + lookup >= 1 ? progress + lookup : 0);
      var getPathProgess = ($path, pathProperty) => ($el) => {
        const totalLength = +$path.getTotalLength();
        const inSvg = $el[isSvgSymbol];
        const ctm = $path.getCTM();
        return { from: 0, to: totalLength, modifier: (progress) => {
          if (pathProperty === "a") {
            const p0 = getPathPoint($path, progress, -1);
            const p1 = getPathPoint($path, progress, 1);
            return atan2(p1.y - p0.y, p1.x - p0.x) * 180 / PI;
          } else {
            const p = getPathPoint($path, progress, 0);
            return pathProperty === "x" ? inSvg || !ctm ? p.x : p.x * ctm.a + p.y * ctm.c + ctm.e : inSvg || !ctm ? p.y : p.x * ctm.b + p.y * ctm.d + ctm.f;
          }
        } };
      };
      var createMotionPath = (path) => {
        const $path = getPath(path);
        if (!$path) return;
        return { translateX: getPathProgess($path, "x"), translateY: getPathProgess($path, "y"), rotate: getPathProgess($path, "a") };
      };
      var cssReservedProperties = ["opacity", "rotate", "overflow", "color"];
      var isValidSVGAttribute = (el, propertyName) => {
        if (cssReservedProperties.includes(propertyName)) return false;
        if (el.getAttribute(propertyName) || propertyName in el) {
          if (propertyName === "scale") {
            const elParentNode = el.parentNode;
            return elParentNode && elParentNode.tagName === "filter";
          }
          return true;
        }
      };
      var svg = { morphTo, createMotionPath, createDrawable };
      var rgbToRgba = (rgbValue) => {
        const rgba = rgbExecRgx.exec(rgbValue) || rgbaExecRgx.exec(rgbValue);
        const a = !isUnd(rgba[4]) ? +rgba[4] : 1;
        return [+rgba[1], +rgba[2], +rgba[3], a];
      };
      var hexToRgba = (hexValue) => {
        const hexLength = hexValue.length;
        const isShort = hexLength === 4 || hexLength === 5;
        return [+("0x" + hexValue[1] + hexValue[isShort ? 1 : 2]), +("0x" + hexValue[isShort ? 2 : 3] + hexValue[isShort ? 2 : 4]), +("0x" + hexValue[isShort ? 3 : 5] + hexValue[isShort ? 3 : 6]), hexLength === 5 || hexLength === 9 ? +(+("0x" + hexValue[isShort ? 4 : 7] + hexValue[isShort ? 4 : 8]) / 255).toFixed(3) : 1];
      };
      var hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
      };
      var hslToRgba = (hslValue) => {
        const hsla = hslExecRgx.exec(hslValue) || hslaExecRgx.exec(hslValue);
        const h = +hsla[1] / 360;
        const s = +hsla[2] / 100;
        const l = +hsla[3] / 100;
        const a = !isUnd(hsla[4]) ? +hsla[4] : 1;
        let r, g, b;
        if (s === 0) {
          r = g = b = l;
        } else {
          const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
          const p = 2 * l - q;
          r = round(hue2rgb(p, q, h + 1 / 3) * 255, 0);
          g = round(hue2rgb(p, q, h) * 255, 0);
          b = round(hue2rgb(p, q, h - 1 / 3) * 255, 0);
        }
        return [r, g, b, a];
      };
      var convertColorStringValuesToRgbaArray = (colorString) => isRgb(colorString) ? rgbToRgba(colorString) : isHex(colorString) ? hexToRgba(colorString) : isHsl(colorString) ? hslToRgba(colorString) : [0, 0, 0, 1];
      var setValue = (targetValue, defaultValue) => isUnd(targetValue) ? defaultValue : targetValue;
      var getFunctionValue = (value, target, index, total, store) => {
        if (isFnc(value)) {
          const func = () => {
            const computed = value(target, index, total);
            return !isNaN(+computed) ? +computed : computed || 0;
          };
          if (store) {
            store.func = func;
          }
          return func();
        } else {
          return value;
        }
      };
      var getTweenType = (target, prop) => !target[isDomSymbol] ? tweenTypes.OBJECT : target[isSvgSymbol] && isValidSVGAttribute(target, prop) ? tweenTypes.ATTRIBUTE : validTransforms.includes(prop) || shortTransforms.get(prop) ? tweenTypes.TRANSFORM : stringStartsWith(prop, "--") ? tweenTypes.CSS_VAR : prop in target.style ? tweenTypes.CSS : prop in target ? tweenTypes.OBJECT : tweenTypes.ATTRIBUTE;
      var getCSSValue = (target, propName, animationInlineStyles) => {
        const inlineStyles = target.style[propName];
        if (inlineStyles && animationInlineStyles) {
          animationInlineStyles[propName] = inlineStyles;
        }
        const value = inlineStyles || getComputedStyle(target[proxyTargetSymbol] || target).getPropertyValue(propName);
        return value === "auto" ? "0" : value;
      };
      var getOriginalAnimatableValue = (target, propName, tweenType, animationInlineStyles) => {
        const type = !isUnd(tweenType) ? tweenType : getTweenType(target, propName);
        return type === tweenTypes.OBJECT ? target[propName] || 0 : type === tweenTypes.ATTRIBUTE ? target.getAttribute(propName) : type === tweenTypes.TRANSFORM ? parseInlineTransforms(target, propName, animationInlineStyles) : type === tweenTypes.CSS_VAR ? getCSSValue(target, propName, animationInlineStyles).trimStart() : getCSSValue(target, propName, animationInlineStyles);
      };
      var getRelativeValue = (x, y, operator) => operator === "-" ? x - y : operator === "+" ? x + y : x * y;
      var createDecomposedValueTargetObject = () => ({ t: valueTypes.NUMBER, n: 0, u: null, o: null, d: null, s: null });
      var decomposeRawValue = (rawValue, targetObject) => {
        targetObject.t = valueTypes.NUMBER;
        targetObject.n = 0;
        targetObject.u = null;
        targetObject.o = null;
        targetObject.d = null;
        targetObject.s = null;
        if (!rawValue) return targetObject;
        const num = +rawValue;
        if (!isNaN(num)) {
          targetObject.n = num;
          return targetObject;
        } else {
          let str = rawValue;
          if (str[1] === "=") {
            targetObject.o = str[0];
            str = str.slice(2);
          }
          const unitMatch = str.includes(" ") ? false : unitsExecRgx.exec(str);
          if (unitMatch) {
            targetObject.t = valueTypes.UNIT;
            targetObject.n = +unitMatch[1];
            targetObject.u = unitMatch[2];
            return targetObject;
          } else if (targetObject.o) {
            targetObject.n = +str;
            return targetObject;
          } else if (isCol(str)) {
            targetObject.t = valueTypes.COLOR;
            targetObject.d = convertColorStringValuesToRgbaArray(str);
            return targetObject;
          } else {
            const matchedNumbers = str.match(digitWithExponentRgx);
            targetObject.t = valueTypes.COMPLEX;
            targetObject.d = matchedNumbers ? matchedNumbers.map(Number) : [];
            targetObject.s = str.split(digitWithExponentRgx) || [];
            return targetObject;
          }
        }
      };
      var decomposeTweenValue = (tween, targetObject) => {
        targetObject.t = tween._valueType;
        targetObject.n = tween._toNumber;
        targetObject.u = tween._unit;
        targetObject.o = null;
        targetObject.d = cloneArray(tween._toNumbers);
        targetObject.s = cloneArray(tween._strings);
        return targetObject;
      };
      var decomposedOriginalValue = createDecomposedValueTargetObject();
      var lookups = { _rep: /* @__PURE__ */ new WeakMap(), _add: /* @__PURE__ */ new Map() };
      var getTweenSiblings = (target, property, lookup = "_rep") => {
        const lookupMap = lookups[lookup];
        let targetLookup = lookupMap.get(target);
        if (!targetLookup) {
          targetLookup = {};
          lookupMap.set(target, targetLookup);
        }
        return targetLookup[property] ? targetLookup[property] : targetLookup[property] = { _head: null, _tail: null };
      };
      var addTweenSortMethod = (p, c) => p._isOverridden || p._absoluteStartTime > c._absoluteStartTime;
      var overrideTween = (tween) => {
        tween._isOverlapped = 1;
        tween._isOverridden = 1;
        tween._changeDuration = minValue;
        tween._currentTime = minValue;
      };
      var composeTween = (tween, siblings) => {
        const tweenCompositionType = tween._composition;
        if (tweenCompositionType === compositionTypes.replace) {
          const tweenAbsStartTime = tween._absoluteStartTime;
          addChild(siblings, tween, addTweenSortMethod, "_prevRep", "_nextRep");
          const prevSibling = tween._prevRep;
          if (prevSibling) {
            const prevParent = prevSibling.parent;
            const prevAbsEndTime = prevSibling._absoluteStartTime + prevSibling._changeDuration;
            if (tween.parent.id !== prevParent.id && prevParent.iterationCount > 1 && prevAbsEndTime + (prevParent.duration - prevParent.iterationDuration) > tweenAbsStartTime) {
              overrideTween(prevSibling);
              let prevPrevSibling = prevSibling._prevRep;
              while (prevPrevSibling && prevPrevSibling.parent.id === prevParent.id) {
                overrideTween(prevPrevSibling);
                prevPrevSibling = prevPrevSibling._prevRep;
              }
            }
            const absoluteUpdateStartTime = tweenAbsStartTime - tween._delay;
            if (prevAbsEndTime > absoluteUpdateStartTime) {
              const prevChangeStartTime = prevSibling._startTime;
              const prevTLOffset = prevAbsEndTime - (prevChangeStartTime + prevSibling._updateDuration);
              prevSibling._changeDuration = absoluteUpdateStartTime - prevTLOffset - prevChangeStartTime;
              prevSibling._currentTime = prevSibling._changeDuration;
              prevSibling._isOverlapped = 1;
              if (prevSibling._changeDuration < minValue) {
                overrideTween(prevSibling);
              }
            }
            let pausePrevParentAnimation = true;
            forEachChildren(prevParent, (t) => {
              if (!t._isOverlapped) pausePrevParentAnimation = false;
            });
            if (pausePrevParentAnimation) {
              const prevParentTL = prevParent.parent;
              if (prevParentTL) {
                let pausePrevParentTL = true;
                forEachChildren(prevParentTL, (a) => {
                  if (a !== prevParent) {
                    forEachChildren(a, (t) => {
                      if (!t._isOverlapped) pausePrevParentTL = false;
                    });
                  }
                });
                if (pausePrevParentTL) {
                  prevParentTL.cancel();
                }
              } else {
                prevParent.cancel();
              }
            }
          }
        } else if (tweenCompositionType === compositionTypes.blend) {
          const additiveTweenSiblings = getTweenSiblings(tween.target, tween.property, "_add");
          const additiveAnimation = addAdditiveAnimation(lookups._add);
          let lookupTween = additiveTweenSiblings._head;
          if (!lookupTween) {
            lookupTween = { ...tween };
            lookupTween._composition = compositionTypes.replace;
            lookupTween._updateDuration = minValue;
            lookupTween._startTime = 0;
            lookupTween._numbers = cloneArray(tween._fromNumbers);
            lookupTween._number = 0;
            lookupTween._next = null;
            lookupTween._prev = null;
            addChild(additiveTweenSiblings, lookupTween);
            addChild(additiveAnimation, lookupTween);
          }
          const toNumber = tween._toNumber;
          tween._fromNumber = lookupTween._fromNumber - toNumber;
          tween._toNumber = 0;
          tween._numbers = cloneArray(tween._fromNumbers);
          tween._number = 0;
          lookupTween._fromNumber = toNumber;
          if (tween._toNumbers) {
            const toNumbers = cloneArray(tween._toNumbers);
            if (toNumbers) {
              toNumbers.forEach((value, i) => {
                tween._fromNumbers[i] = lookupTween._fromNumbers[i] - value;
                tween._toNumbers[i] = 0;
              });
            }
            lookupTween._fromNumbers = toNumbers;
          }
          addChild(additiveTweenSiblings, tween, null, "_prevAdd", "_nextAdd");
        }
        return tween;
      };
      var removeTweenSliblings = (tween) => {
        const tweenComposition = tween._composition;
        if (tweenComposition !== compositionTypes.none) {
          const tweenTarget = tween.target;
          const tweenProperty = tween.property;
          const replaceTweensLookup = lookups._rep;
          const replaceTargetProps = replaceTweensLookup.get(tweenTarget);
          const tweenReplaceSiblings = replaceTargetProps[tweenProperty];
          removeChild(tweenReplaceSiblings, tween, "_prevRep", "_nextRep");
          if (tweenComposition === compositionTypes.blend) {
            const addTweensLookup = lookups._add;
            const addTargetProps = addTweensLookup.get(tweenTarget);
            if (!addTargetProps) return;
            const additiveTweenSiblings = addTargetProps[tweenProperty];
            const additiveAnimation = additive.animation;
            removeChild(additiveTweenSiblings, tween, "_prevAdd", "_nextAdd");
            const lookupTween = additiveTweenSiblings._head;
            if (lookupTween && lookupTween === additiveTweenSiblings._tail) {
              removeChild(additiveTweenSiblings, lookupTween, "_prevAdd", "_nextAdd");
              removeChild(additiveAnimation, lookupTween);
              let shouldClean = true;
              for (let prop in addTargetProps) {
                if (addTargetProps[prop]._head) {
                  shouldClean = false;
                  break;
                }
              }
              if (shouldClean) {
                addTweensLookup.delete(tweenTarget);
              }
            }
          }
        }
        return tween;
      };
      var resetTimerProperties = (timer) => {
        timer.paused = true;
        timer.began = false;
        timer.completed = false;
        return timer;
      };
      var reviveTimer = (timer) => {
        if (!timer._cancelled) return timer;
        if (timer._hasChildren) {
          forEachChildren(timer, reviveTimer);
        } else {
          forEachChildren(timer, (tween) => {
            if (tween._composition !== compositionTypes.none) {
              composeTween(tween, getTweenSiblings(tween.target, tween.property));
            }
          });
        }
        timer._cancelled = 0;
        return timer;
      };
      var timerId = 0;
      var Timer = class extends Clock {
        constructor(parameters = {}, parent = null, parentPosition = 0) {
          super(0);
          const { id, delay, duration, reversed, alternate, loop, loopDelay, autoplay, frameRate, playbackRate, onComplete, onLoop, onPause, onBegin, onBeforeUpdate, onUpdate } = parameters;
          if (globals.scope) globals.scope.revertibles.push(this);
          const timerInitTime = parent ? 0 : engine._elapsedTime;
          const timerDefaults = parent ? parent.defaults : globals.defaults;
          const timerDelay = isFnc(delay) || isUnd(delay) ? timerDefaults.delay : +delay;
          const timerDuration = isFnc(duration) || isUnd(duration) ? Infinity : +duration;
          const timerLoop = setValue(loop, timerDefaults.loop);
          const timerLoopDelay = setValue(loopDelay, timerDefaults.loopDelay);
          const timerIterationCount = timerLoop === true || timerLoop === Infinity || timerLoop < 0 ? Infinity : timerLoop + 1;
          let offsetPosition = 0;
          if (parent) {
            offsetPosition = parentPosition;
          } else {
            let startTime = now();
            if (engine.paused) {
              engine.requestTick(startTime);
              startTime = engine._elapsedTime;
            }
            offsetPosition = startTime - engine._startTime;
          }
          this.id = !isUnd(id) ? id : ++timerId;
          this.parent = parent;
          this.duration = clampInfinity((timerDuration + timerLoopDelay) * timerIterationCount - timerLoopDelay) || minValue;
          this.backwards = false;
          this.paused = true;
          this.began = false;
          this.completed = false;
          this.onBegin = onBegin || timerDefaults.onBegin;
          this.onBeforeUpdate = onBeforeUpdate || timerDefaults.onBeforeUpdate;
          this.onUpdate = onUpdate || timerDefaults.onUpdate;
          this.onLoop = onLoop || timerDefaults.onLoop;
          this.onPause = onPause || timerDefaults.onPause;
          this.onComplete = onComplete || timerDefaults.onComplete;
          this.iterationDuration = timerDuration;
          this.iterationCount = timerIterationCount;
          this._autoplay = parent ? false : setValue(autoplay, timerDefaults.autoplay);
          this._offset = offsetPosition;
          this._delay = timerDelay;
          this._loopDelay = timerLoopDelay;
          this._iterationTime = 0;
          this._currentIteration = 0;
          this._resolve = noop;
          this._running = false;
          this._reversed = +setValue(reversed, timerDefaults.reversed);
          this._reverse = this._reversed;
          this._cancelled = 0;
          this._alternate = setValue(alternate, timerDefaults.alternate);
          this._prev = null;
          this._next = null;
          this._elapsedTime = timerInitTime;
          this._startTime = timerInitTime;
          this._lastTime = timerInitTime;
          this._fps = setValue(frameRate, timerDefaults.frameRate);
          this._speed = setValue(playbackRate, timerDefaults.playbackRate);
        }
        get cancelled() {
          return !!this._cancelled;
        }
        set cancelled(cancelled) {
          cancelled ? this.cancel() : this.reset(1).play();
        }
        get currentTime() {
          return clamp(round(this._currentTime, globals.precision), -this._delay, this.duration);
        }
        set currentTime(time) {
          const paused = this.paused;
          this.pause().seek(+time);
          if (!paused) this.resume();
        }
        get iterationCurrentTime() {
          return round(this._iterationTime, globals.precision);
        }
        set iterationCurrentTime(time) {
          this.currentTime = this.iterationDuration * this._currentIteration + time;
        }
        get progress() {
          return clamp(round(this._currentTime / this.duration, 5), 0, 1);
        }
        set progress(progress) {
          this.currentTime = this.duration * progress;
        }
        get iterationProgress() {
          return clamp(round(this._iterationTime / this.iterationDuration, 5), 0, 1);
        }
        set iterationProgress(progress) {
          const iterationDuration = this.iterationDuration;
          this.currentTime = iterationDuration * this._currentIteration + iterationDuration * progress;
        }
        get currentIteration() {
          return this._currentIteration;
        }
        set currentIteration(iterationCount) {
          this.currentTime = this.iterationDuration * clamp(+iterationCount, 0, this.iterationCount - 1);
        }
        get reversed() {
          return !!this._reversed;
        }
        set reversed(reverse) {
          reverse ? this.reverse() : this.play();
        }
        get speed() {
          return super.speed;
        }
        set speed(playbackRate) {
          super.speed = playbackRate;
          this.resetTime();
        }
        reset(internalRender = 0) {
          reviveTimer(this);
          if (this._reversed && !this._reverse) this.reversed = false;
          this._iterationTime = this.iterationDuration;
          tick(this, 0, 1, internalRender, tickModes.FORCE);
          resetTimerProperties(this);
          if (this._hasChildren) {
            forEachChildren(this, resetTimerProperties);
          }
          return this;
        }
        init(internalRender = 0) {
          this.fps = this._fps;
          this.speed = this._speed;
          if (!internalRender && this._hasChildren) {
            tick(this, this.duration, 1, internalRender, tickModes.FORCE);
          }
          this.reset(internalRender);
          const autoplay = this._autoplay;
          if (autoplay === true) {
            this.resume();
          } else if (autoplay && !isUnd(autoplay.linked)) {
            autoplay.link(this);
          }
          return this;
        }
        resetTime() {
          const timeScale = 1 / (this._speed * engine._speed);
          this._startTime = now() - (this._currentTime + this._delay) * timeScale;
          return this;
        }
        pause() {
          if (this.paused) return this;
          this.paused = true;
          this.onPause(this);
          return this;
        }
        resume() {
          if (!this.paused) return this;
          this.paused = false;
          if (this.duration <= minValue && !this._hasChildren) {
            tick(this, minValue, 0, 0, tickModes.FORCE);
          } else {
            if (!this._running) {
              addChild(engine, this);
              engine._hasChildren = true;
              this._running = true;
            }
            this.resetTime();
            this._startTime -= 12;
            engine.wake();
          }
          return this;
        }
        restart() {
          return this.reset(0).resume();
        }
        seek(time, muteCallbacks = 0, internalRender = 0) {
          reviveTimer(this);
          this.completed = false;
          const isPaused = this.paused;
          this.paused = true;
          tick(this, time + this._delay, ~~muteCallbacks, ~~internalRender, tickModes.AUTO);
          return isPaused ? this : this.resume();
        }
        alternate() {
          const reversed = this._reversed;
          const count = this.iterationCount;
          const duration = this.iterationDuration;
          const iterations = count === Infinity ? floor(maxValue / duration) : count;
          this._reversed = +(this._alternate && !(iterations % 2) ? reversed : !reversed);
          if (count === Infinity) {
            this.iterationProgress = this._reversed ? 1 - this.iterationProgress : this.iterationProgress;
          } else {
            this.seek(duration * iterations - this._currentTime);
          }
          this.resetTime();
          return this;
        }
        play() {
          if (this._reversed) this.alternate();
          return this.resume();
        }
        reverse() {
          if (!this._reversed) this.alternate();
          return this.resume();
        }
        cancel() {
          if (this._hasChildren) {
            forEachChildren(this, (child) => child.cancel(), true);
          } else {
            forEachChildren(this, removeTweenSliblings);
          }
          this._cancelled = 1;
          return this.pause();
        }
        stretch(newDuration) {
          const currentDuration = this.duration;
          const normlizedDuration = normalizeTime(newDuration);
          if (currentDuration === normlizedDuration) return this;
          const timeScale = newDuration / currentDuration;
          const isSetter = newDuration <= minValue;
          this.duration = isSetter ? minValue : normlizedDuration;
          this.iterationDuration = isSetter ? minValue : normalizeTime(this.iterationDuration * timeScale);
          this._offset *= timeScale;
          this._delay *= timeScale;
          this._loopDelay *= timeScale;
          return this;
        }
        revert() {
          tick(this, 0, 1, 0, tickModes.AUTO);
          const ap = this._autoplay;
          if (ap && ap.linked && ap.linked === this) ap.revert();
          return this.cancel();
        }
        complete() {
          return this.seek(this.duration).cancel();
        }
        then(callback = noop) {
          const then = this.then;
          const onResolve = () => {
            this.then = null;
            callback(this);
            this.then = then;
            this._resolve = noop;
          };
          return new Promise((r) => {
            this._resolve = () => r(onResolve());
            if (this.completed) this._resolve();
            return this;
          });
        }
      };
      var createTimer = (parameters) => new Timer(parameters, null, 0).init();
      var none = (t) => t;
      var calcBezier = (aT, aA1, aA2) => (((1 - 3 * aA2 + 3 * aA1) * aT + (3 * aA2 - 6 * aA1)) * aT + 3 * aA1) * aT;
      var binarySubdivide = (aX, mX1, mX2) => {
        let aA = 0, aB = 1, currentX, currentT, i = 0;
        do {
          currentT = aA + (aB - aA) / 2;
          currentX = calcBezier(currentT, mX1, mX2) - aX;
          if (currentX > 0) {
            aB = currentT;
          } else {
            aA = currentT;
          }
        } while (abs2(currentX) > 1e-7 && ++i < 100);
        return currentT;
      };
      var cubicBezier = (mX1 = 0.5, mY1 = 0, mX2 = 0.5, mY2 = 1) => mX1 === mY1 && mX2 === mY2 ? none : (t) => t === 0 || t === 1 ? t : calcBezier(binarySubdivide(t, mX1, mX2), mY1, mY2);
      var steps = (steps2 = 10, fromStart) => {
        const roundMethod = fromStart ? ceil : floor;
        return (t) => roundMethod(clamp(t, 0, 1) * steps2) * (1 / steps2);
      };
      var linear = (...args) => {
        const argsLength = args.length;
        if (!argsLength) return none;
        const totalPoints = argsLength - 1;
        const firstArg = args[0];
        const lastArg = args[totalPoints];
        const xPoints = [0];
        const yPoints = [parseNumber(firstArg)];
        for (let i = 1; i < totalPoints; i++) {
          const arg = args[i];
          const splitValue = isStr(arg) ? arg.trim().split(" ") : [arg];
          const value = splitValue[0];
          const percent = splitValue[1];
          xPoints.push(!isUnd(percent) ? parseNumber(percent) / 100 : i / totalPoints);
          yPoints.push(parseNumber(value));
        }
        yPoints.push(parseNumber(lastArg));
        xPoints.push(1);
        return function easeLinear(t) {
          for (let i = 1, l = xPoints.length; i < l; i++) {
            const currentX = xPoints[i];
            if (t <= currentX) {
              const prevX = xPoints[i - 1];
              const prevY = yPoints[i - 1];
              return prevY + (yPoints[i] - prevY) * (t - prevX) / (currentX - prevX);
            }
          }
          return yPoints[yPoints.length - 1];
        };
      };
      var irregular = (length2 = 10, randomness = 1) => {
        const values = [0];
        const total = length2 - 1;
        for (let i = 1; i < total; i++) {
          const previousValue = values[i - 1];
          const spacing = i / total;
          const segmentEnd = (i + 1) / total;
          const randomVariation = spacing + (segmentEnd - spacing) * Math.random();
          const randomValue = spacing * (1 - randomness) + randomVariation * randomness;
          values.push(clamp(randomValue, previousValue, 1));
        }
        values.push(1);
        return linear(...values);
      };
      var halfPI = PI / 2;
      var doublePI = PI * 2;
      var easeInPower = (p = 1.68) => (t) => pow(t, +p);
      var easeInFunctions = { [emptyString]: easeInPower, Quad: easeInPower(2), Cubic: easeInPower(3), Quart: easeInPower(4), Quint: easeInPower(5), Sine: (t) => 1 - cos(t * halfPI), Circ: (t) => 1 - sqrt(1 - t * t), Expo: (t) => t ? pow(2, 10 * t - 10) : 0, Bounce: (t) => {
        let pow2, b = 4;
        while (t < ((pow2 = pow(2, --b)) - 1) / 11) ;
        return 1 / pow(4, 3 - b) - 7.5625 * pow((pow2 * 3 - 2) / 22 - t, 2);
      }, Back: (overshoot = 1.70158) => (t) => (+overshoot + 1) * t * t * t - +overshoot * t * t, Elastic: (amplitude = 1, period = 0.3) => {
        const a = clamp(+amplitude, 1, 10);
        const p = clamp(+period, minValue, 2);
        const s = p / doublePI * asin(1 / a);
        const e = doublePI / p;
        return (t) => t === 0 || t === 1 ? t : -a * pow(2, -10 * (1 - t)) * sin((1 - t - s) * e);
      } };
      var easeTypes = { in: (easeIn) => (t) => easeIn(t), out: (easeIn) => (t) => 1 - easeIn(1 - t), inOut: (easeIn) => (t) => t < 0.5 ? easeIn(t * 2) / 2 : 1 - easeIn(t * -2 + 2) / 2, outIn: (easeIn) => (t) => t < 0.5 ? (1 - easeIn(1 - t * 2)) / 2 : (easeIn(t * 2 - 1) + 1) / 2 };
      var parseEaseString = (string, easesFunctions, easesLookups) => {
        if (easesLookups[string]) return easesLookups[string];
        if (string.indexOf("(") <= -1) {
          const hasParams = easeTypes[string] || string.includes("Back") || string.includes("Elastic");
          const parsedFn = hasParams ? easesFunctions[string]() : easesFunctions[string];
          return parsedFn ? easesLookups[string] = parsedFn : none;
        } else {
          const split = string.slice(0, -1).split("(");
          const parsedFn = easesFunctions[split[0]];
          return parsedFn ? easesLookups[string] = parsedFn(...split[1].split(",")) : none;
        }
      };
      var eases = (() => {
        const list = { linear, irregular, steps, cubicBezier };
        for (let type in easeTypes) {
          for (let name in easeInFunctions) {
            const easeIn = easeInFunctions[name];
            const easeType = easeTypes[type];
            list[type + name] = name === emptyString || name === "Back" || name === "Elastic" ? (a, b) => easeType(easeIn(a, b)) : easeType(easeIn);
          }
        }
        return list;
      })();
      var JSEasesLookups = { linear: none };
      var parseEasings = (ease) => isFnc(ease) ? ease : isStr(ease) ? parseEaseString(ease, eases, JSEasesLookups) : none;
      var propertyNamesCache = {};
      var sanitizePropertyName = (propertyName, target, tweenType) => {
        if (tweenType === tweenTypes.TRANSFORM) {
          const t = shortTransforms.get(propertyName);
          return t ? t : propertyName;
        } else if (tweenType === tweenTypes.CSS || tweenType === tweenTypes.ATTRIBUTE && (isSvg(target) && propertyName in target.style)) {
          const cachedPropertyName = propertyNamesCache[propertyName];
          if (cachedPropertyName) {
            return cachedPropertyName;
          } else {
            const lowerCaseName = propertyName ? toLowerCase(propertyName) : propertyName;
            propertyNamesCache[propertyName] = lowerCaseName;
            return lowerCaseName;
          }
        } else {
          return propertyName;
        }
      };
      var angleUnitsMap = { deg: 1, rad: 180 / PI, turn: 360 };
      var convertedValuesCache = {};
      var convertValueUnit = (el, decomposedValue, unit, force = false) => {
        const currentUnit = decomposedValue.u;
        const currentNumber = decomposedValue.n;
        if (decomposedValue.t === valueTypes.UNIT && currentUnit === unit) {
          return decomposedValue;
        }
        const cachedKey = currentNumber + currentUnit + unit;
        const cached = convertedValuesCache[cachedKey];
        if (!isUnd(cached) && !force) {
          decomposedValue.n = cached;
        } else {
          let convertedValue;
          if (currentUnit in angleUnitsMap) {
            convertedValue = currentNumber * angleUnitsMap[currentUnit] / angleUnitsMap[unit];
          } else {
            const baseline = 100;
            const tempEl = el.cloneNode();
            const parentNode = el.parentNode;
            const parentEl = parentNode && parentNode !== doc ? parentNode : doc.body;
            parentEl.appendChild(tempEl);
            const elStyle = tempEl.style;
            elStyle.width = baseline + currentUnit;
            const currentUnitWidth = tempEl.offsetWidth || baseline;
            elStyle.width = baseline + unit;
            const newUnitWidth = tempEl.offsetWidth || baseline;
            const factor = currentUnitWidth / newUnitWidth;
            parentEl.removeChild(tempEl);
            convertedValue = factor * currentNumber;
          }
          decomposedValue.n = convertedValue;
          convertedValuesCache[cachedKey] = convertedValue;
        }
        decomposedValue.t === valueTypes.UNIT;
        decomposedValue.u = unit;
        return decomposedValue;
      };
      var cleanInlineStyles = (renderable) => {
        if (renderable._hasChildren) {
          forEachChildren(renderable, cleanInlineStyles, true);
        } else {
          const animation = renderable;
          animation.pause();
          forEachChildren(animation, (tween) => {
            const tweenProperty = tween.property;
            const tweenTarget = tween.target;
            if (tweenTarget[isDomSymbol]) {
              const targetStyle = tweenTarget.style;
              const originalInlinedValue = animation._inlineStyles[tweenProperty];
              if (tween._tweenType === tweenTypes.TRANSFORM) {
                const cachedTransforms = tweenTarget[transformsSymbol];
                if (isUnd(originalInlinedValue) || originalInlinedValue === emptyString) {
                  delete cachedTransforms[tweenProperty];
                } else {
                  cachedTransforms[tweenProperty] = originalInlinedValue;
                }
                if (tween._renderTransforms) {
                  if (!Object.keys(cachedTransforms).length) {
                    targetStyle.removeProperty("transform");
                  } else {
                    let str = emptyString;
                    for (let key2 in cachedTransforms) {
                      str += transformsFragmentStrings[key2] + cachedTransforms[key2] + ") ";
                    }
                    targetStyle.transform = str;
                  }
                }
              } else {
                if (isUnd(originalInlinedValue) || originalInlinedValue === emptyString) {
                  targetStyle.removeProperty(tweenProperty);
                } else {
                  targetStyle[tweenProperty] = originalInlinedValue;
                }
              }
              if (animation._tail === tween) {
                animation.targets.forEach((t) => {
                  if (t.getAttribute && t.getAttribute("style") === emptyString) {
                    t.removeAttribute("style");
                  }
                });
              }
            }
          });
        }
        return renderable;
      };
      var fromTargetObject = createDecomposedValueTargetObject();
      var toTargetObject = createDecomposedValueTargetObject();
      var toFunctionStore = { func: null };
      var keyframesTargetArray = [null];
      var fastSetValuesArray = [null, null];
      var keyObjectTarget = { to: null };
      var tweenId = 0;
      var keyframes2;
      var key;
      var generateKeyframes = (keyframes3, parameters) => {
        const properties = {};
        if (isArr(keyframes3)) {
          const propertyNames = [].concat(...keyframes3.map((key2) => Object.keys(key2))).filter(isKey);
          for (let i = 0, l = propertyNames.length; i < l; i++) {
            const propName = propertyNames[i];
            const propArray = keyframes3.map((key2) => {
              const newKey = {};
              for (let p in key2) {
                const keyValue = key2[p];
                if (isKey(p)) {
                  if (p === propName) {
                    newKey.to = keyValue;
                  }
                } else {
                  newKey[p] = keyValue;
                }
              }
              return newKey;
            });
            properties[propName] = propArray;
          }
        } else {
          const totalDuration = setValue(parameters.duration, globals.defaults.duration);
          const keys = Object.keys(keyframes3).map((key2) => ({ o: parseFloat(key2) / 100, p: keyframes3[key2] })).sort((a, b) => a.o - b.o);
          keys.forEach((key2) => {
            const offset = key2.o;
            const prop = key2.p;
            for (let name in prop) {
              if (isKey(name)) {
                let propArray = properties[name];
                if (!propArray) propArray = properties[name] = [];
                const duration = offset * totalDuration;
                let length2 = propArray.length;
                let prevKey = propArray[length2 - 1];
                const keyObj = { to: prop[name] };
                let durProgress = 0;
                for (let i = 0; i < length2; i++) {
                  durProgress += propArray[i].duration;
                }
                if (length2 === 1) {
                  keyObj.from = prevKey.to;
                }
                if (prop.ease) {
                  keyObj.ease = prop.ease;
                }
                keyObj.duration = duration - (length2 ? durProgress : 0);
                propArray.push(keyObj);
              }
            }
            return key2;
          });
          for (let name in properties) {
            const propArray = properties[name];
            let prevEase;
            for (let i = 0, l = propArray.length; i < l; i++) {
              const prop = propArray[i];
              const currentEase = prop.ease;
              prop.ease = prevEase ? prevEase : void 0;
              prevEase = currentEase;
            }
            if (!propArray[0].duration) {
              propArray.shift();
            }
          }
        }
        return properties;
      };
      var JSAnimation = class extends Timer {
        constructor(targets, parameters, parent, parentPosition, fastSet = false, index = 0, length2 = 0) {
          super(parameters, parent, parentPosition);
          const parsedTargets = registerTargets(targets);
          const targetsLength = parsedTargets.length;
          const kfParams = parameters.keyframes;
          const params = kfParams ? mergeObjects(generateKeyframes(kfParams, parameters), parameters) : parameters;
          const { delay, duration, ease, playbackEase, modifier, composition, onRender } = params;
          const animDefaults = parent ? parent.defaults : globals.defaults;
          const animaPlaybackEase = setValue(playbackEase, animDefaults.playbackEase);
          const animEase = animaPlaybackEase ? parseEasings(animaPlaybackEase) : null;
          const hasSpring = !isUnd(ease) && !isUnd(ease.ease);
          const tEasing = hasSpring ? ease.ease : setValue(ease, animEase ? "linear" : animDefaults.ease);
          const tDuration = hasSpring ? ease.duration : setValue(duration, animDefaults.duration);
          const tDelay = setValue(delay, animDefaults.delay);
          const tModifier = modifier || animDefaults.modifier;
          const tComposition = isUnd(composition) && targetsLength >= K ? compositionTypes.none : !isUnd(composition) ? composition : animDefaults.composition;
          const animInlineStyles = {};
          const absoluteOffsetTime = this._offset + (parent ? parent._offset : 0);
          let iterationDuration = NaN;
          let iterationDelay = NaN;
          let animationAnimationLength = 0;
          let shouldTriggerRender = 0;
          for (let targetIndex = 0; targetIndex < targetsLength; targetIndex++) {
            const target = parsedTargets[targetIndex];
            const ti = index || targetIndex;
            const tl = length2 || targetsLength;
            let lastTransformGroupIndex = NaN;
            let lastTransformGroupLength = NaN;
            for (let p in params) {
              if (isKey(p)) {
                const tweenType = getTweenType(target, p);
                const propName = sanitizePropertyName(p, target, tweenType);
                let propValue = params[p];
                const isPropValueArray = isArr(propValue);
                if (fastSet && !isPropValueArray) {
                  fastSetValuesArray[0] = propValue;
                  fastSetValuesArray[1] = propValue;
                  propValue = fastSetValuesArray;
                }
                if (isPropValueArray) {
                  const arrayLength = propValue.length;
                  const isNotObjectValue = !isObj(propValue[0]);
                  if (arrayLength === 2 && isNotObjectValue) {
                    keyObjectTarget.to = propValue;
                    keyframesTargetArray[0] = keyObjectTarget;
                    keyframes2 = keyframesTargetArray;
                  } else if (arrayLength > 2 && isNotObjectValue) {
                    keyframes2 = [];
                    propValue.forEach((v, i) => {
                      if (!i) {
                        fastSetValuesArray[0] = v;
                      } else if (i === 1) {
                        fastSetValuesArray[1] = v;
                        keyframes2.push(fastSetValuesArray);
                      } else {
                        keyframes2.push(v);
                      }
                    });
                  } else {
                    keyframes2 = propValue;
                  }
                } else {
                  keyframesTargetArray[0] = propValue;
                  keyframes2 = keyframesTargetArray;
                }
                let siblings = null;
                let prevTween = null;
                let firstTweenChangeStartTime = NaN;
                let lastTweenChangeEndTime = 0;
                let tweenIndex = 0;
                for (let l = keyframes2.length; tweenIndex < l; tweenIndex++) {
                  const keyframe = keyframes2[tweenIndex];
                  if (isObj(keyframe)) {
                    key = keyframe;
                  } else {
                    keyObjectTarget.to = keyframe;
                    key = keyObjectTarget;
                  }
                  toFunctionStore.func = null;
                  const computedToValue = getFunctionValue(key.to, target, ti, tl, toFunctionStore);
                  let tweenToValue;
                  if (isObj(computedToValue) && !isUnd(computedToValue.to)) {
                    key = computedToValue;
                    tweenToValue = computedToValue.to;
                  } else {
                    tweenToValue = computedToValue;
                  }
                  const tweenFromValue = getFunctionValue(key.from, target, ti, tl);
                  const keyEasing = key.ease;
                  const hasSpring2 = !isUnd(keyEasing) && !isUnd(keyEasing.ease);
                  const tweenEasing = hasSpring2 ? keyEasing.ease : keyEasing || tEasing;
                  const tweenDuration = hasSpring2 ? keyEasing.duration : getFunctionValue(setValue(key.duration, l > 1 ? getFunctionValue(tDuration, target, ti, tl) / l : tDuration), target, ti, tl);
                  const tweenDelay = getFunctionValue(setValue(key.delay, !tweenIndex ? tDelay : 0), target, ti, tl);
                  const computedComposition = getFunctionValue(setValue(key.composition, tComposition), target, ti, tl);
                  const tweenComposition = isNum(computedComposition) ? computedComposition : compositionTypes[computedComposition];
                  const tweenModifier = key.modifier || tModifier;
                  const hasFromvalue = !isUnd(tweenFromValue);
                  const hasToValue = !isUnd(tweenToValue);
                  const isFromToArray = isArr(tweenToValue);
                  const isFromToValue = isFromToArray || hasFromvalue && hasToValue;
                  const tweenStartTime = prevTween ? lastTweenChangeEndTime + tweenDelay : tweenDelay;
                  const absoluteStartTime = absoluteOffsetTime + tweenStartTime;
                  if (!shouldTriggerRender && (hasFromvalue || isFromToArray)) shouldTriggerRender = 1;
                  let prevSibling = prevTween;
                  if (tweenComposition !== compositionTypes.none) {
                    if (!siblings) siblings = getTweenSiblings(target, propName);
                    let nextSibling = siblings._head;
                    while (nextSibling && !nextSibling._isOverridden && nextSibling._absoluteStartTime <= absoluteStartTime) {
                      prevSibling = nextSibling;
                      nextSibling = nextSibling._nextRep;
                      if (nextSibling && nextSibling._absoluteStartTime >= absoluteStartTime) {
                        while (nextSibling) {
                          overrideTween(nextSibling);
                          nextSibling = nextSibling._nextRep;
                        }
                      }
                    }
                  }
                  if (isFromToValue) {
                    decomposeRawValue(isFromToArray ? getFunctionValue(tweenToValue[0], target, ti, tl) : tweenFromValue, fromTargetObject);
                    decomposeRawValue(isFromToArray ? getFunctionValue(tweenToValue[1], target, ti, tl, toFunctionStore) : tweenToValue, toTargetObject);
                    if (fromTargetObject.t === valueTypes.NUMBER) {
                      if (prevSibling) {
                        if (prevSibling._valueType === valueTypes.UNIT) {
                          fromTargetObject.t = valueTypes.UNIT;
                          fromTargetObject.u = prevSibling._unit;
                        }
                      } else {
                        decomposeRawValue(getOriginalAnimatableValue(target, propName, tweenType, animInlineStyles), decomposedOriginalValue);
                        if (decomposedOriginalValue.t === valueTypes.UNIT) {
                          fromTargetObject.t = valueTypes.UNIT;
                          fromTargetObject.u = decomposedOriginalValue.u;
                        }
                      }
                    }
                  } else {
                    if (hasToValue) {
                      decomposeRawValue(tweenToValue, toTargetObject);
                    } else {
                      if (prevTween) {
                        decomposeTweenValue(prevTween, toTargetObject);
                      } else {
                        decomposeRawValue(parent && prevSibling && prevSibling.parent.parent === parent ? prevSibling._value : getOriginalAnimatableValue(target, propName, tweenType, animInlineStyles), toTargetObject);
                      }
                    }
                    if (hasFromvalue) {
                      decomposeRawValue(tweenFromValue, fromTargetObject);
                    } else {
                      if (prevTween) {
                        decomposeTweenValue(prevTween, fromTargetObject);
                      } else {
                        decomposeRawValue(parent && prevSibling && prevSibling.parent.parent === parent ? prevSibling._value : getOriginalAnimatableValue(target, propName, tweenType, animInlineStyles), fromTargetObject);
                      }
                    }
                  }
                  if (fromTargetObject.o) {
                    fromTargetObject.n = getRelativeValue(!prevSibling ? decomposeRawValue(getOriginalAnimatableValue(target, propName, tweenType, animInlineStyles), decomposedOriginalValue).n : prevSibling._toNumber, fromTargetObject.n, fromTargetObject.o);
                  }
                  if (toTargetObject.o) {
                    toTargetObject.n = getRelativeValue(fromTargetObject.n, toTargetObject.n, toTargetObject.o);
                  }
                  if (fromTargetObject.t !== toTargetObject.t) {
                    if (fromTargetObject.t === valueTypes.COMPLEX || toTargetObject.t === valueTypes.COMPLEX) {
                      const complexValue = fromTargetObject.t === valueTypes.COMPLEX ? fromTargetObject : toTargetObject;
                      const notComplexValue = fromTargetObject.t === valueTypes.COMPLEX ? toTargetObject : fromTargetObject;
                      notComplexValue.t = valueTypes.COMPLEX;
                      notComplexValue.s = cloneArray(complexValue.s);
                      notComplexValue.d = complexValue.d.map(() => notComplexValue.n);
                    } else if (fromTargetObject.t === valueTypes.UNIT || toTargetObject.t === valueTypes.UNIT) {
                      const unitValue = fromTargetObject.t === valueTypes.UNIT ? fromTargetObject : toTargetObject;
                      const notUnitValue = fromTargetObject.t === valueTypes.UNIT ? toTargetObject : fromTargetObject;
                      notUnitValue.t = valueTypes.UNIT;
                      notUnitValue.u = unitValue.u;
                    } else if (fromTargetObject.t === valueTypes.COLOR || toTargetObject.t === valueTypes.COLOR) {
                      const colorValue = fromTargetObject.t === valueTypes.COLOR ? fromTargetObject : toTargetObject;
                      const notColorValue = fromTargetObject.t === valueTypes.COLOR ? toTargetObject : fromTargetObject;
                      notColorValue.t = valueTypes.COLOR;
                      notColorValue.s = colorValue.s;
                      notColorValue.d = [0, 0, 0, 1];
                    }
                  }
                  if (fromTargetObject.u !== toTargetObject.u) {
                    let valueToConvert = toTargetObject.u ? fromTargetObject : toTargetObject;
                    valueToConvert = convertValueUnit(target, valueToConvert, toTargetObject.u ? toTargetObject.u : fromTargetObject.u, false);
                  }
                  if (toTargetObject.d && fromTargetObject.d && toTargetObject.d.length !== fromTargetObject.d.length) {
                    const longestValue = fromTargetObject.d.length > toTargetObject.d.length ? fromTargetObject : toTargetObject;
                    const shortestValue = longestValue === fromTargetObject ? toTargetObject : fromTargetObject;
                    shortestValue.d = longestValue.d.map((_, i) => isUnd(shortestValue.d[i]) ? 0 : shortestValue.d[i]);
                    shortestValue.s = cloneArray(longestValue.s);
                  }
                  const tweenUpdateDuration = round(+tweenDuration || minValue, 12);
                  const tween = { parent: this, id: tweenId++, property: propName, target, _value: null, _func: toFunctionStore.func, _ease: parseEasings(tweenEasing), _fromNumbers: cloneArray(fromTargetObject.d), _toNumbers: cloneArray(toTargetObject.d), _strings: cloneArray(toTargetObject.s), _fromNumber: fromTargetObject.n, _toNumber: toTargetObject.n, _numbers: cloneArray(fromTargetObject.d), _number: fromTargetObject.n, _unit: toTargetObject.u, _modifier: tweenModifier, _currentTime: 0, _startTime: tweenStartTime, _delay: +tweenDelay, _updateDuration: tweenUpdateDuration, _changeDuration: tweenUpdateDuration, _absoluteStartTime: absoluteStartTime, _tweenType: tweenType, _valueType: toTargetObject.t, _composition: tweenComposition, _isOverlapped: 0, _isOverridden: 0, _renderTransforms: 0, _prevRep: null, _nextRep: null, _prevAdd: null, _nextAdd: null, _prev: null, _next: null };
                  if (tweenComposition !== compositionTypes.none) {
                    composeTween(tween, siblings);
                  }
                  if (isNaN(firstTweenChangeStartTime)) {
                    firstTweenChangeStartTime = tween._startTime;
                  }
                  lastTweenChangeEndTime = round(tweenStartTime + tweenUpdateDuration, 12);
                  prevTween = tween;
                  animationAnimationLength++;
                  addChild(this, tween);
                }
                if (isNaN(iterationDelay) || firstTweenChangeStartTime < iterationDelay) {
                  iterationDelay = firstTweenChangeStartTime;
                }
                if (isNaN(iterationDuration) || lastTweenChangeEndTime > iterationDuration) {
                  iterationDuration = lastTweenChangeEndTime;
                }
                if (tweenType === tweenTypes.TRANSFORM) {
                  lastTransformGroupIndex = animationAnimationLength - tweenIndex;
                  lastTransformGroupLength = animationAnimationLength;
                }
              }
            }
            if (!isNaN(lastTransformGroupIndex)) {
              let i = 0;
              forEachChildren(this, (tween) => {
                if (i >= lastTransformGroupIndex && i < lastTransformGroupLength) {
                  tween._renderTransforms = 1;
                  if (tween._composition === compositionTypes.blend) {
                    forEachChildren(additive.animation, (additiveTween) => {
                      if (additiveTween.id === tween.id) {
                        additiveTween._renderTransforms = 1;
                      }
                    });
                  }
                }
                i++;
              });
            }
          }
          if (!targetsLength) {
            console.warn(`No target found. Make sure the element you're trying to animate is accessible before creating your animation.`);
          }
          if (iterationDelay) {
            forEachChildren(this, (tween) => {
              if (!(tween._startTime - tween._delay)) {
                tween._delay -= iterationDelay;
              }
              tween._startTime -= iterationDelay;
            });
            iterationDuration -= iterationDelay;
          } else {
            iterationDelay = 0;
          }
          if (!iterationDuration) {
            iterationDuration = minValue;
            this.iterationCount = 0;
          }
          this.targets = parsedTargets;
          this.duration = iterationDuration === minValue ? minValue : clampInfinity((iterationDuration + this._loopDelay) * this.iterationCount - this._loopDelay) || minValue;
          this.onRender = onRender || animDefaults.onRender;
          this._ease = animEase;
          this._delay = iterationDelay;
          this.iterationDuration = iterationDuration;
          this._inlineStyles = animInlineStyles;
          if (!this._autoplay && shouldTriggerRender) this.onRender(this);
        }
        stretch(newDuration) {
          const currentDuration = this.duration;
          if (currentDuration === normalizeTime(newDuration)) return this;
          const timeScale = newDuration / currentDuration;
          forEachChildren(this, (tween) => {
            tween._updateDuration = normalizeTime(tween._updateDuration * timeScale);
            tween._changeDuration = normalizeTime(tween._changeDuration * timeScale);
            tween._currentTime *= timeScale;
            tween._startTime *= timeScale;
            tween._absoluteStartTime *= timeScale;
          });
          return super.stretch(newDuration);
        }
        refresh() {
          forEachChildren(this, (tween) => {
            const ogValue = getOriginalAnimatableValue(tween.target, tween.property, tween._tweenType);
            decomposeRawValue(ogValue, decomposedOriginalValue);
            tween._fromNumbers = cloneArray(decomposedOriginalValue.d);
            tween._fromNumber = decomposedOriginalValue.n;
            if (tween._func) {
              decomposeRawValue(tween._func(), toTargetObject);
              tween._toNumbers = cloneArray(toTargetObject.d);
              tween._strings = cloneArray(toTargetObject.s);
              tween._toNumber = toTargetObject.n;
            }
          });
          return this;
        }
        revert() {
          super.revert();
          return cleanInlineStyles(this);
        }
        then(callback) {
          return super.then(callback);
        }
      };
      var animate = (targets, parameters) => new JSAnimation(targets, parameters, null, 0, false).init();
      var easingToLinear = (fn, samples = 100) => {
        const points = [];
        for (let i = 0; i <= samples; i++) points.push(fn(i / samples));
        return `linear(${points.join(", ")})`;
      };
      var WAAPIEasesLookups = { in: "ease-in", out: "ease-out", inOut: "ease-in-out" };
      var WAAPIeases = (() => {
        const list = {};
        for (let type in easeTypes) list[type] = (a) => easeTypes[type](easeInPower(a));
        return list;
      })();
      var parseWAAPIEasing = (ease) => {
        let parsedEase = WAAPIEasesLookups[ease];
        if (parsedEase) return parsedEase;
        parsedEase = "linear";
        if (isStr(ease)) {
          if (stringStartsWith(ease, "linear") || stringStartsWith(ease, "cubic-") || stringStartsWith(ease, "steps") || stringStartsWith(ease, "ease")) {
            parsedEase = ease;
          } else if (stringStartsWith(ease, "cubicB")) {
            parsedEase = toLowerCase(ease);
          } else {
            const parsed = parseEaseString(ease, WAAPIeases, WAAPIEasesLookups);
            if (isFnc(parsed)) parsedEase = parsed === none ? "linear" : easingToLinear(parsed);
          }
          WAAPIEasesLookups[ease] = parsedEase;
        } else if (isFnc(ease)) {
          const easing = easingToLinear(ease);
          if (easing) parsedEase = easing;
        } else if (ease.ease) {
          parsedEase = easingToLinear(ease.ease);
        }
        return parsedEase;
      };
      var transformsShorthands = ["x", "y", "z"];
      var commonDefaultPXProperties = ["perspective", "width", "height", "margin", "padding", "top", "right", "bottom", "left", "borderWidth", "fontSize", "borderRadius", ...transformsShorthands];
      var validIndividualTransforms = [...transformsShorthands, ...validTransforms.filter((t) => ["X", "Y", "Z"].some((axis) => t.endsWith(axis)))];
      var transformsPropertiesRegistered = isBrowser2 && (isUnd(CSS) || !Object.hasOwnProperty.call(CSS, "registerProperty"));
      var registerTransformsProperties = () => {
        if (transformsPropertiesRegistered) return;
        validTransforms.forEach((t) => {
          const isSkew = stringStartsWith(t, "skew");
          const isScale = stringStartsWith(t, "scale");
          const isRotate = stringStartsWith(t, "rotate");
          const isTranslate = stringStartsWith(t, "translate");
          const isAngle = isRotate || isSkew;
          const syntax = isAngle ? "<angle>" : isScale ? "<number>" : isTranslate ? "<length-percentage>" : "*";
          try {
            CSS.registerProperty({ name: "--" + t, syntax, inherits: false, initialValue: isTranslate ? "0px" : isAngle ? "0deg" : isScale ? "1" : "0" });
          } catch {
          }
        });
        transformsPropertiesRegistered = true;
      };
      var WAAPIAnimationsLookups = { _head: null, _tail: null };
      var removeWAAPIAnimation = ($el, property, parent) => {
        let nextLookup = WAAPIAnimationsLookups._head;
        while (nextLookup) {
          const next2 = nextLookup._next;
          const matchTarget = nextLookup.$el === $el;
          const matchProperty = !property || nextLookup.property === property;
          const matchParent = !parent || nextLookup.parent === parent;
          if (matchTarget && matchProperty && matchParent) {
            const anim = nextLookup.animation;
            try {
              anim.commitStyles();
            } catch {
            }
            anim.cancel();
            removeChild(WAAPIAnimationsLookups, nextLookup);
            const lookupParent = nextLookup.parent;
            if (lookupParent) {
              lookupParent._completed++;
              if (lookupParent.animations.length === lookupParent._completed) {
                lookupParent.completed = true;
                if (!lookupParent.muteCallbacks) {
                  lookupParent.paused = true;
                  lookupParent.onComplete(lookupParent);
                  lookupParent._resolve(lookupParent);
                }
              }
            }
          }
          nextLookup = next2;
        }
      };
      var addWAAPIAnimation = (parent, $el, property, keyframes3, params) => {
        const animation = $el.animate(keyframes3, params);
        const animTotalDuration = params.delay + +params.duration * params.iterations;
        animation.playbackRate = parent._speed;
        if (parent.paused) animation.pause();
        if (parent.duration < animTotalDuration) {
          parent.duration = animTotalDuration;
          parent.controlAnimation = animation;
        }
        parent.animations.push(animation);
        removeWAAPIAnimation($el, property);
        addChild(WAAPIAnimationsLookups, { parent, animation, $el, property, _next: null, _prev: null });
        const handleRemove = () => {
          removeWAAPIAnimation($el, property, parent);
        };
        animation.onremove = handleRemove;
        animation.onfinish = handleRemove;
        return animation;
      };
      var normalizeTweenValue = (propName, value, $el, i, targetsLength) => {
        let v = getFunctionValue(value, $el, i, targetsLength);
        if (!isNum(v)) return v;
        if (commonDefaultPXProperties.includes(propName) || stringStartsWith(propName, "translate")) return `${v}px`;
        if (stringStartsWith(propName, "rotate") || stringStartsWith(propName, "skew")) return `${v}deg`;
        return `${v}`;
      };
      var parseIndividualTweenValue = ($el, propName, from2, to, i, targetsLength) => {
        let tweenValue = "0";
        const computedTo = !isUnd(to) ? normalizeTweenValue(propName, to, $el, i, targetsLength) : getComputedStyle($el)[propName];
        if (!isUnd(from2)) {
          const computedFrom = normalizeTweenValue(propName, from2, $el, i, targetsLength);
          tweenValue = [computedFrom, computedTo];
        } else {
          tweenValue = isArr(to) ? to.map((v) => normalizeTweenValue(propName, v, $el, i, targetsLength)) : computedTo;
        }
        return tweenValue;
      };
      var WAAPIAnimation = class {
        constructor(targets, params) {
          if (globals.scope) globals.scope.revertibles.push(this);
          registerTransformsProperties();
          const parsedTargets = registerTargets(targets);
          const targetsLength = parsedTargets.length;
          if (!targetsLength) {
            console.warn(`No target found. Make sure the element you're trying to animate is accessible before creating your animation.`);
          }
          const ease = setValue(params.ease, parseWAAPIEasing(globals.defaults.ease));
          const spring = ease.ease && ease;
          const autoplay = setValue(params.autoplay, globals.defaults.autoplay);
          const scroll = autoplay && autoplay.link ? autoplay : false;
          const alternate = params.alternate && params.alternate === true;
          const reversed = params.reversed && params.reversed === true;
          const loop = setValue(params.loop, globals.defaults.loop);
          const iterations = loop === true || loop === Infinity ? Infinity : isNum(loop) ? loop + 1 : 1;
          const direction = alternate ? reversed ? "alternate-reverse" : "alternate" : reversed ? "reverse" : "normal";
          const fill = "forwards";
          const easing = parseWAAPIEasing(ease);
          const timeScale = globals.timeScale === 1 ? 1 : K;
          this.targets = parsedTargets;
          this.animations = [];
          this.controlAnimation = null;
          this.onComplete = params.onComplete || noop;
          this.duration = 0;
          this.muteCallbacks = false;
          this.completed = false;
          this.paused = !autoplay || scroll !== false;
          this.reversed = reversed;
          this.autoplay = autoplay;
          this._speed = setValue(params.playbackRate, globals.defaults.playbackRate);
          this._resolve = noop;
          this._completed = 0;
          this._inlineStyles = parsedTargets.map(($el) => $el.getAttribute("style"));
          parsedTargets.forEach(($el, i) => {
            const cachedTransforms = $el[transformsSymbol];
            const hasIndividualTransforms = validIndividualTransforms.some((t) => params.hasOwnProperty(t));
            const duration = (spring ? spring.duration : getFunctionValue(setValue(params.duration, globals.defaults.duration), $el, i, targetsLength)) * timeScale;
            const delay = getFunctionValue(setValue(params.delay, globals.defaults.delay), $el, i, targetsLength) * timeScale;
            const composite = setValue(params.composition, "replace");
            for (let name in params) {
              if (!isKey(name)) continue;
              const keyframes3 = {};
              const tweenParams = { iterations, direction, fill, easing, duration, delay, composite };
              const propertyValue = params[name];
              const individualTransformProperty = hasIndividualTransforms ? validTransforms.includes(name) ? name : shortTransforms.get(name) : false;
              let parsedPropertyValue;
              if (isObj(propertyValue)) {
                const tweenOptions = propertyValue;
                const tweenOptionsEase = setValue(tweenOptions.ease, ease);
                const tweenOptionsSpring = tweenOptionsEase.ease && tweenOptionsEase;
                const to = tweenOptions.to;
                const from2 = tweenOptions.from;
                tweenParams.duration = (tweenOptionsSpring ? tweenOptionsSpring.duration : getFunctionValue(setValue(tweenOptions.duration, duration), $el, i, targetsLength)) * timeScale;
                tweenParams.delay = getFunctionValue(setValue(tweenOptions.delay, delay), $el, i, targetsLength) * timeScale;
                tweenParams.composite = setValue(tweenOptions.composition, composite);
                tweenParams.easing = parseWAAPIEasing(tweenOptionsEase);
                parsedPropertyValue = parseIndividualTweenValue($el, name, from2, to, i, targetsLength);
                if (individualTransformProperty) {
                  keyframes3[`--${individualTransformProperty}`] = parsedPropertyValue;
                  cachedTransforms[individualTransformProperty] = parsedPropertyValue;
                } else {
                  keyframes3[name] = parseIndividualTweenValue($el, name, from2, to, i, targetsLength);
                }
                addWAAPIAnimation(this, $el, name, keyframes3, tweenParams);
                if (!isUnd(from2)) {
                  if (!individualTransformProperty) {
                    $el.style[name] = keyframes3[name][0];
                  } else {
                    const key2 = `--${individualTransformProperty}`;
                    $el.style.setProperty(key2, keyframes3[key2][0]);
                  }
                }
              } else {
                parsedPropertyValue = isArr(propertyValue) ? propertyValue.map((v) => normalizeTweenValue(name, v, $el, i, targetsLength)) : normalizeTweenValue(name, propertyValue, $el, i, targetsLength);
                if (individualTransformProperty) {
                  keyframes3[`--${individualTransformProperty}`] = parsedPropertyValue;
                  cachedTransforms[individualTransformProperty] = parsedPropertyValue;
                } else {
                  keyframes3[name] = parsedPropertyValue;
                }
                addWAAPIAnimation(this, $el, name, keyframes3, tweenParams);
              }
            }
            if (hasIndividualTransforms) {
              let transforms = emptyString;
              for (let t in cachedTransforms) {
                transforms += `${transformsFragmentStrings[t]}var(--${t})) `;
              }
              $el.style.transform = transforms;
            }
          });
          if (scroll) {
            this.autoplay.link(this);
          }
        }
        forEach(callback) {
          const cb = isStr(callback) ? (a) => a[callback]() : callback;
          this.animations.forEach(cb);
          return this;
        }
        get speed() {
          return this._speed;
        }
        set speed(speed) {
          this._speed = +speed;
          this.forEach((anim) => anim.playbackRate = speed);
        }
        get currentTime() {
          const controlAnimation = this.controlAnimation;
          const timeScale = globals.timeScale;
          return this.completed ? this.duration : controlAnimation ? +controlAnimation.currentTime * (timeScale === 1 ? 1 : timeScale) : 0;
        }
        set currentTime(time) {
          const t = time * (globals.timeScale === 1 ? 1 : K);
          this.forEach((anim) => {
            if (t >= this.duration) anim.play();
            anim.currentTime = t;
          });
        }
        get progress() {
          return this.currentTime / this.duration;
        }
        set progress(progress) {
          this.forEach((anim) => anim.currentTime = progress * this.duration || 0);
        }
        resume() {
          if (!this.paused) return this;
          this.paused = false;
          return this.forEach("play");
        }
        pause() {
          if (this.paused) return this;
          this.paused = true;
          return this.forEach("pause");
        }
        alternate() {
          this.reversed = !this.reversed;
          this.forEach("reverse");
          if (this.paused) this.forEach("pause");
          return this;
        }
        play() {
          if (this.reversed) this.alternate();
          return this.resume();
        }
        reverse() {
          if (!this.reversed) this.alternate();
          return this.resume();
        }
        seek(time, muteCallbacks = false) {
          if (muteCallbacks) this.muteCallbacks = true;
          if (time < this.duration) this.completed = false;
          this.currentTime = time;
          this.muteCallbacks = false;
          if (this.paused) this.pause();
          return this;
        }
        restart() {
          this.completed = false;
          return this.seek(0, true).resume();
        }
        commitStyles() {
          return this.forEach("commitStyles");
        }
        complete() {
          return this.seek(this.duration);
        }
        cancel() {
          this.forEach("cancel");
          return this.pause();
        }
        revert() {
          this.cancel();
          this.targets.forEach(($el, i) => $el.setAttribute("style", this._inlineStyles[i]));
          return this;
        }
        then(callback = noop) {
          const then = this.then;
          const onResolve = () => {
            this.then = null;
            callback(this);
            this.then = then;
            this._resolve = noop;
          };
          return new Promise((r) => {
            this._resolve = () => r(onResolve());
            if (this.completed) this._resolve();
            return this;
          });
        }
      };
      var waapi = { animate: (targets, params) => new WAAPIAnimation(targets, params), convertEase: easingToLinear };
      var sync = (callback = noop) => new Timer({ duration: 1 * globals.timeScale, onComplete: callback }, null, 0).resume();
      function getTargetValue(targetSelector, propName, unit) {
        const targets = registerTargets(targetSelector);
        if (!targets.length) return;
        const [target] = targets;
        const tweenType = getTweenType(target, propName);
        const normalizePropName = sanitizePropertyName(propName, target, tweenType);
        let originalValue = getOriginalAnimatableValue(target, normalizePropName);
        if (isUnd(unit)) {
          return originalValue;
        } else {
          decomposeRawValue(originalValue, decomposedOriginalValue);
          if (decomposedOriginalValue.t === valueTypes.NUMBER || decomposedOriginalValue.t === valueTypes.UNIT) {
            if (unit === false) {
              return decomposedOriginalValue.n;
            } else {
              const convertedValue = convertValueUnit(target, decomposedOriginalValue, unit, false);
              return `${round(convertedValue.n, globals.precision)}${convertedValue.u}`;
            }
          }
        }
      }
      var setTargetValues = (targets, parameters) => {
        if (isUnd(parameters)) return;
        parameters.duration = minValue;
        parameters.composition = setValue(parameters.composition, compositionTypes.none);
        return new JSAnimation(targets, parameters, null, 0, true).resume();
      };
      var removeTargetsFromAnimation = (targetsArray, animation, propertyName) => {
        let tweensMatchesTargets = false;
        forEachChildren(animation, (tween) => {
          const tweenTarget = tween.target;
          if (targetsArray.includes(tweenTarget)) {
            const tweenName = tween.property;
            const tweenType = tween._tweenType;
            const normalizePropName = sanitizePropertyName(propertyName, tweenTarget, tweenType);
            if (!normalizePropName || normalizePropName && normalizePropName === tweenName) {
              if (tween.parent._tail === tween && tween._tweenType === tweenTypes.TRANSFORM && tween._prev && tween._prev._tweenType === tweenTypes.TRANSFORM) {
                tween._prev._renderTransforms = 1;
              }
              removeChild(animation, tween);
              removeTweenSliblings(tween);
              tweensMatchesTargets = true;
            }
          }
        }, true);
        return tweensMatchesTargets;
      };
      var remove = (targets, renderable, propertyName) => {
        const targetsArray = parseTargets(targets);
        const parent = renderable ? renderable : engine;
        const waapiAnimation = renderable && renderable.controlAnimation && renderable;
        for (let i = 0, l = targetsArray.length; i < l; i++) {
          const $el = targetsArray[i];
          removeWAAPIAnimation($el, propertyName, waapiAnimation);
        }
        let removeMatches;
        if (parent._hasChildren) {
          let iterationDuration = 0;
          forEachChildren(parent, (child) => {
            if (!child._hasChildren) {
              removeMatches = removeTargetsFromAnimation(targetsArray, child, propertyName);
              if (removeMatches && !child._head) {
                child.cancel();
                removeChild(parent, child);
              } else {
                const childTLOffset = child._offset + child._delay;
                const childDur = childTLOffset + child.duration;
                if (childDur > iterationDuration) {
                  iterationDuration = childDur;
                }
              }
            }
            if (child._head) {
              remove(targets, child, propertyName);
            } else {
              child._hasChildren = false;
            }
          }, true);
          if (!isUnd(parent.iterationDuration)) {
            parent.iterationDuration = iterationDuration;
          }
        } else {
          removeMatches = removeTargetsFromAnimation(targetsArray, parent, propertyName);
        }
        if (removeMatches && !parent._head) {
          parent._hasChildren = false;
          if (parent.cancel) parent.cancel();
        }
        return targetsArray;
      };
      var random = (min, max2, decimalLength) => {
        const m8 = 10 ** (decimalLength || 0);
        return floor((Math.random() * (max2 - min + 1 / m8) + min) * m8) / m8;
      };
      var randomPick = (items) => items[random(0, items.length - 1)];
      var shuffle = (items) => {
        let m8 = items.length, t, i;
        while (m8) {
          i = random(0, --m8);
          t = items[m8];
          items[m8] = items[i];
          items[i] = t;
        }
        return items;
      };
      var roundPad = (v, decimalLength) => (+v).toFixed(decimalLength);
      var padStart = (v, totalLength, padString) => `${v}`.padStart(totalLength, padString);
      var padEnd = (v, totalLength, padString) => `${v}`.padEnd(totalLength, padString);
      var wrap = (v, min, max2) => ((v - min) % (max2 - min) + (max2 - min)) % (max2 - min) + min;
      var mapRange = (value, inLow, inHigh, outLow, outHigh) => outLow + (value - inLow) / (inHigh - inLow) * (outHigh - outLow);
      var degToRad = (degrees) => degrees * PI / 180;
      var radToDeg = (radians) => radians * 180 / PI;
      var lerp = (start, end, amount, renderable) => {
        let dt = K / globals.defaults.frameRate;
        if (renderable !== false) {
          const ticker = renderable || engine._hasChildren && engine;
          if (ticker && ticker.deltaTime) {
            dt = ticker.deltaTime;
          }
        }
        const t = 1 - Math.exp(-amount * dt * 0.1);
        return !amount ? start : amount === 1 ? end : (1 - t) * start + t * end;
      };
      var curry = (fn, last = 0) => (...args) => last ? (v) => fn(...args, v) : (v) => fn(v, ...args);
      var chain = (fn) => (...args) => {
        const result = fn(...args);
        return new Proxy(noop, { apply: (_, __, [v]) => result(v), get: (_, prop) => chain((...nextArgs) => {
          const nextResult = utils[prop](...nextArgs);
          return (v) => nextResult(result(v));
        }) });
      };
      var makeChainable = (fn, right = 0) => (...args) => (args.length < fn.length ? chain(curry(fn, right)) : fn)(...args);
      var utils = { $: registerTargets, get: getTargetValue, set: setTargetValues, remove, cleanInlineStyles, random, randomPick, shuffle, lerp, sync, clamp: makeChainable(clamp), round: makeChainable(round), snap: makeChainable(snap), wrap: makeChainable(wrap), interpolate: makeChainable(interpolate, 1), mapRange: makeChainable(mapRange), roundPad: makeChainable(roundPad), padStart: makeChainable(padStart), padEnd: makeChainable(padEnd), degToRad: makeChainable(degToRad), radToDeg: makeChainable(radToDeg) };
      var getPrevChildOffset = (timeline, timePosition) => {
        if (stringStartsWith(timePosition, "<")) {
          const goToPrevAnimationOffset = timePosition[1] === "<";
          const prevAnimation = timeline._tail;
          const prevOffset = prevAnimation ? prevAnimation._offset + prevAnimation._delay : 0;
          return goToPrevAnimationOffset ? prevOffset : prevOffset + prevAnimation.duration;
        }
      };
      var parseTimelinePosition = (timeline, timePosition) => {
        let tlDuration = timeline.iterationDuration;
        if (tlDuration === minValue) tlDuration = 0;
        if (isUnd(timePosition)) return tlDuration;
        if (isNum(+timePosition)) return +timePosition;
        const timePosStr = timePosition;
        const tlLabels = timeline ? timeline.labels : null;
        const hasLabels = !isNil(tlLabels);
        const prevOffset = getPrevChildOffset(timeline, timePosStr);
        const hasSibling = !isUnd(prevOffset);
        const matchedRelativeOperator = relativeValuesExecRgx.exec(timePosStr);
        if (matchedRelativeOperator) {
          const fullOperator = matchedRelativeOperator[0];
          const split = timePosStr.split(fullOperator);
          const labelOffset = hasLabels && split[0] ? tlLabels[split[0]] : tlDuration;
          const parsedOffset = hasSibling ? prevOffset : hasLabels ? labelOffset : tlDuration;
          const parsedNumericalOffset = +split[1];
          return getRelativeValue(parsedOffset, parsedNumericalOffset, fullOperator[0]);
        } else {
          return hasSibling ? prevOffset : hasLabels ? !isUnd(tlLabels[timePosStr]) ? tlLabels[timePosStr] : tlDuration : tlDuration;
        }
      };
      function getTimelineTotalDuration(tl) {
        return clampInfinity((tl.iterationDuration + tl._loopDelay) * tl.iterationCount - tl._loopDelay) || minValue;
      }
      function addTlChild(childParams, tl, timePosition, targets, index, length2) {
        const isSetter = isNum(childParams.duration) && childParams.duration <= minValue;
        const adjustedPosition = isSetter ? timePosition - minValue : timePosition;
        tick(tl, adjustedPosition, 1, 1, tickModes.AUTO);
        const tlChild = targets ? new JSAnimation(targets, childParams, tl, adjustedPosition, false, index, length2) : new Timer(childParams, tl, adjustedPosition);
        tlChild.init(1);
        addChild(tl, tlChild);
        forEachChildren(tl, (child) => {
          const childTLOffset = child._offset + child._delay;
          const childDur = childTLOffset + child.duration;
          if (childDur > tl.iterationDuration) tl.iterationDuration = childDur;
        });
        tl.duration = getTimelineTotalDuration(tl);
        return tl;
      }
      var Timeline = class extends Timer {
        constructor(parameters = {}) {
          super(parameters, null, 0);
          this.duration = 0;
          this.labels = {};
          const defaultsParams = parameters.defaults;
          const globalDefaults = globals.defaults;
          this.defaults = defaultsParams ? mergeObjects(defaultsParams, globalDefaults) : globalDefaults;
          this.onRender = parameters.onRender || globalDefaults.onRender;
          const tlPlaybackEase = setValue(parameters.playbackEase, globalDefaults.playbackEase);
          this._ease = tlPlaybackEase ? parseEasings(tlPlaybackEase) : null;
          this.iterationDuration = 0;
        }
        add(a1, a2, a3) {
          const isAnim = isObj(a2);
          const isTimer = isObj(a1);
          if (isAnim || isTimer) {
            this._hasChildren = true;
            if (isAnim) {
              const childParams = a2;
              if (isFnc(a3)) {
                const staggeredPosition = a3;
                const parsedTargetsArray = parseTargets(a1);
                const tlDuration = this.duration;
                const tlIterationDuration = this.iterationDuration;
                const id = childParams.id;
                let i = 0;
                const parsedLength = parsedTargetsArray.length;
                parsedTargetsArray.forEach((target) => {
                  const staggeredChildParams = { ...childParams };
                  this.duration = tlDuration;
                  this.iterationDuration = tlIterationDuration;
                  if (!isUnd(id)) staggeredChildParams.id = id + "-" + i;
                  addTlChild(staggeredChildParams, this, staggeredPosition(target, i, parsedLength, this), target, i, parsedLength);
                  i++;
                });
              } else {
                addTlChild(childParams, this, parseTimelinePosition(this, a3), a1);
              }
            } else {
              addTlChild(a1, this, parseTimelinePosition(this, a2));
            }
            return this.init(1);
          }
        }
        sync(synced, position2) {
          if (isUnd(synced) || synced && isUnd(synced.pause)) return this;
          synced.pause();
          const duration = +(synced.effect ? synced.effect.getTiming().duration : synced.duration);
          return this.add(synced, { currentTime: [0, duration], duration, ease: "linear" }, position2);
        }
        set(targets, parameters, position2) {
          if (isUnd(parameters)) return this;
          parameters.duration = minValue;
          parameters.composition = compositionTypes.replace;
          return this.add(targets, parameters, position2);
        }
        call(callback, position2) {
          if (isUnd(callback) || callback && !isFnc(callback)) return this;
          return this.add({ duration: 0, onComplete: () => callback(this) }, position2);
        }
        label(labelName, position2) {
          if (isUnd(labelName) || labelName && !isStr(labelName)) return this;
          this.labels[labelName] = parseTimelinePosition(this, position2);
          return this;
        }
        remove(targets, propertyName) {
          remove(targets, this, propertyName);
          return this;
        }
        stretch(newDuration) {
          const currentDuration = this.duration;
          if (currentDuration === normalizeTime(newDuration)) return this;
          const timeScale = newDuration / currentDuration;
          const labels = this.labels;
          forEachChildren(this, (child) => child.stretch(child.duration * timeScale));
          for (let labelName in labels) labels[labelName] *= timeScale;
          return super.stretch(newDuration);
        }
        refresh() {
          forEachChildren(this, (child) => {
            if (child.refresh) child.refresh();
          });
          return this;
        }
        revert() {
          super.revert();
          forEachChildren(this, (child) => child.revert, true);
          return cleanInlineStyles(this);
        }
        then(callback) {
          return super.then(callback);
        }
      };
      var createTimeline = (parameters) => new Timeline(parameters).init();
      var Animatable = class {
        constructor(targets, parameters) {
          if (globals.scope) globals.scope.revertibles.push(this);
          const globalParams = {};
          const properties = {};
          this.targets = [];
          this.animations = {};
          if (isUnd(targets) || isUnd(parameters)) return;
          for (let propName in parameters) {
            const paramValue = parameters[propName];
            if (isKey(propName)) {
              properties[propName] = paramValue;
            } else {
              globalParams[propName] = paramValue;
            }
          }
          for (let propName in properties) {
            const propValue = properties[propName];
            const isObjValue = isObj(propValue);
            let propParams = {};
            let to = "+=0";
            if (isObjValue) {
              const unit = propValue.unit;
              if (isStr(unit)) to += unit;
            } else {
              propParams.duration = propValue;
            }
            propParams[propName] = isObjValue ? mergeObjects({ to }, propValue) : to;
            const animParams = mergeObjects(globalParams, propParams);
            animParams.composition = compositionTypes.replace;
            animParams.autoplay = false;
            const animation = this.animations[propName] = new JSAnimation(targets, animParams, null, 0, false).init();
            if (!this.targets.length) this.targets.push(...animation.targets);
            this[propName] = (to2, duration, ease) => {
              const tween = animation._head;
              if (isUnd(to2) && tween) {
                const numbers = tween._numbers;
                if (numbers && numbers.length) {
                  return numbers;
                } else {
                  return tween._modifier(tween._number);
                }
              } else {
                forEachChildren(animation, (tween2) => {
                  if (isArr(to2)) {
                    for (let i = 0, l = to2.length; i < l; i++) {
                      if (!isUnd(tween2._numbers[i])) {
                        tween2._fromNumbers[i] = tween2._modifier(tween2._numbers[i]);
                        tween2._toNumbers[i] = to2[i];
                      }
                    }
                  } else {
                    tween2._fromNumber = tween2._modifier(tween2._number);
                    tween2._toNumber = to2;
                  }
                  if (!isUnd(ease)) tween2._ease = parseEasings(ease);
                  tween2._currentTime = 0;
                });
                if (!isUnd(duration)) animation.stretch(duration);
                animation.reset(1).resume();
                return this;
              }
            };
          }
        }
        revert() {
          for (let propName in this.animations) {
            this[propName] = noop;
            this.animations[propName].revert();
          }
          this.animations = {};
          this.targets.length = 0;
          return this;
        }
      };
      var createAnimatable = (targets, parameters) => new Animatable(targets, parameters);
      var Spring = class {
        constructor(parameters = {}) {
          this.timeStep = 0.02;
          this.restThreshold = 5e-4;
          this.restDuration = 200;
          this.maxDuration = 6e4;
          this.maxRestSteps = this.restDuration / this.timeStep / K;
          this.maxIterations = this.maxDuration / this.timeStep / K;
          this.m = clamp(setValue(parameters.mass, 1), 0, K);
          this.s = clamp(setValue(parameters.stiffness, 100), 1, K);
          this.d = clamp(setValue(parameters.damping, 10), 0.1, K);
          this.v = clamp(setValue(parameters.velocity, 0), -1e3, K);
          this.w0 = 0;
          this.zeta = 0;
          this.wd = 0;
          this.b = 0;
          this.solverDuration = 0;
          this.duration = 0;
          this.compute();
          this.ease = (t) => t === 0 || t === 1 ? t : this.solve(t * this.solverDuration);
        }
        solve(time) {
          const { zeta, w0, wd, b } = this;
          let t = time;
          if (zeta < 1) {
            t = exp(-t * zeta * w0) * (1 * cos(wd * t) + b * sin(wd * t));
          } else {
            t = (1 + b * t) * exp(-t * w0);
          }
          return 1 - t;
        }
        compute() {
          const { maxRestSteps, maxIterations, restThreshold, timeStep, m: m8, d, s, v } = this;
          const w0 = this.w0 = clamp(sqrt(s / m8), minValue, K);
          const zeta = this.zeta = d / (2 * sqrt(s * m8));
          const wd = this.wd = zeta < 1 ? w0 * sqrt(1 - zeta * zeta) : 0;
          this.b = zeta < 1 ? (zeta * w0 + -v) / wd : -v + w0;
          let solverTime = 0;
          let restSteps = 0;
          let iterations = 0;
          while (restSteps < maxRestSteps && iterations < maxIterations) {
            if (abs2(1 - this.solve(solverTime)) < restThreshold) {
              restSteps++;
            } else {
              restSteps = 0;
            }
            this.solverDuration = solverTime;
            solverTime += timeStep;
            iterations++;
          }
          this.duration = round(this.solverDuration * K, 0) * globals.timeScale;
        }
        get mass() {
          return this.m;
        }
        set mass(v) {
          this.m = clamp(setValue(v, 1), 0, K);
          this.compute();
        }
        get stiffness() {
          return this.s;
        }
        set stiffness(v) {
          this.s = clamp(setValue(v, 100), 1, K);
          this.compute();
        }
        get damping() {
          return this.d;
        }
        set damping(v) {
          this.d = clamp(setValue(v, 10), 0.1, K);
          this.compute();
        }
        get velocity() {
          return this.v;
        }
        set velocity(v) {
          this.v = clamp(setValue(v, 0), -1e3, K);
          this.compute();
        }
      };
      var createSpring = (parameters) => new Spring(parameters);
      var preventDefault = (e) => {
        if (e.cancelable) e.preventDefault();
      };
      var DOMProxy = class {
        constructor(el) {
          this.el = el;
          this.zIndex = 0;
          this.parentElement = null;
          this.classList = { add: noop, remove: noop };
        }
        get x() {
          return this.el.x || 0;
        }
        set x(v) {
          this.el.x = v;
        }
        get y() {
          return this.el.y || 0;
        }
        set y(v) {
          this.el.y = v;
        }
        get width() {
          return this.el.width || 0;
        }
        set width(v) {
          this.el.width = v;
        }
        get height() {
          return this.el.height || 0;
        }
        set height(v) {
          this.el.height = v;
        }
        getBoundingClientRect() {
          return { top: this.y, right: this.x, bottom: this.y + this.height, left: this.x + this.width };
        }
      };
      var Transforms = class {
        constructor($el) {
          this.$el = $el;
          this.inlineTransforms = [];
          this.point = new DOMPoint();
          this.inversedMatrix = this.getMatrix().inverse();
        }
        normalizePoint(x, y) {
          this.point.x = x;
          this.point.y = y;
          return this.point.matrixTransform(this.inversedMatrix);
        }
        traverseUp(cb) {
          let $el = this.$el.parentElement, i = 0;
          while ($el && $el !== doc) {
            cb($el, i);
            $el = $el.parentElement;
            i++;
          }
        }
        getMatrix() {
          const matrix = new DOMMatrix();
          this.traverseUp(($el) => {
            const transformValue = getComputedStyle($el).transform;
            if (transformValue) {
              const elMatrix = new DOMMatrix(transformValue);
              matrix.preMultiplySelf(elMatrix);
            }
          });
          return matrix;
        }
        remove() {
          this.traverseUp(($el, i) => {
            this.inlineTransforms[i] = $el.style.transform;
            $el.style.transform = "none";
          });
        }
        revert() {
          this.traverseUp(($el, i) => {
            const ct = this.inlineTransforms[i];
            if (ct === "") {
              $el.style.removeProperty("transform");
            } else {
              $el.style.transform = ct;
            }
          });
        }
      };
      var parseDraggableFunctionParameter = (value, draggable) => value && isFnc(value) ? value(draggable) : value;
      var zIndex = 0;
      var Draggable = class {
        constructor(target, parameters = {}) {
          if (!target) return;
          if (globals.scope) globals.scope.revertibles.push(this);
          const paramX = parameters.x;
          const paramY = parameters.y;
          const trigger = parameters.trigger;
          const modifier = parameters.modifier;
          const ease = parameters.releaseEase;
          const customEase = ease && parseEasings(ease);
          const hasSpring = !isUnd(ease) && !isUnd(ease.ease);
          const xProp = isObj(paramX) && !isUnd(paramX.mapTo) ? paramX.mapTo : "translateX";
          const yProp = isObj(paramY) && !isUnd(paramY.mapTo) ? paramY.mapTo : "translateY";
          const container = parseDraggableFunctionParameter(parameters.container, this);
          this.containerArray = isArr(container) ? container : null;
          this.$container = container && !this.containerArray ? parseTargets(container)[0] : doc.body;
          this.useWin = this.$container === doc.body;
          this.$scrollContainer = this.useWin ? win : this.$container;
          this.$target = isObj(target) ? new DOMProxy(target) : parseTargets(target)[0];
          this.$trigger = parseTargets(trigger ? trigger : target)[0];
          this.fixed = getTargetValue(this.$target, "position") === "fixed";
          this.isFinePointer = true;
          this.containerPadding = [0, 0, 0, 0];
          this.containerFriction = 0;
          this.releaseContainerFriction = 0;
          this.snapX = 0;
          this.snapY = 0;
          this.scrollSpeed = 0;
          this.scrollThreshold = 0;
          this.dragSpeed = 0;
          this.maxVelocity = 0;
          this.minVelocity = 0;
          this.velocityMultiplier = 0;
          this.cursor = false;
          this.releaseXSpring = hasSpring ? ease : createSpring({ mass: setValue(parameters.releaseMass, 1), stiffness: setValue(parameters.releaseStiffness, 80), damping: setValue(parameters.releaseDamping, 20) });
          this.releaseYSpring = hasSpring ? ease : createSpring({ mass: setValue(parameters.releaseMass, 1), stiffness: setValue(parameters.releaseStiffness, 80), damping: setValue(parameters.releaseDamping, 20) });
          this.releaseEase = customEase || eases.outQuint;
          this.hasReleaseSpring = hasSpring;
          this.onGrab = parameters.onGrab || noop;
          this.onDrag = parameters.onDrag || noop;
          this.onRelease = parameters.onRelease || noop;
          this.onUpdate = parameters.onUpdate || noop;
          this.onSettle = parameters.onSettle || noop;
          this.onSnap = parameters.onSnap || noop;
          this.onResize = parameters.onResize || noop;
          this.onAfterResize = parameters.onAfterResize || noop;
          this.disabled = [0, 0];
          const animatableParams = {};
          if (modifier) animatableParams.modifier = modifier;
          if (isUnd(paramX) || paramX === true) {
            animatableParams[xProp] = 0;
          } else if (isObj(paramX)) {
            const paramXObject = paramX;
            const animatableXParams = {};
            if (paramXObject.modifier) animatableXParams.modifier = paramXObject.modifier;
            if (paramXObject.composition) animatableXParams.composition = paramXObject.composition;
            animatableParams[xProp] = animatableXParams;
          } else if (paramX === false) {
            animatableParams[xProp] = 0;
            this.disabled[0] = 1;
          }
          if (isUnd(paramY) || paramY === true) {
            animatableParams[yProp] = 0;
          } else if (isObj(paramY)) {
            const paramYObject = paramY;
            const animatableYParams = {};
            if (paramYObject.modifier) animatableYParams.modifier = paramYObject.modifier;
            if (paramYObject.composition) animatableYParams.composition = paramYObject.composition;
            animatableParams[yProp] = animatableYParams;
          } else if (paramY === false) {
            animatableParams[yProp] = 0;
            this.disabled[1] = 1;
          }
          this.animate = new Animatable(this.$target, animatableParams);
          this.xProp = xProp;
          this.yProp = yProp;
          this.destX = 0;
          this.destY = 0;
          this.deltaX = 0;
          this.deltaY = 0;
          this.scroll = { x: 0, y: 0 };
          this.coords = [this.x, this.y, 0, 0];
          this.snapped = [0, 0];
          this.pointer = [0, 0, 0, 0, 0, 0, 0, 0];
          this.scrollView = [0, 0];
          this.dragArea = [0, 0, 0, 0];
          this.containerBounds = [-1e12, maxValue, maxValue, -1e12];
          this.scrollBounds = [0, 0, 0, 0];
          this.targetBounds = [0, 0, 0, 0];
          this.window = [0, 0];
          this.velocityStack = [0, 0, 0];
          this.velocityStackIndex = 0;
          this.velocityTime = now();
          this.velocity = 0;
          this.angle = 0;
          this.cursorStyles = null;
          this.triggerStyles = null;
          this.bodyStyles = null;
          this.targetStyles = null;
          this.touchActionStyles = null;
          this.transforms = new Transforms(this.$target);
          this.overshootCoords = { x: 0, y: 0 };
          this.overshootXTicker = new Timer({ autoplay: false }, null, 0).init();
          this.overshootYTicker = new Timer({ autoplay: false }, null, 0).init();
          this.updateTicker = new Timer({ autoplay: false }, null, 0).init();
          this.overshootXTicker.onUpdate = () => {
            if (this.disabled[0]) return;
            this.updated = true;
            this.manual = true;
            this.animate[this.xProp](this.overshootCoords.x, 0);
          };
          this.overshootXTicker.onComplete = () => {
            if (this.disabled[0]) return;
            this.manual = false;
            this.animate[this.xProp](this.overshootCoords.x, 0);
          };
          this.overshootYTicker.onUpdate = () => {
            if (this.disabled[1]) return;
            this.updated = true;
            this.manual = true;
            this.animate[this.yProp](this.overshootCoords.y, 0);
          };
          this.overshootYTicker.onComplete = () => {
            if (this.disabled[1]) return;
            this.manual = false;
            this.animate[this.yProp](this.overshootCoords.y, 0);
          };
          this.updateTicker.onUpdate = () => this.update();
          this.contained = !isUnd(container);
          this.manual = false;
          this.grabbed = false;
          this.dragged = false;
          this.updated = false;
          this.released = false;
          this.canScroll = false;
          this.enabled = false;
          this.initialized = false;
          this.activeProp = this.disabled[1] ? xProp : yProp;
          this.animate.animations[this.activeProp].onRender = () => {
            const hasUpdated = this.updated;
            const hasMoved = this.grabbed && hasUpdated;
            const hasReleased = !hasMoved && this.released;
            const x = this.x;
            const y = this.y;
            const dx = x - this.coords[2];
            const dy = y - this.coords[3];
            this.deltaX = dx;
            this.deltaY = dy;
            this.coords[2] = x;
            this.coords[3] = y;
            if (hasUpdated) {
              this.onUpdate(this);
            }
            if (!hasReleased) {
              this.updated = false;
            } else {
              this.computeVelocity(dx, dy);
              this.angle = atan2(dy, dx);
            }
          };
          this.animate.animations[this.activeProp].onComplete = () => {
            if (!this.grabbed && this.released) {
              this.released = false;
            }
            if (!this.manual) {
              this.deltaX = 0;
              this.deltaY = 0;
              this.velocity = 0;
              this.velocityStack[0] = 0;
              this.velocityStack[1] = 0;
              this.velocityStack[2] = 0;
              this.velocityStackIndex = 0;
              this.onSettle(this);
            }
          };
          this.resizeTicker = new Timer({ autoplay: false, duration: 150 * globals.timeScale, onComplete: () => {
            this.onResize(this);
            this.refresh();
            this.onAfterResize(this);
          } }).init();
          this.parameters = parameters;
          this.resizeObserver = new ResizeObserver(() => {
            if (this.initialized) {
              this.resizeTicker.restart();
            } else {
              this.initialized = true;
            }
          });
          this.enable();
          this.refresh();
          this.resizeObserver.observe(this.$container);
          if (!isObj(target)) this.resizeObserver.observe(this.$target);
        }
        computeVelocity(dx, dy) {
          const prevTime = this.velocityTime;
          const curTime = now();
          const elapsed = curTime - prevTime;
          if (elapsed < 17) return this.velocity;
          this.velocityTime = curTime;
          const velocityStack = this.velocityStack;
          const vMul = this.velocityMultiplier;
          const minV = this.minVelocity;
          const maxV = this.maxVelocity;
          const vi = this.velocityStackIndex;
          velocityStack[vi] = round(clamp(sqrt(dx * dx + dy * dy) / elapsed * vMul, minV, maxV), 5);
          const velocity = max(velocityStack[0], velocityStack[1], velocityStack[2]);
          this.velocity = velocity;
          this.velocityStackIndex = (vi + 1) % 3;
          return velocity;
        }
        setX(x, muteUpdateCallback = false) {
          if (this.disabled[0]) return;
          const v = round(x, 5);
          this.overshootXTicker.pause();
          this.manual = true;
          this.updated = !muteUpdateCallback;
          this.destX = v;
          this.snapped[0] = snap(v, this.snapX);
          this.animate[this.xProp](v, 0);
          this.manual = false;
          return this;
        }
        setY(y, muteUpdateCallback = false) {
          if (this.disabled[1]) return;
          const v = round(y, 5);
          this.overshootYTicker.pause();
          this.manual = true;
          this.updated = !muteUpdateCallback;
          this.destY = v;
          this.snapped[1] = snap(v, this.snapY);
          this.animate[this.yProp](v, 0);
          this.manual = false;
          return this;
        }
        get x() {
          return round(this.animate[this.xProp](), globals.precision);
        }
        set x(x) {
          this.setX(x, false);
        }
        get y() {
          return round(this.animate[this.yProp](), globals.precision);
        }
        set y(y) {
          this.setY(y, false);
        }
        get progressX() {
          return mapRange(this.x, this.containerBounds[3], this.containerBounds[1], 0, 1);
        }
        set progressX(x) {
          this.setX(mapRange(x, 0, 1, this.containerBounds[3], this.containerBounds[1]), false);
        }
        get progressY() {
          return mapRange(this.y, this.containerBounds[0], this.containerBounds[2], 0, 1);
        }
        set progressY(y) {
          this.setY(mapRange(y, 0, 1, this.containerBounds[0], this.containerBounds[2]), false);
        }
        updateScrollCoords() {
          const sx = round(this.useWin ? win.scrollX : this.$container.scrollLeft, 0);
          const sy = round(this.useWin ? win.scrollY : this.$container.scrollTop, 0);
          const [cpt, cpr, cpb, cpl] = this.containerPadding;
          const threshold = this.scrollThreshold;
          this.scroll.x = sx;
          this.scroll.y = sy;
          this.scrollBounds[0] = sy - this.targetBounds[0] + cpt - threshold;
          this.scrollBounds[1] = sx - this.targetBounds[1] - cpr + threshold;
          this.scrollBounds[2] = sy - this.targetBounds[2] - cpb + threshold;
          this.scrollBounds[3] = sx - this.targetBounds[3] + cpl - threshold;
        }
        updateBoundingValues() {
          const $container = this.$container;
          const cx2 = this.x;
          const cy = this.y;
          const cx22 = this.coords[2];
          const cy2 = this.coords[3];
          this.coords[2] = 0;
          this.coords[3] = 0;
          this.setX(0, true);
          this.setY(0, true);
          this.transforms.remove();
          const iw = this.window[0] = win.innerWidth;
          const ih = this.window[1] = win.innerHeight;
          const uw = this.useWin;
          const sw = $container.scrollWidth;
          const sh = $container.scrollHeight;
          const fx = this.fixed;
          const transformContainerRect = $container.getBoundingClientRect();
          const [cpt, cpr, cpb, cpl] = this.containerPadding;
          this.dragArea[0] = uw ? 0 : transformContainerRect.left;
          this.dragArea[1] = uw ? 0 : transformContainerRect.top;
          this.scrollView[0] = uw ? clamp(sw, iw, sw) : sw;
          this.scrollView[1] = uw ? clamp(sh, ih, sh) : sh;
          this.updateScrollCoords();
          const { width, height, left, top, right, bottom } = $container.getBoundingClientRect();
          this.dragArea[2] = round(uw ? clamp(width, iw, iw) : width, 0);
          this.dragArea[3] = round(uw ? clamp(height, ih, ih) : height, 0);
          const containerOverflow = getTargetValue($container, "overflow");
          const visibleOverflow = containerOverflow === "visible";
          const hiddenOverflow = containerOverflow === "hidden";
          this.canScroll = fx ? false : this.contained && ($container === doc.body && visibleOverflow || !hiddenOverflow && !visibleOverflow) && (sw > this.dragArea[2] + cpl - cpr || sh > this.dragArea[3] + cpt - cpb) && (!this.containerArray || this.containerArray && !isArr(this.containerArray));
          if (this.contained) {
            const sx = this.scroll.x;
            const sy = this.scroll.y;
            const canScroll = this.canScroll;
            const targetRect = this.$target.getBoundingClientRect();
            const hiddenLeft = canScroll ? uw ? 0 : $container.scrollLeft : 0;
            const hiddenTop = canScroll ? uw ? 0 : $container.scrollTop : 0;
            const hiddenRight = canScroll ? this.scrollView[0] - hiddenLeft - width : 0;
            const hiddenBottom = canScroll ? this.scrollView[1] - hiddenTop - height : 0;
            this.targetBounds[0] = round(targetRect.top + sy - (uw ? 0 : top), 0);
            this.targetBounds[1] = round(targetRect.right + sx - (uw ? iw : right), 0);
            this.targetBounds[2] = round(targetRect.bottom + sy - (uw ? ih : bottom), 0);
            this.targetBounds[3] = round(targetRect.left + sx - (uw ? 0 : left), 0);
            if (this.containerArray) {
              this.containerBounds[0] = this.containerArray[0] + cpt;
              this.containerBounds[1] = this.containerArray[1] - cpr;
              this.containerBounds[2] = this.containerArray[2] - cpb;
              this.containerBounds[3] = this.containerArray[3] + cpl;
            } else {
              this.containerBounds[0] = -round(targetRect.top - (fx ? clamp(top, 0, ih) : top) + hiddenTop - cpt, 0);
              this.containerBounds[1] = -round(targetRect.right - (fx ? clamp(right, 0, iw) : right) - hiddenRight + cpr, 0);
              this.containerBounds[2] = -round(targetRect.bottom - (fx ? clamp(bottom, 0, ih) : bottom) - hiddenBottom + cpb, 0);
              this.containerBounds[3] = -round(targetRect.left - (fx ? clamp(left, 0, iw) : left) + hiddenLeft - cpl, 0);
            }
          }
          this.transforms.revert();
          this.coords[2] = cx22;
          this.coords[3] = cy2;
          this.setX(cx2, true);
          this.setY(cy, true);
        }
        isOutOfBounds(bounds, x, y) {
          if (!this.contained) return 0;
          const [bt, br, bb, bl] = bounds;
          const [dx, dy] = this.disabled;
          const obx = !dx && x < bl || !dx && x > br;
          const oby = !dy && y < bt || !dy && y > bb;
          return obx && !oby ? 1 : !obx && oby ? 2 : obx && oby ? 3 : 0;
        }
        refresh() {
          const params = this.parameters;
          const paramX = params.x;
          const paramY = params.y;
          const container = parseDraggableFunctionParameter(params.container, this);
          const cp = parseDraggableFunctionParameter(params.containerPadding, this) || 0;
          const containerPadding = isArr(cp) ? cp : [cp, cp, cp, cp];
          const cx2 = this.x;
          const cy = this.y;
          const parsedCursorStyles = parseDraggableFunctionParameter(params.cursor, this);
          const cursorStyles = { onHover: "grab", onGrab: "grabbing" };
          if (parsedCursorStyles) {
            const { onHover, onGrab } = parsedCursorStyles;
            if (onHover) cursorStyles.onHover = onHover;
            if (onGrab) cursorStyles.onGrab = onGrab;
          }
          this.containerArray = isArr(container) ? container : null;
          this.$container = container && !this.containerArray ? parseTargets(container)[0] : doc.body;
          this.useWin = this.$container === doc.body;
          this.$scrollContainer = this.useWin ? win : this.$container;
          this.isFinePointer = matchMedia("(pointer:fine)").matches;
          this.containerPadding = setValue(containerPadding, [0, 0, 0, 0]);
          this.containerFriction = clamp(setValue(parseDraggableFunctionParameter(params.containerFriction, this), 0.8), 0, 1);
          this.releaseContainerFriction = clamp(setValue(parseDraggableFunctionParameter(params.releaseContainerFriction, this), this.containerFriction), 0, 1);
          this.snapX = parseDraggableFunctionParameter(isObj(paramX) && !isUnd(paramX.snap) ? paramX.snap : params.snap, this);
          this.snapY = parseDraggableFunctionParameter(isObj(paramY) && !isUnd(paramY.snap) ? paramY.snap : params.snap, this);
          this.scrollSpeed = setValue(parseDraggableFunctionParameter(params.scrollSpeed, this), 1.5);
          this.scrollThreshold = setValue(parseDraggableFunctionParameter(params.scrollThreshold, this), 20);
          this.dragSpeed = setValue(parseDraggableFunctionParameter(params.dragSpeed, this), 1);
          this.minVelocity = setValue(parseDraggableFunctionParameter(params.minVelocity, this), 0);
          this.maxVelocity = setValue(parseDraggableFunctionParameter(params.maxVelocity, this), 50);
          this.velocityMultiplier = setValue(parseDraggableFunctionParameter(params.velocityMultiplier, this), 1);
          this.cursor = parsedCursorStyles === false ? false : cursorStyles;
          this.updateBoundingValues();
          const [bt, br, bb, bl] = this.containerBounds;
          this.setX(clamp(cx2, bl, br), true);
          this.setY(clamp(cy, bt, bb), true);
        }
        update() {
          this.updateScrollCoords();
          if (this.canScroll) {
            const [cpt, cpr, cpb, cpl] = this.containerPadding;
            const [sw, sh] = this.scrollView;
            const daw = this.dragArea[2];
            const dah = this.dragArea[3];
            const csx = this.scroll.x;
            const csy = this.scroll.y;
            const nsw = this.$container.scrollWidth;
            const nsh = this.$container.scrollHeight;
            const csw = this.useWin ? clamp(nsw, this.window[0], nsw) : nsw;
            const csh = this.useWin ? clamp(nsh, this.window[1], nsh) : nsh;
            const swd = sw - csw;
            const shd = sh - csh;
            if (this.dragged && swd > 0) {
              this.coords[0] -= swd;
              this.scrollView[0] = csw;
            }
            if (this.dragged && shd > 0) {
              this.coords[1] -= shd;
              this.scrollView[1] = csh;
            }
            const s = this.scrollSpeed * 10;
            const threshold = this.scrollThreshold;
            const [x, y] = this.coords;
            const [st, sr, sb, sl] = this.scrollBounds;
            const t = round(clamp((y - st + cpt) / threshold, -1, 0) * s, 0);
            const r = round(clamp((x - sr - cpr) / threshold, 0, 1) * s, 0);
            const b = round(clamp((y - sb - cpb) / threshold, 0, 1) * s, 0);
            const l = round(clamp((x - sl + cpl) / threshold, -1, 0) * s, 0);
            if (t || b || l || r) {
              const [nx, ny] = this.disabled;
              let scrollX = csx;
              let scrollY = csy;
              if (!nx) {
                scrollX = round(clamp(csx + (l || r), 0, sw - daw), 0);
                this.coords[0] -= csx - scrollX;
              }
              if (!ny) {
                scrollY = round(clamp(csy + (t || b), 0, sh - dah), 0);
                this.coords[1] -= csy - scrollY;
              }
              if (this.useWin) {
                this.$scrollContainer.scrollBy(-(csx - scrollX), -(csy - scrollY));
              } else {
                this.$scrollContainer.scrollTo(scrollX, scrollY);
              }
            }
          }
          const [ct, cr, cb, cl] = this.containerBounds;
          const [px1, py1, px2, py2, px3, py3] = this.pointer;
          this.coords[0] += (px1 - px3) * this.dragSpeed;
          this.coords[1] += (py1 - py3) * this.dragSpeed;
          this.pointer[4] = px1;
          this.pointer[5] = py1;
          const [cx2, cy] = this.coords;
          const [sx, sy] = this.snapped;
          const cf = (1 - this.containerFriction) * this.dragSpeed;
          this.setX(cx2 > cr ? cr + (cx2 - cr) * cf : cx2 < cl ? cl + (cx2 - cl) * cf : cx2, false);
          this.setY(cy > cb ? cb + (cy - cb) * cf : cy < ct ? ct + (cy - ct) * cf : cy, false);
          this.computeVelocity(px1 - px3, py1 - py3);
          this.angle = atan2(py1 - py2, px1 - px2);
          const [nsx, nsy] = this.snapped;
          if (nsx !== sx && this.snapX || nsy !== sy && this.snapY) {
            this.onSnap(this);
          }
        }
        stop() {
          this.updateTicker.pause();
          this.overshootXTicker.pause();
          this.overshootYTicker.pause();
          for (let prop in this.animate.animations) this.animate.animations[prop].pause();
          remove(this, null, "x");
          remove(this, null, "y");
          remove(this, null, "progressX");
          remove(this, null, "progressY");
          remove(this.scroll);
          remove(this.overshootCoords);
          return this;
        }
        scrollInView(duration, gap = 0, ease = eases.inOutQuad) {
          this.updateScrollCoords();
          const x = this.destX;
          const y = this.destY;
          const scroll = this.scroll;
          const scrollBounds = this.scrollBounds;
          const canScroll = this.canScroll;
          if (!this.containerArray && this.isOutOfBounds(scrollBounds, x, y)) {
            const [st, sr, sb, sl] = scrollBounds;
            const t = round(clamp(y - st, -1e12, 0), 0);
            const r = round(clamp(x - sr, 0, maxValue), 0);
            const b = round(clamp(y - sb, 0, maxValue), 0);
            const l = round(clamp(x - sl, -1e12, 0), 0);
            new JSAnimation(scroll, { x: round(scroll.x + (l ? l - gap : r ? r + gap : 0), 0), y: round(scroll.y + (t ? t - gap : b ? b + gap : 0), 0), duration: isUnd(duration) ? 350 * globals.timeScale : duration, ease, onUpdate: () => {
              this.canScroll = false;
              this.$scrollContainer.scrollTo(scroll.x, scroll.y);
            } }).init().then(() => {
              this.canScroll = canScroll;
            });
          }
          return this;
        }
        handleHover() {
          if (this.isFinePointer && this.cursor && !this.cursorStyles) {
            this.cursorStyles = setTargetValues(this.$trigger, { cursor: this.cursor.onHover });
          }
        }
        animateInView(duration, gap = 0, ease = eases.inOutQuad) {
          this.stop();
          this.updateBoundingValues();
          const x = this.x;
          const y = this.y;
          const [cpt, cpr, cpb, cpl] = this.containerPadding;
          const bt = this.scroll.y - this.targetBounds[0] + cpt + gap;
          const br = this.scroll.x - this.targetBounds[1] - cpr - gap;
          const bb = this.scroll.y - this.targetBounds[2] - cpb - gap;
          const bl = this.scroll.x - this.targetBounds[3] + cpl + gap;
          const ob = this.isOutOfBounds([bt, br, bb, bl], x, y);
          if (ob) {
            const [disabledX, disabledY] = this.disabled;
            const destX = clamp(snap(x, this.snapX), bl, br);
            const destY = clamp(snap(y, this.snapY), bt, bb);
            const dur = isUnd(duration) ? 350 * globals.timeScale : duration;
            if (!disabledX && (ob === 1 || ob === 3)) this.animate[this.xProp](destX, dur, ease);
            if (!disabledY && (ob === 2 || ob === 3)) this.animate[this.yProp](destY, dur, ease);
          }
          return this;
        }
        handleDown(e) {
          const $eTarget = e.target;
          if (this.grabbed || $eTarget.type === "range") return;
          e.stopPropagation();
          this.grabbed = true;
          this.released = false;
          this.stop();
          this.updateBoundingValues();
          const touches = e.changedTouches;
          const eventX = touches ? touches[0].clientX : e.clientX;
          const eventY = touches ? touches[0].clientY : e.clientY;
          const { x, y } = this.transforms.normalizePoint(eventX, eventY);
          const [ct, cr, cb, cl] = this.containerBounds;
          const cf = (1 - this.containerFriction) * this.dragSpeed;
          const cx2 = this.x;
          const cy = this.y;
          this.coords[0] = this.coords[2] = !cf ? cx2 : cx2 > cr ? cr + (cx2 - cr) / cf : cx2 < cl ? cl + (cx2 - cl) / cf : cx2;
          this.coords[1] = this.coords[3] = !cf ? cy : cy > cb ? cb + (cy - cb) / cf : cy < ct ? ct + (cy - ct) / cf : cy;
          this.pointer[0] = x;
          this.pointer[1] = y;
          this.pointer[2] = x;
          this.pointer[3] = y;
          this.pointer[4] = x;
          this.pointer[5] = y;
          this.pointer[6] = x;
          this.pointer[7] = y;
          this.deltaX = 0;
          this.deltaY = 0;
          this.velocity = 0;
          this.velocityStack[0] = 0;
          this.velocityStack[1] = 0;
          this.velocityStack[2] = 0;
          this.velocityStackIndex = 0;
          this.angle = 0;
          if (this.targetStyles) {
            this.targetStyles.revert();
            this.targetStyles = null;
          }
          const z = getTargetValue(this.$target, "zIndex", false);
          zIndex = (z > zIndex ? z : zIndex) + 1;
          this.targetStyles = setTargetValues(this.$target, { zIndex });
          if (this.triggerStyles) {
            this.triggerStyles.revert();
            this.triggerStyles = null;
          }
          if (this.cursorStyles) {
            this.cursorStyles.revert();
            this.cursorStyles = null;
          }
          if (this.isFinePointer && this.cursor) {
            this.bodyStyles = setTargetValues(doc.body, { cursor: this.cursor.onGrab });
          }
          this.scrollInView(100, 0, eases.out(3));
          this.onGrab(this);
          doc.addEventListener("touchmove", this);
          doc.addEventListener("touchend", this);
          doc.addEventListener("touchcancel", this);
          doc.addEventListener("mousemove", this);
          doc.addEventListener("mouseup", this);
          doc.addEventListener("selectstart", this);
        }
        handleMove(e) {
          if (!this.grabbed) return;
          const touches = e.changedTouches;
          const eventX = touches ? touches[0].clientX : e.clientX;
          const eventY = touches ? touches[0].clientY : e.clientY;
          const { x, y } = this.transforms.normalizePoint(eventX, eventY);
          const movedX = x - this.pointer[6];
          const movedY = y - this.pointer[7];
          let $parent = e.target;
          let isAtTop = false;
          let isAtBottom = false;
          let canTouchScroll = false;
          while (touches && $parent && $parent !== this.$trigger) {
            const overflowY = getTargetValue($parent, "overflow-y");
            if (overflowY !== "hidden" && overflowY !== "visible") {
              const { scrollTop, scrollHeight, clientHeight } = $parent;
              if (scrollHeight > clientHeight) {
                canTouchScroll = true;
                isAtTop = scrollTop <= 3;
                isAtBottom = scrollTop >= scrollHeight - clientHeight - 3;
                break;
              }
            }
            $parent = $parent.parentNode;
          }
          if (canTouchScroll && (!isAtTop && !isAtBottom || isAtTop && movedY < 0 || isAtBottom && movedY > 0)) {
            this.pointer[0] = x;
            this.pointer[1] = y;
            this.pointer[2] = x;
            this.pointer[3] = y;
            this.pointer[4] = x;
            this.pointer[5] = y;
            this.pointer[6] = x;
            this.pointer[7] = y;
          } else {
            preventDefault(e);
            if (!this.triggerStyles) this.triggerStyles = setTargetValues(this.$trigger, { pointerEvents: "none" });
            this.$trigger.addEventListener("touchstart", preventDefault, { passive: false });
            this.$trigger.addEventListener("touchmove", preventDefault, { passive: false });
            this.$trigger.addEventListener("touchend", preventDefault);
            if (!this.disabled[0] && abs2(movedX) > 3 || !this.disabled[1] && abs2(movedY) > 3) {
              this.updateTicker.resume();
              this.pointer[2] = this.pointer[0];
              this.pointer[3] = this.pointer[1];
              this.pointer[0] = x;
              this.pointer[1] = y;
              this.dragged = true;
              this.released = false;
              this.onDrag(this);
            }
          }
        }
        handleUp() {
          if (!this.grabbed) return;
          this.updateTicker.pause();
          if (this.triggerStyles) {
            this.triggerStyles.revert();
            this.triggerStyles = null;
          }
          if (this.bodyStyles) {
            this.bodyStyles.revert();
            this.bodyStyles = null;
          }
          const [disabledX, disabledY] = this.disabled;
          const [px1, py1, px2, py2, px3, py3] = this.pointer;
          const [ct, cr, cb, cl] = this.containerBounds;
          const [sx, sy] = this.snapped;
          const springX = this.releaseXSpring;
          const springY = this.releaseYSpring;
          const releaseEase = this.releaseEase;
          const hasReleaseSpring = this.hasReleaseSpring;
          const overshootCoords = this.overshootCoords;
          const cx2 = this.x;
          const cy = this.y;
          const pv = this.computeVelocity(px1 - px3, py1 - py3);
          const pa = this.angle = atan2(py1 - py2, px1 - px2);
          const ds = pv * 150;
          const cf = (1 - this.releaseContainerFriction) * this.dragSpeed;
          const nx = cx2 + cos(pa) * ds;
          const ny = cy + sin(pa) * ds;
          const bx = nx > cr ? cr + (nx - cr) * cf : nx < cl ? cl + (nx - cl) * cf : nx;
          const by = ny > cb ? cb + (ny - cb) * cf : ny < ct ? ct + (ny - ct) * cf : ny;
          const dx = this.destX = clamp(round(snap(bx, this.snapX), 5), cl, cr);
          const dy = this.destY = clamp(round(snap(by, this.snapY), 5), ct, cb);
          const ob = this.isOutOfBounds(this.containerBounds, nx, ny);
          let durationX = 0;
          let durationY = 0;
          let easeX = releaseEase;
          let easeY = releaseEase;
          let longestReleaseDuration = 0;
          overshootCoords.x = cx2;
          overshootCoords.y = cy;
          if (!disabledX) {
            const directionX = dx === cr ? cx2 > cr ? -1 : 1 : cx2 < cl ? -1 : 1;
            const distanceX = round(cx2 - dx, 0);
            springX.velocity = disabledY && hasReleaseSpring ? distanceX ? ds * directionX / abs2(distanceX) : 0 : pv;
            const { ease, duration, restDuration } = springX;
            durationX = cx2 === dx ? 0 : hasReleaseSpring ? duration : duration - restDuration * globals.timeScale;
            if (hasReleaseSpring) easeX = ease;
            if (durationX > longestReleaseDuration) longestReleaseDuration = durationX;
          }
          if (!disabledY) {
            const directionY = dy === cb ? cy > cb ? -1 : 1 : cy < ct ? -1 : 1;
            const distanceY = round(cy - dy, 0);
            springY.velocity = disabledX && hasReleaseSpring ? distanceY ? ds * directionY / abs2(distanceY) : 0 : pv;
            const { ease, duration, restDuration } = springY;
            durationY = cy === dy ? 0 : hasReleaseSpring ? duration : duration - restDuration * globals.timeScale;
            if (hasReleaseSpring) easeY = ease;
            if (durationY > longestReleaseDuration) longestReleaseDuration = durationY;
          }
          if (!hasReleaseSpring && ob && cf && (durationX || durationY)) {
            const composition = compositionTypes.blend;
            new JSAnimation(overshootCoords, { x: { to: bx, duration: durationX * 0.65 }, y: { to: by, duration: durationY * 0.65 }, ease: releaseEase, composition }).init();
            new JSAnimation(overshootCoords, { x: { to: dx, duration: durationX }, y: { to: dy, duration: durationY }, ease: releaseEase, composition }).init();
            this.overshootXTicker.stretch(durationX).restart();
            this.overshootYTicker.stretch(durationY).restart();
          } else {
            if (!disabledX) this.animate[this.xProp](dx, durationX, easeX);
            if (!disabledY) this.animate[this.yProp](dy, durationY, easeY);
          }
          this.scrollInView(longestReleaseDuration, this.scrollThreshold, releaseEase);
          let hasSnapped = false;
          if (dx !== sx) {
            this.snapped[0] = dx;
            if (this.snapX) hasSnapped = true;
          }
          if (dy !== sy && this.snapY) {
            this.snapped[1] = dy;
            if (this.snapY) hasSnapped = true;
          }
          if (hasSnapped) this.onSnap(this);
          this.grabbed = false;
          this.dragged = false;
          this.updated = true;
          this.released = true;
          this.onRelease(this);
          this.$trigger.removeEventListener("touchstart", preventDefault);
          this.$trigger.removeEventListener("touchmove", preventDefault);
          this.$trigger.removeEventListener("touchend", preventDefault);
          doc.removeEventListener("touchmove", this);
          doc.removeEventListener("touchend", this);
          doc.removeEventListener("touchcancel", this);
          doc.removeEventListener("mousemove", this);
          doc.removeEventListener("mouseup", this);
          doc.removeEventListener("selectstart", this);
        }
        reset() {
          this.stop();
          this.resizeTicker.pause();
          this.grabbed = false;
          this.dragged = false;
          this.updated = false;
          this.released = false;
          this.canScroll = false;
          this.setX(0, true);
          this.setY(0, true);
          this.coords[0] = 0;
          this.coords[1] = 0;
          this.pointer[0] = 0;
          this.pointer[1] = 0;
          this.pointer[2] = 0;
          this.pointer[3] = 0;
          this.pointer[4] = 0;
          this.pointer[5] = 0;
          this.pointer[6] = 0;
          this.pointer[7] = 0;
          this.velocity = 0;
          this.velocityStack[0] = 0;
          this.velocityStack[1] = 0;
          this.velocityStack[2] = 0;
          this.velocityStackIndex = 0;
          this.angle = 0;
          return this;
        }
        enable() {
          if (!this.enabled) {
            this.enabled = true;
            this.$target.classList.remove("is-disabled");
            this.touchActionStyles = setTargetValues(this.$trigger, { touchAction: this.disabled[0] ? "pan-x" : this.disabled[1] ? "pan-y" : "none" });
            this.$trigger.addEventListener("touchstart", this, { passive: true });
            this.$trigger.addEventListener("mousedown", this, { passive: true });
            this.$trigger.addEventListener("mouseenter", this);
          }
          return this;
        }
        disable() {
          this.enabled = false;
          this.grabbed = false;
          this.dragged = false;
          this.updated = false;
          this.released = false;
          this.canScroll = false;
          this.touchActionStyles.revert();
          if (this.cursorStyles) {
            this.cursorStyles.revert();
            this.cursorStyles = null;
          }
          if (this.triggerStyles) {
            this.triggerStyles.revert();
            this.triggerStyles = null;
          }
          if (this.bodyStyles) {
            this.bodyStyles.revert();
            this.bodyStyles = null;
          }
          if (this.targetStyles) {
            this.targetStyles.revert();
            this.targetStyles = null;
          }
          this.stop();
          this.$target.classList.add("is-disabled");
          this.$trigger.removeEventListener("touchstart", this);
          this.$trigger.removeEventListener("mousedown", this);
          this.$trigger.removeEventListener("mouseenter", this);
          doc.removeEventListener("touchmove", this);
          doc.removeEventListener("touchend", this);
          doc.removeEventListener("touchcancel", this);
          doc.removeEventListener("mousemove", this);
          doc.removeEventListener("mouseup", this);
          doc.removeEventListener("selectstart", this);
          return this;
        }
        revert() {
          this.reset();
          this.disable();
          this.$target.classList.remove("is-disabled");
          this.updateTicker.revert();
          this.overshootXTicker.revert();
          this.overshootYTicker.revert();
          this.resizeTicker.revert();
          this.animate.revert();
          return this;
        }
        handleEvent(e) {
          switch (e.type) {
            case "mousedown":
              this.handleDown(e);
              break;
            case "touchstart":
              this.handleDown(e);
              break;
            case "mousemove":
              this.handleMove(e);
              break;
            case "touchmove":
              this.handleMove(e);
              break;
            case "mouseup":
              this.handleUp();
              break;
            case "touchend":
              this.handleUp();
              break;
            case "touchcancel":
              this.handleUp();
              break;
            case "mouseenter":
              this.handleHover();
              break;
            case "selectstart":
              preventDefault(e);
              break;
          }
        }
      };
      var createDraggable = (target, parameters) => new Draggable(target, parameters);
      var Scope = class {
        constructor(parameters = {}) {
          if (globals.scope) globals.scope.revertibles.push(this);
          const rootParam = parameters.root;
          let root = doc;
          if (rootParam) {
            root = rootParam.current || rootParam.nativeElement || parseTargets(rootParam)[0] || doc;
          }
          const scopeDefaults = parameters.defaults;
          const globalDefault = globals.defaults;
          const mediaQueries = parameters.mediaQueries;
          this.defaults = scopeDefaults ? mergeObjects(scopeDefaults, globalDefault) : globalDefault;
          this.root = root;
          this.constructors = [];
          this.revertConstructors = [];
          this.revertibles = [];
          this.methods = {};
          this.matches = {};
          this.mediaQueryLists = {};
          this.data = {};
          if (mediaQueries) {
            for (let mq in mediaQueries) {
              const _mq = win.matchMedia(mediaQueries[mq]);
              this.mediaQueryLists[mq] = _mq;
              _mq.addEventListener("change", this);
            }
          }
        }
        execute(cb) {
          let activeScope = globals.scope;
          let activeRoot = globals.root;
          let activeDefaults = globals.defaults;
          globals.scope = this;
          globals.root = this.root;
          globals.defaults = this.defaults;
          const mqs = this.mediaQueryLists;
          for (let mq in mqs) this.matches[mq] = mqs[mq].matches;
          const returned = cb(this);
          globals.scope = activeScope;
          globals.root = activeRoot;
          globals.defaults = activeDefaults;
          return returned;
        }
        refresh() {
          this.execute(() => {
            let i = this.revertibles.length;
            let y = this.revertConstructors.length;
            while (i--) this.revertibles[i].revert();
            while (y--) this.revertConstructors[y](this);
            this.revertibles.length = 0;
            this.revertConstructors.length = 0;
            this.constructors.forEach((constructor) => {
              const revertConstructor = constructor(this);
              if (revertConstructor) {
                this.revertConstructors.push(revertConstructor);
              }
            });
          });
          return this;
        }
        add(a1, a2) {
          if (isFnc(a1)) {
            const constructor = a1;
            this.constructors.push(constructor);
            this.execute(() => {
              const revertConstructor = constructor(this);
              if (revertConstructor) {
                this.revertConstructors.push(revertConstructor);
              }
            });
          } else {
            this.methods[a1] = (...args) => this.execute(() => a2(...args));
          }
          return this;
        }
        handleEvent(e) {
          switch (e.type) {
            case "change":
              this.refresh();
              break;
          }
        }
        revert() {
          const revertibles = this.revertibles;
          const revertConstructors = this.revertConstructors;
          const mqs = this.mediaQueryLists;
          let i = revertibles.length;
          let y = revertConstructors.length;
          while (i--) revertibles[i].revert();
          while (y--) revertConstructors[y](this);
          for (let mq in mqs) mqs[mq].removeEventListener("change", this);
          revertibles.length = 0;
          revertConstructors.length = 0;
          this.constructors.length = 0;
          this.matches = {};
          this.methods = {};
          this.mediaQueryLists = {};
          this.data = {};
        }
      };
      var createScope = (params) => new Scope(params);
      var getMaxViewHeight = () => {
        const $el = document.createElement("div");
        doc.body.appendChild($el);
        $el.style.height = "100lvh";
        const height = $el.offsetHeight;
        doc.body.removeChild($el);
        return height;
      };
      var parseScrollObserverFunctionParameter = (value, scroller) => value && isFnc(value) ? value(scroller) : value;
      var scrollContainers = /* @__PURE__ */ new Map();
      var ScrollContainer = class {
        constructor($el) {
          this.element = $el;
          this.useWin = this.element === doc.body;
          this.winWidth = 0;
          this.winHeight = 0;
          this.width = 0;
          this.height = 0;
          this.left = 0;
          this.top = 0;
          this.zIndex = 0;
          this.scrollX = 0;
          this.scrollY = 0;
          this.prevScrollX = 0;
          this.prevScrollY = 0;
          this.scrollWidth = 0;
          this.scrollHeight = 0;
          this.velocity = 0;
          this.backwardX = false;
          this.backwardY = false;
          this.scrollTicker = new Timer({ autoplay: false, onBegin: () => this.dataTimer.resume(), onUpdate: () => {
            const backwards = this.backwardX || this.backwardY;
            forEachChildren(this, (child) => child.handleScroll(), backwards);
          }, onComplete: () => this.dataTimer.pause() }).init();
          this.dataTimer = new Timer({ autoplay: false, frameRate: 30, onUpdate: (self) => {
            const dt = self.deltaTime;
            const px = this.prevScrollX;
            const py = this.prevScrollY;
            const nx = this.scrollX;
            const ny = this.scrollY;
            const dx = px - nx;
            const dy = py - ny;
            this.prevScrollX = nx;
            this.prevScrollY = ny;
            if (dx) this.backwardX = px > nx;
            if (dy) this.backwardY = py > ny;
            this.velocity = round(dt > 0 ? Math.sqrt(dx * dx + dy * dy) / dt : 0, 5);
          } }).init();
          this.resizeTicker = new Timer({ autoplay: false, duration: 250 * globals.timeScale, onComplete: () => {
            this.updateWindowBounds();
            this.refreshScrollObservers();
            this.handleScroll();
          } }).init();
          this.wakeTicker = new Timer({ autoplay: false, duration: 500 * globals.timeScale, onBegin: () => {
            this.scrollTicker.resume();
          }, onComplete: () => {
            this.scrollTicker.pause();
          } }).init();
          this._head = null;
          this._tail = null;
          this.updateScrollCoords();
          this.updateWindowBounds();
          this.updateBounds();
          this.refreshScrollObservers();
          this.handleScroll();
          this.resizeObserver = new ResizeObserver(() => this.resizeTicker.restart());
          this.resizeObserver.observe(this.element);
          (this.useWin ? win : this.element).addEventListener("scroll", this, false);
        }
        updateScrollCoords() {
          const useWin = this.useWin;
          const $el = this.element;
          this.scrollX = round(useWin ? win.scrollX : $el.scrollLeft, 0);
          this.scrollY = round(useWin ? win.scrollY : $el.scrollTop, 0);
        }
        updateWindowBounds() {
          this.winWidth = win.innerWidth;
          this.winHeight = getMaxViewHeight();
        }
        updateBounds() {
          const style = getComputedStyle(this.element);
          const $el = this.element;
          this.scrollWidth = $el.scrollWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
          this.scrollHeight = $el.scrollHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
          this.updateWindowBounds();
          let width, height;
          if (this.useWin) {
            width = this.winWidth;
            height = this.winHeight;
          } else {
            const elRect = $el.getBoundingClientRect();
            width = elRect.width;
            height = elRect.height;
            this.top = elRect.top;
            this.left = elRect.left;
          }
          this.width = width;
          this.height = height;
        }
        refreshScrollObservers() {
          forEachChildren(this, (child) => {
            if (child._debug) {
              child.removeDebug();
            }
          });
          this.updateBounds();
          forEachChildren(this, (child) => {
            child.refresh();
            if (child._debug) {
              child.debug();
            }
          });
        }
        refresh() {
          this.updateWindowBounds();
          this.updateBounds();
          this.refreshScrollObservers();
          this.handleScroll();
        }
        handleScroll() {
          this.updateScrollCoords();
          this.wakeTicker.restart();
        }
        handleEvent(e) {
          switch (e.type) {
            case "scroll":
              this.handleScroll();
              break;
          }
        }
        revert() {
          this.scrollTicker.cancel();
          this.dataTimer.cancel();
          this.resizeTicker.cancel();
          this.wakeTicker.cancel();
          this.resizeObserver.unobserve(this.element);
          (this.useWin ? win : this.element).removeEventListener("scroll", this);
          scrollContainers.delete(this.element);
        }
      };
      var registerAndGetScrollContainer = (target) => {
        const $el = target ? parseTargets(target)[0] || doc.body : doc.body;
        let scrollContainer = scrollContainers.get($el);
        if (!scrollContainer) {
          scrollContainer = new ScrollContainer($el);
          scrollContainers.set($el, scrollContainer);
        }
        return scrollContainer;
      };
      var convertValueToPx = ($el, v, size, under, over) => {
        const clampMin = v === "min";
        const clampMax = v === "max";
        const value = v === "top" || v === "left" || v === "start" || clampMin ? 0 : v === "bottom" || v === "right" || v === "end" || clampMax ? "100%" : v === "center" ? "50%" : v;
        const { n, u } = decomposeRawValue(value, decomposedOriginalValue);
        let px = n;
        if (u === "%") {
          px = n / 100 * size;
        } else if (u) {
          px = convertValueUnit($el, decomposedOriginalValue, "px", true).n;
        }
        if (clampMax && under < 0) px += under;
        if (clampMin && over > 0) px += over;
        return px;
      };
      var parseBoundValue = ($el, v, size, under, over) => {
        let value;
        if (isStr(v)) {
          const matchedOperator = relativeValuesExecRgx.exec(v);
          if (matchedOperator) {
            const splitter = matchedOperator[0];
            const operator = splitter[0];
            const splitted = v.split(splitter);
            const clampMin = splitted[0] === "min";
            const clampMax = splitted[0] === "max";
            const valueAPx = convertValueToPx($el, splitted[0], size, under, over);
            const valueBPx = convertValueToPx($el, splitted[1], size, under, over);
            if (clampMin) {
              const min = getRelativeValue(convertValueToPx($el, "min", size), valueBPx, operator);
              value = min < valueAPx ? valueAPx : min;
            } else if (clampMax) {
              const max2 = getRelativeValue(convertValueToPx($el, "max", size), valueBPx, operator);
              value = max2 > valueAPx ? valueAPx : max2;
            } else {
              value = getRelativeValue(valueAPx, valueBPx, operator);
            }
          } else {
            value = convertValueToPx($el, v, size, under, over);
          }
        } else {
          value = v;
        }
        return round(value, 0);
      };
      var getAnimationDomTarget = (linked) => {
        let $linkedTarget;
        const linkedTargets = linked.targets;
        for (let i = 0, l = linkedTargets.length; i < l; i++) {
          const target = linkedTargets[i];
          if (target[isDomSymbol]) {
            $linkedTarget = target;
            break;
          }
        }
        return $linkedTarget;
      };
      var scrollerIndex = 0;
      var debugColors = ["#FF4B4B", "#FF971B", "#FFC730", "#F9F640", "#7AFF5A", "#18FF74", "#17E09B", "#3CFFEC", "#05DBE9", "#33B3F1", "#638CF9", "#C563FE", "#FF4FCF", "#F93F8A"];
      var ScrollObserver = class {
        constructor(parameters = {}) {
          if (globals.scope) globals.scope.revertibles.push(this);
          const syncMode = setValue(parameters.sync, "play pause");
          const ease = syncMode ? parseEasings(syncMode) : null;
          const isLinear = syncMode && (syncMode === "linear" || syncMode === none);
          const isEase = syncMode && !(ease === none && !isLinear);
          const isSmooth = syncMode && (isNum(syncMode) || syncMode === true || isLinear);
          const isMethods = syncMode && (isStr(syncMode) && !isEase && !isSmooth);
          const syncMethods = isMethods ? syncMode.split(" ").map((m8) => () => {
            const linked = this.linked;
            return linked && linked[m8] ? linked[m8]() : null;
          }) : null;
          const biDirSync = isMethods && syncMethods.length > 2;
          this.index = scrollerIndex++;
          this.id = !isUnd(parameters.id) ? parameters.id : this.index;
          this.container = registerAndGetScrollContainer(parameters.container);
          this.target = null;
          this.linked = null;
          this.repeat = null;
          this.horizontal = null;
          this.enter = null;
          this.leave = null;
          this.sync = isEase || isSmooth || !!syncMethods;
          this.syncEase = isEase ? ease : null;
          this.syncSmooth = isSmooth ? syncMode === true || isLinear ? 1 : syncMode : null;
          this.onSyncEnter = syncMethods && !biDirSync && syncMethods[0] ? syncMethods[0] : noop;
          this.onSyncLeave = syncMethods && !biDirSync && syncMethods[1] ? syncMethods[1] : noop;
          this.onSyncEnterForward = syncMethods && biDirSync && syncMethods[0] ? syncMethods[0] : noop;
          this.onSyncLeaveForward = syncMethods && biDirSync && syncMethods[1] ? syncMethods[1] : noop;
          this.onSyncEnterBackward = syncMethods && biDirSync && syncMethods[2] ? syncMethods[2] : noop;
          this.onSyncLeaveBackward = syncMethods && biDirSync && syncMethods[3] ? syncMethods[3] : noop;
          this.onEnter = parameters.onEnter || noop;
          this.onLeave = parameters.onLeave || noop;
          this.onEnterForward = parameters.onEnterForward || noop;
          this.onLeaveForward = parameters.onLeaveForward || noop;
          this.onEnterBackward = parameters.onEnterBackward || noop;
          this.onLeaveBackward = parameters.onLeaveBackward || noop;
          this.onUpdate = parameters.onUpdate || noop;
          this.onSyncComplete = parameters.onSyncComplete || noop;
          this.reverted = false;
          this.completed = false;
          this.began = false;
          this.isInView = false;
          this.forceEnter = false;
          this.hasEntered = false;
          this.offsets = [];
          this.offset = 0;
          this.offsetStart = 0;
          this.offsetEnd = 0;
          this.distance = 0;
          this.prevProgress = 0;
          this.thresholds = ["start", "end", "end", "start"];
          this.coords = [0, 0, 0, 0];
          this.debugStyles = null;
          this.$debug = null;
          this._params = parameters;
          this._debug = setValue(parameters.debug, false);
          this._next = null;
          this._prev = null;
          addChild(this.container, this);
          sync(() => {
            if (this.reverted) return;
            if (!this.target) {
              const target = parseTargets(parameters.target)[0];
              this.target = target || doc.body;
              this.refresh();
            }
            if (this._debug) this.debug();
          });
        }
        link(linked) {
          if (linked) {
            linked.pause();
            this.linked = linked;
            if (!this._params.target) {
              let $linkedTarget;
              if (!isUnd(linked.targets)) {
                $linkedTarget = getAnimationDomTarget(linked);
              } else {
                forEachChildren(linked, (child) => {
                  if (child.targets && !$linkedTarget) {
                    $linkedTarget = getAnimationDomTarget(child);
                  }
                });
              }
              this.target = $linkedTarget || doc.body;
              this.refresh();
            }
          }
          return this;
        }
        get velocity() {
          return this.container.velocity;
        }
        get backward() {
          return this.horizontal ? this.container.backwardX : this.container.backwardY;
        }
        get scroll() {
          return this.horizontal ? this.container.scrollX : this.container.scrollY;
        }
        get progress() {
          const p = (this.scroll - this.offsetStart) / this.distance;
          return p === Infinity || isNaN(p) ? 0 : round(clamp(p, 0, 1), 6);
        }
        refresh() {
          this.reverted = false;
          const params = this._params;
          this.repeat = setValue(parseScrollObserverFunctionParameter(params.repeat, this), true);
          this.horizontal = setValue(parseScrollObserverFunctionParameter(params.axis, this), "y") === "x";
          this.enter = setValue(parseScrollObserverFunctionParameter(params.enter, this), "end start");
          this.leave = setValue(parseScrollObserverFunctionParameter(params.leave, this), "start end");
          this.updateBounds();
          this.handleScroll();
          return this;
        }
        removeDebug() {
          if (this.$debug) {
            this.$debug.parentNode.removeChild(this.$debug);
            this.$debug = null;
          }
          if (this.debugStyles) {
            this.debugStyles.revert();
            this.$debug = null;
          }
          return this;
        }
        debug() {
          this.removeDebug();
          const container = this.container;
          const isHori = this.horizontal;
          const $existingDebug = container.element.querySelector(":scope > .animejs-onscroll-debug");
          const $debug = doc.createElement("div");
          const $thresholds = doc.createElement("div");
          const $triggers = doc.createElement("div");
          const color = debugColors[this.index % debugColors.length];
          const useWin = container.useWin;
          const containerWidth = useWin ? container.winWidth : container.width;
          const containerHeight = useWin ? container.winHeight : container.height;
          const scrollWidth = container.scrollWidth;
          const scrollHeight = container.scrollHeight;
          const size = this.container.width > 360 ? 320 : 260;
          const offLeft = isHori ? 0 : 10;
          const offTop = isHori ? 10 : 0;
          const half = isHori ? 24 : size / 2;
          const labelHeight = isHori ? half : 15;
          const labelWidth = isHori ? 60 : half;
          const labelSize = isHori ? labelWidth : labelHeight;
          const repeat = isHori ? "repeat-x" : "repeat-y";
          const gradientOffset = (v) => isHori ? "0px " + v + "px" : v + "px 2px";
          const lineCSS = (c) => `linear-gradient(${isHori ? 90 : 0}deg, ${c} 2px, transparent 1px)`;
          const baseCSS = (p, l, t, w, h) => `position:${p};left:${l}px;top:${t}px;width:${w}px;height:${h}px;`;
          $debug.style.cssText = `${baseCSS("absolute", offLeft, offTop, isHori ? scrollWidth : size, isHori ? size : scrollHeight)}
      pointer-events: none;
      z-index: ${this.container.zIndex++};
      display: flex;
      flex-direction: ${isHori ? "column" : "row"};
      filter: drop-shadow(0px 1px 0px rgba(0,0,0,.75));
    `;
          $thresholds.style.cssText = `${baseCSS("sticky", 0, 0, isHori ? containerWidth : half, isHori ? half : containerHeight)}`;
          if (!$existingDebug) {
            $thresholds.style.cssText += `background:
        ${lineCSS("#FFFF")}${gradientOffset(half - 10)} / ${isHori ? "100px 100px" : "100px 100px"} ${repeat},
        ${lineCSS("#FFF8")}${gradientOffset(half - 10)} / ${isHori ? "10px 10px" : "10px 10px"} ${repeat};
      `;
          }
          $triggers.style.cssText = `${baseCSS("relative", 0, 0, isHori ? scrollWidth : half, isHori ? half : scrollHeight)}`;
          if (!$existingDebug) {
            $triggers.style.cssText += `background:
        ${lineCSS("#FFFF")}${gradientOffset(0)} / ${isHori ? "100px 10px" : "10px 100px"} ${repeat},
        ${lineCSS("#FFF8")}${gradientOffset(0)} / ${isHori ? "10px 0px" : "0px 10px"} ${repeat};
      `;
          }
          const labels = [" enter: ", " leave: "];
          this.coords.forEach((v, i) => {
            const isView = i > 1;
            const value = (isView ? 0 : this.offset) + v;
            const isTail = i % 2;
            const isFirst = value < labelSize;
            const isOver = value > (isView ? isHori ? containerWidth : containerHeight : isHori ? scrollWidth : scrollHeight) - labelSize;
            const isFlip = (isView ? isTail && !isFirst : !isTail && !isFirst) || isOver;
            const $label = doc.createElement("div");
            const $text = doc.createElement("div");
            const dirProp = isHori ? isFlip ? "right" : "left" : isFlip ? "bottom" : "top";
            const flipOffset = isFlip ? (isHori ? labelWidth : labelHeight) + (!isView ? isHori ? -1 : -2 : isHori ? -1 : isOver ? 0 : -2) : !isView ? isHori ? 1 : 0 : isHori ? 1 : 0;
            $text.innerHTML = `${this.id}${labels[isTail]}${this.thresholds[i]}`;
            $label.style.cssText = `${baseCSS("absolute", 0, 0, labelWidth, labelHeight)}
        display: flex;
        flex-direction: ${isHori ? "column" : "row"};
        justify-content: flex-${isView ? "start" : "end"};
        align-items: flex-${isFlip ? "end" : "start"};
        border-${dirProp}: 2px ${isTail ? "solid" : "solid"} ${color};
      `;
            $text.style.cssText = `
        overflow: hidden;
        max-width: ${size / 2 - 10}px;
        height: ${labelHeight};
        margin-${isHori ? isFlip ? "right" : "left" : isFlip ? "bottom" : "top"}: -2px;
        padding: 1px;
        font-family: ui-monospace, monospace;
        font-size: 10px;
        letter-spacing: -.025em;
        line-height: 9px;
        font-weight: 600;
        text-align: ${isHori && isFlip || !isHori && !isView ? "right" : "left"};
        white-space: pre;
        text-overflow: ellipsis;
        color: ${isTail ? color : "rgba(0,0,0,.75)"};
        background-color: ${isTail ? "rgba(0,0,0,.65)" : color};
        border: 2px solid ${isTail ? color : "transparent"};
        border-${isHori ? isFlip ? "top-left" : "top-right" : isFlip ? "top-left" : "bottom-left"}-radius: 5px;
        border-${isHori ? isFlip ? "bottom-left" : "bottom-right" : isFlip ? "top-right" : "bottom-right"}-radius: 5px;
      `;
            $label.appendChild($text);
            let position2 = value - flipOffset + (isHori ? 1 : 0);
            $label.style[isHori ? "left" : "top"] = `${position2}px`;
            (isView ? $thresholds : $triggers).appendChild($label);
          });
          $debug.appendChild($thresholds);
          $debug.appendChild($triggers);
          container.element.appendChild($debug);
          if (!$existingDebug) $debug.classList.add("animejs-onscroll-debug");
          this.$debug = $debug;
          const containerPosition = getTargetValue(container.element, "position");
          if (containerPosition === "static") {
            this.debugStyles = setTargetValues(container.element, { position: "relative " });
          }
        }
        updateBounds() {
          if (this._debug) {
            this.removeDebug();
          }
          let stickys;
          const $target = this.target;
          const container = this.container;
          const isHori = this.horizontal;
          const linked = this.linked;
          let linkedTime;
          let $el = $target;
          let offsetX = 0;
          let offsetY = 0;
          let $offsetParent = $el;
          if (linked) {
            linkedTime = linked.currentTime;
            linked.seek(0, true);
          }
          const isContainerStatic = getTargetValue(container.element, "position") === "static" ? setTargetValues(container.element, { position: "relative " }) : false;
          while ($el && $el !== container.element && $el !== doc.body) {
            const isSticky = getTargetValue($el, "position") === "sticky" ? setTargetValues($el, { position: "static" }) : false;
            if ($el === $offsetParent) {
              offsetX += $el.offsetLeft || 0;
              offsetY += $el.offsetTop || 0;
              $offsetParent = $el.offsetParent;
            }
            $el = $el.parentElement;
            if (isSticky) {
              if (!stickys) stickys = [];
              stickys.push(isSticky);
            }
          }
          if (isContainerStatic) isContainerStatic.revert();
          const offset = isHori ? offsetX : offsetY;
          const targetSize = isHori ? $target.offsetWidth : $target.offsetHeight;
          const containerSize = isHori ? container.width : container.height;
          const scrollSize = isHori ? container.scrollWidth : container.scrollHeight;
          const maxScroll = scrollSize - containerSize;
          const enter = this.enter;
          const leave = this.leave;
          let enterTarget = "start";
          let leaveTarget = "end";
          let enterContainer = "end";
          let leaveContainer = "start";
          if (isStr(enter)) {
            const splitted = enter.split(" ");
            enterContainer = splitted[0];
            enterTarget = splitted.length > 1 ? splitted[1] : enterTarget;
          } else if (isObj(enter)) {
            const e = enter;
            if (!isUnd(e.container)) enterContainer = e.container;
            if (!isUnd(e.target)) enterTarget = e.target;
          } else if (isNum(enter)) {
            enterContainer = enter;
          }
          if (isStr(leave)) {
            const splitted = leave.split(" ");
            leaveContainer = splitted[0];
            leaveTarget = splitted.length > 1 ? splitted[1] : leaveTarget;
          } else if (isObj(leave)) {
            const t = leave;
            if (!isUnd(t.container)) leaveContainer = t.container;
            if (!isUnd(t.target)) leaveTarget = t.target;
          } else if (isNum(leave)) {
            leaveContainer = leave;
          }
          const parsedEnterTarget = parseBoundValue($target, enterTarget, targetSize);
          const parsedLeaveTarget = parseBoundValue($target, leaveTarget, targetSize);
          const under = parsedEnterTarget + offset - containerSize;
          const over = parsedLeaveTarget + offset - maxScroll;
          const parsedEnterContainer = parseBoundValue($target, enterContainer, containerSize, under, over);
          const parsedLeaveContainer = parseBoundValue($target, leaveContainer, containerSize, under, over);
          const offsetStart = parsedEnterTarget + offset - parsedEnterContainer;
          const offsetEnd = parsedLeaveTarget + offset - parsedLeaveContainer;
          const scrollDelta = offsetEnd - offsetStart;
          this.offsets[0] = offsetX;
          this.offsets[1] = offsetY;
          this.offset = offset;
          this.offsetStart = offsetStart;
          this.offsetEnd = offsetEnd;
          this.distance = scrollDelta <= 0 ? 0 : scrollDelta;
          this.thresholds = [enterTarget, leaveTarget, enterContainer, leaveContainer];
          this.coords = [parsedEnterTarget, parsedLeaveTarget, parsedEnterContainer, parsedLeaveContainer];
          if (stickys) {
            stickys.forEach((sticky) => sticky.revert());
          }
          if (linked) {
            linked.seek(linkedTime, true);
          }
          if (this._debug) {
            this.debug();
          }
        }
        handleScroll() {
          const linked = this.linked;
          const sync2 = this.sync;
          const syncEase = this.syncEase;
          const syncSmooth = this.syncSmooth;
          const shouldSeek = linked && (syncEase || syncSmooth);
          const isHori = this.horizontal;
          const container = this.container;
          const scroll = this.scroll;
          const isBefore = scroll <= this.offsetStart;
          const isAfter = scroll >= this.offsetEnd;
          const isInView = !isBefore && !isAfter;
          const isOnTheEdge = scroll === this.offsetStart || scroll === this.offsetEnd;
          const forceEnter = !this.hasEntered && isOnTheEdge;
          const $debug = this._debug && this.$debug;
          let hasUpdated = false;
          let syncCompleted = false;
          let p = this.progress;
          if (isBefore && this.began) {
            this.began = false;
          }
          if (p > 0 && !this.began) {
            this.began = true;
          }
          if (shouldSeek) {
            const lp = linked.progress;
            if (syncSmooth && isNum(syncSmooth)) {
              if (syncSmooth < 1) {
                const step = 1e-4;
                const snap2 = lp < p && p === 1 ? step : lp > p && !p ? -1e-4 : 0;
                p = round(lerp(lp, p, interpolate(0.01, 0.2, syncSmooth), false) + snap2, 6);
              }
            } else if (syncEase) {
              p = syncEase(p);
            }
            hasUpdated = p !== this.prevProgress;
            syncCompleted = lp === 1;
            if (hasUpdated && !syncCompleted && (syncSmooth && lp)) {
              container.wakeTicker.restart();
            }
          }
          if ($debug) {
            const sticky = isHori ? container.scrollY : container.scrollX;
            $debug.style[isHori ? "top" : "left"] = sticky + 10 + "px";
          }
          if (isInView && !this.isInView || forceEnter && !this.forceEnter && !this.hasEntered) {
            if (isInView) this.isInView = true;
            if (!this.forceEnter || !this.hasEntered) {
              if ($debug && isInView) $debug.style.zIndex = `${this.container.zIndex++}`;
              this.onSyncEnter(this);
              this.onEnter(this);
              if (this.backward) {
                this.onSyncEnterBackward(this);
                this.onEnterBackward(this);
              } else {
                this.onSyncEnterForward(this);
                this.onEnterForward(this);
              }
              this.hasEntered = true;
              if (forceEnter) this.forceEnter = true;
            } else if (isInView) {
              this.forceEnter = false;
            }
          }
          if (isInView || !isInView && this.isInView) {
            hasUpdated = true;
          }
          if (hasUpdated) {
            if (shouldSeek) linked.seek(linked.duration * p);
            this.onUpdate(this);
          }
          if (!isInView && this.isInView) {
            this.isInView = false;
            this.onSyncLeave(this);
            this.onLeave(this);
            if (this.backward) {
              this.onSyncLeaveBackward(this);
              this.onLeaveBackward(this);
            } else {
              this.onSyncLeaveForward(this);
              this.onLeaveForward(this);
            }
            if (sync2 && !syncSmooth) {
              syncCompleted = true;
            }
          }
          if (p >= 1 && this.began && !this.completed && (sync2 && syncCompleted || !sync2)) {
            if (sync2) {
              this.onSyncComplete(this);
            }
            this.completed = true;
            if (!this.repeat && !linked || !this.repeat && linked && linked.completed) {
              this.revert();
            }
          }
          if (p < 1 && this.completed) {
            this.completed = false;
          }
          this.prevProgress = p;
        }
        revert() {
          if (this.reverted) return;
          const container = this.container;
          removeChild(container, this);
          if (!container._head) {
            container.revert();
          }
          if (this._debug) {
            this.removeDebug();
          }
          this.reverted = true;
          return this;
        }
      };
      var onScroll = (parameters = {}) => new ScrollObserver(parameters);
      var stagger = (val, params = {}) => {
        let values = [];
        let maxValue2 = 0;
        const from2 = params.from;
        const reversed = params.reversed;
        const ease = params.ease;
        const hasEasing = !isUnd(ease);
        const hasSpring = hasEasing && !isUnd(ease.ease);
        const staggerEase = hasSpring ? ease.ease : hasEasing ? parseEasings(ease) : null;
        const grid = params.grid;
        const axis = params.axis;
        const fromFirst = isUnd(from2) || from2 === 0 || from2 === "first";
        const fromCenter = from2 === "center";
        const fromLast = from2 === "last";
        const isRange = isArr(val);
        const val1 = isRange ? parseNumber(val[0]) : parseNumber(val);
        const val2 = isRange ? parseNumber(val[1]) : 0;
        const unitMatch = unitsExecRgx.exec((isRange ? val[1] : val) + emptyString);
        const start = params.start || 0 + (isRange ? val1 : 0);
        let fromIndex = fromFirst ? 0 : isNum(from2) ? from2 : 0;
        return (_, i, t, tl) => {
          if (fromCenter) fromIndex = (t - 1) / 2;
          if (fromLast) fromIndex = t - 1;
          if (!values.length) {
            for (let index = 0; index < t; index++) {
              if (!grid) {
                values.push(abs2(fromIndex - index));
              } else {
                const fromX = !fromCenter ? fromIndex % grid[0] : (grid[0] - 1) / 2;
                const fromY = !fromCenter ? floor(fromIndex / grid[0]) : (grid[1] - 1) / 2;
                const toX = index % grid[0];
                const toY = floor(index / grid[0]);
                const distanceX = fromX - toX;
                const distanceY = fromY - toY;
                let value = sqrt(distanceX * distanceX + distanceY * distanceY);
                if (axis === "x") value = -distanceX;
                if (axis === "y") value = -distanceY;
                values.push(value);
              }
              maxValue2 = max(...values);
            }
            if (staggerEase) values = values.map((val3) => staggerEase(val3 / maxValue2) * maxValue2);
            if (reversed) values = values.map((val3) => axis ? val3 < 0 ? val3 * -1 : -val3 : abs2(maxValue2 - val3));
          }
          const spacing = isRange ? (val2 - val1) / maxValue2 : val1;
          const offset = tl ? parseTimelinePosition(tl, isUnd(params.start) ? tl.iterationDuration : start) : start;
          let output = offset + (spacing * round(values[i], 2) || 0);
          if (params.modifier) output = params.modifier(output);
          if (unitMatch) output = `${output}${unitMatch[2]}`;
          return output;
        };
      };
      exports.Animatable = Animatable;
      exports.Draggable = Draggable;
      exports.JSAnimation = JSAnimation;
      exports.Scope = Scope;
      exports.ScrollObserver = ScrollObserver;
      exports.Spring = Spring;
      exports.Timeline = Timeline;
      exports.Timer = Timer;
      exports.WAAPIAnimation = WAAPIAnimation;
      exports.animate = animate;
      exports.createAnimatable = createAnimatable;
      exports.createDraggable = createDraggable;
      exports.createScope = createScope;
      exports.createSpring = createSpring;
      exports.createTimeline = createTimeline;
      exports.createTimer = createTimer;
      exports.eases = eases;
      exports.engine = engine;
      exports.onScroll = onScroll;
      exports.scrollContainers = scrollContainers;
      exports.stagger = stagger;
      exports.svg = svg;
      exports.utils = utils;
      exports.waapi = waapi;
    }
  });

  // node_modules/immutability-helper/index.js
  var require_immutability_helper = __commonJS({
    "node_modules/immutability-helper/index.js"(exports, module) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function stringifiable(obj) {
        return typeof obj === "object" && !("toString" in obj) ? Object.prototype.toString.call(obj).slice(8, -1) : obj;
      }
      var isProduction = typeof process === "object" && false;
      function invariant(condition, message) {
        if (!condition) {
          if (isProduction) {
            throw new Error("Invariant failed");
          }
          throw new Error(message());
        }
      }
      exports.invariant = invariant;
      var hasOwnProperty = Object.prototype.hasOwnProperty;
      var splice = Array.prototype.splice;
      var toString = Object.prototype.toString;
      function type(obj) {
        return toString.call(obj).slice(8, -1);
      }
      var assign2 = Object.assign || /* istanbul ignore next */
      function(target, source) {
        getAllKeys(source).forEach(function(key) {
          if (hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        });
        return target;
      };
      var getAllKeys = typeof Object.getOwnPropertySymbols === "function" ? function(obj) {
        return Object.keys(obj).concat(Object.getOwnPropertySymbols(obj));
      } : function(obj) {
        return Object.keys(obj);
      };
      function copy2(object) {
        return Array.isArray(object) ? assign2(object.constructor(object.length), object) : type(object) === "Map" ? new Map(object) : type(object) === "Set" ? new Set(object) : object && typeof object === "object" ? assign2(Object.create(Object.getPrototypeOf(object)), object) : object;
      }
      var Context = (
        /** @class */
        function() {
          function Context2() {
            this.commands = assign2({}, defaultCommands);
            this.update = this.update.bind(this);
            this.update.extend = this.extend = this.extend.bind(this);
            this.update.isEquals = function(x, y) {
              return x === y;
            };
            this.update.newContext = function() {
              return new Context2().update;
            };
          }
          Object.defineProperty(Context2.prototype, "isEquals", {
            get: function() {
              return this.update.isEquals;
            },
            set: function(value) {
              this.update.isEquals = value;
            },
            enumerable: true,
            configurable: true
          });
          Context2.prototype.extend = function(directive, fn) {
            this.commands[directive] = fn;
          };
          Context2.prototype.update = function(object, $spec) {
            var _this = this;
            var spec = typeof $spec === "function" ? { $apply: $spec } : $spec;
            if (!(Array.isArray(object) && Array.isArray(spec))) {
              invariant(!Array.isArray(spec), function() {
                return "update(): You provided an invalid spec to update(). The spec may not contain an array except as the value of $set, $push, $unshift, $splice or any custom command allowing an array value.";
              });
            }
            invariant(typeof spec === "object" && spec !== null, function() {
              return "update(): You provided an invalid spec to update(). The spec and every included key path must be plain objects containing one of the " + ("following commands: " + Object.keys(_this.commands).join(", ") + ".");
            });
            var nextObject = object;
            getAllKeys(spec).forEach(function(key) {
              if (hasOwnProperty.call(_this.commands, key)) {
                var objectWasNextObject = object === nextObject;
                nextObject = _this.commands[key](spec[key], nextObject, spec, object);
                if (objectWasNextObject && _this.isEquals(nextObject, object)) {
                  nextObject = object;
                }
              } else {
                var nextValueForKey = type(object) === "Map" ? _this.update(object.get(key), spec[key]) : _this.update(object[key], spec[key]);
                var nextObjectValue = type(nextObject) === "Map" ? nextObject.get(key) : nextObject[key];
                if (!_this.isEquals(nextValueForKey, nextObjectValue) || typeof nextValueForKey === "undefined" && !hasOwnProperty.call(object, key)) {
                  if (nextObject === object) {
                    nextObject = copy2(object);
                  }
                  if (type(nextObject) === "Map") {
                    nextObject.set(key, nextValueForKey);
                  } else {
                    nextObject[key] = nextValueForKey;
                  }
                }
              }
            });
            return nextObject;
          };
          return Context2;
        }()
      );
      exports.Context = Context;
      var defaultCommands = {
        $push: function(value, nextObject, spec) {
          invariantPushAndUnshift(nextObject, spec, "$push");
          return value.length ? nextObject.concat(value) : nextObject;
        },
        $unshift: function(value, nextObject, spec) {
          invariantPushAndUnshift(nextObject, spec, "$unshift");
          return value.length ? value.concat(nextObject) : nextObject;
        },
        $splice: function(value, nextObject, spec, originalObject) {
          invariantSplices(nextObject, spec);
          value.forEach(function(args) {
            invariantSplice(args);
            if (nextObject === originalObject && args.length) {
              nextObject = copy2(originalObject);
            }
            splice.apply(nextObject, args);
          });
          return nextObject;
        },
        $set: function(value, _nextObject, spec) {
          invariantSet(spec);
          return value;
        },
        $toggle: function(targets, nextObject) {
          invariantSpecArray(targets, "$toggle");
          var nextObjectCopy = targets.length ? copy2(nextObject) : nextObject;
          targets.forEach(function(target) {
            nextObjectCopy[target] = !nextObject[target];
          });
          return nextObjectCopy;
        },
        $unset: function(value, nextObject, _spec, originalObject) {
          invariantSpecArray(value, "$unset");
          value.forEach(function(key) {
            if (Object.hasOwnProperty.call(nextObject, key)) {
              if (nextObject === originalObject) {
                nextObject = copy2(originalObject);
              }
              delete nextObject[key];
            }
          });
          return nextObject;
        },
        $add: function(values, nextObject, _spec, originalObject) {
          invariantMapOrSet(nextObject, "$add");
          invariantSpecArray(values, "$add");
          if (type(nextObject) === "Map") {
            values.forEach(function(_a) {
              var key = _a[0], value = _a[1];
              if (nextObject === originalObject && nextObject.get(key) !== value) {
                nextObject = copy2(originalObject);
              }
              nextObject.set(key, value);
            });
          } else {
            values.forEach(function(value) {
              if (nextObject === originalObject && !nextObject.has(value)) {
                nextObject = copy2(originalObject);
              }
              nextObject.add(value);
            });
          }
          return nextObject;
        },
        $remove: function(value, nextObject, _spec, originalObject) {
          invariantMapOrSet(nextObject, "$remove");
          invariantSpecArray(value, "$remove");
          value.forEach(function(key) {
            if (nextObject === originalObject && nextObject.has(key)) {
              nextObject = copy2(originalObject);
            }
            nextObject.delete(key);
          });
          return nextObject;
        },
        $merge: function(value, nextObject, _spec, originalObject) {
          invariantMerge(nextObject, value);
          getAllKeys(value).forEach(function(key) {
            if (value[key] !== nextObject[key]) {
              if (nextObject === originalObject) {
                nextObject = copy2(originalObject);
              }
              nextObject[key] = value[key];
            }
          });
          return nextObject;
        },
        $apply: function(value, original) {
          invariantApply(value);
          return value(original);
        }
      };
      var defaultContext = new Context();
      exports.isEquals = defaultContext.update.isEquals;
      exports.extend = defaultContext.extend;
      exports.default = defaultContext.update;
      exports.default.default = module.exports = assign2(exports.default, exports);
      function invariantPushAndUnshift(value, spec, command) {
        invariant(Array.isArray(value), function() {
          return "update(): expected target of " + stringifiable(command) + " to be an array; got " + stringifiable(value) + ".";
        });
        invariantSpecArray(spec[command], command);
      }
      function invariantSpecArray(spec, command) {
        invariant(Array.isArray(spec), function() {
          return "update(): expected spec of " + stringifiable(command) + " to be an array; got " + stringifiable(spec) + ". Did you forget to wrap your parameter in an array?";
        });
      }
      function invariantSplices(value, spec) {
        invariant(Array.isArray(value), function() {
          return "Expected $splice target to be an array; got " + stringifiable(value);
        });
        invariantSplice(spec.$splice);
      }
      function invariantSplice(value) {
        invariant(Array.isArray(value), function() {
          return "update(): expected spec of $splice to be an array of arrays; got " + stringifiable(value) + ". Did you forget to wrap your parameters in an array?";
        });
      }
      function invariantApply(fn) {
        invariant(typeof fn === "function", function() {
          return "update(): expected spec of $apply to be a function; got " + stringifiable(fn) + ".";
        });
      }
      function invariantSet(spec) {
        invariant(Object.keys(spec).length === 1, function() {
          return "Cannot have more than one key in an object with $set";
        });
      }
      function invariantMerge(target, specValue) {
        invariant(specValue && typeof specValue === "object", function() {
          return "update(): $merge expects a spec of type 'object'; got " + stringifiable(specValue);
        });
        invariant(target && typeof target === "object", function() {
          return "update(): $merge expects a target of type 'object'; got " + stringifiable(target);
        });
      }
      function invariantMapOrSet(target, command) {
        var typeOfTarget = type(target);
        invariant(typeOfTarget === "Map" || typeOfTarget === "Set", function() {
          return "update(): " + stringifiable(command) + " expects a target of type Set or Map; got " + stringifiable(typeOfTarget);
        });
      }
    }
  });

  // index.js
  var import_mithril7 = __toESM(require_mithril());

  // components/SvgRoadComponents.js
  var import_mithril6 = __toESM(require_mithril());

  // node_modules/@emotion/sheet/dist/emotion-sheet.esm.js
  var isDevelopment = false;
  function sheetForTag(tag) {
    if (tag.sheet) {
      return tag.sheet;
    }
    for (var i = 0; i < document.styleSheets.length; i++) {
      if (document.styleSheets[i].ownerNode === tag) {
        return document.styleSheets[i];
      }
    }
    return void 0;
  }
  function createStyleElement(options) {
    var tag = document.createElement("style");
    tag.setAttribute("data-emotion", options.key);
    if (options.nonce !== void 0) {
      tag.setAttribute("nonce", options.nonce);
    }
    tag.appendChild(document.createTextNode(""));
    tag.setAttribute("data-s", "");
    return tag;
  }
  var StyleSheet = /* @__PURE__ */ function() {
    function StyleSheet2(options) {
      var _this = this;
      this._insertTag = function(tag) {
        var before;
        if (_this.tags.length === 0) {
          if (_this.insertionPoint) {
            before = _this.insertionPoint.nextSibling;
          } else if (_this.prepend) {
            before = _this.container.firstChild;
          } else {
            before = _this.before;
          }
        } else {
          before = _this.tags[_this.tags.length - 1].nextSibling;
        }
        _this.container.insertBefore(tag, before);
        _this.tags.push(tag);
      };
      this.isSpeedy = options.speedy === void 0 ? !isDevelopment : options.speedy;
      this.tags = [];
      this.ctr = 0;
      this.nonce = options.nonce;
      this.key = options.key;
      this.container = options.container;
      this.prepend = options.prepend;
      this.insertionPoint = options.insertionPoint;
      this.before = null;
    }
    var _proto = StyleSheet2.prototype;
    _proto.hydrate = function hydrate2(nodes) {
      nodes.forEach(this._insertTag);
    };
    _proto.insert = function insert(rule) {
      if (this.ctr % (this.isSpeedy ? 65e3 : 1) === 0) {
        this._insertTag(createStyleElement(this));
      }
      var tag = this.tags[this.tags.length - 1];
      if (this.isSpeedy) {
        var sheet2 = sheetForTag(tag);
        try {
          sheet2.insertRule(rule, sheet2.cssRules.length);
        } catch (e) {
        }
      } else {
        tag.appendChild(document.createTextNode(rule));
      }
      this.ctr++;
    };
    _proto.flush = function flush2() {
      this.tags.forEach(function(tag) {
        var _tag$parentNode;
        return (_tag$parentNode = tag.parentNode) == null ? void 0 : _tag$parentNode.removeChild(tag);
      });
      this.tags = [];
      this.ctr = 0;
    };
    return StyleSheet2;
  }();

  // node_modules/stylis/src/Enum.js
  var MS = "-ms-";
  var MOZ = "-moz-";
  var WEBKIT = "-webkit-";
  var COMMENT = "comm";
  var RULESET = "rule";
  var DECLARATION = "decl";
  var IMPORT = "@import";
  var KEYFRAMES = "@keyframes";
  var LAYER = "@layer";

  // node_modules/stylis/src/Utility.js
  var abs = Math.abs;
  var from = String.fromCharCode;
  var assign = Object.assign;
  function hash(value, length2) {
    return charat(value, 0) ^ 45 ? (((length2 << 2 ^ charat(value, 0)) << 2 ^ charat(value, 1)) << 2 ^ charat(value, 2)) << 2 ^ charat(value, 3) : 0;
  }
  function trim(value) {
    return value.trim();
  }
  function match(value, pattern) {
    return (value = pattern.exec(value)) ? value[0] : value;
  }
  function replace(value, pattern, replacement) {
    return value.replace(pattern, replacement);
  }
  function indexof(value, search) {
    return value.indexOf(search);
  }
  function charat(value, index) {
    return value.charCodeAt(index) | 0;
  }
  function substr(value, begin, end) {
    return value.slice(begin, end);
  }
  function strlen(value) {
    return value.length;
  }
  function sizeof(value) {
    return value.length;
  }
  function append(value, array) {
    return array.push(value), value;
  }
  function combine(array, callback) {
    return array.map(callback).join("");
  }

  // node_modules/stylis/src/Tokenizer.js
  var line = 1;
  var column = 1;
  var length = 0;
  var position = 0;
  var character = 0;
  var characters = "";
  function node(value, root, parent, type, props, children, length2) {
    return { value, root, parent, type, props, children, line, column, length: length2, return: "" };
  }
  function copy(root, props) {
    return assign(node("", null, null, "", null, null, 0), root, { length: -root.length }, props);
  }
  function char() {
    return character;
  }
  function prev() {
    character = position > 0 ? charat(characters, --position) : 0;
    if (column--, character === 10)
      column = 1, line--;
    return character;
  }
  function next() {
    character = position < length ? charat(characters, position++) : 0;
    if (column++, character === 10)
      column = 1, line++;
    return character;
  }
  function peek() {
    return charat(characters, position);
  }
  function caret() {
    return position;
  }
  function slice(begin, end) {
    return substr(characters, begin, end);
  }
  function token(type) {
    switch (type) {
      // \0 \t \n \r \s whitespace token
      case 0:
      case 9:
      case 10:
      case 13:
      case 32:
        return 5;
      // ! + , / > @ ~ isolate token
      case 33:
      case 43:
      case 44:
      case 47:
      case 62:
      case 64:
      case 126:
      // ; { } breakpoint token
      case 59:
      case 123:
      case 125:
        return 4;
      // : accompanied token
      case 58:
        return 3;
      // " ' ( [ opening delimit token
      case 34:
      case 39:
      case 40:
      case 91:
        return 2;
      // ) ] closing delimit token
      case 41:
      case 93:
        return 1;
    }
    return 0;
  }
  function alloc(value) {
    return line = column = 1, length = strlen(characters = value), position = 0, [];
  }
  function dealloc(value) {
    return characters = "", value;
  }
  function delimit(type) {
    return trim(slice(position - 1, delimiter(type === 91 ? type + 2 : type === 40 ? type + 1 : type)));
  }
  function whitespace(type) {
    while (character = peek())
      if (character < 33)
        next();
      else
        break;
    return token(type) > 2 || token(character) > 3 ? "" : " ";
  }
  function escaping(index, count) {
    while (--count && next())
      if (character < 48 || character > 102 || character > 57 && character < 65 || character > 70 && character < 97)
        break;
    return slice(index, caret() + (count < 6 && peek() == 32 && next() == 32));
  }
  function delimiter(type) {
    while (next())
      switch (character) {
        // ] ) " '
        case type:
          return position;
        // " '
        case 34:
        case 39:
          if (type !== 34 && type !== 39)
            delimiter(character);
          break;
        // (
        case 40:
          if (type === 41)
            delimiter(type);
          break;
        // \
        case 92:
          next();
          break;
      }
    return position;
  }
  function commenter(type, index) {
    while (next())
      if (type + character === 47 + 10)
        break;
      else if (type + character === 42 + 42 && peek() === 47)
        break;
    return "/*" + slice(index, position - 1) + "*" + from(type === 47 ? type : next());
  }
  function identifier(index) {
    while (!token(peek()))
      next();
    return slice(index, position);
  }

  // node_modules/stylis/src/Parser.js
  function compile(value) {
    return dealloc(parse("", null, null, null, [""], value = alloc(value), 0, [0], value));
  }
  function parse(value, root, parent, rule, rules, rulesets, pseudo, points, declarations) {
    var index = 0;
    var offset = 0;
    var length2 = pseudo;
    var atrule = 0;
    var property = 0;
    var previous = 0;
    var variable = 1;
    var scanning = 1;
    var ampersand = 1;
    var character2 = 0;
    var type = "";
    var props = rules;
    var children = rulesets;
    var reference = rule;
    var characters2 = type;
    while (scanning)
      switch (previous = character2, character2 = next()) {
        // (
        case 40:
          if (previous != 108 && charat(characters2, length2 - 1) == 58) {
            if (indexof(characters2 += replace(delimit(character2), "&", "&\f"), "&\f") != -1)
              ampersand = -1;
            break;
          }
        // " ' [
        case 34:
        case 39:
        case 91:
          characters2 += delimit(character2);
          break;
        // \t \n \r \s
        case 9:
        case 10:
        case 13:
        case 32:
          characters2 += whitespace(previous);
          break;
        // \
        case 92:
          characters2 += escaping(caret() - 1, 7);
          continue;
        // /
        case 47:
          switch (peek()) {
            case 42:
            case 47:
              append(comment(commenter(next(), caret()), root, parent), declarations);
              break;
            default:
              characters2 += "/";
          }
          break;
        // {
        case 123 * variable:
          points[index++] = strlen(characters2) * ampersand;
        // } ; \0
        case 125 * variable:
        case 59:
        case 0:
          switch (character2) {
            // \0 }
            case 0:
            case 125:
              scanning = 0;
            // ;
            case 59 + offset:
              if (ampersand == -1) characters2 = replace(characters2, /\f/g, "");
              if (property > 0 && strlen(characters2) - length2)
                append(property > 32 ? declaration(characters2 + ";", rule, parent, length2 - 1) : declaration(replace(characters2, " ", "") + ";", rule, parent, length2 - 2), declarations);
              break;
            // @ ;
            case 59:
              characters2 += ";";
            // { rule/at-rule
            default:
              append(reference = ruleset(characters2, root, parent, index, offset, rules, points, type, props = [], children = [], length2), rulesets);
              if (character2 === 123)
                if (offset === 0)
                  parse(characters2, root, reference, reference, props, rulesets, length2, points, children);
                else
                  switch (atrule === 99 && charat(characters2, 3) === 110 ? 100 : atrule) {
                    // d l m s
                    case 100:
                    case 108:
                    case 109:
                    case 115:
                      parse(value, reference, reference, rule && append(ruleset(value, reference, reference, 0, 0, rules, points, type, rules, props = [], length2), children), rules, children, length2, points, rule ? props : children);
                      break;
                    default:
                      parse(characters2, reference, reference, reference, [""], children, 0, points, children);
                  }
          }
          index = offset = property = 0, variable = ampersand = 1, type = characters2 = "", length2 = pseudo;
          break;
        // :
        case 58:
          length2 = 1 + strlen(characters2), property = previous;
        default:
          if (variable < 1) {
            if (character2 == 123)
              --variable;
            else if (character2 == 125 && variable++ == 0 && prev() == 125)
              continue;
          }
          switch (characters2 += from(character2), character2 * variable) {
            // &
            case 38:
              ampersand = offset > 0 ? 1 : (characters2 += "\f", -1);
              break;
            // ,
            case 44:
              points[index++] = (strlen(characters2) - 1) * ampersand, ampersand = 1;
              break;
            // @
            case 64:
              if (peek() === 45)
                characters2 += delimit(next());
              atrule = peek(), offset = length2 = strlen(type = characters2 += identifier(caret())), character2++;
              break;
            // -
            case 45:
              if (previous === 45 && strlen(characters2) == 2)
                variable = 0;
          }
      }
    return rulesets;
  }
  function ruleset(value, root, parent, index, offset, rules, points, type, props, children, length2) {
    var post = offset - 1;
    var rule = offset === 0 ? rules : [""];
    var size = sizeof(rule);
    for (var i = 0, j = 0, k = 0; i < index; ++i)
      for (var x = 0, y = substr(value, post + 1, post = abs(j = points[i])), z = value; x < size; ++x)
        if (z = trim(j > 0 ? rule[x] + " " + y : replace(y, /&\f/g, rule[x])))
          props[k++] = z;
    return node(value, root, parent, offset === 0 ? RULESET : type, props, children, length2);
  }
  function comment(value, root, parent) {
    return node(value, root, parent, COMMENT, from(char()), substr(value, 2, -2), 0);
  }
  function declaration(value, root, parent, length2) {
    return node(value, root, parent, DECLARATION, substr(value, 0, length2), substr(value, length2 + 1, -1), length2);
  }

  // node_modules/stylis/src/Serializer.js
  function serialize(children, callback) {
    var output = "";
    var length2 = sizeof(children);
    for (var i = 0; i < length2; i++)
      output += callback(children[i], i, children, callback) || "";
    return output;
  }
  function stringify(element, index, children, callback) {
    switch (element.type) {
      case LAYER:
        if (element.children.length) break;
      case IMPORT:
      case DECLARATION:
        return element.return = element.return || element.value;
      case COMMENT:
        return "";
      case KEYFRAMES:
        return element.return = element.value + "{" + serialize(element.children, callback) + "}";
      case RULESET:
        element.value = element.props.join(",");
    }
    return strlen(children = serialize(element.children, callback)) ? element.return = element.value + "{" + children + "}" : "";
  }

  // node_modules/stylis/src/Middleware.js
  function middleware(collection) {
    var length2 = sizeof(collection);
    return function(element, index, children, callback) {
      var output = "";
      for (var i = 0; i < length2; i++)
        output += collection[i](element, index, children, callback) || "";
      return output;
    };
  }
  function rulesheet(callback) {
    return function(element) {
      if (!element.root) {
        if (element = element.return)
          callback(element);
      }
    };
  }

  // node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
  function memoize(fn) {
    var cache2 = /* @__PURE__ */ Object.create(null);
    return function(arg) {
      if (cache2[arg] === void 0) cache2[arg] = fn(arg);
      return cache2[arg];
    };
  }

  // node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
  var identifierWithPointTracking = function identifierWithPointTracking2(begin, points, index) {
    var previous = 0;
    var character2 = 0;
    while (true) {
      previous = character2;
      character2 = peek();
      if (previous === 38 && character2 === 12) {
        points[index] = 1;
      }
      if (token(character2)) {
        break;
      }
      next();
    }
    return slice(begin, position);
  };
  var toRules = function toRules2(parsed, points) {
    var index = -1;
    var character2 = 44;
    do {
      switch (token(character2)) {
        case 0:
          if (character2 === 38 && peek() === 12) {
            points[index] = 1;
          }
          parsed[index] += identifierWithPointTracking(position - 1, points, index);
          break;
        case 2:
          parsed[index] += delimit(character2);
          break;
        case 4:
          if (character2 === 44) {
            parsed[++index] = peek() === 58 ? "&\f" : "";
            points[index] = parsed[index].length;
            break;
          }
        // fallthrough
        default:
          parsed[index] += from(character2);
      }
    } while (character2 = next());
    return parsed;
  };
  var getRules = function getRules2(value, points) {
    return dealloc(toRules(alloc(value), points));
  };
  var fixedElements = /* @__PURE__ */ new WeakMap();
  var compat = function compat2(element) {
    if (element.type !== "rule" || !element.parent || // positive .length indicates that this rule contains pseudo
    // negative .length indicates that this rule has been already prefixed
    element.length < 1) {
      return;
    }
    var value = element.value;
    var parent = element.parent;
    var isImplicitRule = element.column === parent.column && element.line === parent.line;
    while (parent.type !== "rule") {
      parent = parent.parent;
      if (!parent) return;
    }
    if (element.props.length === 1 && value.charCodeAt(0) !== 58 && !fixedElements.get(parent)) {
      return;
    }
    if (isImplicitRule) {
      return;
    }
    fixedElements.set(element, true);
    var points = [];
    var rules = getRules(value, points);
    var parentRules = parent.props;
    for (var i = 0, k = 0; i < rules.length; i++) {
      for (var j = 0; j < parentRules.length; j++, k++) {
        element.props[k] = points[i] ? rules[i].replace(/&\f/g, parentRules[j]) : parentRules[j] + " " + rules[i];
      }
    }
  };
  var removeLabel = function removeLabel2(element) {
    if (element.type === "decl") {
      var value = element.value;
      if (
        // charcode for l
        value.charCodeAt(0) === 108 && // charcode for b
        value.charCodeAt(2) === 98
      ) {
        element["return"] = "";
        element.value = "";
      }
    }
  };
  function prefix(value, length2) {
    switch (hash(value, length2)) {
      // color-adjust
      case 5103:
        return WEBKIT + "print-" + value + value;
      // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
      case 5737:
      case 4201:
      case 3177:
      case 3433:
      case 1641:
      case 4457:
      case 2921:
      // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
      case 5572:
      case 6356:
      case 5844:
      case 3191:
      case 6645:
      case 3005:
      // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
      case 6391:
      case 5879:
      case 5623:
      case 6135:
      case 4599:
      case 4855:
      // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
      case 4215:
      case 6389:
      case 5109:
      case 5365:
      case 5621:
      case 3829:
        return WEBKIT + value + value;
      // appearance, user-select, transform, hyphens, text-size-adjust
      case 5349:
      case 4246:
      case 4810:
      case 6968:
      case 2756:
        return WEBKIT + value + MOZ + value + MS + value + value;
      // flex, flex-direction
      case 6828:
      case 4268:
        return WEBKIT + value + MS + value + value;
      // order
      case 6165:
        return WEBKIT + value + MS + "flex-" + value + value;
      // align-items
      case 5187:
        return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + "box-$1$2" + MS + "flex-$1$2") + value;
      // align-self
      case 5443:
        return WEBKIT + value + MS + "flex-item-" + replace(value, /flex-|-self/, "") + value;
      // align-content
      case 4675:
        return WEBKIT + value + MS + "flex-line-pack" + replace(value, /align-content|flex-|-self/, "") + value;
      // flex-shrink
      case 5548:
        return WEBKIT + value + MS + replace(value, "shrink", "negative") + value;
      // flex-basis
      case 5292:
        return WEBKIT + value + MS + replace(value, "basis", "preferred-size") + value;
      // flex-grow
      case 6060:
        return WEBKIT + "box-" + replace(value, "-grow", "") + WEBKIT + value + MS + replace(value, "grow", "positive") + value;
      // transition
      case 4554:
        return WEBKIT + replace(value, /([^-])(transform)/g, "$1" + WEBKIT + "$2") + value;
      // cursor
      case 6187:
        return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + "$1"), /(image-set)/, WEBKIT + "$1"), value, "") + value;
      // background, background-image
      case 5495:
      case 3959:
        return replace(value, /(image-set\([^]*)/, WEBKIT + "$1$`$1");
      // justify-content
      case 4968:
        return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + "box-pack:$3" + MS + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + WEBKIT + value + value;
      // (margin|padding)-inline-(start|end)
      case 4095:
      case 3583:
      case 4068:
      case 2532:
        return replace(value, /(.+)-inline(.+)/, WEBKIT + "$1$2") + value;
      // (min|max)?(width|height|inline-size|block-size)
      case 8116:
      case 7059:
      case 5753:
      case 5535:
      case 5445:
      case 5701:
      case 4933:
      case 4677:
      case 5533:
      case 5789:
      case 5021:
      case 4765:
        if (strlen(value) - 1 - length2 > 6) switch (charat(value, length2 + 1)) {
          // (m)ax-content, (m)in-content
          case 109:
            if (charat(value, length2 + 4) !== 45) break;
          // (f)ill-available, (f)it-content
          case 102:
            return replace(value, /(.+:)(.+)-([^]+)/, "$1" + WEBKIT + "$2-$3$1" + MOZ + (charat(value, length2 + 3) == 108 ? "$3" : "$2-$3")) + value;
          // (s)tretch
          case 115:
            return ~indexof(value, "stretch") ? prefix(replace(value, "stretch", "fill-available"), length2) + value : value;
        }
        break;
      // position: sticky
      case 4949:
        if (charat(value, length2 + 1) !== 115) break;
      // display: (flex|inline-flex)
      case 6444:
        switch (charat(value, strlen(value) - 3 - (~indexof(value, "!important") && 10))) {
          // stic(k)y
          case 107:
            return replace(value, ":", ":" + WEBKIT) + value;
          // (inline-)?fl(e)x
          case 101:
            return replace(value, /(.+:)([^;!]+)(;|!.+)?/, "$1" + WEBKIT + (charat(value, 14) === 45 ? "inline-" : "") + "box$3$1" + WEBKIT + "$2$3$1" + MS + "$2box$3") + value;
        }
        break;
      // writing-mode
      case 5936:
        switch (charat(value, length2 + 11)) {
          // vertical-l(r)
          case 114:
            return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb") + value;
          // vertical-r(l)
          case 108:
            return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb-rl") + value;
          // horizontal(-)tb
          case 45:
            return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "lr") + value;
        }
        return WEBKIT + value + MS + value + value;
    }
    return value;
  }
  var prefixer = function prefixer2(element, index, children, callback) {
    if (element.length > -1) {
      if (!element["return"]) switch (element.type) {
        case DECLARATION:
          element["return"] = prefix(element.value, element.length);
          break;
        case KEYFRAMES:
          return serialize([copy(element, {
            value: replace(element.value, "@", "@" + WEBKIT)
          })], callback);
        case RULESET:
          if (element.length) return combine(element.props, function(value) {
            switch (match(value, /(::plac\w+|:read-\w+)/)) {
              // :read-(only|write)
              case ":read-only":
              case ":read-write":
                return serialize([copy(element, {
                  props: [replace(value, /:(read-\w+)/, ":" + MOZ + "$1")]
                })], callback);
              // :placeholder
              case "::placeholder":
                return serialize([copy(element, {
                  props: [replace(value, /:(plac\w+)/, ":" + WEBKIT + "input-$1")]
                }), copy(element, {
                  props: [replace(value, /:(plac\w+)/, ":" + MOZ + "$1")]
                }), copy(element, {
                  props: [replace(value, /:(plac\w+)/, MS + "input-$1")]
                })], callback);
            }
            return "";
          });
      }
    }
  };
  var defaultStylisPlugins = [prefixer];
  var createCache = function createCache2(options) {
    var key = options.key;
    if (key === "css") {
      var ssrStyles = document.querySelectorAll("style[data-emotion]:not([data-s])");
      Array.prototype.forEach.call(ssrStyles, function(node2) {
        var dataEmotionAttribute = node2.getAttribute("data-emotion");
        if (dataEmotionAttribute.indexOf(" ") === -1) {
          return;
        }
        document.head.appendChild(node2);
        node2.setAttribute("data-s", "");
      });
    }
    var stylisPlugins = options.stylisPlugins || defaultStylisPlugins;
    var inserted = {};
    var container;
    var nodesToHydrate = [];
    {
      container = options.container || document.head;
      Array.prototype.forEach.call(
        // this means we will ignore elements which don't have a space in them which
        // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
        document.querySelectorAll('style[data-emotion^="' + key + ' "]'),
        function(node2) {
          var attrib = node2.getAttribute("data-emotion").split(" ");
          for (var i = 1; i < attrib.length; i++) {
            inserted[attrib[i]] = true;
          }
          nodesToHydrate.push(node2);
        }
      );
    }
    var _insert;
    var omnipresentPlugins = [compat, removeLabel];
    {
      var currentSheet;
      var finalizingPlugins = [stringify, rulesheet(function(rule) {
        currentSheet.insert(rule);
      })];
      var serializer = middleware(omnipresentPlugins.concat(stylisPlugins, finalizingPlugins));
      var stylis = function stylis2(styles) {
        return serialize(compile(styles), serializer);
      };
      _insert = function insert(selector, serialized, sheet2, shouldCache) {
        currentSheet = sheet2;
        stylis(selector ? selector + "{" + serialized.styles + "}" : serialized.styles);
        if (shouldCache) {
          cache2.inserted[serialized.name] = true;
        }
      };
    }
    var cache2 = {
      key,
      sheet: new StyleSheet({
        key,
        container,
        nonce: options.nonce,
        speedy: options.speedy,
        prepend: options.prepend,
        insertionPoint: options.insertionPoint
      }),
      nonce: options.nonce,
      inserted,
      registered: {},
      insert: _insert
    };
    cache2.sheet.hydrate(nodesToHydrate);
    return cache2;
  };

  // node_modules/@emotion/hash/dist/emotion-hash.esm.js
  function murmur2(str) {
    var h = 0;
    var k, i = 0, len = str.length;
    for (; len >= 4; ++i, len -= 4) {
      k = str.charCodeAt(i) & 255 | (str.charCodeAt(++i) & 255) << 8 | (str.charCodeAt(++i) & 255) << 16 | (str.charCodeAt(++i) & 255) << 24;
      k = /* Math.imul(k, m): */
      (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16);
      k ^= /* k >>> r: */
      k >>> 24;
      h = /* Math.imul(k, m): */
      (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
      (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
    }
    switch (len) {
      case 3:
        h ^= (str.charCodeAt(i + 2) & 255) << 16;
      case 2:
        h ^= (str.charCodeAt(i + 1) & 255) << 8;
      case 1:
        h ^= str.charCodeAt(i) & 255;
        h = /* Math.imul(h, m): */
        (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
    }
    h ^= h >>> 13;
    h = /* Math.imul(h, m): */
    (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
    return ((h ^ h >>> 15) >>> 0).toString(36);
  }

  // node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
  var unitlessKeys = {
    animationIterationCount: 1,
    aspectRatio: 1,
    borderImageOutset: 1,
    borderImageSlice: 1,
    borderImageWidth: 1,
    boxFlex: 1,
    boxFlexGroup: 1,
    boxOrdinalGroup: 1,
    columnCount: 1,
    columns: 1,
    flex: 1,
    flexGrow: 1,
    flexPositive: 1,
    flexShrink: 1,
    flexNegative: 1,
    flexOrder: 1,
    gridRow: 1,
    gridRowEnd: 1,
    gridRowSpan: 1,
    gridRowStart: 1,
    gridColumn: 1,
    gridColumnEnd: 1,
    gridColumnSpan: 1,
    gridColumnStart: 1,
    msGridRow: 1,
    msGridRowSpan: 1,
    msGridColumn: 1,
    msGridColumnSpan: 1,
    fontWeight: 1,
    lineHeight: 1,
    opacity: 1,
    order: 1,
    orphans: 1,
    scale: 1,
    tabSize: 1,
    widows: 1,
    zIndex: 1,
    zoom: 1,
    WebkitLineClamp: 1,
    // SVG-related properties
    fillOpacity: 1,
    floodOpacity: 1,
    stopOpacity: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1,
    strokeMiterlimit: 1,
    strokeOpacity: 1,
    strokeWidth: 1
  };

  // node_modules/@emotion/serialize/dist/emotion-serialize.esm.js
  var isDevelopment2 = false;
  var hyphenateRegex = /[A-Z]|^ms/g;
  var animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;
  var isCustomProperty = function isCustomProperty2(property) {
    return property.charCodeAt(1) === 45;
  };
  var isProcessableValue = function isProcessableValue2(value) {
    return value != null && typeof value !== "boolean";
  };
  var processStyleName = /* @__PURE__ */ memoize(function(styleName) {
    return isCustomProperty(styleName) ? styleName : styleName.replace(hyphenateRegex, "-$&").toLowerCase();
  });
  var processStyleValue = function processStyleValue2(key, value) {
    switch (key) {
      case "animation":
      case "animationName": {
        if (typeof value === "string") {
          return value.replace(animationRegex, function(match2, p1, p2) {
            cursor = {
              name: p1,
              styles: p2,
              next: cursor
            };
            return p1;
          });
        }
      }
    }
    if (unitlessKeys[key] !== 1 && !isCustomProperty(key) && typeof value === "number" && value !== 0) {
      return value + "px";
    }
    return value;
  };
  var noComponentSelectorMessage = "Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.";
  function handleInterpolation(mergedProps, registered, interpolation) {
    if (interpolation == null) {
      return "";
    }
    var componentSelector = interpolation;
    if (componentSelector.__emotion_styles !== void 0) {
      return componentSelector;
    }
    switch (typeof interpolation) {
      case "boolean": {
        return "";
      }
      case "object": {
        var keyframes2 = interpolation;
        if (keyframes2.anim === 1) {
          cursor = {
            name: keyframes2.name,
            styles: keyframes2.styles,
            next: cursor
          };
          return keyframes2.name;
        }
        var serializedStyles = interpolation;
        if (serializedStyles.styles !== void 0) {
          var next2 = serializedStyles.next;
          if (next2 !== void 0) {
            while (next2 !== void 0) {
              cursor = {
                name: next2.name,
                styles: next2.styles,
                next: cursor
              };
              next2 = next2.next;
            }
          }
          var styles = serializedStyles.styles + ";";
          return styles;
        }
        return createStringFromObject(mergedProps, registered, interpolation);
      }
      case "function": {
        if (mergedProps !== void 0) {
          var previousCursor = cursor;
          var result = interpolation(mergedProps);
          cursor = previousCursor;
          return handleInterpolation(mergedProps, registered, result);
        }
        break;
      }
    }
    var asString = interpolation;
    if (registered == null) {
      return asString;
    }
    var cached = registered[asString];
    return cached !== void 0 ? cached : asString;
  }
  function createStringFromObject(mergedProps, registered, obj) {
    var string = "";
    if (Array.isArray(obj)) {
      for (var i = 0; i < obj.length; i++) {
        string += handleInterpolation(mergedProps, registered, obj[i]) + ";";
      }
    } else {
      for (var key in obj) {
        var value = obj[key];
        if (typeof value !== "object") {
          var asString = value;
          if (registered != null && registered[asString] !== void 0) {
            string += key + "{" + registered[asString] + "}";
          } else if (isProcessableValue(asString)) {
            string += processStyleName(key) + ":" + processStyleValue(key, asString) + ";";
          }
        } else {
          if (key === "NO_COMPONENT_SELECTOR" && isDevelopment2) {
            throw new Error(noComponentSelectorMessage);
          }
          if (Array.isArray(value) && typeof value[0] === "string" && (registered == null || registered[value[0]] === void 0)) {
            for (var _i = 0; _i < value.length; _i++) {
              if (isProcessableValue(value[_i])) {
                string += processStyleName(key) + ":" + processStyleValue(key, value[_i]) + ";";
              }
            }
          } else {
            var interpolated = handleInterpolation(mergedProps, registered, value);
            switch (key) {
              case "animation":
              case "animationName": {
                string += processStyleName(key) + ":" + interpolated + ";";
                break;
              }
              default: {
                string += key + "{" + interpolated + "}";
              }
            }
          }
        }
      }
    }
    return string;
  }
  var labelPattern = /label:\s*([^\s;{]+)\s*(;|$)/g;
  var cursor;
  function serializeStyles(args, registered, mergedProps) {
    if (args.length === 1 && typeof args[0] === "object" && args[0] !== null && args[0].styles !== void 0) {
      return args[0];
    }
    var stringMode = true;
    var styles = "";
    cursor = void 0;
    var strings = args[0];
    if (strings == null || strings.raw === void 0) {
      stringMode = false;
      styles += handleInterpolation(mergedProps, registered, strings);
    } else {
      var asTemplateStringsArr = strings;
      styles += asTemplateStringsArr[0];
    }
    for (var i = 1; i < args.length; i++) {
      styles += handleInterpolation(mergedProps, registered, args[i]);
      if (stringMode) {
        var templateStringsArr = strings;
        styles += templateStringsArr[i];
      }
    }
    labelPattern.lastIndex = 0;
    var identifierName = "";
    var match2;
    while ((match2 = labelPattern.exec(styles)) !== null) {
      identifierName += "-" + match2[1];
    }
    var name = murmur2(styles) + identifierName;
    return {
      name,
      styles,
      next: cursor
    };
  }

  // node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
  var isBrowser = true;
  function getRegisteredStyles(registered, registeredStyles, classNames) {
    var rawClassName = "";
    classNames.split(" ").forEach(function(className) {
      if (registered[className] !== void 0) {
        registeredStyles.push(registered[className] + ";");
      } else if (className) {
        rawClassName += className + " ";
      }
    });
    return rawClassName;
  }
  var registerStyles = function registerStyles2(cache2, serialized, isStringTag) {
    var className = cache2.key + "-" + serialized.name;
    if (
      // we only need to add the styles to the registered cache if the
      // class name could be used further down
      // the tree but if it's a string tag, we know it won't
      // so we don't have to add it to registered cache.
      // this improves memory usage since we can avoid storing the whole style string
      (isStringTag === false || // we need to always store it if we're in compat mode and
      // in node since emotion-server relies on whether a style is in
      // the registered cache to know whether a style is global or not
      // also, note that this check will be dead code eliminated in the browser
      isBrowser === false) && cache2.registered[className] === void 0
    ) {
      cache2.registered[className] = serialized.styles;
    }
  };
  var insertStyles = function insertStyles2(cache2, serialized, isStringTag) {
    registerStyles(cache2, serialized, isStringTag);
    var className = cache2.key + "-" + serialized.name;
    if (cache2.inserted[serialized.name] === void 0) {
      var current = serialized;
      do {
        cache2.insert(serialized === current ? "." + className : "", current, cache2.sheet, true);
        current = current.next;
      } while (current !== void 0);
    }
  };

  // node_modules/@emotion/css/create-instance/dist/emotion-css-create-instance.esm.js
  function insertWithoutScoping(cache2, serialized) {
    if (cache2.inserted[serialized.name] === void 0) {
      return cache2.insert("", serialized, cache2.sheet, true);
    }
  }
  function merge(registered, css2, className) {
    var registeredStyles = [];
    var rawClassName = getRegisteredStyles(registered, registeredStyles, className);
    if (registeredStyles.length < 2) {
      return className;
    }
    return rawClassName + css2(registeredStyles);
  }
  var createEmotion = function createEmotion2(options) {
    var cache2 = createCache(options);
    cache2.sheet.speedy = function(value) {
      this.isSpeedy = value;
    };
    cache2.compat = true;
    var css2 = function css3() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      var serialized = serializeStyles(args, cache2.registered, void 0);
      insertStyles(cache2, serialized, false);
      return cache2.key + "-" + serialized.name;
    };
    var keyframes2 = function keyframes3() {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      var serialized = serializeStyles(args, cache2.registered);
      var animation = "animation-" + serialized.name;
      insertWithoutScoping(cache2, {
        name: serialized.name,
        styles: "@keyframes " + animation + "{" + serialized.styles + "}"
      });
      return animation;
    };
    var injectGlobal2 = function injectGlobal3() {
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      var serialized = serializeStyles(args, cache2.registered);
      insertWithoutScoping(cache2, serialized);
    };
    var cx2 = function cx3() {
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        args[_key4] = arguments[_key4];
      }
      return merge(cache2.registered, css2, classnames(args));
    };
    return {
      css: css2,
      cx: cx2,
      injectGlobal: injectGlobal2,
      keyframes: keyframes2,
      hydrate: function hydrate2(ids) {
        ids.forEach(function(key) {
          cache2.inserted[key] = true;
        });
      },
      flush: function flush2() {
        cache2.registered = {};
        cache2.inserted = {};
        cache2.sheet.flush();
      },
      sheet: cache2.sheet,
      cache: cache2,
      getRegisteredStyles: getRegisteredStyles.bind(null, cache2.registered),
      merge: merge.bind(null, cache2.registered, css2)
    };
  };
  var classnames = function classnames2(args) {
    var cls = "";
    for (var i = 0; i < args.length; i++) {
      var arg = args[i];
      if (arg == null) continue;
      var toAdd = void 0;
      switch (typeof arg) {
        case "boolean":
          break;
        case "object": {
          if (Array.isArray(arg)) {
            toAdd = classnames2(arg);
          } else {
            toAdd = "";
            for (var k in arg) {
              if (arg[k] && k) {
                toAdd && (toAdd += " ");
                toAdd += k;
              }
            }
          }
          break;
        }
        default: {
          toAdd = arg;
        }
      }
      if (toAdd) {
        cls && (cls += " ");
        cls += toAdd;
      }
    }
    return cls;
  };

  // node_modules/@emotion/css/dist/emotion-css.esm.js
  var _createEmotion = createEmotion({
    key: "css"
  });
  var flush = _createEmotion.flush;
  var hydrate = _createEmotion.hydrate;
  var cx = _createEmotion.cx;
  var merge2 = _createEmotion.merge;
  var getRegisteredStyles2 = _createEmotion.getRegisteredStyles;
  var injectGlobal = _createEmotion.injectGlobal;
  var keyframes = _createEmotion.keyframes;
  var css = _createEmotion.css;
  var sheet = _createEmotion.sheet;
  var cache = _createEmotion.cache;

  // node_modules/ramda/es/internal/_isPlaceholder.js
  function _isPlaceholder(a) {
    return a != null && typeof a === "object" && a["@@functional/placeholder"] === true;
  }

  // node_modules/ramda/es/internal/_curry1.js
  function _curry1(fn) {
    return function f1(a) {
      if (arguments.length === 0 || _isPlaceholder(a)) {
        return f1;
      } else {
        return fn.apply(this, arguments);
      }
    };
  }

  // node_modules/ramda/es/internal/_curry2.js
  function _curry2(fn) {
    return function f2(a, b) {
      switch (arguments.length) {
        case 0:
          return f2;
        case 1:
          return _isPlaceholder(a) ? f2 : _curry1(function(_b) {
            return fn(a, _b);
          });
        default:
          return _isPlaceholder(a) && _isPlaceholder(b) ? f2 : _isPlaceholder(a) ? _curry1(function(_a) {
            return fn(_a, b);
          }) : _isPlaceholder(b) ? _curry1(function(_b) {
            return fn(a, _b);
          }) : fn(a, b);
      }
    };
  }

  // node_modules/ramda/es/internal/_isNumber.js
  function _isNumber(x) {
    return Object.prototype.toString.call(x) === "[object Number]";
  }

  // node_modules/ramda/es/range.js
  var range = /* @__PURE__ */ _curry2(function range2(from2, to) {
    if (!(_isNumber(from2) && _isNumber(to))) {
      throw new TypeError("Both arguments to range must be numbers");
    }
    var result = Array(from2 < to ? to - from2 : 0);
    var finish = from2 < 0 ? to + Math.abs(from2) : to - from2;
    var idx = 0;
    while (idx < finish) {
      result[idx] = idx + from2;
      idx += 1;
    }
    return result;
  });
  var range_default = range;

  // components/constants.js
  var BEAD = "bead";
  var BIG = "big";
  var BIG_EYE = "bigEye";
  var SMALL = "small";
  var COCKROACH = "cockroach";
  var TIE = "Tie";
  var ANDAR = "Andar";
  var BAHAR = "Bahar";
  var OPACITY_LOW = 0.65;
  var OPACITY_HIGH = 0.85;

  // components/animations.js
  var ANIMATION_DURATION = 700;
  var slideInLeft = keyframes`
  from {
    transform: translateX(-50vw);
  }
  to {
    transform: translateX(0);
  }
`;
  var slideOutLeft = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50vw);
  }
`;
  var slitInVerticalAnimation = keyframes`
  0% {
    transform: translateZ(-800px) rotateY(90deg);
    opacity: 0;
  }
  54% {
    transform: translateZ(-160px) rotateY(87deg);
    opacity: 1;
  }
  100% {
    transform: translateZ(0) rotateY(0);
  }
`;
  var slitInVerticalRotateAnimation = keyframes`
  0% {
    transform: translateZ(-800px) rotateY(90deg) rotateZ(0);
    opacity: 0;
  }
  54% {
    transform: translateZ(-160px) rotateY(87deg) rotateZ(5deg);
    opacity: 1;
  }
  100% {
    transform: translateZ(0) rotateY(-10deg) rotateZ(10deg);
  }
`;
  var fadeInTopAnimation = keyframes`
  0% {
    transform: translateY(-50px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;
  var fadeOutTopAnimation = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-50px);
    opacity: 0;
  }
`;
  var fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;
  var svgPulseAnimation = keyframes`
  from {
    fill-opacity: ${OPACITY_LOW};
  } to {
    fill-opacity: ${OPACITY_HIGH};
  }
`;
  var svgGlowingAnimation = keyframes`
  from {
    fill-opacity: ${OPACITY_HIGH};
  } to {
    fill-opacity: 1;
  }
`;
  var svgGlowingAnimationForPatternedBg = keyframes`
  from {
    fill-opacity: ${OPACITY_LOW};
  } to {
    fill-opacity: ${OPACITY_HIGH};
  }
`;
  var slideInLeftClassName = css`
  animation: ${slideInLeft} ${ANIMATION_DURATION}ms
    cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
`;
  var slideOutLeftClassName = css`
  animation: ${slideOutLeft} ${ANIMATION_DURATION}ms
    cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
`;
  var slitInVerticalClassName = css`
  animation: ${slitInVerticalAnimation} ${ANIMATION_DURATION}ms ease-out both;
`;
  var slitInVerticalRotateClassName = css`
  animation: ${slitInVerticalRotateAnimation} ${ANIMATION_DURATION}ms ease-out
    both;
`;
  var fadeInTopAnimClassName = css`
  animation: ${fadeInTopAnimation} ${ANIMATION_DURATION}ms
    cubic-bezier(0.39, 0.575, 0.565, 1) both;
`;
  var fadeOutTopAnimClassName = css`
  animation: ${fadeOutTopAnimation} ${ANIMATION_DURATION}ms
    cubic-bezier(0.39, 0.575, 0.565, 1) both;
`;
  var fadeOutAnimClassName = css`
  animation: ${fadeIn} ${ANIMATION_DURATION}ms ease-out both reverse;
`;

  // components/style.js
  var fadeInClassName = css(`
  opacity: 0;
  animation: ${fadeIn} 0.27s forwards;
`);
  var pulseClassName = css(`
  animation-iteration-count: infinite;
  animation-direction: alternate;
  animation-duration: 1s;
`);

  // components/CircleT.js
  var import_mithril = __toESM(require_mithril());

  // components/utils.js
  var getColor = (gameId, winningHand) => {
    return {
      Andar: "#ce1822",
      Bahar: "#1a5dc6"
    }[winningHand];
  };

  // components/CircleT.js
  var CircleT = {
    view: function(vnode) {
      const {
        coordinates,
        WinningHand,
        gameId,
        textColor = "#000"
      } = vnode.attrs;
      const [y, x] = coordinates;
      return (0, import_mithril.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          width: "1",
          height: "1",
          x,
          y
        },
        [
          (0, import_mithril.default)("rect", {
            x: 1,
            y: 1,
            fill: "rgba(255, 255, 255, 0.9)",
            width: 23,
            height: 23
          }),
          (0, import_mithril.default)("circle", {
            opacity: 1,
            cx: 12,
            cy: 12,
            r: 10,
            fill: getColor(gameId, WinningHand)
          }),
          (0, import_mithril.default)(
            "text",
            {
              x: "50%",
              y: "50%",
              dy: "0.35em",
              // Adjust this value as needed to fine-tune vertical centering
              dx: "-0.3em",
              // Adjust this value as needed to fine-tune vertical centering
              fill: "rgba(255, 255, 255, 0.8)"
            },
            WinningHand === "Bahar" ? "B" : "A"
          )
        ]
      );
    }
  };
  var CircleT_default = CircleT;

  // components/Circle.js
  var import_mithril2 = __toESM(require_mithril());
  var Circle = {
    view: function(vnode) {
      const {
        coordinates,
        WinningHand,
        gameId,
        textColor = "#000"
      } = vnode.attrs;
      const [y, x] = coordinates;
      return (0, import_mithril2.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          width: "1",
          height: "1",
          x,
          y
        },
        [
          (0, import_mithril2.default)("rect", {
            x: 1,
            y: 1,
            fill: "rgba(255, 255, 255, 0.9)",
            width: 23,
            height: 23
          }),
          (0, import_mithril2.default)("circle", {
            opacity: 1,
            cx: 12,
            cy: 12,
            r: 10,
            fill: getColor(gameId, WinningHand)
          })
        ]
      );
    }
  };
  var Circle_default = Circle;

  // components/Ring.js
  var import_mithril3 = __toESM(require_mithril());
  var Ring = {
    view: ({ attrs }) => {
      const {
        coordinates: [y, x],
        WinningHand,
        isBankerPair,
        isPlayerPair,
        isNaturalHand,
        tieCount,
        style,
        className,
        gameId,
        textColor = "#FFF"
      } = attrs;
      return (0, import_mithril3.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          width: "1",
          height: "1",
          x,
          y,
          style,
          class: className
        },
        [
          (0, import_mithril3.default)("rect", {
            x: 1,
            y: 1,
            fill: "rgba(255, 255, 255, 0.9)",
            width: 23,
            height: 23
          }),
          isNaturalHand && (0, import_mithril3.default)("circle", {
            cx: "12",
            cy: "12",
            r: "5",
            fill: "#ffd400"
          }),
          (0, import_mithril3.default)("circle", {
            cx: "12",
            cy: "12",
            r: "7",
            fill: "rgba(255, 255, 255, 0.0)",
            stroke: getColor(gameId, WinningHand),
            style: "stroke-width: 3;"
          }),
          tieCount && (0, import_mithril3.default)("rect", {
            x: "2",
            y: "10.5",
            width: "20",
            height: "3",
            transform: "translate(-5 12) rotate(-45)",
            fill: getColor(gameId, "Tie")
          }),
          isBankerPair && (0, import_mithril3.default)("circle", {
            cx: "5.5",
            cy: "7.5",
            r: "3",
            fill: getColor(gameId, "Andar"),
            strokeWidth: "1.5",
            stroke: "#fff"
          }),
          isPlayerPair && (0, import_mithril3.default)("circle", {
            cx: "17.5",
            cy: "16.5",
            r: "3",
            fill: getColor(gameId, "Bahar"),
            strokeWidth: "1.5",
            stroke: "#fff"
          }),
          (0, import_mithril3.default)(
            "text",
            {
              x: "50%",
              y: "50%",
              textAnchor: "middle",
              dominantBaseline: "central",
              fontSize: "12"
            },
            tieCount > 1 ? tieCount : ""
          )
        ]
      );
    }
  };
  var Ring_default = Ring;

  // components/Slash.js
  var import_mithril4 = __toESM(require_mithril());
  var Slash = {
    view: ({ attrs: { coordinates, WinningHand, style, className, gameId } }) => {
      const [y, x] = coordinates;
      return (0, import_mithril4.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          width: "1",
          height: "1",
          x,
          y,
          style,
          class: className,
          "data-winner": WinningHand
        },
        [
          (0, import_mithril4.default)("rect", {
            x: 1,
            y: 1,
            fill: "rgba(255, 255, 255, 0.9)",
            width: 23,
            height: 23
          }),
          (0, import_mithril4.default)("rect", {
            x: "2",
            y: "10.5",
            width: "20",
            height: "3",
            transform: "translate(-5 12) rotate(-45)",
            fill: getColor(gameId, WinningHand)
          })
        ]
      );
    }
  };
  var Slash_default = Slash;

  // components/Dot.js
  var import_mithril5 = __toESM(require_mithril());
  var Dot = {
    view: ({ attrs }) => {
      const [y, x] = attrs.coordinates;
      return (0, import_mithril5.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          width: 1,
          height: 1,
          x,
          y
        },
        // Uncomment the circle below to render a circle instead
        // m('circle', {
        //   opacity: 0.1,
        //   cx: 12,
        //   cy: 12,
        //   r: 2,
        //   fill: '#000',
        // }),
        (0, import_mithril5.default)("rect", {
          x: 1,
          y: 1,
          fill: "rgba(255, 255, 255, 0.9)",
          width: 23,
          height: 23
        })
      );
    }
  };
  var Dot_default = Dot;

  // components/SvgRoadComponents.js
  var importLazy = require_import_lazy();
  var anime = importLazy(() => require_anime())();
  var itemMap = {
    [BEAD]: CircleT_default,
    [BIG]: CircleT_default,
    [BIG_EYE]: Ring_default,
    [SMALL]: Circle_default,
    [COCKROACH]: Slash_default
  };
  function getXOffset({ fixedColumns, firstEmptyColumn, zoomed }) {
    console.log(fixedColumns, firstEmptyColumn, zoomed);
    if (!zoomed)
      return firstEmptyColumn < fixedColumns ? 0 : fixedColumns - (firstEmptyColumn + 1);
    if (firstEmptyColumn < zoomed) return 0;
    return zoomed - firstEmptyColumn - 1;
  }
  var SvgRoadComponent = {
    view: ({ attrs }) => {
      const {
        role,
        // role for the type of road (e.g., BEAD, BIG),
        withBackground,
        // withBackground for background color,
        road: { rows, columns, items, firstEmptyColumn = 0 },
        // road for the road data,
        columns: fixedColumns,
        rows: fixedRows,
        minColumns,
        previews,
        gridCellSpan,
        PreviewContext = {},
        gameId,
        zoomed = false
      } = attrs;
      const previewPlayer = PreviewContext.preview || null;
      const adjustedColumns = fixedColumns || columns;
      const adjustedRows = fixedRows || rows;
      const minColumnsCount = Math.max(minColumns, columns);
      const rowsCount = Math.max(adjustedRows, rows);
      const columnsCount = Math.max(adjustedColumns, minColumnsCount);
      const adjustedRowsCount = rowsCount + rowsCount % gridCellSpan;
      const adjustedColumnsCount = columnsCount + columnsCount % gridCellSpan;
      const Item = itemMap[role];
      const ITEM_TEXT_COLOR = role === BIG ? "#FFF" : void 0;
      const xOffset = getXOffset({
        fixedColumns,
        columnsCount: adjustedColumnsCount,
        firstEmptyColumn,
        zoomed
      });
      console.log("XOffset=", xOffset);
      const placeholdersCoordinates = (() => {
        const itemsPositions = items.map(
          ({ coordinates: coordinates2 }) => coordinates2[0] + coordinates2[1] * adjustedRows
        );
        const coordinates = [];
        const nbColumns = Math.max(adjustedColumns, columns);
        let forPreviewExcluded = false;
        range_default(0, adjustedRows).forEach(
          (_y) => range_default(0, nbColumns).forEach((_x) => {
            const placeholderPosition = _y + _x * adjustedRows;
            if (itemsPositions.includes(placeholderPosition)) {
              return;
            }
            if (!forPreviewExcluded && previewPlayer && previews[previewPlayer][role]) {
              const previewCoordinates = previews[previewPlayer][role].coordinates;
              if (placeholderPosition === previewCoordinates[0] + previewCoordinates[1] * adjustedRows) {
                forPreviewExcluded = true;
                return;
              }
            }
            coordinates.push([_y, _x]);
          })
        );
        return coordinates;
      })();
      return (0, import_mithril6.default)(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: `0 0 ${adjustedColumnsCount + xOffset} ${adjustedRowsCount}`,
          width: adjustedColumnsCount + xOffset,
          height: adjustedRowsCount
        },
        (0, import_mithril6.default)(
          "svg",
          {
            "data-zoom": true,
            viewBox: `0 0 ${adjustedColumnsCount} ${adjustedRowsCount}`,
            x: 0 + xOffset,
            y: 0,
            width: adjustedColumnsCount,
            height: adjustedRowsCount
          },
          withBackground && (0, import_mithril6.default)("rect", {
            x: 0,
            y: 0,
            fill: "#121539",
            width: adjustedColumnsCount,
            height: adjustedRowsCount
          }),
          placeholdersCoordinates.map(
            ([y, x]) => (0, import_mithril6.default)(Dot_default, {
              key: `${y}-${x}`,
              coordinates: [y, x]
            })
          ),
          items.map(
            (item) => (0, import_mithril6.default)(Item, {
              key: item.roundId,
              ...item,
              className: fadeInClassName,
              gameId,
              textColor: ITEM_TEXT_COLOR
            })
          ),
          previewPlayer && previews[previewPlayer][role] && (0, import_mithril6.default)(Item, {
            ...previews[previewPlayer][role],
            className: cx(fadeInClassName, pulseClassName),
            gameId
          })
        )
      );
    }
  };
  var SvgRoadComponents_default = SvgRoadComponent;

  // components/roads/beadRoad.js
  var ROWS_COUNT = 10;
  var COLUMNS_COUNT = 30;
  function getBeadRowsAndColumns(acc) {
    const count = acc.items.length;
    const rows = ROWS_COUNT;
    let columns = Math.ceil(count / ROWS_COUNT);
    columns = columns < COLUMNS_COUNT ? COLUMNS_COUNT : columns;
    if (columns > COLUMNS_COUNT) {
      const diff = columns * rows - count;
      if (diff < ROWS_COUNT) columns += 1;
    }
    return {
      rows,
      // Total rows in the grid
      columns,
      // Total columns in the grid
      count,
      // Total number of items
      firstEmptyColumn: Math.ceil(count / ROWS_COUNT)
      // The first column that has an empty slot
    };
  }
  function getBeadItemCoordinates(prev2) {
    if (prev2 == null) return [0, 0];
    const [r, c] = prev2;
    return +r < ROWS_COUNT - 1 ? [+r + 1, +c] : [0, +c + 1];
  }
  function mapBeadItemCoordinates(acc, item) {
    const prevItem = acc.items[acc.items.length - 1];
    return {
      ...item,
      // Copy the existing properties of the item
      coordinates: getBeadItemCoordinates((prevItem || {}).coordinates)
      // Calculate the coordinates for this item
    };
  }
  function plotBeadItems(acc, { ..._item }) {
    const items = [...acc.items, mapBeadItemCoordinates(acc, _item)];
    const item = mapBeadItemCoordinates(acc, _item);
    const updatedAcc = {
      ...acc,
      // Copy the existing accumulator properties
      items,
      // Add the new item to the items array
      ...getBeadRowsAndColumns({ ...acc, items }),
      // Recalculate the grid layout with the updated items
      latest: item
      // Store the latest item for reference
    };
    return updatedAcc;
  }

  // components/roads/bigRoad.js
  var import_immutability_helper = __toESM(require_immutability_helper());

  // components/roads/helpers.js
  function createRowsMatrix(r) {
    const matrix = {};
    for (let i = 0; i < r; i++) {
      const row = [];
      matrix[i] = row;
    }
    return matrix;
  }
  function isEmptyObj(obj) {
    return Object.keys(obj).length === 0;
  }
  function isEmptySpot([r, c], matrix) {
    try {
      return isEmptyObj(matrix[r][c]);
    } catch (e) {
      return false;
    }
  }
  function clip(x, max) {
    return x > max ? max : x;
  }
  function addOne(x) {
    return +x + 1;
  }
  function identity(x) {
    return +x;
  }
  function alwaysZero() {
    return 0;
  }
  function bimap([f, g]) {
    return ([a, b]) => [f(a), g(b)];
  }

  // components/roads/bigRoad.js
  var ROWS_COUNT2 = 6;
  var bigRoadCoordinatesMap = {
    Init: [alwaysZero, alwaysZero],
    // Initial coordinates
    "Andar-Andar": [addOne, identity],
    // Increment row, keep column the same
    "Andar-Bahar": [alwaysZero, identity],
    // No row increment, keep column the same
    "Bahar-Bahar": [addOne, identity],
    // Increment row, keep column the same
    "Bahar-Andar": [alwaysZero, identity]
    // No row increment, keep column the same
  };
  function getBigRowsAndColumns({ columns, items, firstEmptyColumn = 0 }, isPop) {
    const [prev2] = items.slice(-1);
    const [, c] = prev2.coordinates;
    if (!isPop) items[items.length - 1].addsColumn = c === columns - 1;
    if (c === columns - 1) {
      columns += 1;
    }
    return {
      rows: ROWS_COUNT2,
      // Total rows
      columns,
      // Updated columns count
      firstEmptyColumn: c < firstEmptyColumn ? firstEmptyColumn : c + 1,
      // Determine the first empty column
      count: items.length
      // Total number of items
    };
  }
  function findNextEmptySpot([r, c], rowsMatrix) {
    if (!rowsMatrix[r][c + 1] || isEmptySpot([r, c + 1], rowsMatrix)) {
      return [r, c + 1];
    }
    return findNextEmptySpot([r, c + 1], rowsMatrix);
  }
  function findFirstEmptySpot([r, c], rowsMatrix) {
    if (c === 0) return [r, c];
    if (!rowsMatrix[r][c - 1]) {
      return findFirstEmptySpot([r, c - 1], rowsMatrix);
    }
    return [r, c];
  }
  function mapBigItemCoordinates(item, temp, rows, rowsMatrix) {
    const [_r, c] = temp;
    const r = clip(_r, rows - 1);
    if (!rowsMatrix[r][c] || isEmptySpot([r, c], rowsMatrix)) {
      if (r === 0 && c > 0) {
        item.coordinates = findFirstEmptySpot([r, c], rowsMatrix);
      } else {
        item.coordinates = [r, c];
      }
    } else if (_r >= rows) {
      item.coordinates = findNextEmptySpot([r, c], rowsMatrix);
    } else {
      item.coordinates = findNextEmptySpot(
        [r - 1 < 0 ? r : r - 1, c],
        rowsMatrix
      );
    }
  }
  var getTieItem = (item, prev2) => ({
    ...item,
    ...prev2,
    tieCount: (prev2.tieCount || 0) + 1
    // Increment tie count
  });
  var getRowMatrix = (acc) => ({
    ...acc.rowsMatrix || createRowsMatrix(acc.rows, acc.columns)
    // Create rows matrix if not already present
  });
  var getColumnsMatrix = (acc) => [...acc.columnsMatrix || []];
  var getFirstResult = (lastResultWasTie, prev2) => lastResultWasTie ? prev2.color || TIE : prev2.WinningHand;
  function plotBigItems(acc, { ...item }) {
    const items = [...acc.items];
    const prev2 = items.pop();
    let rowsMatrix = getRowMatrix(acc);
    let columnsMatrix = getColumnsMatrix(acc);
    if (prev2) {
      const previousResultWasTie = prev2.WinningHand === TIE;
      if (item.WinningHand === TIE) {
        item = getTieItem(item, prev2);
        items.push(item);
      } else {
        const first = getFirstResult(previousResultWasTie, prev2);
        const key = `${first}-${item.WinningHand}`;
        mapBigItemCoordinates(
          item,
          bimap(bigRoadCoordinatesMap[key])(prev2.coordinates),
          // Map coordinates using the big road map
          acc.rows,
          rowsMatrix
        );
        items.push(prev2);
        items.push(item);
        if (item.WinningHand !== prev2.WinningHand) {
          columnsMatrix = [...columnsMatrix, [{ ...item, derived: {} }]];
        } else if (columnsMatrix[columnsMatrix.length - 1]) {
          columnsMatrix = (0, import_immutability_helper.default)(columnsMatrix, {
            [columnsMatrix.length - 1]: {
              $push: [
                // Add to the current column
                {
                  ...item,
                  derived: {}
                }
              ]
            }
          });
        }
      }
    } else {
      item.coordinates = [0, 0];
      if (item.WinningHand === TIE) {
        item.tieCount = 1;
        item.color = TIE;
        columnsMatrix = [...columnsMatrix, []];
      } else {
        columnsMatrix = [...columnsMatrix, [item]];
      }
      items.push(item);
    }
    const [r, c] = item.coordinates;
    rowsMatrix = { ...rowsMatrix, [r]: { ...rowsMatrix[r], [c]: { ...item } } };
    return {
      ...acc,
      items,
      // Updated list of items
      rowsMatrix,
      // Updated rows matrix
      columnsMatrix,
      // Updated columns matrix
      ...getBigRowsAndColumns({ ...acc, rowsMatrix, items }, false),
      // Update grid properties
      latest: { ...item }
      // Store the latest item
    };
  }

  // components/roads/derivedRoad.js
  function canPush([r, c], columnsMatrix) {
    return columnsMatrix.length > c + 1 || columnsMatrix[c] && columnsMatrix[c].length > r;
  }
  function mapItem(startFrom, skip, matrix, name) {
    const [curr] = matrix.slice(-1);
    if (curr.length === 1) {
      const currItem = curr[0];
      if (currItem.derived[name]) return;
      const cols = matrix.slice(-(skip + 3));
      if (cols.length < skip + 3) cols.unshift([]);
      const [a] = cols;
      const [b] = cols.slice(-2);
      currItem.derived[name] = true;
      return a.length === b.length ? { roundId: currItem.roundId, WinningHand: ANDAR } : { roundId: currItem.roundId, WinningHand: BAHAR };
    }
    const [prev2] = matrix.slice(-(skip + 2));
    const row = curr.length - 1;
    const item = curr[row];
    if (item.derived[name]) return;
    item.derived[name] = true;
    return (prev2[row] || {}).WinningHand === (prev2[row - 1] || {}).WinningHand ? { roundId: item.roundId, WinningHand: ANDAR } : { roundId: item.roundId, WinningHand: BAHAR };
  }
  function plotDerivedItems({
    startFrom = [1, 1],
    skip = 0,
    columnsMatrix,
    name
  }) {
    return (acc) => {
      if (canPush(startFrom, columnsMatrix)) {
        const item = mapItem(startFrom, skip, columnsMatrix, name);
        if (!item) return acc;
        const big = plotBigItems(acc, item);
        return {
          ...acc,
          ...big
        };
      }
      return {
        ...acc,
        items: []
      };
    };
  }

  // components/roads/index.js
  var ROWS_COUNT3 = 6;
  var COLUMNS_COUNT2 = 12;
  var INITIAL_BEAD_ROAD_STATE = {
    items: [],
    rows: ROWS_COUNT3,
    columns: COLUMNS_COUNT2,
    count: 0
  };
  var INITIAL_BIG_ROAD_STATE = {
    items: [],
    rows: ROWS_COUNT3,
    columns: COLUMNS_COUNT2,
    count: 0
  };
  var INITIAL_BIG_EYE_ROAD_STATE = {
    items: [],
    rows: ROWS_COUNT3,
    columns: COLUMNS_COUNT2,
    count: 0
  };
  var INITIAL_SMALL_ROAD_STATE = {
    items: [],
    rows: ROWS_COUNT3,
    columns: COLUMNS_COUNT2,
    count: 0
  };
  var INITIAL_COCKROACH_ROAD_STATE = {
    items: [],
    rows: ROWS_COUNT3,
    columns: COLUMNS_COUNT2,
    count: 0
  };
  var INITIAL_STATE = {
    bead: INITIAL_BEAD_ROAD_STATE,
    big: INITIAL_BIG_ROAD_STATE,
    bigEye: INITIAL_BIG_EYE_ROAD_STATE,
    small: INITIAL_SMALL_ROAD_STATE,
    cockroach: INITIAL_COCKROACH_ROAD_STATE,
    results: []
  };
  function getRoads(items, prevState = INITIAL_STATE) {
    const { preview, ...state2 } = prevState;
    return items.reduce(
      (acc, r) => {
        if (typeof r === "undefined") return acc;
        const bead = plotBeadItems(acc.bead, r);
        const big = plotBigItems(acc.big, r);
        const bigEye = plotDerivedItems({
          startFrom: [1, 1],
          skip: 0,
          columnsMatrix: big.columnsMatrix,
          name: BIG_EYE
        })(acc.bigEye, r);
        const small = plotDerivedItems({
          startFrom: [1, 2],
          skip: 1,
          columnsMatrix: big.columnsMatrix,
          name: SMALL
        })(acc.small, r);
        const cockroach = plotDerivedItems({
          startFrom: [1, 3],
          skip: 2,
          columnsMatrix: big.columnsMatrix,
          name: COCKROACH
        })(acc.cockroach, r);
        return {
          ...acc,
          bead,
          big,
          bigEye,
          small,
          cockroach
        };
      },
      {
        ...state2
        // Start with the existing state
      }
    );
  }
  function getAndarPreview() {
    return {
      WinningHand: ANDAR,
      // Set winning hand to "Andar"
      CardHandValue: "A",
      // Example card value
      roundId: "preview"
      // Identifier for preview round
    };
  }
  function getBaharPreview() {
    return {
      WinningHand: BAHAR,
      // Set winning hand to "Bahar"
      CardHandValue: "B",
      // Example card value
      roundId: "preview"
      // Identifier for preview round
    };
  }
  function getPreviews(roads) {
    const bahar = getRoads([getBaharPreview()], roads);
    const andar = getRoads([getAndarPreview()], roads);
    return {
      Bahar: {
        [BEAD]: bahar.bead.latest,
        [BIG]: bahar.big.latest,
        [BIG_EYE]: bahar.bigEye.latest,
        [SMALL]: bahar.small.latest,
        [COCKROACH]: bahar.cockroach.latest
      },
      Andar: {
        [BEAD]: andar.bead.latest,
        [BIG]: andar.big.latest,
        [BIG_EYE]: andar.bigEye.latest,
        [SMALL]: andar.small.latest,
        [COCKROACH]: andar.cockroach.latest
      }
    };
  }

  // index.js
  var INIT_STATE = {
    roads: {
      bead: {
        items: [],
        rows: 6,
        columns: 30,
        count: 0
      },
      big: {
        items: [],
        rows: 6,
        columns: 30,
        count: 0,
        firstEmptyColumn: 0,
        columnsMatrix: []
      },
      bigEye: {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
        firstEmptyColumn: 0,
        columnsMatrix: []
      },
      small: {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
        firstEmptyColumn: 0,
        columnsMatrix: []
      },
      cockroach: {
        items: [],
        rows: 6,
        columns: 20,
        count: 0,
        firstEmptyColumn: 0,
        columnsMatrix: []
      },
      results: []
      // Array to store results ("Andar" or "Bahar")
    },
    counters: {
      andar: 0,
      bahar: 0
    },
    trends: {
      andar: "",
      bahar: ""
    },
    betting: {
      tableId: "123",
      firstBet: {
        min: 100,
        max: 1e3
      },
      secondBet: {
        min: 200,
        max: 2e3
      }
    }
  };
  var state = INIT_STATE;
  function regenerateRoads(result) {
    const { bead, big, bigEye, small, cockroach } = state.roads;
    state.roads.bead = plotBeadItems(bead, result);
    state.roads.big = plotBigItems(big, result);
    state.roads.bigEye = plotDerivedItems({
      startFrom: [1, 1],
      skip: 0,
      columnsMatrix: state.roads.big.columnsMatrix,
      name: "bigEye"
    })(bigEye, result);
    state.roads.small = plotDerivedItems({
      startFrom: [1, 2],
      skip: 1,
      columnsMatrix: state.roads.big.columnsMatrix,
      name: "small"
    })(small, result);
    state.roads.cockroach = plotDerivedItems({
      startFrom: [1, 3],
      skip: 2,
      columnsMatrix: state.roads.big.columnsMatrix,
      name: "cockroach"
    })(cockroach, result);
    state.roads.results.push(result);
    console.log("Updated roads:", state.roads);
    state.counters.andar = state.roads.results.filter(
      (item) => item.WinningHand === "Andar"
    ).length;
    state.counters.bahar = state.roads.results.filter(
      (item) => item.WinningHand === "Bahar"
    ).length;
    state.trends.andar = (100 * state.counters.andar / state.roads.results.length).toFixed(2);
    state.trends.bahar = (100 * state.counters.bahar / state.roads.results.length).toFixed(2);
    import_mithril7.default.redraw();
  }
  var MyApp = {
    oncreate: () => {
      console.log("App created");
      const app = document.getElementById("app");
      window.addEventListener("keydown", handleKeyDown);
      var lastKey = 13;
      function handleKeyDown(event) {
        switch (event.keyCode) {
          case 13:
            switch (lastKey) {
              case 49:
              // 1 key
              case 97:
                console.log("Andar Wins");
                showAndarWin();
                break;
              case 50:
              // 2 key
              case 98:
                console.log("Bahar Wins");
                showBaharWin();
                break;
              case 8:
              // Backspace key
              case 46:
                switch (state.roads.results.length) {
                  case 0:
                    console.log("No last win to clear");
                    break;
                  case 1:
                    clearRoads();
                    break;
                  default:
                    const lastResult = state.roads.results.pop();
                    const saveResults = [...state.roads.results];
                    clearRoads();
                    saveResults.forEach((result) => regenerateRoads(result));
                }
                break;
              case 189:
              // Minus key
              case 109:
                console.log("Clear Roads");
                clearRoads();
                break;
              default:
                break;
            }
            lastKey = event.keyCode;
            break;
          case 49:
          // 1 key
          case 97:
            lastKey = event.keyCode;
            break;
          case 50:
          // 2 key
          case 98:
            lastKey = event.keyCode;
            break;
          case 189:
          // Minus key
          case 109:
            lastKey = event.keyCode;
            break;
          case 8:
          // Backspace key
          case 46:
            lastKey = event.keyCode;
            break;
          default:
            break;
        }
      }
      function clearRoads() {
        state.roads.bead = {
          items: [],
          rows: 6,
          columns: 30,
          count: 0
        };
        state.roads.big = {
          items: [],
          rows: 6,
          columns: 30,
          count: 0
        };
        state.roads.bigEye = {
          items: [],
          rows: 6,
          columns: 20,
          count: 0
        };
        state.roads.small = {
          items: [],
          rows: 6,
          columns: 20,
          count: 0
        };
        state.roads.cockroach = {
          items: [],
          rows: 6,
          columns: 20,
          count: 0
        };
        state.roads.results = [];
        state.counters.andar = 0;
        state.counters.bahar = 0;
        state.trends.andar = "";
        state.trends.bahar = "";
        console.log("Updated roads on Clear Roads:", state.roads);
        import_mithril7.default.redraw();
      }
      function showAndarLastWin() {
        const andarLastWinElement = document.querySelector(".last-win-andar");
        const baharLastWinElement = document.querySelector(".last-win-bahar");
        baharLastWinElement.classList.remove("visible");
        andarLastWinElement.classList.add("visible");
      }
      function showBaharLastWin() {
        const andarLastWinElement = document.querySelector(".last-win-andar");
        const baharLastWinElement = document.querySelector(".last-win-bahar");
        andarLastWinElement.classList.remove("visible");
        baharLastWinElement.classList.add("visible");
      }
      function showAndarWin() {
        const andarWinElement = document.querySelector(".andar-wins");
        andarWinElement.classList.add("visible");
        setTimeout(() => {
          andarWinElement.classList.remove("visible");
          const roundId = state.roads.results.length + 1;
          regenerateRoads({
            roundId,
            WinningHand: "Andar"
          });
          showAndarLastWin();
        }, 2e3);
      }
      function showBaharWin() {
        const baharWinElement = document.querySelector(".bahar-wins");
        baharWinElement.classList.add("visible");
        setTimeout(() => {
          baharWinElement.classList.remove("visible");
          const roundId = state.roads.results.length + 1;
          regenerateRoads({
            roundId,
            WinningHand: "Bahar"
          });
          showBaharLastWin();
        }, 2e3);
      }
      function getScaleRatio() {
        const { innerWidth, innerHeight } = window;
        const r = Math.min(innerWidth / 1920, innerHeight / 1080);
        window.scaleRatio = r;
        return r;
      }
      function scaleUI() {
        const ratio = getScaleRatio();
        app.style.transform = `scale(${ratio})`;
      }
      function setupResponsive() {
        var timeout;
        window.addEventListener(
          "resize",
          function() {
            if (timeout) {
              window.cancelAnimationFrame(timeout);
            }
            timeout = window.requestAnimationFrame(scaleUI);
          },
          false
        );
        scaleUI();
      }
      setupResponsive();
      const styleTag = document.createElement("style");
      styleTag.innerHTML = `
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap');

        * {
            box-sizing: border-box;
            list-style: none;
            font-family: 'Roboto', sans-serif;
            font-weight: 700;
            font-size: 13px;

        }
        html,body,#app,#root{
            width:100%;
            height:100%;
            margin:0;
        }
        body {
            position:relative;
            display:flex;
            align-items:center;
            justify-content:center;
        }

        #app{
            width:1920px;
            height:1080px;
            flex:none;
            flex-shrink:0;
            transform-origin:center;
            overflow:hidden;
        }

        #root{
            background:transparent;
        }

    `;
      document.head.appendChild(styleTag);
    },
    view: function() {
      return (0, import_mithril7.default)("div", { class: "background-container" }, [
        (0, import_mithril7.default)("div", { class: "golden-border-container" }, [
          (0, import_mithril7.default)("div", { class: "game-title" }),
          (0, import_mithril7.default)("div", { class: "logo-right" }),
          (0, import_mithril7.default)("div", { class: "logo-left" }),
          (0, import_mithril7.default)("div", { class: "betting-box" }, [
            (0, import_mithril7.default)("div", { class: "table-id" }, state.betting.tableId),
            (0, import_mithril7.default)("div", { class: "firstbet-min" }, state.betting.firstBet.min),
            (0, import_mithril7.default)("div", { class: "firstbet-max" }, state.betting.firstBet.max),
            (0, import_mithril7.default)("div", { class: "secondbet-min" }, state.betting.secondBet.min),
            (0, import_mithril7.default)("div", { class: "secondbet-max" }, state.betting.secondBet.max)
          ]),
          (0, import_mithril7.default)("div", { class: "trend-box" }, [
            (0, import_mithril7.default)(
              "div",
              { class: "andar-trend" },
              state.trends.andar ? state.trends.andar + "%" : ""
            ),
            (0, import_mithril7.default)(
              "div",
              { class: "bahar-trend" },
              state.trends.bahar ? state.trends.bahar + "%" : ""
            )
          ]),
          (0, import_mithril7.default)("div", { class: "lastgame-box" }),
          (0, import_mithril7.default)("div", { class: "game-count-box" }, [
            (0, import_mithril7.default)("div", { class: "andar-count" }, state.counters.andar),
            (0, import_mithril7.default)("div", { class: "bahar-count" }, state.counters.bahar)
          ]),
          (0, import_mithril7.default)("div", { class: "legend-box" }),
          (0, import_mithril7.default)("div", { class: "andar-wins" }),
          (0, import_mithril7.default)("div", { class: "bahar-wins" }),
          (0, import_mithril7.default)("div", { class: "last-win-andar" }),
          (0, import_mithril7.default)("div", { class: "last-win-bahar" }),
          (0, import_mithril7.default)("div", { class: "big-road" }, [
            (0, import_mithril7.default)(SvgRoadComponents_default, {
              role: BIG,
              road: state.roads.big,
              columns: 30,
              rows: 6,
              minColumns: 30,
              gridCellSpan: 1,
              withBackground: false,
              previews: getPreviews(state.roads),
              PreviewContext: {},
              gameId: "game-123"
            })
          ]),
          (0, import_mithril7.default)("div", { class: "big-eye-road" }, [
            (0, import_mithril7.default)(SvgRoadComponents_default, {
              role: "bigEye",
              road: state.roads.bigEye,
              columns: 20,
              rows: 6,
              minColumns: 20,
              gridCellSpan: 1,
              withBackground: false,
              previews: getPreviews(state.roads),
              PreviewContext: {},
              gameId: "game-123"
            })
          ]),
          (0, import_mithril7.default)("div", { class: "small-road" }, [
            (0, import_mithril7.default)(SvgRoadComponents_default, {
              role: "small",
              road: state.roads.small,
              columns: 20,
              rows: 6,
              minColumns: 20,
              gridCellSpan: 1,
              withBackground: false,
              previews: getPreviews(state.roads),
              PreviewContext: {},
              gameId: "game-123"
            })
          ]),
          (0, import_mithril7.default)("div", { class: "cockroach-road" }, [
            (0, import_mithril7.default)(SvgRoadComponents_default, {
              role: "cockroach",
              road: state.roads.cockroach,
              columns: 20,
              rows: 6,
              minColumns: 20,
              gridCellSpan: 1,
              withBackground: false,
              previews: getPreviews(state.roads),
              PreviewContext: {},
              gameId: "game-123"
            })
          ])
        ])
      ]);
    }
  };
  import_mithril7.default.mount(document.getElementById("root"), MyApp);
})();
/*! Bundled license information:

animejs/lib/anime.cjs:
  (**
   * anime.js - CJS
   * @version v4.0.2
   * @author Julian Garnier
   * @license MIT
   * @copyright (c) 2025 Julian Garnier
   * @see https://animejs.com
   *)
*/
