// The Microsoft Clarity project of a site. Localhost, test links and copies of this repository count nothing, unless they are built with their own
const PROJECTS = { 'urbn3d.pages.dev': '10065lwi6j9' },
  PROJECT = import.meta.env?.VITE_CLARITY || PROJECTS[globalThis.location?.hostname];

export const areVisitsCounted = Boolean(PROJECT);

/** Counts visits. Clarity gets the address with the trip in it, but none of the words on the page */
export const countVisits = () => {
  if (!areVisitsCounted) return;
  document.documentElement.dataset.clarityMask = 'true';
  window.clarity ||= (...values) => (window.clarity.q ||= []).push(values);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${PROJECT}`;
  document.head.append(script);
};
