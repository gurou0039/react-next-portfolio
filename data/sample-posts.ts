import type { Post } from "@/types/post";

export const samplePosts: Post[] = [
  {
    id: "first-post",
    slug: "first-post",
    title: "作品と制作過程をどう伝えるか",
    description: "作品の目的、使った技術、工夫した点をどの順番で紹介するかを整理しました。",
    publishedAt: "2026-12-05T00:00:00+09:00",
    content: [
      "作品を初めて見る人にも制作の意図が伝わるように、目的、使った技術、工夫した点の順に紹介することにしました。",
      "一覧では概要だけを読めるようにし、詳細ページでは操作方法や実装の考え方まで説明します。これから作る作品も同じ形式で記録していきます。",
    ],
  },
  {
    id: "blender-basics",
    slug: "blender-basics",
    title: "Blenderで形をつくる練習",
    description: "形の作り方や厚みの付け方など、モデリングの基礎を学習中です。",
    publishedAt: "2026-12-04T00:00:00+09:00",
    thumbnail: {
      url: "/images/bronze-ribbon.webp",
      width: 1440,
      height: 960,
      alt: "金属の帯を輪にした参考ビジュアル（AI生成）",
    },
    content: [
      "Blenderで、基本の形を組み合わせたり厚みを付けたりする練習をしています。ひとつの角度から形がよく見えても、回転させるとバランスが違って見えることがあります。",
      "次はUVとマテリアルの扱いを学び、イメージした形を質感まで含めて仕上げられるようになりたいです。",
    ],
  },
];
