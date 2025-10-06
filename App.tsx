import { useState } from 'react'
import { Menu, X, Search, ShoppingCart, Play, Star, ChevronLeft, ChevronRight, Mail, Phone, MapPin } from 'lucide-react'
import './App.css'

// Import local images
import img1 from './assets/20250727_062448355_iOS 2.jpg'
import img2 from './assets/20250727_062455604_iOS 1.jpg'
import img3 from './assets/20250727_062505626_iOS.jpg'
import img4 from './assets/20250727_062525477_iOS 1.jpg'
import img5 from './assets/20250727_062547661_iOS 1.jpg'
import whiskImg from './assets/Whisk_9a56908858.jpg'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "THE MANGROVE GROUP",
      subtitle: "Luxury Real Estate & Development",
      description: "At The Mangrove Group, we specialize in creating exceptional living spaces that combine timeless elegance with modern sophistication. Our portfolio showcases the finest properties and developments in prime locations.",
      image: img1
    },
    {
      title: "PREMIUM PROPERTIES",
      subtitle: "Elegant & Sophisticated",
      description: "Transform your lifestyle with our luxury real estate solutions that combine architectural excellence with contemporary design and unparalleled attention to detail.",
      image: img2
    }
  ]

  const services = [
    {
      title: "Luxury Real Estate Development",
      icon: "🏛️",
      color: "border-[#e85d4f]",
      buttonColor: "bg-[#e85d4f]",
      description: "Expert development of premium residential and commercial properties with exceptional design and quality."
    },
    {
      title: "Property Investment Consulting",
      icon: "💼",
      color: "border-[#28a745]",
      buttonColor: "bg-[#28a745]",
      description: "Strategic guidance for real estate investments with proven track record of successful portfolio growth."
    },
    {
      title: "Architectural Design & Planning",
      icon: "📐",
      color: "border-[#4a90e2]",
      buttonColor: "bg-[#4a90e2]",
      description: "Innovative architectural solutions that blend aesthetic excellence with functional design principles."
    }
  ]

  const projects = [
    {
      title: "Waterfront Luxury Residences",
      category: "Residential",
      image: img3
    },
    {
      title: "Premium Commercial Complex",
      category: "Commercial",
      image: img4
    },
    {
      title: "Exclusive Villa Development",
      category: "Residential",
      image: img5
    }
  ]

  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#0f1419]/95 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="border-2 border-[#c9a875] px-4 py-2">
                <span className="text-xl font-bold text-[#c9a875]">THE MANGROVE GROUP</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#4a90e2] pb-1">Home</a>
              <a href="#about" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#c9a875] pb-1">About</a>
              <a href="#services" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#9b59b6] pb-1">Services</a>
              <a href="#portfolio" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#17a2b8] pb-1">Portfolio</a>
              <a href="#contact" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#e91e63] pb-1">Contact</a>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:text-[#c9a875] transition-colors">
                <Search size={20} />
              </button>
              <button className="bg-[#c9a875] text-[#0f1419] hover:bg-[#d4a574] font-semibold px-6 py-2 rounded transition-colors">
                Schedule Consultation
              </button>
              <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-3">
              <a href="#home" className="block text-white hover:text-[#c9a875] transition-colors">Home</a>
              <a href="#about" className="block text-white hover:text-[#c9a875] transition-colors">About</a>
              <a href="#services" className="block text-white hover:text-[#c9a875] transition-colors">Services</a>
              <a href="#portfolio" className="block text-white hover:text-[#c9a875] transition-colors">Portfolio</a>
              <a href="#contact" className="block text-white hover:text-[#c9a875] transition-colors">Contact</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419]/90 to-[#0f1419]/50"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              {slides[currentSlide].title}
            </h1>
            <h2 className="text-3xl md:text-5xl font-light mb-6 text-white/90" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
              {slides[currentSlide].subtitle}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              {slides[currentSlide].description}
            </p>
            <button className="bg-[#e85d4f] hover:bg-[#d85a4f] text-white font-semibold px-8 py-4 text-lg rounded transition-colors">
              EXPLORE PROPERTIES
            </button>
          </div>

          {/* Slide Navigation */}
          <div className="absolute bottom-10 left-4 flex items-center space-x-4">
            <button 
              onClick={() => setCurrentSlide(prev => prev === 0 ? slides.length - 1 : prev - 1)}
              className="p-2 hover:text-[#c9a875] transition-colors"
            >
              <ChevronLeft size={32} />
            </button>
            <span className="text-2xl font-light">
              {String(currentSlide + 1).padStart(2, '0')}
            </span>
            <button 
              onClick={() => setCurrentSlide(prev => prev === slides.length - 1 ? 0 : prev + 1)}
              className="p-2 hover:text-[#c9a875] transition-colors"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2 tracking-wider">• ABOUT US •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Excellence in Real Estate Development
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative group">
              <img 
                src={whiskImg} 
                alt="The Mangrove Group Property" 
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors rounded-lg">
                <button className="w-16 h-16 rounded-full bg-[#4a90e2] flex items-center justify-center hover:scale-110 transition-transform">
                  <Play size={24} fill="white" className="text-white ml-1" />
                </button>
              </div>
            </div>

            <div>
              <img 
                src={img5} 
                alt="Luxury Property" 
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The Mangrove Group is a premier real estate development and investment firm specializing in <strong>luxury residential and commercial properties</strong>. With decades of combined experience, our team brings together expertise in architecture, design, construction, and property management to deliver exceptional results.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We believe that <strong>exceptional properties</strong> are more than just buildings—they're investments in lifestyle, community, and long-term value. Our commitment to quality, innovation, and client satisfaction has established us as a trusted name in luxury real estate development.
            </p>
            <button className="mt-8 bg-[#e85d4f] hover:bg-[#d85a4f] text-white font-semibold px-8 py-4 rounded transition-colors">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2 tracking-wider">• WHAT WE DO •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Comprehensive Real Estate Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`bg-white p-8 rounded-lg border-2 ${service.color} hover:shadow-xl transition-all hover:-translate-y-2 duration-300`}
              >
                <div className="text-6xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <button className={`${service.buttonColor} text-white hover:opacity-90 w-full py-3 rounded font-semibold transition-opacity`}>
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-[#1a1f2e]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-[#c9a875] font-semibold mb-2 tracking-wider">• OUR PORTFOLIO •</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Featured Projects
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Our portfolio showcases a diverse range of luxury properties and developments. From waterfront residences to premium commercial spaces, each project reflects our commitment to architectural excellence, sustainable design, and exceptional craftsmanship. We take pride in creating spaces that enhance communities and deliver lasting value.
              </p>

              <div className="bg-white/5 p-6 rounded-lg mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl font-bold">Excellent</span>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill="#c9a875" className="text-[#c9a875]" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-400">Client Satisfaction Score 4.9 (Based on 250+ Projects)</p>
              </div>

              <button className="bg-[#c9a875] text-[#0f1419] hover:bg-[#d4a574] font-semibold px-8 py-4 rounded transition-colors">
                View All Projects
              </button>
            </div>

            <div className="relative">
              <img 
                src={img1} 
                alt="Featured Project" 
                className="w-full h-[500px] object-cover rounded-lg border-2 border-[#e85d4f] shadow-2xl"
              />
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg cursor-pointer">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[#c9a875] text-sm mb-2 font-semibold">{project.category}</span>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2 tracking-wider">• OUR TEAM •</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Expert Leadership & Vision
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Behind every successful project is a dedicated team of professionals with deep expertise in real estate development, architecture, finance, and project management. Our collaborative approach ensures that every detail is executed to perfection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[n
              { name: "Development Director", skill: "Real Estate Development", percentage: 95, color: "bg-[#e85d4f]" },
              { name: "Chief Architect", skill: "Architectural Design", percentage: 92, color: "bg-[#4a90e2]" },
              { name: "Investment Manager", skill: "Property Investment", percentage: 88, color: "bg-[#9b59b6]" }
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="w-48 h-48 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow">
                  <img 
                    src={`https://images.unsplash.com/photo-${1560250097 + index}?w=400&h=400&fit=crop&crop=faces`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-gray-600 mb-4">{member.skill}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${member.color} h-2 rounded-full transition-all duration-1000`}
                    style={{ width: `${member.percentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">{member.percentage}% Expertise</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2 tracking-wider">• GET IN TOUCH •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Contact Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Discuss Your Project</h3>
              <p className="text-gray-600 mb-8">
                Whether you're looking to invest in luxury real estate, develop a new property, or explore our portfolio, we're here to help. Contact us today to schedule a consultation.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#e85d4f] p-3 rounded-full">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-[#4a90e2] p-3 rounded-full">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-gray-600">info@themangrovegroup.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-[#28a745] p-3 rounded-full">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Location</h4>
                    <p className="text-gray-600">123 Luxury Boulevard<br />Miami, FL 33131</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#c9a875]"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#c9a875]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-[#c9a875]"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#e85d4f] hover:bg-[#d85a4f] text-white font-semibold py-3 rounded transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1419] py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="border-2 border-[#c9a875] px-4 py-2 inline-block mb-4">
                <span className="text-xl font-bold text-[#c9a875]">THE MANGROVE GROUP</span>
              </div>
              <p className="text-gray-400">
                Creating exceptional luxury properties that define modern living and investment excellence.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-[#c9a875] transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-[#c9a875] transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-[#c9a875] transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-[#c9a875] transition-colors">Portfolio</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#c9a875] transition-colors">Real Estate Development</a></li>
                <li><a href="#" className="hover:text-[#c9a875] transition-colors">Investment Consulting</a></li>
                <li><a href="#" className="hover:text-[#c9a875] transition-colors">Architectural Design</a></li>
                <li><a href="#" className="hover:text-[#c9a875] transition-colors">Property Management</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  <span className="text-sm font-bold">f</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  <span className="text-sm font-bold">t</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  <span className="text-sm font-bold">in</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>&copy; 2024 The Mangrove Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
