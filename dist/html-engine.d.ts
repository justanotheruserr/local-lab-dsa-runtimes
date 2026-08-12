export interface HtmlPreview {
    iframe: HTMLIFrameElement;
    destroy(): void;
}
export declare function mountHtmlPreview(source: string, parent: HTMLElement): HtmlPreview;
