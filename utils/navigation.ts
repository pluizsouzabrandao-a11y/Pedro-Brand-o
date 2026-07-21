import React from 'react';

export const navigateTo = (path: string) => {
  if (typeof window !== 'undefined') {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.dispatchEvent(new CustomEvent('app-navigate', { detail: path }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
