import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { ArrowLeft, Check, X, Clock } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Admin Page - Gestion des paiements
 * Accessible uniquement aux admins
 */
export default function Admin() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  // Vérifier que l'utilisateur est admin
  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="glass p-8 rounded-xl text-center space-y-4">
          <h1 className="text-2xl font-bold text-aura-text">Accès refusé</h1>
          <p className="text-aura-muted">Vous n'avez pas les permissions pour accéder à cette page</p>
          <Button
            onClick={() => navigate('/dashboard')}
            className="bg-aura-primary hover:bg-aura-accent text-aura-background"
          >
            Retour au dashboard
          </Button>
        </Card>
      </div>
    );
  }

  const pendingPayments = [
    {
      id: 1,
      email: 'user1@example.com',
      amount: 37,
      reference: 'AURA-user1@example.com-PREMIUM',
      date: '2026-04-01',
      status: 'pending',
    },
    {
      id: 2,
      email: 'user2@example.com',
      amount: 37,
      reference: 'AURA-user2@example.com-PREMIUM',
      date: '2026-03-31',
      status: 'pending',
    },
  ];

  const confirmedPayments = [
    {
      id: 3,
      email: 'user3@example.com',
      amount: 37,
      reference: 'AURA-user3@example.com-PREMIUM',
      date: '2026-03-30',
      status: 'confirmed',
    },
  ];

  const handleConfirmPayment = (paymentId: number) => {
    toast.success(`Paiement #${paymentId} confirmé`);
  };

  const handleRejectPayment = (paymentId: number) => {
    toast.error(`Paiement #${paymentId} rejeté`);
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
          <span className="font-bold text-aura-text">Admin - Gestion des paiements</span>
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 space-y-12">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: 'En attente', value: pendingPayments.length, icon: Clock, color: 'text-yellow-500' },
            { label: 'Confirmés', value: confirmedPayments.length, icon: Check, color: 'text-green-500' },
            { label: 'Revenus', value: `${(pendingPayments.length + confirmedPayments.length) * 37}€`, icon: null, color: 'text-aura-accent' },
          ].map((stat, i) => (
            <Card key={i} className="glass p-6 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-aura-muted text-sm">{stat.label}</p>
                {stat.icon && <stat.icon className={`w-5 h-5 ${stat.color}`} />}
              </div>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </Card>
          ))}
        </motion.div>

        {/* Pending Payments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="glass p-8 rounded-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-aura-text">Paiements en attente</h2>
                <p className="text-sm text-aura-muted">Confirmez les virements reçus</p>
              </div>
              <div className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-sm font-semibold">
                {pendingPayments.length}
              </div>
            </div>

            <div className="space-y-3">
              {pendingPayments.length > 0 ? (
                pendingPayments.map((payment) => (
                  <motion.div
                    key={payment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-sm p-4 rounded-lg flex items-center justify-between"
                  >
                    <div className="space-y-1 flex-1">
                      <p className="font-semibold text-aura-text">{payment.email}</p>
                      <p className="text-xs text-aura-muted">
                        Ref: {payment.reference} • {payment.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-bold text-aura-accent">{payment.amount}€</p>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleConfirmPayment(payment.id)}
                          size="sm"
                          className="bg-green-500/20 hover:bg-green-500/30 text-green-500 border-green-500/30"
                          variant="outline"
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => handleRejectPayment(payment.id)}
                          size="sm"
                          className="bg-red-500/20 hover:bg-red-500/30 text-red-500 border-red-500/30"
                          variant="outline"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 text-aura-muted">
                  Aucun paiement en attente
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Confirmed Payments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass p-8 rounded-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-aura-text">Paiements confirmés</h2>
                <p className="text-sm text-aura-muted">Historique des paiements validés</p>
              </div>
              <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-sm font-semibold">
                {confirmedPayments.length}
              </div>
            </div>

            <div className="space-y-3">
              {confirmedPayments.length > 0 ? (
                confirmedPayments.map((payment) => (
                  <motion.div
                    key={payment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-sm p-4 rounded-lg flex items-center justify-between"
                  >
                    <div className="space-y-1 flex-1">
                      <p className="font-semibold text-aura-text">{payment.email}</p>
                      <p className="text-xs text-aura-muted">
                        Ref: {payment.reference} • {payment.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-bold text-green-500">{payment.amount}€</p>
                      <Check className="w-5 h-5 text-green-500" />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 text-aura-muted">
                  Aucun paiement confirmé
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
