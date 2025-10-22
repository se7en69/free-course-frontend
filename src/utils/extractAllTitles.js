const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, '..', 'courses');
const htmlFiles = fs.readdirSync(coursesDir).filter(file => file.endsWith('.html'));

console.log('Extracting ALL titles and video IDs from HTML files...\n');

const allCourseData = {};

htmlFiles.forEach(file => {
  const filePath = path.join(coursesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extract course title from h1 or title tag
  let courseTitle = '';
  const h1Match = content.match(/<h1[^>]*>(.*?)<\/h1>/);
  const titleMatch = content.match(/<title>(.*?)<\/title>/);
  
  if (h1Match) {
    courseTitle = h1Match[1].trim();
  } else if (titleMatch) {
    courseTitle = titleMatch[1].trim();
  } else {
    courseTitle = path.basename(file, '.html');
  }
  
  // Extract all lectures with different patterns
  const lectures = [];
  
  // Pattern 1: <h2>Lecture X: ...</h2> with iframe
  const lectureRegex1 = /<h2>(Lecture \d+:.*?)<\/h2>[\s\S]*?<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/g;
  let match1;
  while ((match1 = lectureRegex1.exec(content)) !== null) {
    lectures.push({ title: match1[1].trim(), videoId: match1[2] });
  }
  
  // Pattern 2: <h2>Ep. X — ...</h2> with iframe
  const lectureRegex2 = /<h2>(Ep\. \d+ —.*?)<\/h2>[\s\S]*?<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/g;
  let match2;
  while ((match2 = lectureRegex2.exec(content)) !== null) {
    lectures.push({ title: match2[1].trim(), videoId: match2[2] });
  }
  
  // Pattern 3: Any h2 with iframe (fallback)
  const lectureRegex3 = /<h2>(.*?)<\/h2>[\s\S]*?<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/g;
  let match3;
  while ((match3 = lectureRegex3.exec(content)) !== null) {
    const title = match3[1].trim();
    // Skip if already captured by previous patterns
    if (!lectures.some(l => l.title === title)) {
      lectures.push({ title, videoId: match3[2] });
    }
  }
  
  allCourseData[courseTitle] = {
    title: courseTitle,
    lectures: lectures
  };
  
  console.log(`\n=== ${courseTitle} ===`);
  console.log(`Found ${lectures.length} lectures:`);
  lectures.forEach((lecture, index) => {
    console.log(`${index + 1}. ${lecture.title}`);
    console.log(`   Video ID: ${lecture.videoId}`);
  });
});

console.log('\n=== Summary ===');
console.log(JSON.stringify(allCourseData, null, 2));

