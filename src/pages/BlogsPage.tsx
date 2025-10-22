import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import AdBanner from '../components/AdBanner';
import { blogPosts, getFeaturedPosts, getPostsByCategory, getAllPosts, BlogPost } from '../data/blogPosts';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #6c757d;
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.6;
`;

const FilterTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterTab = styled.button<{ $active: boolean }>`
  padding: 0.75rem 1.5rem;
  border: 2px solid ${props => props.$active ? '#667eea' : '#e9ecef'};
  background: ${props => props.$active ? '#667eea' : 'white'};
  color: ${props => props.$active ? 'white' : '#6c757d'};
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #667eea;
    color: #667eea;
    background: white;
  }
`;

const FeaturedSection = styled.section`
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const BlogCard = styled(Link)`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const BlogImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
`;

const BlogContent = styled.div`
  padding: 1.5rem;
`;

const BlogCategory = styled.span`
  display: inline-block;
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const BlogTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.75rem 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const BlogExcerpt = styled.p`
  color: #6c757d;
  line-height: 1.6;
  margin: 0 0 1rem 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const BlogMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #6c757d;
`;

const BlogAuthor = styled.span`
  font-weight: 600;
`;

const BlogDate = styled.span``;

const BlogReadTime = styled.span`
  background: #f8f9fa;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
`;

const FeaturedCard = styled(Link)`
  display: flex;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 2rem;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const FeaturedImage = styled.div`
  width: 300px;
  height: 250px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2.5rem;
  font-weight: bold;
  flex-shrink: 0;
  
  @media (max-width: 768px) {
    width: 100%;
    height: 200px;
  }
`;

const FeaturedContent = styled.div`
  flex: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const FeaturedTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 1rem 0;
  line-height: 1.3;
`;

const FeaturedExcerpt = styled.p`
  color: #6c757d;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
  font-size: 1.1rem;
`;

const FeaturedMeta = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  font-size: 0.9rem;
  color: #6c757d;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const Tag = styled.span`
  background: #f8f9fa;
  color: #6c757d;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
`;

const BlogsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const allPosts = getAllPosts();
  const featuredPosts = allPosts.filter(post => post.featured);
  const categories = ['All', ...Array.from(new Set(allPosts.map(post => post.category)))];
  
  const filteredPosts = activeFilter === 'All' 
    ? allPosts.filter(post => !post.featured)
    : allPosts.filter(post => post.category === activeFilter && !post.featured);

  return (
    <Container>
      <Header>
        <Title>Bioinformatics Blog</Title>
        <Subtitle>
          Stay updated with the latest insights, tutorials, and trends in bioinformatics. 
          From beginner guides to advanced analysis techniques.
        </Subtitle>
      </Header>

      <AdBanner 
        size="banner" 
        title="📚 Latest Insights"
        description="Discover cutting-edge bioinformatics research and practical tutorials from industry experts"
      />

      <FeaturedSection>
        <SectionTitle>Featured Articles</SectionTitle>
        {featuredPosts.map((post) => (
          <FeaturedCard key={post.id} to={`/blog/${post.id}`}>
            <FeaturedImage>
              {post.category === 'Getting Started' ? '🚀' : 
               post.category === 'Analysis' ? '📊' : 
               post.category === 'Programming' ? '💻' : '📈'}
            </FeaturedImage>
            <FeaturedContent>
              <BlogCategory>{post.category}</BlogCategory>
              <FeaturedTitle>{post.title}</FeaturedTitle>
              <FeaturedExcerpt>{post.excerpt}</FeaturedExcerpt>
              <FeaturedMeta>
                <BlogAuthor>By {post.author}</BlogAuthor>
                <BlogDate>{new Date(post.publishDate).toLocaleDateString()}</BlogDate>
                <BlogReadTime>{post.readTime}</BlogReadTime>
              </FeaturedMeta>
              <TagsContainer>
                {post.tags.map((tag) => (
                  <Tag key={tag}>#{tag}</Tag>
                ))}
              </TagsContainer>
            </FeaturedContent>
          </FeaturedCard>
        ))}
      </FeaturedSection>

      <AdBanner 
        size="medium" 
        title="💡 Pro Tips"
        description="Get expert advice and best practices for bioinformatics analysis and career development"
      />

      <section>
        <SectionTitle>All Articles</SectionTitle>
        
        <FilterTabs>
          {categories.map((category) => (
            <FilterTab
              key={category}
              $active={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </FilterTab>
          ))}
        </FilterTabs>

        <BlogGrid>
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} to={`/blog/${post.id}`}>
              <BlogImage>
                {post.category === 'Getting Started' ? '🚀' : 
                 post.category === 'Analysis' ? '📊' : 
                 post.category === 'Programming' ? '💻' : '📈'}
              </BlogImage>
              <BlogContent>
                <BlogCategory>{post.category}</BlogCategory>
                <BlogTitle>{post.title}</BlogTitle>
                <BlogExcerpt>{post.excerpt}</BlogExcerpt>
                <BlogMeta>
                  <div>
                    <BlogAuthor>By {post.author}</BlogAuthor>
                    <BlogDate> • {new Date(post.publishDate).toLocaleDateString()}</BlogDate>
                  </div>
                  <BlogReadTime>{post.readTime}</BlogReadTime>
                </BlogMeta>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>
      </section>

      <AdBanner 
        size="banner" 
        title="🎓 Learn More"
        description="Explore our comprehensive courses and master bioinformatics from beginner to expert level"
      />
    </Container>
  );
};

export default BlogsPage;

