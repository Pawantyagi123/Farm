import React, { useState, useEffect } from 'react';

const ThankYouPopup = ({ onClose, onGoHome }) => {
  const [responseTime, setResponseTime] = useState(0);
  const [statusCode, setStatusCode] = useState(0);
  const [successRate, setSuccessRate] = useState(0);

  useEffect(() => {
    // Animate stats after component mounts
    const animateStats = () => {
      const stats = [
        { setter: setResponseTime, start: 0, end: 2.3, duration: 2000 },
        { setter: setStatusCode, start: 0, end: 200, duration: 1500 },
        { setter: setSuccessRate, start: 0, end: 99.9, duration: 2500 }
      ];

      stats.forEach(stat => {
        const increment = stat.end / (stat.duration / 16);
        let current = stat.start;

        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.end) {
            current = stat.end;
            clearInterval(timer);
          }
          stat.setter(current);
        }, 16);
      });
    };

    setTimeout(() => {
      animateStats();
    }, 1000);

    // Cleanup on unmount
    return () => {
      // Any cleanup if needed
    };
  }, []);

  const handleShareSuccess = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Success!',
        text: 'I just successfully completed my submission!',
        url: window.location.href
      });
    } else {
      const text = 'I just successfully completed my submission!';
      navigator.clipboard.writeText(text + ' ' + window.location.href)
        .then(() => {
          showNotification('Link copied to clipboard!');
        })
        .catch(() => {
          showNotification('Unable to share. Please copy the URL manually.');
        });
    }
  };

  const showNotification = (message) => {
    // Simple notification - in a real app you might use a toast library
    alert(message);
  };

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <style>{`
        @keyframes slideUp {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-20px); }
          60% { transform: translateY(-10px); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(255, 255, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }

        .thank-you-popup * {
          box-sizing: border-box;
        }

        .thank-you-popup {
          background: rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(8px);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .particle {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
          pointer-events: none;
        }

        .thank-you-card {
          background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
          border-radius: 20px;
          padding: 30px 25px;
          text-align: center;
          box-shadow: none;
          transform: translateY(50px);
          opacity: 0;
          animation: slideUp 1s ease-out 0.5s forwards;
          max-width: 450px;
          width: 100%;
          transition: transform 0.1s ease-out;
          border: none;
        }

        .icon-container {
          margin-bottom: 20px;
          animation: bounce 2s ease-in-out infinite;
        }

        .checkmark {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: none;
          animation: bounce 2s ease-in-out infinite;
          font-size: 30px;
          color: white;
          font-weight: bold;
        }

        .title {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 15px;
          font-weight: 300;
          letter-spacing: 1px;
          animation: fadeIn 1s ease-out 1s both;
        }

        .subtitle {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 25px;
          line-height: 1.5;
          animation: fadeIn 1s ease-out 1.2s both;
        }

        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 25px;
          animation: fadeIn 1s ease-out 1.4s both;
        }

        .btn {
          padding: 12px 25px;
          border: none;
          border-radius: 25px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
        }

        .btn-primary {
          background: rgba(255, 255, 255, 0.9);
          color: #4CAF50;
          box-shadow: none;
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .btn:hover {
          transform: translateY(-2px);
          box-shadow: none;
        }

        .stats {
          display: flex;
          justify-content: space-around;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          animation: fadeIn 1s ease-out 1.6s both;
        }

        .stat {
          text-align: center;
          color: white;
        }

        .stat-number {
          font-size: 1.8rem;
          font-weight: bold;
          margin-bottom: 5px;
          color: #FFD700;
        }

        .stat-label {
          font-size: 0.8rem;
          opacity: 0.8;
        }

        .floating-element {
          position: absolute;
          color: rgba(255, 255, 255, 0.1);
          font-size: 2rem;
          animation: floatAround 15s linear infinite;
          pointer-events: none;
        }

        .close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 35px;
          height: 35px;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          border-radius: 50%;
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: rotate(90deg);
        }

        @media (max-width: 768px) {
          .thank-you-card {
            padding: 25px 20px;
            margin: 20px;
            border-radius: 15px;
            max-width: 350px;
          }

          .title {
            font-size: 2rem;
          }

          .subtitle {
            font-size: 1rem;
          }

          .action-buttons {
            flex-direction: column;
            align-items: center;
          }

          .btn {
            width: 100%;
            max-width: 200px;
          }

          .stats {
            flex-wrap: wrap;
            gap: 15px;
          }

          .stat {
            flex: 1;
            min-width: 80px;
          }

          .checkmark {
            width: 50px;
            height: 50px;
            font-size: 25px;
          }
        }

        @media (max-width: 480px) {
          .thank-you-card {
            padding: 20px 15px;
            max-width: 300px;
          }

          .title {
            font-size: 1.8rem;
          }

          .subtitle {
            font-size: 0.9rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="thank-you-popup fixed inset-0 flex items-center justify-center p-4">

        <div className="relative bg-transparent">
          <div 
            className="thank-you-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onGoHome) onGoHome();
                else if (onClose) onClose();
              }}
              className="close-btn"
            >
              ×
            </button>

            <div className="icon-container">
              <div className="checkmark">✓</div>
            </div>
            
            <h1 className="title">Thank You!</h1>
            <p className="subtitle">
              Your submission has been received successfully. We appreciate your time and will get back to you soon.
            </p>

            <div className="action-buttons">
              <button 
                className="btn btn-primary" 
                onClick={onClose}
              >
                OK
              </button>
            </div>

            <div className="stats">
              <div className="stat">
                <div className="stat-number">
                  {responseTime.toFixed(1)}s
                </div>
                <div className="stat-label">Response Time</div>
              </div>
              <div className="stat">
                <div className="stat-number">
                  {Math.floor(statusCode)}
                </div>
                <div className="stat-label">Status</div>
              </div>
              <div className="stat">
                <div className="stat-number">
                  {successRate.toFixed(1)}%
                </div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPopup;