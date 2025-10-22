import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { getAllEnrollments, getEnrollmentStats } from '../utils/api';
import { isAuthenticated, authenticateAdmin, logoutAdmin, getAdminSession, isSessionValid } from '../utils/auth';
import { exportEnrollments, exportStats, exportComprehensive } from '../utils/csvExport';
import { getAllPosts, deleteBlogPost, updateBlogPost, BlogPost } from '../data/blogPosts';
import AdminLoginModal from '../components/AdminLoginModal';

const Container = styled.div`
  max-width: 1200px;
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  opacity: 0.9;
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  background: #f8f9fa;
`;

const TableHeaderCell = styled.th`
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #2c3e50;
  border-bottom: 2px solid #e9ecef;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #e9ecef;
  
  &:hover {
    background: #f8f9fa;
  }
`;

const TableCell = styled.td`
  padding: 1rem;
  color: #495057;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  font-size: 1.1rem;
`;

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  text-align: center;
`;

const RefreshButton = styled.button`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 1rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }
`;

const LogoutButton = styled.button`
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: 1rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
`;

const AdminInfo = styled.div`
  background: #e8f5e8;
  color: #2d5a2d;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  text-align: center;
  border: 1px solid #c3e6c3;
`;

const UnauthorizedMessage = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const UnauthorizedTitle = styled.h2`
  font-size: 2rem;
  color: #dc3545;
  margin-bottom: 1rem;
`;

const UnauthorizedText = styled.p`
  font-size: 1.1rem;
  color: #6c757d;
  margin-bottom: 2rem;
`;

const LoginButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
`;

const DownloadButton = styled.button`
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(23, 162, 184, 0.4);
  }
`;

const DownloadSection = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 1px solid #e9ecef;
`;

const DownloadTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
`;

const DownloadDescription = styled.p`
  font-size: 0.9rem;
  color: #6c757d;
  margin-bottom: 1rem;
  text-align: center;
`;

const DownloadButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const DownloadInfo = styled.div`
  background: #d1ecf1;
  color: #0c5460;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.85rem;
  text-align: center;
  margin-top: 1rem;
  border: 1px solid #bee5eb;
`;

const CreateBlogButton = styled.button`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
  }
`;

const BlogSection = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 1px solid #e9ecef;
`;

const BlogTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
`;

const BlogDescription = styled.p`
  font-size: 0.9rem;
  color: #6c757d;
  margin-bottom: 1rem;
  text-align: center;
`;

const TestButton = styled.button`
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(23, 162, 184, 0.4);
  }
`;

const BlogManagementSection = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  overflow: hidden;
`;

const BlogManagementHeader = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
`;

const BlogManagementTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
`;

const BlogManagementSubtitle = styled.p`
  font-size: 0.9rem;
  color: #6c757d;
  margin: 0;
`;

const BlogList = styled.div`
  padding: 1rem;
`;

const BlogItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  background: #f8f9fa;
  transition: all 0.3s ease;
  
  &:hover {
    background: #e9ecef;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const BlogInfo = styled.div`
  flex: 1;
`;

const BlogItemTitle = styled.h4`
  font-size: 1rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.25rem 0;
`;

const BlogItemMeta = styled.div`
  font-size: 0.8rem;
  color: #6c757d;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const BlogActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const EditButton = styled.button`
  background: linear-gradient(135deg, #ffc107 0%, #e0a800 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(255, 193, 7, 0.4);
  }
`;

const DeleteButton = styled.button`
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
  }
`;

const NoBlogsMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  font-style: italic;
`;

const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    username: null as string | null,
    loginTime: null as Date | null
  });
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [enrollmentsData, statsData] = await Promise.all([
        getAllEnrollments(),
        getEnrollmentStats()
      ]);
      
      setEnrollments(enrollmentsData);
      setStats(statsData);
      
      // Also fetch blog posts
      const posts = getAllPosts();
      setBlogPosts(posts);
    } catch (err) {
      setError('Failed to fetch data. Make sure the backend server is running.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (username: string, password: string): boolean => {
    const isValid = authenticateAdmin(username, password);
    if (isValid) {
      const session = getAdminSession();
      setAuthState(session);
      fetchData(); // Fetch data after successful login
    }
    return isValid;
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthState({
      isAuthenticated: false,
      username: null,
      loginTime: null
    });
    setEnrollments([]);
    setStats(null);
  };

  const handleDownloadEnrollments = () => {
    if (enrollments.length === 0) {
      alert('No enrollment data available to download');
      return;
    }
    exportEnrollments(enrollments);
  };

  const handleDownloadStats = () => {
    if (!stats) {
      alert('No statistics data available to download');
      return;
    }
    exportStats(stats);
  };

  const handleDownloadComprehensive = () => {
    if (enrollments.length === 0 || !stats) {
      alert('No data available to download');
      return;
    }
    exportComprehensive(enrollments, stats);
  };

  const handleDeleteBlog = (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      deleteBlogPost(id);
      const updatedPosts = getAllPosts();
      setBlogPosts(updatedPosts);
    }
  };

  const handleEditBlog = (id: string) => {
    navigate(`/admin/edit-blog/${id}`);
  };

  const checkAuthStatus = () => {
    if (isAuthenticated() && isSessionValid()) {
      const session = getAdminSession();
      setAuthState(session);
      fetchData();
    } else {
      if (isAuthenticated()) {
        logoutAdmin(); // Clear expired session
      }
      setAuthState({
        isAuthenticated: false,
        username: null,
        loginTime: null
      });
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Show login screen if not authenticated
  if (!authState.isAuthenticated) {
    return (
      <Container>
        <UnauthorizedMessage>
          <UnauthorizedTitle>🔒 Access Denied</UnauthorizedTitle>
          <UnauthorizedText>
            You need admin credentials to access this dashboard.
          </UnauthorizedText>
          <LoginButton onClick={() => setShowLoginModal(true)}>
            🔐 Sign In as Admin
          </LoginButton>
        </UnauthorizedMessage>
        
        <AdminLoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      </Container>
    );
  }

  if (loading) {
    return (
      <Container>
        <LoadingMessage>Loading enrollment data...</LoadingMessage>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>📊 Enrollment Dashboard</Title>
        <Subtitle>View all course enrollments and statistics</Subtitle>
        
        {authState.username && (
          <AdminInfo>
            Welcome, <strong>{authState.username}</strong>! 
            {authState.loginTime && (
              <span> • Logged in at {authState.loginTime.toLocaleTimeString()}</span>
            )}
          </AdminInfo>
        )}
        
        <ButtonGroup>
          <RefreshButton onClick={fetchData}>
            🔄 Refresh Data
          </RefreshButton>
          <CreateBlogButton onClick={() => navigate('/admin/create-blog')}>
            ✍️ Create Blog Post
          </CreateBlogButton>
          <LogoutButton onClick={handleLogout}>
            🚪 Logout
          </LogoutButton>
        </ButtonGroup>
      </Header>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {/* Blog Management Section */}
      <BlogManagementSection>
        <BlogManagementHeader>
          <BlogManagementTitle>📝 Blog Management</BlogManagementTitle>
          <BlogManagementSubtitle>
            Create, edit, and manage blog posts with automatic ad placement and image support
          </BlogManagementSubtitle>
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <CreateBlogButton onClick={() => navigate('/admin/create-blog')}>
              ✍️ Create New Blog Post
            </CreateBlogButton>
            <TestButton onClick={() => navigate('/admin/ad-blocker-test')}>
              🛡️ Test Ad Blocker Detection
            </TestButton>
          </div>
        </BlogManagementHeader>
        
        <BlogList>
          {blogPosts.length === 0 ? (
            <NoBlogsMessage>
              No blog posts found. Create your first blog post to get started!
            </NoBlogsMessage>
          ) : (
            blogPosts.map((post) => (
              <BlogItem key={post.id}>
                <BlogInfo>
                  <BlogItemTitle>{post.title}</BlogItemTitle>
                  <BlogItemMeta>
                    <span>By {post.author}</span>
                    <span>•</span>
                    <span>{post.category}</span>
                    <span>•</span>
                    <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </BlogItemMeta>
                </BlogInfo>
                <BlogActions>
                  <EditButton onClick={() => handleEditBlog(post.id)}>
                    ✏️ Edit
                  </EditButton>
                  <DeleteButton onClick={() => handleDeleteBlog(post.id)}>
                    🗑️ Delete
                  </DeleteButton>
                </BlogActions>
              </BlogItem>
            ))
          )}
        </BlogList>
      </BlogManagementSection>

      {/* Download Section */}
      <DownloadSection>
        <DownloadTitle>📥 Export Data</DownloadTitle>
        <DownloadDescription>
          Download enrollment data and statistics in CSV format for analysis
        </DownloadDescription>
        <DownloadButtons>
          <DownloadButton onClick={handleDownloadEnrollments}>
            📋 Enrollments Only
          </DownloadButton>
          <DownloadButton onClick={handleDownloadStats}>
            📊 Statistics Only
          </DownloadButton>
          <DownloadButton onClick={handleDownloadComprehensive}>
            📁 Complete Data
          </DownloadButton>
        </DownloadButtons>
        <DownloadInfo>
          <strong>💡 Tip:</strong> Complete Data includes both statistics and detailed enrollment information in one file
        </DownloadInfo>
      </DownloadSection>

      {stats && (
        <StatsGrid>
          <StatCard>
            <StatNumber>{stats.totalEnrollments}</StatNumber>
            <StatLabel>Total Enrollments</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.uniqueUsers}</StatNumber>
            <StatLabel>Unique Users</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{stats.enrollmentsByCourse.length}</StatNumber>
            <StatLabel>Courses</StatLabel>
          </StatCard>
        </StatsGrid>
      )}

      <TableContainer>
        <Table>
          <TableHeader>
            <tr>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Course</TableHeaderCell>
              <TableHeaderCell>Enrolled At</TableHeaderCell>
            </tr>
          </TableHeader>
          <tbody>
            {enrollments.map((enrollment) => (
              <TableRow key={enrollment.id}>
                <TableCell>{enrollment.name}</TableCell>
                <TableCell>{enrollment.email}</TableCell>
                <TableCell>{enrollment.course_title}</TableCell>
                <TableCell>{formatDate(enrollment.enrolled_at)}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableContainer>

      {enrollments.length === 0 && !error && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#6c757d' }}>
          No enrollments found. Start the backend server and enroll some users!
        </div>
      )}

      <AdminLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </Container>
  );
};

export default AdminPage;
