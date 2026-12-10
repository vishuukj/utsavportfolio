import styled from 'styled-components';
import { motion } from 'framer-motion';
import { GitBranch, Globe, Cpu, ShieldCheck } from 'lucide-react';

const CommunitySection = styled.section`
  padding: 100px 0;
`;

const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 4.5rem;
  text-align: center;
`;

const SectionHeading = styled.h2`
  font-size: 2.5rem;
  font-weight: 850;
  color: var(--color-text);
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
`;

const Bar = styled.div`
  width: 80px;
  height: 4px;
  background: var(--color-primary);
  border-radius: 999px;
`;

const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const HighlightCard = styled(motion.div)`
  padding: 2.5rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: var(--color-primary);
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const IconBox = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(232, 87, 26, 0.12);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatPill = styled.span`
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-primary);
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(232, 87, 26, 0.3);
  background: rgba(232, 87, 26, 0.06);
`;

const EntryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.3;
`;

const EntryDesc = styled.p`
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.7;
`;

const openSourceHighlights = [
  {
    icon: GitBranch,
    stat: '20 Public Repos · 70+ Contributions',
    title: 'Building in Public on GitHub',
    desc: 'Consistently shipping open-source repositories across JavaScript, TypeScript, Python, and Java — focusing on practical tools, full-stack web apps, and reproducible codebases.',
  },
  {
    icon: Globe,
    stat: '6+ Live Vercel Deployments',
    title: 'Production-Ready Live Demos',
    desc: 'From Lost & Found India and Lumen E-Commerce to Real-Time Chat, StreamVibe, 3D E-Commerce, and To-Do List — projects are shipped live so anyone can test them instantly.',
  },
  {
    icon: ShieldCheck,
    stat: 'DPDP-Aligned · RBAC · Audit Logs',
    title: 'Privacy-First Civic Architecture',
    desc: 'Designed multi-tenant civic software with hidden ownership verification clues, role-based access control, rate limiting, and schema validation using Zod and NextAuth v5.',
  },
  {
    icon: Cpu,
    stat: 'Systems · AI Agents · Hackathons',
    title: 'Experimental Engineering & Agents',
    desc: 'Exploring predictive memory allocation algorithms, browser-native PDF editing with PDF.js & pdf-lib, and Python-powered AI agents and chatbots.',
  },
];

export default function Community() {
  return (
    <CommunitySection id="community">
      <div className="container">
        <HeaderWrap>
          <SectionHeading>Building in Public</SectionHeading>
          <Bar />
        </HeaderWrap>

        <HighlightsGrid>
          {openSourceHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <HighlightCard
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <TopRow>
                  <IconBox>
                    <Icon size={24} />
                  </IconBox>
                  <StatPill>{item.stat}</StatPill>
                </TopRow>
                <EntryTitle>{item.title}</EntryTitle>
                <EntryDesc>{item.desc}</EntryDesc>
              </HighlightCard>
            );
          })}
        </HighlightsGrid>
      </div>
    </CommunitySection>
  );
}
