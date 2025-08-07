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

    const studentData = await db.user.findUnique({
      where: { id: user.userId },
      include: {
        student: true,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        student: {
          select: {
            studentId: true,
            admissionNo: true,
            class: true,
            section: true,
            rollNumber: true,
          },
        },
      },
    })

    if (!studentData || !studentData.student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    return NextResponse.json(studentData)
  } catch (error) {
    console.error('Error fetching student profile:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}