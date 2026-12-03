/**
 * Route-transition loader. Pure CSS, no client JS, no images.
 * It stays invisible for the first moment so fast navigations never flash it.
 */
export function LoadingScreen() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>

      <div className="loader-bar" aria-hidden="true" />

      <div className="loader-stage" aria-hidden="true">
        <p className="loader-name">
          Dr. Kshiteez <em>Puri</em>
        </p>
        <svg className="loader-line" viewBox="0 0 240 14" preserveAspectRatio="none">
          <path d="M2 8 C 30 2, 52 13, 84 7 S 140 3, 168 8 S 214 12, 238 6" />
        </svg>
      </div>
    </div>
  );
}
