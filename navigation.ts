import type { TabId } from '@/data/content';

/**
 * Optional parameters carried alongside a tab switch. These let a handful of
 * cross-cutting actions (a dashboard widget's "Explore" button, the topbar
 * search box, "Start lesson", etc.) deep-link into a specific item on the
 * destination page, without every page needing its own bespoke prop chain
 * back to `App.tsx`.
 *
 * This is intentionally just a plain type + a lifted `useState` in
 * `App.tsx` — no context/provider. The app has nine tabs; prop passing is
 * simpler to follow than an abstraction layer at this size.
 */
export interface NavigateParams {
  /** Opens a specific company on the Companies tab. */
  ticker?: string;
  /** Seeds the Companies page search box. */
  query?: string;
  /** Opens a specific lesson on the Learn tab. */
  lessonSlug?: string;
  /** Opens a specific issue on the Newsletter tab. */
  newsletterId?: string;
}

export type NavigateFn = (tab: TabId, params?: NavigateParams) => void;
