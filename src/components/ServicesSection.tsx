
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
      color: "bg-gradient-to-br from-red-50 to-red-100",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop"
    },
    {
      title: "Family Functions",
      description: "Celebrating life's precious moments with authentic Indian traditions and modern elegance",
      features: ["Haldi & Mehendi", "Engagement Parties", "Baby Showers", "Anniversary Celebrations"],
      icon: "🎉",
      color: "bg-gradient-to-br from-yellow-50 to-yellow-100",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=250&fit=crop"
    },
    {
      title: "Cultural Events",
      description: "Festivals and cultural celebrations that bring communities together in joy and tradition",
      features: ["Diwali Celebrations", "Navratri Events", "Cultural Programs", "Community Gatherings"],
      icon: "🪔",
      color: "bg-gradient-to-br from-orange-50 to-orange-100",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop"
    },
    {
      title: "Corporate Events",
      description: "Professional events with a touch of Indian culture for businesses and organizations",
      features: ["Launch Events", "Awards Ceremonies", "Cultural Programs", "Team Celebrations"],
      icon: "🏢",
      color: "bg-gradient-to-br from-amber-50 to-amber-100",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop"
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
              className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 text-3xl">{service.icon}</div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-maroon-900 mb-3">{service.title}</h3>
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

        {/* Gallery Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-maroon-900 text-center mb-8">Our Work Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="col-span-1 md:col-span-2 row-span-2">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop" 
                alt="Wedding ceremony"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop" 
                alt="Traditional decorations"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&h=200&fit=crop" 
                alt="Cultural event"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=300&h=200&fit=crop" 
                alt="Event planning"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=300&h=200&fit=crop" 
                alt="Celebration setup"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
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
