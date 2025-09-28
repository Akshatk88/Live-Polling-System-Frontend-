import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// You can uncomment and add an image if needed, e.g., import Image from '../assets/myImage.png';

export default function GetStarted() {
  const [isVisible, setIsVisible] = useState(false);
  const [button1Visible, setButton1Visible] = useState(false);
  const [button2Visible, setButton2Visible] = useState(false);
  const [isStudentHovered, setIsStudentHovered] = useState(false);
  const [isTeacherHovered, setIsTeacherHovered] = useState(false);

  useEffect(() => {
    // Fade in the main container after mount
    const timer = setTimeout(() => {
      setIsVisible(true);
      
      // Stagger button animations: first button after 200ms, second after 400ms
      setTimeout(() => setButton1Visible(true), 200);
      setTimeout(() => setButton2Visible(true), 400);
    }, 100); // Slight delay for initial render

    return () => clearTimeout(timer);
  }, []);

  // Helper function to get button styles based on visibility and hover
  const getButtonStyles = (isVisible, isHovered, gradient, hoverGradient, glowColor) => ({
    display: 'block',
    background: isHovered ? hoverGradient : gradient,
    border: '1px solid #475569',
    borderRadius: 12,
    padding: '20px 16px',
    textDecoration: 'none',
    color: 'white',
    textAlign: 'center',
    boxShadow: isHovered 
      ? `0 8px 20px ${glowColor}, 0 6px 16px rgba(0, 0, 0, 0.3)` 
      : '0 4px 12px rgba(0, 0, 0, 0.2)',
    cursor: 'pointer',
    opacity: isVisible ? 1 : 0,
    transform: isHovered 
      ? 'translateY(-4px) scale(1.02)' 
      : (isVisible ? 'translateY(0) scale(1)' : 'translateY(15px) scale(0.98)'),
    transition: 'opacity 0.5s ease-out, transform 0.5s ease-out, background 0.3s ease, box-shadow 0.3s ease', // Combined transitions
  });

  return (
    <div 
      style={{ 
        display: 'grid', 
        placeItems: 'center', 
        minHeight: '70vh',
        padding: '0 16px', // Add horizontal padding for mobile edges
        backgroundColor: '#0f0f23', // Subtle dark background for the whole page
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
        transition: 'opacity 0.8s ease-out, transform 0.8s ease-out', // Smooth entrance transition (no keyframes needed)
      }}
    >
      <div 
        style={{ 
          background: 'linear-gradient(145deg, #1f2937, #111827)', // Gradient for depth
          padding: '32px 24px', // Increased padding for better spacing
          borderRadius: 16, 
          border: '1px solid #374151', 
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3), 0 4px 8px rgba(0, 0, 0, 0.1)', // Added shadows for modern look
          maxWidth: 640, 
          width: '100%',
          backdropFilter: 'blur(10px)', // Subtle blur for glassmorphism effect (if supported)
        }}
      >
        <h2 
          style={{ 
            margin: '0 0 24px 0', 
            textAlign: 'center', 
            fontSize: '28px', 
            fontWeight: 700, 
            color: '#f9fafb',
            letterSpacing: '-0.025em', // Slight kerning for polish
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease-out 0.2s, transform 0.6s ease-out 0.2s', // Delayed entrance for heading
          }}
        >
          Let's Get Started
        </h2>
        <div 
          style={{ 
            display: 'grid', 
            gap: 16, 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', // Responsive: stacks to 1 column on screens < ~560px
            marginTop: 0, // Removed top margin as h2 has it
          }}
        >
          <Link 
            to="/student"
            style={getButtonStyles(button1Visible, isStudentHovered, 'linear-gradient(145deg, #0b1220, #1e293b)', 'linear-gradient(145deg, #1e40af, #1d4ed8)', 'rgba(59, 130, 246, 0.3)')}
            onMouseEnter={() => setIsStudentHovered(true)}
            onMouseLeave={() => setIsStudentHovered(false)}
          >
            <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: 8 }}>Join as Student</div>
            <div style={{ color: '#cbd5e1', fontSize: '14px' }}>Answer polls in real-time</div>
          </Link>
          <Link 
            to="/teacher"
            style={getButtonStyles(button2Visible, isTeacherHovered, 'linear-gradient(145deg, #0b1220, #1e293b)', 'linear-gradient(145deg, #7c3aed, #9333ea)', 'rgba(168, 85, 247, 0.3)')}
            onMouseEnter={() => setIsTeacherHovered(true)}
            onMouseLeave={() => setIsTeacherHovered(false)}
          >
            <div style={{ fontSize: '20px', fontWeight: 600, marginBottom: 8 }}>Continue as Teacher</div>
            <div style={{ color: '#cbd5e1', fontSize: '14px' }}>Create questions and view results</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
