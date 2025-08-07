import { 
  BeakerIcon, 
  ComputerDesktopIcon, 
  BookOpenIcon, 
  TrophyIcon,
  MusicalNoteIcon,
  HeartIcon,
  BuildingLibraryIcon,
  AcademicCapIcon 
} from '@heroicons/react/24/outline'

export default function FacilitiesPage() {
  const facilities = [
    {
      name: 'Science Laboratories',
      description: 'Well-equipped physics, chemistry, and biology labs with modern instruments and safety equipment.',
      icon: BeakerIcon,
      color: 'blue',
      features: ['Modern Equipment', 'Safety Protocols', 'Research Support', 'Digital Microscopes'],
      capacity: '40 students per lab'
    },
    {
      name: 'Computer Lab',
      description: 'State-of-the-art computer laboratory with high-speed internet and latest software.',
      icon: ComputerDesktopIcon,
      color: 'green',
      features: ['50+ Computers', 'High-Speed Internet', 'Latest Software', 'Coding Environment'],
      capacity: '50 students'
    },
    {
      name: 'Library',
      description: 'Extensive collection of books, journals, e-books, and digital resources.',
      icon: BookOpenIcon,
      color: 'purple',
      features: ['10,000+ Books', 'Digital Resources', 'Study Areas', 'Research Support'],
      capacity: '100 students'
    },
    {
      name: 'Sports Complex',
      description: 'Indoor and outdoor sports facilities for various games and activities.',
      icon: TrophyIcon,
      color: 'red',
      features: ['Basketball Court', 'Cricket Ground', 'Badminton Court', 'Swimming Pool'],
      capacity: '200 students'
    },
    {
      name: 'Music Room',
      description: 'Dedicated space for music education with instruments and recording equipment.',
      icon: MusicalNoteIcon,
      color: 'yellow',
      features: ['Piano & Keyboards', 'Traditional Instruments', 'Recording Studio', 'Practice Rooms'],
      capacity: '30 students'
    },
    {
      name: 'Health Center',
      description: 'On-campus medical facility with qualified staff for student health and wellness.',
      icon: HeartIcon,
      color: 'pink',
      features: ['Qualified Nurse', 'First Aid', 'Health Records', 'Emergency Care'],
      capacity: 'Emergency care'
    },
    {
      name: 'Auditorium',
      description: 'Large auditorium for events, performances, and assemblies with modern AV equipment.',
      icon: BuildingLibraryIcon,
      color: 'indigo',
      features: ['500 Seats', 'AV Equipment', 'Stage Lighting', 'Sound System'],
      capacity: '500 people'
    },
    {
      name: 'Smart Classrooms',
      description: 'Technology-enabled classrooms with interactive whiteboards and multimedia systems.',
      icon: AcademicCapIcon,
      color: 'cyan',
      features: ['Interactive Boards', 'Projectors', 'Audio Systems', 'Wi-Fi Access'],
      capacity: '40 students per class'
    }
  ]

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; icon: string } } = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-900', icon: 'text-blue-600' },
      green: { bg: 'bg-green-50', text: 'text-green-900', icon: 'text-green-600' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-900', icon: 'text-purple-600' },
      red: { bg: 'bg-red-50', text: 'text-red-900', icon: 'text-red-600' },
      yellow: { bg: 'bg-yellow-50', text: 'text-yellow-900', icon: 'text-yellow-600' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-900', icon: 'text-pink-600' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-900', icon: 'text-indigo-600' },
      cyan: { bg: 'bg-cyan-50', text: 'text-cyan-900', icon: 'text-cyan-600' },
    }
    return colorMap[color] || colorMap.blue
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Facilities</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              State-of-the-art facilities designed to enhance learning, creativity, and overall development
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">World-Class Infrastructure</h2>
            <p className="text-lg text-gray-600">
              Our campus is equipped with modern facilities to support comprehensive education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const colors = getColorClasses(facility.color)
              const IconComponent = facility.icon
              
              return (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`${colors.bg} p-6`}>
                    <div className="flex items-center justify-between mb-4">
                      <IconComponent className={`h-8 w-8 ${colors.icon}`} />
                      <span className={`text-sm font-medium ${colors.text}`}>
                        {facility.capacity}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold ${colors.text} mb-2`}>
                      {facility.name}
                    </h3>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">
                      {facility.description}
                    </p>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {facility.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Additional Services</h2>
            <p className="text-lg text-gray-600">Supporting services to enhance the educational experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Transportation</h3>
              <p className="text-gray-600 text-sm">Safe and reliable bus service covering major routes</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m-2.4-2H1m6 8l2-2m0 4a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Cafeteria</h3>
              <p className="text-gray-600 text-sm">Nutritious meals and snacks prepared with fresh ingredients</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Security</h3>
              <p className="text-gray-600 text-sm">24/7 security with CCTV monitoring and access control</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Parking</h3>
              <p className="text-gray-600 text-sm">Ample parking space for staff and visitors</p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Experience Our Campus</h2>
          <p className="text-xl mb-8 text-blue-100">
            Schedule a visit to see our world-class facilities in person
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors">
              Schedule Campus Tour
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Virtual Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}