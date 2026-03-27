const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./features', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.jsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('<img')) {
      // Very basic replace of `<img` to `<Image width={1200} height={1200} unoptimized` or similar
      // Actually since it's an external url, width and height are required unless fill is used.
      // We will use width={1200} height={1200} to be safe.
      
      let newContent = content.replace(/<img(.*?)(\/?)>/g, (match, p1, p2) => {
        // if there's no closing slash, we add it
        let ending = p2 ? '/>' : ' />';
        return `<Image width={1200} height={1200}${p1}${ending}`;
      });
      
      // Make sure next/image is imported
      if (!newContent.includes('next/image')) {
        // Find the last import or just put it at top
        const importMatch = newContent.match(/import\s+.*?[\r\n]/);
        if (importMatch) {
          newContent = newContent.replace(importMatch[0], `import Image from "next/image";\n${importMatch[0]}`);
        } else {
          newContent = `import Image from "next/image";\n\n` + newContent;
        }
      }
      
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});
