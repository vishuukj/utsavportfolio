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
    badge: 'Web Foundations',
    date: 'Nov 2024 – May 2025',
    title: 'Core Web, PHP & JavaScript Engineering',
    org: 'HTML5 · CSS3 · JavaScript · PHP · Group Projects',
    points: [
      'Built 20+ foundational web projects covering responsive layouts, voting systems, interactive DOM apps, and PHP backends.',
      'Shipped collaborative full-stack PHP project deployed live on Vercel (groupproject).',
      'Explored Python security fundamentals with brute-force simulation tooling.',
    ],
  },
  {
    badge: 'Backend & Real-Time',
    date: 'Oct 2025 – Nov 2025',
    title: 'Full-Stack MERN, PERN & Real-Time Systems',
    org: 'JWT Auth · PDF Converter · Talented-IQ · Streamify · Product Store',
    points: [
      'Deployed JWT Authentication & PDF Converter applications live on Vercel with Express backends.',
      'Engineered Streamify Video Calls, Talented-IQ interview platform, Songify (TypeScript), and Product Store with Neon PostgreSQL & Arcjet.',
      'Built X-Clone full-stack social platform with a dedicated backend API and mobile client.',
    ],
  },
  {
    badge: 'Mobile & Commerce',
    date: 'Dec 2025 – Jan 2026',
    title: 'React Native, Expo & Production Storefronts',
    org: 'Stores · Expo E-Commerce · RN Todo App · MERN Chat · File Sharing',
    points: [
      'Architected Stores — a complete e-commerce platform integrating Razorpay payments, Redis caching, Cloudinary uploads, and SendGrid/Nodemailer.',
      'Developed cross-platform Expo React Native mobile apps including Expo E-Commerce and RN Todo App powered by Convex & TypeScript.',
      'Built MERN Real-Time Chat App with Socket.io and a full-stack File Sharing web service.',
    ],
  },
  {
    badge: 'Python & Django',
    date: 'Feb 2026 – Nov 2026',
    title: 'Enterprise Hostel Management & Full-Stack Expansion',
    org: 'Hostal-Booking · Wissen · Portfolio (53 Public Repos)',
    points: [
      'Engineered Hostal-Booking in Python & Django featuring multi-app architecture: accounts, allocations, approvals, exchanges, finance, reports, notifications, and audit logs.',
      'Built Wissen with React & Vite and launched personal portfolio at portfolio-n9w7.vercel.app.',
      'Continuously shipping full-stack web, mobile, and Python platforms across 53 public GitHub repositories.',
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
