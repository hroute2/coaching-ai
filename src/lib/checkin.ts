// チェックイン機能のデータ管理
import { CheckIn } from './data';

const CHECKIN_STORAGE_KEY = 'coaching_ai_checkins';

// チェックインデータをLocalStorageから読み込み
export const loadCheckInsFromStorage = (): CheckIn[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(CHECKIN_STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    // 日付文字列を Date オブジェクトに変換
    return parsed.map((checkin: any) => ({
      ...checkin,
      date: new Date(checkin.date)
    }));
  } catch (error) {
    console.error('Failed to load check-ins from storage:', error);
    return [];
  }
};

// チェックインデータをLocalStorageに保存
export const saveCheckInsToStorage = (checkIns: CheckIn[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(checkIns));
  } catch (error) {
    console.error('Failed to save check-ins to storage:', error);
  }
};

// 新しいチェックインを追加
export const addCheckIn = (checkIn: Omit<CheckIn, 'id'>): CheckIn => {
  const newCheckIn: CheckIn = {
    ...checkIn,
    id: `checkin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
  
  const existing = loadCheckInsFromStorage();
  const updated = [newCheckIn, ...existing];
  saveCheckInsToStorage(updated);
  
  return newCheckIn;
};

// チェックインを更新
export const updateCheckIn = (id: string, updates: Partial<CheckIn>): CheckIn | null => {
  const existing = loadCheckInsFromStorage();
  const index = existing.findIndex(c => c.id === id);
  
  if (index === -1) return null;
  
  const updated = { ...existing[index], ...updates };
  existing[index] = updated;
  saveCheckInsToStorage(existing);
  
  return updated;
};

// チェックインを削除
export const deleteCheckIn = (id: string): boolean => {
  const existing = loadCheckInsFromStorage();
  const filtered = existing.filter(c => c.id !== id);
  
  if (filtered.length === existing.length) return false;
  
  saveCheckInsToStorage(filtered);
  return true;
};

// 全チェックインを取得
export const getAllCheckIns = (): CheckIn[] => {
  return loadCheckInsFromStorage();
};

// 今日のチェックインを取得
export const getTodayCheckIn = (): CheckIn | null => {
  const checkIns = loadCheckInsFromStorage();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return checkIns.find(c => 
    c.date >= today && c.date < tomorrow
  ) || null;
};

// 特定期間のチェックインを取得
export const getCheckInsInRange = (startDate: Date, endDate: Date): CheckIn[] => {
  const checkIns = loadCheckInsFromStorage();
  return checkIns.filter(c => 
    c.date >= startDate && c.date <= endDate
  );
};

// 最近のチェックインを取得（デフォルト30日）
export const getRecentCheckIns = (days: number = 30): CheckIn[] => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  return getCheckInsInRange(startDate, endDate);
};

// チェックイン統計を計算
export const calculateCheckInStats = (checkIns: CheckIn[]) => {
  if (checkIns.length === 0) {
    return {
      avgProductivity: 0,
      avgSatisfaction: 0,
      avgEnergy: 0,
      avgStress: 0,
      totalGoals: 0,
      completedGoals: 0,
      goalAchievementRate: 0,
      totalBlockers: 0
    };
  }
  
  const totalGoals = checkIns.reduce((sum, c) => sum + c.goals.planned.length, 0);
  const completedGoals = checkIns.reduce((sum, c) => sum + c.goals.completed.length, 0);
  
  return {
    avgProductivity: checkIns.reduce((sum, c) => sum + c.metrics.productivity, 0) / checkIns.length,
    avgSatisfaction: checkIns.reduce((sum, c) => sum + c.metrics.satisfaction, 0) / checkIns.length,
    avgEnergy: checkIns.reduce((sum, c) => sum + c.metrics.energy, 0) / checkIns.length,
    avgStress: checkIns.reduce((sum, c) => sum + c.metrics.stress, 0) / checkIns.length,
    totalGoals,
    completedGoals,
    goalAchievementRate: totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0,
    totalBlockers: checkIns.reduce((sum, c) => sum + c.goals.blockers.length, 0)
  };
};