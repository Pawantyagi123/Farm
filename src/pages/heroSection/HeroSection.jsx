import React, { useEffect, useRef, useState } from 'react';
import CropazeSplitAuthForm from '../../components/auth/LoginAndSignupPage';
import toast from 'react-hot-toast';

const HeroSection = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [currentMode, setCurrentMode] = useState('signin');
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const token = localStorage.getItem("token")

   const handleSignUp = () => {
    if(token){
      toast.success("Thanku, now manage your dashboard")
    }else{
     setIsAuthModalOpen(true);
    setCurrentMode('signup');
    }
  };

   const handleModalBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsAuthModalOpen(false)
    }
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false)
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Grid and particle system
    const particles = [];
    const gridLines = [];
    
    // Create grid lines
    for (let i = 0; i < 50; i++) {
      gridLines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 200 + 100,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    // Create floating particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        speed: Math.random() * 2 + 0.5,
        size: Math.random() * 3 + 1,
        color: `hsl(${Math.random() * 60 + 100}, 70%, 60%)`,
        pulse: Math.random() * Math.PI * 2
      });
    }

    const animate = (time) => {
      ctx.fillStyle = 'rgba(0, 20, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid lines with perspective
      ctx.strokeStyle = 'rgba(0, 255, 100, 0.3)';
      ctx.lineWidth = 1;
      
      gridLines.forEach(line => {
        ctx.globalAlpha = line.opacity;
        ctx.beginPath();
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const perspective = 800;
        
        // Create perspective grid
        const z = Math.sin(time * 0.001 + line.angle) * 200 + 400;
        const scale = perspective / (perspective + z);
        
        const startX = centerX + (line.x - centerX) * scale;
        const startY = centerY + (line.y - centerY) * scale;
        const endX = startX + Math.cos(line.angle) * line.length * scale;
        const endY = startY + Math.sin(line.angle) * line.length * scale;
        
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        
        line.angle += line.speed * 0.01;
      });

      // Draw particles
      particles.forEach(particle => {
        particle.z -= particle.speed;
        if (particle.z <= 0) {
          particle.z = 1000;
          particle.x = Math.random() * canvas.width;
          particle.y = Math.random() * canvas.height;
        }

        const scale = 1000 / particle.z;
        const x2d = (particle.x - canvas.width / 2) * scale + canvas.width / 2;
        const y2d = (particle.y - canvas.height / 2) * scale + canvas.height / 2;
        
        const size = particle.size * scale;
        const pulseFactor = Math.sin(time * 0.01 + particle.pulse) * 0.5 + 1;
        
        ctx.globalAlpha = Math.max(0, 1 - particle.z / 1000);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(x2d, y2d, size * pulseFactor, 0, Math.PI * 2);
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw central glow
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, 300
      );
      gradient.addColorStop(0, 'rgba(0, 255, 100, 0.15)');
      gradient.addColorStop(1, 'rgba(0, 255, 100, 0)');
      
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-gray-900 to-green-900">
      {/* Animated Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ background: 'linear-gradient(135deg, #000000 0%, #0a2f0a 30%, #1a4d1a 70%, #0d1b0d 100%)' }}
      />
      
      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 z-10 opacity-20">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 100, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 100, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite'
          }}
        />
      </div>

      {/* Floating Light Effects */}
      <div className="absolute inset-0 z-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-green-400 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              boxShadow: '0 0 10px rgba(0, 255, 100, 0.8)'
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-30 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Everything You Need
            <br />
            to Run a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600 animate-pulse">
              Successful Farm
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Cropaze combines smart AI-powered insights with practical farm
            <br className="hidden sm:block" />
            management tools so you can grow more and work less.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={handleSignUp} className="group relative px-8 py-4 bg-white text-gray-800 font-semibold rounded-lg text-lg transition-all duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl min-w-[200px]">
              <span className="relative z-10">Start Free Trial →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </button>
            
            {/* <button className="group relative px-8 py-4 bg-transparent border-2 border-green-500 text-green-400 font-semibold rounded-lg text-lg transition-all duration-300 hover:bg-green-500 hover:text-white hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30 min-w-[200px]">
              <span className="relative z-10">Watch Demo</span>
              <div className="absolute inset-0 bg-green-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button> */}
          </div>
        </div>
      </div>

      {/* Bottom Tech Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent z-20" />
      
      <style>{`
        @keyframes gridMove {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(50px) translateY(50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @media (max-width: 640px) {
          h1 {
            font-size: 2.5rem;
            line-height: 1.1;
          }
          
          p {
            font-size: 1.1rem;
            margin-bottom: 2rem;
          }
          
          button {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>

       {isAuthModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={handleModalBackdropClick}
        >
          {/* Blurred Background Overlay */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <div className="animate-modal-in">
              <CropazeSplitAuthForm onClose={closeAuthModal} setIsAuthModalOpen={setIsAuthModalOpen} setShowWidget={setShowWidget} setCurrentMode={setCurrentMode} currentMode={currentMode} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;