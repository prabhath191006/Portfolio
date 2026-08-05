import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if mouse is hovering over interactive elements
      const target = e.target;
      const isInteractive = target.closest('a, button, input, [role="button"]');
      setIsPointer(!!isInteractive);
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <>
      {/* Outer ambient glow spotlight following cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-30 rounded-full blur-2xl opacity-40 bg-gradient-to-r from-primary/30 via-secondary/30 to-blue-400/30 hidden md:block"
        animate={{
          x: mousePosition.x - 120,
          y: mousePosition.y - 120,
          scale: isPointer ? 1.4 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
        style={{ width: '240px', height: '240px' }}
      />
    </>
  );
};

export default CustomCursor;
