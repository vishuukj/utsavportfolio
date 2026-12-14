import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Github, Globe, CodeXml, Shield, ExternalLink } from 'lucide-react';

const PlatformsSection = styled.section`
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
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 2rem;
  max-width: 1100px;
  margin: 4.5rem auto 0;
  padding: 0 2rem;
`;

const IconCircle = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(232, 87, 26, 0.1);
  border: 1px solid rgba(232, 87, 26, 0.25);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease;
`;

const PlatformCard = styled(motion.a)`
  padding: 3rem 2rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    border-color: var(--color-primary);

    ${IconCircle} {
      background: var(--color-primary);
      color: #faf9f6;
      transform: scale(1.08);
    }
  }
`;

const PlatformName = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 1rem;
`;

const TrackLink = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
`;

const platforms = [
  {
    name: 'GitHub Profile',
    label: '@utsav-kumar7856891309',
    icon: Github,
    url: 'https://github.com/utsav-kumar7856891309',
  },
  {
    name: 'All Repositories',
    label: '53 Public Repos',
    icon: CodeXml,
    url: 'https://github.com/utsav-kumar7856891309?tab=repositories',
  },
  {
    name: 'X-Clone Live',
    label: 'Vercel App',
    icon: Globe,
    url: 'https://x-clone-beryl-three.vercel.app',
  },
  {
    name: 'JWT Auth Live',
    label: 'Vercel App',
    icon: Shield,
    url: 'https://jwt-auth-app-omega.vercel.app',
  },
];

export default function Platforms() {
  return (
    <PlatformsSection id="platforms">
      <HeaderWrap>
        <h2 className="section-title">Developer Links</h2>
        <Subtitle>
          Explore my open-source repositories, full-stack builds, and live
          Vercel deployments.
        </Subtitle>
      </HeaderWrap>

      <Grid>
        {platforms.map((platform, idx) => {
          const Icon = platform.icon;
          return (
            <PlatformCard
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <IconCircle>
                <Icon size={28} />
              </IconCircle>
              <PlatformName>{platform.name}</PlatformName>
              <TrackLink>
                <span>{platform.label}</span>
                <ExternalLink size={12} />
              </TrackLink>
            </PlatformCard>
          );
        })}
      </Grid>
    </PlatformsSection>
  );
}
