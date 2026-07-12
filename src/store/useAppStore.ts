import { create } from 'zustand';
import type { AnalysisResult } from '../lib/analysis';

export interface TimelineEvent {
  id: string;
  type: 'Password Created' | 'Analyzed' | 'Improved' | 'Generated' | 'Copied' | 'Saved';
  timestamp: number;
}

interface HistoryEntry {
  hash: string; // sha256 of password, never store raw password
  entropy: number;
  riskScore: number;
  timestamp: number;
}

export interface SessionLogEntry {
  masked: string; // masked representation, e.g. "p******d" — never the raw password
  entropy: number;
  riskScore: number;
  mistakes: string[]; // e.g. "Dictionary Word", "Keyboard Walk"
}

interface AppState {
  currentResult: AnalysisResult | null;
  timeline: TimelineEvent[];
  history: HistoryEntry[];
  sessionLog: SessionLogEntry[];
  reusedCount: number;
  setResult: (r: AnalysisResult) => void;
  addEvent: (type: TimelineEvent['type']) => void;
  recordHistory: (entry: HistoryEntry) => number; // returns occurrence count of this hash
  addSessionLog: (entry: SessionLogEntry) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentResult: null,
  timeline: [],
  history: [],
  sessionLog: [],
  reusedCount: 0,
  setResult: (r) => set({ currentResult: r }),
  addEvent: (type) =>
    set((state) => ({
      timeline: [...state.timeline, { id: `${Date.now()}-${Math.random()}`, type, timestamp: Date.now() }].slice(-20),
    })),
  recordHistory: (entry) => {
    const state = get();
    const occurrences = state.history.filter((h) => h.hash === entry.hash).length;
    set({ history: [...state.history, entry] });
    return occurrences;
  },
  addSessionLog: (entry) => set((state) => ({ sessionLog: [...state.sessionLog, entry].slice(-50) })),
}));
