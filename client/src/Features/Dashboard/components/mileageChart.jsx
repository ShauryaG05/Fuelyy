import { useEffect, useState } from 'react';
import { mileageTrend } from './mileageTrend.js';

const SHOWN_POINTS = 10;
const HEIGHT = 120;
const PAD = { top: 8, right: 8, bottom: 22, left: 32 };

const formatValue = (value) => value.toLocaleString(undefined, { maximumFractionDigits: 1 });
const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

/** Line of km/L over the last refuels of one vehicle, with their average. */
export function MileageChart({ records, vehicleId }) {
  const points = mileageTrend(records, vehicleId).slice(-SHOWN_POINTS);

  return (
    <section
      aria-labelledby="mileage-trend-title"
      className="card mt-3 max-w-md border border-hairline"
    >
      <header className="flex items-baseline justify-between gap-3 border-b border-hairline pb-2">
        <h2 id="mileage-trend-title" className="heading text-sm">
          Mileage Trend
        </h2>
        <span className="caption">km/L</span>
      </header>
      {points.length < 2 ? (
        <p className="mt-2">Add at least three records for this vehicle to see your trend.</p>
      ) : (
        <Plot points={points} />
      )}
    </section>
  );
}

function Plot({ points }) {
  const [element, setElement] = useState(null);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(null); // index of the hovered or keyboard-selected point

  // Draw at the real pixel width, so text stays the same size on every screen.
  useEffect(() => {
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  const values = points.map((point) => point.mileage);
  const average = values.reduce((total, value) => total + value, 0) / values.length;

  // A line need not start at zero; leave some room above and below the data.
  const spread = Math.max(...values) - Math.min(...values) || values[0] * 0.2;
  const min = Math.max(0, Math.min(...values) - spread * 0.2);
  const max = Math.max(...values) + spread * 0.2;

  const plotWidth = Math.max(0, width - PAD.left - PAD.right);
  const x = (i) => PAD.left + (i / (points.length - 1)) * plotWidth;
  const y = (value) =>
    PAD.top + (1 - (value - min) / (max - min)) * (HEIGHT - PAD.top - PAD.bottom);

  // On narrow screens label only the first and last date, to avoid overlap.
  const labelEvery = Math.ceil((points.length - 1) / Math.max(1, Math.floor(plotWidth / 70)));
  const last = points.length - 1;
  const hasLabel = (i) => i === last || (i % labelEvery === 0 && last - i >= labelEvery);

  // The latest point is read out until another one is picked.
  const shown = points[active ?? last] ?? points[last];

  function handlePointerMove(event) {
    const offset = event.clientX - event.currentTarget.getBoundingClientRect().left - PAD.left;
    const index = Math.round((offset / plotWidth) * last);
    setActive(Math.min(last, Math.max(0, index)));
  }

  function handleKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((current) => Math.min(last, Math.max(0, (current ?? last) + step)));
  }

  return (
    <>
      <dl className="mt-3 flex justify-between gap-4" aria-live="polite">
        <div>
          <dt className="caption">{formatDate(shown.date)}</dt>
          <dd className="mt-1 text-xl leading-none font-bold text-ink">
            {formatValue(shown.mileage)}
          </dd>
        </div>
        <div className="text-right">
          <dt className="caption">Average (dashed)</dt>
          <dd className="mt-1 text-xl leading-none font-bold text-ink">{formatValue(average)}</dd>
        </div>
      </dl>

      <div ref={setElement} className="mt-3">
        {width > 0 ? (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label={`Mileage over the last ${points.length} refuels. Use the arrow keys to read each one.`}
            tabIndex={0}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
            onPointerLeave={() => setActive(null)}
            onKeyDown={handleKeyDown}
            onBlur={() => setActive(null)}
            className="block touch-pan-y fill-body text-[11px] tabular-nums"
          >
            {[min, (min + max) / 2, max].map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={width - PAD.right}
                  y1={y(tick)}
                  y2={y(tick)}
                  className="stroke-body/20"
                />
                <text x={PAD.left - 8} y={y(tick) + 4} textAnchor="end">
                  {formatValue(tick)}
                </text>
              </g>
            ))}

            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={y(average)}
              y2={y(average)}
              strokeDasharray="4 4"
              className="stroke-body"
            />

            {active === null ? null : (
              <line
                x1={x(active)}
                x2={x(active)}
                y1={PAD.top}
                y2={HEIGHT - PAD.bottom}
                className="stroke-body/60"
              />
            )}

            <polyline
              points={points.map((point, i) => `${x(i)},${y(point.mileage)}`).join(' ')}
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              className="stroke-m-blue-dark"
            />

            {points.map((point, i) => (
              <g key={point.id}>
                <circle
                  cx={x(i)}
                  cy={y(point.mileage)}
                  r={i === active ? 6 : 4}
                  strokeWidth="2"
                  className="fill-m-blue-dark stroke-elevated"
                />
                {hasLabel(i) ? (
                  <text
                    x={x(i)}
                    y={HEIGHT - 8}
                    textAnchor={i === 0 ? 'start' : i === last ? 'end' : 'middle'}
                  >
                    {formatDate(point.date)}
                  </text>
                ) : null}
              </g>
            ))}
          </svg>
        ) : null}
      </div>
    </>
  );
}

export default MileageChart;
