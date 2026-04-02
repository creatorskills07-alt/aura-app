import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Auth Page - Register + Login
 * Utilise Manus OAuth pour l'authentification
 */
export default function Auth() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOAuthLogin = async () => {
    setIsLoading(true);
    // Redirection vers Manus OAuth
    window.location.href = `/api/oauth/login?redirect=${encodeURIComponent('/dashboard')}`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-aura-glow/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="glass p-8 space-y-8 border-white/10">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-8 h-8 text-aura-glow" />
              <span className="text-2xl font-bold text-aura-text">AURA</span>
            </div>
            <h1 className="text-3xl font-bold text-aura-text">Bienvenue</h1>
            <p className="text-aura-muted">
              Découvrez votre profil émotionnel unique
            </p>
          </div>

          {/* OAuth Button */}
          <div className="space-y-4">
            <Button
              onClick={handleOAuthLogin}
              disabled={isLoading}
              className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold h-12 glow-primary"
            >
              {isLoading ? (
                'Connexion en cours...'
              ) : (
                <>
                  Se connecter avec Manus
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-aura-background/50 text-aura-muted">
                Sécurisé par Manus OAuth
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-3 text-sm text-aura-muted">
            <p className="flex items-start gap-2">
              <span className="text-aura-accent mt-0.5">✓</span>
              <span>Authentification sécurisée avec Manus</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-aura-accent mt-0.5">✓</span>
              <span>Vos données sont chiffrées et protégées</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-aura-accent mt-0.5">✓</span>
              <span>Pas de mot de passe à mémoriser</span>
            </p>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-aura-muted">
            En vous connectant, vous acceptez nos{' '}
            <a href="#" className="text-aura-primary hover:underline">
              conditions d'utilisation
            </a>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-aura-muted hover:text-aura-primary transition-colors text-sm"
          >
            ← Retour à l'accueil
          </button>
        </div>
      </motion.div>
    </div>
  );
}
