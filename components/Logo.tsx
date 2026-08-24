import { classNames } from '@/lib/format';

interface LogoProps {
  className?: string;
  mark?: boolean;
}

/**
 * The Кусь mark: a circle with one deliberate arc removed — a single,
 * confident "bite" — rendered small and quiet next to the wordmark.
 * No teeth, no mouth, no cartoon: just a clean negative-space cut.
 */
export default function Logo({ className, mark = true }: LogoProps) {
  return (
    <span className={classNames('inline-flex items-center gap-2 select-none', className)}>
      {mark && (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M11 1a10 10 0 1 1-7.5 3.4c1.8 1.4 2.6 2.9 1.9 4.4-.9 1.9.6 3.6 2.6 2.9 1.7-.6 2.1-2.3 1.3-3.8-.9-1.7.2-3.4 2-3.9A10 10 0 0 1 11 1Z"
            fill="#FF4D2E"
          />
        </svg>
      )}
      <span className="font-display font-semibold tracking-tightest text-xl leading-none">
        Кусь
      </span>
    </span>
  );
}
