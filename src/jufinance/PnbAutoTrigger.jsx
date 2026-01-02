import React, { useEffect } from 'react';

const PnbAutoTrigger = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Automatically trigger backend after 60 sec
      window.location.href = '/BankDetail?applicationId=JU003003';
    }, 500); // 60 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2>PNB Report Processing</h2>
      <p>This page is loading the PNB Credit Report.</p>
      <p>Screenshot will be automatically captured and saved in 1 minute.</p>
      <div style={styles.iframeBox}>
        <iframe
          src="https://www.pnbindia.in/Free-Credit-Report.html"
          title="PNB"
          width="100%"
          height="500px"
          style={{ border: '1px solid #ccc' }}
        />
      </div>
      <p style={{ color: '#888', marginTop: '10px' }}>
        Please do not refresh. You will be redirected shortly...
      </p>
    </div>
  );
};

const styles = {
  wrapper: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '900px',
    margin: 'auto'
  },
  iframeBox: {
    marginTop: '20px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    overflow: 'hidden'
  }
};

export default PnbAutoTrigger;
