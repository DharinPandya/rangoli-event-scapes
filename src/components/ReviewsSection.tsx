
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Priya & Rajesh Sharma",
      event: "Traditional Wedding",
      rating: 5,
      review: "Ami Events made our dream wedding come true! Every ritual was perfectly executed with such attention to detail. The mandap decoration was breathtaking and our guests are still talking about how beautiful everything was.",
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Sunita Patel",
      event: "Diwali Celebration",
      rating: 5,
      review: "Outstanding service for our community Diwali celebration! They managed 500+ guests flawlessly and the traditional decorations were absolutely stunning. Highly recommend for any cultural event.",
      location: "Ahmedabad",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Vikram & Meera Gupta",
      event: "25th Anniversary",
      rating: 5,
      review: "Ami Events helped us celebrate our silver jubilee in the most beautiful way. They understood our vision perfectly and created an elegant celebration that honored our journey together.",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Ravi Kumar",
      event: "Corporate Diwali Event",
      rating: 5,
      review: "Professional and culturally authentic! They organized our company's Diwali celebration and seamlessly blended traditional elements with corporate requirements. Excellent team to work with.",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Anita & Suresh Joshi",
      event: "Haldi Ceremony",
      rating: 5,
      review: "The haldi ceremony was absolutely perfect! From the floral decorations to the traditional setup, everything was executed beautifully. Our families were so impressed with the arrangements.",
      location: "Pune",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Deepika Reddy",
      event: "Baby Shower",
      rating: 5,
      review: "Such a wonderful experience! They created the most beautiful traditional baby shower with modern touches. Every detail was thoughtfully planned and executed to perfection.",
      location: "Hyderabad",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-gold-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-maroon-50 to-gold-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-maroon-100 text-maroon-800 mb-4">Client Reviews</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-maroon-900 mb-6">
            What Our Families
            <span className="block text-gold-600">Say About Us</span>
          </h2>
          <p className="text-lg text-maroon-700 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about 
            their unforgettable celebrations with Ami Events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card 
              key={index}
              className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-gold-500" />
                  <div className="flex space-x-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                
                <p className="text-maroon-700 mb-6 leading-relaxed italic">
                  "{review.review}"
                </p>
                
                <div className="border-t border-gold-200 pt-4">
                  <div className="flex items-center mb-2">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <div className="font-semibold text-maroon-900">{review.name}</div>
                      <div className="text-sm text-gold-600">{review.event}</div>
                    </div>
                  </div>
                  <div className="text-xs text-maroon-600">{review.location}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-maroon-900 mb-4">Ready to Create Your Story?</h3>
            <p className="text-maroon-700 mb-6">
              Join hundreds of satisfied families who trusted us with their most precious moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-traditional text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300">
                Share Your Review
              </button>
              <button className="border-2 border-maroon-300 text-maroon-800 px-6 py-3 rounded-lg hover:bg-maroon-50 transition-all duration-300">
                View More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
