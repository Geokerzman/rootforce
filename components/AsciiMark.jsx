import { useId } from 'react';

export default function AsciiMark() {
  const pattern = useId();
  return <svg className="ascii-mark" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
    <defs>
      <pattern id={pattern} width="66" height="28" patternUnits="userSpaceOnUse">
        <g fill="currentColor" fontFamily="monospace" fontSize="7.5">
          <text y="6">.::+xx##%+=::.</text><text y="13">:+**##%x/::...</text>
          <text y="20">/x#%@*+::..://</text><text y="27">#%#+/:...::+x#</text>
        </g>
      </pattern>
    </defs>
    <rect x="-66" y="-28" width="612" height="536" fill={`url(#${pattern})`} />
  </svg>;
}
