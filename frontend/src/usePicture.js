import { useEffect } from 'react';
import { KEEP_COLOURS } from './keepColours.js';

/* Redraws an SVG's shapes on canvases inside the same SVG, in browsers that would repaint them (see keepColours.js).
   Neighbouring shapes share one canvas in their own group, so the group's animations keep working. */

const SVG = 'http://www.w3.org/2000/svg';

function outline(shape) {
  const n = (name) => Number(shape.getAttribute(name) ?? 0);
  if (shape.tagName === 'path') return new Path2D(shape.getAttribute('d'));
  const path = new Path2D();
  if (shape.tagName === 'circle') path.arc(n('cx'), n('cy'), n('r'), 0, Math.PI * 2);
  else path.roundRect(n('x'), n('y'), n('width'), n('height'), n('rx'));
  return path;
}

// Turns a fill or stroke into something a canvas can use, including this site's simple gradients.
function paint(pen, value, box) {
  const id = /url\(["']?#([^"')]+)/.exec(value)?.[1];
  if (!id) return value;
  const def = document.getElementById(id);
  const at = (name, fallback) => Number(def.getAttribute(name) ?? fallback);
  const x = (part) => box.x + part * box.width;
  const y = (part) => box.y + part * box.height;
  const gradient =
    def.tagName === 'radialGradient'
      ? pen.createRadialGradient(x(0.5), y(0.5), 0, x(0.5), y(0.5), box.width / 2)
      : pen.createLinearGradient(x(at('x1', 0)), y(at('y1', 0)), x(at('x2', 1)), y(at('y2', 0)));
  for (const stop of def.children) {
    const alpha = Math.round(Number(stop.getAttribute('stop-opacity') ?? 1) * 255);
    gradient.addColorStop(Number(stop.getAttribute('offset')), stop.getAttribute('stop-color') + alpha.toString(16).padStart(2, '0'));
  }
  return gradient;
}

function draw(shapes, scale) {
  const items = shapes.map((shape) => {
    const style = getComputedStyle(shape);
    return { shape, box: shape.getBBox(), style, line: style.stroke === 'none' ? 0 : parseFloat(style.strokeWidth) };
  });
  const left = Math.min(...items.map((i) => i.box.x - i.line));
  const top = Math.min(...items.map((i) => i.box.y - i.line));
  const width = Math.max(...items.map((i) => i.box.x + i.box.width + i.line)) - left;
  const height = Math.max(...items.map((i) => i.box.y + i.box.height + i.line)) - top;

  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const pen = canvas.getContext('2d');
  pen.scale(canvas.width / width, canvas.height / height);
  pen.translate(-left, -top);
  for (const { shape, box, style, line } of items) {
    const path = outline(shape);
    pen.globalAlpha = Number(style.opacity);
    if (style.fill !== 'none') {
      pen.fillStyle = paint(pen, style.fill, box);
      pen.fill(path);
    }
    if (line) {
      pen.strokeStyle = paint(pen, style.stroke, box);
      pen.lineWidth = line;
      pen.lineCap = style.strokeLinecap;
      pen.lineJoin = style.strokeLinejoin;
      pen.setLineDash(style.strokeDasharray === 'none' ? [] : style.strokeDasharray.split(',').map(parseFloat));
      pen.stroke(path);
    }
  }

  const holder = document.createElementNS(SVG, 'foreignObject');
  for (const [name, value] of Object.entries({ x: left, y: top, width, height })) holder.setAttribute(name, value);
  holder.append(canvas);
  return holder;
}

export default function usePicture(ref) {
  useEffect(() => {
    if (!KEEP_COLOURS) return undefined;
    const svg = ref.current;
    if (!svg.getBoundingClientRect().width) return undefined; // not shown at this screen size
    const scale = (Math.max(svg.getBoundingClientRect().width, 24) * window.devicePixelRatio * 1.3) / svg.viewBox.baseVal.width;
    // Shapes that move or fade by themselves (data-live) and masked ones stay as they are.
    const shapes = [...svg.querySelectorAll('path, rect, circle')].filter((s) => !s.closest('defs, mask, [mask], [data-live]'));
    const runs = [];
    for (const shape of shapes) {
      const run = runs.at(-1);
      if (run && run.at(-1).nextElementSibling === shape) run.push(shape);
      else runs.push([shape]);
    }
    const holders = runs.map((run) => {
      const holder = draw(run, scale);
      run[0].before(holder);
      return holder;
    });
    for (const shape of shapes) shape.style.display = 'none';
    return () => {
      for (const holder of holders) holder.remove();
      for (const shape of shapes) shape.style.display = '';
    };
  }, [ref]);
}
