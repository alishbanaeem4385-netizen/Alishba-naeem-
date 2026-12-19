import React, { useState } from 'react';
import { NAIL_SIZE_CHART } from '../data/products';

const HOW_TO_MEASURE = [
  {
    step: '01',
    title: 'Tape across your nail',
    detail: 'Press a strip of clear tape horizontally over the widest part of your natural nail bed.',
  },
  {
    step: '02',
    title: 'Mark both sidewalls',
    detail: 'Use a fine-tip pen to draw two crisp marks where your nail meets the skin on each side.',
  },
  {
    step: '03',
    title: 'Measure in millimeters',
    detail: 'Stick the tape flat against a metric ruler and match your five widths to the chart below.',
  },
];

export const SizingChartSection: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<'XS' | 'S' | 'M' | 'L'>('M');
  const activeRow = NAIL_SIZE_CHART.find((r) => r.size === selectedSize) ?? NAIL_SIZE_CHART[2];

  return (
    <section
      id="sizing"
      aria-labelledby="sizing-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left column: How to measure */}
        <div className="lg:col-span-5">
          <p className="text-xs sm:text-sm font-medium text-espresso-muted mb-2">
            Find your exact fit
          </p>
          <h2
            id="sizing-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-espresso tracking-tight mb-4"
          >
            Nail Sizing Chart
          </h2>
          <p className="text-sm sm:text-base text-espresso-muted leading-relaxed mb-8">
            Every Aesthetic Alley box arrives with 24 tips across 12 sizes, so you always get a
            gap-free fit out of the box. Use this millimeter chart to preview your go-to profile.
          </p>

          <div className="space-y-5 border-t border-espresso/10 pt-6">
            {HOW_TO_MEASURE.map((item) => (
              <div key={item.step} className="flex gap-4">
                <span className="font-display text-lg font-bold text-hot-pink-dark tabular-nums shrink-0 w-7">
                  {item.step}.
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-espresso">{item.title}</h3>
                  <p className="text-sm text-espresso-muted mt-0.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Interactive table */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-cream-soft border border-espresso/10 overflow-hidden shadow-[0_12px_36px_rgba(26,18,22,0.05)]">
            <div className="p-5 sm:p-6 border-b border-espresso/8 flex flex-wrap items-center justify-between gap-4 chrome-surface">
              <div>
                <h3 className="font-display text-xl font-semibold text-espresso">
                  Width Guide (mm)
                </h3>
                <p className="text-xs text-espresso-muted mt-0.5">
                  Select a size preset to highlight your finger widths
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Highlight nail size"
                className="flex items-center gap-1 p-1 rounded-full bg-white/80 border border-chrome-dark/60"
              >
                {NAIL_SIZE_CHART.map((row) => (
                  <button
                    key={row.size}
                    type="button"
                    role="tab"
                    aria-selected={selectedSize === row.size}
                    onClick={() => setSelectedSize(row.size)}
                    className={`h-9 px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedSize === row.size
                        ? 'bg-espresso text-cream'
                        : 'text-espresso hover:bg-chrome/60'
                    }`}
                  >
                    {row.size}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-espresso/10 text-xs font-semibold text-espresso-muted">
                    <th scope="col" className="py-3.5 px-5">Size</th>
                    <th scope="col" className="py-3.5 px-3 text-right">Thumb</th>
                    <th scope="col" className="py-3.5 px-3 text-right">Index</th>
                    <th scope="col" className="py-3.5 px-3 text-right">Middle</th>
                    <th scope="col" className="py-3.5 px-3 text-right">Ring</th>
                    <th scope="col" className="py-3.5 px-5 text-right">Pinky</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/8 text-sm">
                  {NAIL_SIZE_CHART.map((row) => {
                    const isActive = row.size === selectedSize;
                    return (
                      <tr
                        key={row.size}
                        onClick={() => setSelectedSize(row.size)}
                        className={`cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-lilac-soft/55 text-espresso font-semibold'
                            : 'hover:bg-chrome/30 text-espresso/85'
                        }`}
                      >
                        <th scope="row" className="py-4 px-5 font-semibold whitespace-nowrap">
                          <span>{row.size}</span>
                          <span className="ml-2 text-xs font-normal text-espresso-muted hidden sm:inline">
                            {row.fitNote}
                          </span>
                        </th>
                        <td className="py-4 px-3 text-right tabular-nums">{row.thumb} mm</td>
                        <td className="py-4 px-3 text-right tabular-nums">{row.index} mm</td>
                        <td className="py-4 px-3 text-right tabular-nums">{row.middle} mm</td>
                        <td className="py-4 px-3 text-right tabular-nums">{row.ring} mm</td>
                        <td className="py-4 px-5 text-right tabular-nums">{row.pinky} mm</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-espresso/8 bg-cream flex flex-wrap items-center justify-between gap-2 text-xs text-espresso-muted">
              <span>
                Selected profile: <strong className="text-espresso">{activeRow.label} ({activeRow.size})</strong> · {activeRow.fitNote}
              </span>
              <span className="tabular-nums">
                Between sizes? Always size up and file gently.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
