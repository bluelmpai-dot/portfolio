"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";

const STAMP_SRC = "/stamp-girl.png";
const STAMP_WIDTH = 752;
const STAMP_HEIGHT = 936;
const MAX_PIXEL_RATIO = 2;

const VERTEX_SHADER = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

/**
 * A puppet warp: soft regions of the picture bend around pivots, so she moves with no cut edges.
 * Positions are shares of the picture's size, measured from its top left.
 */
const FRAGMENT_SHADER = `
precision highp float;
uniform sampler2D stamp;
uniform float time;
varying vec2 uv;

const vec2 PICTURE = vec2(${STAMP_WIDTH}.0, ${STAMP_HEIGHT}.0);

float region(vec2 p, vec2 center, vec2 radius) {
  return 1.0 - smoothstep(0.55, 1.0, length((p - center) / radius));
}

vec2 turn(vec2 p, vec2 pivot, float angle) {
  vec2 q = (p - pivot) * PICTURE;
  float c = cos(angle);
  float s = sin(angle);
  return pivot + vec2(c * q.x - s * q.y, s * q.x + c * q.y) / PICTURE;
}

vec3 eyelid(vec3 color, vec2 p, vec2 eye, vec2 radius, float closed) {
  float lid = region(p, eye, radius) * closed;
  color = mix(color, texture2D(stamp, p + vec2(0.0, 0.024)).rgb, lid);
  float across = p.x - eye.x;
  float lash = lid * (1.0 - smoothstep(0.002, 0.0055, abs(p.y - eye.y - 0.005 + 5.0 * across * across)));
  return mix(color, vec3(0.05), lash);
}

void main() {
  vec2 p = uv;

  // Breathing: the chest and shoulders rise and fall from the waist.
  float chest = region(p, vec2(0.74, 0.5), vec2(0.24, 0.24));
  p.y = 0.72 + (p.y - 0.72) / (1.0 + 0.012 * sin(time * 1.25) * chest);

  // The head turns slowly around the neck, with a small nod.
  float head = region(p, vec2(0.71, 0.19), vec2(0.21, 0.2));
  p = turn(p, vec2(0.73, 0.335), (0.035 * sin(time * 0.55) + 0.012 * sin(time * 1.3 + 1.0)) * head);
  p.y += 0.003 * sin(time * 0.9) * head;

  // The loose lock of hair lags behind the head.
  p.x += 0.006 * sin(time * 1.1 - 0.8) * region(p, vec2(0.84, 0.29), vec2(0.06, 0.06));

  // The fan flutters around the hand, quicker in bursts, and stops short of her body.
  float fan = region(p, vec2(0.47, 0.57), vec2(0.17, 0.19)) * (1.0 - smoothstep(0.57, 0.63, p.x));
  float burst = smoothstep(-0.2, 0.6, sin(time * 0.35));
  p = turn(p, vec2(0.43, 0.67), (0.05 + 0.05 * burst) * sin(time * 2.6) * fan);

  vec3 color = texture2D(stamp, p).rgb;

  // A blink every few seconds.
  float beat = fract(time / 4.7);
  float closed = smoothstep(0.0, 0.012, beat) * (1.0 - smoothstep(0.024, 0.042, beat));
  color = eyelid(color, p, vec2(0.634, 0.232), vec2(0.024, 0.021), closed);
  color = eyelid(color, p, vec2(0.7, 0.2295), vec2(0.034, 0.017), closed);

  gl_FragColor = vec4(color, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Links the warp and draws a full-picture quad. Returns null where WebGL can't run it. */
function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  return gl.getUniformLocation(program, "time");
}

/**
 * The woman from the stamp, gently alive: she breathes, turns her head, blinks and flutters her
 * fan. The plain image stays underneath, so without WebGL she is simply still, and reduced motion
 * keeps her still too.
 */
export function AnimatedStamp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;
    const timeUniform = createProgram(gl);
    if (!timeUniform) return;

    let raf = 0;
    let visible = false;
    let ready = false;

    const draw = (seconds: number) => {
      gl.uniform1f(timeUniform, seconds);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (visible && ready && !reduceMotion && !raf) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      canvas.width = Math.max(1, Math.round(rect.width * ratio));
      canvas.height = Math.max(1, Math.round(rect.height * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (ready) draw(performance.now() / 1000);
    };

    const picture = new window.Image();
    picture.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      ready = true;
      draw(0);
      canvas.style.opacity = "1";
      start();
    };
    picture.src = STAMP_SRC;

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Only moves while on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(canvas);

    return () => {
      picture.onload = null;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, [reduceMotion]);

  return (
    <div className={styles.stampTilt}>
      <div className={styles.stamp}>
        <div className={styles.stampPicture}>
          <Image
            src={STAMP_SRC}
            alt="Ink illustration from a vintage Myanmar postage stamp: a woman in traditional dress, seated, holding a fan"
            width={STAMP_WIDTH}
            height={STAMP_HEIGHT}
            unoptimized
            className={styles.stampImage}
          />
          <canvas ref={canvasRef} className={styles.stampCanvas} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
