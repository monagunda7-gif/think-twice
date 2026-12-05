import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-6">
        <BrandLogo to="/" />
      </div>
      <Card padding="lg" className="max-w-md w-full text-center space-y-4">
        <p className="font-mono text-sm font-semibold text-[#2563EB]">404</p>
        <h1 className="font-display text-2xl text-[#101D32]">Page not found</h1>
        <p className="text-sm text-[#475569]">
          The page you requested could not be found. Return to the home page or open the Scam Checker.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button
            variant="outline"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
          >
            Go Back
          </Button>
          <Button onClick={() => navigate('/dashboard')}>Dashboard</Button>
        </div>
      </Card>
    </div>
  );
}
