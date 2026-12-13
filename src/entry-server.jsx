import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';

// prerender (not renderToString) waits for lazy() routes such as StudentPortal.
export async function render(url) {
  const { prelude } = await prerender(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </MotionConfig>
    </StrictMode>
  );
  return new Response(prelude).text();
}
