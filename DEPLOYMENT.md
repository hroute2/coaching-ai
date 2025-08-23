# 🚀 CoachingAI デプロイガイド

Next.jsアプリをクラウドにデプロイする方法を説明します。

## 📋 推奨デプロイ順位

### 🥇 **1位: Vercel** (最も簡単・推奨)
```
難易度: ⭐☆☆☆☆ (超簡単)
設定時間: 3-5分
費用: 無料〜$20/月
特徴: Next.js開発会社、最適化済み
```

### 🥈 **2位: Netlify** (簡単)
```
難易度: ⭐⭐☆☆☆ (簡単)
設定時間: 5-10分
費用: 無料〜$19/月
特徴: 静的サイト特化、高性能
```

### 🥉 **3位: Railway** (Docker自動)
```
難易度: ⭐⭐☆☆☆ (簡単)
設定時間: 10-15分
費用: $5〜/月
特徴: フルスタック対応
```

---

## 🚀 **Vercel デプロイ手順** (推奨)

### 1. 事前準備
```bash
# プロジェクトをGitHubにプッシュ
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Vercelアカウント作成
1. [vercel.com](https://vercel.com) にアクセス
2. 「Sign up」→「Continue with GitHub」
3. GitHubアカウントでログイン

### 3. プロジェクトインポート
1. Vercelダッシュボードで「New Project」
2. GitHubリポジトリを選択
3. 「Import」をクリック

### 4. 環境変数設定
```bash
# Environment Variables セクションで追加
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4
NEXT_PUBLIC_GOOGLE_SHEETS_URL=your_google_apps_script_url
```

### 5. デプロイ実行
1. 「Deploy」ボタンをクリック
2. 約2-3分で完了
3. 生成されたURLでアクセス可能

**✅ デプロイ完了！**

---

## 🌐 **Netlify デプロイ手順**

### 1. Netlifyアカウント作成
1. [netlify.com](https://netlify.com) にアクセス
2. 「Sign up」→「GitHub」で登録

### 2. サイト作成
1. 「New site from Git」
2. GitHubリポジトリ選択
3. ビルド設定:
   ```
   Build command: npm run build
   Publish directory: .next
   ```

### 3. 環境変数設定
「Site settings」→「Environment variables」で追加:
```bash
OPENAI_API_KEY=your_key
OPENAI_BASE_URL=https://api.openai.com/v1
```

---

## 🐳 **Railway デプロイ手順**

### 1. railway.app アカウント作成
### 2. 「Deploy from GitHub」でリポジトリ接続
### 3. 環境変数を設定
### 4. 自動デプロイ開始

---

## ⚙️ **デプロイ前チェックリスト**

### ✅ **必須設定**
- [ ] OpenAI APIキーの取得・設定
- [ ] package.jsonの依存関係確認
- [ ] ビルドエラーの修正
- [ ] 環境変数の設定

### ✅ **推奨設定**
- [ ] Google Apps Script設定（スプレッドシート連携）
- [ ] カスタムドメインの設定
- [ ] HTTPSの有効化
- [ ] 分析ツールの追加

---

## 🔧 **環境変数一覧**

```bash
# 必須
OPENAI_API_KEY=sk-...                    # OpenAI APIキー

# オプション
OPENAI_BASE_URL=https://api.openai.com/v1  # OpenAI API URL
OPENAI_MODEL=gpt-4                         # 使用モデル
OPENAI_MAX_TOKENS=2000                     # 最大トークン数
OPENAI_TEMPERATURE=0.7                     # 応答の創造性

# Googleスプレッドシート連携
NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/.../exec
```

---

## 🚨 **トラブルシューティング**

### ビルドエラー
```bash
# ローカルでビルドテスト
npm run build

# TypeScriptエラーの確認
npm run type-check
```

### 環境変数エラー
```bash
# .env.local ファイル確認
# Vercel/Netlifyの環境変数設定確認
```

### OpenAI API接続エラー
```bash
# APIキーの形式確認: sk-で始まる
# クォータ・請求設定の確認
```

---

## 📊 **デプロイ後の推奨設定**

### 1. カスタムドメイン
```
例: your-coaching-ai.com
Vercel: Project Settings → Domains
```

### 2. 分析ツール
```javascript
// Google Analytics
// Vercel Analytics
// Plausible Analytics
```

### 3. パフォーマンス監視
```
- Vercel Speed Insights
- Core Web Vitals
- エラー監視
```

---

## 💰 **料金プラン比較**

| サービス | 無料枠 | 有料プラン | 特徴 |
|----------|--------|------------|------|
| **Vercel** | 100GB転送/月 | $20/月〜 | Next.js最適化 |
| **Netlify** | 100GB転送/月 | $19/月〜 | 静的サイト特化 |
| **Railway** | $5クレジット | $5/月〜 | フルスタック |

---

## 🎯 **推奨デプロイフロー**

1. **開発**: ローカル環境
2. **ステージング**: Vercel Preview Deploy
3. **本番**: Vercel Production Deploy
4. **監視**: Analytics & Error Tracking

**個人利用なら全て無料枠で十分です！**

---

これで、誰でも簡単にCoachingAIをデプロイできます！🚀