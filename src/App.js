import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Settings, 
  Wrench, 
  Truck, 
  Home, 
  Watch, 
  MapPin, 
  Mail, 
  Phone, 
  Menu, 
  X,
  ChevronRight,
  Award,
  TrendingUp,
  ShieldCheck,
  Map,
  Users,
  Briefcase,
  Twitter,
  Shirt,
  Stethoscope,
  Baby,
  Package
} from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const businessCategories = [
    {
      title: "Machinery & Electrical",
      icon: <Settings className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Household electrical appliances",
        "Power Machinery and Electric Power",
        "General Machinery",
        "Mechanical Basic Parts"
      ]
    },
    {
      title: "Hardware & Tools",
      icon: <Wrench className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Hardware supplies",
        "Professional Tools",
        "Industrial equipment"
      ]
    },
    {
      title: "Vehicles & Transportation",
      icon: <Truck className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1493238792000-8113da705763?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Bicycles",
        "Vehicle spare parts",
        "Transport accessories"
      ]
    },
    {
      title: "Home & Ceramics",
      icon: <Home className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "General ceramics & Art ceramics",
        "Household items",
        "Kitchenware & tableware",
        "Glass artware",
        "Weaving, rattan and iron arts"
      ]
    },
    {
      title: "Precision Instruments",
      icon: <Watch className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1508057198894-247b23fe5278?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Clocks",
        "Watches",
        "Optical instruments"
      ]
    },
    {
      title: "Fashion & Apparel",
      icon: <Shirt className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Men's & Women's Clothing",
        "Shoes & Footwear",
        "Cases, Bags & Luggage",
        "Fashion Accessories"
      ]
    },
    {
      title: "Health & Medical",
      icon: <Stethoscope className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Medical Devices",
        "Health Products",
        "Sports & Recreation Gear",
        "Personal Care Products"
      ]
    },
    {
      title: "Toys & Baby Products",
      icon: <Baby className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Children's Toys",
        "Baby & Maternity Products",
        "Kids' Wear & Shoes",
        "Educational Materials"
      ]
    },
    {
      title: "Textiles & Office",
      icon: <Package className="w-8 h-8 text-blue-600" />,
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      items: [
        "Home Textiles & Bedding",
        "Textile Raw Materials",
        "Carpets & Tapestries",
        "Office & Stationery Supplies"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Globe className="w-6 h-6" />
            </div>
            <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900 lg:text-white'}`}>
              ROY IMPORT EXPORT
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className={`hidden md:flex space-x-8 font-medium ${isScrolled ? 'text-slate-600' : 'text-slate-800 lg:text-slate-100'}`}>
            <a href="#home" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">About Us</a>
            <a href="#scope" className="hover:text-blue-600 transition-colors">Business Scope</a>
            <a href="#coverage" className="hover:text-blue-600 transition-colors">Coverage</a>
            <a href="#partners" className="hover:text-blue-600 transition-colors">Partners</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-900 bg-white/80 p-2 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col px-6 space-y-4 font-medium text-slate-700">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#scope" onClick={() => setMobileMenuOpen(false)}>Business Scope</a>
            <a href="#coverage" onClick={() => setMobileMenuOpen(false)}>Coverage</a>
            <a href="#partners" onClick={() => setMobileMenuOpen(false)}>Partners</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 z-10"></div>
          <img 
            src="https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg" 
            alt="Shipping Containers" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/30 border border-blue-400/30 backdrop-blur-sm text-blue-100 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              Global Wholesaler & Trading Partner
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Connecting Global Markets with <span className="text-blue-400">Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
              Roy Import Export Company Ltd. is your trusted partner for importing, exporting, and wholesaling a vast array of high-quality products worldwide, based in the heart of Dhaka, Bangladesh.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#scope" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-center transition-all flex items-center justify-center gap-2 group">
                View Our Products
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-lg font-semibold text-center transition-all">
                Contact Us Today
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Registered under company code <strong>137103336461</strong>, ROY IMPORT EXPORT COMPANY LTD is a premier Importer, Exporter, and Wholesaler. We pride ourselves on bridging the gap between quality manufacturers and global markets.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-600 mt-1">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900">Extensive Network</h4>
                    <p className="text-slate-600">Sourcing the best products from reliable international manufacturers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-600 mt-1">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900">Quality Assurance</h4>
                    <p className="text-slate-600">Rigorous checks to ensure all goods meet international trade standards.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Warehouse" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
              <img src="https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Logistics" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Business Scope */}
      <section id="scope" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Business Scope</h2>
            <p className="text-slate-600 text-lg">
              We offer a comprehensive range of products spanning multiple industries, ensuring we can meet the diverse needs of our clients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {businessCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 group overflow-hidden flex flex-col">
                <div className="h-48 overflow-hidden">
                  <img src={category.image} alt={category.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 flex-grow">
                  <div className="mb-6 p-4 rounded-full bg-blue-50 inline-block group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{category.title}</h3>
                  <ul className="space-y-3">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600">
                        <ChevronRight className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nationwide Coverage Section */}
      <section id="coverage" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nationwide Service & Clients</h2>
            <p className="text-slate-600 text-lg">
              We proudly serve businesses, wholesalers, and end-consumers across all 8 divisions of Bangladesh, ensuring timely delivery and unmatched client support.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map((division) => (
                <div key={division} className="bg-slate-50 p-6 rounded-xl text-center border border-slate-100 hover:border-blue-300 transition-colors">
                  <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <span className="font-semibold text-slate-800">{division}</span>
                </div>
              ))}
            </div>
            <div>
              <div className="bg-blue-600 text-white p-10 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -top-10 opacity-10">
                  <Map className="w-64 h-64" />
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">Connecting Bangladesh</h3>
                <p className="text-blue-100 mb-8 relative z-10 leading-relaxed">
                  From the capital city of Dhaka to the ports of Chattogram and the expanding markets of Sylhet and Rajshahi, our logistics network spans the entire country. We supply hundreds of local businesses and corporate clients everywhere.
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="flex -space-x-4">
                    <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Client" />
                    <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80" alt="Client" />
                    <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80" alt="Client" />
                  </div>
                  <span className="text-sm font-medium">Trusted by 500+ Local Businesses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Sourcing Partners (China) */}
      <section id="partners" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Premium Sourcing Partners</h2>
              <p className="text-slate-600 text-lg">
                As a prominent attendee of the <strong>Canton Fair (All Phases)</strong>, we have established direct import channels with top-tier manufacturers across China. This guarantees authentic, factory-direct products at competitive wholesale prices.
              </p>
            </div>
            <div className="mt-6 md:mt-0 px-6 py-2 bg-red-50 text-red-700 border border-red-200 rounded-full font-semibold flex items-center gap-2">
              <Globe className="w-4 h-4" /> Canton Fair Affiliated
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Guangzhou Power Machinery Co., Ltd.", type: "Machinery & Electrical", city: "Guangzhou" },
              { name: "Zhejiang General Hardware Mfg.", type: "Hardware & Tools", city: "Zhejiang" },
              { name: "Foshan Art Ceramics Group", type: "Home & Ceramics", city: "Foshan" },
              { name: "Shenzhen Precision Instruments", type: "Optical & Clocks", city: "Shenzhen" },
              { name: "Dongguan Trend Apparel Co., Ltd.", type: "Fashion & Clothing", city: "Dongguan" },
              { name: "Jiangsu Health Medical Devices", type: "Medical & Health", city: "Jiangsu" },
              { name: "Shantou Kids Toys Group", type: "Toys & Baby", city: "Shantou" },
              { name: "Hangzhou Home Textile Mfg.", type: "Home Textiles", city: "Hangzhou" }
            ].map((partner, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-start hover:shadow-md transition-shadow">
                <Briefcase className="w-8 h-8 text-blue-500 mb-4" />
                <h4 className="font-bold text-slate-900 mb-1">{partner.name}</h4>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-3">{partner.type}</span>
                <p className="text-sm text-slate-500 mt-auto flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {partner.city}, China
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / CTA */}
      <section className="py-20 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to start trading with us?</h2>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            Partner with a reliable wholesaler and exporter. We handle the logistics so you can focus on growing your business.
          </p>
          <a href="#contact" className="inline-block px-10 py-4 bg-white text-blue-600 hover:bg-slate-50 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all">
            Get a Quote
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Information</h2>
              <p className="text-slate-600 mb-10 text-lg">
                Reach out to our team in Dhaka for inquiries regarding wholesale pricing, bulk orders, and export capabilities.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Headquarters</h4>
                    <p className="text-slate-600 mt-1">Suite 5B, Rahman Trade Centre<br/>114 Motijheel Commercial Area<br/>Dhaka 1000, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Phone</h4>
                    <p className="text-slate-600 mt-1">+8801318050070</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Company Registration</h4>
                    <p className="text-slate-600 mt-1">Code: 137103336461</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Email Us</h4>
                    <p className="text-slate-600 mt-1">contact@royimportexport.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form (UI Only) */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" placeholder="john@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Interest / Product Category</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-white">
                    <option>Machinery & Electrical</option>
                    <option>Hardware & Tools</option>
                    <option>Vehicles & Spare Parts</option>
                    <option>Home & Ceramics</option>
                    <option>Fashion & Apparel</option>
                    <option>Health & Medical</option>
                    <option>Toys & Baby Products</option>
                    <option>Textiles & Office</option>
                    <option>Other inquiries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" placeholder="Tell us about your requirements..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-colors">
                  Send Inquiry
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2 text-white">
              <div className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-blue-500" />
                <span className="font-bold text-xl tracking-tight">
                  ROY IMPORT EXPORT
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-2 text-center md:text-left max-w-sm">
                Connecting global markets with excellence. Sourcing premium products from China to Bangladesh.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex flex-col items-center md:items-end gap-3">
              <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Follow Us</span>
              <div className="flex space-x-3">
                <a href="#" className="p-2.5 bg-slate-800 text-slate-300 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300" aria-label="Facebook">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="p-2.5 bg-slate-800 text-slate-300 rounded-full hover:bg-pink-600 hover:text-white transition-all duration-300" aria-label="Instagram">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-2.5 bg-slate-800 text-slate-300 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300" aria-label="Youtube">
                  <FaYoutube className="w-5 h-5" />
                </a>
                <a href="#" className="p-2.5 bg-slate-800 text-slate-300 rounded-full hover:bg-black hover:text-white transition-all duration-300" aria-label="TikTok">
                  {/* Custom TikTok SVG icon */}
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm">
            <span className="mb-4 md:mb-0 text-center md:text-left leading-relaxed">
              Company Code: 137103336461 <span className="hidden md:inline mx-2">|</span><br className="md:hidden" />
              © {new Date().getFullYear()} Roy Import Export Company Ltd. All rights reserved.
            </span>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}