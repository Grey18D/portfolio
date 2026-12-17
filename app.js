(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const projects = DATA.projects || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const state = {
    mediaEntries: [],
    drawerOpen: false,
    lightboxOpen: false,
    previousFocus: null,
  };

  function el(tag, className = "", text = null) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== null) node.textContent = text;
    return node;
  }

  function setText(selector, value) {
    const node = $(selector);
    if (node) node.textContent = value || "";
  }

  function tagList(tags = []) {
    const wrap = el("div", "project-card__tags");
    tags.forEach((tag) => wrap.appendChild(el("span", "tag", tag)));
    return wrap;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightCode(code, language) {
    const keywords = new Set([
      "if", "else", "for", "while", "return", "break", "continue", "switch", "case", "default",
      "static", "const", "void", "unsigned", "signed", "bool", "true", "false", "null", "nullptr",
      "struct", "class", "public", "private", "protected", "new", "delete", "namespace", "using",
      "template", "typename", "auto", "in", "out", "inout", "uniform", "varying", "attribute",
      "discard", "do", "this", "base", "override", "sealed", "readonly", "ref", "params",
    ]);
    const types = new Set([
      "int", "uint", "float", "double", "char", "long", "short", "byte", "string", "String",
      "float2", "float3", "float4", "int2", "int3", "int4", "uint2", "uint3", "uint4", "bool2",
      "Vector2", "Vector3", "Vector4", "Vector2Int", "Vector3Int", "Quaternion", "Matrix4x4",
      "Mathf", "Transform", "CharacterController", "InputActionReference", "GameObject",
      "Shader", "Material", "Mesh", "Texture2D", "Texture3D", "Color", "Color32", "Bounds",
      "UInt32", "float4x4", "sampler2D", "sampler3D", "TextureSample", "CurveAtlas",
      "normalize", "saturate", "dot", "cross", "pow", "sqrt", "sin", "cos", "lerp", "clamp",
      "glCreateProgram", "glAttachShader", "glLinkProgram", "glValidateProgram", "glDeleteShader",
      "glCreateShader", "glShaderSource", "glCompileShader", "glGetShaderiv", "glGetShaderInfoLog",
      "glUseProgram", "glDrawElements", "glGetError",
    ]);

    const tokenRe =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*#[^\n]*)|(\b\d+(?:\.\d+)?f?\b)|([A-Za-z_]\w*)/gm;
    let output = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRe.exec(code)) !== null) {
      output += escapeHtml(code.slice(lastIndex, match.index));
      const [full, comment, stringToken, preprocessor, numberToken, identifier] = match;

      if (comment) {
        output += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
      } else if (stringToken) {
        output += `<span class="tok-string">${escapeHtml(stringToken)}</span>`;
      } else if (preprocessor) {
        output += `<span class="tok-preprocessor">${escapeHtml(preprocessor)}</span>`;
      } else if (numberToken) {
        output += `<span class="tok-number">${escapeHtml(numberToken)}</span>`;
      } else if (identifier) {
        let cls = null;
        if (keywords.has(identifier)) cls = "tok-keyword";
        else if (types.has(identifier)) cls = "tok-type";
        output += cls
          ? `<span class="${cls}">${escapeHtml(identifier)}</span>`
          : escapeHtml(identifier);
      } else {
        output += escapeHtml(full);
      }
      lastIndex = tokenRe.lastIndex;
    }

    output += escapeHtml(code.slice(lastIndex));
    return output;
  }

  /* ------------------------------------------------------------------
     Media
     ------------------------------------------------------------------ */

  function makePlaceholder(item) {
    const placeholder = el("div", "media-placeholder");
    placeholder.appendChild(el("span", "placeholder-label", item.label || "MEDIA SLOT"));
    if (item.hint) placeholder.appendChild(el("span", "placeholder-hint", item.hint));
    if (item.file) placeholder.appendChild(el("span", "placeholder-path", item.file));
    return placeholder;
  }

  function fillMedia(slot, item, options = {}) {
    if (!slot || !item) return;

    const { clickable = true, host = null, eager = false, onState = null, posterOnly = false } = options;
    slot.appendChild(makePlaceholder(item));

    function markReady() {
      slot.classList.add("has-media");
      if (host) host.classList.add("has-media");
      if (onState) onState(true);
    }

    function markMissing() {
      slot.classList.remove("has-media");
      if (host) host.classList.remove("has-media");
      if (onState) onState(false);
    }

    if (!item.file) return;

    // Video items can show only their still poster in link-wrapped card covers.
    // The case-study cover still renders the actual <video> element.
    if (item.type === "video" && posterOnly) {
      if (!item.poster) return;
      const poster = document.createElement("img");
      poster.alt = item.alt || item.label || "";
      poster.loading = eager ? "eager" : "lazy";
      poster.decoding = "async";
      poster.addEventListener("load", markReady, { once: true });
      poster.addEventListener("error", () => {
        poster.remove();
        markMissing();
      }, { once: true });
      slot.appendChild(poster);
      poster.src = item.poster;
      return;
    }

    if (item.type === "video") {
      const video = document.createElement("video");
      video.controls = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;
      video.setAttribute("aria-label", item.alt || item.label || "Portfolio video");
      video.addEventListener("loadedmetadata", markReady, { once: true });
      video.addEventListener("error", () => {
        video.remove();
        markMissing();
      }, { once: true });
      video.src = item.file;
      slot.appendChild(video);
      video.load();
      return;
    }

    const img = document.createElement("img");
    img.alt = item.alt || item.label || "";
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.addEventListener("load", () => {
      markReady();
      if (clickable) {
        img.classList.add("is-zoomable");
        img.addEventListener("click", () => openLightbox(item.file, item.alt || item.label || ""));
      }
    }, { once: true });
    img.addEventListener("error", () => {
      img.remove();
      markMissing();
    }, { once: true });
    slot.appendChild(img);
    img.src = item.file;
  }

  function probeMedia(item) {
    return new Promise((resolve) => {
      if (!item || !item.file) {
        resolve(false);
        return;
      }

      let settled = false;
      let timer = null;

      function finish(ok) {
        if (settled) return;
        settled = true;
        if (timer) window.clearTimeout(timer);
        resolve(ok);
      }

      timer = window.setTimeout(() => finish(false), 7000);

      if (item.type === "video") {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.muted = true;
        video.addEventListener("loadedmetadata", () => finish(true), { once: true });
        video.addEventListener("error", () => finish(false), { once: true });
        video.src = item.file;
      } else {
        const img = new Image();
        img.onload = () => finish(true);
        img.onerror = () => finish(false);
        img.src = item.file;
      }
    });
  }

  /* ------------------------------------------------------------------
     Hero
     ------------------------------------------------------------------ */

  function renderHero() {
    const hero = DATA.hero || {};
    const meta = DATA.meta || {};
    if (meta.name) {
      setText("#brandName", meta.name);
      document.title = `${meta.name} — ${meta.role || "Technical Artist"}`;
    }
    if (meta.role) setText("#brandRole", meta.role);
    if (hero.eyebrow) setText("#heroEyebrow", hero.eyebrow);
    if (hero.lead) setText("#heroLead", hero.lead);
    if (hero.note) setText("#heroNote", hero.note);
    if (meta.availability) setText("#availability", meta.availability);

    const title = $("#heroTitle");
    if (title) {
      title.innerHTML = "";
      (hero.title || []).forEach((line) => {
        title.appendChild(el("span", "line", line));
      });
    }

    const actions = $("#heroActions");
    if (actions) {
      actions.innerHTML = "";
      const workLink = el("a", "btn btn--primary", "查看项目");
      workLink.href = "#work";
      actions.appendChild(workLink);

      if (meta.resumeFile) {
        const resume = el("a", "btn", "下载简历");
        resume.href = meta.resumeFile;
        actions.appendChild(resume);
      }
    }

    const tags = $("#heroTags");
    if (tags) {
      tags.innerHTML = "";
      (hero.tags || []).forEach((tag) => tags.appendChild(el("span", "tag", tag)));
    }

    if (meta.resumeFile) {
      const navResume = $("#navResume");
      if (navResume) navResume.href = meta.resumeFile;
    }
  }

  /* ------------------------------------------------------------------
     Work cards
     ------------------------------------------------------------------ */

  function renderProjects() {
    const grid = $("#workGrid");
    if (!grid) return;
    grid.innerHTML = "";

    projects.forEach((project) => {
      const card = document.createElement("a");
      card.className = "project-card";
      if (project.layout === "wide" || project.id === "aigc-workflow") {
        card.classList.add("project-card--wide");
      }
      card.href = `#project-${project.id}`;
      card.setAttribute("aria-label", `查看 ${project.title} 的制作过程`);
      card.setAttribute("data-reveal", "");

      const media = el("div", "project-card__media media-slot");
      fillMedia(media, project.cover || {}, { clickable: false, eager: false, posterOnly: true });
      card.appendChild(media);

      const body = el("div", "project-card__body");
      const topline = el("div", "project-card__topline");
      topline.appendChild(el("span", "project-card__number", project.index));
      topline.appendChild(el("span", "project-card__status", project.status || ""));
      body.appendChild(topline);

      body.appendChild(el("h3", "", project.title));
      if (project.kicker) body.appendChild(el("p", "project-card__kicker", project.kicker));
      if (project.summary) body.appendChild(el("p", "project-card__summary", project.summary));
      body.appendChild(tagList(project.tags || []));

      const footer = el("div", "project-card__footer");
      footer.appendChild(el("span", "", "Case study"));
      footer.appendChild(el("span", "project-card__arrow", "→"));
      body.appendChild(footer);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------
     Case studies
     ------------------------------------------------------------------ */

  function renderCaseStudies() {
    const root = $("#caseStudies");
    if (!root) return;
    root.innerHTML = "";

    projects.forEach((project) => {
      const article = el("article", "case-study");
      article.id = `project-${project.id}`;
      article.setAttribute("data-reveal", "");

      const intro = el("div", "case-study__intro");
      const metaTop = el("div", "case-study__meta-top");
      metaTop.appendChild(el("span", "case-study__index", project.index));
      if (project.status) metaTop.appendChild(el("span", "", project.status));
      if (project.year) metaTop.appendChild(el("span", "case-study__year", project.year));
      intro.appendChild(metaTop);

      intro.appendChild(el("h3", "", project.title));
      if (project.kicker) intro.appendChild(el("p", "case-study__kicker", project.kicker));
      if (project.summary) intro.appendChild(el("p", "case-study__summary", project.summary));
      intro.appendChild(tagList(project.tags || []));

      if (project.metrics && project.metrics.length) {
        const dl = el("dl", "case-study__metrics");
        project.metrics.forEach(([value, label]) => {
          const item = el("div", "metric");
          item.appendChild(el("dt", "", label));
          item.appendChild(el("dd", "", value));
          dl.appendChild(item);
        });
        intro.appendChild(dl);
      }

      if (project.notes && project.notes.length) {
        const notes = el("ul", "case-study__notes");
        project.notes.forEach((note) => notes.appendChild(el("li", "", note)));
        intro.appendChild(notes);
      }

      const content = el("div", "case-study__content");

      const coverFigure = el("figure", "case-study__cover");
      const coverSlot = el("div", "media-slot media-frame");
      const coverCaption = el("figcaption");
      coverCaption.appendChild(el("span", "", project.cover?.label || "Cover"));
      const coverStatus = el("span", "evidence-item__status", "EVIDENCE / PENDING");
      coverCaption.appendChild(coverStatus);
      fillMedia(coverSlot, project.cover || {}, {
        clickable: true,
        host: coverFigure,
        onState: (ok) => {
          coverStatus.textContent = ok ? "EVIDENCE / READY" : "EVIDENCE / PENDING";
        },
      });
      coverFigure.appendChild(coverSlot);
      coverFigure.appendChild(coverCaption);
      content.appendChild(coverFigure);

      if (project.evidence && project.evidence.length) {
        const evidenceGrid = el("div", "evidence-grid");
        project.evidence.forEach((item) => {
          const figure = el("figure", "evidence-item");
          const isVideo = item.type === "video";
          figure.dataset.span = String(item.span || (isVideo ? 12 : 6));
          if (item.ratio) figure.dataset.ratio = item.ratio;

          const frame = el("div", "evidence-item__frame media-slot");
          const caption = el("figcaption");
          caption.appendChild(el("span", "evidence-item__label", item.label || "Evidence"));
          if (item.hint) caption.appendChild(el("span", "evidence-item__hint", item.hint));
          const status = el("span", "evidence-item__status", "EVIDENCE / PENDING");
          caption.appendChild(status);

          fillMedia(frame, item, {
            clickable: !isVideo,
            host: figure,
            onState: (ok) => {
              status.textContent = ok ? "EVIDENCE / READY" : "EVIDENCE / PENDING";
            },
          });
          figure.appendChild(frame);
          figure.appendChild(caption);
          evidenceGrid.appendChild(figure);
        });
        content.appendChild(evidenceGrid);
      }

      article.appendChild(intro);
      article.appendChild(content);
      root.appendChild(article);
    });
  }

  /* ------------------------------------------------------------------
     Code & graphics
     ------------------------------------------------------------------ */

  function renderCode() {
    const grid = $("#codeGrid");
    if (grid) {
      grid.innerHTML = "";
      (DATA.codeSamples || []).forEach((sample, index) => {
        const card = el("article", "code-card");
        card.setAttribute("data-reveal", "");

        const top = el("div", "code-card__top");
        top.appendChild(el("span", "lang-badge", sample.language || "CODE"));
        top.appendChild(el("span", "code-card__index", String(index + 1).padStart(2, "0")));
        card.appendChild(top);
        card.appendChild(el("h3", "", sample.title || ""));
        card.appendChild(el("p", "", sample.description || ""));

        const pre = el("pre", "code-block");
        pre.setAttribute("tabindex", "0");
        pre.setAttribute("aria-label", `${sample.title || "Code sample"} — ${sample.language || ""}`);
        const code = document.createElement("code");
        code.innerHTML = highlightCode(sample.code || "", sample.language || "");
        pre.appendChild(code);
        card.appendChild(pre);

        grid.appendChild(card);
      });
    }

    const topics = $("#graphicsTopics");
    if (topics) {
      topics.innerHTML = "";
      (DATA.graphicsTopics || []).forEach((topic) => {
        const item = el("div", "graphics-topic");
        item.appendChild(el("div", "graphics-topic__label", topic.label || ""));
        item.appendChild(el("p", "graphics-topic__text", topic.text || ""));
        topics.appendChild(item);
      });
    }
  }

  /* ------------------------------------------------------------------
     About
     ------------------------------------------------------------------ */

  function renderAbout() {
    const root = $("#aboutContent");
    if (!root) return;
    root.innerHTML = "";

    const about = DATA.about || {};
    const meta = DATA.meta || {};

    const headline = el("h3", "about-headline", about.headline || "");
    root.appendChild(headline);

    const copy = el("div", "about-copy");
    (about.paragraphs || []).forEach((text) => copy.appendChild(el("p", "", text)));

    if (about.facts && about.facts.length) {
      const facts = el("div", "about-education");
      about.facts.forEach(([label, value]) => {
        const item = el("div");
        item.appendChild(el("span", "", label));
        item.appendChild(el("strong", "", value));
        facts.appendChild(item);
      });
      copy.appendChild(facts);
    }

    const links = el("div", "about-links");
    (about.links || []).forEach((link) => {
      if (!link.url) return;
      const anchor = el("a", "btn", link.label || "Link");
      anchor.href = link.url;
      if (/^https?:\/\//.test(link.url)) {
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
      }
      links.appendChild(anchor);
    });

    if (meta.zhihu) {
      const zhihu = el("a", "btn", "知乎 ↗");
      zhihu.href = meta.zhihu;
      zhihu.target = "_blank";
      zhihu.rel = "noreferrer";
      links.appendChild(zhihu);
    }

    if (meta.github) {
      const github = el("a", "btn", "GitHub ↗");
      github.href = meta.github;
      github.target = "_blank";
      github.rel = "noreferrer";
      links.appendChild(github);
    }

    if (meta.artstation) {
      const artstation = el("a", "btn", "ArtStation ↗");
      artstation.href = meta.artstation;
      artstation.target = "_blank";
      artstation.rel = "noreferrer";
      links.appendChild(artstation);
    }

    copy.appendChild(links);
    root.appendChild(copy);
  }

  /* ------------------------------------------------------------------
     Evidence status
     ------------------------------------------------------------------ */

  function collectMediaEntries() {
    const entries = [];
    projects.forEach((project) => {
      if (project.cover) {
        entries.push({ projectId: project.id, projectTitle: project.title, kind: "cover", ...project.cover });
      }
      (project.evidence || []).forEach((item, index) => {
        entries.push({
          projectId: project.id,
          projectTitle: project.title,
          kind: "evidence",
          index,
          ...item,
        });
      });
    });
    return entries;
  }

  function renderEvidenceDrawer(entries, filledCount) {
    const body = $("#evidenceBody");
    if (!body) return;
    body.innerHTML = "";

    const count = el("div", "drawer-count");
    count.appendChild(el("strong", "", String(filledCount).padStart(2, "0")));
    count.appendChild(el("span", "", ` / ${entries.length} slots filled`));
    body.appendChild(count);

    projects.forEach((project) => {
      const projectEntries = entries.filter((entry) => entry.projectId === project.id);
      const filled = projectEntries.filter((entry) => entry.status).length;
      const section = el("section", "drawer-project");
      const heading = el("h3", "", project.title);
      heading.appendChild(el("span", "", `${filled}/${projectEntries.length}`));
      section.appendChild(heading);

      projectEntries.forEach((entry) => {
        const row = el("div", `evidence-row ${entry.status ? "is-filled" : "is-missing"}`);
        row.appendChild(el("span", "evidence-row__mark", entry.status ? "✓" : "·"));
        const detail = el("div");
        detail.appendChild(el("span", "evidence-row__label", entry.label || entry.kind));
        detail.appendChild(el("span", "evidence-row__path", entry.file || ""));
        row.appendChild(detail);
        section.appendChild(row);
      });

      body.appendChild(section);
    });
  }

  function initEvidenceStatus() {
    const button = $("#evidenceBtn");
    const meta = DATA.meta || {};

    if (!button || !meta.showEvidenceStatus) {
      if (button) button.hidden = true;
      return;
    }

    const entries = collectMediaEntries();
    state.mediaEntries = entries;

    Promise.all(entries.map((entry) => probeMedia(entry))).then((results) => {
      entries.forEach((entry, index) => {
        entry.status = results[index];
      });

      const filled = results.filter(Boolean).length;
      const total = entries.length;
      button.textContent = filled === total ? "EVIDENCE COMPLETE" : `EVIDENCE ${String(filled).padStart(2, "0")}/${total}`;
      button.hidden = false;

      renderEvidenceDrawer(entries, filled);
    });

    const drawer = $("#evidenceDrawer");
    const backdrop = $("#drawerBackdrop");
    const close = $("#evidenceClose");

    function openDrawer() {
      if (!drawer || !backdrop) return;
      state.previousFocus = document.activeElement;
      backdrop.hidden = false;
      drawer.hidden = false;
      state.drawerOpen = true;
      window.requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        drawer.classList.add("is-open");
      });
      button.setAttribute("aria-expanded", "true");
      syncBodyLock();
      close?.focus();
    }

    function closeDrawer() {
      if (!drawer || !backdrop) return;
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      state.drawerOpen = false;
      button.setAttribute("aria-expanded", "false");
      syncBodyLock();
      window.setTimeout(() => {
        if (!state.drawerOpen) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      }, 320);
      if (state.previousFocus && typeof state.previousFocus.focus === "function") {
        state.previousFocus.focus();
      }
    }

    button.addEventListener("click", () => {
      if (state.drawerOpen) closeDrawer();
      else openDrawer();
    });
    close?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.drawerOpen) closeDrawer();
    });
  }

  /* ------------------------------------------------------------------
     Lightbox and lock state
     ------------------------------------------------------------------ */

  function syncBodyLock() {
    document.body.classList.toggle("is-locked", state.drawerOpen || state.lightboxOpen);
  }

  function openLightbox(src, caption) {
    const lightbox = $("#lightbox");
    const image = $("#lightboxImage");
    const captionNode = $("#lightboxCaption");
    if (!lightbox || !image) return;
    state.previousFocus = document.activeElement;
    image.src = src;
    image.alt = caption || "";
    if (captionNode) captionNode.textContent = caption || "";
    lightbox.hidden = false;
    state.lightboxOpen = true;
    syncBodyLock();
    $("#lightboxClose")?.focus();
  }

  function closeLightbox() {
    const lightbox = $("#lightbox");
    const image = $("#lightboxImage");
    if (!lightbox) return;
    lightbox.hidden = true;
    state.lightboxOpen = false;
    if (image) image.src = "";
    syncBodyLock();
    if (state.previousFocus && typeof state.previousFocus.focus === "function") {
      state.previousFocus.focus();
    }
  }

  function initLightbox() {
    const lightbox = $("#lightbox");
    const close = $("#lightboxClose");
    if (!lightbox) return;

    close?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.lightboxOpen) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------ */

  function initNavigation() {
    const toggle = $("#menuToggle");
    const nav = $("#siteNav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", nav).forEach((link) => link.addEventListener("click", close));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) close();
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */

  function initReveal() {
    const items = $$("[data-reveal]");
    if (!items.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

    items.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------
     Live data-tide canvas
     ------------------------------------------------------------------ */

  function initTideCanvas() {
    const canvas = $("#tideCanvas");
    if (!canvas) return;
    const host = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let lastFrame = 0;
    let isVisible = true;
    let inViewport = true;

    function resize() {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw(0);
    }

    function point(x, u, t) {
      const nearY = height * 0.965;
      const farY = height * 0.34;
      const baseY = nearY + (farY - nearY) * u;
      const halfWidth = width * (0.80 - 0.63 * u);
      const wave = Math.sin(x * 2.1 + u * 7.2 + t * 0.9) * height * 0.030 * (1 - u * 0.55)
        + Math.sin(x * 4.7 - u * 5.2 - t * 0.6) * height * 0.013 * (1 - u * 0.5);
      return [
        width * 0.5 + x * halfWidth,
        baseY + wave,
      ];
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * 0.5, height * 0.74, 0,
        width * 0.5, height * 0.74, width * 0.72
      );
      glow.addColorStop(0, "rgba(97, 201, 189, 0.17)");
      glow.addColorStop(0.45, "rgba(97, 201, 189, 0.055)");
      glow.addColorStop(1, "rgba(97, 201, 189, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.lineCap = "round";

      // Horizontal depth lines.
      const rows = 16;
      for (let i = 0; i < rows; i += 1) {
        const u = 0.055 + (i / (rows - 1)) * 0.925;
        const alpha = 0.055 + (1 - u) * 0.17;
        ctx.beginPath();
        for (let j = 0; j <= 84; j += 1) {
          const x = -1.16 + (j / 84) * 2.32;
          const [px, py] = point(x, u, t);
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(97, 201, 189, ${alpha.toFixed(3)})`;
        ctx.lineWidth = i % 4 === 0 ? 1.1 : 0.8;
        ctx.stroke();
      }

      // Converging depth lines.
      for (let i = 0; i <= 16; i += 1) {
        const x = -1.15 + (i / 16) * 2.3;
        ctx.beginPath();
        for (let j = 0; j <= 60; j += 1) {
          const u = 0.045 + (j / 60) * 0.955;
          const [px, py] = point(x, u, t);
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(97, 201, 189, ${0.05 + (i % 3 === 0 ? 0.09 : 0.025)})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Bright wave front.
      const waveU = 0.36 + 0.04 * Math.sin(t * 0.45);
      ctx.beginPath();
      for (let j = 0; j <= 90; j += 1) {
        const x = -1.18 + (j / 90) * 2.36;
        const [px, py] = point(x, waveU, t);
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "rgba(97, 201, 189, 0.46)";
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "rgba(97, 201, 189, 0.65)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Sparse nodes at grid intersections.
      for (let row = 1; row < rows; row += 2) {
        const u = 0.055 + (row / (rows - 1)) * 0.925;
        for (let col = 0; col <= 16; col += 3) {
          const x = -1.15 + (col / 16) * 2.3;
          const [px, py] = point(x, u, t);
          const pulse = 0.45 + 0.35 * Math.sin(t * 1.3 + row * 0.7 + col * 0.9);
          ctx.beginPath();
          ctx.arc(px, py, 1.15, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(207, 155, 112, ${pulse.toFixed(3)})`;
          ctx.fill();
        }
      }

      ctx.restore();
    }

    function tick(timestamp) {
      if (!isVisible || !inViewport) {
        raf = 0;
        return;
      }
      // Roughly 30 fps is enough for this ambient field.
      if (timestamp - lastFrame > 32) {
        lastFrame = timestamp;
        draw(timestamp / 1000);
      }
      raf = window.requestAnimationFrame(tick);
    }

    function start() {
      if (reducedMotion || raf) return;
      raf = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    if (!reducedMotion) start();

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        resize();
        if (!reducedMotion && !raf) start();
      }).observe(host);
    } else {
      window.addEventListener("resize", resize);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        inViewport = entries.some((entry) => entry.isIntersecting);
        if (inViewport) start();
        else stop();
      }, { threshold: 0.02 }).observe(host);
    }

    document.addEventListener("visibilitychange", () => {
      isVisible = !document.hidden;
      if (isVisible) start();
      else stop();
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */

  function scrollToHash(hash) {
    if (!hash || hash === "#") return;
    let target;
    try {
      target = document.querySelector(hash);
    } catch (error) {
      return;
    }
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }

  function init() {
    renderHero();
    renderProjects();
    renderCaseStudies();
    renderCode();
    renderAbout();
    initEvidenceStatus();
    initLightbox();
    initNavigation();
    initReveal();
    initTideCanvas();

    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    // Deep links work even though the sections are rendered after the first parse.
    window.setTimeout(() => scrollToHash(window.location.hash), 0);
    window.addEventListener("hashchange", () => scrollToHash(window.location.hash));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
