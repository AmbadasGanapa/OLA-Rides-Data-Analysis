import Link from 'next/link'
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">KHS</span>
              </div>
              <span className="text-lg font-bold">Kiran High School</span>
            </div>
            <p className="text-gray-400 text-sm">
              Nurturing minds, building futures. Excellence in education since 1985.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPinIcon className="h-4 w-4 text-blue-400" />
                <span>123 Education Street, Knowledge City, KC 12345</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <PhoneIcon className="h-4 w-4 text-blue-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <EnvelopeIcon className="h-4 w-4 text-blue-400" />
                <span>info@kiranhighschool.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/academics" className="text-gray-400 hover:text-white transition-colors">Academics</Link></li>
              <li><Link href="/admission" className="text-gray-400 hover:text-white transition-colors">Admission</Link></li>
              <li><Link href="/events" className="text-gray-400 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/facilities" className="text-gray-400 hover:text-white transition-colors">Facilities</Link></li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Academic</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/departments" className="text-gray-400 hover:text-white transition-colors">Departments</Link></li>
              <li><Link href="/placements" className="text-gray-400 hover:text-white transition-colors">Placements</Link></li>
              <li><Link href="/library" className="text-gray-400 hover:text-white transition-colors">Library</Link></li>
              <li><Link href="/research" className="text-gray-400 hover:text-white transition-colors">Research</Link></li>
              <li><Link href="/calendar" className="text-gray-400 hover:text-white transition-colors">Academic Calendar</Link></li>
            </ul>
          </div>

          {/* Student Portal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Student Portal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors">Student Login</Link></li>
              <li><Link href="/teacher/login" className="text-gray-400 hover:text-white transition-colors">Teacher Login</Link></li>
              <li><Link href="/admin/login" className="text-gray-400 hover:text-white transition-colors">Admin Login</Link></li>
              <li><Link href="/support" className="text-gray-400 hover:text-white transition-colors">Support</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Kiran High School. All rights reserved. | 
            <Link href="/privacy" className="text-blue-400 hover:text-blue-300 ml-1">Privacy Policy</Link> | 
            <Link href="/terms" className="text-blue-400 hover:text-blue-300 ml-1">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}