import Head from 'next/head';

export default function Success() {
  return (
    <>
      <Head>
        <title>Welcome! | Newsletter In A Box</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet" />
      </Head>
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Inter', sans-serif;
          background: #0a0a0a;
          color: #fff;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          text-align: center;
          padding: 40px;
          max-width: 600px;
        }
        .icon { font-size: 80px; margin-bottom: 24px; }
        h1 { font-size: 36px; font-weight: 800; margin-bottom: 16px; }
        p { color: #a3a3a3; font-size: 18px; margin-bottom: 24px; line-height: 1.6; }
        .highlight { color: #22c55e; }
        .box {
          background: #171717;
          border: 1px solid #262626;
          border-radius: 12px;
          padding: 24px;
          margin: 30px 0;
          text-align: left;
        }
        .box h3 { font-size: 18px; margin-bottom: 16px; }
        .box ul { list-style: none; }
        .box li { padding: 8px 0; color: #d4d4d4; }
        .box li::before { content: '✓ '; color: #22c55e; }
      `}</style>
      
      <div className="container">
        <div className="icon">🎉</div>
        <h1>Welcome to the Family!</h1>
        <p>
          Your <span className="highlight">Newsletter In A Box</span> is on its way to your inbox.
          Check your email for access instructions.
        </p>
        
        <div className="box">
          <h3>What happens next:</h3>
          <ul>
            <li>Check your email for instant access</li>
            <li>Download all 8 components</li>
            <li>Start with the City Selection Scorecard</li>
            <li>Launch your first edition within 7 days</li>
          </ul>
        </div>
        
        <p style={{fontSize: '14px'}}>
          Questions? Email us at support@nicelysupport.com
        </p>
      </div>
    </>
  );
}
