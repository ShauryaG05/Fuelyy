/**
 * Loading indicator: the tricolor stripe sliding along a thin track.
 * `fullScreen` adds the logo, for when there is no page to show yet.
 */
export function Loader({ fullScreen = false, label = 'Loading', className = '' }) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`loader ${fullScreen ? 'flex min-h-screen flex-col items-center justify-center gap-4' : ''} ${className}`}
    >
      {fullScreen ? (
        <div aria-hidden="true" className="flex items-center gap-2 text-lg font-bold text-ink">
          <svg viewBox="0 0 24 24" className="size-6 fill-ink">
            <path d="M12 2.5c-4 5-6.5 8.7-6.5 12a6.5 6.5 0 0 0 13 0c0-3.3-2.5-7-6.5-12Z" />
          </svg>
          FUELYY
        </div>
      ) : null}
      <div aria-hidden="true" className="h-1 w-32 overflow-hidden bg-hairline">
        <div className="loader-bar m-stripe" />
      </div>
    </div>
  );
}

export default Loader;
