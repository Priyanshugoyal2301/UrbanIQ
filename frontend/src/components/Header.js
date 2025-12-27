import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { Menu, X, MapPin } from 'lucide-react';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 1000;
  padding: 0 2rem;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #2d3748;
  font-weight: 700;
  font-size: 1.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    flex-direction: column;
    padding: 2rem;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #4a5568;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
  }

  ${props => props.active && `
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 2px;
      background: #667eea;
      border-radius: 1px;
    }
  `}
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #4a5568;
  cursor: pointer;
  padding: 0.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const CitySelector = styled.select`
  background: rgba(102, 126, 234, 0.1);
  border: 1px solid rgba(102, 126, 234, 0.3);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: #4a5568;
  font-weight: 500;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: #667eea;
  }
`;

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('delhi');
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/slang', label: 'Slang Translator' },
    { path: '/food', label: 'Food Guide' },
    { path: '/tourist', label: 'Tourist Guide' },
    { path: '/commute', label: 'Commute Helper' },
    { path: '/chat', label: 'Chat' }
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <HeaderContainer>
      <Logo to="/">
        <MapPin size={24} />
        Cultural Guide
      </Logo>

      <Nav isOpen={isMenuOpen}>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            active={location.pathname === item.path}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        
        <CitySelector 
          value={selectedCity} 
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="delhi">Delhi</option>
          <option value="tamilnadu">Tamil Nadu</option>
        </CitySelector>
      </Nav>

      <MenuButton onClick={toggleMenu}>
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </MenuButton>
    </HeaderContainer>
  );
}

export default Header;