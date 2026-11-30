export default function SliderCounter({ current, total, label }) {
  const format = (value) => String(value).padStart(2, "0");

  return (
    <span className="slider-counter">
      <span
        className="slider-counter-values"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${label} ${current} of ${total}`}
      >
        <b>{format(current)}</b>
        <span className="slider-counter-divider" aria-hidden="true">
          /
        </span>
        <span>{format(total)}</span>
      </span>
      <span className="swipe-hint">Drag to explore</span>
    </span>
  );
}
