import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';

const steps = [
  {
    title: 'Welcome to PowerTrack!',
    description: 'Let\'s take a quick tour of your solar monitoring dashboard.',
    position: 'center',
  },
  {
    title: 'Your Dashboard',
    description: 'Monitor real-time energy generation, CO₂ savings, and system performance here.',
    position: 'top-left',
  },
  {
    title: 'Analytics & Insights',
    description: 'Access AI-driven forecasts and performance trends in the Analytics section.',
    position: 'left',
  },
  {
    title: 'Notifications',
    description: 'Stay updated with real-time alerts about your solar system health.',
    position: 'top-right',
  },
];

export const WalkthroughOverlay: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { completeWalkthrough } = useAuth();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeWalkthrough();
    }
  };

  const handleSkip = () => {
    completeWalkthrough();
  };

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-md w-full shadow-2xl border-2 border-yellow-400">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-gray-900 dark:text-white mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleSkip}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentStep
                    ? 'bg-yellow-500 w-6'
                    : index < currentStep
                    ? 'bg-yellow-300'
                    : 'bg-gray-300 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleSkip}>
              Skip
            </Button>
            <Button onClick={handleNext} className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white">
              {currentStep < steps.length - 1 ? (
                <>
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </>
              ) : (
                'Get Started'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
