import React, { useEffect, useState, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const isVisibleRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only disable custom cursor on pure touch devices (like mobile phones)
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return undefined;

    const showCursor = () => {
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseMove = (e) => {
      showCursor();
      target.current = { x: e.clientX, y: e.clientY };

      // Instant position for central dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = showCursor;

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth Lerp loop for outer magnetic ring (skip DOM writes when idle/hidden)
    let animationFrameId;
    const lerp = (start, end, factor) => start + (end - start) * factor;

    const render = () => {
      if (isVisibleRef.current && ringRef.current) {
        const dx = target.current.x - pos.current.x;
        const dy = target.current.y - pos.current.y;
        if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
          pos.current.x = lerp(pos.current.x, target.current.x, 0.18);
          pos.current.y = lerp(pos.current.y, target.current.y, 0.18);
          ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Event delegation for interactive magnetic hover targets
    const handleElementHover = (e) => {
      const targetEl = e.target.closest(
        'a, button, .btn, .glass-card, .project-card, .all-project-card, .press-card, .skill-card, .social-3d-card, input, textarea'
      );

      if (targetEl) {
        if (targetEl.tagName === 'INPUT' || targetEl.tagName === 'TEXTAREA') {
          setIsHovered(false);
          setHoverText('');
          return;
        }
        setIsHovered(true);
        if (targetEl.classList.contains('project-card') || targetEl.classList.contains('all-project-card')) {
          setHoverText('VIEW');
        } else if (targetEl.classList.contains('press-card')) {
          setHoverText('READ');
        } else if (targetEl.classList.contains('social-3d-card')) {
          setHoverText('OPEN');
        } else if (targetEl.tagName === 'BUTTON' || targetEl.classList.contains('btn')) {
          setHoverText('CLICK');
        } else {
          setHoverText('');
        }
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    document.addEventListener('mouseover', handleElementHover);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleElementHover);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Central Cyan Glow Dot (Direct Viewport Child) */}
      <div
        ref={dotRef}
        className="cyber-cursor-dot"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className={`cyber-cursor-dot-inner ${isMouseDown ? 'cyber-cursor-dot-inner--active' : ''}`} />
      </div>

      {/* Trailing Outer Ring with Magnetic Scaling (Direct Viewport Child) */}
      <div
        ref={ringRef}
        className={`cyber-cursor-ring ${isHovered ? 'cyber-cursor-ring--hover' : ''} ${
          isMouseDown ? 'cyber-cursor-ring--click' : ''
        }`}
        style={{ display: isVisible ? 'flex' : 'none' }}
      >
        {hoverText && <span className="cyber-cursor-text">{hoverText}</span>}
      </div>
    </>
  );
};

export default CustomCursor;
