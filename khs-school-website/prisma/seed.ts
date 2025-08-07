import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Hash password for demo accounts
  const hashedPassword = await bcrypt.hash('password123', 12)

  // Create demo admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@khs.edu',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      phone: '+91 98765 43210',
      address: '123 School Admin Street',
      role: 'ADMIN',
      admin: {
        create: {
          adminId: 'ADM001',
          position: 'Principal',
        },
      },
    },
  })

  // Create demo teacher user
  const teacher = await prisma.user.create({
    data: {
      email: 'teacher@khs.edu',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Smith',
      phone: '+91 98765 43211',
      address: '456 Teacher Lane',
      role: 'TEACHER',
      teacher: {
        create: {
          teacherId: 'TCH001',
          qualification: 'M.Sc. Mathematics, B.Ed.',
          experience: 10,
          subjects: '["Mathematics", "Statistics"]',
          joiningDate: new Date('2015-06-01'),
          salary: 75000,
        },
      },
    },
    include: {
      teacher: true,
    },
  })

  // Create demo student user
  const student = await prisma.user.create({
    data: {
      email: 'student@khs.edu',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Doe',
      phone: '+91 98765 43212',
      address: '789 Student Road',
      dateOfBirth: new Date('2008-05-15'),
      role: 'STUDENT',
      student: {
        create: {
          studentId: 'STU001',
          admissionNo: 'KHS2024001',
          class: '10th',
          section: 'A',
          rollNumber: '001',
          guardian: 'Mr. Robert Doe',
          guardianPhone: '+91 98765 43213',
          admissionDate: new Date('2024-04-01'),
          status: 'ACTIVE',
        },
      },
    },
    include: {
      student: true,
    },
  })

  // Create courses
  const mathCourse = await prisma.course.create({
    data: {
      name: 'Mathematics',
      code: 'MATH10A',
      description: 'Advanced Mathematics for Grade 10',
      credits: 4,
      semester: 'Semester 1',
      teacherId: teacher.teacher!.id,
    },
  })

  const scienceCourse = await prisma.course.create({
    data: {
      name: 'Science',
      code: 'SCI10A',
      description: 'General Science for Grade 10',
      credits: 4,
      semester: 'Semester 1',
      teacherId: teacher.teacher!.id,
    },
  })

  // Enroll student in courses
  await prisma.enrollment.createMany({
    data: [
      {
        studentId: student.student!.id,
        courseId: mathCourse.id,
      },
      {
        studentId: student.student!.id,
        courseId: scienceCourse.id,
      },
    ],
  })

  // Create sample grades
  await prisma.grade.createMany({
    data: [
      {
        studentId: student.student!.id,
        courseId: mathCourse.id,
        teacherId: teacher.teacher!.id,
        marks: 85,
        maxMarks: 100,
        examType: 'MIDTERM',
        examDate: new Date('2024-02-15'),
        remarks: 'Excellent performance',
      },
      {
        studentId: student.student!.id,
        courseId: scienceCourse.id,
        teacherId: teacher.teacher!.id,
        marks: 78,
        maxMarks: 100,
        examType: 'MIDTERM',
        examDate: new Date('2024-02-20'),
        remarks: 'Good effort',
      },
    ],
  })

  // Create sample payments
  await prisma.payment.createMany({
    data: [
      {
        studentId: student.student!.id,
        amount: 25000,
        feeType: 'TUITION',
        description: 'Tuition Fee - Semester 1',
        paymentMethod: 'ONLINE',
        receiptNo: 'RCP2024001',
        dueDate: new Date('2024-04-30'),
        paidDate: new Date('2024-04-15'),
        status: 'PAID',
      },
      {
        studentId: student.student!.id,
        amount: 5000,
        feeType: 'LIBRARY',
        description: 'Library Fee - Annual',
        paymentMethod: 'CARD',
        receiptNo: 'RCP2024002',
        dueDate: new Date('2024-05-15'),
        status: 'PENDING',
      },
    ],
  })

  // Create sample events
  await prisma.event.createMany({
    data: [
      {
        title: 'Annual Science Fair 2024',
        description: 'Students showcase their innovative science projects',
        date: new Date('2024-03-15'),
        location: 'School Auditorium',
        category: 'ACADEMIC',
      },
      {
        title: 'Sports Day Championship',
        description: 'Inter-house sports competition',
        date: new Date('2024-03-22'),
        location: 'School Playground',
        category: 'SPORTS',
      },
      {
        title: 'Cultural Fest 2024',
        description: 'Annual cultural celebration with performances',
        date: new Date('2024-04-05'),
        location: 'Main Hall',
        category: 'CULTURAL',
      },
    ],
  })

  // Create sample notices
  await prisma.notice.createMany({
    data: [
      {
        title: 'Summer Vacation Notice',
        content: 'School will be closed from May 1st to June 15th for summer vacation.',
        priority: 'HIGH',
      },
      {
        title: 'Parent-Teacher Meeting',
        content: 'Monthly parent-teacher meeting scheduled for March 30th.',
        priority: 'NORMAL',
        targetRole: 'STUDENT',
      },
      {
        title: 'New Library Books',
        content: 'New collection of books added to the library. Students can check them out.',
        priority: 'LOW',
      },
    ],
  })

  // Create facilities
  await prisma.facility.createMany({
    data: [
      {
        name: 'Science Laboratory',
        description: 'Well-equipped laboratory with modern instruments for physics, chemistry, and biology experiments.',
        category: 'Academic',
        capacity: 40,
      },
      {
        name: 'Computer Lab',
        description: 'Modern computer lab with high-speed internet and latest software.',
        category: 'Technology',
        capacity: 50,
      },
      {
        name: 'Library',
        description: 'Extensive collection of books, journals, and digital resources.',
        category: 'Academic',
        capacity: 100,
      },
      {
        name: 'Sports Complex',
        description: 'Indoor and outdoor sports facilities including basketball, cricket, and badminton.',
        category: 'Sports',
        capacity: 200,
      },
      {
        name: 'Auditorium',
        description: 'Large auditorium for events, performances, and assemblies.',
        category: 'Events',
        capacity: 500,
      },
    ],
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })