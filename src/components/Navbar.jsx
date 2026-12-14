import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Globe, Mail, Sun, Moon, ExternalLink, Menu, X } from 'lucide-react';

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(232, 87, 26, 0.45);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(232, 87, 26, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(232, 87, 26, 0);
  }
`;

const NavWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  pointer-events: none;
`;

const MotionOuter = styled(motion.div)`
  margin-top: 1.5rem;
  padding: 0 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
  position: relative;

  @media (max-width: 768px) {
    margin-top: 1rem;
    padding: 0 1rem;
  }
`;

const PillBar = styled.nav`
  pointer-events: auto;
  background: ${({ $scrolled }) => ($scrolled ? 'var(--glass-bg-scrolled)' : 'var(--glass-bg)')};
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 999px;
  padding: 0.5rem 0.5rem 0.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  max-width: 1400px;
  box-shadow: ${({ $scrolled }) =>
    $scrolled ? '0 10px 30px rgba(0, 0, 0, 0.5)' : 'var(--glass-shadow)'};
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);

  @media (max-width: 1024px) {
    gap: 1.1rem;
    padding: 0.45rem 0.5rem 0.45rem 1.25rem;
    max-width: 100%;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 0.6rem 1.5rem;
    justify-content: space-between;
    gap: 1rem;
  }
`;

const Logo = styled.a`
  font-size: 1.2rem;
  font-weight: 950;
  color: var(--color-primary);
  letter-spacing: -0.05em;
  transition: transform 0.25s ease, filter 0.25s ease;
  white-space: nowrap;

  &:hover {
    transform: scale(1.05);
    filter: brightness(1.2);
  }
`;

const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    gap: 0.95rem;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 0.5rem 0;
  transition: color 0.25s ease;
  white-space: nowrap;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background: var(--color-primary);
    transition: width 0.3s ease;
  }

  &:hover {
    color: var(--color-text);

    &::after {
      width: 100%;
    }
  }
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const Socials = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-right: 1.5rem;
  border-right: 1px solid var(--color-border);

  @media (max-width: 1150px) {
    display: none;
  }
`;

const IconLink = styled.a`
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.25s ease, transform 0.25s ease;

  &:hover {
    color: var(--color-primary);
    transform: translateY(-2px);
  }
`;

const ThemeButton = styled.button`
  background: transparent;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem;
  border-radius: 999px;
  transition: color 0.25s ease, transform 0.25s ease;

  &:hover {
    color: var(--color-primary);
    transform: rotate(15deg);
  }
`;

const ActionBtn = styled.a`
  background: var(--color-primary);
  color: #ffffff;
  padding: 0.7rem 1.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  animation: ${pulse} 2s infinite;
  transition: background 0.25s ease, transform 0.25s ease;
  white-space: nowrap;

  &:hover {
    background: var(--color-primary-light);
    transform: translateY(-1px);
  }

  @media (max-width: 850px) {
    padding: 0.7rem 0.9rem;
    span {
      display: none;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: var(--color-text);
  cursor: pointer;
  padding: 0.25rem;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled(motion.div)`
  pointer-events: auto;
  position: fixed;
  top: 5rem;
  left: 1rem;
  right: 1rem;
  background: var(--nav-mobile-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  box-shadow: var(--glass-shadow);
  z-index: 999;
`;

const MobileNavLink = styled.a`
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--color-text);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  transition: color 0.2s ease;

  &:hover {
    color: var(--color-primary);
  }
`;

const MobileActionBtn = styled.a`
  background: var(--color-primary);
  color: #ffffff;
  padding: 0.85rem 2rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.5rem;
`;

const MobileSocials = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  width: 100%;
  justify-content: center;
`;

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#experience' },
  { label: 'Highlights', href: '#community' },
  { label: 'Projects', href: '#projects' },
  { label: 'Links', href: '#platforms' },
  { label: 'Shipped', href: '#certifications' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <NavWrapper>
      <MotionOuter
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <PillBar $scrolled={scrolled}>
          <Logo href="#">UK</Logo>

          <NavLinks>
            {navItems.map((item) => (
              <li key={item.label}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </NavLinks>

          <RightGroup>
            <Socials>
              <IconLink
                href="https://github.com/utsav-kumar7856891309"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </IconLink>
              <IconLink
                href="https://portfolio-n9w7.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Portfolio"
              >
                <Globe size={18} />
              </IconLink>
              <IconLink href="#contact" aria-label="Contact">
                <Mail size={18} />
              </IconLink>
            </Socials>

            <ThemeButton onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </ThemeButton>

            <ActionBtn
              href="https://github.com/utsav-kumar7856891309"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GITHUB</span>
              <ExternalLink size={14} />
            </ActionBtn>

            <MobileToggle
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Mobile Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </MobileToggle>
          </RightGroup>
        </PillBar>

        <AnimatePresence>
          {mobileOpen && (
            <MobileMenu
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              {navItems.map((item) => (
                <MobileNavLink
                  key={item.label}
                  href={item.href}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </MobileNavLink>
              ))}
              <MobileActionBtn
                href="https://github.com/utsav-kumar7856891309"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
              >
                <span>GITHUB PROFILE</span>
                <ExternalLink size={14} />
              </MobileActionBtn>
              <MobileSocials>
                <IconLink
                  href="https://github.com/utsav-kumar7856891309"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </IconLink>
                <IconLink
                  href="https://portfolio-n9w7.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live Portfolio"
                >
                  <Globe size={20} />
                </IconLink>
                <IconLink href="#contact" onClick={handleLinkClick} aria-label="Contact">
                  <Mail size={20} />
                </IconLink>
              </MobileSocials>
            </MobileMenu>
          )}
        </AnimatePresence>
      </MotionOuter>
    </NavWrapper>
  );
}
