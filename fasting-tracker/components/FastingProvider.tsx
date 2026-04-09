import { useReducer, ReactNode } from 'react';
import {
  FastingStateContext,
  FastingDispatchContext,
  initialState,
  reducer,
} from '../store/fastingStore';

export function FastingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <FastingStateContext.Provider value={state}>
      <FastingDispatchContext.Provider value={dispatch}>
        {children}
      </FastingDispatchContext.Provider>
    </FastingStateContext.Provider>
  );
}
