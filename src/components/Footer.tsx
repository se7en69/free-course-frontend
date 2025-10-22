import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 2rem;
  margin-top: auto;
  text-align: center;
`;

const CopyrightText = styled.p`
  color: #bdc3c7;
  font-size: 0.9rem;
  margin: 0;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <CopyrightText>
        © 2025 Learn Bioinformatics by BioinfoCamp. All rights reserved.
      </CopyrightText>
    </FooterContainer>
  );
};

export default Footer;
