import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { 
  Home, 
  Users, 
  Trophy, 
  FileText, 
  Bell, 
  BarChart3, 
  Settings,
  User,
  Upload,
  DollarSign,
  ClipboardList
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { userRole } = useAuth();

  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'notifications', label: 'Notificaciones', icon: Bell },
    ];

    const roleSpecificItems = {
      instructor: [
        { id: 'students', label: 'Estudiantes', icon: Users },
        { id: 'competitions', label: 'Competencias', icon: Trophy },
        { id: 'analytics', label: 'Análisis', icon: BarChart3 },
        { id: 'forms', label: 'Seguimiento', icon: ClipboardList },
        { id: 'payments', label: 'Pagos', icon: DollarSign },
        { id: 'settings', label: 'Configuración', icon: Settings },
      ],
      student: [
        { id: 'performance', label: 'Mi Rendimiento', icon: BarChart3 },
        { id: 'competitions', label: 'Competencias', icon: Trophy },
      ],
      parent: [
        { id: 'student-form', label: 'Datos del Estudiante', icon: FileText },
        { id: 'documents', label: 'Documentos', icon: Upload },
        { id: 'student-progress', label: 'Progreso', icon: BarChart3 },
      ]
    };

    return [
      ...commonItems,
      ...(roleSpecificItems[userRole as keyof typeof roleSpecificItems] || [])
    ];
  };

  const menuItems = getMenuItems();

  return (
    <aside className="w-64 bg-white shadow-lg border-r border-gray-200 h-full">
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};