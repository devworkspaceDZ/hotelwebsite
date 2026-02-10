import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CustomerWebsite from './components/CustomerWebsite';
import OwnerWebsite from './components/OwnerWebsite';
import AdminDashboard from './components/AdminDashboard';
import { Button } from './components/ui/button';

type ViewMode = 'customer' | 'owner' | 'admin';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('customer');
  const [switcherOpen, setSwitcherOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Switcher - للتنقل بين الواجهات */}
      <div className="fixed top-1/2 -translate-y-1/2 right-0 z-50 flex items-center overflow-visible">
        {/* Toggle button - glued to right edge */}
        <button
          onClick={() => setSwitcherOpen(!switcherOpen)}
          className="bg-blue-500/80 text-white px-1 py-3 rounded-l-md shadow-md hover:bg-blue-600 transition-colors z-10"
          title={switcherOpen ? 'إخفاء' : 'التبديل بين الواجهات'}
        >
          {switcherOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Panel - slides in/out */}
        <div
          className={`absolute right-0 bg-white rounded-l-lg shadow-lg p-3 border-2 border-blue-500 border-r-0 transition-all duration-300 ${
            switcherOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
          }`}
          style={{ right: 0 }}
        >
          <p className="text-xs mb-2 text-gray-600">التبديل بين الواجهات (للعرض فقط):</p>
          <div className="flex gap-2">
            <Button
              onClick={() => setViewMode('customer')}
              variant={viewMode === 'customer' ? 'default' : 'outline'}
              size="sm"
            >
              العملاء
            </Button>
            <Button
              onClick={() => setViewMode('owner')}
              variant={viewMode === 'owner' ? 'default' : 'outline'}
              size="sm"
            >
              الملاك
            </Button>
            <Button
              onClick={() => setViewMode('admin')}
              variant={viewMode === 'admin' ? 'default' : 'outline'}
              size="sm"
            >
              الأدمن
            </Button>
          </div>
        </div>
      </div>

      {/* Render the appropriate view */}
      {viewMode === 'customer' && <CustomerWebsite />}
      {viewMode === 'owner' && <OwnerWebsite />}
      {viewMode === 'admin' && <AdminDashboard />}
    </div>
  );
}
