import { NextResponse } from 'next/server'
import prismaClient from '../../../../lib/prisma'

export async function GET(request: Request, { params }: { params: { code: string } }) {
  const { code } = params
  const link = await prismaClient.link.findUnique({ where: { code } })
  if (!link) return NextResponse.json({ message: 'not found' }, { status: 404 })
  return NextResponse.json(link)
}

export async function DELETE(request: Request, { params }: { params: { code: string } }) {
  const { code } = params
  try {
    const deleted = await prismaClient.link.delete({ where: { code } })
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ message: 'not found' }, { status: 404 })
  }
}
