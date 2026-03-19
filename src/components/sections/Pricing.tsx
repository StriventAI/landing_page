import React, { useState } from 'react';
import Button from '../ui/Button';
import { Check, Zap, Shield, Crown, ArrowRight } from 'lucide-react';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    desc: 'Perfect for individual athletes just getting started with AI-powered training.',
    monthly: 29,
    yearly: 23,
    color: '#FF7A00',
    features: [
      'Up to 3 wearable device syncs',
      'Basic performance dashboard',
      'Weekly AI insights report',
      'Recovery tracking',
      'Email support',
    ],
    cta: 'Start Free Trial',
    popular: false,
    monthlyLink: 'https://buy.stripe.com/test_7sY14o7Mc8uYcB6fwXc7u00',
    yearlyLink: 'https://buy.stripe.com/test_dRm28sc2sbHa8kQfwXc7u01',
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Shield,
    desc: 'For serious athletes and coaches who need deep analytics and real-time monitoring.',
    monthly: 79,
    yearly: 63,
    color: '#FF9A2A',
    features: [
      'Unlimited device syncs',
      'Real-time biometric monitoring',
      'AI personalized training plans',
      'Injury risk predictions',
      'Coach dashboard (up to 10 athletes)',
      'Priority support',
    ],
    cta: 'Get Started',
    popular: true,
    monthlyLink: 'https://buy.stripe.com/test_14A3cw3vW12w0So98zc7u02',
    yearlyLink: 'https://buy.stripe.com/test_dRmfZi7Mc26AeJefwXc7u03',
  },
  {
    id: 'elite',
    name: 'Elite',
    icon: Crown,
    desc: 'For professional sports teams and organizations requiring enterprise-grade tools.',
    monthly: 199,
    yearly: 159,
    color: '#FFD700',
    features: [
      'Unlimited athletes & coaches',
      'Full team analytics suite',
      'Custom AI model training',
      'HIPAA compliance & audit logs',
      'Dedicated account manager',
      'API access & integrations',
      '24/7 phone support',
    ],
    cta: 'Get Started',
    popular: false,
    monthlyLink: 'https://buy.stripe.com/test_aFa7sM9Uk4eI30w98zc7u04',
    yearlyLink: 'https://buy.stripe.com/test_00w6oI5E4bHaeJefwXc7u05',
  },
];

function PricingCard({ plan, yearly }) {
  const [hovered, setHovered] = useState(false);
  const Icon = plan.icon;
  const price = yearly ? plan.yearly : plan.monthly;
  const paymentLink = yearly ? plan.yearlyLink : plan.monthlyLink;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        flex: '1 1 300px',
        maxWidth: 360,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 16,
        border: `1px solid ${hovered ? plan.color : 'rgba(255,122,0,0.3)'}`,
        boxShadow: hovered
          ? `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${plan.color}55`
          : plan.popular
          ? `0 0 30px ${plan.color}33`
          : '0 8px 24px rgba(0,0,0,0.4)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow 0.4s ease, border-color 0.3s ease, transform 0.3s ease',
        transform: hovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0)',
      }}
    >
      {/* Base dark bg */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(14,18,26,0.97)', zIndex: 0 }} />

      {/* Liquid fill on hover */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, ${plan.color}22 0%, ${plan.color}11 100%)`,
        zIndex: 1,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.5s ease',
      }} />

      {/* Corner accents */}
      {[
        { top: 12, left: 12, borderTop: `2px solid ${plan.color}`, borderLeft: `2px solid ${plan.color}` },
        { top: 12, right: 12, borderTop: `2px solid ${plan.color}`, borderRight: `2px solid ${plan.color}` },
        { bottom: 12, left: 12, borderBottom: `2px solid ${plan.color}`, borderLeft: `2px solid ${plan.color}` },
        { bottom: 12, right: 12, borderBottom: `2px solid ${plan.color}`, borderRight: `2px solid ${plan.color}` },
      ].map((s, i) => (
        <div key={i} style={{ position: 'absolute', width: 16, height: 16, zIndex: 2, pointerEvents: 'none', ...s }} />
      ))}

      {/* Popular badge */}
      {plan.popular && (
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          background: `linear-gradient(90deg, ${plan.color}, #FF7A00)`,
          color: '#000', fontWeight: 700, fontSize: '0.7rem',
          padding: '4px 18px', borderRadius: '0 0 12px 12px',
          letterSpacing: '1px', textTransform: 'uppercase', zIndex: 10,
        }}>
          Most Popular
        </div>
      )}

      {/* Card Content */}
      <div style={{ position: 'relative', zIndex: 3, padding: '36px 28px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>

        {/* Plan Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: `rgba(255,122,0,0.12)`,
            border: `1px solid ${plan.color}55`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: hovered ? `0 0 20px ${plan.color}66` : 'none',
            transition: 'box-shadow 0.3s ease',
          }}>
            <Icon size={24} color={plan.color} />
          </div>
          <div>
            <h3 style={{
              fontFamily: "'Sora', sans-serif", fontWeight: 800,
              fontSize: '1.3rem', color: '#fff', margin: 0, lineHeight: 1,
            }}>{plan.name}</h3>
            <span style={{ fontSize: '0.72rem', color: plan.color, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
              {plan.id === 'elite' ? 'Enterprise' : 'STRIVENTAI ' + plan.name}
            </span>
          </div>
        </div>

        <p style={{ color: '#A3AAB4', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 24 }}>
          {plan.desc}
        </p>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginBottom: 8 }}>
          <span style={{ fontSize: '1rem', color: '#A3AAB4', marginBottom: 6 }}>$</span>
          <span style={{
            fontFamily: "'Sora', sans-serif", fontWeight: 900,
            fontSize: '3.5rem', color: '#fff', lineHeight: 1,
            textShadow: hovered ? `0 0 20px ${plan.color}88` : 'none',
            transition: 'text-shadow 0.3s ease',
          }}>
            {price}
          </span>
          <span style={{ color: '#A3AAB4', fontSize: '0.9rem', marginBottom: 8 }}>/mo</span>
        </div>

        {yearly && (
          <p style={{ fontSize: '0.78rem', color: '#A3AAB4', marginBottom: 20, lineHeight: 1 }}>
            Billed annually · <span style={{ color: '#4CAF50', fontWeight: 600 }}>Save ${(plan.monthly - plan.yearly) * 12}/yr</span>
          </p>
        )}

        {/* Divider */}
        <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${plan.color}44, transparent)`, marginBottom: 20 }} />

        {/* Feature List */}
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
          {plan.features.map((f, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                background: `rgba(255,122,0,0.15)`,
                border: `1px solid ${plan.color}66`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Check size={11} color={plan.color} strokeWidth={3} />
              </div>
              <span style={{ color: '#C8D1DC', fontSize: '0.85rem', lineHeight: 1.4 }}>{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href={paymentLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <button
            style={{
              width: '100%', padding: '14px 0',
              borderRadius: 42,
              border: `1px solid ${hovered ? plan.color : `${plan.color}66`}`,
              background: hovered
                ? `linear-gradient(90deg, ${plan.color}, #FF7A00)`
                : plan.popular
                ? `linear-gradient(90deg, ${plan.color}44, ${plan.color}22)`
                : 'transparent',
              color: hovered ? '#000' : '#fff',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700, fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              boxShadow: hovered ? `0 8px 20px ${plan.color}55` : 'none',
            }}
          >
            {plan.cta} <ArrowRight size={16} />
          </button>
        </a>
      </div>
    </div>
  );
}

export default function CTA() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="cta" className="scroll-section" style={{
      background: '#0B0E13',
      position: 'relative',
      overflow: 'hidden',
      zIndex: 12,
    }}>
      {/* Radial glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 1000, height: 700, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,122,0,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,122,0,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,122,0,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      {/* Top/bottom edge lines */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,122,0,0.5), transparent)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,122,0,0.3), transparent)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '100px 24px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,122,0,0.1)',
            border: '1px solid rgba(255,122,0,0.25)',
            borderRadius: 100, padding: '6px 16px',
            fontSize: '0.78rem', fontWeight: 600,
            color: '#FF9A2A', letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontFamily: "'Sora', sans-serif",
            marginBottom: 20,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF7A00', boxShadow: '0 0 8px #FF7A00' }} />
            Simple, Transparent Pricing
          </div>

          <h2 style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800,
            color: '#E6EDF3', lineHeight: 1.15,
            letterSpacing: '-0.02em', marginBottom: 16,
          }}>
            Choose Your{' '}
            <span style={{
              background: 'linear-gradient(90deg, #FF7A00, #FF9A2A)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Performance Plan
            </span>
          </h2>

          <p style={{ color: '#A3AAB4', fontSize: '1rem', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 40px' }}>
            All plans include a 14-day free trial. Credit card required to start.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <span style={{
              fontFamily: "'Sora', sans-serif", fontWeight: 600,
              fontSize: '0.9rem', color: !yearly ? '#FF9A2A' : '#A3AAB4',
              transition: 'color 0.3s',
            }}>
              Monthly
            </span>

            {/* Toggle Switch */}
            <div
              onClick={() => setYearly(y => !y)}
              style={{
                width: 56, height: 28, borderRadius: 14,
                background: yearly ? 'linear-gradient(90deg, #FF7A00, #FF9A2A)' : 'rgba(255,122,0,0.2)',
                border: '1px solid rgba(255,122,0,0.4)',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.3s ease',
                boxShadow: yearly ? '0 0 15px rgba(255,122,0,0.4)' : 'none',
              }}
            >
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: '#fff',
                position: 'absolute',
                top: 2,
                left: yearly ? 30 : 4,
                transition: 'left 0.3s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
              }} />
            </div>

            <span style={{
              fontFamily: "'Sora', sans-serif", fontWeight: 600,
              fontSize: '0.9rem', color: yearly ? '#FF9A2A' : '#A3AAB4',
              transition: 'color 0.3s',
            }}>
              Yearly
            </span>

            {/* Save badge */}
            <div style={{
              background: 'rgba(76,175,80,0.15)', border: '1px solid rgba(76,175,80,0.4)',
              borderRadius: 100, padding: '3px 10px',
              fontSize: '0.72rem', fontWeight: 700, color: '#4CAF50',
              letterSpacing: '0.5px',
              opacity: yearly ? 1 : 0, transition: 'opacity 0.3s',
            }}>
              Save 20%
            </div>
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'flex', gap: 24, flexWrap: 'wrap',
          justifyContent: 'center', alignItems: 'stretch',
        }}>
          {PLANS.map(plan => (
            <PricingCard key={plan.id} plan={plan} yearly={yearly} />
          ))}
        </div>

        {/* Footer note */}
        <div style={{
          marginTop: 60, textAlign: 'center',
          display: 'flex', gap: 28, justifyContent: 'center', flexWrap: 'wrap',
          fontSize: '0.85rem', color: '#A3AAB4',
        }}>
          {['14-day free trial', 'No credit card required', 'Cancel anytime', 'HIPAA compliant'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="7" fill="rgba(76,175,80,0.15)"/><path d="M4 7l2 2 4-4" stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
