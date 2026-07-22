import React, { useState } from 'react';
import { ChevronDown, CheckCircle, MapPin, Calendar, DollarSign, Users } from 'lucide-react';

export default function SportivaVitaeSite() {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [activeRetreat, setActiveRetreat] = useState('vitae');
  const [emailInput, setEmailInput] = useState('');
  const [depositAmount, setDepositAmount] = useState(1400);

  const retreats = {
    vitae: {
      name: 'Vitae Immersions',
      tagline: 'Luxury Body Recomposition Retreat',
      description: 'Seven days of decreased sensory input. Science-based transformation with personalized protocol.',
      price: 4500,
      deposit: 1400,
      cohorts: [
        { date: 'September 18–24, 2026', spots: 6 },
        { date: 'October 16–22, 2026', spots: 6 }
      ],
      included: [
        'Private villa accommodation (7 nights)',
        'Comprehensive longevity bloodwork panel (100+ markers)',
        'Body composition analysis (InBody)',
        'Personalized training protocol',
        'All meals (bespoke nutrition)',
        'Recovery modalities (sauna, cold, microcurrent, sound, massage)',
        '4-month take-home protocol',
        'Post-retreat coaching call'
      ],
      highlights: [
        { icon: '🧬', title: 'Comprehensive Bloodwork', desc: '100+ markers interpreted by SŌMA clinic doctor' },
        { icon: '📊', title: 'Personalized Protocol', desc: 'Training, nutrition, recovery tailored to your data' },
        { icon: '🧘', title: 'Solitude Within Support', desc: 'Unstructured afternoons + guided sessions' },
        { icon: '📈', title: 'Measurable Results', desc: 'Pre/post bloodwork + body composition tracking' }
      ],
      faq: [
        {
          q: 'What time do we arrive on Day 1?',
          a: 'Check-in is 2:00 PM. Morning bloodwork is done on-site with SŌMA clinic at 8:00 AM Day 1. Travel logistics are confirmed 4 weeks before arrival.'
        },
        {
          q: 'What\'s included in meals?',
          a: 'All meals are prepared by a private chef and calibrated to your specific metabolic profile from Day 1 bloodwork. Dietary preferences and restrictions are managed.'
        },
        {
          q: 'Do I need fitness experience?',
          a: 'No. Your movement assessment on Day 1 determines training intensity. Protocols are personalized regardless of starting point.'
        },
        {
          q: 'What\'s the cancellation policy?',
          a: 'Deposit is non-refundable. Balance is fully refundable if cancelled 8 weeks before arrival. Less than 8 weeks: balance non-refundable.'
        },
        {
          q: 'How do I get the 4-month protocol after?',
          a: 'Your coach delivers it via video and detailed documentation before you leave. Post-retreat check-ins happen at months 1, 2, and 4.'
        }
      ]
    },
    sportiva: {
      name: 'Sportiva Retreats',
      tagline: 'Community Adventure Week',
      description: 'Seven days playing with your people. Three sports. Zero performance pressure.',
      price: 1400,
      deposit: 450,
      cohorts: [
        { date: 'September 4–10, 2026', spots: 16 },
        { date: 'October 1–7, 2026', spots: 16 }
      ],
      included: [
        'Accommodation (7 nights, shared or semi-private)',
        'All meals (nourishing, whole-food)',
        'Padel sessions + coaching',
        'Trail running (mixed ability)',
        'Tennis sessions + doubles play',
        'Recovery workshops + stretching',
        'Evening activities + group dinners',
        'Post-retreat community access'
      ],
      highlights: [
        { icon: '🎾', title: 'Three Sports', desc: 'Padel, running, tennis—mixed ability, all included' },
        { icon: '👯', title: 'Community First', desc: '12–16 women, organic friendships, zero performance pressure' },
        { icon: '🌴', title: 'Bali Adventure', desc: 'Scenic runs, ocean time, local experiences' },
        { icon: '🍽️', title: 'Shared Meals', desc: 'Nourishing food, group dinners, no tracking' }
      ],
      faq: [
        {
          q: 'What skill level is this for?',
          a: 'All levels welcome. Sessions are mixed ability. You\'ll train alongside absolute beginners and intermediate players in the same group.'
        },
        {
          q: 'What if I don\'t play tennis/padel?',
          a: 'You\'ll learn both from scratch. Coaches tailor intensity to your level. The week is about play and connection, not performance.'
        },
        {
          q: 'What time do we arrive/depart?',
          a: 'Check-in is 2:00 PM on Day 1. Departure is 11:00 AM on Day 7. Full travel logistics sent 4 weeks before.'
        },
        {
          q: 'Will I make friends?',
          a: 'Almost always. Women come for the sports, stay for the crew. Post-retreat group stays connected via WhatsApp.'
        },
        {
          q: 'What\'s the cancellation policy?',
          a: 'Deposit is non-refundable. Balance is fully refundable if cancelled 8 weeks before. Less than 8 weeks: balance non-refundable.'
        }
      ]
    }
  };

  const current = retreats[activeRetreat];

  const handleStripeCheckout = () => {
    if (activeRetreat === 'vitae') {
      window.location.href = 'https://buy.stripe.com/9B64gA5FdfJ620Pd7WbII00';
    } else {
      window.location.href = 'https://buy.stripe.com/cNi3cwaZx40oaxld7WbII01';
    }
  };

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    // Mailchimp integration: replace with your Mailchimp API endpoint
    console.log('Newsletter signup:', emailInput);
    setEmailInput('');
    alert('Thanks for signing up! Check your email.');
  };

  const handleWhatsapp = () => {
    const message = `Hi Kris, I'm interested in learning more about ${current.name}. Can you send me more details?`;
    window.open(`https://wa.me/447783302765?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Navigation */}
      <nav style={{ 
        padding: '20px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid #e5e0db',
        backgroundColor: '#faf8f6'
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: '600', color: '#2c2c2c', margin: 0 }}>
          Sportiva Vitae
        </h1>
        <div style={{ display: 'flex', gap: '30px' }}>
          <a href="#vitae" onClick={() => setActiveRetreat('vitae')} style={{ 
            color: activeRetreat === 'vitae' ? '#2c2c2c' : '#9b8b7e', 
            textDecoration: 'none', 
            fontSize: '14px',
            fontWeight: activeRetreat === 'vitae' ? '600' : '400'
          }}>
            Vitae Immersions
          </a>
          <a href="#sportiva" onClick={() => setActiveRetreat('sportiva')} style={{ 
            color: activeRetreat === 'sportiva' ? '#2c2c2c' : '#9b8b7e', 
            textDecoration: 'none', 
            fontSize: '14px',
            fontWeight: activeRetreat === 'sportiva' ? '600' : '400'
          }}>
            Sportiva Retreats
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '60px 40px',
        backgroundColor: '#faf8f6',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '48px', fontWeight: '600', color: '#2c2c2c', margin: '0 0 16px 0' }}>
          {current.name}
        </h2>
        <p style={{ fontSize: '20px', color: '#9b8b7e', margin: '0 0 40px 0', fontWeight: '400' }}>
          {current.tagline}
        </p>
        <p style={{ fontSize: '18px', color: '#5a5450', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto 40px' }}>
          {current.description}
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button onClick={handleWhatsapp} style={{
            padding: '14px 32px',
            backgroundColor: '#25d366',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Ask Questions on WhatsApp
          </button>
          <button onClick={handleStripeCheckout} style={{
            padding: '14px 32px',
            backgroundColor: '#2c2c2c',
            color: '#faf8f6',
            border: 'none',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Lock In Deposit
          </button>
        </div>
      </section>

      {/* Cohorts & Pricing */}
      <section style={{ padding: '60px 40px', backgroundColor: '#fff' }}>
        <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#2c2c2c', marginBottom: '40px' }}>
          Next Cohorts
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          {current.cohorts.map((cohort, idx) => (
            <div key={idx} style={{
              border: '1px solid #e5e0db',
              borderRadius: '8px',
              padding: '24px',
              backgroundColor: '#faf8f6'
            }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <Calendar size={18} color="#9b8b7e" />
                <p style={{ margin: 0, fontSize: '14px', color: '#2c2c2c', fontWeight: '600' }}>
                  {cohort.date}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Users size={18} color="#9b8b7e" />
                <p style={{ margin: 0, fontSize: '14px', color: '#5a5450' }}>
                  {cohort.spots} spots available
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          backgroundColor: '#faf8f6',
          border: '1px solid #e5e0db',
          borderRadius: '8px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '14px', color: '#9b8b7e', margin: '0 0 12px 0' }}>
            Total Investment
          </p>
          <h4 style={{ fontSize: '48px', fontWeight: '600', color: '#2c2c2c', margin: '0 0 24px 0' }}>
            €{current.price.toLocaleString()}
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '24px' }}>
            <div>
              <p style={{ fontSize: '12px', color: '#9b8b7e', margin: '0 0 8px 0' }}>
                Deposit to Secure
              </p>
              <p style={{ fontSize: '28px', fontWeight: '600', color: '#2c2c2c', margin: 0 }}>
                €{current.deposit}
              </p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#9b8b7e', margin: '0 0 8px 0' }}>
                Balance Due 6 Weeks Before
              </p>
              <p style={{ fontSize: '28px', fontWeight: '600', color: '#2c2c2c', margin: 0 }}>
                €{current.price - current.deposit}
              </p>
            </div>
          </div>
          <button onClick={handleStripeCheckout} style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#2c2c2c',
            color: '#faf8f6',
            border: 'none',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Pay Deposit (€{current.deposit}) via Stripe
          </button>
        </div>
      </section>

      {/* What's Included */}
      <section style={{ padding: '60px 40px', backgroundColor: '#faf8f6' }}>
        <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#2c2c2c', marginBottom: '40px' }}>
          What's Included
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          {current.included.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '12px' }}>
              <CheckCircle size={20} color="#5a5450" style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ margin: 0, fontSize: '14px', color: '#2c2c2c', lineHeight: '1.6' }}>
                {item}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {current.highlights.map((highlight, idx) => (
            <div key={idx} style={{
              backgroundColor: '#fff',
              border: '1px solid #e5e0db',
              borderRadius: '8px',
              padding: '24px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>
                {highlight.icon}
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#2c2c2c', margin: '0 0 8px 0' }}>
                {highlight.title}
              </h4>
              <p style={{ fontSize: '13px', color: '#9b8b7e', margin: 0 }}>
                {highlight.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '60px 40px', backgroundColor: '#fff', maxWidth: '800px', margin: '0 auto' }}>
        <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#2c2c2c', marginBottom: '40px' }}>
          Frequently Asked
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {current.faq.map((item, idx) => (
            <div key={idx} style={{
              border: '1px solid #e5e0db',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '20px',
                  backgroundColor: expandedFaq === idx ? '#faf8f6' : '#fff',
                  border: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#2c2c2c'
                }}
              >
                {item.q}
                <ChevronDown 
                  size={18} 
                  color="#9b8b7e" 
                  style={{ transform: expandedFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
                />
              </button>
              {expandedFaq === idx && (
                <div style={{ padding: '20px', backgroundColor: '#faf8f6', borderTop: '1px solid #e5e0db' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: '#5a5450', lineHeight: '1.6' }}>
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '60px 40px', backgroundColor: '#faf8f6', textAlign: 'center' }}>
        <h3 style={{ fontSize: '32px', fontWeight: '600', color: '#2c2c2c', marginBottom: '12px' }}>
          Questions About Logistics?
        </h3>
        <p style={{ fontSize: '16px', color: '#5a5450', marginBottom: '40px' }}>
          I'm here to walk you through everything. Reach out directly on WhatsApp.
        </p>
        <button onClick={handleWhatsapp} style={{
          padding: '16px 48px',
          backgroundColor: '#25d366',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          Message on WhatsApp
        </button>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '60px 40px', backgroundColor: '#2c2c2c', color: '#faf8f6' }}>
        <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '12px' }}>
            Stay in the loop
          </h3>
          <p style={{ fontSize: '14px', color: '#c4b5a8', marginBottom: '24px' }}>
            Get retreat updates, movement tips, and wellness insights delivered to your inbox.
          </p>
          <form onSubmit={handleNewsletterSignup} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="email"
              placeholder="Your email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              required
              style={{
                flex: 1,
                padding: '12px 16px',
                backgroundColor: '#faf8f6',
                border: '1px solid #e5e0db',
                borderRadius: '4px',
                fontSize: '14px',
                color: '#2c2c2c'
              }}
            />
            <button type="submit" style={{
              padding: '12px 24px',
              backgroundColor: '#faf8f6',
              color: '#2c2c2c',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Join
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '40px', 
        backgroundColor: '#1a1a1a',
        color: '#c4b5a8',
        fontSize: '12px',
        textAlign: 'center',
        borderTop: '1px solid #333'
      }}>
        <p style={{ margin: '0 0 12px 0' }}>
          © 2026 Sportiva Vitae. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
          <a href="#" style={{ color: '#c4b5a8', textDecoration: 'none' }}>Privacy</a>
          <a href="#" style={{ color: '#c4b5a8', textDecoration: 'none' }}>Terms</a>
          <a href="#" style={{ color: '#c4b5a8', textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>

      {/* Intercom Chat Widget (paste this in your HTML) */}
      <script dangerouslySetInnerHTML={{__html: `
        window.intercomSettings = {
          api_base: "https://api-iam.intercom.io",
          app_id: "YOUR_INTERCOM_APP_ID"
        };
      `}} />
    </div>
  );
}
