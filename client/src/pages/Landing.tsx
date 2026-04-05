import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { ArrowRight, Sparkles, TrendingUp, Heart, Brain, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Aura3D from '@/components/Aura3D';

/**
 * Landing Page AURA
 * Design system futuriste avec animations, glassmorphism, et Aura 3D
 */
export default function Landing() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleDiscover = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const scrollReveal = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true, margin: '0px 0px -100px 0px' },
  };

  return (
    <div className="min-h-screen text-foreground overflow-hidden" style={{ backgroundColor: '#080B14' }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b" style={{
        backgroundColor: 'rgba(8, 11, 20, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.1)'
      }}>
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" style={{ color: '#7C3AED' }} />
            <span className="text-xl font-bold" style={{ 
              fontFamily: 'Syne, sans-serif',
              color: '#E2E8F0'
            }}>AURA</span>
          </div>
          <Button
            onClick={handleDiscover}
            className="font-semibold transition-all duration-300"
            style={{
              backgroundColor: '#6B7FD7',
              color: '#080B14',
              boxShadow: '0 0 20px rgba(107, 127, 215, 0.4)'
            }}
          >
            {isAuthenticated ? 'Accéder' : 'Se connecter'}
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl" 
            style={{ backgroundColor: 'rgba(124, 58, 237, 0.15)' }} />
          <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full blur-3xl"
            style={{ backgroundColor: 'rgba(107, 127, 215, 0.1)' }} />
        </div>

        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1
              className="leading-tight"
              style={{
                fontSize: '3.5rem',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                color: '#E2E8F0'
              }}
              variants={fadeInUp}
            >
              Découvrez votre <span style={{ color: '#6B7FD7' }}>Aura</span> émotionnelle
            </motion.h1>

            <motion.p
              className="max-w-lg"
              style={{
                fontSize: '1.25rem',
                color: '#475569'
              }}
              variants={fadeInUp}
            >
              Analysez vos dynamiques relationnelles avec l'IA. Comprenez vos émotions, améliorez vos relations.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={fadeInUp}
            >
              <Button
                onClick={handleDiscover}
                size="lg"
                className="font-semibold group transition-all duration-300"
                style={{
                  backgroundColor: '#6B7FD7',
                  color: '#080B14',
                  boxShadow: '0 0 20px rgba(107, 127, 215, 0.4)'
                }}
              >
                Découvrir mon Aura
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="transition-all duration-300"
                style={{
                  borderColor: 'rgba(107, 127, 215, 0.3)',
                  color: '#E2E8F0',
                  backgroundColor: 'transparent'
                }}
              >
                En savoir plus
              </Button>
            </motion.div>

            {/* Stats - Horizontal avec séparateurs */}
            <motion.div
              className="flex gap-8 pt-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { label: 'Utilisateurs', value: '5K+' },
                { label: 'Analyses', value: '50K+' },
                { label: 'Satisfaction', value: '98%' },
              ].map((stat, idx) => (
                <motion.div 
                  key={stat.label} 
                  variants={fadeInUp} 
                  className="space-y-1 flex items-center gap-8"
                >
                  <div>
                    <div className="font-bold" style={{
                      fontSize: '1.5rem',
                      color: '#A78BFA'
                    }}>{stat.value}</div>
                    <div style={{
                      fontSize: '0.875rem',
                      color: '#475569'
                    }}>{stat.label}</div>
                  </div>
                  {idx < 2 && <div style={{
                    width: '1px',
                    height: '40px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }} />}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D Aura Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 lg:h-full min-h-96"
          >
            <div className="absolute inset-0 rounded-2xl flex items-center justify-center overflow-hidden"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
              <Aura3D />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-20 relative">
        <div className="container">
          <motion.div
            {...scrollReveal}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="leading-tight" style={{
              fontSize: '2.25rem',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              color: '#E2E8F0'
            }}>Comment ça marche</h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#475569',
              maxWidth: '42rem',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Trois étapes simples pour découvrir votre profil émotionnel unique
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: 'Analysez', desc: 'Uploadez une capture de conversation' },
              { icon: Zap, title: 'Découvrez', desc: 'L\'IA analyse votre profil émotionnel' },
              { icon: Heart, title: 'Améliorez', desc: 'Recevez des conseils personnalisés' },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                {...scrollReveal}
                transition={{ ...scrollReveal.transition, delay: idx * 0.1 }}
                className="p-6 rounded-2xl text-center space-y-4"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <step.icon className="w-12 h-12 mx-auto" style={{ color: '#6B7FD7' }} />
                <h3 style={{
                  fontSize: '1.25rem',
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 700,
                  color: '#E2E8F0'
                }}>{step.title}</h3>
                <p style={{ color: '#475569' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 relative">
        <div className="container">
          <motion.div
            {...scrollReveal}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="leading-tight" style={{
              fontSize: '2.25rem',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              color: '#E2E8F0'
            }}>Tarification simple</h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#475569',
              maxWidth: '42rem',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Accès gratuit ou premium illimité
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {[
              { name: 'Gratuit', price: '0€', features: ['Analyses illimitées', 'Profil de base', 'Conseils généraux'] },
              { name: 'Premium', price: '37€', features: ['Analyses avancées', 'Personnalisation Aura 3D', 'Rapports PDF', 'Support prioritaire'], highlight: true },
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                {...scrollReveal}
                transition={{ ...scrollReveal.transition, delay: idx * 0.1 }}
                className="p-8 rounded-2xl space-y-6"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  backdropFilter: 'blur(12px)',
                  border: plan.highlight ? '2px solid #6B7FD7' : '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: plan.highlight ? '0 0 30px rgba(107, 127, 215, 0.2)' : 'none'
                }}
              >
                <div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    color: '#E2E8F0'
                  }}>{plan.name}</h3>
                  <div style={{
                    fontSize: '2.25rem',
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    color: '#6B7FD7'
                  }}>{plan.price}<span style={{ fontSize: '1rem', color: '#475569' }}>/mois</span></div>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{ color: '#E2E8F0' }}>✓ {feature}</li>
                  ))}
                </ul>
                <Button
                  onClick={handleDiscover}
                  className="w-full font-semibold"
                  style={{
                    backgroundColor: plan.highlight ? '#6B7FD7' : 'transparent',
                    color: plan.highlight ? '#080B14' : '#6B7FD7',
                    border: plan.highlight ? 'none' : '1px solid #6B7FD7',
                    boxShadow: plan.highlight ? '0 0 20px rgba(107, 127, 215, 0.4)' : 'none'
                  }}
                >
                  {plan.name === 'Gratuit' ? 'Commencer' : 'Upgrade'}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 relative">
        <div className="container text-center space-y-8">
          <motion.div
            {...scrollReveal}
            className="space-y-4"
          >
            <h2 style={{
              fontSize: '2.25rem',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              color: '#E2E8F0'
            }}>
              Prêt à découvrir votre Aura ?
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#475569',
              maxWidth: '42rem',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}>
              Rejoignez des milliers d'utilisateurs qui comprennent mieux leurs émotions et relations
            </p>
          </motion.div>

          <motion.div
            {...scrollReveal}
            transition={{ ...scrollReveal.transition, delay: 0.1 }}
          >
            <Button
              onClick={handleDiscover}
              size="lg"
              className="font-semibold"
              style={{
                backgroundColor: '#6B7FD7',
                color: '#080B14',
                boxShadow: '0 0 20px rgba(107, 127, 215, 0.4)'
              }}
            >
              Commencer maintenant
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t" style={{
        borderColor: 'rgba(255, 255, 255, 0.1)'
      }}>
        <div className="container text-center" style={{ color: '#475569' }}>
          <p>© 2026 AURA. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
