import styled from 'styled-components';
import { motion } from 'framer-motion';

const TechSection = styled.section`
  padding: 100px 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--color-primary);
  margin-bottom: 0.75rem;
`;

const Heading = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 950;
  letter-spacing: -0.03em;
  color: var(--color-text);
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled(motion.div)`
  padding: 2.5rem;
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: var(--color-primary);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--color-primary);
    flex-shrink: 0;
  }
`;

const IconsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 1.5rem;
`;

const TechItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  text-align: center;
  transition: transform 0.25s ease;

  i {
    font-size: 2.5rem;
    color: var(--color-text);
    transition: color 0.25s ease, transform 0.25s ease;
  }

  span {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--color-text-muted);
  }

  &:hover {
    transform: translateY(-4px);

    i {
      color: var(--color-primary);
    }

    span {
      color: var(--color-text);
    }
  }
`;

const categories = [
  {
    name: 'Languages',
    items: [
      { label: 'JavaScript', icon: 'devicon-javascript-plain' },
      { label: 'TypeScript', icon: 'devicon-typescript-plain' },
      { label: 'Python', icon: 'devicon-python-plain' },
      { label: 'PHP', icon: 'devicon-php-plain' },
    ],
  },
  {
    name: 'Frontend & Mobile',
    items: [
      { label: 'React', icon: 'devicon-react-original' },
      { label: 'React Native', icon: 'devicon-react-original' },
      { label: 'Tailwind CSS', icon: 'devicon-tailwindcss-original' },
      { label: 'Vite', icon: 'devicon-vitejs-plain' },
    ],
  },
  {
    name: 'Backend & Real-Time',
    items: [
      { label: 'Node.js', icon: 'devicon-nodejs-plain' },
      { label: 'Express', icon: 'devicon-express-original' },
      { label: 'Django', icon: 'devicon-django-plain' },
      { label: 'Socket.io', icon: 'devicon-socketio-original' },
    ],
  },
  {
    name: 'Databases & Caching',
    items: [
      { label: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { label: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { label: 'Redis', icon: 'devicon-redis-plain' },
      { label: 'SQLite', icon: 'devicon-sqlite-plain' },
    ],
  },
  {
    name: 'Tools & Deployment',
    items: [
      { label: 'Git', icon: 'devicon-git-plain' },
      { label: 'GitHub', icon: 'devicon-github-original' },
      { label: 'Vercel', icon: 'devicon-vercel-original' },
      { label: 'HTML5', icon: 'devicon-html5-plain' },
    ],
  },
];

export default function Technologies() {
  return (
    <TechSection id="technologies">
      <Header>
        <Eyebrow>My Technical Arsenal</Eyebrow>
        <Heading>Tech Stack &amp; Expertise</Heading>
      </Header>

      <CategoriesGrid>
        {categories.map((cat, idx) => (
          <CategoryCard
            key={cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
          >
            <CategoryTitle>{cat.name}</CategoryTitle>
            <IconsGrid>
              {cat.items.map((tech) => (
                <TechItem key={tech.label}>
                  <i className={tech.icon} aria-hidden="true" />
                  <span>{tech.label}</span>
                </TechItem>
              ))}
            </IconsGrid>
          </CategoryCard>
        ))}
      </CategoriesGrid>
    </TechSection>
  );
}
