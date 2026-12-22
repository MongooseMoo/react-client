import { usePreferences } from '../stores/preferencesStore';
import { useReviewStore } from '../stores/reviewStore';
import type { AudioCategory } from './audioDiagnostics';

/** The levels a player sets, in the order they are shown. */
export const LEVELS: readonly { category: AudioCategory; label: string }[] = [
  { category: 'music', label: 'Music' },
  { category: 'effects', label: 'Effects' },
  { category: 'ambience', label: 'Ambience' },
  { category: 'voice', label: 'Voice chat' },
  { category: 'ui', label: 'Interface sounds' },
];

/** What a lowered category keeps of its level while the player reviews output. */
export const REVIEW_LEVEL = 0.25;

const reviewing = ({ paused, searching } = useReviewStore.getState()) => paused || searching;

/** The gain of every sound of this category now, under the master volume. */
export function levelOf(category: AudioCategory): number {
  const { levels, lowerInReview } = usePreferences.getState().sound;
  const { volume, muted } = levels[category];
  if (muted) return 0;
  return reviewing() && lowerInReview.includes(category) ? volume * REVIEW_LEVEL : volume;
}

/** Calls back whenever some level may have changed. */
export function onMixChange(listener: () => void): () => void {
  const stops = [
    usePreferences.subscribe((state) => state.sound, (sound, before) => {
      if (sound.levels !== before.levels || sound.lowerInReview !== before.lowerInReview) listener();
    }),
    useReviewStore.subscribe((state, before) => {
      if (reviewing(state) !== reviewing(before)) listener();
    }),
  ];
  return () => { for (const stop of stops) stop(); };
}
