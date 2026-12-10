import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink } from 'lucide-react';

const CertSection = styled.section`
  padding: 120px 0;
`;

const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 2rem;
`;

const Subtitle = styled.p`
  max-width: 600px;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 1.05rem;
  line-height: 1.65;
  margin-top: -0.75rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin: 5rem auto 0;
  max-width: 1200px;
  padding: 0 2rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion.div)`
  padding: 1.5rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: var(--color-primary);
  }
`;

const TopGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const IconBox = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(232, 87, 26, 0.1);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Issuer = styled.span`
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-primary);
`;

const CertTitle = styled.h3`
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.4;
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  gap: 0.5rem;
`;

const IssuedDate = styled.span`
  font-size: 0.8rem;
  color: var(--color-text-muted);
  font-weight: 600;
`;

const VerifyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-primary);
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: var(--color-primary-light);
    transform: translateX(2px);
  }
`;

const shippedRepos = [
  {
    stack: 'Next.js 15 · TS',
    title: 'Lost & Found India Platform',
    date: 'Live on Vercel',
    url: 'https://lost-and-found-xi-sable.vercel.app',
  },
  {
    stack: 'Node.js · Vanilla JS',
    title: 'Lumen Zero-Dependency Store',
    date: 'Live on Vercel',
    url: 'https://ecommerce-lumen.vercel.app',
  },
  {
    stack: 'JavaScript · Live',
    title: 'Real-Time Chat Application',
    date: 'Live on Vercel',
    url: 'https://real-time-chat-application-eight-xi.vercel.app',
  },
  {
    stack: 'React · Vite',
    title: 'StreamVibe Streaming Homepage',
    date: 'Live on Vercel',
    url: 'https://stream-vibe-ten-phi.vercel.app',
  },
  {
    stack: '3D Web · HTML',
    title: '3D E-Commerce Storefront',
    date: 'Live on Vercel',
    url: 'https://3d-ecommerce-jade.vercel.app',
  },
  {
    stack: 'React · Productivity',
    title: 'Production React To-Do List',
    date: 'Live on Vercel',
    url: 'https://to-do-list-vishuukj.vercel.app',
  },
  {
    stack: 'Java · Finance',
    title: 'Payroll Tax Calculator & Analyzer',
    date: 'GitHub Repo',
    url: 'https://github.com/vishuukj/payrol-tax-calculator',
  },
  {
    stack: 'Python · AI Agent',
    title: 'Coral Agent & Hackathon Builds',
    date: 'GitHub Repo',
    url: 'https://github.com/vishuukj/coral-agent',
  },
];

export default function Certifications() {
  return (
    <CertSection id="certifications">
      <HeaderWrap>
        <h2 className="section-title">Shipped &amp; Live</h2>
        <Subtitle>
          A quick directory of live Vercel deployments and public repositories
          from github.com/vishuukj.
        </Subtitle>
      </HeaderWrap>

      <Grid>
        {shippedRepos.map((item, idx) => (
          <Card
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
          >
            <TopGroup>
              <IconBox>
                <FolderGit2 size={24} />
              </IconBox>
              <Issuer>{item.stack}</Issuer>
              <CertTitle>{item.title}</CertTitle>
            </TopGroup>

            <BottomRow>
              <IssuedDate>{item.date}</IssuedDate>
              <VerifyLink
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open</span>
                <ExternalLink size={14} />
              </VerifyLink>
            </BottomRow>
          </Card>
        ))}
      </Grid>
    </CertSection>
  );
}
