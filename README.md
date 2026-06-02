# holoIGNITE 公式サイト

**ホロライブ楽曲オンリーDJイベント「holoIGNITE」の公式サイト**

## 🔥 概要

NEON TECH × HOLOLIVE CLUB EVENT をコンセプトにした、
クラブイベントとしてかっこよく、でもファンイベントとして入りやすいデザインのシングルページサイトです。

---

## ✅ 実装済み機能

- ヒーローセクション（ロゴ・キャッチコピー・CTAボタン）
- イベント概要セクション
- 開催情報カード（日時・会場・料金）
- Crew セクション（Guest DJ / DJ / VJ 分類）
- メンバーカード（クリックでモーダル表示）
- メンバーモーダル（プロフィール・動画埋め込み・SNSリンク）
- 参加表明セクション
- フッター（SNSリンク・fan-made表記）
- Canvas ベースのデジタル粒子 + ネオンライン + グリッド背景
- スクロールフェードインアニメーション
- スムーズスクロール（ナビオフセット対応）
- ハンバーガーメニュー（スマホ対応）
- レスポンシブデザイン（スマホ最優先）
- SEO / OGP メタタグ
- グリッチテキストアニメーション

---

## 📁 ファイル構成

```
index.html           メインページ
css/
  style.css          全スタイル（ネオンテック世界観）
js/
  data.js            ★ イベント情報・メンバーデータ（ここを編集）
  bg.js              Canvas 背景アニメーション
  main.js            インタラクション・モーダル等
images/
  logo.svg           holoIGNITE ロゴ（SVG）
```

---

## ✏️ 更新方法

### イベント情報の更新

`js/data.js` の `eventData` を編集します：

```js
const eventData = {
  title:    "holoIGNITE",
  date:     "2024年XX月XX日（X）開場 XX:XX / 開演 XX:XX",  // ← ここを変更
  venue:    "秋葉原雷神",
  venueUrl: "https://...",   // ← 会場URL
  price:    "2500円 / 1D込み",
  entryUrl: "https://twvt.me/holoignite_55"
};
```

### メンバーの追加・変更

`js/data.js` の `members` 配列を編集します：

```js
{
  id:           "ユニークID",
  name:         "DJ NAME",
  role:         "DJ",        // "DJ" | "VJ"
  isGuest:      false,       // true でゲストセクションに表示
  image:        null,        // 画像URL or null（プレースホルダー表示）
  shortProfile: "カード上の短いプロフィール",
  fullProfile:  "モーダルに表示する詳細プロフィール",
  videoLinks:   ["YouTubeのVideoID"],   // YouTube動画ID（複数可）
  snsLinks: [
    { icon: "fab fa-twitter", label: "Twitter", url: "https://..." }
  ]
}
```

### SNSリンクの追加（フッター）

`js/data.js` の `snsLinks` 配列のコメントを外してURLを設定してください。

---

## 🎨 デザインコンセプト

| 要素 | 設定値 |
|---|---|
| ベースカラー | ダークネイビー `#050a14` |
| メインカラー | ネオンオレンジ `#ff6a00` |
| サブカラー | シアン `#00e5ff` |
| アクセント | マゼンタ `#d400ff`（控えめ） |
| テキスト | 白ベース |
| フォント | Orbitron（見出し）/ Rajdhani（英語）/ Noto Sans JP（日本語） |

---

## 🚀 今後の拡張案

- [ ] 実際のロゴ画像（PNG）への差し替え
- [ ] メンバーの宣材写真追加
- [ ] 過去開催アーカイブセクション
- [ ] 動画ハイライトセクション
- [ ] SNS埋め込みタイムライン

---

## ⚠️ 注意事項

- このサイトはファンが運営する非公式イベントサイトです
- Cover Corp. およびホロライブプロダクションとは無関係です
