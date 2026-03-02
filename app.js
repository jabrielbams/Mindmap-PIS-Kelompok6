/**
 * ══════════════════════════════════════════════
 *  MIND MAP ENGINE — Vanilla JS
 * ══════════════════════════════════════════════
 */

(function () {
  "use strict";

  // ─── DOM REFS ────────────────────────────────
  const container = document.getElementById("mindmap-container");
  const canvasWrapper = document.getElementById("canvas-wrapper");
  const nodesContainer = document.getElementById("nodes-container");
  const svg = document.getElementById("connections-svg");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalBadge = document.getElementById("modal-badge");
  const modalClose = document.getElementById("modal-close");
  const mapTitle = document.getElementById("map-title");
  const mapSubtitle = document.getElementById("map-subtitle");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const zoomResetBtn = document.getElementById("zoom-reset");
  const membersBtn = document.getElementById("members-btn");

  // ─── PALETTE ─────────────────────────────────
  const COLORS = [
    "#6366f1",
    "#34d399",
    "#fb923c",
    "#f472b6",
    "#22d3ee",
    "#facc15",
    "#f87171",
    "#a78bfa",
  ];

  // ─── STATE ───────────────────────────────────
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let isPanning = false;
  let startX = 0;
  let startY = 0;
  let nodeElements = {};
  let treeData = {};
  let expandedNodes = new Set();

  // ─── INIT ────────────────────────────────────
  function init() {
    mapTitle.textContent = MINDMAP_DATA.title || "Mind Map";
    mapSubtitle.textContent = MINDMAP_DATA.subtitle || "";

    buildTree();
    expandedNodes.add(treeData.root.id);
    layoutNodes();
    renderNodes();
    drawConnections();
    updateVisibility();
    centerView();
    bindEvents();
    addHint();
  }

  // ─── BUILD TREE STRUCTURE ────────────────────
  function buildTree() {
    const nodes = MINDMAP_DATA.nodes;
    const map = {};

    nodes.forEach((n) => {
      map[n.id] = { ...n, children: [], depth: 0 };
    });

    nodes.forEach((n) => {
      if (n.parent && map[n.parent]) {
        map[n.parent].children.push(map[n.id]);
      }
    });

    function setDepth(node, depth) {
      node.depth = depth;
      node.children.forEach((c) => setDepth(c, depth + 1));
    }

    const root = Object.values(map).find((n) => n.parent === null);
    if (root) setDepth(root, 0);

    treeData = { map, root };
  }

  // ─── MEASURE NODE DIMENSIONS ─────────────────
  function measureNode(node) {
    const fontSizes = { 0: 16.8, 1: 14.7, 2: 13.4, 3: 12.5 };
    const paddings = {
      0: { h: 64, v: 32 },
      1: { h: 44, v: 24 },
      2: { h: 44, v: 24 },
      3: { h: 44, v: 24 },
    };
    const depth = Math.min(node.depth, 3);
    const fontSize = fontSizes[depth];
    const pad = paddings[depth];

    const textWidth = node.title.length * fontSize * 0.58;
    const indicatorSpace = node.detail ? 20 : 10;
    const toggleSpace = node.children.length > 0 ? 14 : 0;

    node._w = Math.ceil(textWidth + pad.h + indicatorSpace + toggleSpace);
    node._h = Math.ceil(fontSize * 1.4 + pad.v);
  }

  // ─── GET VISIBLE CHILDREN (only if expanded) ──
  function getVisibleChildren(node) {
    if (!expandedNodes.has(node.id)) return [];
    return node.children;
  }

  // ─── AUTO-LAYOUT: HORIZONTAL LEFT-RIGHT TREE ──
  function layoutNodes() {
    const { root, map } = treeData;
    if (!root) return;

    const CX = 3000;
    const CY = 3000;
    const H_PADDING = 50;
    const V_PADDING = 18;

    Object.values(map).forEach((n) => measureNode(n));

    root.x = CX;
    root.y = CY;

    function computeSubtreeHeight(node) {
      const visChildren = getVisibleChildren(node);
      if (visChildren.length === 0) {
        node._subtreeH = node._h;
        return node._subtreeH;
      }
      let total = 0;
      visChildren.forEach((child, i) => {
        total += computeSubtreeHeight(child);
        if (i > 0) total += V_PADDING;
      });
      node._subtreeH = Math.max(node._h, total);
      return node._subtreeH;
    }

    function assignPositions(node, direction) {
      const visChildren = getVisibleChildren(node);
      if (visChildren.length === 0) return;

      const parentHalfW = node._w / 2;
      const totalChildrenH =
        visChildren.reduce((sum, c) => sum + c._subtreeH, 0) +
        (visChildren.length - 1) * V_PADDING;
      let cy = node.y - totalChildrenH / 2;

      visChildren.forEach((child) => {
        const childHalfW = child._w / 2;
        child.x = node.x + direction * (parentHalfW + H_PADDING + childHalfW);
        child.y = cy + child._subtreeH / 2;
        child._direction = direction;

        assignPositions(child, direction);
        cy += child._subtreeH + V_PADDING;
      });

      node.children.forEach((child) => {
        if (!expandedNodes.has(node.id)) {
          child.x = node.x;
          child.y = node.y;
        }
        positionCollapsedDescendants(child, direction);
      });
    }

    function positionCollapsedDescendants(node, direction) {
      if (!expandedNodes.has(node.id)) {
        node.children.forEach((child) => {
          child.x = node.x;
          child.y = node.y;
          child._direction = direction;
          positionCollapsedDescendants(child, direction);
        });
      }
    }

    // Split root children: first half → right, second half → left
    const allChildren = root.children;
    const mid = Math.ceil(allChildren.length / 2);
    const rightChildren = allChildren.slice(0, mid);
    const leftChildren = allChildren.slice(mid);

    // Right side
    const origChildren = root.children;
    root.children = rightChildren;
    computeSubtreeHeight(root);
    assignPositions(root, 1);

    // Left side
    root.children = leftChildren;
    computeSubtreeHeight(root);
    assignPositions(root, -1);

    // Restore
    root.children = origChildren;

    // Assign direction for root's direct children
    rightChildren.forEach((c) => (c._direction = 1));
    leftChildren.forEach((c) => (c._direction = -1));

    resolveOverlaps(map);
  }

  // ─── OVERLAP RESOLVER ─────────────────────────
  function resolveOverlaps(map) {
    const visibleNodes = Object.values(map).filter((node) => isNodeVisible(node));
    const V_PADDING = 18;
    const H_PADDING = 14;
    const MAX_PASSES = 12;

    for (let pass = 0; pass < MAX_PASSES; pass++) {
      let moved = false;
      visibleNodes.sort((a, b) => a.y - b.y || a.x - b.x);

      for (let i = 0; i < visibleNodes.length; i++) {
        const upper = visibleNodes[i];
        for (let j = i + 1; j < visibleNodes.length; j++) {
          const lower = visibleNodes[j];
          if (isAncestor(upper, lower, map) || isAncestor(lower, upper, map)) {
            continue;
          }

          const horizontalGap = Math.abs(upper.x - lower.x);
          const minHorizontalGap = (upper._w + lower._w) / 2 + H_PADDING;
          if (horizontalGap >= minHorizontalGap) continue;

          const verticalGap = lower.y - upper.y;
          const minVerticalGap = (upper._h + lower._h) / 2 + V_PADDING;
          if (verticalGap >= minVerticalGap) continue;

          const shift = minVerticalGap - verticalGap;
          shiftSubtree(lower, shift);
          moved = true;
        }
      }
      if (!moved) break;
    }
  }

  function isAncestor(ancestor, node, map) {
    let current = node;
    while (current && current.parent) {
      if (current.parent === ancestor.id) return true;
      current = map[current.parent];
    }
    return false;
  }

  function shiftSubtree(node, dy) {
    node.y += dy;
    node.children.forEach((child) => shiftSubtree(child, dy));
  }

  // ─── CHECK IF NODE IS VISIBLE ─────────────────
  function isNodeVisible(node) {
    if (node.parent === null) return true; // root always visible
    const { map } = treeData;
    const parentNode = map[node.parent];
    if (!parentNode) return false;
    return expandedNodes.has(parentNode.id) && isNodeVisible(parentNode);
  }

  // ─── RENDER NODE ELEMENTS ────────────────────
  function renderNodes() {
    const { map } = treeData;

    Object.values(map).forEach((node, index) => {
      const el = document.createElement("div");
      el.className = "node";
      el.dataset.id = node.id;

      if (node.depth === 0) el.classList.add("root");
      else el.classList.add(`depth-${Math.min(node.depth, 3)}`);

      if (node.detail) el.classList.add("has-detail");

      const color = node.color || COLORS[index % COLORS.length];
      el.style.setProperty("--node-color", color);
      node._color = color;

      // Label span
      const label = document.createElement("span");
      label.className = "node-label";
      label.textContent = node.title;
      el.appendChild(label);

      // Click label → open modal
      label.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(node, color);
      });

      // Toggle button for nodes with children
      if (node.children.length > 0) {
        const dir = node._direction || (node.depth === 0 ? 0 : 1);

        // For root, add toggles on both sides if children on both sides
        if (node.depth === 0) {
          const allCh = node.children;
          const midIdx = Math.ceil(allCh.length / 2);
          const hasRight = midIdx > 0;
          const hasLeft = allCh.length > midIdx;

          if (hasRight) {
            const toggleR = createToggle("right", node);
            el.appendChild(toggleR);
          }
          if (hasLeft) {
            const toggleL = createToggle("left", node);
            el.appendChild(toggleL);
          }
        } else {
          const side = dir >= 0 ? "right" : "left";
          const toggle = createToggle(side, node);
          el.appendChild(toggle);
        }
      }

      el.style.left = node.x + "px";
      el.style.top = node.y + "px";
      el.style.animationDelay = index * 0.04 + "s";

      nodesContainer.appendChild(el);
      nodeElements[node.id] = el;
    });
  }

  function createToggle(side, node) {
    const toggle = document.createElement("button");
    toggle.className = `node-toggle ${side}`;
    toggle.textContent = expandedNodes.has(node.id) ? "−" : "+";
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleExpand(node);
    });
    return toggle;
  }

  // ─── TOGGLE EXPAND / COLLAPSE ─────────────────
  function toggleExpand(node) {
    if (expandedNodes.has(node.id)) {
      // Collapse: remove this node and all descendants from expanded
      collapseRecursive(node);
    } else {
      expandedNodes.add(node.id);
    }

    // Re-layout & update
    layoutNodes();
    updatePositions();
    drawConnections();
    updateVisibility();
    updateToggleButtons();
  }

  function collapseRecursive(node) {
    expandedNodes.delete(node.id);
    node.children.forEach((c) => collapseRecursive(c));
  }

  // ─── UPDATE POSITIONS (animated) ──────────────
  function updatePositions() {
    const { map } = treeData;
    Object.values(map).forEach((node) => {
      const el = nodeElements[node.id];
      if (!el) return;
      el.style.left = node.x + "px";
      el.style.top = node.y + "px";
    });
  }

  // ─── UPDATE VISIBILITY ────────────────────────
  function updateVisibility() {
    const { map } = treeData;
    Object.values(map).forEach((node) => {
      const el = nodeElements[node.id];
      if (!el) return;
      if (isNodeVisible(node)) {
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    });
    // Also update SVG path visibility
    svg.querySelectorAll("path[data-child]").forEach((path) => {
      const childId = path.getAttribute("data-child");
      const childNode = map[childId];
      if (childNode && isNodeVisible(childNode)) {
        path.classList.remove("hidden");
      } else {
        path.classList.add("hidden");
      }
    });
  }

  // ─── UPDATE TOGGLE BUTTONS ────────────────────
  function updateToggleButtons() {
    const { map } = treeData;
    Object.values(map).forEach((node) => {
      const el = nodeElements[node.id];
      if (!el) return;
      el.querySelectorAll(".node-toggle").forEach((btn) => {
        btn.textContent = expandedNodes.has(node.id) ? "−" : "+";
      });
    });
  }

  // ─── DRAW SVG CONNECTIONS (edge-to-edge) ──────
  function drawConnections() {
    const { map } = treeData;
    svg.innerHTML = "";

    svg.setAttribute("width", "6000");
    svg.setAttribute("height", "6000");
    svg.style.width = "6000px";
    svg.style.height = "6000px";

    Object.values(map).forEach((node) => {
      if (!node.parent) return;
      const parent = map[node.parent];
      if (!parent) return;

      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      path.setAttribute("data-child", node.id);

      // Determine direction: child is to right or left of parent
      const goingRight = node.x > parent.x;

      // Start point: parent's right or left edge (center-Y)
      const x1 = goingRight
        ? parent.x + parent._w / 2
        : parent.x - parent._w / 2;
      const y1 = parent.y;

      // End point: child's left or right edge (center-Y)
      const x2 = goingRight ? node.x - node._w / 2 : node.x + node._w / 2;
      const y2 = node.y;

      // Horizontal bezier
      const cpOffset = Math.abs(x2 - x1) * 0.5;
      const cx1 = x1 + (goingRight ? cpOffset : -cpOffset);
      const cy1 = y1;
      const cx2 = x2 + (goingRight ? -cpOffset : cpOffset);
      const cy2 = y2;

      const d = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
      path.setAttribute("d", d);

      const color = node.color || node._color || COLORS[0];
      path.setAttribute("stroke", color);
      path.setAttribute("opacity", "0.3");

      // Set visibility
      if (!isNodeVisible(node)) {
        path.classList.add("hidden");
      }

      svg.appendChild(path);
    });
  }

  // ─── CENTER VIEW ─────────────────────────────
  function centerView() {
    const { root } = treeData;
    if (!root) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    scale = 1;
    panX = vw / 2 - root.x;
    panY = vh / 2 - root.y;

    applyTransform();
  }

  function applyTransform() {
    canvasWrapper.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
  }

  // ─── PAN & ZOOM EVENTS ───────────────────────
  function bindEvents() {
    // ── SCROLL / TRACKPAD → PAN ──
    container.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        // Trackpad / scroll wheel → pan
        panX -= e.deltaX;
        panY -= e.deltaY;
        applyTransform();
      },
      { passive: false },
    );

    // ── MOUSE DRAG → PAN ──
    container.addEventListener("mousedown", (e) => {
      if (e.target.closest(".node")) return;
      isPanning = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
      container.classList.add("grabbing");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isPanning) return;
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      applyTransform();
    });

    window.addEventListener("mouseup", () => {
      isPanning = false;
      container.classList.remove("grabbing");
    });

    // ── TOUCH: 1 FINGER = PAN, 2 FINGERS = PINCH ZOOM ──
    let touchStartX, touchStartY;
    let lastPinchDist = 0;
    let isPinching = false;

    container.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 2) {
          isPinching = true;
          isPanning = false;
          lastPinchDist = getTouchDist(e.touches);
        } else if (e.touches.length === 1 && !e.target.closest(".node")) {
          isPanning = true;
          touchStartX = e.touches[0].clientX - panX;
          touchStartY = e.touches[0].clientY - panY;
        }
      },
      { passive: true },
    );

    container.addEventListener(
      "touchmove",
      (e) => {
        if (isPinching && e.touches.length === 2) {
          e.preventDefault();
          const dist = getTouchDist(e.touches);
          const delta = (dist - lastPinchDist) * 0.005;
          const newScale = Math.min(Math.max(scale + delta, 0.3), 3);

          // Zoom toward pinch center
          const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          const rect = container.getBoundingClientRect();
          const mx = cx - rect.left;
          const my = cy - rect.top;
          const ratio = newScale / scale;
          panX = mx - ratio * (mx - panX);
          panY = my - ratio * (my - panY);

          scale = newScale;
          lastPinchDist = dist;
          applyTransform();
        } else if (isPanning && e.touches.length === 1) {
          panX = e.touches[0].clientX - touchStartX;
          panY = e.touches[0].clientY - touchStartY;
          applyTransform();
        }
      },
      { passive: false },
    );

    container.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) isPinching = false;
      if (e.touches.length === 0) isPanning = false;
    });

    // Zoom buttons
    zoomInBtn.addEventListener("click", () => zoom(0.15));
    zoomOutBtn.addEventListener("click", () => zoom(-0.15));
    zoomResetBtn.addEventListener("click", centerView);

    // ── MODAL CLOSE ──
    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // ── MEMBERS BUTTON ──
    if (membersBtn) {
      membersBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openMembersModal();
      });
    }
  }

  function getTouchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function zoom(delta) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const newScale = Math.min(Math.max(scale + delta, 0.3), 3);
    const ratio = newScale / scale;
    panX = vw / 2 - ratio * (vw / 2 - panX);
    panY = vh / 2 - ratio * (vh / 2 - panY);
    scale = newScale;
    applyTransform();
  }

  // ─── MODAL ───────────────────────────────────
  function openModal(node, color) {
    if (!node.detail) return;

    const depthLabels = ["Root", "Topik", "Sub-Topik", "Detail"];
    modalBadge.textContent = depthLabels[Math.min(node.depth, 3)] || "Info";
    modalBadge.style.background = color + "22";
    modalBadge.style.color = color;

    modalTitle.textContent = node.title;
    modalBody.innerHTML = node.detail;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function openMembersModal() {
    const members = MINDMAP_DATA.members || [
      "Anggota 1",
      "Anggota 2",
      "Anggota 3",
      "Anggota 4",
    ];
    const repository = MINDMAP_DATA.repository;

    modalBadge.textContent = "Kelompok 6";
    modalBadge.style.background = "rgba(99,102,241,0.15)";
    modalBadge.style.color = "#6366f1";

    modalTitle.textContent = "Anggota Kelompok";

    let html = '<ul style="list-style: none; padding: 0;">';
    members.forEach((m, i) => {
      html += `<li style="padding: 10px 0; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 12px;">
        <span style="width: 28px; height: 28px; border-radius: 50%; background: ${COLORS[i % COLORS.length]}22; color: ${COLORS[i % COLORS.length]}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; flex-shrink: 0;">${i + 1}</span>
        <span>${m}</span>
      </li>`;
    });
    html += "</ul>";
    if (repository) {
      html += `<p style="margin-top: 14px;"><strong>Repository:</strong> <a href="${repository}" target="_blank" rel="noopener noreferrer">${repository}</a></p>`;
    }

    modalBody.innerHTML = html;
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  // ─── HINT ────────────────────────────────────
  function addHint() {
    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = "🖱 Scroll/drag untuk geser · Klik + untuk expand";
    document.body.appendChild(hint);

    setTimeout(() => {
      hint.style.transition = "opacity 1s ease";
      hint.style.opacity = "0";
      setTimeout(() => hint.remove(), 1000);
    }, 6000);
  }

  // ─── START ────────────────────────────────────
  document.addEventListener("DOMContentLoaded", init);
})();
