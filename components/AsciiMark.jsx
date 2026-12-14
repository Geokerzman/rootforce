import AsciiObject from '@/components/AsciiObject';

// The rootforce symbol as a turning 3D ASCII object.
export default function AsciiMark({ className = '', cols = 52, rows = 26, phase = 0 }) {
  return <AsciiObject shape="mark" motion="mark" cols={cols} rows={rows} scale={rows * .4} phase={phase} className={`ascii-mark ${className}`} />;
}
