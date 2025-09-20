import React from 'react';
import { Users, Trophy, TrendingUp, Calendar } from 'lucide-react';

export const InstructorDashboard: React.FC = () => {
  const stats = [
    {
      label: 'Estudiantes Activos',
      value: '24',
      icon: Users,
      change: '+2 este mes',
      changeType: 'positive'
    },
    {
      label: 'Competencias Próximas',
      value: '3',
      icon: Trophy,
      change: '2 esta semana',
      changeType: 'neutral'
    },
    {
      label: 'Promedio General',
      value: '8.7',
      icon: TrendingUp,
      change: '+0.3 vs mes anterior',
      changeType: 'positive'
    },
    {
      label: 'Entrenamientos',
      value: '18',
      icon: Calendar,
      change: 'Esta semana',
      changeType: 'neutral'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard del Instructor</h1>
        <div className="text-sm text-gray-500">
          Última actualización: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {[
              { action: 'Nueva competencia creada', time: '2 horas ago', type: 'competition' },
              { action: 'Puntajes actualizados - María González', time: '4 horas ago', type: 'score' },
              { action: 'Nuevo estudiante registrado', time: '1 día ago', type: 'student' },
              { action: 'Formulario completado - Ana Martínez', time: '2 días ago', type: 'form' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 py-2">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'competition' ? 'bg-blue-500' :
                  activity.type === 'score' ? 'bg-green-500' :
                  activity.type === 'student' ? 'bg-purple-500' :
                  'bg-orange-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximas Competencias</h3>
          <div className="space-y-4">
            {[
              { name: 'Torneo Regional', date: '2024-02-15', location: 'Gimnasio Municipal', participants: 8 },
              { name: 'Copa Nacional', date: '2024-03-02', location: 'Centro Deportivo', participants: 12 },
              { name: 'Campeonato Estatal', date: '2024-03-18', location: 'Arena Deportiva', participants: 15 },
            ].map((competition, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                <h4 className="font-medium text-gray-900">{competition.name}</h4>
                <p className="text-sm text-gray-600">{competition.location}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">
                    {new Date(competition.date).toLocaleDateString()}
                  </span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {competition.participants} participantes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};