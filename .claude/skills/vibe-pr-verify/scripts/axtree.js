function axTree(win, scope) {
  const axe = win.axe;
  const doc = win.document;
  const root = typeof scope === "string" ? doc.querySelector(scope) : scope || doc.body;
  if (!root) throw new Error(`scope not found: ${scope}`);
  const isGeneric = role => !role || role === "generic" || role === "none" || role === "presentation";
  const describedBy = el =>
    (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter(Boolean)
      .map(id => (doc.getElementById(id) || {}).textContent || "")
      .map(t => t.trim())
      .filter(Boolean)
      .join(" ") || el.getAttribute("aria-description") || "";
  axe.setup(doc);
  const out = [];
  const walk = (vn, depth) => {
    const el = vn.actualNode;
    if (el.nodeType !== 1 || !axe.commons.dom.isVisibleToScreenReaders(vn)) return;
    const role = axe.commons.aria.getRole(vn, { noPresentational: true });
    const focusable = el.getAttribute("tabindex") !== null && el.tabIndex >= 0;
    let next = depth;
    if (!isGeneric(role) || focusable) {
      const name = isGeneric(role) ? "" : axe.commons.text.accessibleTextVirtual(vn).trim();
      const desc = describedBy(el);
      const focused = doc.activeElement === el || el.hasAttribute("data-evidence-focused");
      out.push(
        "  ".repeat(depth) +
          (isGeneric(role) ? "generic (no role)" : role) +
          (focusable ? " {focusable}" : "") +
          (name ? ` "${name}"` : focusable ? " (no name)" : "") +
          (desc ? `  description: "${desc}"` : "") +
          (focused ? "  [focused]" : "")
      );
      next = depth + 1;
    }
    (vn.children || []).forEach(c => walk(c, next));
  };
  try {
    walk(axe.utils.getNodeFromTree(root), 0);
  } finally {
    axe.teardown();
  }
  return out.join("\n");
}

if (typeof module !== "undefined") module.exports = { axTree };
