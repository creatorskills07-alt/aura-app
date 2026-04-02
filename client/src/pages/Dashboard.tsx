import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { ArrowRight, BarChart3, Crown, LogOut } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import Aura3D from '@/components/Aura3D';

/**
 * Dashboard - Page principale utilisateur
 * Aura 3D centrale, score d'harmonie, historique des analyses
 */
export default function Dashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const logoutMutation = trpc.auth.logout.useMutation();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    logout();
    navigate('/');
  };

  const handleAnalyze = () => {
    navigate('/analyze');
  };

  const handleUpgrade = () => {
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-white/10 glass-sm backdrop-blur-xl sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-aura-primary/20 flex items-center justify-center">
              <span className="text-sm font-bold text-aura-primary">A</span>
            </div>
            <span className="font-bold text-aura-text">AURA</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/profile')}
              className="text-aura-text hover:bg-aura-primary/10"
            >
              Profil
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-aura-muted hover:text-aura-text hover:bg-aura-primary/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold text-aura-text">
            Bienvenue, {user?.name || 'Utilisateur'}
          </h1>
          <p className="text-aura-muted">
            Découvrez votre profil émotionnel et améliorez vos relations
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Aura 3D - Left Column (spans 2 on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="glass p-8 rounded-2xl overflow-hidden">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-aura-text">Votre Aura</h2>
                  <p className="text-sm text-aura-muted">Profil émotionnel unique</p>
                </div>

                {/* 3D Aura Component */}
                <div className="relative h-96 rounded-xl overflow-hidden">
                  <Aura3D
                    color="#6B7FD7"
                    emotionalData={{
                      empathy: 85,
                      authenticity: 78,
                      assertiveness: 72,
                      listening: 88,
                    }}
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Harmonie', value: '78%' },
                    { label: 'Stabilité', value: '82%' },
                    { label: 'Croissance', value: '65%' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-sm p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-aura-primary">{stat.value}</div>
                      <div className="text-xs text-aura-muted mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  onClick={handleAnalyze}
                  className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold glow-primary"
                >
                  Analyser une conversation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Subscription & Actions */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Subscription Card */}
            <Card className="glass p-6 rounded-xl space-y-4 border-aura-primary/30">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-aura-accent" />
                <span className="font-semibold text-aura-text">Plan Gratuit</span>
              </div>
              <p className="text-sm text-aura-muted">
                Vous utilisez le plan gratuit. Passez à Premium pour accéder à toutes les fonctionnalités.
              </p>
              <Button
                onClick={handleUpgrade}
                className="w-full bg-aura-accent hover:bg-aura-primary text-aura-background font-semibold"
              >
                Upgrade Premium
              </Button>
            </Card>

            {/* Quick Stats */}
            <Card className="glass p-6 rounded-xl space-y-4">
              <h3 className="font-semibold text-aura-text flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-aura-primary" />
                Statistiques
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-aura-muted">Analyses ce mois</span>
                  <span className="font-semibold text-aura-text">1/1</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-aura-primary h-2 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Recent Analyses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="glass p-8 rounded-xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-aura-text">Historique des analyses</h2>
                <p className="text-sm text-aura-muted">Vos dernières analyses</p>
              </div>

              <div className="space-y-3">
                <div className="glass-sm p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-aura-text">Aucune analyse encore</p>
                    <p className="text-sm text-aura-muted">Commencez par analyser une conversation</p>
                  </div>
                  <Button
                    onClick={handleAnalyze}
                    variant="outline"
                    size="sm"
                    className="border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
                  >
                    Analyser
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
