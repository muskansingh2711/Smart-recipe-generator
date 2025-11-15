import { Loader2 } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-rose-500 animate-spin mx-auto mb-4" />
        <p className="text-gray-600 font-medium">Loading delicious recipes...</p>
      </div>
    </div>
  );
}
