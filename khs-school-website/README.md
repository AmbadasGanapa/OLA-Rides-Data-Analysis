# KHS - Kiran High School Website

A comprehensive school management system built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## 🏫 Features

### Public Website
- **Modern Homepage** - Attractive landing page with school highlights
- **About Page** - School mission, vision, history, and leadership team
- **Facilities** - Showcase of school infrastructure and amenities
- **Events** - Dynamic events calendar and announcements
- **Academics** - Academic programs and curriculum information
- **Departments** - Various academic departments
- **Admission** - Admission process and requirements
- **Placements** - Career guidance and placement information

### Authentication System
- **Multi-role Login** - Separate authentication for Students, Teachers, and Admin
- **JWT-based Security** - Secure token-based authentication
- **Protected Routes** - Role-based access control

### Student Dashboard
- **Academic Overview** - GPA tracking and recent grades
- **Payment Management** - Fee payment with receipts
- **Payment History** - Complete payment records and status tracking
- **Quick Actions** - Easy access to transcripts, schedules, and performance
- **Event Updates** - Upcoming school events and announcements

### Payment System
- **Multiple Payment Methods** - Card, UPI, Bank Transfer, Net Banking
- **Payment Processing** - Secure payment handling with receipts
- **Payment Tracking** - Real-time status updates and history
- **Fee Management** - Various fee types (Tuition, Library, Sports, etc.)

## 🚀 Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Heroicons
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT with HTTP-only cookies
- **Payments**: Simulated payment processing (ready for real gateway integration)

## 📋 Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd khs-school-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 Demo Accounts

The system comes with pre-seeded demo accounts:

### Student Account
- **Email**: `student@khs.edu`
- **Password**: `password123`
- **Features**: View grades, make payments, access student dashboard

### Teacher Account
- **Email**: `teacher@khs.edu`
- **Password**: `password123`
- **Features**: Manage classes, record grades, view student progress

### Admin Account
- **Email**: `admin@khs.edu`
- **Password**: `password123`
- **Features**: Complete school management access

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── (pages)/           # Public pages
│   ├── api/               # API routes
│   ├── dashboard/         # Protected dashboard pages
│   └── login/             # Authentication pages
├── components/            # Reusable React components
├── lib/                   # Utility functions and configurations
│   ├── auth.ts           # Authentication utilities
│   └── db.ts             # Database connection
└── middleware.ts          # Route protection middleware

prisma/
├── schema.prisma          # Database schema
└── seed.ts               # Database seeding script
```

## 🗄️ Database Schema

The system includes comprehensive models for:

- **Users** - Students, Teachers, and Admin accounts
- **Students** - Student profiles and academic information
- **Teachers** - Faculty profiles and subjects
- **Courses** - Academic courses and curriculum
- **Grades** - Student performance tracking
- **Payments** - Fee management and payment processing
- **Events** - School events and announcements
- **Facilities** - School infrastructure information

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:seed` - Seed database with demo data

## 🌟 Key Features Implemented

### Authentication & Security
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Protected routes with middleware
- ✅ Secure password hashing

### Student Management
- ✅ Student dashboard with academic overview
- ✅ Grade tracking and GPA calculation
- ✅ Payment management system
- ✅ Receipt generation

### Payment System
- ✅ Multiple payment methods
- ✅ Payment status tracking
- ✅ Transaction history
- ✅ Automatic receipt generation

### User Interface
- ✅ Modern, responsive design
- ✅ Mobile-friendly interface
- ✅ Intuitive navigation
- ✅ Consistent design system

## 🚧 Future Enhancements

### Teacher Dashboard (Pending)
- Class management
- Grade recording interface
- Attendance tracking
- Student progress reports

### Admin Dashboard (Pending)
- School-wide analytics
- User management
- System configuration
- Report generation

### Additional Features
- Real payment gateway integration (Stripe/Razorpay)
- Email notifications
- File upload for assignments
- Calendar integration
- Mobile app support

## 💳 Payment Integration

The current implementation uses a simulated payment system. To integrate with real payment gateways:

1. **Stripe Integration**
   - Add Stripe SDK
   - Configure webhook endpoints
   - Update payment processing logic

2. **Razorpay Integration** (for Indian market)
   - Add Razorpay SDK
   - Configure payment options
   - Handle payment callbacks

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- HTTP-only cookies for token storage
- Role-based route protection
- SQL injection prevention with Prisma
- XSS protection with Next.js

## 📱 Responsive Design

The website is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For technical support or questions about the system:
- Email: support@kiranhighschool.edu
- Phone: +91 98765 43210

## 📄 License

This project is for educational purposes. All rights reserved.

---

**Built with ❤️ for Kiran High School**
