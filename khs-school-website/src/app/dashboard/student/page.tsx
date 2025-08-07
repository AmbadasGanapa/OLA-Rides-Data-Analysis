'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  AcademicCapIcon, 
  CurrencyDollarIcon, 
  CalendarDaysIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

interface Grade {
  id: string
  marks: number
  maxMarks: number
  examType: string
  examDate: string
  course: {
    name: string
    code: string
  }
  remarks?: string
}

interface Payment {
  id: string
  amount: number
  feeType: string
  description: string
  status: string
  dueDate: string
  paidDate?: string
  receiptNo: string
}

interface StudentData {
  id: string
  firstName: string
  lastName: string
  email: string
  student: {
    studentId: string
    admissionNo: string
    class: string
    section: string
    rollNumber: string
  }
}

export default function StudentDashboard() {
  const [studentData, setStudentData] = useState<StudentData | null>(null)
  const [grades, setGrades] = useState<Grade[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Fetch student profile
      const profileResponse = await fetch('/api/student/profile')
      if (profileResponse.ok) {
        const profileData = await profileResponse.json()
        setStudentData(profileData)
      }

      // Fetch grades
      const gradesResponse = await fetch('/api/student/grades')
      if (gradesResponse.ok) {
        const gradesData = await gradesResponse.json()
        setGrades(gradesData)
      }

      // Fetch payments
      const paymentsResponse = await fetch('/api/student/payments')
      if (paymentsResponse.ok) {
        const paymentsData = await paymentsResponse.json()
        setPayments(paymentsData)
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const calculateGPA = () => {
    if (grades.length === 0) return 0
    const total = grades.reduce((sum, grade) => sum + (grade.marks / grade.maxMarks) * 4, 0)
    return (total / grades.length).toFixed(2)
  }

  const pendingPayments = payments.filter(p => p.status === 'PENDING')
  const overduePayments = payments.filter(p => p.status === 'OVERDUE')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">KHS</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Student Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {studentData?.firstName} {studentData?.lastName}
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Student Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {studentData?.firstName} {studentData?.lastName}
              </h2>
              <div className="mt-2 space-y-1 text-sm text-gray-600">
                <p>Student ID: {studentData?.student.studentId}</p>
                <p>Class: {studentData?.student.class} - Section {studentData?.student.section}</p>
                <p>Roll Number: {studentData?.student.rollNumber}</p>
                <p>Admission No: {studentData?.student.admissionNo}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{calculateGPA()}</div>
              <div className="text-sm text-gray-600">Current GPA</div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {(pendingPayments.length > 0 || overduePayments.length > 0) && (
          <div className="mb-8">
            {overduePayments.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <ExclamationTriangleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-red-800 font-medium">
                    You have {overduePayments.length} overdue payment(s)
                  </span>
                </div>
              </div>
            )}
            {pendingPayments.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mr-2" />
                  <span className="text-yellow-800 font-medium">
                    You have {pendingPayments.length} pending payment(s)
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Grades */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <AcademicCapIcon className="h-5 w-5 mr-2 text-blue-600" />
                  Recent Grades
                </h3>
                <button className="text-blue-600 text-sm hover:text-blue-700">View All</button>
              </div>
            </div>
            <div className="p-6">
              {grades.length > 0 ? (
                <div className="space-y-4">
                  {grades.slice(0, 5).map((grade) => (
                    <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{grade.course.name}</h4>
                        <p className="text-sm text-gray-600">{grade.examType} - {new Date(grade.examDate).toLocaleDateString()}</p>
                        {grade.remarks && <p className="text-xs text-gray-500">{grade.remarks}</p>}
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">
                          {grade.marks}/{grade.maxMarks}
                        </div>
                        <div className={`text-sm ${grade.marks / grade.maxMarks >= 0.6 ? 'text-green-600' : 'text-red-600'}`}>
                          {((grade.marks / grade.maxMarks) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No grades available</p>
              )}
            </div>
          </div>

          {/* Payment Status */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <CurrencyDollarIcon className="h-5 w-5 mr-2 text-green-600" />
                  Payment Status
                </h3>
                <button className="text-blue-600 text-sm hover:text-blue-700">View All</button>
              </div>
            </div>
            <div className="p-6">
              {payments.length > 0 ? (
                <div className="space-y-4">
                  {payments.slice(0, 5).map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{payment.description}</h4>
                        <p className="text-sm text-gray-600">Due: {new Date(payment.dueDate).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-500">Receipt: {payment.receiptNo}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">
                          ₹{payment.amount.toLocaleString()}
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          payment.status === 'PAID' ? 'bg-green-100 text-green-800' :
                          payment.status === 'OVERDUE' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No payment records</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <DocumentTextIcon className="h-8 w-8 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-900">View Transcript</span>
                </button>
                <button 
                  onClick={() => router.push('/dashboard/student/payments')}
                  className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <CurrencyDollarIcon className="h-8 w-8 text-green-600 mb-2" />
                  <span className="text-sm font-medium text-gray-900">Pay Fees</span>
                </button>
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <CalendarDaysIcon className="h-8 w-8 text-purple-600 mb-2" />
                  <span className="text-sm font-medium text-gray-900">View Schedule</span>
                </button>
                <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <ChartBarIcon className="h-8 w-8 text-orange-600 mb-2" />
                  <span className="text-sm font-medium text-gray-900">Performance</span>
                </button>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <CalendarDaysIcon className="h-5 w-5 mr-2 text-purple-600" />
                Upcoming Events
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">15</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Science Fair 2024</h4>
                    <p className="text-sm text-gray-600">March 15, 2024 - Auditorium</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-green-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">22</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Sports Day</h4>
                    <p className="text-sm text-gray-600">March 22, 2024 - Sports Complex</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">30</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Parent-Teacher Meeting</h4>
                    <p className="text-sm text-gray-600">March 30, 2024 - Classroom</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}