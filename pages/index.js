import Head from 'next/head';

export default function Home() {
  const handleCheckout = async () => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier: 'core' })
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error(error);
      alert('Error creating checkout');
    }
  };

  const handleProCheckout = async () => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier: 'pro' })
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error(error);
      alert('Error creating checkout');
    }
  };

  return (
    <>
      <Head>
        <title>Newsletter In A Box | Launch Your Profitable Local Newsletter in 30 Days</title>
        <meta name="description" content="The complete launch kit to start a profitable local newsletter. Templates, sponsor scripts, content calendar, and monetization playbook included." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </Head>

      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Inter', sans-serif;
          background: #0a0a0a;
          color: #ffffff;
          line-height: 1.7;
        }
        .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
        
        .hero { text-align: center; padding: 80px 0 60px; }
        .eyebrow {
          color: #22c55e;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 3px;
          margin-bottom: 24px;
        }
        .headline {
          font-size: clamp(36px, 7vw, 56px);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 24px;
        }
        .headline .highlight { color: #22c55e; }
        .subheadline {
          font-size: 20px;
          color: #a3a3a3;
          max-width: 600px;
          margin: 0 auto 40px;
        }

        .video-section {
          background: #171717;
          border-radius: 16px;
          padding: 8px;
          margin: 40px 0;
          border: 1px solid #262626;
        }
        .video-wrapper {
          position: relative;
          padding-bottom: 56.25%;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
        }
        .video-wrapper video {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          object-fit: cover;
        }

        .problem-section {
          padding: 60px 0;
          border-bottom: 1px solid #262626;
        }
        .problem-section h2 {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 30px;
          text-align: center;
        }
        .problem-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          margin-top: 30px;
        }
        .problem-card {
          background: #171717;
          border: 1px solid #262626;
          border-radius: 12px;
          padding: 24px;
        }
        .problem-card .icon { font-size: 32px; margin-bottom: 16px; }
        .problem-card h3 { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
        .problem-card p { color: #a3a3a3; font-size: 15px; }

        .solution-section {
          padding: 60px 0;
        }
        .solution-section h2 {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 16px;
          text-align: center;
        }
        .solution-section .subtitle {
          text-align: center;
          color: #a3a3a3;
          margin-bottom: 40px;
        }
        .module-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .module {
          background: #171717;
          border: 1px solid #262626;
          border-radius: 12px;
          padding: 24px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }
        .module-number {
          background: #22c55e;
          color: #000;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          flex-shrink: 0;
        }
        .module h3 { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
        .module p { color: #a3a3a3; font-size: 15px; }

        .proof-section {
          padding: 60px 0;
          background: #171717;
          margin: 40px -20px;
          padding-left: 20px;
          padding-right: 20px;
        }
        .proof-section h2 {
          font-size: 28px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 40px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          text-align: center;
        }
        .stat-number {
          font-size: 48px;
          font-weight: 900;
          color: #22c55e;
        }
        .stat-label { color: #a3a3a3; font-size: 14px; }

        .pricing-section {
          padding: 60px 0;
        }
        .pricing-section h2 {
          font-size: 32px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 40px;
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        .price-card {
          background: #171717;
          border: 2px solid #262626;
          border-radius: 16px;
          padding: 32px;
          text-align: center;
        }
        .price-card.featured {
          border-color: #22c55e;
          position: relative;
        }
        .price-card.featured::before {
          content: 'MOST POPULAR';
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: #22c55e;
          color: #000;
          font-size: 12px;
          font-weight: 700;
          padding: 4px 16px;
          border-radius: 20px;
        }
        .price-card h3 { font-size: 24px; font-weight: 700; margin-bottom: 8px; }
        .price-card .price {
          font-size: 56px;
          font-weight: 900;
          color: #22c55e;
          margin: 16px 0;
        }
        .price-card .price span { font-size: 20px; color: #737373; }
        .price-card ul {
          list-style: none;
          text-align: left;
          margin: 24px 0;
        }
        .price-card li {
          padding: 8px 0;
          color: #d4d4d4;
          font-size: 15px;
        }
        .price-card li::before {
          content: '✓';
          color: #22c55e;
          font-weight: bold;
          margin-right: 10px;
        }

        .cta-button {
          width: 100%;
          padding: 18px 32px;
          font-size: 18px;
          font-weight: 700;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .cta-button.primary {
          background: #22c55e;
          color: #000;
        }
        .cta-button.primary:hover { background: #16a34a; }
        .cta-button.secondary {
          background: transparent;
          color: #22c55e;
          border: 2px solid #22c55e;
        }
        .cta-button.secondary:hover { background: #22c55e22; }

        .guarantee {
          text-align: center;
          padding: 40px;
          margin: 40px 0;
          background: #171717;
          border-radius: 16px;
          border: 1px solid #262626;
        }
        .guarantee h3 { font-size: 24px; font-weight: 800; margin-bottom: 16px; }
        .guarantee p { color: #a3a3a3; max-width: 500px; margin: 0 auto; }

        .faq-section { padding: 60px 0; }
        .faq-section h2 {
          font-size: 32px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 40px;
        }
        .faq-item {
          border-bottom: 1px solid #262626;
          padding: 24px 0;
        }
        .faq-item h4 { font-size: 18px; font-weight: 600; margin-bottom: 12px; }
        .faq-item p { color: #a3a3a3; }

        .final-cta {
          text-align: center;
          padding: 60px 0;
        }
        .final-cta h2 {
          font-size: 36px;
          font-weight: 800;
          margin-bottom: 24px;
        }

        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr; }
          .pricing-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="container">
        {/* Hero */}
        <div className="hero">
          <div className="eyebrow">For Aspiring Newsletter Operators</div>
          <h1 className="headline">
            Launch Your Profitable<br />
            <span className="highlight">Local Newsletter</span><br />
            In 30 Days Or Less
          </h1>
          <p className="subheadline">
            The complete launch kit with templates, sponsor scripts, content calendar, and monetization playbook. Everything you need — nothing you don't.
          </p>
        </div>

        {/* VSL */}
        <div className="video-section">
          <div className="video-wrapper">
            <video controls autoPlay muted>
              <source src="https://files.catbox.moe/j94kac.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Problem */}
        <div className="problem-section">
          <h2>Starting a Newsletter Is Hard...</h2>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="icon">🤔</div>
              <h3>What City Should I Pick?</h3>
              <p>Choosing the wrong market means months of wasted effort and zero sponsors.</p>
            </div>
            <div className="problem-card">
              <div className="icon">📝</div>
              <h3>What Do I Even Write?</h3>
              <p>Staring at a blank page wondering what local content actually works.</p>
            </div>
            <div className="problem-card">
              <div className="icon">💰</div>
              <h3>How Do I Get Sponsors?</h3>
              <p>No idea how to price ads, pitch businesses, or structure deals.</p>
            </div>
            <div className="problem-card">
              <div className="icon">📈</div>
              <h3>How Do I Grow?</h3>
              <p>Stuck at 200 subscribers with no clear path to 10,000.</p>
            </div>
          </div>
        </div>

        {/* Solution */}
        <div className="solution-section">
          <h2>What's Inside The Box</h2>
          <p className="subtitle">8 components designed to get you from zero to revenue</p>
          
          <div className="module-list">
            <div className="module">
              <div className="module-number">1</div>
              <div>
                <h3>City Selection Scorecard</h3>
                <p>Data-driven framework to pick a market with sponsor demand and growth potential.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">2</div>
              <div>
                <h3>10 Newsletter Templates</h3>
                <p>Plug-and-play edition layouts that work. Just fill in your local content.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">3</div>
              <div>
                <h3>Sponsor Outreach Kit</h3>
                <p>Cold email scripts, rate card templates, and media kit that closes deals.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">4</div>
              <div>
                <h3>90-Day Content Calendar</h3>
                <p>Never wonder what to write. Every edition planned for 3 months.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">5</div>
              <div>
                <h3>Tech Stack Setup Guide</h3>
                <p>Step-by-step for Letterman, Beehiiv, or ConvertKit. Pick your platform.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">6</div>
              <div>
                <h3>Monetization Playbook</h3>
                <p>Ads, affiliates, sponsored content, events — every revenue stream explained.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">7</div>
              <div>
                <h3>25 Growth Hacks</h3>
                <p>Proven tactics to hit 1,000 subscribers fast without paid ads.</p>
              </div>
            </div>
            <div className="module">
              <div className="module-number">8</div>
              <div>
                <h3>Legal Templates</h3>
                <p>Sponsor agreements, disclaimers, privacy policy — all done for you.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Proof */}
        <div className="proof-section">
          <h2>Built By Someone Actually Doing It</h2>
          <div className="stats-grid">
            <div>
              <div className="stat-number">5+</div>
              <div className="stat-label">Active Local Newsletters</div>
            </div>
            <div>
              <div className="stat-number">50K+</div>
              <div className="stat-label">Combined Subscribers</div>
            </div>
            <div>
              <div className="stat-number">$20K+</div>
              <div className="stat-label">Monthly Sponsor Revenue</div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="pricing-section">
          <h2>Choose Your Kit</h2>
          <div className="pricing-grid">
            <div className="price-card">
              <h3>Core Kit</h3>
              <div className="price">$197<span>/one-time</span></div>
              <ul>
                <li>City Selection Scorecard</li>
                <li>10 Newsletter Templates</li>
                <li>Sponsor Outreach Kit</li>
                <li>90-Day Content Calendar</li>
                <li>Tech Stack Setup Guide</li>
                <li>Monetization Playbook</li>
                <li>25 Growth Hacks</li>
                <li>Legal Templates</li>
              </ul>
              <button onClick={handleCheckout} className="cta-button secondary">
                Get Core Kit
              </button>
            </div>
            <div className="price-card featured">
              <h3>Pro Kit</h3>
              <div className="price">$297<span>/one-time</span></div>
              <ul>
                <li>Everything in Core Kit</li>
                <li>1-Hour Strategy Q&A Recording</li>
                <li>Private Community Access</li>
                <li>Sponsor Rolodex (500 contacts)</li>
                <li>Monthly Office Hours Invite</li>
                <li>Priority Email Support</li>
              </ul>
              <button onClick={handleProCheckout} className="cta-button primary">
                Get Pro Kit
              </button>
            </div>
          </div>
        </div>

        {/* Guarantee */}
        <div className="guarantee">
          <h3>🛡️ 30-Day Action Guarantee</h3>
          <p>
            Use the templates. Send your first sponsor pitch. If you don't feel 100% confident you can build a profitable newsletter, email us for a full refund. No questions asked.
          </p>
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <h2>Questions?</h2>
          <div className="faq-item">
            <h4>Do I need tech skills?</h4>
            <p>No. The tech guide walks you through everything step-by-step. If you can use email, you can do this.</p>
          </div>
          <div className="faq-item">
            <h4>What if there's already a newsletter in my city?</h4>
            <p>Good! That proves the market exists. The City Scorecard helps you find underserved angles and neighborhoods.</p>
          </div>
          <div className="faq-item">
            <h4>How long until I make money?</h4>
            <p>Most students land their first sponsor within 30-60 days of consistent publishing. Some faster.</p>
          </div>
          <div className="faq-item">
            <h4>Is this a course?</h4>
            <p>No. It's a toolkit. Templates, scripts, and assets you use immediately. No 47 hours of videos to watch.</p>
          </div>
        </div>

        {/* Final CTA */}
        <div className="final-cta">
          <h2>Ready to Launch?</h2>
          <p style={{color: '#a3a3a3', marginBottom: '30px'}}>
            Stop researching. Start building. Your newsletter is waiting.
          </p>
          <button onClick={handleProCheckout} className="cta-button primary" style={{maxWidth: '400px'}}>
            Get Newsletter In A Box — $297
          </button>
        </div>
      </div>
    </>
  );
}
