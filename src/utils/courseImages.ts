// Course image mapping utility

// Map course titles to their corresponding image files
const courseImageMap: { [key: string]: string } = {
  "Master Bash for Bioinformatics": "Master Bash for Bioinformatics.png",
  "Master Biopython for Bioinformatics": "Master Biopython for Bioinformatics.png", 
  "Master R for Bioinformatics": "Master R for Bioinformatics.png",
  "RNA-Seq Data Analysis": "RNA-Seq Data Analysis.png",
  "Roadmap to Bioinformatics Complete Learning Series": "Roadmap to Bioinformatics Complete Learning Series.png",
  "Variant Calling in Linux": "Variant Calling in Linux.png"
};

// Get the image path for a course title
export const getCourseImage = (courseTitle: string): string => {
  const imageFileName = courseImageMap[courseTitle];
  
  if (imageFileName) {
    // Return the path to the image in the public directory
    return `/images/courses/${imageFileName}`;
  }
  
  // Fallback to placeholder if no image found
  return `https://via.placeholder.com/400x200/667eea/ffffff?text=${encodeURIComponent(courseTitle.split(' ')[0])}`;
};

// Get all available course images
export const getAllCourseImages = (): { [key: string]: string } => {
  return Object.keys(courseImageMap).reduce((acc, title) => {
    acc[title] = getCourseImage(title);
    return acc;
  }, {} as { [key: string]: string });
};

// Check if a course has a custom image
export const hasCustomImage = (courseTitle: string): boolean => {
  return courseTitle in courseImageMap;
};
