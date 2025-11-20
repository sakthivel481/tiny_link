import { NextResponse } from 'next/server'
import prismaClient from '../../../lib/prisma'

export async function GET() {
  const links = await prismaClient.link.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(links)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const target = body.target
    let code = body.code
    if (!target || typeof target !== 'string') {
      return NextResponse.json({ message: 'target is required' }, { status: 400 })
    }
    // basic URL validation
    try {
      new URL(target)
    } catch (e) {
      return NextResponse.json({ message: 'invalid URL' }, { status: 400 })
    }
    if (code) {
      if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
        return NextResponse.json({ message: 'custom code must be 6-8 alphanumeric characters' }, { status: 400 })
      }
      const exists = await prismaClient.link.findUnique({ where: { code } })
      if (exists) return NextResponse.json({ message: 'code already exists' }, { status: 409 })
    } else {
      // generate a code
      code = Math.random().toString(36).slice(2, 10).replace(/[^A-Za-z0-9]/g, '').slice(0,8)
      // ensure uniqueness (very simple loop)
      let attempt = 0
      while (attempt < 5) {
        const e = await prismaClient.link.findUnique({ where: { code } })
        if (!e) break
        code = Math.random().toString(36).slice(2, 10).replace(/[^A-Za-z0-9]/g, '').slice(0,8)
        attempt++
      }
    }

    const created = await prismaClient.link.create({
      data: { code, target }
    })
    return NextResponse.json(created, { status: 201 })
  } catch (e) {
    return NextResponse.json({ message: 'server error' }, { status: 500 })
  }
}
