// The Snack Smart Vending mark: one continuous line (small coil, floor, bottle, crisp packet, big coil),
// traced from their logo file into a single path (design/lab/trace.py). VIEWBOX is the mark's own box.
import raw from '../../public/media/mark.svg?raw';

export const MARK_D = (raw.match(/ d="([^"]+)"/) || [])[1] || '';
export const MARK_VIEWBOX = '231 -7 817 501';
export const MARK_STROKE = 9.5;
export const FLOOR_Y = 480; // the line the bottle and packet stand on

// Split the path where the packet's right wall meets the floor, so the big coil can turn on its own.
function split(d: string) {
  const segs = d.replace(/^M/, '').split('C');
  const start = segs.shift()!.trim();
  let best = -1, bestDist = Infinity;
  segs.forEach((s, i) => {
    const n = s.trim().split(/\s+/).map(Number);
    const x = n[4], y = n[5];
    if (i > segs.length * 0.55) {
      const dist = Math.hypot(x - 911, y - 479);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
  });
  const head = 'M' + start + segs.slice(0, best + 1).map((s) => 'C' + s).join('');
  const n = segs[best].trim().split(/\s+/);
  const tail = `M${n[4]} ${n[5]}` + segs.slice(best + 1).map((s) => 'C' + s).join('');
  return { head, tail };
}
export const { head: MARK_BODY_D, tail: MARK_COIL_D } = split(MARK_D);
export const COIL_CENTRE = { x: 803, y: 326 };
