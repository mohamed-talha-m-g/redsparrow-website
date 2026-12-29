import { useEffect, useRef } from 'react';
import { KEEP_COLOURS } from '../keepColours.js';

/* A flat background colour drawn on a canvas, behind the element it is placed in. Dark modes that repaint the page
   leave canvases alone. Other browsers don't need it, so they get nothing here and use the colours in styles.css. */
export default function Fill({ colour }) {
  const ref = useRef(null);
  useEffect(() => {
    const pen = ref.current?.getContext('2d');
    if (!pen) return;
    pen.fillStyle = colour;
    pen.fillRect(0, 0, 16, 16);
  }, [colour]);
  return KEEP_COLOURS ? <canvas ref={ref} className="fill" width="16" height="16" aria-hidden="true" /> : null;
}
