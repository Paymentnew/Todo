'use client';

import { useEffect, useReducer } from 'react';
import CalculatorKeypad from '@/components/calculator-keypad';
import { calculatorReducer, initialCalculatorState, type CalculatorAction } from '@/lib/calculator';

function getKeyboardAction(key: string): CalculatorAction | null {
  if (/^\d$/.test(key)) return { type: 'digit', value: key };
  if (key === '.') return { type: 'decimal' };
  if (key === '+') return { type: 'operator', value: '+' };
  if (key === '-') return { type: 'operator', value: '−' };
  if (key === '*') return { type: 'operator', value: '×' };
  if (key === '/') return { type: 'operator', value: '÷' };
  if (key === 'Enter' || key === '=') return { type: 'equals' };
  if (key === 'Backspace') return { type: 'backspace' };
  if (key === 'Escape' || key === 'Delete') return { type: 'clear' };
  return null;
}

export default function Calculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialCalculatorState);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const action = getKeyboardAction(event.key);
      if (!action || (event.key === 'Enter' && event.target instanceof HTMLButtonElement)) {
        return;
      }
      event.preventDefault();
      dispatch(action);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section aria-labelledby="calculator-title" className="calculator-entrance w-full max-w-sm">
      <h1
        className="font-heading text-foreground mb-5 text-2xl font-semibold tracking-tight"
        id="calculator-title"
      >
        Calculator
      </h1>
      <div className="rounded-container border-border bg-card border p-5 shadow-sm sm:p-6">
        <div className="rounded-control border-border bg-background mb-5 flex min-h-28 flex-col justify-end overflow-hidden border px-4 py-3 text-right">
          <p aria-hidden="true" className="text-muted-foreground min-h-7 truncate text-lg">
            {state.expression}
          </p>
          <output
            aria-label={`Result ${state.display}`}
            aria-live="polite"
            className="text-foreground font-mono text-5xl leading-tight break-all tabular-nums"
          >
            {state.display}
          </output>
          {state.error && (
            <p className="sr-only" role="alert">
              {state.error}
            </p>
          )}
        </div>
        <CalculatorKeypad dispatch={dispatch} state={state} />
        <p className="text-muted-foreground mt-5 text-center text-sm">
          Keyboard: 0–9, +, −, ×, ÷, Enter, Backspace, Esc
        </p>
      </div>
    </section>
  );
}
