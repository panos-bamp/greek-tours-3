import Link from "next/link";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import {  CheckCircle, Shield, DollarSign, Users, Sparkles, Clock, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-blue-800 text-white section-padding min-h-[70vh] flex items-center">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Your Comfort Is Our Privilege.
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-white/90">
              Your reliable airport taxi and transfer service in Greece, always at a fixed price. No hidden fees.
            </p>
            
            {/* Booking Form */}
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Greek Transfer Service Advantages
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
              At Greek Transfer Service, we believe that transportation shouldn't be a one-size-fits-all experience. When booking with us, you travel your way. By customising your ride with one of our many add-ons, you ensure a unique transfer experience, every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="feature-icon">
                <Sparkles className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Personalised Rides</h3>
              <p className="text-gray-600 leading-relaxed">
                Book with us and adjust the ride according to your needs.
              </p>
            </div>

            <div className="text-center">
              <div className="feature-icon">
                <Users className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Reliable Chauffeurs</h3>
              <p className="text-gray-600 leading-relaxed">
                Certified drivers in any destination you choose across Greece.
              </p>
            </div>

            <div className="text-center">
              <div className="feature-icon">
                <Shield className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Customer Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Greek and English speaking help center available around the clock.
              </p>
            </div>

            <div className="text-center">
              <div className="feature-icon">
                <Clock className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy Booking</h3>
              <p className="text-gray-600 leading-relaxed">
                Reserve a ride in advance or last minute in just a few clicks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              How to book your transfer
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Booking your transfers with us is simple. In just a few clicks, you ensure safe and reliable transportation, anywhere in Greece.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
                  alt="Book your Transfer"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h3 className="text-2xl font-bold mb-3">Book your Transfer</h3>
              <p className="text-gray-600">
                Enter your details and choose your perfect vehicle
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=600&q=80"
                  alt="Get Confirmation"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h3 className="text-2xl font-bold mb-3">Get Confirmation</h3>
              <p className="text-gray-600">
                Receive instant booking confirmation via email
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80"
                  alt="Receive Driver Info"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h3 className="text-2xl font-bold mb-3">Receive Driver's Info</h3>
              <p className="text-gray-600">
                Get your driver's details 24 hours before pickup
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80"
                  alt="Sit and Enjoy"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                4
              </div>
              <h3 className="text-2xl font-bold mb-3">Sit and Enjoy the Ride!</h3>
              <p className="text-gray-600">
                Relax in comfort as we take you to your destination
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80"
                  alt="Meet your Driver"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                5
              </div>
              <h3 className="text-2xl font-bold mb-3">Meet your Driver at the Airport</h3>
              <p className="text-gray-600">
                Your driver will be waiting with a name sign
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80"
                  alt="Enjoy your Flight"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                ✓
              </div>
              <h3 className="text-2xl font-bold mb-3">Enjoy your Flight 😊</h3>
              <p className="text-gray-600">
                Arrive relaxed and ready for your journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Continue in next part */}
      <ServicesSection />
      
      {/* Destinations Section */}
      <DestinationsSection />
      
      {/* Benefits Section */}
      <BenefitsSection />
      
      {/* Reviews Section */}
      <ReviewsSection />
      
      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

// Services Section Component
function ServicesSection() {
  const services = [
    {
      title: "Airport Transfers",
      description: "Tailor-make your transfer experience. With us, you travel your way.",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
      link: "/services/airport-transfers"
    },
    {
      title: "Chauffeur Service",
      description: "Book a chauffeur by-the-hour to ensure you get to meetings and other events on time.",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80",
      link: "/services/chauffeur"
    },
    {
      title: "Intercity Rides",
      description: "Gets you between cities or airports seamlessly across Greece.",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80",
      link: "/services/intercity"
    },
    {
      title: "Holiday Transfers",
      description: "Keep the entire family happy by booking a reliable transfer with us.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
      link: "/services/holiday"
    },
    {
      title: "Private Tours",
      description: "Make the most out of your trip by booking a chauffeur-driven City Tour.",
      image: "https://images.unsplash.com/photo-1503457574462-bd27054394c1?w=600&q=80",
      link: "/services/tours"
    },
    {
      title: "Hotel Transfers",
      description: "Direct transfers from any airport to your hotel in Greece.",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
      link: "/services/hotel"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            The Right Transfer Service for Every Occasion
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
            It's not just A to B - It's the in between that counts! Choose from one of our many services and ensure you get exactly the trip you need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link key={index} href={service.link} className="service-card group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <span className="text-primary font-semibold hover:underline">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Continue with other sections...
function DestinationsSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Discover Our Destinations
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            { name: "Athens Airport", country: "Greece", image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=600&q=80" },
            { name: "Santorini Airport", country: "Greece", image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80" },
            { name: "Mykonos Airport", country: "Greece", image: "https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=600&q=80" },
            { name: "Crete Airport", country: "Greece", image: "https://images.unsplash.com/photo-1585155770857-f1e8c94daaa1?w=600&q=80" },
            { name: "Rhodes Airport", country: "Greece", image: "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=600&q=80" },
            { name: "Corfu Airport", country: "Greece", image: "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=600&q=80" },
            { name: "Thessaloniki Airport", country: "Greece", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80" },
            { name: "Zakynthos Airport", country: "Greece", image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80" },
          ].map((dest, index) => (
            <Link key={index} href={`/destinations/${dest.name.toLowerCase().replace(/\s+/g, '-')}`} className="destination-card group">
              <div className="relative h-56">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="text-sm text-white/80">{dest.country}</p>
                  <h3 className="text-lg font-bold">{dest.name} Transfers</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Benefits of Travelling with Us
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto">
            With a state-of-the-art booking platform, we ensure that not only do you get a quality ride, you can also manage it easily, every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { icon: <Sparkles className="h-8 w-8" />, title: "Personalized Rides", desc: "Customise your ride with add-ons" },
            { icon: <MapPin className="h-8 w-8" />, title: "Real Time Map", desc: "Track your driver before they arrive" },
            { icon: <Users className="h-8 w-8" />, title: "Baby Seats", desc: "Keep your little ones safe" },
            { icon: <CheckCircle className="h-8 w-8" />, title: "Easy Cancellations", desc: "Cancel up to 24h in advance" },
            { icon: <DollarSign className="h-8 w-8" />, title: "Fixed Prices", desc: "No surge pricing, ever" },
            { icon: <Shield className="h-8 w-8" />, title: "Safe & Secure", desc: "All drivers are verified" },
            { icon: <Clock className="h-8 w-8" />, title: "24/7 Support", desc: "We're always here to help" },
            { icon: <CheckCircle className="h-8 w-8" />, title: "Simple Invoicing", desc: "Easy access to all invoices" },
          ].map((benefit, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-primary/5 transition-colors">
              <div className="text-primary mb-4">{benefit.icon}</div>
              <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600">Over 5000+ travelers ❤️ us!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 flex">★★★★★</div>
              <span className="ml-2 text-gray-600">(4.8)</span>
            </div>
            <p className="text-gray-700 mb-4 italic">
              "Excellent service! The driver was punctual, professional, and the car was spotless. Highly recommend!"
            </p>
            <p className="font-semibold">- Maria K., Athens</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 flex">★★★★★</div>
              <span className="ml-2 text-gray-600">(5.0)</span>
            </div>
            <p className="text-gray-700 mb-4 italic">
              "Best transfer service in Greece! Easy booking, great prices, and friendly drivers. Will use again!"
            </p>
            <p className="font-semibold">- John D., Santorini</p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="flex items-center mb-4">
              <div className="text-yellow-400 flex">★★★★★</div>
              <span className="ml-2 text-gray-600">(4.9)</span>
            </div>
            <p className="text-gray-700 mb-4 italic">
              "Made our family vacation stress-free. The van was perfect for all of us and the driver was wonderful!"
            </p>
            <p className="font-semibold">- Sarah M., Mykonos</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Book Your Transfer?
        </h2>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-white/90">
          Join thousands of satisfied travelers who trust us for their Greek transfers
        </p>
        <Link href="#booking" className="inline-block btn-secondary">
          Book Now
        </Link>
      </div>
    </section>
  );
}
