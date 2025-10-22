import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';
import { getPostById, updateBlogPost, BlogPost } from '../data/blogPosts';

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #6c757d;
  margin-bottom: 2rem;
`;

const Form = styled.form`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const CategorySelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ContentEditor = styled.div`
  width: 100%;
  min-height: 400px;
  padding: 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  line-height: 1.6;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &[data-placeholder]:empty:before {
    content: attr(data-placeholder);
    color: #6c757d;
    font-style: italic;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  flex-wrap: wrap;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background: ${props => props.variant === 'primary' 
    ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' 
    : 'linear-gradient(135deg, #6c757d 0%, #5a6268 100%)'};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
`;

const PreviewSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;
`;

const PreviewTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
`;

const PreviewContent = styled.div`
  line-height: 1.6;
  color: #2c3e50;
  
  h1, h2, h3, h4, h5, h6 {
    color: #2c3e50;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    margin-bottom: 1rem;
  }
  
  ul, ol {
    margin-bottom: 1rem;
    padding-left: 2rem;
  }
  
  li {
    margin-bottom: 0.5rem;
  }
  
  code {
    background: #f8f9fa;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: 'Courier New', monospace;
  }
  
  pre {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    margin-bottom: 1rem;
  }
  
  blockquote {
    border-left: 4px solid #667eea;
    padding-left: 1rem;
    margin: 1rem 0;
    font-style: italic;
    color: #6c757d;
  }
`;

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  text-align: center;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  font-size: 1.1rem;
`;

const categories = [
  'Getting Started',
  'Analysis',
  'Programming',
  'Visualization',
  'Tools',
  'Research',
  'Tutorials'
];

const BlogEditPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const contentEditorRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    author: '',
    category: 'Getting Started',
    tags: [] as string[],
    content: '',
    readTime: '5 min read',
    featured: false
  });
  
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (id) {
      const post = getPostById(id);
      if (post) {
        setFormData({
          title: post.title,
          excerpt: post.excerpt,
          author: post.author,
          category: post.category,
          tags: post.tags,
          content: post.content,
          readTime: post.readTime,
          featured: post.featured
        });
        setLoading(false);
      } else {
        setError('Blog post not found');
        setLoading(false);
      }
    } else {
      setError('Invalid blog post ID');
      setLoading(false);
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleContentChange = () => {
    if (contentEditorRef.current) {
      setFormData(prev => ({ ...prev, content: contentEditorRef.current?.innerHTML || '' }));
    }
  };

  const handleTagAdd = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      setTagInput('');
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
  };

  const handleSave = () => {
    if (!formData.title.trim() || !formData.author.trim() || !formData.content.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (id) {
      const updatedPost: Partial<BlogPost> = {
        ...formData,
        publishDate: new Date().toISOString().split('T')[0]
      };
      
      updateBlogPost(id, updatedPost);
      alert('Blog post updated successfully!');
      navigate('/admin');
    }
  };

  const processContentForPreview = (content: string) => {
    // Basic HTML processing for preview
    return content
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>');
  };

  if (loading) {
    return (
      <Container>
        <LoadingMessage>Loading blog post...</LoadingMessage>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <ErrorMessage>{error}</ErrorMessage>
        <Button onClick={() => navigate('/admin')}>Back to Admin</Button>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>✏️ Edit Blog Post</Title>
        <Subtitle>Update your blog post content and settings</Subtitle>
      </Header>

      <Form>
        <FormGroup>
          <Label htmlFor="title">Title *</Label>
          <Input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter blog post title"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="excerpt">Excerpt</Label>
          <TextArea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleInputChange}
            placeholder="Brief description of the blog post"
            rows={3}
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="author">Author *</Label>
          <Input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleInputChange}
            placeholder="Author name"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="category">Category</Label>
          <CategorySelect
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </CategorySelect>
        </FormGroup>

        <FormGroup>
          <Label>Tags</Label>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add a tag"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleTagAdd())}
            />
            <Button type="button" onClick={handleTagAdd}>Add</Button>
          </div>
          {formData.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    background: '#667eea',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '0.8rem'
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </FormGroup>

        <FormGroup>
          <Label htmlFor="readTime">Read Time</Label>
          <Input
            type="text"
            id="readTime"
            name="readTime"
            value={formData.readTime}
            onChange={handleInputChange}
            placeholder="e.g., 5 min read"
          />
        </FormGroup>

        <FormGroup>
          <Label>
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleInputChange}
              style={{ marginRight: '0.5rem' }}
            />
            Featured Post
          </Label>
        </FormGroup>

        <FormGroup>
          <Label>Content *</Label>
          <ContentEditor
            ref={contentEditorRef}
            contentEditable
            onInput={handleContentChange}
            onBlur={handleContentChange}
            suppressContentEditableWarning={true}
            style={{ minHeight: '400px' }}
            data-placeholder="Start writing your blog post here..."
            dangerouslySetInnerHTML={{ __html: formData.content }}
          />
        </FormGroup>

        <ButtonGroup>
          <Button type="button" onClick={() => setIsPreviewMode(!isPreviewMode)}>
            {isPreviewMode ? '✏️ Edit Mode' : '👁️ Preview Mode'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/admin')}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleSave}>
            💾 Update Post
          </Button>
        </ButtonGroup>
      </Form>

      {isPreviewMode && (
        <PreviewSection>
          <PreviewTitle>Preview</PreviewTitle>
          <PreviewContent
            dangerouslySetInnerHTML={{ __html: processContentForPreview(formData.content) }}
          />
        </PreviewSection>
      )}
    </Container>
  );
};

export default BlogEditPage;


