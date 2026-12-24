# 🔒 Security Portfolio - ytsuboi0322

サイバーセキュリティをテーマにしたポートフォリオウェブサイト。セキュリティリサーチ、開発スキル、バグハンティングの成果を紹介します。

## 🌐 ポートフォリオを見る

**https://ytsuboi0322.github.io**

## ✨ 主な特徴

- **サイバー風デザイン**: ターミナルウィンドウインターフェース、ネオン色、スキャンライン効果
- **レスポンシブレイアウト**: デスクトップ、タブレット、モバイルで完全対応
- **スムーズナビゲーション**: スムーズスクロールとアクティブセクション追跡
- **インタラクティブ要素**: グリッチエフェクト、ホバーアニメーション、ターミナルアニメーション
- **ターミナルシミュレーション**: リアルなターミナルウィンドウとタイピングエフェクト
- **イースターエッグ**: シークレット Konami コード起動 🎮

## 🛠 使用技術

- **HTML5**: セマンティックマークアップ
- **CSS3**: 高度なアニメーション、グラデーション、ガラスモーフィズム
- **JavaScript**: バニラJS でのインタラクティブ実装
- **Font Awesome**: アイコンライブラリ

## 📁 プロジェクト構成

```
.
├── index.html       # メインポートフォリオページ
├── styles.css       # スタイルとアニメーション
├── script.js        # インタラクティブ機能
└── README.md        # このファイル
```

## 🎨 カラースキーム

- **プライマリ（ネオングリーン）**: `#00ff88`
- **セカンダリ（ネオンシアン）**: `#00d4ff`
- **アクセント（ネオンピンク）**: `#ff006e`
- **背景（ダーク）**: `#0a0e27`
- **背景（ダーカー）**: `#050811`

## 🚀 はじめ方

### ローカル開発環境での起動

1. リポジトリをクローン:
```bash
git clone https://github.com/ytsuboi0322/ytsuboi0322.github.io.git
cd ytsuboi0322.github.io
```

2. ブラウザで `index.html` を開くか、ローカルサーバーを使用:
```bash
# Python を使用する場合
python3 -m http.server 8000

# Node.js を使用する場合（http-server がインストール済みの場合）
npx http-server
```

3. `http://localhost:8000` にアクセス

### デプロイ

`master` ブランチにプッシュすると、自動的に GitHub Pages にデプロイされます。

## 🔧 カスタマイズ方法

### 新しいプロジェクトを追加

`index.html` の **Projects セクション**を編集:

```html
<div class="project-card">
    <div class="project-status"><span class="status-active">●</span> ACTIVE</div>
    <h3>プロジェクト名</h3>
    <p>プロジェクトの説明をここに記入...</p>
    <div class="project-tags">
        <span class="tag">技術</span>
    </div>
    <a href="#" class="project-link">View Project <i class="fas fa-external-link-alt"></i></a>
</div>
```

### スキルを更新

`index.html` の **Skills セクション**を修正して、スキルを追加または削除。

### カラースキームを変更

`styles.css` の CSS 変数を更新:

```css
:root {
    --primary-color: #00ff88;
    --secondary-color: #00d4ff;
    --accent-color: #ff006e;
    /* ... その他の変数 ... */
}
```

## 📱 レスポンシブブレークポイント

- **デスクトップ**: 1024px 以上
- **タブレット**: 768px - 1023px
- **モバイル**: 768px 未満

## 🎮 イースターエッグ

Konami コードを入力してみてください: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A

## 🔐 セキュリティに関する注意

このポートフォリオはフロントエンドセキュリティのベストプラクティスを実装しています:
- クライアント側に機密情報なし
- 外部リンクの安全な実装
- Content Security Policy 対応

## 📄 ライセンス

MIT ライセンス - 自分のポートフォリオを作成する際に、自由にこのテンプレートを使用できます。

## 🤝 連絡先

- **GitHub**: [@ytsuboi0322](https://github.com/ytsuboi0322)
- **Email**: ytsuboi0322@example.com

---

**Built with** 🔒 セキュリティマインド と 💻 コーディング愛
