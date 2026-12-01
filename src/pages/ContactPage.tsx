import { useState } from 'react';
import { profile } from '../data/profile';
import { Copy, Check, ArrowUpRight, MapPin, Mail } from '../components/Icons';
import { useSound } from '../components/Audio';
import { SplitFloatText } from '../components/SplitFloatText';
import { ScrollBlueRibbon } from '../components/ScrollBlueRibbon';
import { MovingAppIcons } from '../components/MovingAppIcons';

export function ContactPage() {
  const { playChime, playTick } = useSound();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.contact.email);
    playChime(6);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const intentOptions = [
    {
      title: 'Fine Art Commission & Paintings',
      desc: 'Original canvas, portraits, watercolor, acrylic or commissioned series.',
      subject: 'Inquiry: Fine Art Painting Commission',
      body: 'Hi Sneha,\n\nI am reaching out regarding a fine art painting project / commission.\n\nProject Overview:\nDimensions / Medium:\nTimeline:\n\nLooking forward to speaking with you.',
    },
    {
      title: 'Dance Choreography & Stage Direction',
      desc: 'Classical, semi-classical, folk or contemporary routine and stage choreography.',
      subject: 'Inquiry: Dance Choreography & Stage Routine',
      body: 'Hi Sneha,\n\nI would love to discuss a choreography or stage direction opportunity.\n\nEvent / Concept:\nTimeline / Location:\n\nBest regards,',
    },
    {
      title: 'Classroom Mentorship & Pedagogy',
      desc: 'Interactive workshops, student mentorship, creative arts training and speaking.',
      subject: 'Inquiry: Student Mentorship & Creative Workshops',
      body: 'Hi Sneha,\n\nWe are interested in inviting you for student mentorship / workshop speaking.\n\nInstitution / Organization:\nSession Focus:\n\nThank you,',
    },
    {
      title: 'Tactile Craft & Thematic Decor',
      desc: 'Clay modeling, exhibition booths, thematic institutional displays and handmade crafts.',
      subject: 'Inquiry: Clay Craft & Thematic Exhibition Decor',
      body: 'Hi Sneha,\n\nI am contacting you regarding a creative craft / thematic decor project.\n\nProject Scope:\nTimeline:\n\nRegards,',
    },
    {
      title: 'Digital Content & Storytelling',
      desc: 'Reels, video storytelling, scripting, podcast voice presentation and short-form direction.',
      subject: 'Inquiry: Digital Storytelling & Video Collaboration',
      body: 'Hi Sneha,\n\nI enjoyed your creative reel and would like to collaborate on short-form digital storytelling.\n\nCampaign / Focus:\nTimeline:\n\nCheers,',
    },
    {
      title: 'Scholastic & General Inquiries',
      desc: 'Discussions bridging analytical commerce, design thinking and creative pursuits.',
      subject: 'Inquiry: General & Professional Collaboration',
      body: 'Hi Sneha,\n\nI am reaching out regarding a general professional inquiry.\n\nMessage:\n\nBest,',
    },
  ];

  const openMailIntent = (subject: string, body: string) => {
    playChime(4);
    const mailto = `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  const openGmailWeb = () => {
    playChime(3);
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.contact.email)}&su=${encodeURIComponent('Creative Collaboration Inquiry — Sneha Tripathi')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openOutlookWeb = () => {
    playChime(3);
    const url = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(profile.contact.email)}&subject=${encodeURIComponent('Creative Collaboration Inquiry — Sneha Tripathi')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-content" style={{ paddingTop: 'calc(var(--base-padding-y) * 2 + 3.2em)' }}>
      {/* ====================================================================
          1. LUSION CONTACT HERO
          ==================================================================== */}
      <section className="lusion-container" style={{ position: 'relative', overflow: 'clip', paddingBottom: 'calc(var(--base-padding-y) * 2)' }}>
        <ScrollBlueRibbon variant="reel" />

        <div className="lusion-grid" style={{ position: 'relative', zIndex: 2, rowGap: '2.5rem' }}>
          <div className="lusion-col-4 lusion-side-dock-col">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-dot-lusion" />
              <span className="lusion-hud-tag">05 / DIRECT CHANNEL & DISPATCH</span>
            </div>
            <MovingAppIcons variant="dock" subset="creative" className="sidebar-app-dock" />
          </div>

          <div className="lusion-col-8">
            <SplitFloatText
              as="h1"
              text="Direct Mail Dispatch Terminal"
              italicWords={['Dispatch', 'Terminal']}
              spread={40}
              style={{
                fontSize: 'clamp(2.5rem, 6.2vw, 6.2rem)',
                fontWeight: 450,
                lineHeight: 1.02,
                letterSpacing: '-0.04em',
                color: 'var(--color-black)',
                marginBottom: '1.5rem',
              }}
            />

            <p style={{ fontSize: '1.125rem', lineHeight: 1.6, color: 'var(--color-grey-text)', maxWidth: '720px' }}>
              No intermediate web forms or tracking servers. Selecting an intent or clicking below immediately launches your native email application with a structured inquiry brief.
            </p>
          </div>
        </div>

        {/* Lusion Crosshairs Divider */}
        <div className="lusion-scroll-container" style={{ position: 'relative', zIndex: 2, marginTop: '3.5rem' }}>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', letterSpacing: '0.12em', color: 'var(--color-black)', fontWeight: 600 }}>
            DIRECT EMAIL DISPATCH
          </div>
          <div className="lusion-cross-row">
            <span className="lusion-cross" />
            <span className="lusion-cross" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. DIRECT EMAIL DISPATCH STAGE (NO FAKE SMTP FORMS)
          ==================================================================== */}
      <section className="lusion-container" style={{ paddingBottom: 'calc(var(--base-padding-y) * 2.5)' }}>
        <div className="lusion-grid" style={{ rowGap: '3.5rem' }}>
          {/* Left Column: Direct Info Cards & Verification */}
          <div className="lusion-col-5" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Primary Email Card */}
            <div
              style={{
                padding: '2.5rem',
                borderRadius: 'var(--global-border-radius)',
                background: 'var(--color-off-white)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <span className="lusion-hud-tag">AUTHENTIC DIRECT EMAIL ADDRESS</span>

              <p
                style={{
                  fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-black)',
                  wordBreak: 'break-all',
                }}
              >
                {profile.contact.email}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  onClick={handleCopyEmail}
                  onMouseEnter={playTick}
                  className="lusion-talk-btn"
                  style={{ border: 'none' }}
                >
                  <span className="lusion-talk-btn-dot" />
                  <span className="lusion-talk-btn-text">
                    {copied ? 'Copied to Clipboard' : 'Copy Email Address'}
                  </span>
                  <span className="lusion-talk-btn-arrow">
                    {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </span>
                </button>

                <a
                  href={`mailto:${profile.contact.email}?subject=Collaboration%20Inquiry%20%E2%80%94%20Sneha%20Tripathi`}
                  onMouseEnter={playTick}
                  onClick={() => playChime(2)}
                  className="lusion-talk-btn lusion-talk-btn--white"
                  style={{ border: '1px solid var(--color-border-strong)' }}
                >
                  <span className="lusion-talk-btn-dot" />
                  <span className="lusion-talk-btn-text">Launch Email Client</span>
                  <span className="lusion-talk-btn-arrow">
                    <Mail size={14} />
                  </span>
                </a>
              </div>

              {/* Webmail fallback buttons */}
              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '8px' }}>
                <button
                  onClick={openGmailWeb}
                  onMouseEnter={playTick}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    borderRadius: '999px',
                    padding: '6px 14px',
                    fontSize: '0.8125rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-black)',
                    cursor: 'pointer',
                  }}
                >
                  Open in Gmail ↗
                </button>
                <button
                  onClick={openOutlookWeb}
                  onMouseEnter={playTick}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--color-border)',
                    borderRadius: '999px',
                    padding: '6px 14px',
                    fontSize: '0.8125rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-black)',
                    cursor: 'pointer',
                  }}
                >
                  Open in Outlook ↗
                </button>
              </div>
            </div>

            {/* Location & Strict Privacy Notice */}
            <div
              style={{
                padding: '2rem',
                borderRadius: 'var(--global-border-radius)',
                background: 'var(--color-off-white)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                <MapPin size={16} color="var(--color-blue)" />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-grey-text)',
                  }}
                >
                  VERIFIED LOCATION & PRIVACY
                </span>
              </div>
              <p style={{ fontSize: '1.125rem', fontWeight: 500, color: 'var(--color-black)' }}>
                {profile.location}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-grey-text)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                GPS Coordinates: {profile.coordinates}
              </p>
              <div
                style={{
                  marginTop: '1.25rem',
                  padding: '0.75rem 1rem',
                  background: '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.8125rem',
                  lineHeight: 1.5,
                  color: 'var(--color-grey-text)',
                }}
              >
                <strong style={{ color: 'var(--color-black)' }}>Strict Privacy Safeguard:</strong> Phone number and residential street address are deliberately excluded in accordance with personal privacy guidelines.
              </div>
            </div>

            {/* Verified Profiles */}
            <div
              style={{
                padding: '2rem',
                borderRadius: 'var(--global-border-radius)',
                background: 'var(--color-off-white)',
                border: '1px solid var(--color-border)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-grey-text)',
                  display: 'block',
                  marginBottom: '1rem',
                }}
              >
                VERIFIED PROFESSIONAL PROFILES
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={playTick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--color-border)',
                    textDecoration: 'none',
                    color: 'var(--color-black)',
                    fontWeight: 500,
                  }}
                >
                  <span>LinkedIn ({profile.contact.linkedinLabel})</span>
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={profile.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={playTick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 0',
                    textDecoration: 'none',
                    color: 'var(--color-black)',
                    fontWeight: 500,
                  }}
                >
                  <span>Instagram ({profile.contact.instagramLabel})</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Intent Dispatch Grid */}
          <div
            className="lusion-col-7"
            style={{
              padding: 'clamp(2.25rem, 5vw, 3.5rem)',
              borderRadius: 'var(--global-border-radius)',
              background: 'var(--color-off-white)',
              border: '1px solid var(--color-border-strong)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
            }}
          >
            <div>
              <span className="lusion-hud-tag" style={{ display: 'block', marginBottom: '0.5rem' }}>
                ONE-CLICK INTENT DISPATCH
              </span>

              <h2
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  fontWeight: 450,
                  letterSpacing: '-0.03em',
                  color: 'var(--color-black)',
                  marginBottom: '0.5rem',
                }}
              >
                Select Your Inquiry Focus
              </h2>

              <p style={{ fontSize: '0.9375rem', color: 'var(--color-grey-text)', lineHeight: 1.5 }}>
                Clicking any discipline below instantly opens your email app with a pre-formatted subject line and brief template ready for your personal additions.
              </p>
            </div>

            <div className="mail-intent-grid">
              {intentOptions.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="mail-intent-btn"
                  onClick={() => openMailIntent(opt.subject, opt.body)}
                  onMouseEnter={playTick}
                >
                  <div className="mail-intent-btn-header">
                    <span className="mail-intent-idx">0{idx + 1}</span>
                    <ArrowUpRight size={16} className="mail-intent-arrow" />
                  </div>
                  <h3 className="mail-intent-title">{opt.title}</h3>
                  <p className="mail-intent-desc">{opt.desc}</p>
                </button>
              ))}
            </div>

            <div
              style={{
                marginTop: '1rem',
                padding: '1.5rem',
                borderRadius: '16px',
                background: '#ffffff',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-black)', margin: 0 }}>
                  Prefer a direct open email without a template?
                </p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-grey-text)', margin: '4px 0 0 0' }}>
                  Launches your default client directed to {profile.contact.email}
                </p>
              </div>

              <a
                href={`mailto:${profile.contact.email}?subject=Creative%20Inquiry%20%E2%80%94%20Sneha%20Tripathi`}
                className="lusion-talk-btn"
                onMouseEnter={playTick}
                onClick={() => playChime(2)}
                style={{ width: 'fit-content' }}
              >
                <span className="lusion-talk-btn-dot" />
                <span className="lusion-talk-btn-text">Open Blank Email</span>
                <span className="lusion-talk-btn-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
