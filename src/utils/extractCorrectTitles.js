const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, '..', 'courses');
const htmlFiles = fs.readdirSync(coursesDir).filter(file => file.endsWith('.html'));

console.log('Extracting correct titles and video IDs from HTML files...\n');

const allCourseData = {};

htmlFiles.forEach(file => {
  const filePath = path.join(coursesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Extract course title from h1
  const courseTitleMatch = content.match(/<h1>(.*?)<\/h1>/);
  const courseTitle = courseTitleMatch ? courseTitleMatch[1] : path.basename(file, '.html');
  
  // Extract all lecture sections
  const lectureRegex = /<section>[\s\S]*?<h2>(.*?)<\/h2>[\s\S]*?<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/g;
  const lectures = [];
  let match;
  
  while ((match = lectureRegex.exec(content)) !== null) {
    const title = match[1].trim();
    const videoId = match[2];
    lectures.push({ title, videoId });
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

