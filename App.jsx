import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, Search, ShoppingCart, Play, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "DESIGN STUDIO",
      subtitle: "Simple & Modern Homes",
      description: "At Interiar – Interior Design & Architecture, our Design Studio for Simple & Modern Homes specializes in creating spaces that are minimal, refined, and deeply functional.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&h=900&fit=crop"
    },
    {
      title: "LUXURY SPACES",
      subtitle: "Elegant & Sophisticated",
      description: "Transform your living spaces with our luxury interior design solutions that combine timeless elegance with contemporary sophistication.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&h=900&fit=crop"
    }
  ]

  const services = [
    {
      title: "The Art or Science of Architecture",
      icon: "🏛️",
      color: "border-[#e85d4f]",
      buttonColor: "bg-[#e85d4f]"
    },
    {
      title: "Home Check for Safety and Secure",
      icon: "🏠",
      color: "border-[#28a745]",
      buttonColor: "bg-[#28a745]"
    },
    {
      title: "Patterns and Materials for Interior Plan",
      icon: "📊",
      color: "border-[#4a90e2]",
      buttonColor: "bg-[#4a90e2]"
    }
  ]

  const projects = [
    {
      title: "Modern Restaurant Interior",
      category: "Restaurant",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
    },
    {
      title: "Luxury Residential Design",
      category: "Residential",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop"
    },
    {
      title: "Corporate Office Space",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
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
              <div className="border-2 border-[#28a745] px-4 py-2">
                <span className="text-xl font-bold text-[#28a745]">interiar</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#4a90e2] pb-1">Home</a>
              <a href="#pages" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#c9a875] pb-1">Pages</a>
              <a href="#services" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#9b59b6] pb-1">Services</a>
              <a href="#portfolio" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#17a2b8] pb-1">Portfolio</a>
              <a href="#blog" className="text-white hover:text-[#c9a875] transition-colors border-b-2 border-[#e91e63] pb-1">Blog</a>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:text-[#c9a875] transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 hover:text-[#c9a875] transition-colors border-2 border-[#e85d4f]">
                <ShoppingCart size={20} />
              </button>
              <Button className="bg-[#c9a875] text-[#0f1419] hover:bg-[#d4a574] font-semibold px-6">
                Book Appointment
              </Button>
              <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-3">
              <a href="#home" className="block text-white hover:text-[#c9a875] transition-colors">Home</a>
              <a href="#pages" className="block text-white hover:text-[#c9a875] transition-colors">Pages</a>
              <a href="#services" className="block text-white hover:text-[#c9a875] transition-colors">Services</a>
              <a href="#portfolio" className="block text-white hover:text-[#c9a875] transition-colors">Portfolio</a>
              <a href="#blog" className="block text-white hover:text-[#c9a875] transition-colors">Blog</a>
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
            <h1 className="text-6xl md:text-8xl font-bold mb-4 leading-tight">
              {slides[currentSlide].title}
            </h1>
            <h2 className="text-3xl md:text-5xl font-light mb-6 text-white/90" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
              {slides[currentSlide].subtitle}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              {slides[currentSlide].description}
            </p>
            <Button className="bg-[#e85d4f] hover:bg-[#d85a4f] text-white font-semibold px-8 py-6 text-lg">
              LEARN MORE
            </Button>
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
      <section className="py-20 bg-white text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2">• ABOUT US •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              One Of The Fastest Way To Business Gain Success
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop" 
                alt="Interior Design" 
                className="w-full h-[400px] object-cover rounded-lg"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors rounded-lg">
                <button className="w-16 h-16 rounded-full bg-[#4a90e2] flex items-center justify-center hover:scale-110 transition-transform">
                  <Play size={24} fill="white" className="text-white ml-1" />
                </button>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop" 
                alt="Modern Interior" 
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              We understand that <strong>well-designed interiors</strong> are more than just aesthetics—they're one of the <strong>fastest and most effective ways to boost business performance</strong>. Whether it's a retail store, corporate office, or hospitality space, your interior environment directly influences customer experience, employee productivity, and brand perception.
            </p>
            <Button className="mt-8 bg-[#e85d4f] hover:bg-[#d85a4f] text-white font-semibold px-8 py-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2">• WHAT WE DO •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              We can build you the Interior of your dreams
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`bg-white p-8 rounded-lg border-2 ${service.color} hover:shadow-xl transition-shadow`}
              >
                <div className="text-6xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">
                  Our expert team delivers exceptional design solutions tailored to your unique needs and vision.
                </p>
                <Button className={`${service.buttonColor} text-white hover:opacity-90 w-full`}>
                  Read More
                </Button>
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
              <p className="text-[#c9a875] font-semibold mb-2">• OUR PROJECTS •</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Created New Projects
              </h2>
              <p className="text-gray-300 mb-8">
                Our latest work highlights cutting-edge design trends, sustainable practices, and personalized touches that define the Interiar experience. With meticulous planning and expert execution, we craft spaces that are not only visually striking but also built for everyday living and long-term value.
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
                <p className="text-gray-400">Trust Score 4.7 (Based on 1,200 reviews)</p>
              </div>

              <Button className="bg-[#c9a875] text-[#0f1419] hover:bg-[#d4a574] font-semibold px-8 py-6">
                More Projects
              </Button>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop" 
                alt="Featured Project" 
                className="w-full h-[500px] object-cover rounded-lg border-2 border-[#e85d4f]"
              />
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <span className="text-[#c9a875] text-sm mb-2">{project.category}</span>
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
            <p className="text-[#c9a875] font-semibold mb-2">• OUR TEAM •</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The Secrets of Our Team Work, Let's Join Us
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Behind every stunning space we design is a passionate team of architects, designers, planners, and project managers working in perfect sync. Our secret? Open communication, shared vision, and a deep respect for creativity at every level.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Marketing", skill: "Architecture", percentage: 90, color: "bg-[#e85d4f]" },
              { name: "Counseller", skill: "Interior Design", percentage: 75, color: "bg-[#4a90e2]" },
              { name: "Managing Director", skill: "3D Modeling", percentage: 80, color: "bg-[#9b59b6]" }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-48 h-48 mx-auto mb-4 rounded-full bg-gray-200 overflow-hidden">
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
                <p className="text-sm text-gray-500 mt-2">{member.percentage}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-gray-50 text-[#0f1419]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#c9a875] font-semibold mb-2">• OUR BLOG •</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Latest Posts
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Modern Design Trends 2024", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop" },
              { title: "Sustainable Interior Solutions", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop" },
              { title: "Color Psychology in Spaces", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop" }
            ].map((post, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img src={post.image} alt={post.title} className="w-full h-[250px] object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4">{post.title}</h3>
                  <p className="text-gray-600 mb-4">
                    Discover the latest insights and trends in interior design and architecture.
                  </p>
                  <Button className="bg-[#e85d4f] hover:bg-[#d85a4f] text-white">
                    Read More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1419] py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="border-2 border-[#28a745] px-4 py-2 inline-block mb-4">
                <span className="text-xl font-bold text-[#28a745]">interiar</span>
              </div>
              <p className="text-gray-400">
                Creating beautiful, functional spaces that inspire and transform.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-[#c9a875] transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-[#c9a875] transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-[#c9a875] transition-colors">Portfolio</a></li>
                <li><a href="#blog" className="hover:text-[#c9a875] transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>684 West College St.</li>
                <li>Sun City, United States</li>
                <li>America, 064781</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  f
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  t
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a875] transition-colors">
                  in
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Interiar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
