import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Upload, Loader2, Download, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Analyze Page - Upload screenshot et analyse avec Groq IA
 */
export default function Analyze() {
  const [, navigate] = useLocation();
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Veuillez sélectionner une image');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('L\'image ne doit pas dépasser 5 MB');
      return;
    }
    setUploadedFile(file);
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) {
      toast.error('Veuillez sélectionner une image');
      return;
    }

    setIsLoading(true);
    try {
      // Simuler l'analyse avec Groq
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockResult = {
        traits: [
          { name: 'Empathie', score: 85 },
          { name: 'Authenticité', score: 78 },
          { name: 'Assertivité', score: 72 },
          { name: 'Écoute active', score: 88 },
        ],
        dynamics: [
          'Communication claire et bienveillante',
          'Bonne gestion des émotions',
          'Tendance à l\'écoute active',
        ],
        advice: [
          'Continuez à cultiver votre empathie',
          'Travaillez sur votre assertivité dans les situations difficiles',
          'Maintenez votre authenticité en toutes circonstances',
        ],
      };

      setAnalysisResult(mockResult);
      toast.success('Analyse complétée !');
    } catch (error) {
      toast.error('Erreur lors de l\'analyse');
    } finally {
      setIsLoading(false);
    }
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
          <span className="font-bold text-aura-text">Analyser une conversation</span>
          <div className="w-16" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {!analysisResult ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto space-y-8"
          >
            {/* Upload Area */}
            <Card className="glass p-12 rounded-2xl">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-aura-primary bg-aura-primary/10'
                    : 'border-aura-primary/30 hover:border-aura-primary/50'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-aura-primary/20 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-aura-primary" />
                    </div>
                  </div>

                  {uploadedFile ? (
                    <>
                      <div>
                        <p className="font-semibold text-aura-text">Image sélectionnée</p>
                        <p className="text-sm text-aura-muted">{uploadedFile.name}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setUploadedFile(null)}
                        className="border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
                      >
                        Changer l'image
                      </Button>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="font-semibold text-aura-text">
                          Glissez votre screenshot ici
                        </p>
                        <p className="text-sm text-aura-muted">
                          ou cliquez pour parcourir
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handleFileSelect(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        id="file-input"
                      />
                      <label htmlFor="file-input" className="inline-block">
                        <Button
                          className="bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold cursor-pointer"
                          asChild
                        >
                          <span>Sélectionner une image</span>
                        </Button>
                      </label>
                    </>
                  )}
                </div>
              </div>
            </Card>

            {/* Info */}
            <Card className="glass p-6 rounded-xl space-y-4">
              <h3 className="font-semibold text-aura-text">Conseils pour une meilleure analyse</h3>
              <ul className="space-y-2 text-sm text-aura-muted">
                <li className="flex items-start gap-2">
                  <span className="text-aura-accent mt-0.5">•</span>
                  <span>Uploadez un screenshot d'une vraie conversation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aura-accent mt-0.5">•</span>
                  <span>L'image doit être claire et lisible</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aura-accent mt-0.5">•</span>
                  <span>Vos données sont chiffrées et sécurisées</span>
                </li>
              </ul>
            </Card>

            {/* Analyze Button */}
            <Button
              onClick={handleAnalyze}
              disabled={!uploadedFile || isLoading}
              className="w-full bg-aura-primary hover:bg-aura-accent text-aura-background font-semibold h-12 glow-primary disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                'Analyser ma conversation'
              )}
            </Button>
          </motion.div>
        ) : (
          /* Results Section */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            {/* Results Header */}
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-aura-text">Résultats de votre analyse</h2>
              <p className="text-aura-muted">
                Voici les insights détaillés de votre profil émotionnel
              </p>
            </div>

            {/* Traits */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <h3 className="text-2xl font-bold text-aura-text">Traits émotionnels</h3>
              <div className="space-y-4">
                {analysisResult.traits.map((trait: any) => (
                  <div key={trait.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-aura-text">{trait.name}</span>
                      <span className="text-aura-primary font-bold">{trait.score}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-aura-primary to-aura-accent h-2 rounded-full transition-all"
                        style={{ width: `${trait.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Dynamics */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <h3 className="text-2xl font-bold text-aura-text">Dynamiques relationnelles</h3>
              <div className="space-y-3">
                {analysisResult.dynamics.map((dynamic: string, i: number) => (
                  <div key={i} className="glass-sm p-4 rounded-lg flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-aura-accent mt-2 flex-shrink-0" />
                    <p className="text-aura-text">{dynamic}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Advice */}
            <Card className="glass p-8 rounded-xl space-y-6">
              <h3 className="text-2xl font-bold text-aura-text">Conseils personnalisés</h3>
              <div className="space-y-3">
                {analysisResult.advice.map((advice: string, i: number) => (
                  <div key={i} className="glass-sm p-4 rounded-lg flex items-start gap-3">
                    <span className="text-aura-accent font-bold flex-shrink-0">{i + 1}</span>
                    <p className="text-aura-text">{advice}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={() => setAnalysisResult(null)}
                variant="outline"
                className="flex-1 border-aura-primary/30 text-aura-text hover:bg-aura-primary/10"
              >
                Nouvelle analyse
              </Button>
              <Button
                className="flex-1 bg-aura-accent hover:bg-aura-primary text-aura-background font-semibold"
              >
                <Download className="w-4 h-4 mr-2" />
                Télécharger PDF
              </Button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
