import fs from 'fs';
import path from 'path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('Error: dist/index.html not found.');
  process.exit(1);
}

// 1. Create static /about/index.html for social crawlers
const aboutDir = path.join(distDir, 'about');
if (!fs.existsSync(aboutDir)) {
  fs.mkdirSync(aboutDir, { recursive: true });
}

let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

const aboutTitle = "About TapLine | AI Receptionists for Small Businesses";
const aboutDesc = "Meet TapLine, a Bay Area team offering 24/7 AI receptionists across the US. Learn how we handle calls and what happens after a callback request.";
const aboutUrl = "https://www.tapline.services/about";

let aboutHtml = indexHtml;

// Replace Canonical
aboutHtml = aboutHtml.replace(
  /<link rel="canonical" href="[^"]*"\s*\/?>/i,
  `<link rel="canonical" href="${aboutUrl}" />`
);

// Replace Title
aboutHtml = aboutHtml.replace(
  /<title>[^<]*<\/title>/i,
  `<title>${aboutTitle}</title>`
);

// Replace Description
aboutHtml = aboutHtml.replace(
  /<meta name="description" content="[^"]*"\s*\/?>/i,
  `<meta name="description" content="${aboutDesc}" />`
);

// Replace Open Graph metadata
aboutHtml = aboutHtml.replace(
  /<meta property="og:url" content="[^"]*"\s*\/?>/i,
  `<meta property="og:url" content="${aboutUrl}" />`
);
aboutHtml = aboutHtml.replace(
  /<meta property="og:title" content="[^"]*"\s*\/?>/i,
  `<meta property="og:title" content="${aboutTitle}" />`
);
aboutHtml = aboutHtml.replace(
  /<meta property="og:description" content="[^"]*"\s*\/?>/i,
  `<meta property="og:description" content="${aboutDesc}" />`
);

// Replace Twitter metadata
aboutHtml = aboutHtml.replace(
  /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
  `<meta name="twitter:title" content="${aboutTitle}" />`
);
aboutHtml = aboutHtml.replace(
  /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
  `<meta name="twitter:description" content="${aboutDesc}" />`
);

// Replace #root contents with About-specific fallback
const aboutRootFallback = `<div id="root">
      <header>
        <nav>
          <a href="/">Home</a> | <a href="/about">About</a>
        </nav>
      </header>
      <main>
        <h1>About TapLine</h1>
        <p>TapLine helps small businesses across the United States answer calls while their teams are working. Our AI receptionist answers routine questions and collects caller details with permission so staff can follow up.</p>
      </main>
    </div>`;

aboutHtml = aboutHtml.replace(/<div id="root">[\s\S]*?<\/div>/i, aboutRootFallback);

// Add AboutPage schema if script tag exists
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.tapline.services/about/#webpage",
  "url": "https://www.tapline.services/about",
  "name": aboutTitle,
  "description": aboutDesc,
  "isPartOf": {
    "@type": "WebSite",
    "name": "TapLine",
    "url": "https://www.tapline.services/"
  },
  "about": {
    "@id": "https://www.tapline.services/#organization"
  },
  "mainEntity": {
    "@id": "https://www.tapline.services/#organization"
  }
};

const schemaScriptTag = `<script type="application/ld+json">\n${JSON.stringify(aboutSchema, null, 2)}\n</script>`;
aboutHtml = aboutHtml.replace('</head>', `  ${schemaScriptTag}\n</head>`);

fs.writeFileSync(path.join(aboutDir, 'index.html'), aboutHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'about.html'), aboutHtml, 'utf8');
console.log('Successfully created static build output at dist/about/index.html and dist/about.html');

// 1b. Create static /thank-you/index.html with noindex and standalone fallback
const thankYouDir = path.join(distDir, 'thank-you');
if (!fs.existsSync(thankYouDir)) {
  fs.mkdirSync(thankYouDir, { recursive: true });
}

const thankYouTitle = "Thank you | Tapline";
const thankYouDesc = "One last step to personalize your Google Review Cards from TapLine.";
const thankYouUrl = "https://www.tapline.services/thank-you";

let thankYouHtml = indexHtml;

thankYouHtml = thankYouHtml.replace(
  /<link rel="canonical" href="[^"]*"\s*\/?>/i,
  `<link rel="canonical" href="${thankYouUrl}" />\n    <meta name="robots" content="noindex" />`
);
thankYouHtml = thankYouHtml.replace(
  /<title>[^<]*<\/title>/i,
  `<title>${thankYouTitle}</title>`
);
thankYouHtml = thankYouHtml.replace(
  /<meta name="description" content="[^"]*"\s*\/?>/i,
  `<meta name="description" content="${thankYouDesc}" />`
);
thankYouHtml = thankYouHtml.replace(
  /<meta property="og:url" content="[^"]*"\s*\/?>/i,
  `<meta property="og:url" content="${thankYouUrl}" />`
);
thankYouHtml = thankYouHtml.replace(
  /<meta property="og:title" content="[^"]*"\s*\/?>/i,
  `<meta property="og:title" content="${thankYouTitle}" />`
);
thankYouHtml = thankYouHtml.replace(
  /<meta property="og:description" content="[^"]*"\s*\/?>/i,
  `<meta property="og:description" content="${thankYouDesc}" />`
);
thankYouHtml = thankYouHtml.replace(
  /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
  `<meta name="twitter:title" content="${thankYouTitle}" />`
);
thankYouHtml = thankYouHtml.replace(
  /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
  `<meta name="twitter:description" content="${thankYouDesc}" />`
);
thankYouHtml = thankYouHtml.replace(
  /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
  ''
);

const thankYouRootFallback = `<div id="root">
      <header>
        <a href="/">TapLine</a>
      </header>
      <main>
        <h1>Thank you for your order!</h1>
        <p>One last step to personalize your Google Review Cards.</p>
        <ol>
          <li>Use the email address you used at checkout.</li>
          <li>Include your business name and Google review link.</li>
          <li>Attach your logo if you want it printed.</li>
        </ol>
        <p><a href="mailto:support@tapline.services?subject=Google%20Review%20Card%20setup">Email my card details</a> (support@tapline.services)</p>
        <p><a href="/">Back to Tapline</a></p>
      </main>
    </div>`;

thankYouHtml = thankYouHtml.replace(/<div id="root">[\s\S]*?<\/div>/i, thankYouRootFallback);

fs.writeFileSync(path.join(thankYouDir, 'index.html'), thankYouHtml, 'utf8');
fs.writeFileSync(path.join(distDir, 'thank-you.html'), thankYouHtml, 'utf8');
console.log('Successfully created static build output at dist/thank-you/index.html and dist/thank-you.html');

// 2. Ensure dist/tapline-social.png exists and is copied from public/ if missing
const publicSocialPng = path.resolve(process.cwd(), 'public/tapline-social.png');
const distSocialPng = path.join(distDir, 'tapline-social.png');

if (fs.existsSync(publicSocialPng)) {
  fs.copyFileSync(publicSocialPng, distSocialPng);
  console.log(`Copied ${publicSocialPng} to ${distSocialPng}`);
} else {
  console.error('Warning: public/tapline-social.png was not found.');
}

// 3. Validate dist/tapline-social.png header & dimensions
if (fs.existsSync(distSocialPng)) {
  const fileBuffer = fs.readFileSync(distSocialPng);
  const signature = fileBuffer.subarray(0, 8).toString('hex');
  if (signature === '89504e470d0a1a0a') {
    const width = fileBuffer.readUInt32BE(16);
    const height = fileBuffer.readUInt32BE(20);
    console.log(`Verified dist/tapline-social.png: PNG signature valid, size: ${width}x${height}, bytes: ${fileBuffer.length}`);
  } else {
    console.error(`Validation failed: dist/tapline-social.png is not a valid PNG (signature: ${signature})`);
    process.exit(1);
  }
} else {
  console.error('Error: dist/tapline-social.png missing');
  process.exit(1);
}
