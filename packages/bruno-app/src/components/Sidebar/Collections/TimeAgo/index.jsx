import React, { useEffect, useState } from 'react';
import { useTheme } from 'providers/Theme';

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const MONTH_MS = 30 * DAY_MS;
const YEAR_MS = 365 * DAY_MS;

export const formatCompactTimeAgo = (timestamp, now = Date.now()) => {
  if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return null;
  const diffMs = Math.max(0, now - timestamp);

  if (diffMs < MINUTE_MS) return 'now';
  if (diffMs < HOUR_MS) return `${Math.floor(diffMs / MINUTE_MS)}m`;
  if (diffMs < DAY_MS) return `${Math.floor(diffMs / HOUR_MS)}h`;
  if (diffMs < MONTH_MS) return `${Math.floor(diffMs / DAY_MS)}d`;
  if (diffMs < YEAR_MS) return `${Math.floor(diffMs / MONTH_MS)}mo`;
  return `${Math.floor(diffMs / YEAR_MS)}y`;
};

// Shared 60s ticker so many sidebar rows don't each allocate an interval
const listeners = new Set();
let sharedInterval = null;

const subscribeTick = (cb) => {
  listeners.add(cb);
  if (!sharedInterval && typeof window !== 'undefined') {
    sharedInterval = window.setInterval(() => {
      const now = Date.now();
      listeners.forEach((listener) => listener(now));
    }, MINUTE_MS);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && sharedInterval) {
      window.clearInterval(sharedInterval);
      sharedInterval = null;
    }
  };
};

const TimeAgo = ({ timestamp, className = '' }) => {
  const { theme } = useTheme();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (typeof timestamp !== 'number' || !Number.isFinite(timestamp)) return undefined;
    setNow(Date.now());
    return subscribeTick(setNow);
  }, [timestamp]);

  const label = formatCompactTimeAgo(timestamp, now);
  if (!label) return null;

  return (
    <span
      className={`sidebar-time-ago pl-1.5 flex-shrink-0 select-none text-left tabular-nums ${className}`}
      style={{
        fontSize: '11px',
        minWidth: '30px',
        color: theme.colors.text.muted
      }}
      title={new Date(timestamp).toLocaleString()}
      data-testid="sidebar-time-ago"
    >
      {label}
    </span>
  );
};

export default React.memo(TimeAgo);
