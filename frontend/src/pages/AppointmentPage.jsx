import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Mail } from 'lucide-react';
import { useLocation } from "react-router-dom";
import { toast } from '../hooks/use-toast';
import { services } from '../data/mockData';
import api from "../api";
import SEO from "@/components/SEO";
import PrivacyPolicy from "./PrivacyPolicy";


const API = "https://aashwashan-app-1.onrender.com/api";

const AppointmentPage = () => {
  const location = useLocation();
 const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  therapist: '',
  service: '',
  date: '',
  time: '',
  message: ''
});
  const [isSubmitting, setIsSubmitting] = useState(false);
const [showConsentModal, setShowConsentModal] = useState(false);
const [consentChecked, setConsentChecked] = useState(false);

  useEffect(() => {
  if (location.state?.therapist) {
    setFormData((prev) => ({
      ...prev,
      therapist: location.state.therapist,
    }));
  }
}, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("BOOKING FORM SUBMITTED - OPENING CONSENT MODAL");
  setConsentChecked(false);
  setShowConsentModal(true);
};

const confirmBooking = async () => {
  if (!consentChecked) {
    toast({
      title: "Consent Required",
      description: "Please accept the Terms & Conditions and Privacy Policy.",
      variant: "destructive"
    });
    return;
  }

  setShowConsentModal(false);
  setIsSubmitting(true);

  try {
    const response = await api.post(`${API}/appointments/request`, {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      therapist_name: formData.therapist || "Any Available",
      date: formData.date,
      time: formData.time,
      message: formData.message,
      sessionDuration: formData.service || "45 minutes",
      price: 999,
      consent_accepted: true
    });

    // Google Ads conversion tracking
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18582630853/ciuPCJzL6bodEMXj8ZxF'
      });
    }

    toast({
      title: "Appointment Requested!",
      description: "We've received your appointment request. Our team will contact you within 24 hours to confirm. A confirmation email has been sent to your email address."
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      therapist: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });

  } catch (error) {
    console.error('Error submitting appointment:', error);
    toast({
      title: "Error",
      description: "There was an error submitting your appointment. Please try again or call us directly.",
      variant: "destructive"
    });
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <>
    <SEO
  title="Book an Online Therapy Session | Aashwashan"
  description="Schedule your confidential online therapy session with experienced psychologists at Aashwashan."
  keywords="book therapy online, psychologist appointment"
  url="https://aashwashan.com/appointment"
/>
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-teal-600 font-semibold uppercase tracking-wider text-sm mb-4">
  BOOK YOUR FIRST SESSION
</p>

<h3 className="text-4xl lg:text-6xl font-bold mb-6">
  Talk to a Psychologist Who Understands You
</h3>

<p className="text-lg text-gray-600 max-w-2xl mx-auto">
  Private. Confidential. Online. Take the first step towards feeling better—we'll help you find the right psychologist.
</p>
<div className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-5 py-2 text-sm font-medium text-teal-700">
  <span className="h-2 w-2 rounded-full bg-green-500"></span>
  Confidential • Online • We'll contact you within 24 hours
</div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-10 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                   <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        <User className="inline w-4 h-4 mr-2" />Full Name *
                      </label>
                      <input 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        <Mail className="inline w-4 h-4 mr-2" />Email Address *
                      </label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-semibold mb-2">
                    <Phone className="inline w-4 h-4 mr-2" />Phone Number *
                  </label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                    placeholder="+91 8950772282"
                  />
                </div>
                
                <div>
  <label className="block text-sm font-semibold mb-2">
    Select Therapist *
  </label>

  <select
  name="therapist"
  value={formData.therapist}
  onChange={handleChange}
  required
  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
>
  <option value="">Choose a psychologist...</option>

  <option value="Prakhar Tiwari">Prakhar Tiwari</option>

  
  <option value="Anushka">Anushka</option>

  <option value="Kanika Dhariwal">Kanika Dhariwal</option>
</select>
</div>

                {/* Appointment Details */}
                <div className="mt-6">
                   <div>
                    <label className="block text-sm font-semibold mb-2">Select Service *</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                    >
                      <option value="">Choose a service...</option>
                      {services.map(service => (
                        <option key={service.id} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      <Calendar className="inline w-4 h-4 mr-2" />Preferred Date *
                    </label>
                    <input 
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      <Clock className="inline w-4 h-4 mr-2" />Preferred Time *
                    </label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors"
                    >
                      <option value="">Select time...</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">What would you like help with?</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-teal-600 focus:outline-none transition-colors resize-none"
                    placeholder="For example: Overthinking, relationship problems, work stress, anxiety, panic attacks... (Optional)"
                  ></textarea>
                </div>

                <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
  <p className="text-sm text-gray-700 leading-relaxed">
    🔒 <strong>Your privacy matters.</strong> Everything you share stays confidential.
    We'll contact you within 24 hours to confirm your preferred session time.
  </p>
</div>
                <button
  type="submit"
  onClick={() => console.log("BOOK BUTTON CLICKED")}
  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Booking Your Session...' : 'Book My Session'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-gradient-to-br from-teal-50 via-white to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-12 text-center">What to Expect</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
                <h3 className="font-bold text-lg mb-2">We Reach Out</h3>
                <p className="text-gray-600">Our team will contact you to understand your concern and confirm a suitable time.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
                <h3 className="font-bold text-lg mb-2">Meet Your Psychologist</h3>
                <p className="text-gray-600">Join your confidential online session and speak openly in a safe, judgment-free space.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
                <h3 className="font-bold text-lg mb-2">Your Healing Begins</h3>
                <p className="text-gray-600">We'll continue supporting you even after your first session with resources and guidance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">Need Immediate Help?</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            If you're experiencing a mental health crisis, please don't wait for an appointment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:08046110007" className="inline-block bg-white text-red-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 font-semibold text-lg">
              Tele MANAS: 08046110007
            </a>
            
          </div>
          <p className="mt-6 text-red-100 text-sm max-w-2xl mx-auto leading-relaxed">
  If you or someone you know is in immediate danger, please contact your local emergency services or visit the nearest hospital immediately.
</p>
        </div>
      </section>
    </div>

      {showConsentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6">
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-title"
          >
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 id="consent-title" className="text-xl font-bold text-gray-900">
                  Terms & Conditions and Privacy Policy
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Please read the following before confirming your booking.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowConsentModal(false)}
                className="rounded-full px-3 py-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-5">
              <article className="space-y-6 text-sm leading-7 text-gray-700">
                <section>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    Aashwashan – Terms & Conditions
                  </h3>
                  <p className="mb-2">
                    Operated by Subconscious Health Private Limited.
                  </p>
                  <p>
                    Last updated: 29 November 2026
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">1. Introduction</h4>
                  <p>
                    These Terms & Conditions govern your use of Aashwashan's
                    website, appointment booking services and related offerings.
                    By booking a session, you agree to these terms.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">2. Our Services</h4>
                  <p>
                    Aashwashan connects individuals with psychologists and
                    mental health professionals through online sessions.
                    Session duration depends on the service selected.
                    Our services are not a replacement for emergency medical care.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">3. Appointment Booking</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>No account is required to request an appointment.</li>
                    <li>You may book for yourself or another person if you have permission to share their details.</li>
                    <li>Preferred dates, times and psychologists are subject to availability.</li>
                    <li>Submitting a request does not guarantee confirmation.</li>
                    <li>Please provide accurate contact and booking information.</li>
                  </ul>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">4. Psychologist Availability</h4>
                  <p>
                    If your preferred psychologist is unavailable, we may offer
                    another available professional. If you decline the
                    alternative, you will receive a 100% refund for that booking.
                    You may also request a psychologist change, subject to availability.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">5. Payments</h4>
                  <p>
                    Payments are made directly to Aashwashan through available
                    payment methods. Aashwashan coordinates payments with its
                    associated psychologists and professionals.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">6. Cancellation and Rescheduling</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Cancellation at least one hour before the session is eligible for a full refund or rescheduling to the next day, subject to availability.</li>
                    <li>A booking may be rescheduled once.</li>
                    <li>Late cancellations and missed sessions will be reviewed based on the circumstances. Please contact our support team.</li>
                  </ul>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">7. Refund Processing</h4>
                  <p>
                    Eligible refunds will be processed within 7 days of refund approval.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">8. Late Arrival</h4>
                  <p>
                    Please inform the team or psychologist if you arrive late.
                    Any adjustment to the session will depend on the circumstances
                    and the psychologist's availability.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">9. Session Language</h4>
                  <p>
                    Language preferences will be accommodated subject to the
                    availability of the selected psychologist.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">10. Professional Relationship</h4>
                  <p>
                    Psychologists and professionals associated with Aashwashan
                    may work with us as independent or partner professionals.
                    Customers are expected to communicate respectfully and
                    provide accurate information relevant to their sessions.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">11. Refunds and Service Concerns</h4>
                  <p>
                    Dissatisfaction with a completed session, by itself, does
                    not automatically qualify for a refund. You may contact our
                    support team to raise a service concern.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">12. Minors</h4>
                  <p>
                    Services may be available to adults and minors. For minors,
                    appropriate parent or legal guardian consent and involvement
                    will be required.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">13. Changes to These Terms</h4>
                  <p>
                    Aashwashan may update these Terms from time to time.
                    Updated terms will be published on our website.
                  </p>
                </section>

                <section>
                  <h4 className="font-bold text-gray-900">14. Contact Us</h4>
                  <p>
                    Subconscious Health Private Limited (Aashwashan)
                    <br />
                    Email: care@aashwashan.com
                    <br />
                    Website: https://aashwashan.com/
                  </p>
                </section>

                <div className="border-t pt-6">
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    Privacy Policy
                  </h3>
                  <PrivacyPolicy />
                </div>
              </article>
            </div>

            <div className="border-t bg-gray-50 p-5">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-teal-600"
                />
                <span>
                  I have read and agree to Aashwashan's Terms & Conditions
                  and Privacy Policy.
                </span>
              </label>

              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowConsentModal(false)}
                  className="rounded-full border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-100"
                >
                  Go Back
                </button>

                <button
                  type="button"
                  onClick={confirmBooking}
                  disabled={!consentChecked || isSubmitting}
                  className="rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isSubmitting ? "Submitting..." : "Accept & Confirm Booking"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  );
};

export default AppointmentPage;