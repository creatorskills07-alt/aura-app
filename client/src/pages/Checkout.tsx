import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Checkout Page - Virement bancaire 2 étapes
 */
export default function Checkout() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Veuillez entrer votre email');
      return;
    }
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setStep(2);
    setIsProcessing(false);
  };

  const handleCopyIBAN = () => {
    navigator.clipboard.writeText('FR1420041010050500013M02606');
    toast.success('IBAN copié !');
  };

  const handleCopyBIC = () => {
    navigator.clipboard.writeText('BNAGFRPPXXX');
    toast.success('BIC copié !');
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
          <span className="font-bold text-aura-text">Upgrade Premium</span>
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex gap-4 mb-12">
            {[1, 2].map((s) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-1 rounded-full transition-colors ${
                    s <= step ? 'bg-aura-primary' : 'bg-white/10'
                  }`}
                />
                <p className="text-xs text-aura-muted mt-2">
                  {s === 1 ? 'Vos informations' : 'Coordonnées bancaires'}
                </p>
              </div>
            ))}
          </div>

          {step === 1 ? (
            /* Step 1 - Email */
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass p-8 rounded-xl space-y-8">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-aura-text">
                    Vos informations
                  </h2>
                  <p className="text-aura-muted">
                    Nous utiliserons cet email pour vous envoyer la confirmation de paiement
                  </p>
                </div>

                <form onSubmit={handleStep1Submit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-aura-text">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      className="bg-white/5 border-white/10 text-aura-text placeholder:text-aura-muted"
                    />
                  </div>

                  {/* Plan Summary */}
                  <div className="glass-sm p-6 rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-aura-text">Plan Premium</span>
                      <span className="font-bold text-aura-primary">37€/mois</span>
                    </div>
                    <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                      <span className="font-semibold text-aura-text">Total</span>
                      <span className="text-2xl font-bold text-aura-accent">37€</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold h-12 glow-primary"
                  >
                    {isProcessing ? 'Traitement...' : 'Continuer'}
                  </Button>
                </form>
              </Card>
            </motion.div>
          ) : (
            /* Step 2 - Bank Details */
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Confirmation */}
              <Card className="glass p-8 rounded-xl space-y-6 border-aura-accent/30">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-aura-accent/20 flex items-center justify-center">
                    <Check className="w-6 h-6 text-aura-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-aura-text">
                      Prêt à payer
                    </h2>
                    <p className="text-aura-muted">
                      Effectuez un virement bancaire aux coordonnées ci-dessous
                    </p>
                  </div>
                </div>
              </Card>

              {/* Bank Details */}
              <Card className="glass p-8 rounded-xl space-y-6">
                <h3 className="text-xl font-bold text-aura-text">
                  Coordonnées bancaires
                </h3>

                <div className="space-y-6">
                  {[
                    {
                      label: 'Bénéficiaire',
                      value: 'AURA SAS',
                      copyable: false,
                    },
                    {
                      label: 'IBAN',
                      value: 'FR14 2004 1010 0505 0001 3M02 606',
                      copyable: true,
                      onCopy: handleCopyIBAN,
                    },
                    {
                      label: 'BIC',
                      value: 'BNAGFRPPXXX',
                      copyable: true,
                      onCopy: handleCopyBIC,
                    },
                    {
                      label: 'Référence de paiement',
                      value: `AURA-${email}-PREMIUM`,
                      copyable: false,
                    },
                    {
                      label: 'Montant',
                      value: '37,00 EUR',
                      copyable: false,
                    },
                  ].map((field) => (
                    <div key={field.label} className="glass-sm p-4 rounded-lg">
                      <p className="text-xs text-aura-muted mb-2">{field.label}</p>
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-aura-text font-semibold">
                          {field.value}
                        </p>
                        {field.copyable && (
                          <button
                            onClick={field.onCopy}
                            className="text-aura-primary hover:text-aura-accent transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Instructions */}
              <Card className="glass p-8 rounded-xl space-y-6">
                <h3 className="text-xl font-bold text-aura-text">
                  Instructions
                </h3>
                <ol className="space-y-3">
                  {[
                    'Ouvrez votre application bancaire',
                    'Créez un nouveau virement',
                    'Entrez les coordonnées bancaires ci-dessus',
                    'Utilisez la référence comme objet du virement',
                    'Confirmez et envoyez',
                    'Vous recevrez une confirmation par email',
                  ].map((instruction, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-aura-accent font-bold flex-shrink-0">
                        {i + 1}.
                      </span>
                      <span className="text-aura-text">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </Card>

              {/* Info */}
              <Card className="glass p-6 rounded-xl space-y-3">
                <p className="text-sm text-aura-muted">
                  ℹ️ Le virement peut prendre 1-2 jours ouvrables. Vous recevrez une
                  confirmation par email une fois le paiement reçu.
                </p>
              </Card>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  onClick={() => navigate('/dashboard')}
                  variant="outline"
                  className="flex-1 border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
                >
                  Retour au dashboard
                </Button>
                <Button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold"
                >
                  Modifier email
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
