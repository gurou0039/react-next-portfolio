# 制作ノート | Web & 3D ポートフォリオ

Web制作と3Dモデリングのポートフォリオです。制作したWebサイトと学習記録を紹介します。授業の[制作手順](https://kyototech.notion.site/41124b6a67ce81bc87fcf6ccc5c3aaf5)と `textbook-walkthrough-2026-09-06` 版の雛形を使用しています。

## ローカルで見る

Node.js 24系を使用します。

```bash
npm ci
PORTFOLIO_LOCAL_PREVIEW=1 npm run dev
```

ターミナルに表示されたURLを開きます。プレビューでは、CMSの環境変数が両方とも空の場合に限り、`data/sample-posts.ts` と `data/sample-works.ts` に収録した原稿を表示します。CMSの設定は `.env.local` を読み込みます。公開環境ではプレビューを使いません。

```bash
npm run check
npm run test:curriculum
```

## microCMSの設定

1. `blogs` と `works` をリスト形式で作成します。両方のAPIに `title`（必須・テキスト）、`description`（テキストエリア）、`content`（リッチエディタ）、`thumbnail`（画像）を設定します。
2. ブログ記事を2件以上、作品を1件以上公開します。登録する原稿は `data/sample-posts.ts` と `data/sample-works.ts` にあり、画像は `public/images/` にあります。APIが付与するコンテンツIDが詳細URLに使われます。
3. `.env.example` を参考に、プロジェクト直下の `.env.local` に `MICROCMS_SERVICE_DOMAIN`（サービスID）と `MICROCMS_API_KEY`（両APIのGET専用キー）を設定します。`.env.local` はGitの追跡対象から除外されています。
4. `node --env-file=.env.local scripts/check-cms.mjs` で接続を確認してから `npm run dev` を再起動します。記事と作品の一覧・詳細を開き、CMSでタイトルや本文を変更して公開するとページの再読み込みで反映されることを確認します。

## 公開サイト

[制作ノートを開く](https://web-3d-work-notes.vercel.app/)

公開サイトで、ブログ2件と作品2件の一覧・詳細、画像、404ページを確認しました。microCMSで変更した記事の概要が、再デプロイなしでトップ・ブログ一覧・記事詳細に反映されることも確認しています。

VercelのHobbyプランを使用しています。公開ページはサイトの用途や作品を紹介し、GitHubリポジトリは非公開です。

## Vercelの構成

[GitHubリポジトリ](https://github.com/gurou0039/react-next-portfolio)の `main` をVercelにインポートします。ProductionにmicroCMSの2変数と、公開先のURLを指定した `NEXT_PUBLIC_SITE_URL` を設定します。`MICROCMS_API_KEY` はVercelのSecretとして保存し、サーバー側からの読み取りに使います。

## デザイン方針

濃紺に銅色を合わせ、本文や説明文は長くなる箇所の行間を広めに取りました。トップには制作実績と最近の記事を2件ずつ配置し、一覧では掲載された項目をまとめて確認できるようにしています。狭い画面では、作品を1列に並べます。

トップの金属リボンは3D制作への関心を表すAI生成の装飾画像です。作品画像には、既存のプロフィールブックの表紙と図鑑で使われているロゴを使用しています。ポケモンの名称・画像等の権利は各権利者に帰属します。
