/** الشعار: دمبل نصفه أحمر */
export function Logo() {
  return (
    <svg viewBox="0 0 48 32" aria-hidden="true">
      <path d="M12 16h24" stroke="currentColor" strokeWidth="5" />
      <rect x="1" y="9" width="5" height="14" rx="1.5" fill="currentColor" /><rect x="7" y="3" width="7" height="26" rx="2" fill="currentColor" />
      <rect x="34" y="3" width="7" height="26" rx="2" className="logo-red" /><rect x="42" y="9" width="5" height="14" rx="1.5" className="logo-red" />
    </svg>
  );
}
