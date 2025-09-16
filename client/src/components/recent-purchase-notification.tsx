import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PurchaseNotification {
  id: string;
  name: string;
  plan: string;
  location: string;
  price: number;
  timeAgo: string;
}

const purchaseNotifications: PurchaseNotification[] = [
  {
    id: '1',
    name: 'Lucas F.',
    plan: 'Plano Profissional',
    location: 'Rio de Janeiro, RJ',
    price: 597,
    timeAgo: '13 minutos atrás'
  },
  {
    id: '2',
    name: 'Marina S.',
    plan: 'Plano Starter',
    location: 'São Paulo, SP',
    price: 297,
    timeAgo: '7 minutos atrás'
  },
  {
    id: '3',
    name: 'Carlos M.',
    plan: 'Plano Enterprise',
    location: 'Belo Horizonte, MG',
    price: 1497,
    timeAgo: '21 minutos atrás'
  },
  {
    id: '4',
    name: 'Ana Paula R.',
    plan: 'Plano Profissional',
    location: 'Curitiba, PR',
    price: 597,
    timeAgo: '5 minutos atrás'
  },
  {
    id: '5',
    name: 'Roberto L.',
    plan: 'Plano Starter',
    location: 'Salvador, BA',
    price: 297,
    timeAgo: '18 minutos atrás'
  }
];

export default function RecentPurchaseNotification() {
  const [currentNotification, setCurrentNotification] = useState<PurchaseNotification | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showNotification = () => {
      if (isVisible) return;
      
      const randomNotification = purchaseNotifications[Math.floor(Math.random() * purchaseNotifications.length)];
      setCurrentNotification(randomNotification);
      setIsVisible(true);

      // Hide after 8 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 8000);
    };

    // Show first notification after 5 seconds
    const initialTimer = setTimeout(showNotification, 5000);

    // Then show random notifications every 15-25 seconds
    const interval = setInterval(() => {
      if (!isVisible) {
        showNotification();
      }
    }, Math.random() * 10000 + 15000); // Random between 15-25 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isVisible]);

  if (!currentNotification) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed left-4 bottom-20 z-50 max-w-sm"
        >
          <div className="bg-card border border-border rounded-xl shadow-xl p-4 backdrop-blur-sm">
            <div className="flex items-start space-x-3">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-sm">
                    {currentNotification.name.split(' ')[0][0]}{currentNotification.name.split(' ')[1]?.[0] || ''}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-semibold text-foreground text-sm">
                    {currentNotification.name}
                  </span>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>
                
                <p className="text-sm font-medium text-foreground mb-1">
                  {currentNotification.plan}
                </p>
                
                <div className="flex items-center text-xs text-muted-foreground mb-2">
                  <i className="fas fa-map-marker-alt mr-1"></i>
                  <span>{currentNotification.location}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-accent">
                    Acabou de comprar por R$ {currentNotification.price.toLocaleString('pt-BR')}
                  </span>
                </div>
                
                <p className="text-xs text-muted-foreground mt-1">
                  {currentNotification.timeAgo}
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsVisible(false)}
                className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
              >
                <i className="fas fa-times text-xs"></i>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}