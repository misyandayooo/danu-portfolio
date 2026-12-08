// 作品の一覧。1作品 = 1行 ({ } の1かたまり)。image を空 ("") にすると灰色の仮の枠が出る
// category は "design" か "illust" か "past" (過去作品。Works の一覧にだけ出る)。上にある物ほど先に並ぶ。year は分からなければ空 ("") でよい (表示されない)
// link を付けると (例: GitHub Pages で公開したサイト)、拡大表示に「サイトを見る →」が出る
// details を付けると、拡大表示の上に概要 (見出しと内容。url があればリンク) が出る
// feature: true を付けると、一覧で他の作品より大きく表示する
// views を付けると、拡大表示で複数の画像を見出しつきで並べる (例: PC版とSP版)。一覧のサムネイルは image
// ここに入れた分類は、サイトにタイトルを表示しない (タイトル自体は下の一覧に残す)。表示に戻す時は [] にする
const HIDE_TITLES = ["illust"];

const WORKS = [
  { category: "past", title: "DANU'S BOOK", year: "2026", image: "images/shop/book-01.jpg", feature: true,
    details: [
      { label: "概要", text: "COMITIA155 に出したイラスト＆キャラ設定集" },
      { label: "BOOTH", text: "【COMITIA155】DANU'S BOOK", url: "https://nikukyuuudayooon.booth.pm/items/8022505" },
    ] },
  { category: "illust", title: "Illust 01", year: "", image: "images/illust/illust-01.jpg" },
  { category: "illust", title: "Illust 02", year: "", image: "images/illust/illust-02-v2.jpg" },
  { category: "illust", title: "Illust 03", year: "", image: "images/illust/illust-03-v3.jpg" },
  { category: "illust", title: "Illust 04", year: "", image: "images/illust/illust-04.jpg" },
  { category: "illust", title: "Illust 05", year: "", image: "images/illust/illust-05.jpg" },
  { category: "illust", title: "Illust 06", year: "", image: "images/illust/illust-06.jpg" },
  { category: "illust", title: "Victor", year: "", image: "images/illust/illust-07.jpg" },
  { category: "illust", title: "Lucia", year: "", image: "images/illust/illust-08.jpg" },
  { category: "illust", title: "Katy", year: "", image: "images/illust/illust-09.jpg" },
  { category: "illust", title: "水たばこ", year: "", image: "images/illust/illust-10.jpg" },
  { category: "illust", title: "Illust 11", year: "", image: "images/illust/illust-11.jpg" },
  { category: "illust", title: "Illust 12", year: "", image: "images/illust/illust-12.jpg" },
  { category: "illust", title: "Illust 13", year: "", image: "images/illust/illust-13.jpg" },
  { category: "illust", title: "Illust 14", year: "", image: "images/illust/illust-14.jpg" },
  { category: "illust", title: "Illust 15", year: "", image: "images/illust/illust-15.jpg" },
    { category: "illust", title: "Illust 16", year: "", image: "images/illust/illust-16.jpg" }
    { category: "illust", title: "Illust 17", year: "", image: "images/illust/illust-17.JPG" },
    { category: "illust", title: "Illust 18", year: "", image: "images/illust/illust-18.jpg" },
];

// Shop に並べる頒布物。booth に BOOTH の商品ページの URL を入れると、押した時にそこへ飛ぶ (空なら「準備中」)
const SHOP = [
  { title: "DANU'S BOOK", event: "COMITIA155", year: "2026", image: "images/shop/book-01.jpg", booth: "https://nikukyuuudayooon.booth.pm/items/8022505" },
  { title: "アクリルキーホルダー【ハット】", event: "Goods", year: "2026", image: "images/shop/goods-01.jpg", booth: "https://nikukyuuudayooon.booth.pm/items/8022291" },
  { title: "アクリルキーホルダー【ヴィクター】", event: "Goods", year: "2026", image: "images/shop/goods-02.jpg", booth: "https://nikukyuuudayooon.booth.pm/items/8022319" },
  { title: "ポストカード", event: "Goods", year: "2026", image: "images/shop/goods-03.jpg", booth: "https://nikukyuuudayooon.booth.pm/items/8031162" },
];
