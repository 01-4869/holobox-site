/**
 * holoIGNITE – Data Configuration  v2
 * =============================================
 * このファイルを編集するだけでイベント情報・メンバーを更新できます。
 * =============================================
 */

/* ─────────────────────────────────────
   イベント情報
   ───────────────────────────────────── */
const eventData = {
  title:    "holoIGNITE",
  date:     "後日更新",          // 例: "2025年XX月XX日（X）開場 XX:XX / 開演 XX:XX"
  venue:    "秋葉原雷神",
  venueUrl: "#",                  // 例: "https://example.com/venue"
  price:    "2500円 / 1D込み",
  entryUrl: "https://twvt.me/holoignite_vol_01"
};

/* ─────────────────────────────────────
   SNS リンク（フッター）
   ───────────────────────────────────── */
const snsLinks = [
  // 使用する場合はコメントを外してURLを設定してください
  // { icon: "fab fa-twitter", label: "Twitter / X", url: "https://twitter.com/holoignite" },
  // { icon: "fab fa-youtube", label: "YouTube",    url: "https://youtube.com/" },
  // { icon: "fab fa-instagram", label: "Instagram", url: "https://instagram.com/" },
];

/* ─────────────────────────────────────
   DJプロフィール（DJ PROFILE セクション用）
   ─────────────────────────────────────
   order:        表示順（数値が小さい順）
   number:       カードに表示するナンバリング文字列
   name:         名前
   role:         肩書き（カード上に表示）
   image:        画像URL または null（プレースホルダー）
   shortProfile: カード上の短い説明（2行程度）
   fullProfile:  モーダルに表示する詳細プロフィール（\n で改行）
   oshiHolo:     推しホロメン（文字列、複数の場合は "・" 区切り）
   videoLinks:   YouTube動画ID の配列（モーダルに埋め込み）
   snsLinks:     { icon, label, url } の配列（モーダルに表示）
   ───────────────────────────────────── */
const djProfiles = [
  {
    order:        1,
    number:       "01",
    name:         "01",
    role:         "Organizer / DJ",
    image:        null,
    shortProfile: "テーブリストとして活動。APOPとターンテーブリズムの融合を掲げ、独自のDJスタイルを展開。",
    fullProfile:  "2015年よりターンテーブル表現に魅せられ、テーブリストとして本格的に活動開始。\n\nAPOPとターンテーブリズムの融合を掲げ、スクラッチやジャグリングを取り入れた独自のDJスタイルを展開。\n\n2026年よりホロライブ楽曲オンリーイベント「holoIGNITE」へ参加。",
    oshiHolo:     "桃鈴ねね",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    order:        2,
    number:       "02",
    name:         "YU⇔YA",
    role:         "DJ",
    image:        null,
    shortProfile: "テーブリズムとホロライブ楽曲の可能性を追求し、独自のプレイスタイルを模索している。",
    fullProfile:  "2015年にアニソンクラブカルチャーと出会い、DJとして活動開始。\n\nテーブリズムとホロライブ楽曲の可能性を追求し、独自のプレイスタイルを模索している。",
    oshiHolo:     "尾丸ポルカ",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    order:        3,
    number:       "03",
    name:         "りゅうへい",
    role:         "DJ",
    image:        null,
    shortProfile: "2019年にアニクラ文化に触れ、2026年にDJデビュー。ホロライブを中心とした選曲でフロアを盛り上げる。",
    fullProfile:  "2019年にアニクラ文化に触れ、2026年にDJデビュー。\n\nホロライブを中心とした選曲で、フロアを盛り上げるプレイを目指している。",
    oshiHolo:     "癒月ちょこ・尾丸ポルカ・轟はじめ・虎金妃笑虎・森カリオペ",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    order:        4,
    number:       "04",
    name:         "みな / akamina",
    role:         "DJ",
    image:        null,
    shortProfile: "トラックメーカー兼コスプレDJ。オリジナルRemixやMashupを武器に独創的なDJスタイルを展開。",
    fullProfile:  "トラックメーカー兼コスプレDJ。\n\nVtuber、ボカロ、Kawaiiなど幅広いジャンルをプレイ。\n\nオリジナルRemixやMashupを武器に独創的なDJスタイルを展開。",
    oshiHolo:     "火威青・癒月ちょこ",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    order:        5,
    number:       "05",
    name:         "μ@koto",
    role:         "DJ",
    image:        null,
    shortProfile: "関東を中心に活動するVtuber系DJ。文脈を活かした選曲とテクニカルなプレイスタイルが魅力。",
    fullProfile:  "関東を中心に活動するVtuber系DJ。\n\nライバー同士の関係性や楽曲背景を深く理解し、文脈を活かした選曲に定評がある。\n\nワードプレイや高度な繋ぎなどテクニカルなプレイスタイルも魅力。",
    oshiHolo:     "猫又おかゆ・獅白ぼたん・ハコス・ベールズ・百鬼あやめ・井月みちる",
    videoLinks:   [],
    snsLinks:     []
  },
];

/* ─────────────────────────────────────
   Crew メンバー（Crew セクション用）
   role: "DJ" | "VJ" | "GUEST"
   isGuest: true → ゲストセクションに表示
   ───────────────────────────────────── */
const members = [
  {
    id:           "dj_01",
    name:         "01",
    role:         "DJ",
    isGuest:      false,
    image:        null,
    shortProfile: "Organizer / DJ。テーブリズムとAPOPの融合。",
    fullProfile:  "",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    id:           "dj_yuya",
    name:         "YU⇔YA",
    role:         "DJ",
    isGuest:      false,
    image:        null,
    shortProfile: "テーブリズムとホロライブ楽曲の可能性を追求。",
    fullProfile:  "",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    id:           "dj_ryuhei",
    name:         "りゅうへい",
    role:         "DJ",
    isGuest:      false,
    image:        null,
    shortProfile: "2026年DJデビュー。ホロライブ楽曲でフロアを熱く。",
    fullProfile:  "",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    id:           "dj_mina",
    name:         "みな / akamina",
    role:         "DJ",
    isGuest:      false,
    image:        null,
    shortProfile: "コスプレDJ。オリジナルRemix・Mashupでフロアを支配。",
    fullProfile:  "",
    videoLinks:   [],
    snsLinks:     []
  },
  {
    id:           "dj_mukoto",
    name:         "μ@koto",
    role:         "DJ",
    isGuest:      false,
    image:        null,
    shortProfile: "文脈を活かした選曲とテクニカルプレイが魅力。",
    fullProfile:  "",
    videoLinks:   [],
    snsLinks:     []
  },
];
