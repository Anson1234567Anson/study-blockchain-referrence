/**
 * Minimal in-memory store using React context + useReducer.
 * Swap out for Zustand / Redux / MMKV-backed store as the app grows.
 */
import { createContext, useContext, useReducer, Dispatch } from 'react';
import { FastingRecord, FastingSession, FastingProtocol } from '../types/fasting';
import { DEFAULT_PROTOCOL } from '../constants/protocols';
import { PROTOCOL_DETAILS } from '../constants/protocols';

// ── State ──────────────────────────────────────────────────────────────────

interface FastingState {
  session: FastingSession;
  records: FastingRecord[];
}

const initialState: FastingState = {
  session: {
    isActive: false,
    startTime: null,
    protocol: DEFAULT_PROTOCOL,
    targetDuration: PROTOCOL_DETAILS[DEFAULT_PROTOCOL].fastingHours,
  },
  records: [],
};

// ── Actions ────────────────────────────────────────────────────────────────

type Action =
  | { type: 'START_FAST' }
  | { type: 'STOP_FAST'; completed: boolean }
  | { type: 'SET_PROTOCOL'; protocol: FastingProtocol }
  | { type: 'DELETE_RECORD'; id: string };

function reducer(state: FastingState, action: Action): FastingState {
  switch (action.type) {
    case 'START_FAST':
      return {
        ...state,
        session: { ...state.session, isActive: true, startTime: new Date().toISOString() },
      };

    case 'STOP_FAST': {
      if (!state.session.startTime) return state;
      const record: FastingRecord = {
        id: Date.now().toString(),
        startTime: state.session.startTime,
        endTime: new Date().toISOString(),
        targetDuration: state.session.targetDuration,
        protocol: state.session.protocol,
        completed: action.completed,
      };
      return {
        ...state,
        session: { ...state.session, isActive: false, startTime: null },
        records: [record, ...state.records],
      };
    }

    case 'SET_PROTOCOL':
      return {
        ...state,
        session: {
          ...state.session,
          protocol: action.protocol,
          targetDuration: PROTOCOL_DETAILS[action.protocol].fastingHours,
        },
      };

    case 'DELETE_RECORD':
      return { ...state, records: state.records.filter((r) => r.id !== action.id) };

    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────

export const FastingStateContext = createContext<FastingState>(initialState);
export const FastingDispatchContext = createContext<Dispatch<Action>>(() => {});

export function useFastingState() {
  return useContext(FastingStateContext);
}
export function useFastingDispatch() {
  return useContext(FastingDispatchContext);
}

export { initialState, reducer };
export type { FastingState, Action };
