import { CalendarDaysIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline'

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: 'Annual Science Fair 2024',
      description: 'Students showcase their innovative science projects and experiments. Join us for an exciting day of discovery and learning.',
      date: '2024-03-15',
      time: '9:00 AM - 4:00 PM',
      location: 'School Auditorium',
      category: 'Academic',
      image: 'bg-blue-500',
      featured: true
    },
    {
      id: 2,
      title: 'Sports Day Championship',
      description: 'Inter-house sports competition featuring athletics, football, basketball, and more exciting games.',
      date: '2024-03-22',
      time: '8:00 AM - 5:00 PM',
      location: 'Sports Complex',
      category: 'Sports',
      image: 'bg-green-500',
      featured: true
    },
    {
      id: 3,
      title: 'Cultural Fest 2024',
      description: 'Annual cultural celebration featuring music, dance, drama, and art exhibitions by our talented students.',
      date: '2024-04-05',
      time: '10:00 AM - 6:00 PM',
      location: 'Main Hall',
      category: 'Cultural',
      image: 'bg-purple-500',
      featured: false
    },
    {
      id: 4,
      title: 'Parent-Teacher Meeting',
      description: 'Monthly meeting for parents to discuss their children\'s academic progress and development.',
      date: '2024-03-30',
      time: '2:00 PM - 5:00 PM',
      location: 'Classrooms',
      category: 'Academic',
      image: 'bg-orange-500',
      featured: false
    },
    {
      id: 5,
      title: 'Math Olympiad',
      description: 'Inter-school mathematics competition for students to showcase their problem-solving skills.',
      date: '2024-04-12',
      time: '10:00 AM - 1:00 PM',
      location: 'Computer Lab',
      category: 'Academic',
      image: 'bg-indigo-500',
      featured: false
    },
    {
      id: 6,
      title: 'Environment Day Celebration',
      description: 'Special program to raise awareness about environmental conservation and sustainability.',
      date: '2024-06-05',
      time: '9:00 AM - 12:00 PM',
      location: 'School Garden',
      category: 'Special',
      image: 'bg-emerald-500',
      featured: false
    }
  ]

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Academic': 'bg-blue-100 text-blue-800',
      'Sports': 'bg-green-100 text-green-800',
      'Cultural': 'bg-purple-100 text-purple-800',
      'Special': 'bg-emerald-100 text-emerald-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const featuredEvents = events.filter(event => event.featured)
  const upcomingEvents = events.filter(event => !event.featured)

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">School Events</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Stay updated with our exciting school events, competitions, and celebrations
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Events</h2>
            <p className="text-lg text-gray-600">Don't miss these upcoming highlights</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {featuredEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`h-48 ${event.image}`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                    <span className="text-sm text-gray-500">{formatDate(event.date)}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                  </div>
                  
                  <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600">Mark your calendars for these important dates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className={`h-32 ${event.image}`}></div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center">
                      <CalendarDaysIcon className="h-3 w-3 mr-1" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center">
                      <ClockIcon className="h-3 w-3 mr-1" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="h-3 w-3 mr-1" />
                      {event.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Calendar */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Event Calendar</h2>
            <p className="text-lg text-gray-600">View all events in calendar format</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center">
              <CalendarDaysIcon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Calendar</h3>
              <p className="text-gray-600 mb-6">
                View detailed calendar with all events, deadlines, and important dates
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                View Full Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-blue-100">
            Subscribe to our newsletter to receive event notifications and updates
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-gray-900 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-yellow-500 text-blue-900 px-6 py-3 rounded-r-lg font-semibold hover:bg-yellow-400 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}