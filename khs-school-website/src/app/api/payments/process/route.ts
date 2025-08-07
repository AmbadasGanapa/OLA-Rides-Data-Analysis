import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = verifyToken(token)
    if (!user || user.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { paymentId, paymentMethod } = await request.json()

    if (!paymentId || !paymentMethod) {
      return NextResponse.json(
        { error: 'Payment ID and payment method are required' },
        { status: 400 }
      )
    }

    // First get the student record
    const student = await db.user.findUnique({
      where: { id: user.userId },
      include: { student: true },
    })

    if (!student || !student.student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Find the payment record
    const payment = await db.payment.findUnique({
      where: { 
        id: paymentId,
        studentId: student.student.id,
      },
    })

    if (!payment) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 })
    }

    if (payment.status === 'PAID') {
      return NextResponse.json({ error: 'Payment already completed' }, { status: 400 })
    }

    // Simulate payment processing
    // In a real application, you would integrate with a payment gateway like Stripe, Razorpay, etc.
    const paymentSuccessful = Math.random() > 0.1 // 90% success rate for demo

    if (!paymentSuccessful) {
      return NextResponse.json({ error: 'Payment failed. Please try again.' }, { status: 400 })
    }

    // Update payment status
    const updatedPayment = await db.payment.update({
      where: { id: paymentId },
      data: {
        status: 'PAID',
        paymentMethod,
        paidDate: new Date(),
      },
    })

    // Generate a receipt (in a real app, you might want to create a separate receipt table)
    const receiptData = {
      paymentId: updatedPayment.id,
      receiptNo: updatedPayment.receiptNo,
      amount: updatedPayment.amount,
      description: updatedPayment.description,
      paymentMethod,
      paidDate: updatedPayment.paidDate,
      studentName: `${student.firstName} ${student.lastName}`,
      studentId: student.student.studentId,
    }

    return NextResponse.json({
      message: 'Payment processed successfully',
      payment: updatedPayment,
      receipt: receiptData,
    })
  } catch (error) {
    console.error('Payment processing error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}