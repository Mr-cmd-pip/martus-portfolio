import { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
// Slow plasma bands, quantised to four steps and mixed in at <=16% so text stays readable
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 bg;uniform vec3 fg;
void main(){
  vec2 u=gl_FragCoord.xy/r;u.x*=r.x/r.y;
  float v=sin(u.x*6.+t*.6)+sin(u.y*5.-t*.5)+sin((u.x+u.y)*4.+t*.4)+sin(length(u-vec2(1.,.5))*9.-t*.8);
  v=floor((v*.25+.5)*4.)/4.;
  float s=.85+.15*sin(gl_FragCoord.y*3.14159);
  gl_FragColor=vec4(mix(bg,fg,v*.16*s),1.);
}`;
const PIXEL = 6; // CSS pixels per shader pixel
const FRAME_MS = 40; // about 25 fps

// Resolve any CSS color (the minifier turns #FFFFFF into #fff) to 0..1 RGB via a 1px canvas
const probe = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d', { willReadFrequently: true });
function readColor(name) {
  probe.fillStyle = '#000';
  probe.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

/**
 * Low-resolution WebGL plasma behind the hero. Desktop widths only, never under reduced motion;
 * pauses when off screen or the tab is hidden. Everything else falls back to the CSS dot grid.
 */
export default function ShaderBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wide = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    if (!canvas || !wide.matches) return undefined;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return undefined;

    const compile = (type, src) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(program, name);
    const setColors = () => {
      gl.uniform3fv(u('bg'), readColor('--bg-surface'));
      gl.uniform3fv(u('fg'), readColor('--accent'));
    };
    const resize = () => {
      canvas.width = Math.max(1, Math.ceil(canvas.clientWidth / PIXEL));
      canvas.height = Math.max(1, Math.ceil(canvas.clientHeight / PIXEL));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u('r'), canvas.width, canvas.height);
    };

    let frame = 0;
    let last = 0;
    let visible = true;
    const draw = (now) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (now - last >= FRAME_MS) {
        last = now;
        gl.uniform1f(u('t'), now / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    setColors();
    resize();
    start();

    const themes = new MutationObserver(setColors);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    view.observe(canvas);
    document.addEventListener('visibilitychange', start);

    return () => {
      cancelAnimationFrame(frame);
      themes.disconnect();
      sizes.disconnect();
      view.disconnect();
      document.removeEventListener('visibilitychange', start);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full [image-rendering:pixelated] md:block"
    />
  );
}
