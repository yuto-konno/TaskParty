import { useEffect } from 'react';

const APP_NAME = 'TaskParty';

/**
 * usePageTitle — sets document.title for the current page.
 *
 * @param {string} title  - page-specific title (e.g. "Your Parties")
 *                          Pass null/undefined to show only the app name.
 *
 * Result format: "Your Parties · TaskParty"
 */
export function usePageTitle(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
    return () => {
      document.title = prev;
    };
  }, [title]);
}
