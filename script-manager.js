(() => {
  const STORAGE_KEY = "siteScriptConfigV1";

  const readConfig = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  };

  const appendWithScriptExecution = (target, html, mode = "append") => {
    if (!target || !html || !html.trim()) return;
    const template = document.createElement("template");
    template.innerHTML = html;

    const nodes = Array.from(template.content.childNodes);
    const orderedNodes = mode === "prepend" ? nodes.reverse() : nodes;

    orderedNodes.forEach((node) => {
      if (node.nodeName === "SCRIPT") {
        const replacement = document.createElement("script");
        Array.from(node.attributes).forEach((attr) => replacement.setAttribute(attr.name, attr.value));
        replacement.textContent = node.textContent;
        if (mode === "prepend") target.prepend(replacement);
        else target.appendChild(replacement);
      } else {
        if (mode === "prepend") target.prepend(node.cloneNode(true));
        else target.appendChild(node.cloneNode(true));
      }
    });
  };

  const config = readConfig();
  if (!config) return;

  const headPayload = [config.metaPixel, config.googleCodes, config.headScripts].filter(Boolean).join("\n");
  appendWithScriptExecution(document.head, headPayload);

  const onReady = () => {
    appendWithScriptExecution(document.body, config.bodyScripts || "", "prepend");
    appendWithScriptExecution(document.body, config.footerScripts || "", "append");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    onReady();
  }
})();
