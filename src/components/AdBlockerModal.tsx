import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const slideIn = keyframes`
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  animation: ${fadeIn} 0.3s ease-out;
  padding: 1rem;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: ${slideIn} 0.4s ease-out;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: #f8f9fa;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.2rem;
  color: #6c757d;
  transition: all 0.3s ease;
  z-index: 1;
  
  &:hover {
    background: #e9ecef;
    color: #495057;
    transform: scale(1.1);
  }
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  padding: 2rem;
  border-radius: 20px 20px 0 0;
  text-align: center;
  position: relative;
`;

const Icon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  animation: ${fadeIn} 0.6s ease-out 0.2s both;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
  animation: ${slideIn} 0.5s ease-out 0.3s both;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
  animation: ${slideIn} 0.5s ease-out 0.4s both;
`;

const ModalBody = styled.div`
  padding: 2rem;
`;

const Message = styled.div`
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.6s ease-out 0.5s both;
`;

const MessageTitle = styled.h3`
  color: #856404;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0 0 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const MessageText = styled.p`
  color: #856404;
  margin: 0;
  line-height: 1.6;
`;

const InstructionsSection = styled.div`
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.6s ease-out 0.6s both;
`;

const InstructionsTitle = styled.h3`
  color: #2c3e50;
  font-size: 1.3rem;
  font-weight: bold;
  margin: 0 0 1.5rem 0;
  text-align: center;
`;

const InstructionsList = styled.div`
  display: grid;
  gap: 1rem;
`;

const InstructionItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #667eea;
`;

const StepNumber = styled.div`
  background: #667eea;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9rem;
  flex-shrink: 0;
`;

const StepContent = styled.div`
  flex: 1;
`;

const StepTitle = styled.h4`
  color: #2c3e50;
  font-size: 1rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
`;

const StepDescription = styled.p`
  color: #6c757d;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: ${fadeIn} 0.6s ease-out 0.7s both;
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

// Removed secondary/bypass button and warning text to enforce blocking

const DetectionInfo = styled.div`
  background: #e2e3e5;
  color: #495057;
  padding: 1rem;
  border-radius: 8px;
  font-size: 0.8rem;
  text-align: center;
  margin-top: 1rem;
  animation: ${fadeIn} 0.6s ease-out 0.9s both;
`;

interface AdBlockerModalProps {
  isOpen: boolean;
  onRetry: () => void;
  detectionResult?: {
    detectionMethod: string;
    confidence: 'low' | 'medium' | 'high';
  };
}

const AdBlockerModal: React.FC<AdBlockerModalProps> = ({
  isOpen,
  onRetry,
  detectionResult
}) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContainer>
        <CloseButton onClick={onRetry} title="Retry Detection">
          ↻
        </CloseButton>
        
        <ModalHeader>
          <Icon>🚫</Icon>
          <Title>Ad Blocker Detected</Title>
          <Subtitle>Please disable your ad blocker to continue</Subtitle>
        </ModalHeader>

        <ModalBody>
          <Message>
            <MessageTitle>
              ⚠️ Ad Blocker Required
            </MessageTitle>
            <MessageText>
              We've detected that you're using an ad blocker. Our free educational content is supported by advertisements, 
              and we need to show ads to keep our platform free for everyone. Please disable your ad blocker to access our content.
            </MessageText>
          </Message>

          <InstructionsSection>
            <InstructionsTitle>How to Disable Ad Blocker</InstructionsTitle>
            <InstructionsList>
              <InstructionItem>
                <StepNumber>1</StepNumber>
                <StepContent>
                  <StepTitle>Click the Ad Blocker Icon</StepTitle>
                  <StepDescription>
                    Look for the ad blocker icon in your browser toolbar (usually a shield, stop sign, or similar icon)
                  </StepDescription>
                </StepContent>
              </InstructionItem>
              
              <InstructionItem>
                <StepNumber>2</StepNumber>
                <StepContent>
                  <StepTitle>Disable for This Site</StepTitle>
                  <StepDescription>
                    Click "Disable on this site" or "Whitelist this site" to allow ads on our platform
                  </StepDescription>
                </StepContent>
              </InstructionItem>
              
              <InstructionItem>
                <StepNumber>3</StepNumber>
                <StepContent>
                  <StepTitle>Refresh the Page</StepTitle>
                  <StepDescription>
                    Refresh this page after disabling the ad blocker to continue using our platform
                  </StepDescription>
                </StepContent>
              </InstructionItem>
            </InstructionsList>
          </InstructionsSection>

          <ButtonGroup>
            <PrimaryButton onClick={onRetry}>
              🔄 I've Disabled Ad Blocker - Retry
            </PrimaryButton>
          </ButtonGroup>

          {detectionResult && (
            <DetectionInfo>
              Detection Method: {detectionResult.detectionMethod} | 
              Confidence: {detectionResult.confidence.toUpperCase()}
            </DetectionInfo>
          )}
        </ModalBody>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default AdBlockerModal;

