import styled from 'styled-components';
import { motion } from 'framer-motion';
import { GitBranch, Smartphone, Radio, ShieldCheck } from 'lucide-react';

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

const engineeringHighlights = [
  {
    icon: GitBranch,
    stat: '53 Public Repositories',
    title: 'Consistent Open-Source Builder',
    desc: 'Built and published 53 repositories spanning JavaScript, TypeScript, Python, PHP, and React Native — progressing from core web foundations to multi-service production apps.',
  },
  {
    icon: Radio,
    stat: 'Socket.io · Video · Streaming',
    title: 'Real-Time Web & Media Systems',
    desc: 'Engineered instant chat apps, live video calling platforms (Streamify), audio streaming (Songify), and social feeds (X-Clone) with low-latency event architectures.',
  },
  {
    icon: Smartphone,
    stat: 'React Native · Expo · Convex',
    title: 'Cross-Platform Mobile Apps',
    desc: 'Created mobile e-commerce storefronts (Expo E-Commerce), X-Clone mobile clients, and real-time productivity apps (RN Todo) with TypeScript and Expo Router.',
  },
  {
    icon: ShieldCheck,
    stat: 'Razorpay · Redis · Arcjet · Django',
    title: 'Production Payments & Security',
    desc: 'Integrated Razorpay checkout, Cloudinary uploads, Redis caching, SendGrid mailers, JWT auth, Helmet/Arcjet rate limiting, and Django audit-logged workflows.',
  },
];

export default function Community() {
  return (
    <CommunitySection id="community">
      <div className="container">
        <HeaderWrap>
          <SectionHeading>Engineering Highlights</SectionHeading>
          <Bar />
        </HeaderWrap>

        <HighlightsGrid>
          {engineeringHighlights.map((item, idx) => {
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
