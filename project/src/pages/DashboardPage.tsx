import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { InstructorDashboard } from '../components/dashboard/InstructorDashboard';
import { StudentDashboard } from '../components/dashboard/StudentDashboard';
import { ParentDashboard } from '../components/dashboard/ParentDashboard';
import { StudentList } from '../components/students/StudentList';
import { CompetitionList } from '../components/competitions/CompetitionList';
import { StudentForm } from '../components/forms/StudentForm';
import { PerformanceAnalytics } from '../components/analytics/PerformanceAnalytics';
import { NotificationCenter } from '../components/notifications/NotificationCenter';
import { DocumentManager } from '../components/documents/DocumentManager';
import { StudentProgressTable } from '../components/students/StudentProgressTable';
import { PaymentManager } from '../components/payments/PaymentManager';
import { NewStudentForm } from '../components/students/NewStudentForm';
import { NewCompetitionForm } from '../components/competitions/NewCompetitionForm';
import { CompetitionManagement } from '../components/competitions/CompetitionManagement';
import { StudentDetailView } from '../components/students/StudentDetailView';

export const DashboardPage: React.FC = () => {
  const { userRole } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentView, setCurrentView] = useState<string>('list');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        switch (userRole) {
          case 'instructor':
            return <InstructorDashboard />;
          case 'student':
            return <StudentDashboard />;
          case 'parent':
            return <ParentDashboard />;
          default:
            return <div>Rol no reconocido</div>;
        }
      case 'students':
        if (currentView === 'new-student') {
          return (
            <NewStudentForm 
              onBack={() => setCurrentView('list')}
              onSave={(data) => {
                alert(`Estudiante ${data.fullName} creado exitosamente`);
                setCurrentView('list');
              }}
            />
          );
        } else if (currentView === 'student-detail') {
          return (
            <StudentDetailView 
              studentId={selectedStudentId}
              onBack={() => setCurrentView('list')}
            />
          );
        }
        return <StudentList onNewStudent={() => setCurrentView('new-student')} />;
      case 'competitions':
        if (currentView === 'new-competition') {
          return (
            <NewCompetitionForm 
              onBack={() => setCurrentView('management')}
              onSave={(data) => {
                alert(`Competencia ${data.name} creada exitosamente`);
                setCurrentView('management');
              }}
            />
          );
        } else if (currentView === 'management') {
          return (
            <CompetitionManagement 
              onNewCompetition={() => setCurrentView('new-competition')}
            />
          );
        }
        return <CompetitionList 
          onNewCompetition={() => setCurrentView('new-competition')} 
          onManageCompetitions={() => setCurrentView('management')}
        />;
      case 'student-form':
        return <StudentForm />;
      case 'analytics':
        return <PerformanceAnalytics />;
      case 'notifications':
        return <NotificationCenter />;
      case 'documents':
        return <DocumentManager />;
      case 'forms':
        return (
          <StudentProgressTable 
            onViewDetails={(studentId) => {
              setSelectedStudentId(studentId);
              setCurrentView('student-detail');
            }} />
        );
      case 'payments':
        return <PaymentManager />;
      case 'performance':
        return <StudentDashboard />;
      case 'student-progress':
        return <PerformanceAnalytics />;
      default:
        return (
          <div className="flex items-center justify-center h-64 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h3>
              <p className="text-gray-500">Esta sección está en desarrollo</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex h-screen">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setCurrentView('list');
          }} 
        />
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};