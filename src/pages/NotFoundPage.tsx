import React from 'react';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-gold-hairline shadow-soft">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-subtle text-gold-text border border-gold-hairline mx-auto text-2xl font-bold font-mono">
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold font-display text-teal-deep">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
          The requested page could not be located on the LACI holding site. Please check the URL or return to our homepage.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="primary"
            size="sm"
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium"
          >
            <Home className="w-4 h-4 mr-1.5" aria-hidden="true" />
            <span>Return to Home</span>
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" aria-hidden="true" />
            <span>Go Back</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
