import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'fs'
import { resolve } from 'path'

const VERCEL_JSON = resolve(process.cwd(), 'vercel.json')

describe('vercel.json — SPA routing config', () => {
  it('vercel.json phải tồn tại', () => {
    expect(existsSync(VERCEL_JSON)).toBe(true)
  })

  it('phải có rewrites để SPA hoạt động khi truy cập trực tiếp URL', () => {
    const config = JSON.parse(readFileSync(VERCEL_JSON, 'utf-8'))
    expect(config.rewrites).toBeDefined()
    expect(Array.isArray(config.rewrites)).toBe(true)
    expect(config.rewrites.length).toBeGreaterThan(0)
  })

  it('rewrite phải redirect tất cả route về index.html', () => {
    const config = JSON.parse(readFileSync(VERCEL_JSON, 'utf-8'))
    const catchAll = config.rewrites.find(
      r => r.destination === '/index.html'
    )
    expect(catchAll).toBeDefined()
    // source phải bắt tất cả route (ví dụ: "/(.*)" hoặc "**")
    expect(catchAll.source).toMatch(/\.\*|\*\*/)
  })
})
