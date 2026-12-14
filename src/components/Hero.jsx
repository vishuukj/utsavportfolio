import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowRight, ChevronDown } from 'lucide-react';

const glowPulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 25px rgba(232, 87, 26, 0.25), 0 0 60px rgba(232, 87, 26, 0.1);
  }
  50% {
    box-shadow: 0 0 40px rgba(232, 87, 26, 0.45), 0 0 90px rgba(232, 87, 26, 0.2);
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(10px);
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 140px 2rem 100px;
  overflow: hidden;
  position: relative;
`;

const DotGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: radial-gradient(
    circle at 2px 2px,
    rgba(232, 87, 26, 0.05) 1px,
    transparent 0
  );
  background-size: 40px 40px;
  pointer-events: none;
  z-index: 0;
`;

const AmbientGlow = styled.div`
  position: absolute;
  top: 50%;
  left: 70%;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle,
    rgba(232, 87, 26, 0.08) 0%,
    transparent 70%
  );
  filter: blur(80px);
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 0;
`;

const ContentGrid = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 8rem;
  max-width: 1300px;
  width: 100%;
  z-index: 2;

  @media (max-width: 1100px) {
    flex-direction: column;
    text-align: center;
    gap: 4rem;
  }
`;

const PortraitWrapper = styled(motion.div)`
  flex-shrink: 0;
`;

const PortraitFrame = styled.div`
  width: 380px;
  height: 480px;
  border-radius: 40px;
  padding: 8px;
  background: var(--glass-bg);
  border: 2px solid rgba(232, 87, 26, 0.4);
  animation: ${glowPulse} 4s infinite ease-in-out;
  overflow: hidden;

  @media (max-width: 1100px) {
    width: 300px;
    height: 380px;
  }
`;

const PortraitImg = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 32px;
  background-image: url('/assets/profile-utsav.png');
  background-size: cover;
  background-position: center top;
  background-color: var(--color-surface);
  filter: grayscale(8%) contrast(1.06);
  transition: filter 0.4s ease, transform 0.4s ease;

  &:hover {
    filter: grayscale(0%) contrast(1.12);
    transform: scale(1.03);
  }
`;

const RightCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 1100px) {
    align-items: center;
  }
`;

const AvailabilityBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  border: 1px solid var(--color-primary);
  padding: 0.6rem 1.4rem;
  border-radius: 999px;
  margin-bottom: 2rem;
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--color-primary);
  letter-spacing: 0.15em;
  background: rgba(232, 87, 26, 0.05);
  text-transform: uppercase;
`;

const Intro = styled(motion.span)`
  color: var(--color-primary);
  font-weight: 900;
  font-size: 1.2rem;
  letter-spacing: 0.2rem;
  margin-bottom: 0.5rem;
`;

const HeroTitle = styled(motion.h1)`
  font-size: clamp(3.5rem, 8vw, 6.5rem);
  font-weight: 950;
  line-height: 0.9;
  letter-spacing: -0.05em;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
  color: var(--color-text);
`;

const TypewriterWrap = styled(motion.div)`
  height: 3rem;
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--color-primary);
  display: flex;
  align-items: center;
`;

const Subtitle = styled(motion.p)`
  font-size: clamp(1rem, 1.5vw, 1.1rem);
  color: var(--color-text-muted);
  max-width: 520px;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  font-weight: 500;
`;

const SkillPills = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 3.5rem;

  @media (max-width: 1100px) {
    justify-content: center;
  }
`;

const SkillPill = styled.span`
  background: var(--glass-bg);
  border: 1px solid rgba(232, 87, 26, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-text);
  backdrop-filter: var(--glass-blur);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: center;

  @media (max-width: 1100px) {
    justify-content: center;
  }

  @media (max-width: 520px) {
    gap: 1rem;
  }
`;

const PrimaryCTA = styled.a`
  background: var(--color-primary);
  color: #ffffff;
  padding: 1.25rem 2.8rem;
  border-radius: 999px;
  font-weight: 900;
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 15px 30px rgba(232, 87, 26, 0.2);
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    background: var(--color-primary-light);
    transform: translateY(-3px);
    box-shadow: 0 20px 35px rgba(232, 87, 26, 0.35);
  }
`;

const SecondaryCTA = styled.a`
  border: 2px solid var(--color-border);
  padding: 1.2rem 2.6rem;
  border-radius: 999px;
  font-weight: 900;
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  color: var(--color-text);
  transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
    transform: translateY(-3px);
  }
`;

const ScrollIndicator = styled(motion.a)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.7rem;
  font-weight: 900;
  letter-spacing: 0.3rem;
  color: var(--color-primary);
  animation: ${bounce} 2s infinite ease-in-out;
  z-index: 2;

  @media (max-width: 768px) {
    display: none;
  }
`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const heroSkills = ['MERN Stack', 'React Native', 'Python / Django', 'TypeScript'];

export default function Hero() {
  return (
    <HeroSection id="home">
      <DotGrid />
      <AmbientGlow />

      <ContentGrid
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <PortraitWrapper
          animate={{ y: [0, -20, 0], rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PortraitFrame>
            <PortraitImg role="img" aria-label="Utsav Kumar portrait" />
          </PortraitFrame>
        </PortraitWrapper>

        <RightCol>
          <AvailabilityBadge variants={itemVariants}>
            <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>🟠</span>
            53+ PUBLIC REPOS · OPEN TO OPPORTUNITIES
          </AvailabilityBadge>

          <Intro variants={itemVariants}>I AM</Intro>

          <HeroTitle variants={itemVariants}>UTSAV KUMAR</HeroTitle>

          <TypewriterWrap variants={itemVariants}>
            <TypeAnimation
              sequence={[
                'Full-Stack MERN Developer',
                1500,
                'React Native & Expo Builder',
                1500,
                'Python & Django Engineer',
                1500,
                'Real-Time Systems Builder',
                1500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </TypewriterWrap>

          <Subtitle variants={itemVariants}>
            Crafting full-stack web applications, cross-platform Expo mobile
            apps, and real-time communication platforms with clean architecture.
          </Subtitle>

          <SkillPills variants={itemVariants}>
            {heroSkills.map((skill) => (
              <SkillPill key={skill}>{skill}</SkillPill>
            ))}
          </SkillPills>

          <ButtonGroup variants={itemVariants}>
            <PrimaryCTA href="#projects">
              VIEW PROJECTS
              <ArrowRight size={18} />
            </PrimaryCTA>
            <SecondaryCTA href="#contact">GET IN TOUCH</SecondaryCTA>
          </ButtonGroup>
        </RightCol>
      </ContentGrid>

      <ScrollIndicator
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span>SCROLL</span>
        <ChevronDown size={24} />
      </ScrollIndicator>
    </HeroSection>
  );
}
