import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update dot instantly
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const animateOutline = () => {
      // Smooth interpolation (lerp) for the trailing ring
      const ease = 0.15;
      outlineX += (mouseX - outlineX) * ease;
      outlineY += (mouseY - outlineY) * ease;

      outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0)`;
      requestAnimationFrame(animateOutline);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.clickable') ||
        target.closest('.daltech-social-link') ||
        target.closest('.about-social-icon') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.getAttribute('role') === 'button';

      if (isClickable) {
        dot.classList.add('hovered');
        outline.classList.add('hovered');
      } else {
        dot.classList.remove('hovered');
        outline.classList.remove('hovered');
      }
    };

    const onMouseDown = () => {
      dot.classList.add('active');
      outline.classList.add('active');
    };

    const onMouseUp = () => {
      dot.classList.remove('active');
      outline.classList.remove('active');
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    
    const animationFrameId = requestAnimationFrame(animateOutline);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <style>{`
        /* Custom cursor elements only — no cursor override */
        @media (min-width: 992px) {
          .custom-cursor-dot {
            position: fixed;
            top: 0;
            left: 0;
            width: 8px;
            height: 8px;
            background-color: #5079F7;
            border-radius: 50%;
            pointer-events: none;
            z-index: 99999;
            transform: translate3d(-50%, -50%, 0);
            margin-top: -4px;
            margin-left: -4px;
            transition: width 0.2s ease, height 0.2s ease, background-color 0.2s ease;
          }

          .custom-cursor-dot.hovered {
            width: 12px;
            height: 12px;
            background-color: #3861df;
          }

          .custom-cursor-dot.active {
            transform: translate3d(-50%, -50%, 0) scale(0.8);
          }

          .custom-cursor-outline {
            position: fixed;
            top: 0;
            left: 0;
            width: 36px;
            height: 36px;
            border: 2px solid rgba(80, 121, 247, 0.4);
            border-radius: 50%;
            pointer-events: none;
            z-index: 99998;
            transform: translate3d(-50%, -50%, 0);
            margin-top: -18px;
            margin-left: -18px;
            transition: border-color 0.3s ease, width 0.3s ease, height 0.3s ease, margin 0.3s ease, background-color 0.3s ease;
          }

          .custom-cursor-outline.hovered {
            width: 54px;
            height: 54px;
            margin-top: -27px;
            margin-left: -27px;
            border-color: rgba(80, 121, 247, 0.8);
            background-color: rgba(80, 121, 247, 0.05);
          }

          .custom-cursor-outline.active {
            width: 30px;
            height: 30px;
            margin-top: -15px;
            margin-left: -15px;
            background-color: rgba(80, 121, 247, 0.2);
            border-color: #5079F7;
          }
        }

        /* Default touch screens use native cursor */
        @media (max-width: 991px) {
          .custom-cursor-dot, .custom-cursor-outline {
            display: none !important;
          }
        }
      `}</style>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={outlineRef} className="custom-cursor-outline" />
    </>
  );
}
