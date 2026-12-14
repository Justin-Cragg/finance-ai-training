/* Video embeds: youtube | vimeo | iframe (Stream/SharePoint/any) | mp4, with a placeholder when unset. */
(function () {
  const W = window.WORKSHOP;

  function guessType(src) {
    if (/youtu\.?be/.test(src)) return "youtube";
    if (/vimeo\.com/.test(src)) return "vimeo";
    if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) return "mp4";
    return "iframe";
  }

  function embedUrl(type, src) {
    if (type === "youtube") {
      const m = src.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
      const id = m ? m[1] : src;
      return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1`;
    }
    if (type === "vimeo") {
      const m = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
      if (!m) return src;
      return `https://player.vimeo.com/video/${m[1]}?${m[2] ? "h=" + m[2] + "&" : ""}dnt=1&title=0&byline=0&portrait=0`;
    }
    return src;
  }

  W.Video = {
    /** `key` is a name in config.videos, or an inline { type, src, poster } object. */
    render(key) {
      const v = (key && typeof key === "object" ? key : (W.config.videos || {})[key]) || {};
      if (typeof key === "object") key = "inline";
      if (!v.src) {
        return `<div class="vframe vframe--empty" data-video="${W.esc(key)}">
          <div class="vframe__scan" aria-hidden="true"></div>
          <div class="vframe__ph">
            <span class="vframe__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span>
            <strong>Demo video to be added</strong>
            <span class="micro">Set <code>videos.${W.esc(key)}</code> in config.js</span>
          </div></div>`;
      }
      const type = v.type || guessType(v.src);
      if (type === "mp4") {
        return `<div class="vframe" data-video="${W.esc(key)}" data-type="mp4">
          <video controls playsinline preload="metadata" ${v.poster ? `poster="${W.esc(v.poster)}"` : ""} src="${W.esc(v.src)}"></video></div>`;
      }
      const warn =
        type === "youtube" && location.protocol === "file:"
          ? `<p class="vframe__warn micro">YouTube won't play from a file:// page. Start the workshop with the launcher script (local server).</p>`
          : "";
      return `<div class="vframe" data-video="${W.esc(key)}" data-type="${type}">
        <iframe data-src="${W.esc(embedUrl(type, v.src))}" title="Demo video" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>${warn}</div>`;
    },

    mount(el) {
      const frame = el.querySelector(".vframe");
      if (!frame) return {};
      const iframe = frame.querySelector("iframe");
      const video = frame.querySelector("video");
      return {
        onEnter() {
          if (iframe && !iframe.src) iframe.src = iframe.dataset.src;
        },
        onLeave() {
          if (video) video.pause();
          if (iframe && iframe.contentWindow) {
            const t = frame.dataset.type;
            try {
              if (t === "youtube") iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*");
              else if (t === "vimeo") iframe.contentWindow.postMessage(JSON.stringify({ method: "pause" }), "*");
              else { const s = iframe.src; iframe.src = "about:blank"; iframe.dataset.src = s; iframe.removeAttribute("src"); }
            } catch (e) { /* cross-origin: ignore */ }
          }
        }
      };
    }
  };
})();
