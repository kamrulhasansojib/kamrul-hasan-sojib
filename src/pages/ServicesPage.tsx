import React, { useEffect } from 'react';
import { Link, useNavigate } from '../lib/router';
import { ArrowLeft } from 'lucide-react';
import { ServicesFull } from '../components/ServicesFull';

interface ServicesPageProps {
  onOpenContact?: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenContact }) => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOpenContact = () => {
    if (onOpenContact) {
      onOpenContact();
    } else {
      navigate('/#contact');
    }
  };

  return (
    <div className="pt-24 pb-8 min-h-screen surface-canvas">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-6">
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            <span>Back to Home</span>
          </Link>

          <div className="hidden sm:block text-xs font-mono text-ink-muted">
            <span>Portfolio</span> / <span className="text-ink-primary font-medium">Services</span>
          </div>
        </div>
      </div>

      <ServicesFull onOpenContact={handleOpenContact} />
    </div>
  );
};
export default ServicesPage;
