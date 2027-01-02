# 情報ラボ（joholab.net）

高校「情報Ⅰ」の内容を、手を動かして体験できる無料教材サイト。
GitHub Pages で公開。`main` に push すると自動デプロイされる（反映まで1〜2分）。

- 本番URL: https://joholab.net/
- リポジトリ: nakyatsukuruapp/nakyatsukuruapp.github.io
- ドメイン: Cloudflare Registrar（DNSもCloudflare、プロキシはOFF＝DNSのみ）

## ディレクトリ構成

```
/
├── index.html          トップページ（教材一覧）
├── ads.txt             AdSense用（pub-ID設定済み）
├── robots.txt
├── sitemap.xml         教材を追加したら必ずURLを追記する
├── CNAME               joholab.net（GitHubが自動生成。消さない）
├── _config.yml         Jekyllの設定。CLAUDE.md を公開対象から外している
├── _tools/             作業用スクリプト（apply-zip.py）。「_」始まりなので公開されない
├── _work/              zipとその展開物の置き場。gitignore済み
├── tools/slide-generator/ 授業スライド（pptx）の生成。_config.yml で公開対象から除外。node_modules と *.pptx は gitignore済み
├── image/index.html    画像のデジタル化（標本化・量子化・符号化＋ドット絵）
├── binary/index.html   2進数・16進数（しくみ／変換練習／ビットゲーム／2進⇔16進ゲーム）
├── bits/index.html     データはすべて0と1（ファイルの中身／画像を音に／音を画像に）
├── jpeg/index.html     JPEGをくり返し保存すると（世代劣化。保存のしかた3通り×回数・画質）
├── rfid/index.html     RFID（電子タグ）（バーコードとくらべる／読み分けのしくみ／電波が届く距離）
├── program/index.html  共通テスト用プログラム表記（プログラムを動かす／フローチャート／Pythonと見比べる／書き方の一覧）
├── dncl-quiz/index.html プログラムの穴埋め演習（6問・★1〜3・#q1〜#q6 で1問ずつURL）。処理系は program/index.html の写し。
│                       直したら両方を直す。問題を足したら node _tools/check-dncl-quiz.js で検証する
├── mock/index.html     共通テスト直前ミニ模試（4分野×5問の4択・分野別の正答率・教材へのリンク）。プログラムの3問は dncl-quiz と同じ。
│                       問題を直したら node _tools/check-mock.js で検証する。試験日は mock/ と トップの script の2か所（年度が変わったら直す）
├── examday/index.html  共通テスト「情報Ⅰ」本番の日の1枚（日ごとの確認／持ち物／60分の時間配分／14項目のチェック。A4の1枚に印刷）。
│                       日程・決まりは大学入試センターの「受験上の注意」、時間配分は前年度の配点から計算。年度が変わったら全部確かめ直す
├── selfscore/index.html 共通テスト「情報Ⅰ」自己採点（マーク番号→大問別・分野別の得点→教材）。正解の表は KEYS に、公式の表を1行ずつ写す。
│                       ready:true で、点の合計などが合う時だけ採点できる。直したら node _tools/check-selfscore.js で検証し、公式のPDFと見比べる。
│                       問題文は載せない。年度が変わったら KEYS に足し、内容の分類（TOPICS）も付ける
├── cross/index.html    領域をまたぐ演習（貸出機の待ち行列×プログラム／パンの仕入れ×データ分析／共通テストと教材の対応）
├── about/index.html   情報ラボについて・運営者情報（誰のためのサイトか、教材の構成、広告について）
├── contact/index.html お問い合わせ（連絡先、書いてほしいこと、返信について）
├── privacy/index.html プライバシーポリシー（AdSense・Cookie の記載あり。改定したら最終改定日を更新）
├── qr-attend/index.html 校内用のQR出欠。noindex・フッターなし・sitemap に載せない
├── physlog/pages/      PhysLog の公開ページ（トップ／プライバシーポリシー／サポート）。front matter の permalink で /PhysLog/ から出す。URL は App Store に登録済みなので変えない
├── web/index.html      Webページが表示されるまで（表示までの流れ／DNSで名前を調べる／URLとHTTP）
├── sql/index.html      データベースとSQL（SQLで検索する／選択・射影・結合／正規化）
├── copyright/index.html 著作権と知的財産（この使い方はOK？／保護期間を計算／CCライセンス／知的財産権の種類）
├── numerr/index.html   数の表し方と計算の誤差（負の数（2の補数）／小数の表し方／誤差を体験する）
├── lessons/index.html  情報Ⅰ 授業の進め方ガイド（全42時間の授業案／年間の流れ／教材の対応）。授業案データは同ファイル内の L 配列
├── problem/index.html  問題解決の手法（アイデアを出して整理する／原因を深掘りする／解決策を比べる／アンケートを作る）
├── personal/index.html 個人情報とプライバシー（これは個人情報？／写真にひそむ情報／匿名にしたつもりでも…／ネットに出した情報は消えない）
├── design/index.html   情報デザイン（色の見え方のちがい／読みやすさを測る／レイアウトの4原則／伝え方を選ぶ）
├── html/index.html     HTMLとCSS（書いてすぐ見る／タグの構造を見る／CSSを試す／クイズ）
├── hash/index.html     ハッシュと電子署名（ハッシュ値を作る／改ざんを見つける／電子署名／パスワードの保存と二要素認証）
├── sheet/index.html    表計算のしくみ（表計算ソフトを動かす／相対参照と絶対参照／並べ替えと抽出／関数クイズ）
├── textmining/index.html テキストマイニング（ことばを数える／いっしょに出ることば／データを整える／オープンデータ）
├── lan/index.html      LAN環境構築シミュレーター（本体は lan/simulator.html を iframe で表示）
├── qr/index.html       QRコードとバーコード（QRコード／JANコード／CODE128。qrcode-generator を同梱）
├── charref/index.html  文字参照を変換しよう（変換／表示の比較／1文字ずつ調べる）
├── webapi/index.html   WebAPIを体験しよう（郵便番号検索 zipcloud／気象庁の天気予報。外部と通信する）
├── apps/index.html     サンプルアプリ集（12本。データは同ファイル内の APPS 配列。天気予報アプリは気象庁と通信する）
├── ai-inside/index.html AIの中身を見てみよう（呼ばれるのは誰か／計算の量を比べる／思い違いを確かめる）。誰が呼ばれるかの点数は説明用。数値の出どころは記事の末尾
├── server/index.html   負荷分散と冗長化（負荷分散を試す／1台止まったら／稼働率を計算する）。シミュレーションは同ファイル内の simulate()
└── sensor/index.html   計測と制御（センサーの値を読む／条件で制御する／プログラムで制御する／身の回りの計測と制御）
```

`CLAUDE.md` は Claude Code が起動時に読み込むため、リポジトリ直下から動かさない。
サブフォルダに置くと起動時に読まれなくなる（読み込まれるのは作業ディレクトリと
その上位階層のみ）。公開だけを止めたいので `_config.yml` の `exclude` で除外している。

## 新しい教材を追加する手順

1. `<slug>/index.html` を作る（例: `sound/index.html`）
2. `index.html`（トップ）の「準備中」カードを、実際のリンクカードに差し替える
3. `sitemap.xml` に `<url><loc>https://joholab.net/<slug>/</loc>...</url>` を追加
4. 全ページのフッター（`.sitefoot`）に新教材へのリンクを追加
5. commit して push

## zip で更新を受け取ったとき

zipをリポジトリに手で展開しない。`binary/index.html` などをルートに置いてしまう事故が起きる。

```bash
python3 _tools/apply-zip.py joholab_v8.zip          # 確認のみ
python3 _tools/apply-zip.py joholab_v8.zip --apply  # 反映する
```

スクリプトがやること:
- 各ファイルの canonical URL と置き先のパスが合っているか検証し、
  食い違ったら反映を中止する（取り違えの防止）
- 現在あるのに新版から消えている目印を警告する（巻き戻しの検出）
- 反映後、zipを `_work/` に片づける

警告が出たら、そのまま `--apply` せず、巻き戻して良いかを確かめる。
**zipは必ず最新のリポジトリ内容から作ってもらう**こと。古い版から作られたzipは、
過去の修正を巻き戻す。

## 教材ページの決まりごと

### 全体
- **1ファイル完結**。外部CSS・JS・フォント・画像に依存しない（CDNも使わない）
- スマホ・タブレットで指で操作できること（`touch-action:none`、ポインタイベント）
- `localStorage` などのブラウザストレージは使わない
- 日本語。漢字は高校生が読める範囲。専門用語は初出時に説明する

### 必須の head 要素
```html
<title>（教材名）｜joholab（情報ラボ）</title>
<meta name="description" content="（120字程度。何ができるツールか）">
<link rel="canonical" href="https://joholab.net/<slug>/">
<meta property="og:title" / "og:description" / "og:type" / "og:url">
<meta property="og:site_name" content="joholab（情報ラボ）">
```
og:title も末尾は「｜joholab（情報ラボ）」。数強塾の「情報ラボ」（個別指導）と区別するため英字名を前に出す。
`<head>` の末尾に AdSense ローダーを入れる（下記「広告」参照）。

### ページ構成（この順番）
1. `header`（`.sitenav` パンくず → `h1` → `.lead`）
2. タブ（複数モードがある場合）
3. ツール本体
4. `section.article` — **解説記事を必ず入れる。2000字以上**
   記事の終わりに「授業で使うときのポイント」（`<!-- teach:start -->`〜`<!-- teach:end -->`：ねらい・進め方の例・つまずきやすい点・振り返りの問い）を置く
   検索流入とAdSense審査の両方に効くので省略しない
5. `.ad-slot` 広告枠（AdSense の審査に通るまでは置かない。2026年11月時点で未設置）
6. `.sitefoot` フッター

### デザイントークン
```css
--navy:#2F5496;  /* 見出し・主要UI */
--ink:#1F3864;   /* 濃い文字・暗背景 */
--paper:#ffffff;
--panel:#F2F5FA; --panel2:#E7ECF5;  /* カード地 */
--muted:#5B6472; --line:#C9D2E0;
--ok:#2E7D4F;    /* 正解・安全 */
--ng:#C00000;    /* 誤り・危険 */
--gold:#C49A2B;  /* アクセント */
```
- フォント: `"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif`
- 数値・符号は等幅: `ui-monospace,Consolas,monospace`
- `.wrap{max-width:1060px}`、記事本文に `max-width` を掛けない（横いっぱいに広げる）
- 暗い背景のパネル: `linear-gradient(180deg,#22345a,#1b2c4d)`
- `@media (prefers-reduced-motion:reduce)` でアニメーションを止める

## 広告

`<head>`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7076767152814369" crossorigin="anonymous"></script>
```
本文末（フッターの前）:
```html
<div class="ad-slot" aria-label="広告">
  <span class="ad-label">広告 / PR</span>
  <div class="ad-placeholder">広告枠（AdSenseの審査通過後にここへ表示されます）</div>
  <ins class="adsbygoogle" style="display:block"
       data-ad-client="ca-pub-7076767152814369" data-ad-slot="XXXXXXXXXX"
       data-ad-format="auto" data-full-width-responsive="true"></ins>
  <script>(adsbygoogle=window.adsbygoogle||[]).push({});</script>
</div>
```
- トップページ（`index.html`）は `<head>` のローダーのみで、広告枠は置かない。
  教材一覧で独自の内容が少ないため。所有権の確認はローダーだけで足りる
- **「広告 / PR」の表記は必ず残す**（景表法のステマ規制対応）
- パブリッシャーID `ca-pub-7076767152814369` は設定済み（全ページ＋`ads.txt`）。
  新しい教材にもこのIDをそのまま書く
- `data-ad-slot` は未作成のため `XXXXXXXXXX` のまま。広告ユニットを作ったら
  全ページで差し替える

## 3Dの図（動かして確かめる図）

- 立体で見ると分かる内容がある教材だけに置く。同じ型を使い回さず、
  「何を動かすと、何が分かるか」を教材ごとに決めてから作る
- どれも、予想する → 動かす → 答えが見える、の順に進む。読むだけの図は置かない
- 元のファイルは `_tools/lab/`。教材ごとの図は `pages/<ページ名>.js`、
  描画は `j3d.js`、模型の部品は `toy.js`、見た目は `lab.css`
- 直したら `python3 _tools/lab/put.py <ページ名>` で差し込み直す。
  ページの中の `lab:start`・`lab:js` の間は、手で直さない
- 図は Shadow DOM の中にあるので、ページのCSSとは混ざらない
- 3Dの図は、元からある平面の図・問題・解説に足す物。元の物は消さず、同じページで一緒に使えるようにする
- `server/` だけは模型を並べた図鑑の形で、ページの中に直接書いてある
- 図と説明文は自作する。説明用に決めた数値やモデルには、その旨を図の下に書く

## 言葉の書き方

- 漢字で書ける言葉は漢字で書く（仕組み、繰り返し、付ける、隠れる、様子、〜する時 など）。
  出典や外部サイトの題名は元のまま残す

## 内容の正確さ

- 数値・規格・法令は一次情報で裏を取る（文化庁、総務省、IPA、RFC、各社公式）
- 出典を書く場合は `出典：〜` として本文末か図の直下に置く
- **他サイトの教材を複製しない**。学習の狙いが同じでも、設計・実装は独自にする

## 作業のとき

- 変更したら必ずブラウザで開いて動作確認する（コンソールエラーがないこと）
- push 前に、追加・変更したページのリンクが全て繋がっているか確認する
- commit メッセージは日本語で簡潔に（例: `音のデジタル化の教材を追加`）

## 今後の予定

- [ ] 音のデジタル化（標本化周波数・量子化ビット数・波形・データ量）
- [ ] 文字コード（ASCII / Unicode、文字と番号の対応）
- [ ] ネットワーク（IPアドレス、サブネット）
- [x] AdSense申込・パブリッシャーIDの差し替え
- [ ] 広告ユニット作成後、`data-ad-slot` を全ページで差し替え
- [ ] Google Search Console にサイトマップを登録
