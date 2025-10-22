import React from 'react';
import styled from 'styled-components';

interface AdBannerProps {
  size?: 'small' | 'medium' | 'large' | 'banner';
  title?: string;
  description?: string;
  className?: string;
}

const AdContainer = styled.div<{ $size: string }>`
  margin: 1rem auto;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  ${props => {
    switch (props.$size) {
      case 'small':
        return `
          width: 80%;
          max-width: 400px;
          height: 80px;
        `;
      case 'medium':
        return `
          width: 90%;
          max-width: 600px;
          height: 120px;
        `;
      case 'large':
        return `
          width: 95%;
          max-width: 800px;
          height: 180px;
        `;
      case 'banner':
        return `
          width: 100%;
          height: 60px;
        `;
      default:
        return `
          width: 90%;
          max-width: 600px;
          height: 120px;
        `;
    }
  }}
`;

const AdContent = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
`;

const AdIcon = styled.div`
  font-size: 2rem;
  margin-right: 1rem;
`;

const AdTextContainer = styled.div`
  flex: 1;
  margin-right: 1rem;
`;

const AdTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: bold;
  color: #495057;
  margin: 0 0 0.25rem 0;
`;

const AdDescription = styled.p`
  font-size: 0.9rem;
  color: #6c757d;
  margin: 0;
`;

const AdButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #0056b3;
  }
`;

const AdBanner: React.FC<AdBannerProps> = ({ 
  size = 'medium', 
  title = "Advertisement",
  description = "Support our free education platform",
  className
}) => {
  return (
    <AdContainer $size={size} className={className}>
      <AdContent>
        <AdIcon>📢</AdIcon>
        <AdTextContainer>
          <AdTitle>{title}</AdTitle>
          <AdDescription>{description}</AdDescription>
        </AdTextContainer>
        <AdButton>Learn More</AdButton>
      </AdContent>
    </AdContainer>
  );
};

export default AdBanner;
