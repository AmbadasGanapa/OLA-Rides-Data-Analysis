import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = verifyToken(token)
    if (!user || user.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // First get the student record
    const student = await db.user.findUnique({
      where: { id: user.userId },
      include: { student: true },
    })

    if (!student || !student.student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Get payments for this student
    const payments = await db.payment.findMany({
      where: { studentId: student.student.id },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(payments)
  } catch (error) {
    console.error('Error fetching student payments:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}