// Rebuild the editorial plates with node scripts/blog-covers.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const names = Object.keys(JSON.parse(readFileSync('lib/blog/en.json')));
const shapes = [
  (x,y,z) => Math.abs(x+y+z) > 2 && Math.max(Math.abs(x),Math.abs(y),Math.abs(z)) === 4,
  (x,y,z) => x*x+y*y <= 17 && z%3 === 0,
  (x,y,z) => Math.abs(x) <= 1 && (Math.abs(y) <= 1 || (z >= 0 && Math.abs(y) <= 4-z)),
  (x,y,z) => Math.abs(x) <= 1 && (z <= 0 || (Math.abs(y) <= 3 && Math.max(Math.abs(y),z-1) === 3)),
  (x,y,z) => [x,y,z].filter(v => Math.abs(v)>=3).length >= 2,
  (x,y,z) => Math.max(Math.abs(x),Math.abs(y)) === Math.max(1,Math.ceil(z*.8+1)),
  (x,y,z) => Math.abs(x)<2 && (z>=2 || Math.abs(y)>=3),
  (x,y,z) => Math.abs(y)>0 && z<= (y>0?2:x),
  (x,y,z) => Math.abs(z)<=1 && (Math.abs(x)<=1 || Math.abs(y)<=1) || Math.abs(x)<=1 && Math.abs(y)<=1,
  (x,y,z) => Math.abs(x)<=3 && z<=y,
  (x,y,z) => Math.abs(x)<2 && (Math.abs(Math.hypot(y+1,z-1)-3)<.7 || (y>=1 && z===-y)),
  (x,y,z) => Math.abs(y)<=1 && (Math.abs(z)<=1 || (x>=0 && Math.abs(z)<=4-x)),
  (x,y,z) => Math.abs(Math.hypot(y,z)-3.6)<.6 && Math.abs(x)<2 || x===1 && (y===0 && z>=0 && z<3 || z===0 && y>=0 && y<3),
  (x,y,z) => Math.abs(x)<=3 && Math.abs(y)<=3 && z%2===0 && z<=2,
  (x,y,z) => Math.abs(x)<2 && (y<=-2 && z<=0 || y>=1 && z<=3),
  (x,y,z) => Math.abs(x)<=1 && Math.max(Math.abs(y),Math.abs(z))<=3 && (Math.max(Math.abs(y),Math.abs(z))===3 || Math.abs(Math.hypot(y,z)-1.4)<.5),
  (x,y,z) => z===-4 || Math.abs(x)+Math.abs(y) <= 2-z && z>=-1 || Math.abs(x)<=1 && Math.abs(y)<=1,
  (x,y,z) => Math.max(Math.abs(x),Math.abs(y))<=3 && (z<=-1 || (z<=2 && x+y>=1)),
  (x,y,z) => Math.abs(x)<=1 && (Math.abs(z)<=1 && y<=1 || y>=1 && Math.abs(z)<=5-y),
  (x,y,z) => Math.abs(x)<=1 && Math.abs(y)<=2 && (Math.abs(y)===2 || Math.abs(z)===4 || z===-2),
  (x,y,z) => z>=0 ? x*x+y*y+(z-1)*(z-1)<=9 : Math.abs(x)<=1 && Math.abs(y)<=1,
  (x,y,z) => Math.max(Math.abs(x),Math.abs(y))===3 && (z<=0 || (x+y)%2===0 && z<=3-Math.abs(x-y)/2),
  (x,y,z) => Math.abs(x)<2 && (Math.abs(y-z)<=1 || Math.abs(y+z)<=1),
  (x,y,z) => Math.abs(x)<=Math.max(0,y) && Math.abs(z)<=Math.max(0,y) || Math.abs(x)<=1 && Math.abs(z)<=1 && y<0,
  // Two colleagues.
  (x,y,z) => {
    const r = Math.hypot(x, Math.abs(y) - 2.5);
    return z >= 1 ? r*r + (z-2.5)**2 < 3.5 : r <= 2.4 && (z < -1 || r < 1.8);
  },
  // A pair of code brackets and a forward slash.
  (x,y,z) => Math.abs(y)<=1 && (Math.abs(x)===8-Math.abs(z) && Math.abs(z)<=3 || x===Math.round(z/3)),
];
for (const [i,name] of names.entries()) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  const bg = ['#e8442a','#191b20','#d8d8cf'][i%3];
  const ink = i%3===1 ? '#eee' : '#121316';
  const palette = [['#faf9ef','#bec0bc','#828588'],['#43464c','#222429','#101114'],['#ff7651','#ee4224','#a32617']];
  let svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M0 5H10M5 0V10" stroke="${ink}" opacity=".28" stroke-width="2"/></pattern></defs>
    <rect width="100%" height="100%" fill="${bg}"/><rect width="100%" height="100%" fill="url(#grid)"/>`;
  const cells=[];
  const width = name === 'why-hire-developers' ? 8 : 4;
  for(let x=-width;x<=width;x++) for(let y=-4;y<=4;y++) for(let z=-4;z<=4;z++) {
    if(shapes[i](x,y,z)) cells.push([x,y,z]);
  }
  cells.sort(([a,b,c],[x,y,z])=>a+b+c-x-y-z);
  for(const [x,y,z] of cells) {
    const stripe = name === 'will-ai-replace-workers' ? y<0 : name === 'why-hire-developers' ? Math.abs(x)<2
      : i===0 ? x+y+z<0 : (z===0 || (i===2 && z<0));
    const [top,left,right]=palette[stripe ? (i%3===0?1:2) : 0];
    svg+=`<g transform="translate(${600+(x-y)*23} ${315+(x+y)*12-z*26})" stroke="#101114" stroke-width="1.6" stroke-linejoin="round"><path fill="${top}" d="M-23 -13l23 -12 23 12 -23 12Z"/><path fill="${left}" d="M-23 -13l23 12v26l-23 -12Z"/><path fill="${right}" d="M23 -13l-23 12v26l23 -12Z"/></g>`;
  }
  for(let j=0;j<14;j++) svg+=`<path d="M${60+j*7} 556v30" stroke="${ink}" stroke-width="${1+(i+j*j)%6}"/>`;
  svg+=`<text x="54" y="84" font-family="monospace" font-size="29" fill="${ink}">[ RF / ${String(i+1).padStart(2,'0')} ]</text><text x="1140" y="586" text-anchor="end" font-family="monospace" font-size="29" fill="${ink}">&lt;/&gt;</text></svg>`;
  await sharp(Buffer.from(svg)).png({palette:true}).toFile('public/blog/'+name+'.png');
}
