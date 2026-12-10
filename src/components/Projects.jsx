import styled from 'styled-components';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import {
  Github,
  ArrowUpRight,
  Shield,
  ShoppingBag,
  MessageCircle,
  Cpu,
  Play,
  FileText,
  Box,
  CheckSquare,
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
  max-width: 620px;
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
    title: 'Lost & Found India',
    badge: 'Flagship Platform',
    metric: '36 States & UTs · Multi-Tenant · DPDP-Aligned',
    gradient: 'linear-gradient(135deg, #2b1810 0%, #4d1f0d 50%, #1d1d22 100%)',
    icon: Shield,
    desc: 'Privacy-first, multi-tenant Lost & Found platform connecting citizens, campuses, and transit hubs across India with hidden ownership clues, RBAC, rate limiting, and audit logs.',
    tags: ['Next.js 15', 'TypeScript', 'Prisma', 'MongoDB'],
    repo: 'https://github.com/vishuukj/lost-and-found-',
    demo: 'https://lost-and-found-xi-sable.vercel.app',
  },
  {
    title: 'Lumen E-Commerce',
    badge: 'Full-Stack Store',
    metric: 'Zero-Dependency · Storefront + Admin CRUD',
    gradient: 'linear-gradient(135deg, #1f1b24 0%, #3d1c12 55%, #18181b 100%)',
    icon: ShoppingBag,
    desc: 'Modern, zero-dependency full-stack e-commerce web app built with Node.js and vanilla JS featuring live search, filters, dark mode, wishlist, coupons, 3-step checkout, and Admin panel.',
    tags: ['Node.js', 'JavaScript', 'Full-Stack'],
    repo: 'https://github.com/vishuukj/ecommerce-lumen-',
    demo: 'https://ecommerce-lumen.vercel.app',
  },
  {
    title: 'Real-Time Chat Application',
    badge: 'Live Messaging',
    metric: 'Instant Delivery · Real-Time Rooms',
    gradient: 'linear-gradient(135deg, #182026 0%, #422014 50%, #1a1a1d 100%)',
    icon: MessageCircle,
    desc: 'Real-time messaging web application built in JavaScript allowing users to communicate instantaneously with live updates and a clean, responsive chat interface.',
    tags: ['JavaScript', 'Real-Time', 'Web App'],
    repo: 'https://github.com/vishuukj/real-time-chat-application',
    demo: 'https://real-time-chat-application-eight-xi.vercel.app',
  },
  {
    title: 'StreamVibe',
    badge: 'Streaming UI',
    metric: 'React + Vite · Reusable Architecture',
    gradient: 'linear-gradient(135deg, #22161b 0%, #4a1f10 50%, #19191d 100%)',
    icon: Play,
    desc: 'Responsive streaming platform homepage engineered with React, Vite, JSX, reusable modular components, and clean prop-driven UI architecture.',
    tags: ['React', 'Vite', 'Responsive UI'],
    repo: 'https://github.com/vishuukj/stream-vibe',
    demo: 'https://stream-vibe-ten-phi.vercel.app',
  },
  {
    title: '3D E-Commerce Storefront',
    badge: 'Interactive 3D',
    metric: '3D Product Showcase · Live on Vercel',
    gradient: 'linear-gradient(135deg, #1c1926 0%, #462112 50%, #18181c 100%)',
    icon: Box,
    desc: 'Interactive 3D e-commerce web storefront built to deliver immersive product exploration and modern shopping UX directly in the browser.',
    tags: ['3D Web', 'HTML5', 'Interactive UI'],
    repo: 'https://github.com/vishuukj/3d-ecommerce-',
    demo: 'https://3d-ecommerce-jade.vercel.app',
  },
  {
    title: 'Production React To-Do List',
    badge: 'Productivity App',
    metric: 'Priorities · Due Dates · Progress Tracking',
    gradient: 'linear-gradient(135deg, #19221f 0%, #402011 50%, #181a1d 100%)',
    icon: CheckSquare,
    desc: 'Production-ready React task manager with priorities, due dates, smart filtering, sorting, and live completion progress tracking.',
    tags: ['React', 'JavaScript', 'State Management'],
    repo: 'https://github.com/vishuukj/To-Do-List',
    demo: 'https://to-do-list-vishuukj.vercel.app',
  },
  {
    title: 'Smart Memory Allocation System',
    badge: 'Systems Engineering',
    metric: 'Predictive Pre-Allocation · ★ 1 Star',
    gradient: 'linear-gradient(135deg, #241914 0%, #381b10 50%, #16181c 100%)',
    icon: Cpu,
    desc: 'Predicts memory usage patterns by analyzing past behavior to pre-allocate memory, reduce fragmentation, and dynamically adapt to workloads for faster execution.',
    tags: ['JavaScript', 'Systems', 'Optimization'],
    repo: 'https://github.com/vishuukj/smart-memory-allocation-system',
    demo: null,
  },
  {
    title: 'Web PDF Editor',
    badge: 'Document Tool',
    metric: 'Layout-Preserving · PDF.js + pdf-lib',
    gradient: 'linear-gradient(135deg, #1b1e24 0%, #3f1d11 50%, #18181b 100%)',
    icon: FileText,
    desc: 'Browser-based PDF editor that lets users upload, view, edit text, annotate, and save PDF documents while preserving original formatting.',
    tags: ['PDF.js', 'pdf-lib', 'JavaScript'],
    repo: 'https://github.com/vishuukj/pdfeditor',
    demo: null,
  },
];

export default function Projects() {
  return (
    <ProjectsSection id="projects">
      <HeaderWrap>
        <h2 className="section-title">Selected Works</h2>
        <Subtitle>
          Products and proof from github.com/vishuukj — spanning privacy-first
          platforms, real-time web apps, and systems tooling.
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
