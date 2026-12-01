import { useEffect } from 'react';

const BASE_URL = 'https://www.questbagual.site';

export function useSEO({ title, description, canonicalPath = '/', faqs = [], isArticle = true }) {
  useEffect(() => {
    const cleanPath = canonicalPath === '/' ? '/' : `/${canonicalPath.replace(/^\/|\/$/g, '')}/`;
    const fullUrl = `${BASE_URL}${cleanPath}`;

    if (title) {
      document.title = title;
    }

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [k, v] = attr;
        el.setAttribute(k, v);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    if (description) {
      setMeta('meta[name="description"]', ['name', 'description'], description);
      setMeta('meta[property="og:description"]', ['property', 'og:description'], description);
    }
    if (title) {
      setMeta('meta[property="og:title"]', ['property', 'og:title'], title);
    }
    setMeta('meta[property="og:url"]', ['property', 'og:url'], fullUrl);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', fullUrl);

    const graph = [];
    if (isArticle) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        mainEntityOfPage: fullUrl,
        inLanguage: 'pt-BR',
        author: {
          '@type': 'Person',
          name: 'Diogenes Gerassi',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Quest Bagual',
          url: `${BASE_URL}/`,
        },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    let ldScript = document.getElementById('json-ld-route');
    if (graph.length > 0) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = 'json-ld-route';
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(graph.length === 1 ? graph[0] : graph);
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [title, description, canonicalPath, faqs, isArticle]);
}
