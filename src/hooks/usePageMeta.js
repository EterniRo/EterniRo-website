import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPANY } from '../config/company';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Sets the browser title, description and canonical/preview URL for the current page. */
const usePageMeta = (title, description) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | EterniRo` : document.title;
    const url = `${COMPANY.website}${pathname === '/' ? '/' : pathname}`;
    document.title = fullTitle;
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
    }
  }, [title, description, pathname]);
};

export default usePageMeta;
