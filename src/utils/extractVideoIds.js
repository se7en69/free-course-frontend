// Utility script to extract YouTube video IDs from HTML course files
// Run this with: node src/utils/extractVideoIds.js

const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, '..', 'courses');

function extractVideoIds(htmlContent) {
  const videoIdRegex = /youtube\.com\/embed\/([a-zA-Z0-9_-]+)/g;
  const videoIds = [];
  let match;
  
  while ((match = videoIdRegex.exec(htmlContent)) !== null) {
    videoIds.push(match[1]);
  }
  
  return videoIds;
}

function processCourseFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const videoIds = extractVideoIds(content);
    
    console.log(`\nFile: ${path.basename(filePath)}`);
    console.log('Video IDs found:', videoIds);
    
    return videoIds;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return [];
  }
}

function main() {
  console.log('Extracting YouTube video IDs from course HTML files...\n');
  
  const files = fs.readdirSync(coursesDir);
  const htmlFiles = files.filter(file => file.endsWith('.html'));
  
  const allVideoIds = {};
  
  htmlFiles.forEach(file => {
    const filePath = path.join(coursesDir, file);
    const videoIds = processCourseFile(filePath);
    allVideoIds[file] = videoIds;
  });
  
  console.log('\n=== Summary ===');
  console.log(JSON.stringify(allVideoIds, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { extractVideoIds, processCourseFile };

