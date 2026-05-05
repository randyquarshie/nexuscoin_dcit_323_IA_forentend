import React from 'react';

const DisclaimerBanner = () => {
  return (
    <div style={{
      backgroundColor: '#fff3cd',
      color: '#856404',
      padding: '10px 20px',
      textAlign: 'center',
      fontSize: '14px',
      fontWeight: '500',
      borderBottom: '1px solid #ffeeba',
      width: '100%',
      position: 'relative',
      zIndex: 10001
    }}>
      ⚠️ <strong>Student Project:</strong> This is a demo application created for educational purposes. 
      It is <strong>not</strong> affiliated with, endorsed by, or associated with Coinbase in any way.
    </div>
  );
};

export default DisclaimerBanner;
