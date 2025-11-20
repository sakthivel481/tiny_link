import { NextResponse } from 'next/server'
import prismaClient from '../../lib/prisma'

export async function GET(request: Request, { params }: { params: { code: string } }) {
  const { code } = params
  const link = await prismaClient.link.findUnique({ where: { code } })
  if (!link) {
    return new NextResponse('Not found', { status: 404 })
  }
  // update clicks and lastClicked
  await prismaClient.link.update({
    where: { code },
    data: { clicks: { increment: 1 }, lastClicked: new Date() }
  })
  return NextResponse.redirect(link.target, 302)
}
