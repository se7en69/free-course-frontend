import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Header from './components/Header';
import Footer from './components/Footer';
import AdBlockerModal from './components/AdBlockerModal';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import CoursesPage from './pages/CoursesPage';
import BlogsPage from './pages/BlogsPage';
import BlogPostPage from './pages/BlogPostPage';
import AdminPage from './pages/AdminPage';
import BlogPostEditor from './pages/BlogPostEditor';
import BlogEditPage from './pages/BlogEditPage';
import AdBlockerTestPage from './pages/AdBlockerTestPage';
import { detectAdBlocker, quickDetectAdBlocker, AdBlockerDetectionResult } from './utils/adBlockerDetector';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: 80px; /* Account for fixed header */
`;

const LoadingScreen = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  flex-direction: column;
  gap: 1rem;
`;

const LoadingSpinner = styled.div`
  width: 50px;
  height: 50px;
  border: 4px solid #e9ecef;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.p`
  color: #6c757d;
  font-size: 1.1rem;
  margin: 0;
`;

function App() {
  const [isCheckingAdBlocker, setIsCheckingAdBlocker] = useState(true);
  const [showAdBlockerModal, setShowAdBlockerModal] = useState(false);
  const [detectionResult, setDetectionResult] = useState<AdBlockerDetectionResult | null>(null);
  const [isAdBlockerDetected, setIsAdBlockerDetected] = useState(false);

  useEffect(() => {
    const checkAdBlocker = async () => {
      try {
        // First do a quick check
        const quickResult = quickDetectAdBlocker();
        if (quickResult) {
          // If quick detection finds ad blocker, do full detection
          const fullResult = await detectAdBlocker();
          setDetectionResult(fullResult);
          setIsAdBlockerDetected(fullResult.isAdBlockerDetected);
          setShowAdBlockerModal(fullResult.isAdBlockerDetected);
        } else {
          // If quick detection passes, do a more thorough check
          const fullResult = await detectAdBlocker();
          setDetectionResult(fullResult);
          setIsAdBlockerDetected(fullResult.isAdBlockerDetected);
          setShowAdBlockerModal(fullResult.isAdBlockerDetected);
        }
      } catch (error) {
        console.warn('Ad blocker detection failed:', error);
        // If detection fails, assume no ad blocker
        setIsAdBlockerDetected(false);
      } finally {
        setIsCheckingAdBlocker(false);
      }
    };

    checkAdBlocker();
  }, []);

  const handleRetryDetection = async () => {
    setIsCheckingAdBlocker(true);
    setShowAdBlockerModal(false);
    
    try {
      const result = await detectAdBlocker();
      setDetectionResult(result);
      setIsAdBlockerDetected(result.isAdBlockerDetected);
      setShowAdBlockerModal(result.isAdBlockerDetected);
    } catch (error) {
      console.warn('Retry detection failed:', error);
      setIsAdBlockerDetected(false);
    } finally {
      setIsCheckingAdBlocker(false);
    }
  };

  // Bypass disabled: users must disable their ad blocker to proceed

  // Show loading screen while checking for ad blocker
  if (isCheckingAdBlocker) {
    return (
      <LoadingScreen>
        <LoadingSpinner />
        <LoadingText>Checking for ad blockers...</LoadingText>
      </LoadingScreen>
    );
  }

  return (
    <Router>
      <AppContainer>
        <Header />
        <MainContent>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/course/:id" element={<CoursePage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/create-blog" element={<BlogPostEditor />} />
            <Route path="/admin/edit-blog/:id" element={<BlogEditPage />} />
            <Route path="/admin/ad-blocker-test" element={<AdBlockerTestPage />} />
          </Routes>
        </MainContent>
        <Footer />
        
        <AdBlockerModal
          isOpen={showAdBlockerModal}
          onRetry={handleRetryDetection}
          detectionResult={detectionResult || undefined}
        />
      </AppContainer>
    </Router>
  );
}

export default App;