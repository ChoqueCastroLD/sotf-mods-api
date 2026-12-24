/**
 * Counts the message catalogues loaded so far. Screens read theirs after loading it, but the shell
 * (top bar, document title) also shows route titles written with them: it listens here so a title
 * never stays in the fallback language when the catalogue of the saved one arrives later.
 */
import { useSyncExternalStore } from 'react';

let version = 0;
const listeners = new Set<() => void>();

/** Called by every catalogue loader once its messages are ready. */
export function messagesLoaded(): void {
  version += 1;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Changes every time a catalogue finishes loading. */
export function useMessagesVersion(): number {
  return useSyncExternalStore(
    subscribe,
    () => version,
    () => 0,
  );
}
