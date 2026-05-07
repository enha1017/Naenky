import React, { useState, useEffect } from 'react';
import { Leaf, Zap, Shield, ArrowRight, Menu, User, ShoppingBag, BatteryCharging, Wind, CheckCircle, Lock, Award, Wrench, FileText, Clock, Star, HelpCircle, Calendar } from 'lucide-react';
import './App.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">
        <Leaf className="logo-icon" size={32} />
        NAENKY
      </div>
      <div className="nav-links">
        <a href="#models" className="nav-link">Fleet</a>
        <a href="#pricing" className="nav-link">Pricing</a>
        <a href="#verification" className="nav-link">Verify</a>
        <a href="#equipment" className="nav-link">Equipment</a>
        <a href="#repairs" className="nav-link">Repairs</a>
        <a href="#apply" className="nav-link">Apply</a>
        <a href="#sponsors" className="nav-link">Sponsors</a>
        <a href="#news" className="nav-link">News</a>
        <a href="#faq" className="nav-link">FAQ</a>
        <a href="#live-map" className="nav-link">Map</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#impact" className="nav-link">Impact</a>
      </div>
      <div className="nav-actions">
        <a href="#apply" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', marginRight: '1rem', textDecoration: 'none' }}>
          APPLY NOW
        </a>
        <button className="btn-icon">
          <User size={20} />
        </button>
        <button className="btn-icon">
          <ShoppingBag size={20} />
        </button>
        <button className="btn-icon" style={{ display: 'none' /* Show on mobile */ }}>
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="gradient-blob blob-1"></div>
      <div className="gradient-blob blob-2"></div>
      
      <div className="hero-content animate-fade-in delay-100">
        <div className="hero-badge">
          <Leaf size={16} /> Eco-Friendly Mobility for the Future
        </div>
        <h1 className="hero-title">
          Ride the <span className="text-gradient">Future.</span><br />
          Save the Planet.
        </h1>
        <p className="hero-subtitle">
          Experience the thrill of electric transit with NAENKY's premium e-bikes and e-scooters. Designed for performance, built for sustainability.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">
            Explore Fleet <ArrowRight size={20} />
          </button>
          <button className="btn-secondary">
            Our Environmental Impact
          </button>
        </div>
      </div>

      <div className="hero-visual animate-fade-in delay-300">
        <div className="abstract-vehicle">
           {/* Pure CSS representation. We create an abstract tech e-bike/scooter form */}
           <div className="frame"></div>
           <div className="handlebar"></div>
           <div className="wheel front"></div>
           <div className="wheel back"></div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" id="models">
      <h2 className="section-title animate-fade-in">Electric <span className="text-gradient">Performance</span></h2>
      <p className="section-subtitle animate-fade-in delay-100">
        Choose your perfect ride. Whether you prefer the raw speed of our e-scooters or the rugged endurance of our e-bikes.
      </p>

      <div className="features-grid">
        <div className="glass-panel feature-card animate-fade-in delay-200">
          <div className="feature-icon-wrapper">
            <Zap size={32} />
          </div>
          <h3>Urban E-Scooter</h3>
          <p>Sleek, foldable, and shockingly fast. Built for short distances, cutting through traffic with ease.</p>
          
          <div className="feature-stats">
            <div className="stat">
              <span className="stat-value">25 mi</span>
              <span className="stat-label">Max Range</span>
            </div>
            <div className="stat">
              <span className="stat-value">20 mph</span>
              <span className="stat-label">Top Speed</span>
            </div>
          </div>
          <button className="btn-secondary" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.2)' }}>
            Configure Urban
          </button>
        </div>

        <div className="glass-panel feature-card animate-fade-in delay-250">
          <div className="feature-icon-wrapper">
            <Wind size={32} />
          </div>
          <h3>Long-Distance E-Scooter</h3>
          <p>Extended battery life and upgraded suspension. Perfect for longer commutes without breaking a sweat.</p>
          
          <div className="feature-stats">
            <div className="stat">
              <span className="stat-value">55 mi</span>
              <span className="stat-label">Max Range</span>
            </div>
            <div className="stat">
              <span className="stat-value">30 mph</span>
              <span className="stat-label">Top Speed</span>
            </div>
          </div>
          <button className="btn-secondary" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.2)' }}>
            Configure Long-Range
          </button>
        </div>

        <div className="glass-panel feature-card animate-fade-in delay-300">
          <div className="feature-icon-wrapper">
            <Shield size={32} />
          </div>
          <h3>The NAENKY E-Bike</h3>
          <p>Engineered for all terrains. Powerful pedal-assist technology meets premium comfort.</p>
          
          <div className="feature-stats">
            <div className="stat">
              <span className="stat-value">80 mi</span>
              <span className="stat-label">Max Range</span>
            </div>
            <div className="stat">
              <span className="stat-value">3.5 hr</span>
              <span className="stat-label">Fast Charge</span>
            </div>
          </div>
          <button className="btn-secondary" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.2)' }}>
            Configure Bike
          </button>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <h2 className="section-title animate-fade-in">Student <span className="text-gradient">Pricing & Access</span></h2>
      <p className="section-subtitle animate-fade-in delay-100">
        Flexible options designed for students. Choose between our all-inclusive semester pass or pay-as-you-go with off-peak discounts.
      </p>

      <div className="features-grid">
        <div className="glass-panel feature-card animate-fade-in delay-200">
          <div className="feature-icon-wrapper">
            <Clock size={32} />
          </div>
          <h3>Time-Based Student Discounts</h3>
          <p>Ride cheaper during off-peak hours! Perfect for late-night study sessions or mid-day campus runs.</p>
          
          <div className="feature-stats" style={{ flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
            <div className="stat" style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
              <span className="stat-label" style={{ fontSize: '1.1rem' }}>10:00 AM - 3:00 PM</span>
              <span className="stat-value" style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>-30% Off</span>
            </div>
            <div className="stat" style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
              <span className="stat-label" style={{ fontSize: '1.1rem' }}>8:00 PM - 6:00 AM</span>
              <span className="stat-value" style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>-50% Off</span>
            </div>
          </div>
        </div>

        <div className="glass-panel feature-card animate-fade-in delay-250">
          <div className="feature-icon-wrapper">
            <Calendar size={32} />
          </div>
          <h3>Monthly Access Pass</h3>
          <p>Unlimited access to both E-Bikes and E-Scooters for a full month. Perfect for short-term flexibility.</p>
          
          <div className="feature-stats" style={{ flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
             <h2 className="text-gradient" style={{ fontSize: '3.5rem', margin: '0.5rem 0', fontWeight: '800' }}>€39</h2>
             <p style={{ opacity: 0.8 }}>Valid for 1 full month</p>
          </div>
          <a href="#apply" className="btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
            Get Monthly Pass
          </a>
        </div>

        <div className="glass-panel feature-card animate-fade-in delay-300">
          <div className="feature-icon-wrapper">
            <Star size={32} />
          </div>
          <h3>Semester Access Pass</h3>
          <p>Unlimited access to both E-Bikes and E-Scooters for the entire semester. One payment, endless rides.</p>
          
          <div className="feature-stats" style={{ flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
             <h2 className="text-gradient" style={{ fontSize: '3.5rem', margin: '0.5rem 0', fontWeight: '800' }}>€199</h2>
             <p style={{ opacity: 0.8 }}>Valid for 4 full months</p>
          </div>
          <a href="#apply" className="btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
            Get Semester Pass
          </a>
        </div>
      </div>
    </section>
  );
}

function StudentVerification() {
  const [matricNumber, setMatricNumber] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (matricNumber.trim().length > 5) { // Simple mock validation
      setIsVerified(true);
    }
  };

  return (
    <section className="section verification-section" id="verification">
      <div className="verification-container glass-panel animate-fade-in">
        <div className="verification-content">
          <div className="verification-badge">
            <Lock size={16} /> Student Exclusive
          </div>
          <h2>Verify Your <span className="text-gradient">Student Status</span></h2>
          <p>Enter your school matriculation number to unlock exclusive rentals, student discounts, and priority access to our fleet.</p>
          
          {isVerified ? (
            <div className="verification-success animate-fade-in">
              <CheckCircle size={48} className="success-icon" />
              <h3>Identity Verified!</h3>
              <p>Welcome! You now have full access to student rental rates.</p>
            </div>
          ) : (
            <form onSubmit={handleVerify} className="verification-form">
              <input 
                type="text" 
                placeholder="Enter Matriculation Number" 
                className="form-input"
                value={matricNumber}
                onChange={(e) => setMatricNumber(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Verify Identity
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SafetyEquipment() {
  return (
    <section className="section equipment-section" id="equipment">
      <h2 className="section-title animate-fade-in">Safety <span className="text-gradient">Equipment</span></h2>
      <p className="section-subtitle animate-fade-in delay-100">
        Ride safely with our premium gear. Available for rent with your ride or purchase to keep.
      </p>

      <div className="equipment-grid">
        <div className="glass-panel equipment-card animate-fade-in delay-200">
          <div className="equipment-icon-wrapper">
            <Shield size={40} />
          </div>
          <h3>Aero Helmet</h3>
          <p>Lightweight, aerodynamic helmet with integrated LED lights for night riding.</p>
          <div className="equipment-pricing">
            <span>€3 / ride (rent)</span>
            <span>€45 (buy)</span>
          </div>
          <div className="equipment-buttons">
            <button className="btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem', flex: 1 }}>Rent</button>
            <button className="btn-secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem', flex: 1 }}>Buy</button>
          </div>
        </div>

        <div className="glass-panel equipment-card animate-fade-in delay-300">
          <div className="equipment-icon-wrapper">
            <Award size={40} />
          </div>
          <h3>Knee & Elbow Pads</h3>
          <p>High-impact resistance padding to ensure maximum protection during your rides.</p>
          <div className="equipment-pricing">
            <span>€2 / ride (rent)</span>
            <span>€30 (buy)</span>
          </div>
          <div className="equipment-buttons">
            <button className="btn-primary" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem', flex: 1 }}>Rent</button>
            <button className="btn-secondary" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem', flex: 1 }}>Buy</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function RepairAppointment() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section verification-section" id="repairs">
      <div className="verification-container glass-panel animate-fade-in">
        <div className="verification-content">
          <div className="verification-badge">
            <Wrench size={16} /> Certified Service
          </div>
          <h2>Book a <span className="text-gradient">Repair</span></h2>
          <p>Need your e-bike or e-scooter serviced? Book an appointment with our certified technicians.</p>
          
          {submitted ? (
            <div className="verification-success animate-fade-in">
              <CheckCircle size={48} className="success-icon" />
              <h3>Appointment Confirmed!</h3>
              <p>We've received your request. See you soon!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="verification-form">
              <select className="form-input" required defaultValue="" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <option value="" disabled>Select Vehicle Type</option>
                <option value="ebike">E-Bike</option>
                <option value="escooter_urban">Urban E-Scooter</option>
                <option value="escooter_long">Long-Distance E-Scooter</option>
              </select>
              <input 
                type="date" 
                className="form-input"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', colorScheme: 'dark' }}
                required
              />
              <textarea 
                placeholder="Describe the issue..." 
                className="form-input"
                style={{ resize: 'vertical', minHeight: '80px', fontFamily: 'inherit' }}
                required
              />
              <button type="submit" className="btn-primary">
                Book Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function VehicleApplication() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section verification-section" id="apply">
      <div className="verification-container glass-panel animate-fade-in">
        <div className="verification-content">
          <div className="verification-badge">
            <FileText size={16} /> Leasing Program
          </div>
          <h2>Apply for <span className="text-gradient">A Ride</span></h2>
          <p>Join our long-term rental program. Apply today to secure an e-bike or e-scooter for the semester.</p>
          
          {submitted ? (
            <div className="verification-success animate-fade-in">
              <CheckCircle size={48} className="success-icon" />
              <h3>Application Submitted!</h3>
              <p>You'll hear back from our team in 1-2 business days.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="verification-form">
              <input type="text" placeholder="Full Name" className="form-input" required />
              <input type="email" placeholder="Email Address" className="form-input" required />
              <input type="text" placeholder="Matriculation Number" className="form-input" required />
              <select className="form-input" required defaultValue="" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                <option value="" disabled>Select Preferred Ride</option>
                <option value="monthly_pass">Monthly Access Pass (All Vehicles)</option>
                <option value="semester_pass">Semester Access Pass (All Vehicles)</option>
                <option value="ebike">E-Bike</option>
                <option value="escooter_urban">Urban E-Scooter</option>
                <option value="escooter_long">Long-Distance E-Scooter</option>
              </select>
              <button type="submit" className="btn-primary">
                Submit Application
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Sponsors() {
  return (
    <section className="section sponsors-section" id="sponsors" style={{ textAlign: 'center' }}>
      <h2 className="section-title animate-fade-in">Powered By <span className="text-gradient">Top Partners</span></h2>
      <p className="section-subtitle animate-fade-in delay-100">
        We are proud to be sponsored and supported by industry leaders who share our vision for sustainable mobility.
      </p>
      
      <div className="sponsors-grid" style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', marginTop: '3rem' }}>
        <div className="sponsor-card glass-panel animate-fade-in delay-200" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', minWidth: '280px', flex: 1, maxWidth: '400px' }}>
           <Award size={56} color="var(--primary-color)" />
           <h3>Constructor University</h3>
           <p style={{ fontSize: '1rem', opacity: 0.8 }}>Official Academic Partner</p>
        </div>
        <div className="sponsor-card glass-panel animate-fade-in delay-300" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', minWidth: '280px', flex: 1, maxWidth: '400px' }}>
           <Zap size={56} color="#00FF00" />
           <h3 style={{ color: '#00FF00' }}>Lime</h3>
           <p style={{ fontSize: '1rem', opacity: 0.8 }}>Official Fleet Partner</p>
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className="section news-section" id="news">
      <h2 className="section-title animate-fade-in">Latest <span className="text-gradient">News</span></h2>
      <div className="features-grid" style={{ marginTop: '3rem' }}>
        
        <div className="glass-panel animate-fade-in delay-100" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
          <div style={{ display: 'inline-block', padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: '2rem', fontSize: '0.8rem', width: 'fit-content' }}>
            Updates
          </div>
          <h3 style={{ fontSize: '1.4rem' }}>NAENKY Partners with Lime</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>We are thrilled to announce a strategic partnership with Lime to bring an additional 500 e-scooters to the campus area by next semester.</p>
          <a href="#" style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none', marginTop: 'auto', fontWeight: 'bold' }}>Read More <ArrowRight size={16} /></a>
        </div>

        <div className="glass-panel animate-fade-in delay-200" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
          <div style={{ display: 'inline-block', padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: '2rem', fontSize: '0.8rem', width: 'fit-content' }}>
            Milestones
          </div>
          <h3 style={{ fontSize: '1.4rem' }}>1 Million Rides Reached!</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>Thanks to our amazing student community, we've collectively saved over 1.2M tons of CO₂ by reaching our 1 millionth eco-friendly ride!</p>
          <a href="#" style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none', marginTop: 'auto', fontWeight: 'bold' }}>Read More <ArrowRight size={16} /></a>
        </div>

      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <h2 className="section-title animate-fade-in">Frequently Asked <span className="text-gradient">Questions</span></h2>
      <div className="faq-container" style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '3rem' }}>
        
        <div className="faq-item glass-panel animate-fade-in delay-100" style={{ padding: '2rem', textAlign: 'left' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', fontSize: '1.25rem' }}><HelpCircle size={24} color="var(--primary-color)"/> How do I verify my student status?</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>You can verify your student status by entering your university matriculation number in the Student Verification section above. Once verified, discounts apply automatically.</p>
        </div>

        <div className="faq-item glass-panel animate-fade-in delay-200" style={{ padding: '2rem', textAlign: 'left' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', fontSize: '1.25rem' }}><HelpCircle size={24} color="var(--primary-color)"/> What is included in the Semester Pass?</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>The Semester Pass gives you unlimited 60-minute rides on both our e-bikes and e-scooters for 4 full months. Additional minutes are billed at standard discounted rates.</p>
        </div>

        <div className="faq-item glass-panel animate-fade-in delay-300" style={{ padding: '2rem', textAlign: 'left' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', fontSize: '1.25rem' }}><HelpCircle size={24} color="var(--primary-color)"/> What if a vehicle breaks down?</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6' }}>If you experience an issue, safely park the vehicle and use our 'Repairs' form to notify us. We'll dispatch a team immediately and you won't be charged for the ride.</p>
        </div>

      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="section impact-section" id="impact">
      <div className="bg-grid"></div>
      <h2 className="section-title">Our Environmental <span className="text-gradient">Impact</span></h2>
      <p className="section-subtitle">
        Every NAENKY ride contributes to a greener earth. Here is the impact our riders have made so far.
      </p>

      <div className="impact-grid">
        <div className="impact-item glass-panel">
          <div className="impact-icon">
            <Wind size={40} />
          </div>
          <h4>1.2M</h4>
          <p>Tons of CO₂ Saved</p>
        </div>
        <div className="impact-item glass-panel">
          <div className="impact-icon">
            <BatteryCharging size={40} />
          </div>
          <h4>100%</h4>
          <p>Recyclable Batteries</p>
        </div>
        <div className="impact-item glass-panel">
          <div className="impact-icon">
            <Leaf size={40} />
          </div>
          <h4>50K+</h4>
          <p>Trees Planted from Sales</p>
        </div>
      </div>

      <div className="impact-grid" style={{ marginTop: '2rem' }}>
        <div className="impact-item glass-panel" style={{ padding: '2rem 1.5rem' }}>
          <h4 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>-90%</h4>
          <p style={{ fontWeight: '500' }}>Emissions vs Cars</p>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>E-scooters and e-bikes use a fraction of the energy of electric cars.</p>
        </div>
        <div className="impact-item glass-panel" style={{ padding: '2rem 1.5rem' }}>
          <h4 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>0 g/km</h4>
          <p style={{ fontWeight: '500' }}>Tailpipe Emissions</p>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>Absolutely zero direct air and noise pollution during operation.</p>
        </div>
        <div className="impact-item glass-panel" style={{ padding: '2rem 1.5rem' }}>
          <h4 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>-60%</h4>
          <p style={{ fontWeight: '500' }}>Traffic Congestion</p>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem' }}>Small vehicle footprints drastically reduce urban gridlock.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
           <div className="logo" style={{ fontSize: '1.5rem' }}>
            <Leaf className="logo-icon" size={24} />
            NAENKY
          </div>
          <p>Accelerating the global transition to sustainable urban mobility.</p>
        </div>
        
        <div className="footer-links">
          <h5>Products</h5>
          <ul>
            <li><a href="#models">E-Bikes</a></li>
            <li><a href="#models">E-Scooters</a></li>
            <li><a href="#accessories">Accessories</a></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h5>Company</h5>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#impact">Our Impact</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h5>Help</h5>
          <ul>
            <li><a href="#support">Support Center</a></li>
            <li><a href="#warranty">Warranty</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} NAENKY Mobility Inc. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

function LiveMap() {
  const mockVehicles = [
    { type: 'scooter', top: '35%', left: '48%', id: 1 },
    { type: 'bike', top: '55%', left: '42%', id: 2 },
    { type: 'scooter', top: '45%', left: '60%', id: 3 },
    { type: 'bike', top: '25%', left: '30%', id: 4 },
    { type: 'scooter', top: '70%', left: '65%', id: 5 },
    { type: 'scooter', top: '60%', left: '80%', id: 6 },
    { type: 'bike', top: '20%', left: '75%', id: 7 },
    { type: 'scooter', top: '40%', left: '20%', id: 8 },
  ];

  return (
    <section className="section map-section" id="live-map">
      <h2 className="section-title animate-fade-in">Live <span className="text-gradient">Fleet Tracking</span></h2>
      <p className="section-subtitle animate-fade-in delay-100">
        Locate available e-bikes and e-scooters currently stationed around the campus and city center.
      </p>

      <div className="glass-panel map-container animate-fade-in delay-200" style={{ marginTop: '3rem', padding: '1rem', height: '450px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
           {mockVehicles.map(v => (
             <div 
               key={v.id}
               className="map-pin"
               style={{
                 position: 'absolute',
                 top: v.top,
                 left: v.left,
                 background: v.type === 'scooter' ? 'var(--primary-color)' : '#00FF00',
                 color: '#000',
                 padding: '0.4rem',
                 borderRadius: '50%',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                 transform: 'translate(-50%, -50%)',
                 pointerEvents: 'auto',
                 cursor: 'pointer',
                 transition: 'transform 0.2s ease',
               }}
               title={v.type === 'scooter' ? 'Available E-Scooter' : 'Available E-Bike'}
               onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.2)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'}
             >
                {v.type === 'scooter' ? <Zap size={16} /> : <Wind size={16} />}
             </div>
           ))}
        </div>
        
        <iframe 
          title="Live Fleet Map"
          width="100%" 
          height="100%" 
          style={{ border: 0, borderRadius: '8px' }}
          loading="lazy" 
          allowFullScreen 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2386.426744007827!2d8.649397976868512!3d53.17424907226027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b12bcf5e714ba3%3A0xe48721c0ad5be3eb!2sConstructor%20University!5e0!3m2!1sen!2sde!4v1711200000000!5m2!1sen!2sde"
        ></iframe>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: 'var(--primary-color)', color: '#000', padding: '0.3rem', borderRadius: '50%', display: 'flex' }}><Zap size={14}/></div>
          <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>E-Scooter</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ background: '#00FF00', color: '#000', padding: '0.3rem', borderRadius: '50%', display: 'flex' }}><Wind size={14}/></div>
          <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>E-Bike</span>
        </div>
      </div>
    </section>
  );
}

function AboutUs() {
  return (
    <section className="section about-section" id="about">
      <h2 className="section-title animate-fade-in" style={{ textAlign: 'center' }}>About <span className="text-gradient">Us</span></h2>
      <div className="glass-panel animate-fade-in delay-100" style={{ padding: '3rem', textAlign: 'center', maxWidth: '800px', margin: '3rem auto 0 auto' }}>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.8)' }}>
          Made by Constructor University Students.
        </p>
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
          <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Team Members</h4>
          <div style={{ fontSize: '1.1rem', fontWeight: '500', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
            <span>Adelfhe Mae Albalate</span>
            <span>Eilo Endres</span>
            <span>Nadir Khan</span>
            <span>Noha El Kaniar</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <StudentVerification />
      <SafetyEquipment />
      <RepairAppointment />
      <VehicleApplication />
      <Sponsors />
      <News />
      <FAQ />
      <LiveMap />
      <AboutUs />
      <Impact />
      <Footer />
    </div>
  );
}

export default App;
