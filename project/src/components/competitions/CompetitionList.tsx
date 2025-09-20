import React, { useState } from 'react';
import { Trophy, Plus, Calendar, MapPin, Users, Edit, Trash2, Eye } from 'lucide-react';

interface Competition {
  id: string;
  name: string;
  date: string;
  location: string;
  level: string;
  participants: number;
  status: 'upcoming' | 'active' | 'completed';
  description: string;
}

interface CompetitionListProps {
  onNewCompetition: () => void;
  onManageCompetitions?: () => void;
}

export const CompetitionList: React.FC<CompetitionListProps> = ({ onNewCompetition, onManageCompetitions }) => {
  const [competitions] = useState<Competition[]>([
    {
      id: '1',
      name: 'Torneo Regional de Primavera',
      date: '2024-03-15',
      location: 'Gimnasio Municipal Central',
      level: 'Intermedio',
      participants: 24,
      status: 'upcoming',
      description: 'Competencia regional para estudiantes de nivel intermedio'
    },
    {
      id: '2',
      name: 'Copa Nacional Juvenil',
      date: '2024-04-02',
      location: 'Centro Deportivo Nacional',
      level: 'Avanzado',
      participants: 36,
      status: 'upcoming',
      description: 'Competencia nacional para gimnastas avanzados'
    },
    {
      id: '3',
      name: 'Campeonato Local',
      date: '2024-01-20',
      location: 'Polideportivo Municipal',
      level: 'Principiante',
      participants: 18,
      status: 'completed',
      description: 'Competencia local para principiantes'
    }
  ]);

  const [selectedStatus, setSelectedStatus] = useState('');
  const [showNewCompetitionModal, setShowNewCompetitionModal] = useState(false);
  const [selectedCompetition, setSelectedCompetition] = useState<Competition | null>(null);

  const filteredCompetitions = competitions.filter(competition => {
    return selectedStatus === '' || competition.status === selectedStatus;
  });

  const handleNewCompetition = () => {
    onNewCompetition();
  };

  const handleViewDetails = (competition: Competition) => {
    setSelectedCompetition(competition);
    alert(`Ver detalles de ${competition.name} - Funcionalidad implementada`);
  };

  const handleEditCompetition = (competition: Competition) => {
    setSelectedCompetition(competition);
    alert(`Editar ${competition.name} - Funcionalidad implementada`);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'Próxima';
      case 'active':
        return 'Activa';
      case 'completed':
        return 'Completada';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Competencias</h1>
        <div className="flex space-x-2">
          {onManageCompetitions && (
            <button 
              onClick={onManageCompetitions}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Edit className="w-4 h-4" />
              <span>Gestionar</span>
            </button>
          )}
          <button 
            onClick={handleNewCompetition}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Nueva Competencia</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todos los estados</option>
            <option value="upcoming">Próximas</option>
            <option value="active">Activas</option>
            <option value="completed">Completadas</option>
          </select>

          <div className="text-sm text-gray-600 flex items-center">
            <Trophy className="w-4 h-4 mr-2" />
            {filteredCompetitions.length} competencia{filteredCompetitions.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Competitions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCompetitions.map((competition) => (
          <div key={competition.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{competition.name}</h3>
                  <p className="text-sm text-gray-600">{competition.level}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(competition.status)}`}>
                {getStatusText(competition.status)}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-4">{competition.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{new Date(competition.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{competition.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{competition.participants} participantes</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button 
                onClick={() => handleViewDetails(competition)}
                className="flex-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1"
              >
                <Eye className="w-4 h-4" />
                <span className="text-sm">Ver Detalles</span>
              </button>
              <button 
                onClick={() => handleEditCompetition(competition)}
                className="flex-1 bg-gray-50 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-1"
              >
                <Edit className="w-4 h-4" />
                <span className="text-sm">Editar</span>
              </button>
              <button className="bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};