# 📊 Googleスプレッドシート連携設定ガイド

CoachingAIのデータをGoogleスプレッドシートに自動同期する機能の設定方法を説明します。

## 🚀 設定手順

### 1. Googleスプレッドシートの準備

1. [Google Sheets](https://sheets.google.com/) にアクセス
2. 新しいスプレッドシートを作成
3. スプレッドシートのURL内のIDをコピー
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```

### 2. Google Apps Script の設定

1. [Google Apps Script](https://script.google.com/) にアクセス
2. 「新しいプロジェクト」をクリック
3. `google-apps-script.js` の内容をコピー＆ペースト
4. `SPREADSHEET_ID` を実際のスプレッドシートIDに変更
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
   ```

### 3. Web App として公開

1. Google Apps Script で「デプロイ」→「新しいデプロイ」
2. 種類：「ウェブアプリ」を選択
3. 実行ユーザー：「自分」
4. アクセス：「全員」
5. 「デプロイ」をクリック
6. 生成されたWeb App URLをコピー

### 4. CoachingAI の環境変数設定

プロジェクトルートに `.env.local` ファイルを作成：

```bash
# Google Sheets Integration
NEXT_PUBLIC_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

### 5. 権限の確認

Google Apps Script初回実行時：
1. 権限の確認画面が表示
2. 「詳細」→「安全でないページに移動」
3. Googleアカウントでログイン
4. 「許可」をクリック

## 📋 作成されるシート

自動的に以下のシートが作成されます：

### 1. チェックインシート
- 日付、生産性、満足度、エネルギー、ストレス
- 目標計画、完了、課題
- 目標達成率

### 2. 信念分析シート
- 分析日時、スコア
- 効果的・制限的信念の数
- 主要信念、推奨事項

### 3. 信念改善シート
- 作成日時、タイトル
- 変換前後の信念
- 感情的影響度、実践頻度

### 4. ダッシュボードシート
- データ概要統計
- 平均スコア計算
- グラフ作成用データ

## 📈 活用方法

### 1. 高度な分析
```
=AVERAGE(チェックイン!B:B)  // 平均生産性
=COUNTIF(信念分析!C:C,\">7\")  // 高スコア分析数
```

### 2. グラフ作成
- 挿入 → グラフ
- データ範囲：チェックインシートの日付・スコア列
- グラフタイプ：線グラフ

### 3. 条件付きフォーマット
- データ → 条件付きフォーマット
- スコアに応じた色分け
- トレンドの視覚化

## 🔧 トラブルシューティング

### よくある問題

**1. 同期エラー**
- Web App URLが正しいか確認
- スプレッドシートの権限確認
- Google Apps Scriptログをチェック

**2. データが表示されない**
- スプレッドシートIDが正しいか確認
- シート名が正確か確認
- ブラウザのコンソールでエラー確認

**3. 権限エラー**
```javascript
// テスト実行でデバッグ
function testSync() {
  Logger.log('Test started');
  // テストデータで実行
}
```

## 💡 応用活用例

### 1. 週次レポート自動生成
```javascript
function generateWeeklyReport() {
  // 週次データの集計・メール送信
}
```

### 2. ダッシュボード自動更新
```javascript
function scheduleUpdate() {
  // 定期実行トリガーの設定
}
```

### 3. データバックアップ
```javascript
function backupData() {
  // 別シートへの自動バックアップ
}
```

## 🔒 セキュリティとプライバシー

- データはGoogleアカウント内でのみ管理
- スプレッドシートの共有設定で公開範囲制御
- 個人識別情報は含まれず、メトリクスのみ同期
- いつでも連携停止・データ削除が可能

## 📞 サポート

設定でお困りの場合：
1. Google Apps Scriptのログ確認
2. ブラウザの開発者ツールでネットワークエラー確認
3. スプレッドシートの権限・共有設定確認

---

これで完全なGoogleスプレッドシート連携が利用可能になります！🎉