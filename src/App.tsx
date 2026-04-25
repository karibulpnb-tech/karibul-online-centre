/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  CreditCard, 
  Smartphone, 
  FileText, 
  Image as ImageIcon, 
  Printer, 
  ShoppingCart,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const businessInfo = {
    name: "Karibul Online Centre",
    owner: "Karibul Islam",
    phone: "8822331194",
    email: "karibul.pnb@gmail.com",
    address: "Karatipam, Morigaon, Assam - 782105, India",
    whatsapp: "918822331194",
    tagline: "Your Trusted Banking & Online Service Centre"
  };

  const services = [
    { title: "PNB CSP Agent", description: "Punjab National Bank Customer Service Point for all banking needs.", icon: <Globe className="w-6 h-6" /> },
    { title: "Cash Withdrawal", description: "Safe and secure cash withdrawal using Aadhaar or Card.", icon: <CreditCard className="w-6 h-6" /> },
    { title: "Money Transfer", description: "Instant domestic money transfer to any bank account in India.", icon: <ArrowRight className="w-6 h-6" /> },
    { title: "Mini ATM", description: "Withdraw money using any bank debit card at our centre.", icon: <Smartphone className="w-6 h-6" /> },
    { title: "Aadhaar Services", description: "Aadhaar card updates and related government services.", icon: <CheckCircle2 className="w-6 h-6" /> },
    { title: "PAN Card Apply", description: "New PAN card application and corrections made easy.", icon: <FileText className="w-6 h-6" /> },
    { title: "Online Forms", description: "Fill up examination, job, and various government forms.", icon: <FileText className="w-6 h-6" /> },
    { title: "LIC Agent Service", description: "Life Insurance policy advice, premium payment, and servicing.", icon: <FileText className="w-6 h-6" /> },
    { title: "Photo & Print", description: "Passport size photos, Xerox (Black & White/Color), and Lamination.", icon: <Printer className="w-6 h-6" /> },
    { title: "Income Certificate", description: "Apply for Income, Caste, and Domicile certificates online.", icon: <FileText className="w-6 h-6" /> },
    { title: "Grocery Items", description: "Small range of daily essential grocery items available.", icon: <ShoppingCart className="w-6 h-6" /> },
  ];

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-100 transition-all duration-300 ${scrolled ? 'bg-[#004a99] shadow-md py-3' : 'bg-[#004a99] py-5'}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
              <span className="text-[#004a99] font-black text-xl">K</span>
            </div>
            <span className="text-xl font-bold tracking-tight uppercase">
              Karibul Online Centre
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
            {['home', 'about', 'services', 'gallery', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="hover:text-yellow-400 transition-colors"
              >
                {item}
              </button>
            ))}
            <a 
              href={`tel:${businessInfo.phone}`}
              className="bg-white text-[#004a99] px-6 py-2 rounded-full font-bold transition-all shadow-md hover:bg-yellow-400 hover:text-slate-900 active:scale-95"
            >
              Call Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 rounded-lg text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {['home', 'about', 'services', 'gallery', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-2xl font-bold capitalize text-slate-800"
                >
                  {item}
                </button>
              ))}
              <a 
                href={`tel:${businessInfo.phone}`}
                className="mt-4 bg-[#0046AD] text-white py-4 rounded-xl text-xl font-bold"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[70vh] flex items-center pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-10 border-l-8 border-[#004a99] shadow-sm max-w-4xl"
          >
            <h2 className="text-[#004a99] font-bold text-sm mb-4 uppercase tracking-widest">
              Professional Banking & Digital Services
            </h2>
            <h1 className="text-4xl md:text-5xl font-black text-[#004a99] leading-tight mb-4 underline decoration-yellow-400 decoration-4 underline-offset-8">
              {businessInfo.tagline}
            </h1>
            <p className="text-slate-500 text-lg font-medium italic mt-6 leading-relaxed">
              Providing professional financial and digital solutions to the Karatipam community for a better tomorrow.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a 
                href={`tel:${businessInfo.phone}`}
                className="bg-[#004a99] hover:bg-blue-900 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href={`https://wa.me/${businessInfo.whatsapp}`}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col mb-12">
            <h3 className="text-3xl font-black text-[#004a99] mb-2 uppercase tracking-tight">Our Services</h3>
            <div className="w-24 h-1.5 bg-yellow-400 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:border-[#004a99] transition-all"
              >
                <div className="text-3xl mb-4 text-[#004a99] group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="font-bold text-sm text-[#004a99] min-h-[40px] flex items-center uppercase">{service.title}</h4>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight mt-2">
                  Professional Service
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 bg-slate-100 p-6 rounded-xl border-dashed border-2 border-slate-300">
            <p className="text-sm text-slate-600">
              <span className="font-black text-[#004a99] uppercase tracking-wider">Note:</span> We also provide Income Certificate applications, various Online Form fill-ups, and essential Daily Grocery Items.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 text-center relative overflow-hidden group">
                <div className="w-48 h-48 bg-blue-100 rounded-full mx-auto mb-6 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                   <ImageIcon className="w-16 h-16 text-[#004a99]/20" />
                   {/* Placeholder for owner image */}
                   <span className="absolute inset-0 flex items-center justify-center bg-[#004a99]/5 opacity-0 group-hover:opacity-100 transition-opacity font-black text-4xl text-[#004a99]">KI</span>
                </div>
                <h2 className="font-black text-2xl text-slate-800 uppercase tracking-tight">Karibul Islam</h2>
                <p className="text-[#004a99] text-xs font-black uppercase tracking-widest mt-2">Owner & Operator</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-3xl font-black text-[#004a99] mb-6 uppercase tracking-tight">Meet The Owner</h3>
              <p className="text-lg text-slate-600 mb-8 font-medium italic border-l-4 border-yellow-400 pl-6 leading-relaxed">
                Dedicated to providing transparent and quick digital services to the people of Morigaon.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Experienced PNB CSP Agent",
                  "Authorized LIC Advisor",
                  "Online Portal Specialist",
                  "Fast Service Commitment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700 font-bold text-sm uppercase tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col mb-12">
            <h3 className="text-3xl font-black text-[#004a99] mb-2 uppercase tracking-tight">Our Gallery</h3>
            <div className="w-24 h-1.5 bg-yellow-400 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="aspect-video bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center p-4"
              >
                <div className="w-full h-full bg-slate-50 rounded-xl border-dashed border-2 border-slate-200 flex flex-col items-center justify-center gap-4 group cursor-pointer hover:bg-blue-50 transition-colors">
                  <ImageIcon className="w-12 h-12 text-slate-300 group-hover:text-[#004a99] transition-colors" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Photo</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-12 mb-8">
              <h3 className="text-4xl font-black text-[#004a99] mb-2 uppercase tracking-tight text-center">Get In Touch</h3>
              <div className="w-32 h-1.5 bg-yellow-400 rounded-full mx-auto"></div>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-6">
              <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100 space-y-8">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-[#004a99] p-3 rounded-xl text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-black text-[#004a99] uppercase tracking-widest text-xs mb-2">Location</h5>
                    <p className="text-slate-800 font-bold text-lg leading-snug">{businessInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#004a99] p-3 rounded-xl text-white">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-black text-[#004a99] uppercase tracking-widest text-xs mb-2">Email Address</h5>
                    <p className="text-slate-800 font-bold text-lg">{businessInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-[#004a99] p-3 rounded-xl text-white">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-black text-[#004a99] uppercase tracking-widest text-xs mb-2">Phone Number</h5>
                    <p className="text-slate-800 font-bold text-lg">{businessInfo.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col space-y-4">
              <a href={`tel:${businessInfo.phone}`} className="bg-[#004a99] hover:bg-blue-900 text-white font-black py-6 rounded-2xl flex items-center justify-center space-x-3 transition-all shadow-md uppercase tracking-widest text-sm">
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
              <a href={`https://wa.me/${businessInfo.whatsapp}`} className="bg-green-600 hover:bg-green-700 text-white font-black py-6 rounded-2xl flex items-center justify-center space-x-3 transition-all shadow-md uppercase tracking-widest text-sm">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>WhatsApp Us</span>
              </a>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 mt-2">
                 <p className="text-xs text-slate-500 font-bold uppercase tracking-widest text-center">Business Hours: Mon - Sat, 9 AM - 8 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-8 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h5 className="font-black text-[#004a99] uppercase tracking-tight mb-1 text-lg">Karibul Online Centre</h5>
            <p className="text-[11px] text-slate-400 font-medium whitespace-nowrap uppercase tracking-widest">
              © 2026 Professional Service Centre. Built for the community.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-[11px] text-slate-400 font-black uppercase tracking-widest">
            {['home', 'about', 'services', 'gallery', 'contact'].map((item) => (
              <button key={item} onClick={() => scrollToSection(item)} className="hover:text-[#004a99]">{item}</button>
            ))}
          </div>
          <p className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-sm">
            Ready for Google Sites / Blogger
          </p>
        </div>
      </footer>
    </div>
  );
}
