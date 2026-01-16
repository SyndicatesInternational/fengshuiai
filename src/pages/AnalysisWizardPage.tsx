import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore, EnvironmentalFeature, RoomPhoto } from '@/stores/appStore';
import { CompassOverlay } from '@/components/CompassOverlay';
import { 
  ArrowLeft, 
  MapPin, 
  Camera, 
  CheckCircle2, 
  Plus, 
  TreeDeciduous,
  Building2,
  Mountain,
  Zap,
  Waves,
  Grid3X3,
  ChevronRight,
  ChevronLeft,
  RotateCcw
} from 'lucide-react';

const WIZARD_STEPS = [
  { key: 'environmental', icon: MapPin },
  { key: 'internal', icon: Camera },
  { key: 'external', icon: Waves },
  { key: 'layout', icon: Grid3X3 },
];

const ENVIRONMENTAL_FEATURES = [
  { key: 'greenery', icon: TreeDeciduous },
  { key: 'buildings', icon: Building2 },
  { key: 'mountains', icon: Mountain },
  { key: 'cliffs', icon: Mountain },
  { key: 'powerlines', icon: Zap },
  { key: 'sea', icon: Waves },
  { key: 'lakes', icon: Waves },
  { key: 'rivers', icon: Waves },
];

const ROOM_TYPES = ['main_entrance', 'bedroom', 'bathroom', 'kitchen', 'living_room'] as const;

export const AnalysisWizardPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { 
    wizardStep, 
    setWizardStep, 
    currentAnalysis, 
    updateAnalysis,
    addToHistory,
    resetAnalysis 
  } = useAppStore();

  const [photoMode, setPhotoMode] = useState<string | null>(null);
  const [compassRotation, setCompassRotation] = useState(0);
  const [numFloors, setNumFloors] = useState(1);
  const [layoutOrientation, setLayoutOrientation] = useState(0);

  const handleBack = () => {
    if (wizardStep > 0) {
      setWizardStep(wizardStep - 1);
    } else {
      resetAnalysis();
      navigate('/home');
    }
  };

  const handleNext = () => {
    if (wizardStep < WIZARD_STEPS.length - 1) {
      setWizardStep(wizardStep + 1);
    } else {
      // Complete analysis
      const analysisId = Date.now().toString();
      addToHistory({
        ...currentAnalysis,
        id: analysisId,
        createdAt: new Date().toISOString(),
      } as any);
      navigate(`/analysis/result/${analysisId}`);
    }
  };

  const toggleFeature = (feature: keyof EnvironmentalFeature) => {
    const current = currentAnalysis.environmentalFeatures || {} as EnvironmentalFeature;
    updateAnalysis({
      environmentalFeatures: {
        ...current,
        [feature]: !current[feature],
      },
    });
  };

  const simulateTakePhoto = (roomType: string) => {
    // In production, this would use the camera API
    const newPhoto: RoomPhoto = {
      id: Date.now().toString(),
      type: roomType as any,
      photo: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23eee" width="200" height="200"/><text x="50%" y="50%" text-anchor="middle" fill="%23999">Photo</text></svg>`,
      orientation: compassRotation,
    };
    
    const currentPhotos = currentAnalysis.roomPhotos || [];
    updateAnalysis({
      roomPhotos: [...currentPhotos, newPhoto],
    });
    setPhotoMode(null);
    setCompassRotation(0);
  };

  const renderStepContent = () => {
    switch (wizardStep) {
      case 0:
        return (
          <motion.div
            key="environmental"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="font-serif text-2xl text-foreground mb-2">
                {t('environmental_context')}
              </h2>
              <p className="text-muted-foreground text-sm">
                {t('confirm_nearby_features')}
              </p>
            </div>

            {/* Location button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (navigator.geolocation) {
                  navigator.geolocation.getCurrentPosition((pos) => {
                    updateAnalysis({
                      location: { lat: pos.coords.latitude, lng: pos.coords.longitude }
                    });
                  });
                }
              }}
              className="w-full zen-card flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                ${currentAnalysis.location ? 'bg-secondary/20' : 'bg-muted'}`}
              >
                <MapPin className={`w-6 h-6 ${currentAnalysis.location ? 'text-secondary' : 'text-muted-foreground'}`} />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">{t('location_access')}</p>
                <p className="text-sm text-muted-foreground">
                  {currentAnalysis.location 
                    ? `${currentAnalysis.location.lat.toFixed(4)}, ${currentAnalysis.location.lng.toFixed(4)}`
                    : 'Tap to enable GPS'
                  }
                </p>
              </div>
              {currentAnalysis.location && <CheckCircle2 className="w-5 h-5 text-secondary" />}
            </motion.button>

            {/* Environmental features grid */}
            <div className="grid grid-cols-2 gap-3">
              {ENVIRONMENTAL_FEATURES.map((feature) => {
                const Icon = feature.icon;
                const isSelected = currentAnalysis.environmentalFeatures?.[feature.key as keyof EnvironmentalFeature];
                
                return (
                  <motion.button
                    key={feature.key}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleFeature(feature.key as keyof EnvironmentalFeature)}
                    className={`zen-card flex items-center gap-3 transition-colors
                      ${isSelected ? 'border-primary bg-primary/5' : ''}`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className={`text-sm ${isSelected ? 'text-primary font-medium' : 'text-foreground'}`}>
                      {t(feature.key)}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-primary ml-auto" />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            key="internal"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="font-serif text-2xl text-foreground mb-2">
                {t('internal_photography')}
              </h2>
              <p className="text-muted-foreground text-sm">
                {t('take_photo')} & {t('align_compass')}
              </p>
            </div>

            {photoMode ? (
              <div className="space-y-6">
                {/* Camera preview placeholder */}
                <div className="aspect-[4/3] bg-muted rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <Camera className="w-16 h-16 text-muted-foreground" />
                  
                  {/* Compass overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <CompassOverlay 
                      rotation={compassRotation} 
                      onRotate={setCompassRotation}
                      size={180}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPhotoMode(null)}
                    className="flex-1 py-3 rounded-xl bg-muted text-foreground font-medium"
                  >
                    {t('cancel')}
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => simulateTakePhoto(photoMode)}
                    className="flex-1 zen-button-primary"
                  >
                    {t('confirm')}
                  </motion.button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {ROOM_TYPES.map((room) => {
                  const photos = currentAnalysis.roomPhotos?.filter(p => p.type === room) || [];
                  const hasPhoto = photos.length > 0;
                  const canAddMore = room === 'bedroom' || room === 'bathroom';
                  
                  return (
                    <div key={room}>
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setPhotoMode(room)}
                        className={`w-full zen-card flex items-center gap-4 
                          ${hasPhoto ? 'border-secondary' : ''}`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                          ${hasPhoto ? 'bg-secondary/20' : 'bg-muted'}`}
                        >
                          <Camera className={`w-6 h-6 ${hasPhoto ? 'text-secondary' : 'text-muted-foreground'}`} />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-medium text-foreground">{t(room)}</p>
                          <p className="text-sm text-muted-foreground">
                            {hasPhoto ? `${photos.length} photo(s)` : t('take_photo')}
                          </p>
                        </div>
                        {hasPhoto ? (
                          <CheckCircle2 className="w-5 h-5 text-secondary" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        )}
                      </motion.button>
                      
                      {hasPhoto && canAddMore && (
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setPhotoMode(room)}
                          className="mt-2 w-full py-2 text-sm text-primary flex items-center justify-center gap-1"
                        >
                          <Plus className="w-4 h-4" />
                          {t('add_another')}
                        </motion.button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="external"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="font-serif text-2xl text-foreground mb-2">
                {t('external_views')}
              </h2>
              <p className="text-muted-foreground text-sm">
                Capture views from your windows
              </p>
            </div>

            <div className="space-y-3">
              {['living_room', 'bedroom', 'kitchen', 'bathroom'].map((room) => (
                <motion.button
                  key={room}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    // Simulate adding external photo
                    const currentExternal = currentAnalysis.externalPhotos || [];
                    updateAnalysis({
                      externalPhotos: [
                        ...currentExternal,
                        { id: Date.now().toString(), room, photo: '' }
                      ]
                    });
                  }}
                  className="w-full zen-card flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                    <Camera className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-foreground">{t(room)} Window</p>
                    <p className="text-sm text-muted-foreground">Take photo of outside view</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="layout"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="font-serif text-2xl text-foreground mb-2">
                {t('layout_grid')}
              </h2>
              <p className="text-muted-foreground text-sm">
                {t('drag_elements')}
              </p>
            </div>

            {/* Floor selector */}
            <div className="flex items-center justify-center gap-4">
              <span className="text-sm text-muted-foreground">{t('number_of_floors')}:</span>
              <div className="flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setNumFloors(Math.max(1, numFloors - 1))}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                >
                  -
                </motion.button>
                <span className="w-8 text-center font-medium">{numFloors}</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setNumFloors(numFloors + 1)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* Grid placeholder */}
            <div className="zen-card p-4">
              <div className="aspect-square bg-muted/50 rounded-xl grid grid-cols-6 grid-rows-6 gap-1 p-2">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-background rounded border border-border/50 hover:bg-accent/50 
                               transition-colors cursor-pointer"
                  />
                ))}
              </div>
              
              {/* Room elements to drag */}
              <div className="flex flex-wrap gap-2 mt-4">
                {['entrance', 'living_room', 'bedroom', 'bathroom', 'kitchen', 'storage', 'windows'].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium
                               cursor-grab active:cursor-grabbing"
                  >
                    {t(item)}
                  </span>
                ))}
              </div>
            </div>

            {/* Orientation compass */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-sm text-muted-foreground">{t('orient_layout')}</p>
              <div className="flex items-center gap-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setLayoutOrientation(layoutOrientation - 45)}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
                >
                  <RotateCcw className="w-5 h-5" />
                </motion.button>
                <CompassOverlay 
                  rotation={layoutOrientation} 
                  onRotate={setLayoutOrientation}
                  size={120}
                />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setLayoutOrientation(layoutOrientation + 45)}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center rotate-180"
                >
                  <RotateCcw className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-lg z-40 border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleBack}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          
          {/* Progress indicator */}
          <div className="flex items-center gap-1.5">
            {WIZARD_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === wizardStep;
              const isComplete = index < wizardStep;
              
              return (
                <div key={step.key} className="flex items-center">
                  <motion.div
                    animate={{ 
                      scale: isActive ? 1.1 : 1,
                      backgroundColor: isComplete || isActive 
                        ? 'hsl(var(--primary))' 
                        : 'hsl(var(--muted))'
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                  >
                    <Icon className={`w-4 h-4 ${isComplete || isActive ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                  </motion.div>
                  {index < WIZARD_STEPS.length - 1 && (
                    <div className={`w-6 h-0.5 mx-0.5 rounded-full transition-colors
                      ${index < wizardStep ? 'bg-primary' : 'bg-muted'}`} 
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="w-10" />
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>
      </main>

      {/* Footer navigation */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-lg border-t border-border/50">
        <div className="max-w-md mx-auto flex gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleBack}
            className="flex-1 py-3 rounded-xl bg-muted text-foreground font-medium flex items-center justify-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            {t('back')}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="flex-1 zen-button-primary flex items-center justify-center gap-2"
          >
            {wizardStep === WIZARD_STEPS.length - 1 ? t('confirm') : t('next')}
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </footer>
    </div>
  );
};
