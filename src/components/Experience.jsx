import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

const dotPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(232, 87, 26, 0.7);
  }
  70% {
    box-shadow: 0 0 0 14px rgba(232, 87, 26, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(232, 87, 26, 0);
  }
`;

const ExperienceSection = styled.section`
  padding: 140px 0;
`;

const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 5rem;
`;

const Underline = styled(motion.div)`
  width: 80px;
  height: 4px;
  background: var(--color-primary);
  border-radius: 999px;
  margin-top: -1rem;
`;

const TimelineContainer = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--color-primary);
    opacity: 0.15;
    transform: translateX(-50%);

    @media (max-width: 768px) {
      left: 31px;
      transform: none;
    }
  }
`;

const TimelineRow = styled.div`
  position: relative;
  display: flex;
  justify-content: ${({ $isRight }) => ($isRight ? 'flex-end' : 'flex-start')};
  margin-bottom: 4rem;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding-left: 52px;
  }
`;

const TimelineDot = styled.div`
  position: absolute;
  left: 50%;
  top: 2rem;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${({ $pulsing }) =>
    $pulsing ? 'var(--color-primary)' : 'var(--color-bg)'};
  border: 4px solid var(--color-primary);
  transform: translateX(-50%);
  z-index: 2;
  animation: ${({ $pulsing }) => ($pulsing ? dotPulse : 'none')} 2s infinite;

  @media (max-width: 768px) {
    left: 32px;
  }
`;

const Connector = styled.div`
  position: absolute;
  top: calc(2rem + 9px);
  width: 40px;
  height: 2px;
  background: var(--color-primary);
  opacity: 0.35;
  ${({ $isRight }) => ($isRight ? 'left: calc(50% + 10px);' : 'right: calc(50% + 10px);')}

  @media (max-width: 768px) {
    left: 42px;
    right: auto;
    width: 24px;
  }
`;

const Card = styled(motion.div)`
  width: 44%;
  padding: 2.5rem;
  border-radius: 20px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-primary);
  box-shadow: var(--glass-shadow);
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--color-primary);
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1.75rem;
  }
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const Badge = styled.span`
  background: rgba(232, 87, 26, 0.12);
  color: var(--color-primary);
  border: 1px solid rgba(232, 87, 26, 0.3);
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const DateText = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-text-muted);
`;

const RoleTitle = styled.h3`
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 0.35rem;
`;

const OrgName = styled.h4`
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 1.25rem;
  letter-spacing: 0.03em;
`;

const PointsList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const PointItem = styled.li`
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  padding-left: 1.1rem;
  position: relative;

  &::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: var(--color-primary);
    font-weight: 700;
  }
`;

const timelineItems = [
  {
    badge: 'Systems & AI',
    date: 'Apr 2026 – May 2026',
    title: 'Systems, AI Agents & Hackathon Builds',
    org: 'Smart Memory Allocator · Coral Agent · PDF Editor',
    points: [
      'Engineered a predictive Smart Memory Allocation System in JavaScript that analyzes workload patterns to reduce fragmentation and pre-allocate memory.',
      'Built a browser-based PDF Editor using PDF.js and pdf-lib for layout-preserving text editing and annotations.',
      'Explored Python AI agents and chatbot prototypes including Coral Agent, History Oracle, and hackathon sprints.',
    ],
  },
  {
    badge: 'Full-Stack MERN',
    date: 'Jul 2026 – Oct 2026',
    title: 'MERN Stack & Core Software Engineering',
    org: 'FSD MERN · Task Manager · Payroll Tax Calculator',
    points: [
      'Built full-stack MERN applications, task managers, and a production-ready React To-Do app with priorities, sorting, and progress tracking.',
      'Developed a Java-based Payroll Tax Calculator for automated tax calculation and financial analysis.',
      'Focused on clean state management, modular APIs, and responsive user interfaces.',
    ],
  },
  {
    badge: 'Flagship Platforms',
    date: 'Nov 2026',
    title: 'Multi-Tenant & E-Commerce Architectures',
    org: 'Lost & Found India · Lumen Store · 3D E-Commerce',
    points: [
      'Architected Lost & Found India — a privacy-first, multi-tenant Next.js 15 + TypeScript + Prisma + MongoDB platform serving all 36 states & UTs with RBAC, NextAuth v5, Zod, rate limiting, and audit logs.',
      'Built Lumen, a zero-dependency full-stack Node.js e-commerce platform with live search, dark mode, cart, coupons, and an Admin CRUD panel.',
      'Launched interactive 3D E-Commerce storefront prototypes deployed live on Vercel.',
    ],
  },
  {
    badge: 'Building in Public',
    date: 'Dec 2026 – Present',
    title: 'Technical Founder & Real-Time Web Builder',
    org: 'github.com/vishuukj · 20 Public Repositories',
    points: [
      'Shipped a Real-Time Chat Application and StreamVibe responsive streaming interface deployed on Vercel.',
      'Continuously building useful open-source products in public with 70+ GitHub contributions and live production demos.',
      'Guided by a simple philosophy: small, useful work over vague claims.',
    ],
    pulsing: true,
  },
];

export default function Experience() {
  return (
    <ExperienceSection id="experience">
      <HeaderWrap>
        <h2 className="section-title">Engineering Journey</h2>
        <Underline
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
      </HeaderWrap>

      <TimelineContainer>
        {timelineItems.map((item, index) => {
          const isRight = index % 2 === 1;
          return (
            <TimelineRow key={item.title + item.date} $isRight={isRight}>
              <TimelineDot $pulsing={item.pulsing} />
              <Connector $isRight={isRight} />

              <Card
                initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                <MetaRow>
                  <Badge>{item.badge}</Badge>
                  <DateText>{item.date}</DateText>
                </MetaRow>

                <RoleTitle>{item.title}</RoleTitle>
                <OrgName>{item.org}</OrgName>

                <PointsList>
                  {item.points.map((pt) => (
                    <PointItem key={pt}>{pt}</PointItem>
                  ))}
                </PointsList>
              </Card>
            </TimelineRow>
          );
        })}
      </TimelineContainer>
    </ExperienceSection>
  );
}
