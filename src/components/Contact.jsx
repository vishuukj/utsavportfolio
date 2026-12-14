import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, LoaderCircle } from 'lucide-react';

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const ContactSection = styled.section`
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

const LayoutGrid = styled.div`
  max-width: 1200px;
  margin: 5rem auto 0;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 5rem;

  @media (min-width: 992px) {
    grid-template-columns: 0.8fr 1.2fr;
    align-items: start;
  }
`;

const LeftInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const InfoLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-primary);
  letter-spacing: 0.2em;
  text-transform: uppercase;
`;

const InfoValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
  word-break: break-word;

  a {
    transition: color 0.25s ease;
    &:hover {
      color: var(--color-primary);
    }
  }
`;

const InfoSub = styled.span`
  font-size: 1rem;
  color: var(--color-text-muted);
`;

const SocialLinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-top: 0.25rem;
`;

const SocialTextLink = styled.a`
  font-size: 0.9rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: var(--color-text);
  padding-bottom: 0.25rem;
  border-bottom: 2px solid var(--color-border);
  transition: color 0.25s ease, border-color 0.25s ease;

  &:hover {
    color: var(--color-primary);
    border-color: var(--color-primary);
  }
`;

const FormCard = styled(motion.form)`
  padding: 3.5rem;
  border-radius: 32px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (max-width: 640px) {
    padding: 2rem 1.5rem;
  }
`;

const TwoColRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const Label = styled.label`
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-text-muted);
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 0.98rem;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &::placeholder {
    color: var(--color-text-muted);
    opacity: 0.7;
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(232, 87, 26, 0.15);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 160px;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 0.98rem;
  resize: vertical;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &::placeholder {
    color: var(--color-text-muted);
    opacity: 0.7;
  }

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(232, 87, 26, 0.15);
  }
`;

const SubmitBtn = styled.button`
  background: var(--color-primary);
  color: #ffffff;
  border: none;
  padding: 1.2rem 2.4rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  cursor: pointer;
  align-self: flex-start;
  box-shadow: 0 12px 28px rgba(232, 87, 26, 0.25);
  transition: background 0.25s ease, transform 0.25s ease;

  &:hover:not(:disabled) {
    background: var(--color-primary-light);
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .spinner {
    animation: ${spin} 1s linear infinite;
  }
`;

const StatusBanner = styled.div`
  padding: 1rem 1.25rem;
  border-radius: 12px;
  font-size: 0.92rem;
  font-weight: 600;
  background: rgba(34, 197, 94, 0.12);
  color: #4ade80;
  border: 1px solid rgba(34, 197, 94, 0.35);
`;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  return (
    <ContactSection id="contact">
      <HeaderWrap>
        <h2 className="section-title">Start a Conversation</h2>
        <Subtitle>
          Have a full-stack web app, mobile build, or developer role in mind?
          Reach out and let&apos;s build something impactful together.
        </Subtitle>
      </HeaderWrap>

      <LayoutGrid>
        <LeftInfo
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <InfoBlock>
            <InfoLabel>GitHub Handle</InfoLabel>
            <InfoValue>
              <a
                href="https://github.com/utsav-kumar7856891309"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/utsav-kumar7856891309
              </a>
            </InfoValue>
          </InfoBlock>

          <InfoBlock>
            <InfoLabel>Focus &amp; Availability</InfoLabel>
            <InfoValue>India</InfoValue>
            <InfoSub>Open to full-stack &amp; React Native roles</InfoSub>
          </InfoBlock>

          <InfoBlock>
            <InfoLabel>Quick Links</InfoLabel>
            <SocialLinksRow>
              <SocialTextLink
                href="https://github.com/utsav-kumar7856891309"
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB
              </SocialTextLink>
              <SocialTextLink
                href="https://github.com/utsav-kumar7856891309?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                REPOSITORIES
              </SocialTextLink>
              <SocialTextLink
                href="https://portfolio-n9w7.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                VERCEL PORTFOLIO
              </SocialTextLink>
            </SocialLinksRow>
          </InfoBlock>
        </LeftInfo>

        <FormCard
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <TwoColRow>
            <FieldGroup>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
              />
            </FieldGroup>
          </TwoColRow>

          <FieldGroup>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="What are we discussing?"
              value={formData.subject}
              onChange={handleChange}
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="message">Message</Label>
            <TextArea
              id="message"
              name="message"
              required
              placeholder="Tell me more about your project or inquiry..."
              value={formData.message}
              onChange={handleChange}
            />
          </FieldGroup>

          <SubmitBtn type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? (
              <>
                <span>TRANSMITTING...</span>
                <LoaderCircle size={20} className="spinner" />
              </>
            ) : (
              <>
                <span>SEND TRANSMISSION</span>
                <ArrowRight size={20} />
              </>
            )}
          </SubmitBtn>

          {status === 'success' && (
            <StatusBanner>
              Transmission Received. Utsav will be in touch shortly.
            </StatusBanner>
          )}
        </FormCard>
      </LayoutGrid>
    </ContactSection>
  );
}
