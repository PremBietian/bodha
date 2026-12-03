import React from 'react';

interface BodhaLogoProps {
  className?: string;
  showMark?: boolean;
}

export function BodhaLogo({ className = '', showMark = true }: BodhaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {showMark && (
        <svg
          width="26"
          height="26"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="24"
            height="24"
            rx="7"
            fill="#0F172A"
            stroke="rgba(99, 102, 241, 0.45)"
            strokeWidth="1.5"
          />
          <circle
            cx="12.5"
            cy="14"
            r="5.25"
            stroke="#6366F1"
            strokeWidth="1.75"
          />
          <circle
            cx="16.5"
            cy="14"
            r="5.25"
            stroke="#3B82F6"
            strokeWidth="1.75"
          />
        </svg>
      )}
      <span className="font-display text-lg font-bold tracking-tight text-slate-50">
        BODHA
      </span>
    </span>
  );
}
