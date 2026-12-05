import type { Work } from "@/types/work";

export const sampleWorks: Work[] = [
  {
    id: "digital-profile-book",
    slug: "digital-profile-book",
    title: "ページめくりのWebブック",
    description: "ページをめくりながら、学習テーマを読めるデジタルブック。",
    thumbnail: {
      url: "/images/profile-book.webp",
      width: 1200,
      height: 720,
      alt: "プロフィールブックの表紙を飾る山と湖の風景",
    },
    content: `<h2>本をめくるように記事を読む</h2>
<p>HTML・CSS・JavaScriptで、概要、制作テーマ、今後の目標を3つの見開きにまとめました。</p>
<h2>操作方法と表示を工夫</h2>
<p>矢印キー、ドラッグ、スワイプでページをめくれます。画面が狭いときは1カラムに切り替え、読みやすい幅を確保しています。</p>`,
  },
  {
    id: "react-pokedex",
    slug: "react-pokedex",
    title: "Reactポケモン図鑑",
    description: "PokéAPIのデータを使い、名前検索と詳細ページを実装した学習用アプリ。",
    thumbnail: {
      url: "/images/react-pokedex.webp",
      width: 1200,
      height: 720,
      alt: "Reactポケモン図鑑で使用しているモンスターボールのロゴ",
    },
    content: `<h2>一覧から詳細へ移動できる図鑑</h2>
<p>React、TypeScript、Viteを使った学習用の制作物です。PokéAPIのデータを取得し、一覧で名前を検索したり、選んだポケモンの詳細を直接開いたりできます。</p>
<h2>工夫した点</h2>
<p>React Routerで一覧と詳細を分け、TanStack Queryでデータ取得とキャッシュを管理しました。検索ロジックの動作はテストで確認できるようにしています。</p>`,
  },
];
