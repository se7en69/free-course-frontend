// Utility script to extract detailed course content from HTML files
const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, '..', 'courses');

function extractCourseContent(htmlContent, courseTitle) {
  const sections = [];
  
  // Extract video IDs
  const videoIdRegex = /youtube\.com\/embed\/([a-zA-Z0-9_-]+)/g;
  const videoIds = [];
  let match;
  while ((match = videoIdRegex.exec(htmlContent)) !== null) {
    videoIds.push(match[1]);
  }
  
  // Extract sections with titles and content
  const sectionRegex = /<section>\s*<h2>(.*?)<\/h2>[\s\S]*?<h3>Comprehensive Readable Notes<\/h3>\s*<ul>([\s\S]*?)<\/ul>\s*<\/section>/g;
  
  let sectionMatch;
  let sectionIndex = 0;
  
  while ((sectionMatch = sectionRegex.exec(htmlContent)) !== null) {
    const sectionTitle = sectionMatch[1].trim();
    const notesContent = sectionMatch[2];
    
    // Extract subsections from the notes
    const subsections = [];
    const subsectionRegex = /<li><strong>(.*?)<\/strong>\s*<ul>\s*<li>(.*?)<\/li>\s*<\/ul>/g;
    let subsectionMatch;
    
    while ((subsectionMatch = subsectionRegex.exec(notesContent)) !== null) {
      const heading = subsectionMatch[1].trim();
      const content = subsectionMatch[2].trim();
      subsections.push({ heading, content });
    }
    
    // If no subsections found, try alternative pattern
    if (subsections.length === 0) {
      const altSubsectionRegex = /<li><strong>(.*?)<\/strong>\s*<ul>([\s\S]*?)<\/ul>/g;
      let altMatch;
      while ((altMatch = altSubsectionRegex.exec(notesContent)) !== null) {
        const heading = altMatch[1].trim();
        // Extract all list items as content
        const listItems = altMatch[2].match(/<li>(.*?)<\/li>/g);
        if (listItems) {
          const content = listItems.map(item => 
            item.replace(/<li>(.*?)<\/li>/, '$1').trim()
          ).join(' ');
          subsections.push({ heading, content });
        }
      }
    }
    
    sections.push({
      id: sectionIndex + 1,
      title: sectionTitle,
      videoId: videoIds[sectionIndex] || 'dQw4w9WgXcQ',
      duration: '45m', // Default duration
      subsections: subsections
    });
    
    sectionIndex++;
  }
  
  return sections;
}

function processAllCourses() {
  const files = fs.readdirSync(coursesDir);
  const htmlFiles = files.filter(file => file.endsWith('.html'));
  
  const courseData = {};
  
  htmlFiles.forEach(file => {
    try {
      const filePath = path.join(coursesDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const courseTitle = file.replace('.html', '');
      const sections = extractCourseContent(content, courseTitle);
      
      courseData[courseTitle] = {
        title: courseTitle,
        sections: sections
      };
      
      console.log(`\nProcessed: ${courseTitle}`);
      console.log(`Sections: ${sections.length}`);
      console.log(`First section: ${sections[0]?.title || 'None'}`);
      
    } catch (error) {
      console.error(`Error processing ${file}:`, error.message);
    }
  });
  
  return courseData;
}

if (require.main === module) {
  const courses = processAllCourses();
  console.log('\n=== Course Content Summary ===');
  console.log(JSON.stringify(courses, null, 2));
}

module.exports = { extractCourseContent, processAllCourses };

