import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Rocket, User } from 'lucide-react';

const AboutSection = styled.section`
  padding: 100px 2rem;
`;

const AboutGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }
`;

const LeftCol = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Eyebrow = styled.span`
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--color-primary);
`;

const Heading = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 950;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: var(--color-text);
`;

const BodyText = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  font-weight: 500;
  color: var(--color-text-muted);

  strong {
    color: var(--color-text);
    font-weight: 700;
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled(motion.div)`
  padding: 2rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: var(--color-primary);
  }
`;

const IconBox = styled.div`
  width: 48px;
  height: 48px;
  background: rgba(183, 65, 14, 0.1);
  border-radius: 14px;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--color-text);
`;

const CardDesc = styled.p`
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--color-text-muted);
`;

const pillars = [
  {
    icon: Target,
    title: 'Product Focus',
    desc: 'Shipping small, useful, production-ready products over vague claims.',
  },
  {
    icon: Lightbulb,
    title: 'Systems Thinking',
    desc: 'From predictive memory allocators to privacy-first multi-tenant architectures.',
  },
  {
    icon: Rocket,
    title: 'Full-Stack Velocity',
    desc: 'End-to-end execution across Next.js, React, Node.js, Prisma, and MongoDB.',
  },
  {
    icon: User,
    title: 'Building in Public',
    desc: 'Sharing open-source experiments, live Vercel apps, and continuous learnings.',
  },
];

export default function About() {
  return (
    <AboutSection id="about">
      <AboutGrid>
        <LeftCol
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <Eyebrow>Meet Vishal Kumar</Eyebrow>
          <Heading>Beyond the Lines of Code</Heading>
          <BodyText>
            Hey there! I&apos;m <strong>Vishal Kumar</strong> (
            <strong>@vishuukj</strong>), a technical founder and full-stack
            developer dedicated to{' '}
            <strong>building useful things and learning in public</strong>. Across
            20+ public repositories, I focus on turning real-world problems into
            clean, fast, deployed software.
          </BodyText>
          <BodyText>
            My work spans{' '}
            <strong>privacy-first civic platforms</strong>,{' '}
            <strong>real-time chat &amp; e-commerce applications</strong>, and{' '}
            <strong>predictive systems engineering</strong>. Whether architecting
            a Next.js 15 + Prisma platform or crafting a zero-dependency Node.js
            storefront, I value craftsmanship, clarity, and shipping real proof.
          </BodyText>
        </LeftCol>

        <CardsGrid>
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <FeatureCard
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <IconBox>
                  <Icon size={24} />
                </IconBox>
                <CardTitle>{pillar.title}</CardTitle>
                <CardDesc>{pillar.desc}</CardDesc>
              </FeatureCard>
            );
          })}
        </CardsGrid>
      </AboutGrid>
    </AboutSection>
  );
}
