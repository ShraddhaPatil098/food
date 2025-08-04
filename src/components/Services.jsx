import React from 'react';
import { Truck, Clock, ChefHat, Users, Shield, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Fast and free delivery within 5km radius for orders above $25',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Clock,
      title: '24/7 Service',
      description: 'Round-the-clock service with extended hours on weekends',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: ChefHat,
      title: 'Expert Chefs',
      description: 'Our experienced chefs create culinary masterpieces daily',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Users,
      title: 'Event Catering',
      description: 'Professional catering services for all your special occasions',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: '100% satisfaction guarantee or your money back promise',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized with multiple culinary awards and certifications',
      color: 'bg-yellow-100 text-yellow-600'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We go beyond just serving great food. Experience our comprehensive dining services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional service highlights */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Special Dining Experience
              </h3>
              <p className="text-lg opacity-90 mb-6">
                Book our private dining room for intimate gatherings, business meetings, or special celebrations. 
                Enjoy personalized service and a curated menu designed just for your occasion.
              </p>
              <button className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors">
                Reserve Now
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm opacity-90">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">10k+</div>
                <div className="text-sm opacity-90">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm opacity-90">Menu Items</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">5★</div>
                <div className="text-sm opacity-90">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;