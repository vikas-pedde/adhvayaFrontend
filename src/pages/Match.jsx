import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Match() {
  const navigate = useNavigate();
  return (
    <div className="p-8">
      <button onClick={() => navigate('/home')} className="flex items-center text-gray-500 hover:text-brand mb-8">
        <ArrowLeft className="mr-2" size={20} /> Back to Home
      </button>
      <h1 className="text-3xl font-bold">Smart Match Directory</h1>
      <p className="mt-4 text-gray-600">The AI search interface will be built here.</p>
    </div>
  );
}