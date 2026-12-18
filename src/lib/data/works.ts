export type Work = {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  tags: string[];
};

export const works: Work[] = [
  {
    title: "交換部品ドットコム",
    description:
      "シェーバーの替刃や電動歯ブラシの替えブラシを、本体の型番から逆引きできるサイト。メーカー公式資料から適合データを整備し、ショップ別の価格比較もできるようにしました。",
    url: "https://koukan-buhin.com/",
    imageUrl: "https://koukan-buhin.com/images/og-image.jpg",
    tags: ["Next.js", "Vercel", "Supabase"],
  },
  {
    title: "イヤホン比較サイト",
    description:
      "イヤホン・ヘッドホンのスペック比較サイト。フィルタリングと一覧表示を中心に、使いやすいUIを意識して開発しました。",
    url: "https://earphone-compare.com/",
    imageUrl: "https://earphone-compare.com/images/og-image.jpg",
    tags: ["Next.js", "Vercel", "Supabase"],
  },
  {
    title: "ラーメン店比較サイト",
    description:
      "全国のラーメン店を比較・検索できるサイト。Cloudflare Workers（OpenNext）で動かし、店舗データは週次バッチで生成したJSONをR2から配信する構成で運用しています。",
    url: "https://ramen-compare.com/",
    imageUrl: "https://ramen-compare.com/opengraph-image.png",
    tags: [
      "Next.js",
      "Cloudflare Workers (OpenNext)",
      "R2",
      "GitHub Actions",
    ],
  },
];
