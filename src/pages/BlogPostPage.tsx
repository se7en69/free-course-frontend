import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import { getPostById } from '../data/blogPosts';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 2rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #5a6fd8;
  }
`;

const Header = styled.div`
  margin-bottom: 3rem;
`;

const Category = styled.span`
  display: inline-block;
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 1rem 0;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
`;

const Author = styled.span`
  font-weight: 600;
  color: #2c3e50;
`;

const DateText = styled.span`
  color: #6c757d;
`;

const ReadTime = styled.span`
  background: #f8f9fa;
  color: #6c757d;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`;

const Tag = styled.span`
  background: #f8f9fa;
  color: #6c757d;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
`;

const Content = styled.div`
  line-height: 1.8;
  color: #2c3e50;
  
  h2 {
    font-size: 1.8rem;
    font-weight: bold;
    color: #2c3e50;
    margin: 2rem 0 1rem 0;
    padding-top: 1rem;
    border-top: 1px solid #e9ecef;
  }
  
  h3 {
    font-size: 1.4rem;
    font-weight: bold;
    color: #2c3e50;
    margin: 1.5rem 0 0.75rem 0;
  }
  
  p {
    margin: 0 0 1.5rem 0;
    font-size: 1.1rem;
  }
  
  ul, ol {
    margin: 0 0 1.5rem 0;
    padding-left: 2rem;
  }
  
  li {
    margin: 0.5rem 0;
  }
  
  code {
    background: #f8f9fa;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
    font-size: 0.9rem;
    color: #e83e8c;
  }
  
  pre {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    margin: 1.5rem 0;
    border-left: 4px solid #667eea;
  }
  
  pre code {
    background: none;
    padding: 0;
    color: #2c3e50;
  }
  
  blockquote {
    border-left: 4px solid #667eea;
    padding-left: 1rem;
    margin: 1.5rem 0;
    font-style: italic;
    color: #6c757d;
  }
  
  strong {
    font-weight: bold;
    color: #2c3e50;
  }
  
  em {
    font-style: italic;
  }
`;

const Navigation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #e9ecef;
`;

const NavButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  transition: background 0.3s ease;
  
  &:hover {
    background: #5a6fd8;
    color: white;
  }
`;

const processContentWithAds = (content: string): string => {
  // Replace ad placeholders with actual ad HTML
  let processedContent = content;
  
  // Replace medium ad placeholders
  processedContent = processedContent.replace(
    /<div class="ad-placeholder" data-ad-type="medium">\[Ad: MEDIUM\]<\/div>/g,
    '<div style="margin: 2rem 0; padding: 1.5rem; background: #f8f9fa; border-radius: 12px; text-align: center; border: 1px solid #e9ecef; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);"><div style="font-size: 1.2rem; font-weight: bold; color: #2c3e50; margin-bottom: 0.5rem;">💡 Related Content</div><div style="color: #6c757d; font-size: 0.9rem;">Explore more bioinformatics tutorials and insights from our expert team</div></div>'
  );
  
  // Replace banner ad placeholders
  processedContent = processedContent.replace(
    /<div class="ad-placeholder" data-ad-type="banner">\[Ad: BANNER\]<\/div>/g,
    '<div style="margin: 2rem 0; padding: 1.5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px; text-align: center; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);"><div style="font-size: 1.2rem; font-weight: bold; margin-bottom: 0.5rem;">🎓 Master Bioinformatics</div><div style="font-size: 0.9rem; opacity: 0.9;">Take your skills to the next level with our comprehensive course collection</div></div>'
  );
  
  // Auto-insert ads at strategic positions if no ads are present
  if (!processedContent.includes('ad-placeholder')) {
    // Split content into paragraphs
    const paragraphs = processedContent.split('</p>');
    
    // Insert medium ad after 3rd paragraph if content is long enough
    if (paragraphs.length > 6) {
      const insertIndex = Math.min(3, paragraphs.length - 2);
      paragraphs.splice(insertIndex, 0, '<div style="margin: 2rem 0; padding: 1.5rem; background: #f8f9fa; border-radius: 12px; text-align: center; border: 1px solid #e9ecef; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);"><div style="font-size: 1.2rem; font-weight: bold; color: #2c3e50; margin-bottom: 0.5rem;">💡 Related Content</div><div style="color: #6c757d; font-size: 0.9rem;">Explore more bioinformatics tutorials and insights from our expert team</div></div>');
    }
    
    // Insert banner ad after 6th paragraph if content is very long
    if (paragraphs.length > 12) {
      const insertIndex = Math.min(6, paragraphs.length - 2);
      paragraphs.splice(insertIndex, 0, '<div style="margin: 2rem 0; padding: 1.5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px; text-align: center; box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);"><div style="font-size: 1.2rem; font-weight: bold; margin-bottom: 0.5rem;">🎓 Master Bioinformatics</div><div style="font-size: 0.9rem; opacity: 0.9;">Take your skills to the next level with our comprehensive course collection</div></div>');
    }
    
    processedContent = paragraphs.join('</p>');
  }
  
  return processedContent.replace(/\n/g, '<br>');
};

const BlogPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? getPostById(id) : null;

  if (!post) {
    return (
      <Container>
        <h1>Post Not Found</h1>
        <p>The blog post you're looking for doesn't exist.</p>
        <Link to="/blogs">← Back to Blogs</Link>
      </Container>
    );
  }

  return (
    <Container>
      <BackLink to="/blogs">
        ← Back to Blogs
      </BackLink>

      <Header>
        <Category>{post.category}</Category>
        <Title>{post.title}</Title>
        <Meta>
          <Author>By {post.author}</Author>
          <DateText>{new Date(post.publishDate).toLocaleDateString()}</DateText>
          <ReadTime>{post.readTime}</ReadTime>
        </Meta>
        <TagsContainer>
          {post.tags.map((tag) => (
            <Tag key={tag}>#{tag}</Tag>
          ))}
        </TagsContainer>
      </Header>

      <AdBanner 
        size="medium" 
        title="💡 Related Content"
        description="Explore more bioinformatics tutorials and insights from our expert team"
      />

      <Content dangerouslySetInnerHTML={{ __html: processContentWithAds(post.content) }} />

      <AdBanner 
        size="banner" 
        title="🎓 Master Bioinformatics"
        description="Take your skills to the next level with our comprehensive course collection"
      />

      <Navigation>
        <NavButton to="/blogs">
          ← All Articles
        </NavButton>
        <NavButton to="/courses">
          Explore Courses →
        </NavButton>
      </Navigation>
    </Container>
  );
};

export default BlogPostPage;

