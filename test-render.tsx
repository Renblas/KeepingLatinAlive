import React from 'react';
import { renderToString } from 'react-dom/server';
import LessonPage from './app/lessons/[slug]/page';
import { getAllSlugs } from './app/lib/lessons';

async function run() {
  const slugs = getAllSlugs();
  for (const slug of slugs) {
    try {
      const el = await LessonPage({ params: Promise.resolve({ slug }) });
      renderToString(el);
      console.log(`Rendered ${slug} successfully.`);
    } catch (e: any) {
      console.error(`Error rendering ${slug}:`, e.message);
    }
  }
}
run();
