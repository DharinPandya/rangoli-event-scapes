
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const services = [
    {
      title: "Traditional Weddings",
      description: "Complete wedding planning with traditional rituals, mandap decoration, and cultural ceremonies",
      features: ["Mandap & Stage Design", "Traditional Catering", "Ritual Coordination", "Bridal Makeup"],
      icon: "💐",
      color: "bg-gradient-to-br from-red-50 to-red-100"
    },
    {
      title: "Family Functions",
      description: "Celebrating life's precious moments with authentic Indian traditions and modern elegance",
      features: ["Haldi & Mehendi", "Engagement Parties", "Baby Showers", "Anniversary Celebrations"],
      icon: "🎉",
      color: "bg-gradient-to-br from-yellow-50 to-yellow-100"
    },
    {
      title: "Cultural Events",
      description: "Festivals and cultural celebrations that bring communities together in joy and tradition",
      features: ["Diwali Celebrations", "Navratri Events", "Cultural Programs", "Community Gatherings"],
      icon: "🪔",
      color: "bg-gradient-to-br from-orange-50 to-orange-100"
    },
    {
      title: "Corporate Events",
      description: "Professional events with a touch of Indian culture for businesses and organizations",
      features: ["Launch Events", "Awards Ceremonies", "Cultural Programs", "Team Celebrations"],
      icon: "🏢",
      color: "bg-gradient-to-br from-amber-50 to-amber-100"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-yellow-100 text-yellow-800 mb-4">Our Services</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-maroon-900 mb-6">
            Crafting Memorable
            <span className="block text-yellow-600">Celebrations</span>
          </h2>
          <p className="text-lg text-maroon-700 max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we specialize in creating events that honor 
            your traditions while making every moment magical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`${service.color} border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
            >
              <CardContent className="p-6">
                <div className="text-4xl mb-4 text-center">{service.icon}</div>
                <h3 className="text-xl font-bold text-maroon-900 mb-3 text-center">{service.title}</h3>
                <p className="text-maroon-700 mb-4 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-maroon-800">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline" 
                  className="w-full border-maroon-200 text-maroon-800 hover:bg-maroon-50"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-maroon-800 to-yellow-600 text-white px-8 py-4 text-lg hover:shadow-lg transition-all duration-300"
          >
            Get Custom Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
