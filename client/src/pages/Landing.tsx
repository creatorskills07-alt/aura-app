import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { ArrowRight, Sparkles, TrendingUp, Heart, Brain } from 'lucide-react';

/**
 * Landing Page AURA
 * Hero animé avec Aura 3D, sections "Comment ça marche" et pricing
 */
export default function Landing() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleDiscover = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      window.location.href = getLoginUrl();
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

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-sm backdrop-blur-xl border-b border-white/10">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-aura-glow" />
            <span className="text-xl font-bold text-aura-text">AURA</span>
          </div>
          <Button
            onClick={handleDiscover}
            className="bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold"
          >
            {isAuthenticated ? 'Accéder' : 'Se connecter'}
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-aura-glow/20 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-0 w-72 h-72 bg-aura-primary/10 rounded-full blur-3xl" />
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
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-aura-text"
              variants={fadeInUp}
            >
              Découvrez votre <span className="text-aura-primary">Aura</span> émotionnelle
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-aura-muted max-w-lg"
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
                className="bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold glow-primary group"
              >
                Découvrir mon Aura
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
              >
                En savoir plus
              </Button>
            </motion.div>

            {/* Stats */}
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
              ].map((stat) => (
                <motion.div key={stat.label} variants={fadeInUp} className="space-y-1">
                  <div className="text-2xl font-bold text-aura-accent">{stat.value}</div>
                  <div className="text-sm text-aura-muted">{stat.label}</div>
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
            <div className="absolute inset-0 glass rounded-2xl flex items-center justify-center overflow-hidden">
              {/* Placeholder for 3D Aura - will be replaced with actual Three.js component */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-aura-primary/20 via-aura-glow/10 to-aura-accent/20 rounded-2xl" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="relative w-48 h-48"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-aura-primary via-aura-glow to-aura-accent opacity-30 blur-2xl" />
                  <div className="absolute inset-8 rounded-full bg-gradient-to-r from-aura-accent to-aura-primary opacity-40 blur-xl" />
                  <div className="absolute inset-16 rounded-full bg-aura-glow/50 blur-lg" />
                </motion.div>
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 rounded-full bg-aura-accent"
                      animate={{
                        x: Math.cos((i / 12) * Math.PI * 2) * 120,
                        y: Math.sin((i / 12) * Math.PI * 2) * 120,
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{
                        left: '50%',
                        top: '50%',
                        marginLeft: '-4px',
                        marginTop: '-4px',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-aura-primary/5 to-transparent">
        <div className="container space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-aura-text">Comment ça marche</h2>
            <p className="text-lg text-aura-muted max-w-2xl mx-auto">
              Trois étapes simples pour découvrir votre profil émotionnel unique
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Heart,
                title: 'Partagez vos conversations',
                description: 'Uploadez des screenshots de vos conversations réelles',
              },
              {
                icon: Brain,
                title: 'IA analyse vos émotions',
                description: 'Notre IA détecte les dynamiques émotionnelles et relationnelles',
              },
              {
                icon: TrendingUp,
                title: 'Recevez vos insights',
                description: 'Découvrez votre Aura 3D et des conseils personnalisés',
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass p-8 rounded-xl space-y-4 hover:border-aura-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-aura-primary/20 flex items-center justify-center group-hover:bg-aura-primary/30 transition-colors">
                  <step.icon className="w-6 h-6 text-aura-primary" />
                </div>
                <h3 className="text-xl font-bold text-aura-text">{step.title}</h3>
                <p className="text-aura-muted">{step.description}</p>
                <div className="text-sm font-semibold text-aura-accent">Étape {index + 1}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-32">
        <div className="container space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-aura-text">Tarification simple</h2>
            <p className="text-lg text-aura-muted max-w-2xl mx-auto">
              Accès gratuit ou premium illimité
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                name: 'Gratuit',
                price: '0€',
                period: 'Pour toujours',
                features: [
                  '1 analyse par mois',
                  'Aura 3D basique',
                  'Score d\'harmonie',
                  'Support communautaire',
                ],
                cta: 'Commencer',
                highlighted: false,
              },
              {
                name: 'Premium',
                price: '37€',
                period: 'par mois',
                features: [
                  'Analyses illimitées',
                  'Aura 3D personnalisée',
                  'Rapport PDF détaillé',
                  'Historique complet',
                  'Conseils IA avancés',
                  'Badge partageable',
                  'Support prioritaire',
                ],
                cta: 'Upgrade Premium',
                highlighted: true,
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`glass p-8 rounded-xl space-y-6 relative ${
                  plan.highlighted ? 'ring-2 ring-aura-primary/50 md:scale-105' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-aura-primary text-aura-background px-4 py-1 rounded-full text-sm font-bold">
                    Populaire
                  </div>
                )}
                <div>
                  <h3 className="text-2xl font-bold text-aura-text">{plan.name}</h3>
                  <div className="mt-2 space-y-1">
                    <div className="text-4xl font-bold text-aura-primary">{plan.price}</div>
                    <div className="text-sm text-aura-muted">{plan.period}</div>
                  </div>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-aura-text">
                      <div className="w-2 h-2 rounded-full bg-aura-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={handleDiscover}
                  className={`w-full ${
                    plan.highlighted
                      ? 'bg-aura-primary hover:bg-aura-accent text-aura-background'
                      : 'border-aura-primary/30 text-aura-text hover:bg-aura-primary/10'
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-aura-primary/10 via-aura-glow/10 to-aura-accent/10">
        <div className="container text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-aura-text">
              Prêt à découvrir votre Aura ?
            </h2>
            <p className="text-lg text-aura-muted max-w-2xl mx-auto">
              Rejoignez des milliers d'utilisateurs qui comprennent mieux leurs émotions et relations
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={handleDiscover}
              size="lg"
              className="bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold glow-primary"
            >
              Commencer maintenant
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-aura-background/50 backdrop-blur-sm">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-aura-glow" />
                <span className="font-bold text-aura-text">AURA</span>
              </div>
              <p className="text-sm text-aura-muted">
                Intelligence émotionnelle & relationnelle
              </p>
            </div>
            {[
              { title: 'Produit', links: ['Fonctionnalités', 'Tarification', 'Sécurité'] },
              { title: 'Ressources', links: ['Blog', 'Documentation', 'Support'] },
              { title: 'Légal', links: ['Confidentialité', 'Conditions', 'Contact'] },
            ].map((col) => (
              <div key={col.title} className="space-y-4">
                <h4 className="font-semibold text-aura-text">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-aura-muted hover:text-aura-primary transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-aura-muted">
            <p>&copy; 2026 AURA. Tous droits réservés.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-aura-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-aura-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-aura-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
