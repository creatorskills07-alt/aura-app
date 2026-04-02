import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { ArrowLeft, Download, Share2, Settings } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Profile Page - Modification infos, personnalisation Aura 3D, badge PNG
 */
export default function Profile() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isSaving, setIsSaving] = useState(false);
  const [auraColor, setAuraColor] = useState('#6B7FD7');
  const [auraShape, setAuraShape] = useState('sphere');

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success('Profil mis à jour !');
    setIsSaving(false);
  };

  const handleDownloadPDF = () => {
    toast.success('Téléchargement du rapport PDF...');
  };

  const handleGenerateBadge = () => {
    toast.success('Badge généré ! Prêt à partager sur Instagram/TikTok');
  };

  const handleShareBadge = () => {
    toast.success('Lien de partage copié !');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-white/10 glass-sm backdrop-blur-xl sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="text-aura-text hover:bg-aura-primary/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
          <span className="font-bold text-aura-text">Mon Profil</span>
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Info */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-aura-primary" />
                <h2 className="text-2xl font-bold text-aura-text">Informations personnelles</h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-aura-text">Nom</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="bg-white/5 border-white/10 text-aura-text placeholder:text-aura-muted"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-aura-text">Email</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="bg-white/5 border-white/10 text-aura-text placeholder:text-aura-muted"
                  />
                </div>

                <Button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold"
                >
                  {isSaving ? 'Sauvegarde...' : 'Sauvegarder les modifications'}
                </Button>
              </div>
            </Card>

            {/* Aura Customization (Premium) */}
            <Card className="glass p-8 rounded-xl space-y-6 border-aura-accent/30 relative">
              <div className="absolute -top-3 -right-3 bg-aura-accent text-aura-background text-xs font-bold px-3 py-1 rounded-full">
                Premium
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-aura-accent" />
                <h2 className="text-2xl font-bold text-aura-text">Personnaliser votre Aura</h2>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-aura-text">Couleur principale</label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={auraColor}
                      onChange={(e) => setAuraColor(e.target.value)}
                      className="w-12 h-12 rounded-lg cursor-pointer"
                    />
                    <Input
                      value={auraColor}
                      onChange={(e) => setAuraColor(e.target.value)}
                      className="flex-1 bg-white/5 border-white/10 text-aura-text font-mono text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-aura-text">Forme de l'Aura</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['sphere', 'cube', 'torus'].map((shape) => (
                      <button
                        key={shape}
                        onClick={() => setAuraShape(shape)}
                        className={`p-3 rounded-lg border-2 transition-colors capitalize ${
                          auraShape === shape
                            ? 'border-aura-primary bg-aura-primary/10'
                            : 'border-white/10 hover:border-aura-primary/50'
                        }`}
                      >
                        <p className="text-sm font-semibold text-aura-text">{shape}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-aura-muted italic">
                  Les modifications seront visibles dans votre dashboard
                </p>
              </div>
            </Card>

            {/* Reports & Downloads */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <h2 className="text-2xl font-bold text-aura-text flex items-center gap-2">
                <Download className="w-5 h-5 text-aura-primary" />
                Téléchargements
              </h2>

              <div className="space-y-3">
                <Button
                  onClick={handleDownloadPDF}
                  className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger mon rapport PDF
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Badge & Stats */}
          <div className="space-y-8">
            {/* Badge Preview */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <h2 className="text-2xl font-bold text-aura-text flex items-center gap-2">
                <Share2 className="w-5 h-5 text-aura-accent" />
                Badge partageable
              </h2>

              {/* Badge Preview */}
              <div className="aspect-square bg-gradient-to-br from-aura-primary/20 via-aura-glow/10 to-aura-accent/20 rounded-lg flex items-center justify-center overflow-hidden relative">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-aura-primary to-aura-accent opacity-40 blur-lg" />
                  <p className="text-sm font-bold text-aura-text">Mon Aura</p>
                  <p className="text-xs text-aura-muted">Score: 78%</p>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleGenerateBadge}
                  className="w-full bg-aura-accent hover:bg-aura-primary text-aura-background font-semibold"
                >
                  Générer badge PNG
                </Button>
                <Button
                  onClick={handleShareBadge}
                  variant="outline"
                  className="w-full border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager sur réseaux
                </Button>
              </div>

              <p className="text-xs text-aura-muted text-center">
                Partagez votre badge sur Instagram, TikTok et autres réseaux
              </p>
            </Card>

            {/* Account Stats */}
            <Card className="glass p-6 rounded-xl space-y-4">
              <h3 className="font-semibold text-aura-text">Votre compte</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-aura-muted">Inscrit depuis</span>
                  <span className="text-aura-text font-semibold">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aura-muted">Dernier accès</span>
                  <span className="text-aura-text font-semibold">
                    {user?.lastSignedIn ? new Date(user.lastSignedIn).toLocaleDateString('fr-FR') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aura-muted">Plan</span>
                  <span className="text-aura-primary font-semibold">Gratuit</span>
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="glass p-6 rounded-xl space-y-4 border-red-500/20">
              <h3 className="font-semibold text-red-500">Zone de danger</h3>
              <Button
                variant="outline"
                className="w-full border-red-500/30 text-red-500 hover:bg-red-500/10"
              >
                Supprimer mon compte
              </Button>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
