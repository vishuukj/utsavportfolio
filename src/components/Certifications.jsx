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
    stack: 'React · Tailwind',
    title: 'Personal Portfolio (Vercel)',
    date: 'Live on Vercel',
    url: 'https://portfolio-n9w7.vercel.app',
  },
  {
    stack: 'Full-Stack · Mobile',
    title: 'X-Clone Social Platform',
    date: 'Live on Vercel',
    url: 'https://x-clone-beryl-three.vercel.app',
  },
  {
    stack: 'Node.js · Express',
    title: 'PDF Converter Web App',
    date: 'Live on Vercel',
    url: 'https://pdf-converter-eight-ecru.vercel.app',
  },
  {
    stack: 'MERN · Security',
    title: 'JWT Authentication App',
    date: 'Live on Vercel',
    url: 'https://jwt-auth-app-omega.vercel.app',
  },
  {
    stack: 'PHP · Collaborative',
    title: 'Full-Stack Group Project',
    date: 'Live on Vercel',
    url: 'https://groupproject-five.vercel.app',
  },
  {
    stack: 'PERN · Neon · Arcjet',
    title: 'Product Store Platform',
    date: 'GitHub Repo (★ 1)',
    url: 'https://github.com/utsav-kumar7856891309/product-store',
  },
  {
    stack: 'Full-Stack · Assessment',
    title: 'Talented-IQ Interview App',
    date: 'GitHub Repo (★ 1)',
    url: 'https://github.com/utsav-kumar7856891309/talented-IQ',
  },
  {
    stack: 'Expo · React Native',
    title: 'Expo E-Commerce Mobile App',
    date: 'GitHub Repo',
    url: 'https://github.com/utsav-kumar7856891309/expo-ecommerce',
  },
];

export default function Certifications() {
  return (
    <CertSection id="certifications">
      <HeaderWrap>
        <h2 className="section-title">Shipped &amp; Live</h2>
        <Subtitle>
          A quick directory of live Vercel deployments and public repositories
          from github.com/utsav-kumar7856891309.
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
