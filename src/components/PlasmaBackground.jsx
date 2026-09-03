import { useEffect, useRef } from 'react'

import {
  PLASMA_BASE_SCALE,
  PLASMA_FRAME_MS,
  PLASMA_MIN_SCALE,
  PLASMA_SLOW_FRAME_MS,
} from '@/constants/constants'
import { PLASMA_FRAGMENT_SHADER, PLASMA_VERTEX_SHADER } from '@/constants/shaders'

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(sh))
    gl.deleteShader(sh)
    return null
  }
  return sh
}

export default function PlasmaBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl =
      canvas.getContext('webgl', { antialias: false, depth: false, alpha: false }) ||
      canvas.getContext('experimental-webgl')
    if (!gl) return

    const prog = gl.createProgram()
    const vs = compile(gl, gl.VERTEX_SHADER, PLASMA_VERTEX_SHADER)
    const fs = compile(gl, gl.FRAGMENT_SHADER, PLASMA_FRAGMENT_SHADER)
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      gl.deleteProgram(prog)
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    )
    const loc = gl.getAttribLocation(prog, 'position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_resolution')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    let dirty = true
    let scale = PLASMA_BASE_SCALE
    const resize = () => {
      dirty = true
    }
    const applySize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale))
      const h = Math.max(1, Math.round(canvas.clientHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      dirty = false
    }
    applySize()
    window.addEventListener('resize', resize)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let lastDraw = 0
    const start = performance.now()

    let watchStart = 0
    let slowFrames = 0
    let totalFrames = 0

    const render = (now) => {
      raf = requestAnimationFrame(render)

      if (reduce) {
        if (dirty) applySize()
        gl.uniform1f(uTime, 8)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        cancelAnimationFrame(raf)
        raf = 0
        return
      }

      if (lastDraw && now - lastDraw < PLASMA_FRAME_MS) return
      const gap = lastDraw ? now - lastDraw : PLASMA_FRAME_MS
      lastDraw = now

      if (dirty) applySize()
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      if (scale > PLASMA_MIN_SCALE && now - start > 1500 && now - start < 8000) {
        if (!watchStart) watchStart = now
        totalFrames++
        if (gap > PLASMA_SLOW_FRAME_MS) slowFrames++
        if (now - watchStart > 1200 && totalFrames >= 24) {
          if (slowFrames / totalFrames > 0.5) {
            scale = Math.max(PLASMA_MIN_SCALE, +(scale - 0.15).toFixed(2))
            dirty = true
          }
          watchStart = 0
          slowFrames = 0
          totalFrames = 0
        }
      }
    }
    raf = requestAnimationFrame(render)

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf)
        raf = 0
      } else if (!raf && !reduce) {
        lastDraw = 0
        raf = requestAnimationFrame(render)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full"
    />
  )
}
