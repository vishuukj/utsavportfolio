import styled from 'styled-components';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import {
  Github,
  ArrowUpRight,
  Building2,
  ShoppingBag,
  MessageCircle,
  Video,
  Music,
  Smartphone,
  Share2,
  FileText,
} from 'lucide-react';

const ProjectsSection = styled.section`
  padding: 120px 0;
`;

const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 2rem;
`;

const Subtitle = styled.p`
  max-width: 640px;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 1.05rem;
  line-height: 1.65;
  margin-top: -0.75rem;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  margin: 5rem auto 0;
  max-width: 1200px;
  padding: 0 2rem;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion.article)`
  border-radius: 32px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: border-color 0.35s ease;

  &:hover {
    border-color: var(--color-primary);
  }
`;

const VisualBanner = styled.a`
  position: relative;
  height: 220px;
  overflow: hidden;
  background: ${({ $gradient }) => $gradient};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.75rem 2rem;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      circle at 2px 2px,
      rgba(255, 255, 255, 0.08) 1px,
      transparent 0
    );
    background-size: 24px 24px;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 55%, var(--color-bg) 100%);
    pointer-events: none;
  }
`;

const BannerTop = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const BannerIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(232, 87, 26, 0.18);
  border: 1px solid rgba(232, 87, 26, 0.45);
  color: #ff7d45;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s ease, background 0.35s ease;

  ${Card}:hover & {
    transform: scale(1.08) rotate(-4deg);
    background: var(--color-primary);
    color: #ffffff;
  }
`;

const BannerBadge = styled.span`
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(8px);
`;

const BannerMetric = styled.div`
  position: relative;
  z-index: 2;
  font-size: 0.85rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: 0.04em;
`;

const CardContent = styled.div`
  padding: 2.25rem 2.5rem 2.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--color-text);
  margin-bottom: 1rem;
  line-height: 1.25;

  a {
    transition: color 0.25s ease;
    &:hover {
      color: var(--color-primary);
    }
  }
`;

const ProjectDesc = styled.p`
  font-size: 0.96rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin-bottom: 1.75rem;
  flex: 1;
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-bottom: 2rem;
`;

const Tag = styled.span`
  padding: 0.4rem 0.95rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-primary);
  background: rgba(232, 87, 26, 0.08);
  border: 1px solid rgba(232, 87, 26, 0.3);
`;

const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.5rem;
`;

const RepoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-muted);
  transition: color 0.25s ease;

  &:hover {
    color: var(--color-text);
  }
`;

const LaunchLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-primary);
  padding-bottom: 0.25rem;
  border-bottom: 2px solid var(--color-primary);
  transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    color: var(--color-primary-light);
    border-color: var(--color-primary-light);
    transform: translateY(-2px);
  }
`;

const projects = [
  {
    title: 'Hostal Booking & Management',
    badge: 'Python · Django',
    metric: 'Allocations · Approvals · Finance · Audit Logs',
    gradient: 'linear-gradient(135deg, #2b1810 0%, #4d1f0d 50%, #1d1d22 100%)',
    icon: Building2,
    desc: 'Comprehensive Django hostel management platform covering student accounts, room allocations, approvals, room exchanges, finance tracking, notifications, and audit reports.',
    tags: ['Python', 'Django', 'SQLite', 'Full-Stack'],
    repo: 'https://github.com/utsav-kumar7856891309/hostal-booking',
    demo: null,
  },
  {
    title: 'Stores E-Commerce Platform',
    badge: 'MERN · Razorpay',
    metric: 'Redis · Cloudinary · SendGrid · JWT Auth',
    gradient: 'linear-gradient(135deg, #1f1b24 0%, #3d1c12 55%, #18181b 100%)',
    icon: ShoppingBag,
    desc: 'Full-stack e-commerce platform built with Express, MongoDB, Redis caching, Cloudinary media uploads, Razorpay checkout, and automated SendGrid/Nodemailer notifications.',
    tags: ['Node.js', 'MongoDB', 'Redis', 'Razorpay'],
    repo: 'https://github.com/utsav-kumar7856891309/stores',
    demo: null,
  },
  {
    title: 'MERN Real-Time Chat App',
    badge: 'Socket.io · Live',
    metric: 'Instant Messaging · JWT · MongoDB',
    gradient: 'linear-gradient(135deg, #182026 0%, #422014 50%, #1a1a1d 100%)',
    icon: MessageCircle,
    desc: 'Full-stack real-time chat application engineered with MongoDB, Express, React, Node.js, Socket.io, bcryptjs, and JWT cookie-based authentication.',
    tags: ['React', 'Socket.io', 'Express', 'MongoDB'],
    repo: 'https://github.com/utsav-kumar7856891309/mern-chat-app',
    demo: null,
  },
  {
    title: 'Streamify Video Calls',
    badge: 'Real-Time Video',
    metric: 'Full-Stack Video Calling · ★ 1 Star',
    gradient: 'linear-gradient(135deg, #22161b 0%, #4a1f10 50%, #19191d 100%)',
    icon: Video,
    desc: 'Real-time video calling and communication web application featuring dedicated backend signaling and a responsive React frontend.',
    tags: ['JavaScript', 'Node.js', 'Real-Time Video'],
    repo: 'https://github.com/utsav-kumar7856891309/streamify-video-calls',
    demo: null,
  },
  {
    title: 'Songify Music Platform',
    badge: 'TypeScript · ★ 1',
    metric: 'Type-Safe Full-Stack Streaming',
    gradient: 'linear-gradient(135deg, #1c1926 0%, #462112 50%, #18181c 100%)',
    icon: Music,
    desc: 'Full-stack music streaming web application built with TypeScript across both frontend and backend for audio discovery and playback.',
    tags: ['TypeScript', 'React', 'Node.js'],
    repo: 'https://github.com/utsav-kumar7856891309/songify',
    demo: null,
  },
  {
    title: 'X-Clone Social Platform',
    badge: 'Live on Vercel',
    metric: 'Backend API + Mobile Client',
    gradient: 'linear-gradient(135deg, #19221f 0%, #402011 50%, #181a1d 100%)',
    icon: Share2,
    desc: 'Full-stack X (Twitter) clone combining a custom Node.js backend service with a mobile frontend experience, deployed live on Vercel.',
    tags: ['JavaScript', 'Mobile', 'Backend API'],
    repo: 'https://github.com/utsav-kumar7856891309/X-CLONE',
    demo: 'https://x-clone-beryl-three.vercel.app',
  },
  {
    title: 'RN Todo & Expo E-Commerce',
    badge: 'React Native · Expo',
    metric: 'Expo Router · Convex · TypeScript',
    gradient: 'linear-gradient(135deg, #241914 0%, #381b10 50%, #16181c 100%)',
    icon: Smartphone,
    desc: 'Cross-platform mobile apps built with React Native, Expo Router, TypeScript, Reanimated, and Convex real-time sync.',
    tags: ['React Native', 'Expo', 'Convex', 'TypeScript'],
    repo: 'https://github.com/utsav-kumar7856891309/rn-todo-app',
    demo: null,
  },
  {
    title: 'PDF Converter Web App',
    badge: 'Live on Vercel',
    metric: 'Full-Stack Document Utility',
    gradient: 'linear-gradient(135deg, #1b1e24 0%, #3f1d11 50%, #18181b 100%)',
    icon: FileText,
    desc: 'Full-stack PDF conversion web application with dedicated backend processing and a clean frontend interface deployed on Vercel.',
    tags: ['JavaScript', 'Node.js', 'Vercel'],
    repo: 'https://github.com/utsav-kumar7856891309/pdf-converter',
    demo: 'https://pdf-converter-eight-ecru.vercel.app',
  },
];

export default function Projects() {
  return (
    <ProjectsSection id="projects">
      <HeaderWrap>
        <h2 className="section-title">Selected Works</h2>
        <Subtitle>
          Featured projects from github.com/utsav-kumar7856891309 — spanning
          MERN &amp; Django web platforms, React Native mobile apps, and
          real-time systems.
        </Subtitle>
      </HeaderWrap>

      <ProjectsGrid>
        {projects.map((project, idx) => {
          const Icon = project.icon;
          const primaryUrl = project.demo || project.repo;
          return (
            <Tilt
              key={project.title}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              scale={1.02}
              transitionSpeed={1500}
              gyroscope={true}
              style={{ height: '100%' }}
            >
              <Card
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
              >
                <VisualBanner
                  $gradient={project.gradient}
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                >
                  <BannerTop>
                    <BannerIcon>
                      <Icon size={24} />
                    </BannerIcon>
                    <BannerBadge>{project.badge}</BannerBadge>
                  </BannerTop>
                  <BannerMetric>{project.metric}</BannerMetric>
                </VisualBanner>

                <CardContent>
                  <ProjectTitle>
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                    </a>
                  </ProjectTitle>
                  <ProjectDesc>{project.desc}</ProjectDesc>

                  <TagsRow>
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </TagsRow>

                  <ActionsRow>
                    <RepoLink
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={18} />
                      <span>Repository</span>
                    </RepoLink>

                    <LaunchLink
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{project.demo ? 'LAUNCH APP' : 'VIEW CODE'}</span>
                      <ArrowUpRight size={16} />
                    </LaunchLink>
                  </ActionsRow>
                </CardContent>
              </Card>
            </Tilt>
          );
        })}
      </ProjectsGrid>
    </ProjectsSection>
  );
}
