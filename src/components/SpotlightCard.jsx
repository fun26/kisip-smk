import { useRef } from 'react';

export default function SpotlightCard({
  children,
  className = '',
  spotColor = 'rgba(59, 130, 246, 0.15)',
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{ '--spot-color': spotColor }}
      className={`spotlight-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}