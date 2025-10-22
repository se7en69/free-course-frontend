// Utility functions for blog post management

export const generateBlogId = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim() + '-' + Date.now().toString().slice(-6);
};

export const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  const textContent = content.replace(/<[^>]*>/g, '');
  const wordCount = textContent.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / wordsPerMinute);
  return `${readTime} min read`;
};

export const extractImagesFromContent = (content: string): string[] => {
  const imgRegex = /<img[^>]+src="([^"]+)"[^>]*>/g;
  const images: string[] = [];
  let match;
  
  while ((match = imgRegex.exec(content)) !== null) {
    images.push(match[1]);
  }
  
  return images;
};

export const validateBlogPost = (post: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!post.title || post.title.trim().length === 0) {
    errors.push('Title is required');
  }
  
  if (!post.content || post.content.trim().length === 0) {
    errors.push('Content is required');
  }
  
  if (!post.author || post.author.trim().length === 0) {
    errors.push('Author is required');
  }
  
  if (post.title && post.title.length > 200) {
    errors.push('Title must be less than 200 characters');
  }
  
  if (post.excerpt && post.excerpt.length > 500) {
    errors.push('Excerpt must be less than 500 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatDateForDisplay = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getBlogPostSummary = (post: any) => {
  return {
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    publishDate: post.publishDate,
    readTime: post.readTime,
    category: post.category,
    tags: post.tags,
    featured: post.featured,
    wordCount: post.content.replace(/<[^>]*>/g, '').split(/\s+/).length,
    imageCount: extractImagesFromContent(post.content).length
  };
};



