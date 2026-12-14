import styled from 'styled-components';

const FooterBar = styled.footer`
  padding: 2rem 0;
  text-align: center;
  background: var(--color-surface);
  border-top: 1px solid var(--glass-border);
  font-size: 0.9rem;
  color: var(--color-text-muted);

  span {
    color: var(--color-accent);
    font-weight: 600;
  }
`;

export default function Footer() {
  return (
    <FooterBar>
      <div className="container">
        Built with React &amp; Framer Motion by <span>Utsav Kumar</span> (@utsav-kumar7856891309) © 2026
      </div>
    </FooterBar>
  );
}
