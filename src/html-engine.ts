export interface HtmlPreview {
  iframe: HTMLIFrameElement;
  destroy(): void;
}

export function mountHtmlPreview(
  source: string,
  parent: HTMLElement
): HtmlPreview {
  const iframe = document.createElement("iframe");
  iframe.sandbox.add("allow-scripts", "allow-forms", "allow-modals");
  iframe.srcdoc = source;
  iframe.title = "HTML preview";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  parent.replaceChildren(iframe);
  return {
    iframe,
    destroy() {
      iframe.remove();
    }
  };
}
