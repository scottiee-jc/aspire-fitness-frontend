export default function AspireLogoIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      style={{ width: '32px', height: '32px' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dumbbell representing strength */}
      {/* Left weight */}
      <rect x="6" y="18" width="8" height="12" rx="2" fill="white" />
      {/* Center bar */}
      <rect x="16" y="21" width="16" height="6" rx="3" fill="white" />
      {/* Right weight */}
      <rect x="34" y="18" width="8" height="12" rx="2" fill="white" />
      {/* Upward arrow for growth */}
      <polygon
        points="24,8 28,14 25,14 25,16 23,16 23,14 20,14"
        fill="white"
      />
    </svg>
  );
}
