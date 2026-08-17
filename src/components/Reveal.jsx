import useReveal from '../hooks/useReveal';

/**
 * Wraps children in a playful, staggered pop+rise that triggers once
 * the element enters the viewport. Respects prefers-reduced-motion.
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const { ref, visible } = useReveal();

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-[650ms] ease-[cubic-bezier(0.22,1.4,0.36,1)] ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-7 scale-[0.95] opacity-0'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
