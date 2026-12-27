import AsciiObject from '@/components/AsciiObject';

const SHAPES = { redesign: 'redesign', design: 'design', '</>': 'code', repair: 'repair', automation: 'automation', '◎': 'ads', consulting: 'consulting' };

export default function ServiceIcon3D({ glyph, phase = 0 }) {
  return <AsciiObject shape={SHAPES[glyph] || 'mark'} cols={44} rows={22} scale={22 * .4} phase={phase} className="service-object" />;
}
