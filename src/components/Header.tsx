import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem 2rem;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-decoration: none;
  color: white;
  
  &:hover {
    color: #f0f0f0;
  }
`;

const LogoMain = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1.2;
`;

const LogoSub = styled.div`
  font-size: 0.8rem;
  font-weight: 400;
  opacity: 0.9;
  margin-top: -2px;
`;

const LogoIcon = styled.span`
  font-size: 2rem;
  margin-right: 0.5rem;
  margin-bottom: 0.2rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const NavLink = styled(Link)<{ $isActive: boolean }>`
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  transition: all 0.3s ease;
  background-color: ${props => props.$isActive ? 'rgba(255, 255, 255, 0.2)' : 'transparent'};
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: #f0f0f0;
  }
  
  @media (max-width: 768px) {
    padding: 0.5rem;
    font-size: 0.9rem;
  }
`;

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <LogoIcon>🧬</LogoIcon>
            <div>
              <LogoMain>Learn Bioinformatics</LogoMain>
              <LogoSub>by BioinfoCamp</LogoSub>
            </div>
          </div>
        </Logo>
        
        <Nav>
          <NavLink to="/" $isActive={location.pathname === '/'}>
            Home
          </NavLink>
          <NavLink to="/courses" $isActive={location.pathname === '/courses'}>
            Courses
          </NavLink>
          <NavLink to="/blogs" $isActive={location.pathname === '/blogs'}>
            Blog
          </NavLink>
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
