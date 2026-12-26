/**
 * Magic UI-inspired spotlight card. A pointer-following glow and an animated
 * conic border live in CSS; this component only tracks the pointer position.
 */
export default function MagicCard(props) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <article class={`magic-card ${props.class ?? ''}`} data-reveal onPointerMove={handleMove}>
      <div class="magic-card-bg" aria-hidden="true" />
      <div class="magic-card-content">{props.children}</div>
    </article>
  );
}
