import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Plan Your Perfect Event
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Ready to create magical moments? Get in touch with us for a personalized quote and let's bring your vision to life.
          </p>
        </div>

        <div className="">
          {/* Contact Form */}
          {/* <div className="bg-neutral-800 rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Get Your Quote</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Event Type</label>
                <select className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent">
                  <option>Select event type</option>
                  <option>Wedding</option>
                  <option>Birthday Party</option>
                  <option>Anniversary</option>
                  <option>Corporate Event</option>
                  <option>Festival Celebration</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-700 bg-neutral-900 text-white rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  placeholder="Tell us about your event requirements..."
                ></textarea>
              </div>

              <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                Send Message
              </Button>
            </form>
          </div> */}

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-neutral-800 rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Phone</h4>
                    <p className="text-gray-200">+91 9879183435</p>
                    <p className="text-gray-200">+91 9998844011</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <p className="text-gray-200">amievents2131@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Address</h4>
                    <p className="text-gray-200">20,Suramya gold,Nr. Sola bhagwat main gate<br />Ahmedabad,Gujrat, India-380060</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Business Hours</h4>
                    <p className="text-gray-200">Mon - Sat: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-200">Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-2xl p-8 text-black">
              <h3 className="text-2xl font-bold mb-4">Why Choose Ami Events?</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>17+ years of experience</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>5000+ successful events</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Expert team of planners</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-black rounded-full"></span>
                  <span>Customized solutions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
