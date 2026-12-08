// works.js の一覧から、ギャラリー・ショップ・拡大表示を組み立てる
const LABEL = { design: "Design", illust: "Illust", past: "過去作品" };

// 画像があれば img、無ければ灰色の仮の枠を返す
function thumb(item, cls) {
  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    img.className = cls;
    return img;
  }
  const ph = document.createElement("div");
  ph.className = cls + " placeholder";
  ph.textContent = item.title;
  return ph;
}

// 「Illust / 2026」のような分類と年の表示。年が空なら分類だけにする
const meta = (w) => [LABEL[w.category] || "", w.year].filter(Boolean).join(" / ");

// works.js の HIDE_TITLES に入っている分類は、タイトルを画面に出さない
const titleHidden = (w) => typeof HIDE_TITLES !== "undefined" && HIDE_TITLES.includes(w.category);

// 文字だけの span を作る (作品名に記号が入っても崩れないよう textContent で入れる)
function span(cls, text) {
  const s = document.createElement("span");
  s.className = cls;
  s.textContent = text;
  return s;
}

// data-category の付いた #gallery に作品のカードを並べる ("all" なら全部)
function renderGallery() {
  const box = document.getElementById("gallery");
  if (!box) return;
  const cat = box.dataset.category;
  WORKS.filter((w) => cat === "all" || w.category === cat).forEach((w) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card" + (w.feature ? " feature" : "");
    card.appendChild(thumb(w, "card-img"));
    const cap = span("card-cap", "");
    if (!titleHidden(w)) cap.append(span("card-title", w.title));
    cap.append(span("card-meta", meta(w)));
    card.appendChild(cap);
    card.addEventListener("click", () => openViewer(w));
    box.appendChild(card);
  });
}

// #shop に頒布物を並べる。BOOTH の URL があれば新しいタブで開くリンクにする
function renderShop() {
  const box = document.getElementById("shop");
  if (!box) return;
  SHOP.forEach((s) => {
    const card = document.createElement(s.booth ? "a" : "div");
    card.className = "item" + (s.booth ? "" : " soon");
    if (s.booth) {
      card.href = s.booth;
      card.target = "_blank";
      card.rel = "noopener";
    }
    card.appendChild(thumb(s, "item-img"));
    const body = document.createElement("div");
    body.className = "item-body";
    body.append(span("item-event", `${s.event} / ${s.year}`), span("item-title", s.title), span("item-link", s.booth ? "BOOTHで見る →" : "準備中"));
    card.appendChild(body);
    box.appendChild(card);
  });
}

// 作品を大きく表示する (背景か × か Esc で閉じる)
function openViewer(w) {
  const dlg = document.getElementById("viewer");
  const big = thumb(w, "viewer-img");
  // Webサイトのような縦に長い画像は、幅に合わせて表示し、拡大表示の中で縦にスクロールさせる
  if (big.tagName === "IMG") big.addEventListener("load", () => big.naturalHeight > big.naturalWidth * 1.8 && big.classList.add("tall"));
  // views のある作品 (PC版とSP版など) は、見出しつきで縦に並べる
  const stage = dlg.querySelector(".viewer-stage");
  if (w.views?.length) {
    stage.replaceChildren(
      ...w.views.map((v) => {
        const fig = document.createElement("figure");
        fig.className = "viewer-view";
        const cap = document.createElement("figcaption");
        cap.textContent = v.label;
        fig.append(cap, thumb({ title: `${w.title} ${v.label}`, image: v.image }, "viewer-img"));
        return fig;
      })
    );
  } else stage.replaceChildren(big);
  stage.classList.toggle("multi", !!w.views?.length);
  dlg.querySelector(".viewer-cap").textContent = titleHidden(w) ? meta(w) : `${w.title} — ${meta(w)}`;
  // details のある作品は、画像の上に概要を出す (縦に長い画像でも最初に目に入るように)
  dlg.querySelector(".viewer-info")?.remove();
  if (w.details?.length) {
    const info = document.createElement("dl");
    info.className = "viewer-info";
    for (const d of w.details) {
      const dt = document.createElement("dt");
      dt.textContent = d.label;
      const dd = document.createElement("dd");
      if (d.url) {
        const a = document.createElement("a");
        a.href = d.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = d.text || d.url;
        dd.appendChild(a);
      } else dd.textContent = d.text;
      info.append(dt, dd);
    }
    dlg.querySelector(".viewer-stage").before(info);
  }
  // link のある作品 (公開したサイト等) は、拡大表示の左上に「サイトを見る」を出す
  dlg.querySelector(".viewer-link")?.remove();
  if (w.link) {
    const a = document.createElement("a");
    a.className = "viewer-link";
    a.href = w.link;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "サイトを見る →";
    dlg.appendChild(a);
  }
  dlg.showModal();
}

function setupViewer() {
  const dlg = document.getElementById("viewer");
  if (!dlg) return;
  dlg.querySelector(".viewer-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());
}

// 今のページのメニューに印を付ける
function markNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".nav a").forEach((a) => a.dataset.page === page && a.classList.add("active"));
}

// 「2026.10.30」のような日付から「2026-10」を取り出す。読めない日付は空にする
function monthKey(post) {
  const m = post.date.match(/^(\d{4})\D(\d{1,2})/);
  return m ? `${m[1]}-${m[2].padStart(2, "0")}` : "";
}

// ブログ一覧の上に出す年月の切り替えを作る (「すべて」と、記事のある年月)
function monthNav(months, selected) {
  const nav = document.createElement("nav");
  nav.className = "blog-months";
  nav.setAttribute("aria-label", "年月で絞り込む");
  const link = (href, text, active) => {
    const a = document.createElement("a");
    a.className = "blog-month" + (active ? " active" : "");
    a.href = href;
    a.textContent = text;
    nav.appendChild(a);
  };
  link("#", `すべて (${BLOG.length})`, !selected);
  for (const key of months) {
    const [y, m] = key.split("-");
    link(`#month-${key}`, `${y}年${Number(m)}月 (${BLOG.filter((p) => monthKey(p) === key).length})`, key === selected);
  }
  return nav;
}

// #blog に記事を出す。URL の # の後ろが記事の id なら本文を、month-年-月 なら その年月の一覧を、それ以外なら全部の一覧を出す
function renderBlog() {
  const box = document.getElementById("blog");
  if (!box || typeof BLOG === "undefined") return;
  const post = BLOG.find((p) => p.id === location.hash.slice(1));
  box.replaceChildren();
  document.querySelector(".lead")?.toggleAttribute("hidden", !!post);
  if (post) {
    const article = document.createElement("article");
    article.className = "blog-post";
    const h = document.createElement("h2");
    h.textContent = post.title;
    article.append(span("blog-date", post.date), h);
    if (post.image) {
      const img = document.createElement("img");
      img.src = post.image;
      img.alt = post.title;
      article.appendChild(img);
    }
    for (const text of post.body) {
      const p = document.createElement("p");
      p.textContent = text;
      article.appendChild(p);
    }
    const back = document.createElement("a");
    back.className = "blog-back";
    back.href = "#";
    back.textContent = "← 記事の一覧へ";
    article.appendChild(back);
    box.appendChild(article);
    return;
  }
  if (!BLOG.length) {
    const none = document.createElement("p");
    none.className = "lead";
    none.textContent = "まだ記事はありません。";
    box.appendChild(none);
    return;
  }
  const month = location.hash.slice(1).replace(/^month-/, "");
  const months = [...new Set(BLOG.map(monthKey).filter(Boolean))].sort().reverse();
  const selected = months.includes(month) ? month : "";
  box.appendChild(monthNav(months, selected));
  for (const p of BLOG.filter((p) => !selected || monthKey(p) === selected)) {
    const a = document.createElement("a");
    a.className = "blog-item";
    a.href = `#${p.id}`;
    a.append(span("blog-date", p.date), span("blog-title", p.title), span("blog-excerpt", p.body[0] || ""));
    box.appendChild(a);
  }
}

// data-r18 の付いたリンク (成人向けの作品も置いている BOOTH ショップ) は、開く前に年齢を確かめる
function setupAgeCheck() {
  document.querySelectorAll("a[data-r18]").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (!confirm("このショップには成人向け（18禁）の作品が含まれます。\nあなたは18歳以上ですか？")) e.preventDefault();
    })
  );
}

document.getElementById("year").textContent = new Date().getFullYear();
setupAgeCheck();
markNav();
renderGallery();
renderShop();
renderBlog();
window.addEventListener("hashchange", () => {
  renderBlog();
  scrollTo(0, 0);
});
setupViewer();
