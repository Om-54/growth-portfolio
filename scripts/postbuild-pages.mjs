import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const rootIndexPath = path.join(distDir, 'index.html');
const assetsDir = path.join(distDir, 'assets');

if (!fs.existsSync(rootIndexPath)) {
  console.error('postbuild-pages.mjs: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(rootIndexPath, 'utf8');
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const basePath = process.env.VITE_BASE_PATH || '/growth-portfolio/';

const homeChunk = assetFiles.find((f) => /^HomePage-.*\.js$/.test(f));
const linkedinChunk = assetFiles.find((f) => /^LinkedInCaseStudyPage-.*\.js$/.test(f));
const iconsChunk = assetFiles.find((f) => /^vendor-icons-.*\.js$/.test(f));

function injectPreloads(html, chunks) {
  const tags = chunks
    .filter(Boolean)
    .map((chunk) => `    <link rel="modulepreload" crossorigin href="${basePath}assets/${chunk}" />`)
    .join('\n');
  if (!tags) return html;
  return html.replace('</head>', `${tags}\n  </head>`);
}

// 1. Preload HomePage chunk in root index.html so Home never suffers a lazy waterfall
const homeHtml = injectPreloads(baseHtml, [homeChunk, iconsChunk]);
fs.writeFileSync(rootIndexPath, homeHtml, 'utf8');

// 2. Emit HTTP 200 static entrypoint for LinkedIn Case Study with chunk preload & instant shell
const linkedinMeta = {
  routeDir: path.join(distDir, 'case-studies', 'linkedin-user-growth'),
  title: 'LinkedIn: A User Growth Case Study — Omprakash Rahangdale | The Growth Lab',
  description:
    'Independent product &amp; user growth teardown of LinkedIn: North Star Metric tree, AARRR funnel, compounding growth loop, 7-step user journey, and proposed Goal-Based Onboarding A/B test spec.',
  url: 'https://om-54.github.io/growth-portfolio/case-studies/linkedin-user-growth/',
  ogImage: 'https://om-54.github.io/growth-portfolio/og-linkedin.png',
  ogImageAlt:
    'LinkedIn: A User Growth Case Study — North Star, AARRR, and Goal-Based Onboarding A/B Spec by Omprakash Rahangdale',
};

let routeHtml = baseHtml
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${linkedinMeta.title}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      name="description"\n      content="${linkedinMeta.description}"\n    />`,
  )
  .replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${linkedinMeta.url}" />`,
  )
  .replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="article" />`,
  )
  .replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${linkedinMeta.url}" />`,
  )
  .replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      property="og:title"\n      content="${linkedinMeta.title}"\n    />`,
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      property="og:description"\n      content="${linkedinMeta.description}"\n    />`,
  )
  .replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta\n      property="og:image"\n      content="${linkedinMeta.ogImage}"\n    />`,
  )
  .replace(
    /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      property="og:image:alt"\n      content="${linkedinMeta.ogImageAlt}"\n    />`,
  )
  .replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      name="twitter:title"\n      content="${linkedinMeta.title}"\n    />`,
  )
  .replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta\n      name="twitter:description"\n      content="${linkedinMeta.description}"\n    />`,
  )
  .replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta\n      name="twitter:image"\n      content="${linkedinMeta.ogImage}"\n    />`,
  );

// Pre-render static shell inside #root so LinkedIn cold-load paints legible hero copy immediately
routeHtml = routeHtml.replace(
  '<div id="root"></div>',
  `<div id="root"><div style="min-height:100vh;background:#F5F2E9;color:#20231F;padding:6rem 1.5rem 2rem;max-width:72rem;margin:0 auto;font-family:Georgia,serif"><p style="font-family:ui-monospace,monospace;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#1D56B8;margin:0 0 12px">Independent Product Teardown · Conceptual / Proposed Spec</p><h1 style="font-size:clamp(2.35rem,4.2vw,4.05rem);line-height:.98;font-weight:400;margin:0">LinkedIn: A User Growth Case Study</h1><p style="font-family:-apple-system,sans-serif;font-size:17px;line-height:1.5;color:#173F35;max-width:46ch;margin:20px 0 0">Acquisition is rarely LinkedIn's primary constraint. The decisive leverage point is shortening the gap between new user signs up and finds something genuinely useful.</p></div></div>`,
);

routeHtml = injectPreloads(routeHtml, [linkedinChunk, iconsChunk]);

fs.mkdirSync(linkedinMeta.routeDir, { recursive: true });
fs.writeFileSync(path.join(linkedinMeta.routeDir, 'index.html'), routeHtml, 'utf8');

console.log(
  'Generated HTTP 200 static entrypoint + modulepreloads:',
  path.join(linkedinMeta.routeDir, 'index.html'),
  { homeChunk, linkedinChunk, iconsChunk },
);
