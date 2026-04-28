/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import { 
  Activity, 
  Droplets, 
  ShieldAlert, 
  HeartPulse, 
  Zap, 
  Brain, 
  Users, 
  User, 
  Wind, 
  Calendar, 
  MessageCircle, 
  Clock, 
  MapPin, 
  Phone, 
  Facebook, 
  Instagram, 
  ChevronRight, 
  X, 
  CheckCircle,
  Menu,
  Star,
  Search,
  ExternalLink,
  ArrowRight,
  HandHelping
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { specialties, Specialty } from "./specialties";

// Helper for dynamic icons
const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const icons: Record<string, any> = {
    Activity, Droplets, ShieldAlert, HeartPulse, Zap, Brain, Users, User, Wind
  };
  const Icon = icons[name] || Activity;
  return <Icon className={className} />;
};

export default function App() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredSpecialties = useMemo(() => {
    return specialties.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const kidneySpecialties = filteredSpecialties.filter(s => s.category === 'kidney');
  const otherSpecialties = filteredSpecialties.filter(s => s.category === 'other');

  return (
    <div className="min-h-screen selection:bg-clinic-green/10 selection:text-clinic-green">
      <Navbar onOpenMenu={() => setIsMenuOpen(true)} onOpenBooking={() => setIsAppointmentModalOpen(true)} />
      
      <main>
        <Hero onOpenBooking={() => setIsAppointmentModalOpen(true)} />
        
        <SocialProof />

        {/* Feature Section: Kidney Care Focus */}
        <section id="kidney-care" className="py-20 bg-clinic-green text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top-right"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                Global Standards in <span className="text-clinic-gold-light italic">Kidney Support</span>
              </h2>
              <p className="text-lg text-white/80 mb-10 leading-relaxed">
                Specializing in CKD, ESRD, and Dialysis support. Dr. Khalid Rehman brings over 20 years of experience 
                to provide gentle, non-invasive homeopathic protocols that complement your existing health regimen.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {specialties.filter(s => s.category === 'kidney').map((s) => (
                   <button 
                    key={s.id}
                    onClick={() => setSelectedSpecialty(s)}
                    className="flex items-center gap-4 bg-white/10 hover:bg-white/20 p-4 rounded-xl border border-white/10 transition-all text-left"
                   >
                     <div className="p-3 bg-clinic-gold/20 rounded-lg">
                       <IconComponent name={s.iconName} className="w-6 h-6 text-clinic-gold-light" />
                     </div>
                     <span className="font-medium text-lg">{s.id.toUpperCase().replace('-', ' ')}</span>
                   </button>
                 ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="specialties" className="py-24 container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="text-clinic-gold font-medium tracking-widest uppercase text-sm block mb-4">Our Specialties</span>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">Comprehensive Healing for <br/> <span className="text-clinic-green">Every Patient</span></h2>
            </div>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search symptoms or disease..." 
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-full focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSpecialties.map((specialty, index) => (
              <motion.div
                key={specialty.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`group cursor-pointer p-8 bg-white border-b-4 border-transparent hover:border-clinic-gold rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full ${specialty.category === 'kidney' ? 'bg-clinic-green/[0.02] !border-clinic-green/30' : ''}`}
              >
                <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">
                  <span role="img" aria-label={specialty.title}>
                    {specialty.id === 'kidney-failure' ? '🛡️' : 
                     specialty.id === 'skin-diseases' ? '🌱' :
                     specialty.id === 'female-hormonal-problems' ? '🧬' : '🧠'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-clinic-green mb-2">{specialty.title}</h3>
                <p className="text-xs text-slate-500 mb-6 flex-grow leading-relaxed">{specialty.description}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold text-clinic-gold uppercase tracking-widest">
                  View Detail <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
          
          {filteredSpecialties.length === 0 && (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 mb-4">No specialties found for "{searchQuery}"</p>
              <button onClick={() => setSearchQuery("")} className="text-clinic-green underline font-medium">Clear search</button>
            </div>
          )}
        </section>

        <DoctorSection />
        
        <ClinicDetails onOpenBooking={() => setIsAppointmentModalOpen(true)} />

        <FeesSection />
        
        <ReviewsSection />

        <BlogPreview />

        <SocialSection />
      </main>

      <Footer />
      
      <FloatingActions onOpenBooking={() => setIsAppointmentModalOpen(true)} />

      {/* Special Detail Modal */}
      <AnimatePresence>
        {selectedSpecialty && (
          <SpecialtyModal 
            specialty={selectedSpecialty} 
            onClose={() => setSelectedSpecialty(null)} 
            onBook={() => {
              setSelectedSpecialty(null);
              setIsAppointmentModalOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Appointment Modal */}
      <AnimatePresence>
        {isAppointmentModalOpen && (
          <AppointmentModal onClose={() => setIsAppointmentModalOpen(false)} />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <MobileMenu onClose={() => setIsMenuOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar({ onOpenMenu, onOpenBooking }: { onOpenMenu: () => void; onOpenBooking: () => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100 py-4 px-6 sm:px-12">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Fallback to monogram if logo is missing */}
            <div className="absolute inset-0 w-full h-full bg-clinic-green rounded-full flex items-center justify-center text-white font-serif text-2xl font-bold opacity-0 invisible group-only:visible group-only:opacity-100">F</div>
            <img 
              src="https://artifact.picoapps.xyz/pico-image-gen/51ca7389-768a-4933-913a-a1b63ceca874" 
              alt="Fasih's Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement?.querySelector('.fallback-monogram')?.classList.remove('hidden');
              }}
            />
            <div className="fallback-monogram hidden absolute inset-0 w-full h-full bg-clinic-green rounded-full flex items-center justify-center text-white font-serif text-2xl font-bold">F</div>
          </div>
          <div>
            <h1 className="text-sm font-bold text-clinic-green tracking-widest uppercase leading-none">Fasih's International</h1>
            <p className="text-[11px] text-clinic-gold font-bold uppercase">Homeopathic Clinic</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-600">
          <a href="#specialties" className="hover:text-clinic-green transition-colors underline-offset-8 hover:underline">Specialties</a>
          <a href="#about" className="hover:text-clinic-green transition-colors underline-offset-8 hover:underline">About Doctor</a>
          <a href="#details" className="hover:text-clinic-green transition-colors underline-offset-8 hover:underline">Timings</a>
          <a href="#contact" className="hover:text-clinic-green transition-colors underline-offset-8 hover:underline">Contact</a>
          <button 
            onClick={onOpenBooking}
            className="bg-clinic-green text-white px-6 py-2.5 rounded-full hover:bg-clinic-green-light transition-all shadow-lg shadow-clinic-green/20"
          >
            Book Appointment
          </button>
        </div>

        <button onClick={onOpenMenu} className="lg:hidden p-2 text-slate-900">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}

function Hero({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-clinic-green/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/4"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-clinic-green/5 border border-clinic-green/20 rounded-full text-clinic-green text-sm font-semibold mb-8">
                <div className="w-2 h-2 bg-clinic-green rounded-full animate-pulse"></div>
                Trusted Homeopathic Care Since 2000
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-clinic-green mb-8 leading-[1.1]">
                Fasih's way: <br/>
                <span className="text-clinic-gold">Gentle cure,</span> <br/>
                lasting health.
              </h1>
              
              <div className="border-l-4 border-clinic-gold pl-6 mb-10">
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Dr. Khalid Rehman</h2>
                <p className="text-sm text-slate-500 font-medium mb-3">DHMS, RHMP (Pak), BHMS (Germany), FFHom (UK)</p>
                <p className="text-slate-600 leading-relaxed max-w-lg">
                  Senior Consultant with over 20+ years of clinical excellence in Pakistan and Europe.
                </p>
                <div className="inline-block bg-soft-bg text-clinic-green px-4 py-2 rounded border border-clinic-green/30 text-sm font-bold mt-4 italic">
                  Specialist in CKD, ESRD & Dialysis Support
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button 
                  onClick={onOpenBooking}
                  className="bg-clinic-green text-white px-8 py-3.5 rounded-sm text-sm font-bold hover:bg-clinic-green-light transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  📅 APPOINTMENT SYSTEM
                </button>
                <a 
                  href="https://wa.me/923012226240"
                  target="_blank"
                  className="border border-clinic-green text-clinic-green px-8 py-3.5 rounded-sm text-sm font-bold hover:bg-clinic-green hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  💬 WHATSAPP CONSULTATION
                </a>
              </div>
              <p className="text-[11px] text-slate-400 font-medium mt-6 uppercase tracking-wider">
                ★ Trusted by patients locally and internationally since 2004
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-full"
          >
            <div className="relative z-10 overflow-hidden rounded-xl bg-soft-bg aspect-[4/5] flex items-end justify-center">
               <img 
                src="https://artifact.picoapps.xyz/pico-image-gen/143574c3-e81a-4ea8-9104-580a6566cb71" 
                alt="Dr. Khalid Rehman"
                className="w-4/5 h-[90%] object-cover object-top rounded-t-full shadow-inner"
                referrerPolicy="no-referrer"
               />
               <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-lg border-l-4 border-clinic-green shadow-lg">
                  <div className="font-bold text-sm text-clinic-green mb-1 uppercase tracking-tight">Direct Kidney Care</div>
                  <p className="text-[11px] text-slate-600 leading-tight">Providing holistic support for dialysis patients with proven results.</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <div className="border-y border-slate-100 py-12 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-400 font-medium tracking-[0.2em] text-xs uppercase mb-8">Trusted by patients locally and internationally</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale filter">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold"><Activity className="text-clinic-green" /> Pakistan</div>
          <div className="flex items-center gap-2 font-serif text-2xl font-bold"><Zap className="text-clinic-green" /> Germany</div>
          <div className="flex items-center gap-2 font-serif text-2xl font-bold"><ShieldAlert className="text-clinic-green" /> UK</div>
          <div className="flex items-center gap-2 font-serif text-2xl font-bold"><HeartPulse className="text-clinic-green" /> UAE</div>
        </div>
      </div>
    </div>
  );
}

function DoctorSection() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
             <div className="aspect-[4/5] rounded-xl overflow-hidden bg-soft-bg border border-slate-200 shadow-sm">
                <img 
                  src="https://artifact.picoapps.xyz/pico-image-gen/143574c3-e81a-4ea8-9104-580a6566cb71" 
                  alt="Dr. Khalid Rehman Consultation"
                  className="w-full h-full object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="border-l-4 border-clinic-gold pl-8">
              <span className="text-clinic-green font-bold tracking-widest uppercase text-xs block mb-4">Lead Consultant</span>
              <h2 className="text-4xl md:text-5xl font-bold text-clinic-green mb-8 leading-tight">Expert Care for <br/> Complex Disorders</h2>
              
              <div className="space-y-6 text-slate-600 leading-relaxed max-w-xl">
                <p>
                  Dr. Khalid Rehman is a internationally trained Homeopathic Consultant with over <strong>two decades</strong> of clinical excellence. 
                </p>
                <p>
                   As a specialist in <strong>Kidney Diseases (CKD, ESRD)</strong> and <strong>Dialysis Support</strong>, he provides non-invasive therapies that complement modern medicine to restore quality of life.
                </p>
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "DHMS, RHMP (Pakistan)",
                    "BHMS (Germany)",
                    "FFHom (UK)",
                    "20+ Years Practice"
                  ].map((qual, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-clinic-green">
                      <CheckCircle className="text-clinic-gold w-5 h-5 flex-shrink-0" /> {qual}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClinicDetails({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="details" className="py-24 bg-white relative">
       <div className="container mx-auto px-6">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           <div className="lg:col-span-1 p-10 bg-slate-900 rounded-[2.5rem] text-white">
             <h3 className="text-3xl font-serif mb-8">Clinic Timings</h3>
             <ul className="space-y-6">
               <li className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white/60">Monday — Saturday</span>
                 <span className="font-semibold">5 PM – 10 PM</span>
               </li>
               <li className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white/60">Sunday</span>
                 <span className="text-clinic-gold">By Appointment</span>
               </li>
               <li className="flex justify-between items-center border-b border-white/10 pb-4">
                 <span className="text-white/60">Online Consultation</span>
                 <span className="font-semibold">Same Hours</span>
               </li>
               <li className="flex justify-between items-start pt-2">
                 <div className="flex gap-3">
                   <Clock className="w-5 h-5 text-clinic-gold" />
                   <div>
                     <span className="block font-semibold">24/7 Response</span>
                     <span className="text-sm text-white/50 italic">Emergency messages accepted</span>
                   </div>
                 </div>
               </li>
             </ul>
             <button 
              onClick={onOpenBooking}
              className="w-full mt-10 py-4 bg-clinic-green hover:bg-clinic-green-light transition-all rounded-xl font-bold flex items-center justify-center gap-2"
             >
               Book My Slit
             </button>
           </div>

           <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="p-8 glass-card rounded-[2.5rem] relative overflow-hidden">
                <div className="p-4 bg-clinic-green/5 rounded-2xl w-fit mb-6 text-clinic-green">
                   <MapPin className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif mb-4">Location</h3>
                <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                  Fasih's International Homeopathic Clinic <br/>
                  Patel Para, Garden East, <br/>
                  Karachi, Pakistan
                </p>
                <div className="h-48 w-full bg-slate-100 rounded-2xl overflow-hidden grayscale relative">
                  {/* Mock map */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="text-clinic-green w-10 h-10 animate-bounce" />
                  </div>
                  <img src="https://picsum.photos/seed/map/600/300" alt="Map" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
                </div>
             </div>

             <div className="p-8 glass-card rounded-[2.5rem] flex flex-col">
                <div className="p-4 bg-clinic-green/5 rounded-2xl w-fit mb-6 text-clinic-green text-3xl">
                   <Phone className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif mb-4">Contact Support</h3>
                <p className="text-slate-600 mb-8 flex-grow">
                  Reach out for appointments, follow-ups, or online consultancy payments via EasyPaisa/JazzCash.
                </p>
                
                <div className="space-y-4">
                  <a href="tel:03012226240" className="flex items-center gap-4 p-4 bg-slate-50 hover:bg-slate-100 transition-colors rounded-xl border border-slate-200/50">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm"><Phone className="w-5 h-5 text-clinic-green" /></div>
                    <span className="font-bold text-lg">0301 2226240</span>
                  </a>
                  <a href="https://wa.me/923012226240" className="flex items-center gap-4 p-4 bg-clinic-green/5 hover:bg-clinic-green/10 transition-colors rounded-xl border border-clinic-green/20">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm"><MessageCircle className="w-5 h-5 text-clinic-green" /></div>
                    <span className="font-bold text-lg text-clinic-green">WhatsApp Now</span>
                  </a>
                </div>
             </div>
           </div>
         </div>
       </div>
    </section>
  );
}

function FeesSection() {
  return (
    <section className="py-24 bg-clinic-green text-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Treatment Fees</h2>
          <p className="text-white/60">Standardized pricing for high-quality care</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { tag: "In-Clinic", price: "1000", desc: "Full physical checkup and consultation" },
            { tag: "Online", price: "1000", desc: "Video/Audio consultancy from anywhere" },
            { tag: "Follow-up", price: "700", desc: "Progress check and remedy adjustment" }
          ].map((tier, i) => (
            <div key={i} className="p-10 bg-white/5 border border-white/10 rounded-3xl text-center group hover:bg-white hover:text-slate-900 transition-all duration-500">
               <span className="text-clinic-gold group-hover:text-clinic-green font-bold text-sm tracking-widest uppercase block mb-6">{tier.tag}</span>
               <div className="text-5xl font-serif font-bold mb-4">Rs. {tier.price}</div>
               <p className="text-white/50 group-hover:text-slate-500 mb-0">{tier.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <div className="inline-block p-6 bg-clinic-gold/20 border border-clinic-gold/30 rounded-2xl max-w-2xl">
              <p className="text-clinic-gold-light italic text-lg lg:text-xl font-medium"> 
                "We are committed to health equity. Consultations are <strong>free for needy patients</strong>. 
                Please mention your situation during appointment booking."
              </p>
           </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    { name: "Ahmed Khan", location: "Karachi", rating: 5, text: "Truly life-changing experience. Dr. Khalid managed my dialysis complications effectively where others struggled." },
    { name: "John Doe", location: "UK (Online)", rating: 5, text: "Excellent online consultation. Very professional and the medicines were delivered promptly." },
    { name: "Sarah Ali", location: "Lahore", rating: 5, text: "Best homeopathic treatment for PCODs. Highly recommended clinic!" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
           <div className="text-center md:text-left">
             <h2 className="text-4xl font-serif mb-2">Patient Feedback</h2>
             <p className="text-slate-500">What people say about Dr. Khalid Rehman</p>
           </div>
           <div className="flex items-center gap-2 text-clinic-gold text-lg font-bold">
             <Star className="fill-current" /> 4.9/5 Rating (500+ Reviews)
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {reviews.map((rev, i) => (
             <div key={i} className="p-8 glass-card rounded-[2rem] relative">
               <div className="flex gap-1 mb-4 text-clinic-gold">
                  {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
               </div>
               <p className="text-slate-600 mb-8 italic">"{rev.text}"</p>
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-clinic-green/10 rounded-full flex items-center justify-center font-bold text-clinic-green">{rev.name[0]}</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{rev.name}</h4>
                    <p className="text-xs text-slate-400 font-bold tracking-widest uppercase">{rev.location}</p>
                  </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

function BlogPreview() {
  const posts = [
    { title: "Kidney Care: 5 Habits for Longevity", date: "April 15, 2024", tag: "Health Tips" },
    { title: "Managing Heatwaves with Homeopathy", date: "April 10, 2024", tag: "Wellness" },
    { title: "Scientific Basis of Gentle Healing", date: "April 05, 2024", tag: "Research" }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-4xl font-serif mb-4">Latest from Health Journal</h2>
           <p className="text-slate-500">Expert advice on kidney care and natural living</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col">
               <div className="h-48 overflow-hidden bg-slate-100 shrink-0">
                  <img src={`https://picsum.photos/seed/post-${i}/600/400`} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
               </div>
               <div className="p-8 flex flex-col flex-grow">
                  <span className="text-clinic-green font-bold text-[10px] tracking-widest uppercase mb-4">{post.tag}</span>
                  <h3 className="text-xl font-serif group-hover:text-clinic-green transition-colors mb-6">{post.title}</h3>
                  <div className="mt-auto flex justify-between items-center text-sm text-slate-400">
                    <span>{post.date}</span>
                    <button className="w-10 h-10 rounded-full bg-slate-50 text-slate-900 flex items-center justify-center hover:bg-clinic-green hover:text-white transition-all"><ArrowRight className="w-4 h-4" /></button>
                  </div>
               </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <button className="px-8 py-3 border border-slate-200 rounded-full hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all font-medium">View All Articles</button>
        </div>
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section id="contact" className="py-24 border-t border-slate-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif mb-12 italic text-slate-500">Follow Our Journey</h2>
        <div className="flex flex-wrap justify-center gap-8">
           <a href="https://www.facebook.com/share/1GhWwEzpcb/" target="_blank" className="flex items-center gap-4 px-10 py-5 bg-[#1877F2] text-white rounded-2xl hover:scale-105 transition-all shadow-xl shadow-blue-500/20">
             <Facebook className="fill-current" />
             <div className="text-left">
               <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Follow on</p>
               <p className="text-lg font-bold">Facebook</p>
             </div>
           </a>
           <a href="https://www.instagram.com/khalidrehman_24" target="_blank" className="flex items-center gap-4 px-10 py-5 bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] text-white rounded-2xl hover:scale-105 transition-all shadow-xl shadow-pink-500/20">
             <Instagram />
             <div className="text-left">
               <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Follow on</p>
               <p className="text-lg font-bold">Instagram</p>
             </div>
           </a>
        </div>
      </div>
    </section>
  );
}

function SpecialtyModal({ specialty, onClose, onBook }: { specialty: Specialty; onClose: () => void; onBook: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] relative shadow-2xl flex flex-col md:flex-row"
      >
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-all text-slate-900">
          <X className="w-5 h-5" />
        </button>

        <div className="w-full md:w-1/3 bg-clinic-green text-white p-12 flex flex-col items-center text-center">
           <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mb-8">
              <IconComponent name={specialty.iconName} className="w-12 h-12" />
           </div>
           <h2 className="text-3xl font-serif mb-6">{specialty.title}</h2>
           <p className="text-white/70 leading-relaxed mb-8">{specialty.description}</p>
           <button 
            onClick={onBook} 
            className="w-full py-4 bg-clinic-gold hover:bg-clinic-gold-light text-white rounded-xl font-bold transition-all mt-auto"
           >
             Book Consultation
           </button>
        </div>

        <div className="w-full md:w-2/3 p-12">
           <div className="grid grid-cols-1 gap-10">
             <div>
                <h4 className="text-clinic-green font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Common Symptoms</h4>
                <div className="flex flex-wrap gap-2">
                  {specialty.symptoms.map((s, i) => <span key={i} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-full text-sm border border-slate-100">{s}</span>)}
                </div>
             </div>

             <div>
                <h4 className="text-clinic-green font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Underlying Causes</h4>
                <div className="flex flex-wrap gap-2">
                  {specialty.causes.map((c, i) => <span key={i} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-full text-sm border border-slate-100">{c}</span>)}
                </div>
             </div>

             <div>
                <h4 className="text-clinic-green font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Homeopathic Approach</h4>
                <p className="text-slate-600 leading-relaxed">{specialty.approach}</p>
             </div>

             <div>
                <h4 className="text-clinic-green font-bold tracking-widest text-xs uppercase mb-4 flex items-center gap-2"><ArrowRight className="w-3 h-3" /> Lifestyle Advice</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {specialty.lifestyle.map((l, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle className="w-4 h-4 text-clinic-gold flex-shrink-0" /> <span className="text-sm">{l}</span>
                    </li>
                  ))}
                </ul>
             </div>
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AppointmentModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    date: "",
    time: "5:00 PM",
    reason: ""
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setIsSuccess(true);
    // WhatsApp redirect would go here in real app
  };

  const whatsappMessage = `Dear ${formData.name}, Your appointment with Dr. Khalid Rehman is confirmed: 📅 Date: ${formData.date} | ⏰ Time: ${formData.time} 📍 Fasih's Homeopathic Clinic, Patel Para Garden East Karachi. Please arrive 10 minutes early.`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-xl rounded-[2.5rem] relative shadow-2xl p-10 sm:p-12"
      >
        <button onClick={onClose} className="absolute top-8 right-8 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-all text-slate-900">
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <>
            <div className="mb-10">
              <span className="text-clinic-green font-bold text-xs tracking-widest uppercase mb-2 block">Step {step} of 2</span>
              <h2 className="text-3xl font-serif">Book Appointment</h2>
              <p className="text-slate-500">Please fill your details below</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Patient Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Abdullah Khan"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
                      <input 
                        required
                        type="number" 
                        placeholder="Age"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none"
                        value={formData.age}
                        onChange={e => setFormData({...formData, age: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">WhatsApp Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="03xx xxxxxxx"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <button type="button" onClick={() => step === 1 && formData.name && formData.phone ? setStep(2) : null} className="w-full py-4 bg-clinic-green text-white rounded-2xl font-bold shadow-lg shadow-clinic-green/20">Continue</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Select Date</label>
                      <input 
                        required
                        type="date" 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Preferred Time</label>
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none"
                        value={formData.time}
                        onChange={e => setFormData({...formData, time: e.target.value})}
                      >
                        <option>5:00 PM</option>
                        <option>6:00 PM</option>
                        <option>7:00 PM</option>
                        <option>8:00 PM</option>
                        <option>9:00 PM</option>
                        <option>10:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Brief Reason (Optional)</label>
                    <textarea 
                      placeholder="e.g. Kidney checkup, Skin issues..."
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-clinic-green/20 focus:border-clinic-green outline-none h-24 resize-none"
                      value={formData.reason}
                      onChange={e => setFormData({...formData, reason: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <button type="button" onClick={() => setStep(1)} className="py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold">Back</button>
                    <button type="submit" className="py-4 bg-clinic-green text-white rounded-2xl font-bold shadow-lg shadow-clinic-green/20">Confirm Booking</button>
                  </div>
                </div>
              )}
            </form>
          </>
        ) : (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-clinic-green/10 text-clinic-green rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-serif mb-4">Request Sent!</h2>
            <p className="text-slate-500 mb-10 leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. We've received your request for <strong>{formData.date} at {formData.time}</strong>.
              You will receive an "Auto WhatsApp Reply" shortly.
            </p>
            
            <div className="bg-clinic-green/5 p-6 rounded-2xl border border-clinic-green/20 text-left mb-8">
              <p className="text-xs font-bold text-clinic-green uppercase tracking-widest mb-2">WhatsApp Preview</p>
              <p className="text-sm text-slate-600 italic">"{whatsappMessage}"</p>
            </div>

            <button onClick={onClose} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">Return Home</button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div 
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[120] bg-white flex flex-col p-12"
    >
      <button onClick={onClose} className="ml-auto p-4 bg-slate-100 rounded-full"><X className="w-6 h-6" /></button>
      <div className="flex flex-col gap-8 mt-20 text-3xl font-serif">
        <a href="#kidney-care" onClick={onClose} className="hover:text-clinic-green">Kidney Care</a>
        <a href="#specialties" onClick={onClose} className="hover:text-clinic-green">Specialties</a>
        <a href="#about" onClick={onClose} className="hover:text-clinic-green">About Doctor</a>
        <a href="#details" onClick={onClose} className="hover:text-clinic-green">Location & Contact</a>
      </div>
      
      <div className="mt-auto flex flex-col gap-4">
        <a href="tel:03012226240" className="flex items-center gap-4 text-xl font-bold px-8 py-5 bg-clinic-green text-white rounded-2xl justify-center"><Phone className="w-5 h-5" /> 0301 2226240</a>
        <div className="flex justify-center gap-6 text-slate-400">
           <a href="https://www.facebook.com/share/1GhWwEzpcb/" target="_blank"><Facebook /></a>
           <a href="https://www.instagram.com/khalidrehman_24" target="_blank"><Instagram /></a>
        </div>
      </div>
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1A301A] text-white pt-16 pb-12 border-t-4 border-clinic-gold">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12 border-b border-white/5 pb-12">
          <div className="max-w-sm">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-2">
                   <img 
                    src="https://artifact.picoapps.xyz/pico-image-gen/51ca7389-768a-4933-913a-a1b63ceca874" 
                    alt="Fasih's Logo" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white tracking-widest uppercase leading-none">Fasih's International</h1>
                  <p className="text-xs text-clinic-gold font-bold uppercase">Homeopathic Clinic</p>
                </div>
             </div>
             <p className="text-sm text-white/50 leading-relaxed">
               Providing world-class homeopathic consultation with a focus on kidney care, chronic ailments, and holistic well-being.
             </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16">
            <div className="info-item">
              <h4 className="text-[10px] font-bold text-clinic-gold uppercase tracking-widest mb-4">Clinic Timings</h4>
              <p className="text-sm mb-1 opacity-90">Mon – Sat: 5 PM – 10 PM</p>
              <p className="text-sm mb-1 opacity-90">Online: Same Timings</p>
              <p className="text-sm opacity-90">Emergency: 24/7 Available</p>
            </div>
            <div className="info-item">
              <h4 className="text-[10px] font-bold text-clinic-gold uppercase tracking-widest mb-4">Contact</h4>
              <p className="text-sm mb-1 opacity-90">Patel Para, Karachi</p>
              <p className="text-sm mb-1 opacity-90">0301 2226240</p>
              <p className="text-sm opacity-90">WhatsApp Support</p>
            </div>
            <div className="info-item">
              <h4 className="text-[10px] font-bold text-clinic-gold uppercase tracking-widest mb-4">Payments</h4>
              <p className="text-sm mb-1 opacity-90">EasyPaisa | JazzCash</p>
              <p className="text-sm mb-1 opacity-90">Bank Transfer</p>
              <p className="text-sm opacity-90">Worldwide Delivery</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-4">
            Homeopathic treatment supports natural healing and is not a substitute for emergency medical care.
          </p>
          <p className="text-[10px] text-white/20 uppercase tracking-widest">
            © {new Date().getFullYear()} Fasih's International. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <div className="fixed bottom-8 right-8 z-[90] flex flex-col gap-4">
      <motion.a 
        href="https://wa.me/923012226240"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 bg-clinic-green text-white rounded-full flex items-center justify-center shadow-xl border border-white/20"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </motion.a>
      <motion.a 
        href="https://www.facebook.com/share/1GhWwEzpcb/"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 bg-white text-clinic-green rounded-full flex items-center justify-center shadow-xl border border-slate-100"
      >
        <Facebook className="w-5 h-5 fill-current" />
      </motion.a>
      <motion.a 
        href="https://www.instagram.com/khalidrehman_24"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        className="w-12 h-12 bg-white text-clinic-green rounded-full flex items-center justify-center shadow-xl border border-slate-100"
      >
        <Instagram className="w-5 h-5" />
      </motion.a>
    </div>
  );
}
