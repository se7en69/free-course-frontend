import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { detectAdBlocker, quickDetectAdBlocker, isDetectionDisabled as checkDetectionDisabled, enableAdBlockerDetection, disableAdBlockerDetection, AdBlockerDetectionResult } from '../utils/adBlockerDetector';

const Container = styled.div`
  max-width: 800px;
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

const TestSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'success' | 'danger' }>`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
          }
        `;
      case 'secondary':
        return `
          background: #6c757d;
          color: white;
          &:hover {
            background: #5a6268;
            transform: translateY(-2px);
          }
        `;
      case 'success':
        return `
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: white;
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
          }
        `;
      case 'danger':
        return `
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
          color: white;
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
          }
        `;
      default:
        return `
          background: #f8f9fa;
          color: #495057;
          border: 1px solid #dee2e6;
          &:hover {
            background: #e9ecef;
          }
        `;
    }
  }}
`;

const ResultCard = styled.div<{ status: 'success' | 'warning' | 'error' | 'info' }>`
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  border-left: 4px solid;
  
  ${props => {
    switch (props.status) {
      case 'success':
        return `
          background: #d4edda;
          border-color: #28a745;
          color: #155724;
        `;
      case 'warning':
        return `
          background: #fff3cd;
          border-color: #ffc107;
          color: #856404;
        `;
      case 'error':
        return `
          background: #f8d7da;
          border-color: #dc3545;
          color: #721c24;
        `;
      case 'info':
        return `
          background: #d1ecf1;
          border-color: #17a2b8;
          color: #0c5460;
        `;
    }
  }}
`;

const ResultTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
`;

const ResultText = styled.p`
  margin: 0 0 1rem 0;
  line-height: 1.6;
`;

const ResultDetails = styled.div`
  background: rgba(0, 0, 0, 0.05);
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  white-space: pre-wrap;
`;

const LoadingSpinner = styled.div`
  width: 30px;
  height: 30px;
  border: 3px solid #e9ecef;
  border-top: 3px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const StatusIndicator = styled.div<{ status: 'success' | 'warning' | 'error' | 'info' }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.9rem;
  
  ${props => {
    switch (props.status) {
      case 'success':
        return `
          background: #d4edda;
          color: #155724;
        `;
      case 'warning':
        return `
          background: #fff3cd;
          color: #856404;
        `;
      case 'error':
        return `
          background: #f8d7da;
          color: #721c24;
        `;
      case 'info':
        return `
          background: #d1ecf1;
          color: #0c5460;
        `;
    }
  }}
`;

const AdBlockerTestPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [quickResult, setQuickResult] = useState<boolean | null>(null);
  const [fullResult, setFullResult] = useState<AdBlockerDetectionResult | null>(null);
  const [isDetectionDisabled, setIsDetectionDisabled] = useState(false);

  useEffect(() => {
    setIsDetectionDisabled(checkDetectionDisabled());
  }, []);

  const runQuickTest = () => {
    setIsLoading(true);
    try {
      const result = quickDetectAdBlocker();
      setQuickResult(result);
    } catch (error) {
      console.error('Quick test failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const runFullTest = async () => {
    setIsLoading(true);
    try {
      const result = await detectAdBlocker();
      setFullResult(result);
    } catch (error) {
      console.error('Full test failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDetection = () => {
    if (isDetectionDisabled) {
      enableAdBlockerDetection();
      setIsDetectionDisabled(false);
    } else {
      disableAdBlockerDetection();
      setIsDetectionDisabled(true);
    }
  };

  const getStatusFromResult = (result: AdBlockerDetectionResult) => {
    if (result.isAdBlockerDetected) {
      return result.confidence === 'high' ? 'error' : 'warning';
    }
    return 'success';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      case 'info': return 'ℹ️';
      default: return '❓';
    }
  };

  return (
    <Container>
      <Header>
        <Title>🛡️ Ad Blocker Detection Test</Title>
        <Subtitle>
          Test the ad blocker detection system and verify its accuracy
        </Subtitle>
      </Header>

      <TestSection>
        <SectionTitle>Detection Controls</SectionTitle>
        <ButtonGroup>
          <Button variant="primary" onClick={runQuickTest} disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : '🚀 Quick Test'}
          </Button>
          <Button variant="secondary" onClick={runFullTest} disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : '🔍 Full Test'}
          </Button>
          <Button 
            variant={isDetectionDisabled ? 'success' : 'danger'} 
            onClick={toggleDetection}
          >
            {isDetectionDisabled ? '✅ Enable Detection' : '❌ Disable Detection'}
          </Button>
        </ButtonGroup>

        <StatusIndicator status={isDetectionDisabled ? 'warning' : 'info'}>
          {isDetectionDisabled ? '⚠️ Detection Disabled' : 'ℹ️ Detection Enabled'}
        </StatusIndicator>
      </TestSection>

      {quickResult !== null && (
        <TestSection>
          <SectionTitle>Quick Test Results</SectionTitle>
          <ResultCard status={quickResult ? 'error' : 'success'}>
            <ResultTitle>
              {getStatusIcon(quickResult ? 'error' : 'success')} Quick Detection
            </ResultTitle>
            <ResultText>
              {quickResult 
                ? 'Ad blocker detected using quick detection method'
                : 'No ad blocker detected using quick detection method'
              }
            </ResultText>
            <ResultDetails>
              Method: DOM element creation test
              Result: {quickResult ? 'BLOCKED' : 'ALLOWED'}
            </ResultDetails>
          </ResultCard>
        </TestSection>
      )}

      {fullResult && (
        <TestSection>
          <SectionTitle>Full Test Results</SectionTitle>
          <ResultCard status={getStatusFromResult(fullResult)}>
            <ResultTitle>
              {getStatusIcon(getStatusFromResult(fullResult))} Comprehensive Detection
            </ResultTitle>
            <ResultText>
              {fullResult.isAdBlockerDetected 
                ? `Ad blocker detected with ${fullResult.confidence} confidence`
                : 'No ad blocker detected across all test methods'
              }
            </ResultText>
            <ResultDetails>
              Detection Method: {fullResult.detectionMethod}
              Confidence Level: {fullResult.confidence.toUpperCase()}
              Ad Blocker Detected: {fullResult.isAdBlockerDetected ? 'YES' : 'NO'}
            </ResultDetails>
          </ResultCard>
        </TestSection>
      )}

      <TestSection>
        <SectionTitle>Test Instructions</SectionTitle>
        <ResultCard status="info">
          <ResultTitle>ℹ️ How to Test</ResultTitle>
          <ResultText>
            <strong>To test with ad blocker:</strong>
            <br />1. Install an ad blocker extension (uBlock Origin, AdBlock Plus, etc.)
            <br />2. Enable the ad blocker
            <br />3. Run the tests above
            <br />4. You should see "Ad blocker detected" results
            <br /><br />
            <strong>To test without ad blocker:</strong>
            <br />1. Disable or remove ad blocker extensions
            <br />2. Run the tests above
            <br />3. You should see "No ad blocker detected" results
          </ResultText>
        </ResultCard>
      </TestSection>

      <TestSection>
        <SectionTitle>Detection Methods</SectionTitle>
        <ResultCard status="info">
          <ResultTitle>🔍 Detection Techniques Used</ResultTitle>
          <ResultText>
            Our detection system uses multiple methods to identify ad blockers:
          </ResultText>
          <ResultDetails>
            1. Script Loading Test - Attempts to load Google AdSense script
            2. DOM Element Test - Creates elements with ad-related class names
            3. Image Loading Test - Attempts to load ad images
            4. XHR Request Test - Makes requests to ad servers
            5. Script Detection - Scans for ad blocker extension scripts
            6. Iframe Test - Tests iframe loading with ad content
            7. Fetch API Test - Tests fetch requests to ad servers
            8. Window Properties Test - Checks for blocked ad-related properties
          </ResultDetails>
        </ResultCard>
      </TestSection>
    </Container>
  );
};

export default AdBlockerTestPage;
