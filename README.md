# COSORI かんたん取扱ガイド Ver.1.0
非公式の個人用ガイド。安全・保証については公式説明書を優先してください。

## GitHub Pagesで公開する
1. GitHubにログインし、New repositoryで `cosori-guide` というPublicリポジトリを作成します。
2. ZIPを解凍し、このフォルダの中身（index.html、manifest.json、sw.js、iconsフォルダ、README.md）をリポジトリ直下にアップロードし、Commit changesを押します。icons内の2画像も階層を維持してください。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save。
4. 公開完了後、Pagesに表示されるURLを開きます（通常 https://ユーザー名.github.io/cosori-guide/）。

## iPhoneで使う
Safariで公開URLを開き、共有 → ホーム画面に追加 → 追加。初回はオンラインで開き、「オフライン準備完了」が表示されるまで待ちます。ホーム画面から起動し、機内モードで再度開いて確認してください。公式PDFなど外部リンクは通信が必要です。端末によるキャッシュ削除時は再接続が必要です。

## 更新
ファイルを差し替え、sw.jsのCACHE名のバージョンも変更してください。

## 注意
元の簡易ガイドを引き継ぎ、転載画像を削除しました。公式のアプリではありません。公開前に内容と権利関係を確認してください。実機でのPWA動作は未検証です。レシピ・調理記録は未実装です。
