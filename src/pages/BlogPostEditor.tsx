import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import AdBanner from '../components/AdBanner';
import { addBlogPost } from '../data/blogPosts';
import { generateBlogId, calculateReadTime, validateBlogPost } from '../utils/blogUtils';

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
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ContentEditor = styled.div`
  border: 2px solid #e9ecef;
  border-radius: 8px;
  min-height: 400px;
  padding: 1rem;
  font-size: 1rem;
  line-height: 1.6;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &:empty:before {
    content: attr(data-placeholder);
    color: #6c757d;
    font-style: italic;
  }
`;

const ImageUploadArea = styled.div`
  border: 2px dashed #e9ecef;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 1rem;
  transition: border-color 0.3s ease;
  cursor: pointer;
  
  &:hover {
    border-color: #667eea;
  }
  
  &.dragover {
    border-color: #667eea;
    background-color: #f8f9ff;
  }
`;

const ImagePreview = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const ImageItem = styled.div`
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Image = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
`;

const ImageInfo = styled.div`
  padding: 0.5rem;
  background: #f8f9fa;
  font-size: 0.8rem;
  color: #6c757d;
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: #c82333;
  }
`;

const TagsInput = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Tag = styled.span`
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TagRemove = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0;
  margin-left: 0.25rem;
  
  &:hover {
    color: #ffcccb;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.variant === 'primary' ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }
  ` : `
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #5a6268;
      transform: translateY(-2px);
    }
  `}
`;

const PreviewSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const PreviewTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
`;

const PreviewContent = styled.div`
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
  
  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    margin: 1rem 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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

const CategorySelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

const CheckboxLabel = styled.label`
  font-size: 1rem;
  color: #2c3e50;
  cursor: pointer;
`;

interface BlogPostEditorProps {
  onSave?: (post: any) => void;
}

const BlogPostEditor: React.FC<BlogPostEditorProps> = ({ onSave }) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentEditorRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'Getting Started',
    tags: [] as string[],
    featured: false
  });
  const [tagInput, setTagInput] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const categories = [
    'Getting Started',
    'Analysis',
    'Programming',
    'Visualization',
    'Tools',
    'Research',
    'Tutorials'
  ];

  // Initialize content editor with current content
  useEffect(() => {
    if (contentEditorRef.current && !contentEditorRef.current.innerHTML && formData.content) {
      contentEditorRef.current.innerHTML = formData.content;
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleContentChange = () => {
    try {
      if (contentEditorRef.current) {
        const content = contentEditorRef.current.innerHTML;
        setFormData(prev => ({
          ...prev,
          content: content
        }));
      }
    } catch (error) {
      console.warn('Error updating content:', error);
    }
  };

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Handle Enter key to create proper paragraph breaks
    if (e.key === 'Enter') {
      e.preventDefault();
      document.execCommand('insertHTML', false, '<br><br>');
      // Update content after the DOM change
      setTimeout(handleContentChange, 0);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages(prev => [...prev, ...files]);
  };

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    setImages(prev => [...prev, ...imageFiles]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const insertImageInContent = (imageFile: File, index: number) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imgSrc = e.target?.result as string;
      const imgTag = `<img src="${imgSrc}" alt="Image ${index + 1}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 1rem 0; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);" />`;
      
      setFormData(prev => ({
        ...prev,
        content: prev.content + imgTag
      }));
    };
    reader.readAsDataURL(imageFile);
  };

  const insertAdInContent = (adType: 'medium' | 'banner') => {
    const adPlaceholder = `<div class="ad-placeholder" data-ad-type="${adType}">[Ad: ${adType.toUpperCase()}]</div>`;
    setFormData(prev => ({
      ...prev,
      content: prev.content + adPlaceholder
    }));
  };


  const handleSave = () => {
    const validation = validateBlogPost(formData);
    if (!validation.isValid) {
      alert('Please fix the following errors:\n' + validation.errors.join('\n'));
      return;
    }

    const newPost = {
      id: generateBlogId(formData.title),
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      author: formData.author,
      publishDate: new Date().toISOString().split('T')[0],
      readTime: calculateReadTime(formData.content),
      category: formData.category,
      tags: formData.tags,
      featured: formData.featured
    };

    if (onSave) {
      onSave(newPost);
    } else {
      // Save using the data layer function
      addBlogPost(newPost);
      alert('Blog post saved successfully!');
      navigate('/admin');
    }
  };

  const processContentForPreview = (content: string) => {
    // Replace ad placeholders with actual AdBanner components
    let processedContent = content;
    
    // Replace medium ad placeholders
    processedContent = processedContent.replace(
      /<div class="ad-placeholder" data-ad-type="medium">\[Ad: MEDIUM\]<\/div>/g,
      '<div style="margin: 2rem 0; padding: 1rem; background: #f8f9fa; border-radius: 8px; text-align: center; border: 1px solid #e9ecef;"><strong>💡 Related Content</strong><br/>Explore more bioinformatics tutorials and insights from our expert team</div>'
    );
    
    // Replace banner ad placeholders
    processedContent = processedContent.replace(
      /<div class="ad-placeholder" data-ad-type="banner">\[Ad: BANNER\]<\/div>/g,
      '<div style="margin: 2rem 0; padding: 1rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px; text-align: center;"><strong>🎓 Master Bioinformatics</strong><br/>Take your skills to the next level with our comprehensive course collection</div>'
    );
    
    return processedContent;
  };

  return (
    <Container>
      <Header>
        <Title>✍️ Create New Blog Post</Title>
        <Subtitle>Write and publish a new bioinformatics blog post with automatic ad placement</Subtitle>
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
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <Button type="button" onClick={addTag}>Add Tag</Button>
          </div>
          <TagsInput>
            {formData.tags.map((tag, index) => (
              <Tag key={index}>
                {tag}
                <TagRemove onClick={() => removeTag(tag)}>×</TagRemove>
              </Tag>
            ))}
          </TagsInput>
        </FormGroup>

        <FormGroup>
          <CheckboxContainer>
            <Checkbox
              type="checkbox"
              id="featured"
              name="featured"
              checked={formData.featured}
              onChange={handleInputChange}
            />
            <CheckboxLabel htmlFor="featured">Featured Post</CheckboxLabel>
          </CheckboxContainer>
        </FormGroup>

        <FormGroup>
          <Label>Images</Label>
          <ImageUploadArea
            onDrop={handleImageDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={(e) => e.currentTarget.classList.add('dragover')}
            onDragLeave={(e) => e.currentTarget.classList.remove('dragover')}
            onClick={() => fileInputRef.current?.click()}
          >
            <p>📷 Click to upload images or drag and drop</p>
            <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
              Supports JPG, PNG, GIF, WebP formats
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </ImageUploadArea>
          
          {images.length > 0 && (
            <ImagePreview>
              {images.map((image, index) => (
                <ImageItem key={index}>
                  <Image src={URL.createObjectURL(image)} alt={`Upload ${index + 1}`} />
                  <ImageInfo>
                    {image.name} ({(image.size / 1024 / 1024).toFixed(2)} MB)
                  </ImageInfo>
                  <RemoveButton onClick={() => removeImage(index)}>×</RemoveButton>
                </ImageItem>
              ))}
            </ImagePreview>
          )}
        </FormGroup>

        <FormGroup>
          <Label>Content *</Label>
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Button type="button" onClick={() => insertAdInContent('medium')}>
              📢 Insert Medium Ad
            </Button>
            <Button type="button" onClick={() => insertAdInContent('banner')}>
              🎯 Insert Banner Ad
            </Button>
            {images.map((image, index) => (
              <Button key={index} type="button" onClick={() => insertImageInContent(image, index)}>
                📷 Insert Image {index + 1}
              </Button>
            ))}
          </div>
          <ContentEditor
            ref={contentEditorRef}
            contentEditable
            onInput={handleContentChange}
            onKeyDown={handleContentKeyDown}
            onBlur={handleContentChange}
            suppressContentEditableWarning={true}
            style={{ minHeight: '400px' }}
            data-placeholder="Start writing your blog post here..."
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
            💾 Save Post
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

export default BlogPostEditor;
