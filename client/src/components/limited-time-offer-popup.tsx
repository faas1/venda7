import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function LimitedTimeOfferPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds
  const [hasShown, setHasShown] = useState(false);
  const [, setLocation] = useLocation();

  // Mouse activity tracking
  const [lastMouseMove, setLastMouseMove] = useState(Date.now());
  const [isMouseIdle, setIsMouseIdle] = useState(false);

  const handleMouseMove = useCallback(() => {
    setLastMouseMove(Date.now());
    setIsMouseIdle(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!hasShown && !isVisible) {
      setIsVisible(true);
      setHasShown(true);
    }
  }, [hasShown, isVisible]);

  // Track mouse activity
  useEffect(() => {
    const handleMouseMoveGlobal = () => handleMouseMove();
    const handleMouseLeaveGlobal = () => handleMouseLeave();

    document.addEventListener('mousemove', handleMouseMoveGlobal);
    document.addEventListener('mouseleave', handleMouseLeaveGlobal);

    return () => {
      document.removeEventListener('mousemove', handleMouseMoveGlobal);
      document.removeEventListener('mouseleave', handleMouseLeaveGlobal);
    };
  }, [handleMouseMove, handleMouseLeave]);

  // Check for mouse inactivity
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceLastMove = Date.now() - lastMouseMove;
      const idleThreshold = 30000; // 30 seconds

      if (timeSinceLastMove > idleThreshold && !isMouseIdle && !hasShown && !isVisible) {
        setIsMouseIdle(true);
        setIsVisible(true);
        setHasShown(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastMouseMove, isMouseIdle, hasShown, isVisible]);

  // Countdown timer
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsVisible(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAcceptOffer = () => {
    setIsVisible(false);
    // Navigate to checkout with discount
    setLocation('/checkout?plan=professional&annual=true&discount=50');
  };

  const handleMaybeLater = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && handleMaybeLater()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 text-center relative"
          >
            {/* Close button */}
            <button
              onClick={handleMaybeLater}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Fire icon */}
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                <i className="fas fa-fire text-white text-2xl"></i>
              </div>
            </div>

            {/* Title */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center">
                <i className="fas fa-fire text-primary mr-2"></i>
                Oferta Especial por Tempo Limitado!
              </h2>
            </div>

            {/* Countdown */}
            <div className="mb-6">
              <div className="text-4xl font-bold text-primary mb-2">
                {formatTime(timeLeft)}
              </div>
              <p className="text-sm text-muted-foreground">
                Tempo restante para esta oferta
              </p>
            </div>

            {/* Offer details */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4 mb-4">
                <p className="text-lg font-semibold text-foreground">
                  50% OFF no primeiro mês + Bônus exclusivo
                </p>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center justify-center">
                  <i className="fas fa-check text-accent mr-2"></i>
                  <span>Setup completo incluído</span>
                </div>
                <div className="flex items-center justify-center">
                  <i className="fas fa-check text-accent mr-2"></i>
                  <span>Suporte prioritário por 30 dias</span>
                </div>
                <div className="flex items-center justify-center">
                  <i className="fas fa-check text-accent mr-2"></i>
                  <span>Templates premium de mensagens</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleAcceptOffer}
                className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold py-3"
                size="lg"
              >
                <i className="fas fa-rocket mr-2"></i>
                Aproveitar Agora
              </Button>
              
              <Button
                onClick={handleMaybeLater}
                variant="ghost"
                className="w-full text-muted-foreground hover:text-foreground"
              >
                Talvez mais tarde
              </Button>
            </div>

            {/* Small print */}
            <p className="text-xs text-muted-foreground mt-4">
              *Oferta válida apenas para novos clientes. Desconto aplicado no primeiro mês.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}