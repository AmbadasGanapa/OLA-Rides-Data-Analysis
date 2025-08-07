import { UserGroupIcon, AcademicCapIcon, TrophyIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline'

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Kiran High School</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Established in 1985, we have been committed to providing excellence in education 
              and nurturing future leaders for over three decades.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To provide a nurturing and challenging educational environment that empowers 
                students to achieve their full potential, develop critical thinking skills, 
                and become responsible global citizens.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  Foster academic excellence and intellectual curiosity
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  Develop strong moral and ethical values
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  Encourage creativity and innovation
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                  Promote inclusive and collaborative learning
                </li>
              </ul>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-6">
                To be a leading educational institution that shapes confident, compassionate, 
                and capable individuals who contribute positively to society and make a 
                meaningful difference in the world.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Core Values</h3>
                <div className="grid grid-cols-2 gap-3 text-sm text-blue-700">
                  <div>• Excellence</div>
                  <div>• Integrity</div>
                  <div>• Respect</div>
                  <div>• Innovation</div>
                  <div>• Collaboration</div>
                  <div>• Leadership</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-lg text-gray-600">Making a difference in education for over 38 years</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserGroupIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2500+</div>
              <div className="text-gray-600">Students</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AcademicCapIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
              <div className="text-gray-600">Faculty Members</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">500+</div>
              <div className="text-gray-600">Awards Won</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BuildingOfficeIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">Meet our dedicated leadership team</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Dr. Rajesh Kumar</h3>
              <p className="text-blue-600 font-medium mb-2">Principal</p>
              <p className="text-gray-600 text-sm">
                Ph.D. in Education, 25+ years of experience in educational leadership
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Ms. Priya Sharma</h3>
              <p className="text-blue-600 font-medium mb-2">Vice Principal</p>
              <p className="text-gray-600 text-sm">
                M.Ed., Specialist in curriculum development and student affairs
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Mr. Amit Patel</h3>
              <p className="text-blue-600 font-medium mb-2">Academic Director</p>
              <p className="text-gray-600 text-sm">
                M.Sc., B.Ed., Expert in science education and research methodology
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">Key milestones in our educational journey</p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 w-24 text-center">
                <div className="text-2xl font-bold text-blue-600">1985</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2">Foundation</h3>
                <p className="text-gray-600">
                  Kiran High School was established with a vision to provide quality education 
                  to the community, starting with just 50 students and 10 teachers.
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 w-24 text-center">
                <div className="text-2xl font-bold text-blue-600">1995</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2">Expansion</h3>
                <p className="text-gray-600">
                  Added senior secondary classes and state-of-the-art science laboratories, 
                  expanding our capacity to serve 500 students.
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 w-24 text-center">
                <div className="text-2xl font-bold text-blue-600">2005</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2">Technology Integration</h3>
                <p className="text-gray-600">
                  Introduced computer education and digital learning platforms, 
                  becoming one of the first schools in the region to embrace technology.
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 w-24 text-center">
                <div className="text-2xl font-bold text-blue-600">2015</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2">Excellence Recognition</h3>
                <p className="text-gray-600">
                  Received state recognition for educational excellence and innovation 
                  in teaching methodologies.
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0 w-24 text-center">
                <div className="text-2xl font-bold text-blue-600">2024</div>
              </div>
              <div className="flex-grow">
                <h3 className="text-lg font-semibold mb-2">Digital Transformation</h3>
                <p className="text-gray-600">
                  Launched comprehensive digital learning platform and student management system, 
                  setting new standards for educational technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}