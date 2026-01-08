import type { Metadata } from "next";
import Navigation from '@/components/Navigation';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: "Login | DPR Quality Assessment System | MDoNER",
  description: "Login to access the AI-powered DPR assessment portal for project evaluation and risk prediction.",
};

export default function LoginPage() {
  return (
    <div className="page-wrapper">
      <Navigation />
    
      {/* Main Content Area */}
      <main className="page-content flex items-center justify-center px-6 pt-32 pb-8 relative z-20">
        <div className="max-w-md w-full surface-glass-md rounded-2xl p-8 relative z-30 shadow-lg border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Login to Portal
            </h1>
            <p className="text-text-secondary">
              Access the DPR Assessment System
            </p>
          </div>

          <LoginForm />
        </div>
      </main>
    </div>
  );
}