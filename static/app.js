/* Atlas Triết học — bản đồ triết học (chế độ đọc) */
"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const state = {
  catalogue: null,
  categories: [],
  topics: new Map(),
  query: "",
  categoryId: null,
  topicId: null,
};

const CURATED = [
  "triet-hoc-trong-doi-thuong",
  "y-nghia-cuoc-song",
  "triet-hoc-la-gi",
  "sieu-hinh-hoc",
  "nhan-thuc-luan",
  "dao-duc-hoc",
  "triet-hoc-chinh-tri",
  "triet-hoc-ve-tinh-yeu",
];

/* ------------------------------------------------------------------ */
/* Utilities                                                          */
/* ------------------------------------------------------------------ */
function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/\n/g, " ");
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

function inlineMd(text) {
  let result = escapeHtml(text);
  const codes = [];
  result = result.replace(/`([^`\n]+)`/g, (_, code) => {
    codes.push(code);
    return `\u0000${codes.length - 1}\u0000`;
  });

  const links = [];
  result = result.replace(
    /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,
    (_, label, url) => {
      links.push(
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
      );
      return `\u0001${links.length - 1}\u0001`;
    }
  );

  result = result.replace(/\*\*\*([^*\n]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  result = result.replace(/\*\*([^\n]+?)\*\*(?!\*)/g, "<strong>$1</strong>");
  result = result.replace(/__([^_\n]+)__/g, "<strong>$1</strong>");
  result = result.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  result = result.replace(/(^|[^_])_([^_\n]+)_/g, "$1<em>$2</em>");
  result = result.replace(/\u0000(\d+)\u0000/g, (_, index) => {
    return `<code>${codes[Number(index)]}</code>`;
  });
  result = result.replace(/\u0001(\d+)\u0001/g, (_, index) => links[Number(index)]);
  return result;
}

function mdToHtml(source) {
  const rawLines = String(source || "")
    .replace(/\r\n/g, "\n")
    .split("\n");

  const lines = [];
  for (const rawLine of rawLines) {
    const sepMatch = rawLine.match(/\|(\s*:?-+:?\s*\|)+/);
    if (rawLine.trim().startsWith("|") && sepMatch) {
      const idx = rawLine.indexOf(sepMatch[0]);
      const header = rawLine.slice(0, idx).trim();
      const separator = sepMatch[0].trim();
      const rest = rawLine.slice(idx + sepMatch[0].length).trim();
      if (header) lines.push(header);
      lines.push(separator);
      if (rest) {
        const pieces = rest.split(/\s\|\s\|/);
        for (const piece of pieces) {
          const cleaned = piece.trim();
          if (cleaned) lines.push(cleaned.startsWith("|") ? cleaned : `| ${cleaned}`);
        }
      }
      continue;
    }
    lines.push(rawLine);
  }
  let html = "";
  let paragraph = [];
  let listType = null;
  let inCode = false;
  let codeLines = [];
  let quoteLines = [];
  let tableRows = [];

  const flushTable = () => {
    if (!tableRows.length) return;
    const rows = tableRows.map((row) =>
      row
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim())
    );
    let header = null;
    let bodyRows = rows;
    if (
      rows.length >= 2 &&
      rows[1].every((cell) => /^:?-+:?$/.test(cell))
    ) {
      header = rows[0];
      bodyRows = rows.slice(2);
    }
    let tableHtml = "<table>";
    if (header) {
      tableHtml += `<thead><tr>${header
        .map((cell) => `<th>${inlineMd(cell)}</th>`)
        .join("")}</tr></thead>`;
    }
    tableHtml += `<tbody>${bodyRows
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${inlineMd(cell)}</td>`).join("")}</tr>`
      )
      .join("")}</tbody>`;
    tableHtml += "</table>";
    html += tableHtml;
    tableRows = [];
  };

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html += `<p>${inlineMd(paragraph.join(" "))}</p>`;
    paragraph = [];
  };
  const closeList = () => {
    if (!listType) return;
    html += `</${listType}>`;
    listType = null;
  };
  const flushQuote = () => {
    if (!quoteLines.length) return;
    html += `<blockquote>${inlineMd(quoteLines.join(" "))}</blockquote>`;
    quoteLines = [];
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      flushTable();
      flushParagraph();
      closeList();
      flushQuote();
      if (inCode) {
        html += `<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`;
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (line.trim().startsWith("|")) {
      tableRows.push(line);
      continue;
    }
    flushTable();

    if (!line.trim()) {
      flushParagraph();
      closeList();
      flushQuote();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      closeList();
      flushQuote();
      const level = Math.min(heading[1].length + 1, 5);
      html += `<h${level}>${inlineMd(heading[2])}</h${level}>`;
      continue;
    }

    if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
      flushParagraph();
      closeList();
      flushQuote();
      html += "<hr />";
      continue;
    }

    const quote = line.match(/^\s*>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      closeList();
      quoteLines.push(quote[1]);
      continue;
    }
    flushQuote();

    const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/);
    const unordered = line.match(/^\s*[-*+]\s+(.*)$/);
    if (ordered || unordered) {
      flushParagraph();
      const type = ordered ? "ol" : "ul";
      if (listType !== type) {
        closeList();
        html += `<${type}>`;
        listType = type;
      }
      html += `<li>${inlineMd((ordered || unordered)[1])}</li>`;
      continue;
    }

    if (listType) closeList();
    paragraph.push(line.trim());
  }

  flushTable();
  flushParagraph();
  closeList();
  flushQuote();
  if (inCode && codeLines.length) {
    html += `<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`;
  }
  return html;
}

let toastTimer = null;
function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 2800);
}

/* ------------------------------------------------------------------ */
/* Câu hỏi trọng tâm                                                  */
/* ------------------------------------------------------------------ */
const ANGLE_ORDER = [
  "Bản chất & định nghĩa",
  "Nguồn gốc & lịch sử",
  "Các lập trường",
  "Phản biện & giới hạn",
  "Liên hệ & so sánh",
  "Vận dụng & hiện sinh",
];

function questionItems(topic) {
  return (topic.questions || [])
    .map((item) => {
      const isObject = item && typeof item === "object";
      const angle = isObject ? String(item.angle || "").trim() : "";
      const text = isObject
        ? String(item.q || item.text || "").trim()
        : String(item || "").trim();
      return { angle, text };
    })
    .filter((item) => item.text);
}

function groupByAngle(items) {
  const groups = new Map();
  for (const item of items) {
    const label = item.angle || "Góc nhìn khác";
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(item);
  }
  const known = ANGLE_ORDER.filter((angle) => groups.has(angle));
  const extra = Array.from(groups.keys())
    .filter((angle) => !ANGLE_ORDER.includes(angle))
    .sort((a, b) => a.localeCompare(b, "vi"));
  return [...known, ...extra].map((angle) => ({
    angle,
    items: groups.get(angle),
  }));
}

/* ------------------------------------------------------------------ */
/* Boot                                                               */
/* ------------------------------------------------------------------ */
async function init() {
  renderLoading();
  bindGlobalEvents();

  try {
    const response = await fetch("/api/catalogue");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.catalogue = await response.json();
  } catch (error) {
    renderFatal(
      "Không tải được danh mục triết học",
      "Hãy kiểm tra máy chủ đang chạy và thử tải lại trang."
    );
    return;
  }

  state.categories = state.catalogue.categories || [];
  for (const category of state.categories) {
    for (const topic of category.topics || []) {
      state.topics.set(topic.id, topic);
    }
  }

  $("#foot-stats").textContent = `${state.topics.size} chủ đề`;
  const footBranches = $("#foot-branches");
  if (footBranches) {
    footBranches.textContent = `${state.categories.length} nhánh lớn`;
  }

  const safeRoute = () => {
    try {
      route();
    } catch (error) {
      console.error(error);
      renderFatal(
        "Không hiển thị được nội dung",
        String((error && error.message) || error || "Lỗi không xác định")
      );
    }
  };

  try {
    renderNav();
    safeRoute();
  } catch (error) {
    console.error(error);
    renderFatal(
      "Không hiển thị được nội dung",
      String((error && error.message) || error || "Lỗi không xác định")
    );
    return;
  }

  window.addEventListener("hashchange", () => {
    const search = $("#search");
    if (search && search.value) {
      search.value = "";
      state.query = "";
    }
    safeRoute();
  });
}

function renderLoading() {
  $("#view").innerHTML = `
    <div class="loading-screen">
      <div class="spinner"></div>
      <span>Đang mở bản đồ triết học…</span>
    </div>`;
}

function renderFatal(title, detail) {
  $("#view").innerHTML = `
    <div class="empty" style="margin-top:60px">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(detail)}</p>
      <p style="margin-top:16px"><a class="section-link" href="/">Tải lại trang</a></p>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Global events                                                      */
/* ------------------------------------------------------------------ */
function bindGlobalEvents() {
  const search = $("#search");
  let searchTimer = null;

  search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = search.value;
      if (state.query.trim()) {
        renderSearch();
      } else {
        route();
      }
    }, 120);
  });

  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      search.value = "";
      state.query = "";
      search.blur();
      route();
    }
  });

  document.addEventListener("keydown", (event) => {
    const tag = (event.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if (event.key === "/" && !typing) {
      event.preventDefault();
      search.focus();
      search.select();
    }
    if (event.key === "Escape") {
      closeSidebar();
    }
  });

  $("#menu-toggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
    $("#sidebar-overlay").classList.toggle("show");
  });
  $("#sidebar-overlay").addEventListener("click", closeSidebar);

  $("#category-nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) closeSidebar();
  });
}

function closeSidebar() {
  $("#sidebar").classList.remove("open");
  $("#sidebar-overlay").classList.remove("show");
}

/* ------------------------------------------------------------------ */
/* Author / work library                                              */
/* ------------------------------------------------------------------ */
const AUTHOR_ALIASES = {
  "A.J. Ayer": "A. J. Ayer",
  "Alfred Jules Ayer": "A. J. Ayer",
  "L.E.J. Brouwer": "L. E. J. Brouwer",
  "G.W.F. Hegel": "Georg Wilhelm Friedrich Hegel",
  "Hegel": "Georg Wilhelm Friedrich Hegel",
  "J.L. Mackie": "J. L. Mackie",
  "Maimonides": "Moses Maimonides",
  "Montaigne": "Michel de Montaigne",
  "G.E. Moore": "G. E. Moore",
  "W.V.O. Quine": "Willard Van Orman Quine",
  "Whitehead": "Alfred North Whitehead",
  "Kuki Shuzo": "Kuki Shūzō",
  "Lỗ Tấn (Lu Xun)": "Lỗ Tấn",
};

function canonicalAuthor(name) {
  return AUTHOR_ALIASES[name] || name;
}

function authorMatchesPrefix(prefix, author) {
  const left = normalize(prefix);
  const right = normalize(author);
  if (!left || !right) return false;
  if (left === right) return true;
  const leftParts = left.split(" ");
  const rightParts = right.split(" ");
  if (leftParts[leftParts.length - 1] !== rightParts[rightParts.length - 1]) {
    return false;
  }
  if (leftParts.length === 1) return true;
  return leftParts[0][0] === rightParts[0][0];
}

function splitWork(text) {
  const match = String(text).match(/^(.+?)\s+[—–-]\s+(.+)$/);
  if (!match) return null;
  return { author: match[1].trim(), title: match[2].trim() };
}

function buildLibrary() {
  const authors = new Map();
  for (const topic of state.topics.values()) {
    const rawNames = new Set(topic.thinkers || []);
    if (topic.category_id === "van-hoc-triet-hoc") rawNames.add(topic.name);
    const topicAuthors = Array.from(rawNames, canonicalAuthor).filter(Boolean);
    const soleAuthor = topicAuthors.length === 1 ? topicAuthors[0] : null;
    const titleAuthor =
      topic.category_id === "van-hoc-triet-hoc"
        ? canonicalAuthor(topic.name)
        : null;

    for (const name of topicAuthors) {
      if (!authors.has(name)) {
        authors.set(name, {
          name,
          works: new Set(),
          concepts: new Set(),
          topics: [],
        });
      }
      const entry = authors.get(name);
      (topic.texts || []).forEach((text) => {
        const parsed = splitWork(text);
        if (parsed && authorMatchesPrefix(parsed.author, name)) {
          entry.works.add(parsed.title);
        } else if (!parsed && (name === titleAuthor || name === soleAuthor)) {
          entry.works.add(text);
        }
      });
      (topic.concepts || []).forEach((concept) => entry.concepts.add(concept));
      entry.topics.push(topic);
    }
  }
  return Array.from(authors.values()).sort((a, b) =>
    normalize(a.name).localeCompare(normalize(b.name))
  );
}

function librarySearchText(author) {
  return normalize(
    [
      author.name,
      ...author.works,
      ...author.concepts,
      ...author.topics.map((topic) => topic.name),
    ].join(" ")
  );
}
/* ------------------------------------------------------------------ */
/* Navigation                                                         */
/* ------------------------------------------------------------------ */
function renderNav() {
  const nav = $("#category-nav");
  const authors = buildLibrary();
  const overview = `
    <a class="nav-item ${state.categoryId || state.topicId ? "" : "active"}" href="#/">
      <span class="nav-icon">Φ</span>
      <span class="nav-name">Tổng quan</span>
      <span class="nav-count">${state.topics.size}</span>
    </a>
    <a class="nav-item ${location.hash.startsWith("#/library") ? "active" : ""}" href="#/library">
      <span class="nav-icon">✧</span>
      <span class="nav-name">Thư viện tác giả</span>
      <span class="nav-count">${authors.length}</span>
    </a>`;
  const items = state.categories
    .map(
      (category) => `
      <a class="nav-item ${
        state.categoryId === category.id ? "active" : ""
      }" href="#/category/${escapeAttr(category.id)}">
        <span class="nav-icon">${escapeHtml(category.icon || "◆")}</span>
        <span class="nav-name">${escapeHtml(category.short || category.name)}</span>
        <span class="nav-count">${(category.topics || []).length}</span>
      </a>`
    )
    .join("");

  nav.innerHTML = `
    <div class="nav-label">Khám phá</div>
    ${overview}
    <div class="nav-label" style="margin-top:20px">Các nhánh lớn</div>
    ${items}`;
}

function updateNavActive() {
  const nav = $("#category-nav");
  $$(".nav-item", nav).forEach((item) => item.classList.remove("active"));
  const hash = location.hash || "#/";
  if (hash.startsWith("#/category/")) {
    const id = hash.split("/")[2];
    const link = $(`.nav-item[href="#/category/${CSS.escape(id)}"]`, nav);
    if (link) link.classList.add("active");
  } else if (hash.startsWith("#/topic/")) {
    const topic = state.topics.get(hash.split("/")[2]);
    if (topic) {
      const link = $(
        `.nav-item[href="#/category/${CSS.escape(topic.category_id)}"]`,
        nav
      );
      if (link) link.classList.add("active");
    }
  } else if (hash.startsWith("#/library")) {
    const link = $('.nav-item[href="#/library"]', nav);
    if (link) link.classList.add("active");
  } else if (!state.query.trim()) {
    const link = $('.nav-item[href="#/"]', nav);
    if (link) link.classList.add("active");
  }
}

async function loadTopicDetail(topicId) {
  const cached = state.topics.get(topicId);
  if (cached && typeof cached.content === "string") return cached;
  const response = await fetch(`/api/topics/${encodeURIComponent(topicId)}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const detail = await response.json();
  // Merge into the existing topic object so nav/cards keep their references.
  const target = state.topics.get(topicId) || {};
  Object.assign(target, detail);
  state.topics.set(topicId, target);
  // Also update the category's topic reference.
  for (const category of state.categories) {
    const list = category.topics || [];
    const idx = list.findIndex((item) => item.id === topicId);
    if (idx >= 0) {
      list[idx] = Object.assign(list[idx], detail);
      break;
    }
  }
  return target;
}

function route() {
  closeSidebar();
  const raw = (location.hash || "#/").replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  const kind = parts[0];
  const id = parts[1] || "";

  state.categoryId = kind === "category" ? id : null;
  state.topicId = kind === "topic" ? id : null;
  state.query = ($("#search") && $("#search").value) || "";
  updateNavActive();

  const main = $("#main");
  main.scrollTop = 0;

  if (state.query.trim()) {
    renderSearch();
    return;
  }
  if (kind === "topic" && state.topics.has(id)) {
    void renderTopic(id);
    return;
  }
  if (kind === "category" && state.categories.some((item) => item.id === id)) {
    renderCategory(id);
    return;
  }
  if (kind === "library") {
    renderLibrary();
    return;
  }
  renderOverview();
}

/* ------------------------------------------------------------------ */
/* Cards                                                              */
/* ------------------------------------------------------------------ */
function topicCard(topic, showCategory = false) {
  const tags = (topic.concepts || []).slice(0, 3);
  return `
    <a class="topic-card" href="#/topic/${escapeAttr(topic.id)}">
      <span class="topic-num">${escapeHtml(topic.number || "")}</span>
      <span class="topic-card-body">
        <h3>${escapeHtml(topic.name)}</h3>
        <span class="en">${
          showCategory
            ? escapeHtml(topic.category_name || "")
            : escapeHtml(topic.en || "")
        }</span>
        <p>${escapeHtml(topic.summary || "")}</p>
        ${
          tags.length
            ? `<span class="topic-tags">${tags
                .map((tag) => `<span>${escapeHtml(tag)}</span>`)
                .join("")}</span>`
            : ""
        }
      </span>
      <span class="topic-arrow">→</span>
    </a>`;
}

function categoryCard(category) {
  const count = (category.topics || []).length;
  return `
    <a class="category-card" href="#/category/${escapeAttr(category.id)}">
      <span class="category-top">
        <span class="category-icon">${escapeHtml(category.icon || "◆")}</span>
        <span class="category-count">${count} chủ đề</span>
      </span>
      <h3>${escapeHtml(category.name)}</h3>
      <span class="category-en">${escapeHtml(category.en || "")}</span>
      <p class="category-desc">${inlineMd(category.description || "")}</p>
      <span class="go">Mở nhánh này →</span>
    </a>`;
}

/* ------------------------------------------------------------------ */
/* Views                                                              */
/* ------------------------------------------------------------------ */
function renderLibrary() {
  const authors = buildLibrary();
  const cards = authors
    .map((author) => {
      const works = Array.from(author.works);
      const concepts = Array.from(author.concepts);
      const topics = author.topics.slice(0, 4);
      return `
        <article class="author-card" data-search="${escapeAttr(
          librarySearchText(author)
        )}">
          <h3>${escapeHtml(author.name)}</h3>
          ${
            works.length
              ? `<p class="author-works"><span>Tác phẩm</span>${escapeHtml(
                  works.slice(0, 5).join(" · ")
                )}</p>`
              : ""
          }
          ${
            concepts.length
              ? `<div class="author-chips">${concepts
                  .slice(0, 5)
                  .map((concept) => `<span>${escapeHtml(concept)}</span>`)
                  .join("")}</div>`
              : ""
          }
          <div class="author-topics">${topics
            .map(
              (topic) =>
                `<a href="#/topic/${escapeAttr(topic.id)}">${escapeHtml(
                  topic.name
                )}</a>`
            )
            .join("")}</div>
        </article>`;
    })
    .join("");

  $("#view").innerHTML = `
    <div class="crumbs">
      <a href="#/">Tổng quan</a><span class="sep">/</span>
      <span>Thư viện tác giả</span>
    </div>
    <header class="page-head">
      <div class="page-icon">✧</div>
      <div>
        <div class="page-en">Authors, Works &amp; Ideas</div>
        <h1>Thư viện tác giả</h1>
        <p class="page-desc">
          Tra cứu ${authors.length} triết gia, nhà văn cùng tác phẩm và khái niệm
          nổi bật của họ. Mỗi thẻ dẫn thẳng tới chủ đề tương ứng trong bản đồ.
        </p>
        <div class="page-meta">${authors.length} tác giả · tổng hợp từ toàn bộ ${state.categories.length} nhánh</div>
      </div>
    </header>

    <div class="library-tools">
      <input id="library-filter" type="search" placeholder="Lọc theo tên tác giả, tác phẩm, khái niệm…" autocomplete="off" aria-label="Lọc thư viện tác giả" />
      <span id="library-count">${authors.length} tác giả</span>
    </div>

    <section class="section" style="margin-top:22px">
      <div class="author-grid" id="author-grid">${cards}</div>
      <div class="empty" id="library-empty" hidden>
        <strong>Không tìm thấy tác giả</strong>Thử một từ khóa ngắn hơn.
      </div>
    </section>`;

  const filter = $("#library-filter");
  const grid = $("#author-grid");
  const count = $("#library-count");
  const empty = $("#library-empty");
  filter.addEventListener("input", () => {
    const query = normalize(filter.value.trim());
    let visible = 0;
    $$(".author-card", grid).forEach((card) => {
      const match = !query || card.dataset.search.includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    count.textContent = `${visible} tác giả`;
    empty.hidden = visible !== 0;
  });
}

function renderOverview() {
  const totalTopics = state.topics.size;
  const totalCategories = state.categories.length;
  const thinkers = new Set();
  const concepts = new Set();
  for (const topic of state.topics.values()) {
    (topic.thinkers || []).forEach((name) => thinkers.add(name));
    (topic.concepts || []).forEach((name) => concepts.add(name));
  }
  const categoriesHtml = state.categories.map(categoryCard).join("");
  const authorCount = buildLibrary().length;

  const curated = CURATED.map((id) => state.topics.get(id)).filter(Boolean);
  const featuredHtml = curated
    .map(
      (topic, index) => `
      <a class="feature-item" href="#/topic/${escapeAttr(topic.id)}">
        <span class="feature-glyph">${String(index + 1).padStart(2, "0")}</span>
        <span>
          <strong>${escapeHtml(topic.name)}</strong>
          <span>${escapeHtml(topic.category_name || "")}</span>
        </span>
      </a>`
    )
    .join("");

  $("#view").innerHTML = `
    <section class="hero">
      <div class="eyebrow">Bản đồ triết học · ${totalTopics} chủ đề</div>
      <h1 class="hero-title">Toàn cảnh <em>các nhánh</em><br />triết học</h1>
      <p class="hero-sub">
        Từ siêu hình học, nhận thức luận, đạo đức học đến triết học phương Đông,
        chính trị, ngôn ngữ và công nghệ. Chọn một nhánh, đi vào từng chủ đề và đọc
        trọn bộ nội dung đã được tổng hợp sẵn: khái quát, câu hỏi theo góc nhìn,
        khái niệm, triết gia, tác phẩm và lộ trình đọc.
      </p>
      <div class="hero-stats">
        <div class="stat"><strong>${totalCategories}</strong><span>Nhánh lớn</span></div>
        <div class="stat"><strong>${totalTopics}</strong><span>Chủ đề</span></div>
        <div class="stat"><strong>${thinkers.size}</strong><span>Triết gia</span></div>
        <div class="stat"><strong>${concepts.size}</strong><span>Khái niệm</span></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>Các nhánh lớn</h2>
          <p>Bản đồ được tổ chức theo vấn đề, truyền thống và thời kỳ.</p>
        </div>
      </div>
      <div class="category-grid">${categoriesHtml}</div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>Bắt đầu từ đâu?</h2>
          <p>Tám cửa ngõ tiêu biểu vào bản đồ tư tưởng.</p>
        </div>
      </div>
      <div class="feature-list">${featuredHtml}</div>
    </section>

    <section class="section">
      <a class="library-cta" href="#/library">
        <span class="library-cta-icon">✧</span>
        <span class="library-cta-text">
          <strong>Thư viện tác giả &amp; tác phẩm</strong>
          <em>${authorCount} triết gia, nhà văn — tác phẩm và ý niệm nổi bật của họ</em>
        </span>
        <span class="go">Mở thư viện →</span>
      </a>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>Cách đọc bản đồ</h2>
          <p>Ba bước để đi từ khái quát đến bức tranh lớn hơn.</p>
        </div>
      </div>
      <div class="steps">
        <div class="step">
          <span class="step-num">01</span>
          <h4>Chọn một nhánh</h4>
          <p>Duyệt theo chủ đề, truyền thống hoặc tìm trực tiếp tên triết gia, khái niệm.</p>
        </div>
        <div class="step">
          <span class="step-num">02</span>
          <h4>Đọc khung vấn đề</h4>
          <p>Mỗi chủ đề có khái quát, câu hỏi trọng tâm, khái niệm, triết gia và tác phẩm.</p>
        </div>
        <div class="step">
          <span class="step-num">03</span>
          <h4>Nối các chủ đề</h4>
          <p>Dùng phần liên hệ và chủ đề lân cận để lần theo bối cảnh rộng hơn trong bản đồ.</p>
        </div>
      </div>
    </section>`;
}

function renderCategory(categoryId) {
  const category = state.categories.find((item) => item.id === categoryId);
  if (!category) {
    renderOverview();
    return;
  }
  const topics = category.topics || [];
  $("#view").innerHTML = `
    <div class="crumbs">
      <a href="#/">Tổng quan</a><span class="sep">/</span>
      <span>${escapeHtml(category.name)}</span>
    </div>
    <header class="page-head">
      <div class="page-icon">${escapeHtml(category.icon || "◆")}</div>
      <div>
        <div class="page-en">${escapeHtml(category.en || "")}</div>
        <h1>${escapeHtml(category.name)}</h1>
        <p class="page-desc">${inlineMd(category.description || "")}</p>
        <div class="page-meta">${topics.length} chủ đề trong nhánh này</div>
      </div>
    </header>
    <section class="section" style="margin-top:32px">
      <div class="topic-grid">${topics.map((topic) => topicCard(topic)).join("")}</div>
    </section>`;
}

function renderSearch() {
  updateNavActive();
  const query = state.query.trim();
  const normalized = normalize(query);
  const results = [];
  for (const topic of state.topics.values()) {
    const haystack = normalize(
      [
        topic.name,
        topic.en,
        topic.summary,
        topic.category_name,
        topic.content || "",
        ...(topic.concepts || []),
        ...(topic.thinkers || []),
        ...(topic.texts || []),
        ...questionItems(topic).map((item) => item.text),
      ].join(" ")
    );
    if (haystack.includes(normalized)) results.push(topic);
  }

  const grid = results.length
    ? `<div class="topic-grid">${results
        .map((topic) => topicCard(topic, true))
        .join("")}</div>`
    : `<div class="empty"><strong>Không tìm thấy chủ đề</strong>Thử một từ khóa ngắn hơn, hoặc tên triết gia / khái niệm.</div>`;

  $("#view").innerHTML = `
    <div class="search-head">
      <div class="eyebrow">Tìm kiếm</div>
      <h1>“${escapeHtml(query)}”</h1>
      <p>${results.length} kết quả trong ${state.topics.size} chủ đề.</p>
    </div>
    <section class="section" style="margin-top:26px">${grid}</section>`;
}
async function renderTopic(topicId) {
  const base = state.topics.get(topicId);
  if (!base) {
    renderOverview();
    return;
  }

  // Fetch full content on demand (catalogue only ships metadata).
  if (typeof base.content !== "string") {
    $("#view").innerHTML = `
      <div class="loading-screen">
        <div class="spinner"></div>
        <span>Đang mở chủ đề…</span>
      </div>`;
    try {
      await loadTopicDetail(topicId);
    } catch (error) {
      // Only show error if we're still on the same topic.
      if (state.topicId !== topicId) return;
      $("#view").innerHTML = `
        <div class="empty" style="margin-top:60px">
          <strong>Không tải được chủ đề</strong>
          <p>${escapeHtml(error.message || "Lỗi không xác định")}</p>
          <p style="margin-top:16px"><a class="section-link" href="#/">Về tổng quan</a></p>
        </div>`;
      return;
    }
  }

  // User may have navigated away while we were fetching.
  if (state.topicId !== topicId) return;

  const topic = state.topics.get(topicId);
  if (!topic) {
    renderOverview();
    return;
  }

  const contentHtml = topic.content
    ? mdToHtml(topic.content)
    : `<p>${escapeHtml(topic.summary || "")}</p>`;

  // Previous / next within the same category
  const category = state.categories.find((item) => item.id === topic.category_id);
  const siblings = category ? category.topics || [] : [];
  const idx = siblings.findIndex((item) => item.id === topic.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

  const related = (topic.related || [])
    .map((id) => state.topics.get(id))
    .filter(Boolean)
    .map(
      (relatedTopic) =>
        `<a class="related-link-card" href="#/topic/${escapeAttr(relatedTopic.id)}">
          <span class="related-link-name">${escapeHtml(relatedTopic.name)}</span>
          <span class="related-link-cat">${escapeHtml(relatedTopic.category_name || "")}</span>
        </a>`
    )
    .join("");

  const conceptChips = (topic.concepts || [])
    .map((concept) => `<span class="chip">${escapeHtml(concept)}</span>`)
    .join("");

  $("#view").innerHTML = `
    <div class="crumbs">
      <a href="#/">Tổng quan</a><span class="sep">/</span>
      <a href="#/category/${escapeAttr(topic.category_id)}">${escapeHtml(
    topic.category_name || ""
  )}</a><span class="sep">/</span>
      <span>${escapeHtml(topic.name)}</span>
    </div>

    <article class="topic-article">
      <header class="topic-hero">
        <div class="topic-kicker">
          <span class="pill">${escapeHtml(topic.category_name || "")}</span>
          <span>${escapeHtml(topic.number || "")}</span>
        </div>
        <h1 class="topic-title">${escapeHtml(topic.name)}</h1>
        <p class="topic-en">${escapeHtml(topic.en || "")}</p>
        <p class="topic-summary">${escapeHtml(topic.summary || "")}</p>
        ${
          conceptChips
            ? `<div class="topic-hero-chips">${conceptChips}</div>`
            : ""
        }
      </header>

      <div class="reading-layout">
        <aside class="reading-toc" id="reading-toc" aria-label="Mục lục">
          <div class="reading-toc-inner">
            <div class="reading-toc-title">Mục lục</div>
            <nav class="reading-toc-nav" id="reading-toc-nav"></nav>
          </div>
        </aside>

        <div class="reading-main">
          <div class="reading-body" id="reading-body">
            ${contentHtml}
          </div>

          ${
            related
              ? `<section class="info-block related-block">
                  <h3>Chủ đề liên quan</h3>
                  <div class="related-link-grid">${related}</div>
                </section>`
              : ""
          }

          <nav class="topic-pager" aria-label="Chủ đề trước và sau">
            ${
              prev
                ? `<a class="pager-link prev" href="#/topic/${escapeAttr(prev.id)}">
                    <span class="pager-dir">← Chủ đề trước</span>
                    <span class="pager-name">${escapeHtml(prev.name)}</span>
                  </a>`
                : `<span class="pager-link prev empty"></span>`
            }
            ${
              next
                ? `<a class="pager-link next" href="#/topic/${escapeAttr(next.id)}">
                    <span class="pager-dir">Chủ đề sau →</span>
                    <span class="pager-name">${escapeHtml(next.name)}</span>
                  </a>`
                : `<span class="pager-link next empty"></span>`
            }
          </nav>
        </div>
      </div>
    </article>`;

  buildToc();
}

function buildToc() {
  const body = $("#reading-body");
  const nav = $("#reading-toc-nav");
  const toc = $("#reading-toc");
  if (!body || !nav || !toc) return;

  const headings = Array.from(body.querySelectorAll("h2, h3"));
  if (headings.length < 2) {
    toc.classList.add("empty");
    return;
  }

  const slugCounts = new Map();
  headings.forEach((heading) => {
    if (heading.id) return;
    const base =
      normalize(heading.textContent || "section")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "section";
    const count = slugCounts.get(base) || 0;
    slugCounts.set(base, count + 1);
    heading.id = count ? `${base}-${count + 1}` : base;
  });

  nav.innerHTML = headings
    .map((heading) => {
      const level = heading.tagName.toLowerCase();
      return `<a class="toc-link ${level}" href="javascript:void(0)" data-target="${escapeAttr(
        heading.id
      )}">${escapeHtml(heading.textContent || "")}</a>`;
    })
    .join("");

  nav.addEventListener("click", (event) => {
    const link = event.target.closest(".toc-link");
    if (!link) return;
    event.preventDefault();
    const id = link.dataset.target;
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // Highlight active section on scroll
  const main = $("#main");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      let activeId = "";
      for (const heading of headings) {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 140) activeId = heading.id;
      }
      $$(".toc-link", nav).forEach((link) => {
        link.classList.toggle("active", link.dataset.target === activeId);
      });
    });
  };
  main.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ------------------------------------------------------------------ */
init();
