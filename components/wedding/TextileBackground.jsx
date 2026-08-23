/**
 * TextileBackground — Burgundy + subtle brocade pattern section wrapper
 * Wraps children in a burgundy section with the textile pattern overlay.
 */
export default function TextileBackground({ children, className = "", darker = false, id }) {
  return (
    <div
      id={id}
      className={`textile-bg relative ${className}`}
      style={{ backgroundColor: darker ? "var(--burg-panel)" : "var(--burg-deep)" }}
    >
      {children}
    </div>
  );
}
