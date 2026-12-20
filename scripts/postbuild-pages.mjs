import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const rootIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(rootIndexPath)) {
  console.error('postbuild-pages.mjs: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(rootIndexPath, 'utf8');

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

fs.mkdirSync(linkedinMeta.routeDir, { recursive: true });
fs.writeFileSync(path.join(linkedinMeta.routeDir, 'index.html'), routeHtml, 'utf8');

console.log('Generated HTTP 200 static entrypoint:', path.join(linkedinMeta.routeDir, 'index.html'));
