import React from 'react';

export default function NeonButton({ 
  children, 
  color = 'purple', 
  showArrow = false, 
  onClick,
  ...props 
}) {
  // Brand Color Configurations
  const colors = {
    purple: {
      background: '#814AC8',
      hover: '#955fe0',
    },
    blue: {
      background: '#2EC4F2',
      hover: '#52d4ff',
    }
  };

  const selectedColor = colors[color] || colors.purple;

  const buttonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: selectedColor.background,
    color: '#FFFFFF',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '15px',
    fontWeight: '500',
    padding: '10px 22px',
    borderRadius: '100px', // Matches the full pill radius in your designs
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, transform 0.1s ease',
  };

  return (
    <button 
      style={buttonStyle} 
      onClick={onClick}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = selectedColor.hover}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = selectedColor.background}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <svg 
          width="14" 
          height="14" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7"></line>
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      )}
    </button>
  );
}