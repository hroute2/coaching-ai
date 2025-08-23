// Google Apps Script コード
// スプレッドシートの設定
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE'; // スプレッドシートIDを設定

// シート名の定義
const SHEET_NAMES = {
  CHECK_INS: 'チェックイン',
  BELIEF_ANALYSES: '信念分析', 
  BELIEF_ENTRIES: '信念改善',
  DASHBOARD: 'ダッシュボード'
};

// メイン関数：データを受け取ってスプレッドシートに書き込み
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    // 各データタイプを処理
    if (data.checkIns && data.checkIns.length > 0) {
      updateSheet(spreadsheet, SHEET_NAMES.CHECK_INS, data.checkIns);
    }
    
    if (data.beliefAnalyses && data.beliefAnalyses.length > 0) {
      updateSheet(spreadsheet, SHEET_NAMES.BELIEF_ANALYSES, data.beliefAnalyses);
    }
    
    if (data.beliefEntries && data.beliefEntries.length > 0) {
      updateSheet(spreadsheet, SHEET_NAMES.BELIEF_ENTRIES, data.beliefEntries);
    }
    
    // ダッシュボードシートを更新
    updateDashboard(spreadsheet);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        timestamp: new Date().toISOString(),
        message: 'Data synced successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// シートにデータを書き込む
function updateSheet(spreadsheet, sheetName, data) {
  let sheet = spreadsheet.getSheetByName(sheetName);
  
  // シートが存在しない場合は作成
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }
  
  // シートをクリア
  sheet.clear();
  
  if (data.length === 0) return;
  
  // ヘッダー行を作成
  const headers = Object.keys(data[0]);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // ヘッダー行のフォーマット
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('white');
  headerRange.setFontWeight('bold');
  
  // データ行を追加
  if (data.length > 0) {
    const values = data.map(row => headers.map(header => row[header] || ''));
    sheet.getRange(2, 1, values.length, headers.length).setValues(values);
  }
  
  // 列幅を自動調整
  sheet.autoResizeColumns(1, headers.length);
  
  // フィルターを追加
  if (data.length > 0) {
    sheet.getRange(1, 1, data.length + 1, headers.length).createFilter();
  }
}

// ダッシュボードシートを更新
function updateDashboard(spreadsheet) {
  let dashboardSheet = spreadsheet.getSheetByName(SHEET_NAMES.DASHBOARD);
  
  if (!dashboardSheet) {
    dashboardSheet = spreadsheet.insertSheet(SHEET_NAMES.DASHBOARD);
  }
  
  dashboardSheet.clear();
  
  // ダッシュボードの構成
  const dashboardData = [
    ['Coaching AI ダッシュボード', '', '', ''],
    ['最終更新:', new Date().toLocaleString('ja-JP'), '', ''],
    ['', '', '', ''],
    ['■ データ概要', '', '', ''],
    ['チェックイン数:', `=COUNTA(${SHEET_NAMES.CHECK_INS}:A:A)-1`, '', ''],
    ['信念分析数:', `=COUNTA(${SHEET_NAMES.BELIEF_ANALYSES}:A:A)-1`, '', ''],
    ['信念改善数:', `=COUNTA(${SHEET_NAMES.BELIEF_ENTRIES}:A:A)-1`, '', ''],
    ['', '', '', ''],
    ['■ 平均スコア（最近30日）', '', '', ''],
    ['平均生産性:', `=AVERAGE(${SHEET_NAMES.CHECK_INS}:B:B)`, '', ''],
    ['平均満足度:', `=AVERAGE(${SHEET_NAMES.CHECK_INS}:C:C)`, '', ''],
    ['平均エネルギー:', `=AVERAGE(${SHEET_NAMES.CHECK_INS}:D:D)`, '', ''],
    ['平均ストレス:', `=AVERAGE(${SHEET_NAMES.CHECK_INS}:E:E)`, '', ''],
    ['', '', '', ''],
    ['■ 目標達成率', '', '', ''],
    ['今月の達成率:', `=AVERAGE(${SHEET_NAMES.CHECK_INS}:J:J)`, '%', ''],
    ['', '', '', ''],
    ['■ グラフエリア', '', '', ''],
    ['※ スプレッドシートの挿入→グラフ機能で', '', '', ''],
    ['時系列チャートを作成できます', '', '', '']
  ];
  
  // データを設定
  dashboardSheet.getRange(1, 1, dashboardData.length, 4).setValues(dashboardData);
  
  // フォーマット
  dashboardSheet.getRange('A1:D1').merge();
  dashboardSheet.getRange('A1').setBackground('#1a73e8').setFontColor('white').setFontSize(16).setFontWeight('bold');
  
  // セクションヘッダーのフォーマット
  const sectionHeaders = [4, 9, 15, 17];
  sectionHeaders.forEach(row => {
    dashboardSheet.getRange(row, 1, 1, 4).setBackground('#f8f9fa').setFontWeight('bold');
  });
  
  // 列幅調整
  dashboardSheet.setColumnWidth(1, 200);
  dashboardSheet.setColumnWidth(2, 150);
  dashboardSheet.setColumnWidth(3, 50);
  dashboardSheet.setColumnWidth(4, 200);
}

// テスト用関数
function testSync() {
  const testData = {
    checkIns: [
      {
        'Date': '2024/8/23',
        'Productivity': 8,
        'Satisfaction': 7,
        'Energy': 6,
        'Stress': 3,
        'Goals Planned': 'テスト目標1; テスト目標2',
        'Goals Completed': 'テスト目標1',
        'Blockers': '',
        'Notes': 'テストデータです',
        'Goal Achievement Rate': 50
      }
    ],
    beliefAnalyses: [
      {
        'Date': '2024/8/23',
        'Score': 7,
        'Empowering Beliefs': 3,
        'Limiting Beliefs': 2,
        'Key Beliefs': '私は成長できる; チャレンジは学びの機会',
        'Recommendations': '継続的な学習; 前向きな思考'
      }
    ]
  };
  
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  
  updateSheet(spreadsheet, SHEET_NAMES.CHECK_INS, testData.checkIns);
  updateSheet(spreadsheet, SHEET_NAMES.BELIEF_ANALYSES, testData.beliefAnalyses);
  updateDashboard(spreadsheet);
  
  Logger.log('Test completed successfully');
}