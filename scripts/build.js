const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const partialsDir = path.join(projectRoot, 'src', 'partials');
const navPath = path.join(partialsDir, 'nav.html');

if (!fs.existsSync(navPath)) {
  console.error('Navigation partial not found at', navPath);
  process.exit(1);
}

const navMarkup = fs.readFileSync(navPath, 'utf8').trim();
const navBlock = `<!-- nav:start -->\n${navMarkup}\n<!-- nav:end -->`;

const htmlFiles = fs
  .readdirSync(projectRoot)
  .filter((file) => file.endsWith('.html'));

let updatedCount = 0;

htmlFiles.forEach((file) => {
  const filePath = path.join(projectRoot, file);
  const original = fs.readFileSync(filePath, 'utf8');

  let updated = original;
  if (original.includes('<!-- nav:start -->') && original.includes('<!-- nav:end -->')) {
    updated = original.replace(/<!-- nav:start -->([\s\S]*?)<!-- nav:end -->/m, navBlock);
  } else {
    const navRegex = /<nav[\s\S]*?<\/nav>/i;
    if (navRegex.test(original)) {
      updated = original.replace(navRegex, navBlock);
    } else {
      console.warn(`Skipping ${file}: navigation block not found.`);
      return;
    }
  }

  if (updated !== original) {
    fs.writeFileSync(filePath, updated);
    updatedCount += 1;
  }
});

console.log(`Navigation partial injected into ${updatedCount} file(s).`);