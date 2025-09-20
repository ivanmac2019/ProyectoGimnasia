import React, { useState, useEffect } from 'react';
import { Trophy, Edit, Trash2, Search, Plus, Save, X, Calendar, MapPin, Users } from 'lucide-react';

interface Competition {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  city: string;
  address: string;
  description: string;
  level: string;
  maxParticipants: number;
  participants: number;
  avgScore: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  createdAt: string;
}

interface CompetitionManagementProps {
  onNewCompetition: () => void;
}

export const CompetitionManagement: React.FC<CompetitionManagementProps> = ({ onNewCompetition }) => {
  // Datos por defecto
  const defaultCompetitions: Competition[] = [
    {
      id: '1',
      name: 'Torneo Regional de Primavera',
      category: 'fag',
      startDate: '2024-03-15',
      endDate: '2024-03-17',
      city: 'Buenos Aires',
      address: 'Centro Deportivo Municipal',
      description: 'Competencia regional para gimnastas de todos los niveles',
      level: 'Todos los niveles',
      maxParticipants: 50,
      participants: 32,
      avgScore: 8.5,
      status: 'upcoming',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Copa Municipal',
      category: 'departamental',
      startDate: '2024-02-20',
      endDate: '2024-02-20',
      city: 'Córdoba',
      address: 'Gimnasio Municipal',
      description: 'Competencia local para gimnastas de nivel intermedio',
      level: 'N3-N6',
      maxParticipants: 30,
      participants: 18,
      avgScore: 8.7,
      status: 'completed',
      createdAt: '2024-01-10'
    }
  ];

  // Cargar competencias del localStorage o usar las por defecto
  const [competitions, setCompetitions] = useState<Competition[]>(() => {
    try {
      const savedCompetitions = localStorage.getItem('competitions');
      if (savedCompetitions) {
        const parsedCompetitions = JSON.parse(savedCompetitions);
        // Validar que los datos tengan la estructura correcta
        const validCompetitions = parsedCompetitions.filter((c: any) => 
          c && c.id && c.name && c.category && c.level
        );
        // Combinar competencias guardadas con las por defecto (evitando duplicados)
        const existingIds = new Set(validCompetitions.map((c: Competition) => c.id));
        const uniqueDefaults = defaultCompetitions.filter(c => !existingIds.has(c.id));
        return [...validCompetitions, ...uniqueDefaults];
      }
    } catch (error) {
      console.error('Error loading competitions from localStorage:', error);
    }
    return defaultCompetitions;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCompetition, setSelectedCompetition] = useState<Competition | null>(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    category: '',
    startDate: '',
    endDate: '',
    city: '',
    address: '',
    description: '',
    level: '',
    maxParticipants: 0
  });

  // Efecto para actualizar la lista cuando cambie el localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const savedCompetitions = localStorage.getItem('competitions');
      if (savedCompetitions) {
        try {
          const parsedCompetitions = JSON.parse(savedCompetitions);
          // Validar que los datos tengan la estructura correcta
          const validCompetitions = parsedCompetitions.filter((c: any) => 
            c && c.id && c.name && c.category && c.level
          );
          // Combinar competencias guardadas con las por defecto (evitando duplicados)
          const existingIds = new Set(validCompetitions.map((c: Competition) => c.id));
          const uniqueDefaults = defaultCompetitions.filter(c => !existingIds.has(c.id));
          setCompetitions([...validCompetitions, ...uniqueDefaults]);
        } catch (error) {
          console.error('Error parsing competitions from localStorage:', error);
          setCompetitions(defaultCompetitions);
        }
      }
    };

    // Escuchar cambios en el localStorage
    window.addEventListener('storage', handleStorageChange);
    
    // También verificar al montar el componente
    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const categories = [
    { value: 'usag', label: 'USAG (USA Gymnastics)' },
    { value: 'fag', label: 'FAG (Federación Argentina de Gimnasia)' },
    { value: 'fig', label: 'FIG (Federación Internacional de Gimnasia)' },
    { value: 'departamental', label: 'Departamental' },
    { value: 'nacional', label: 'Nacional' },
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'Todos los niveles'];

  const filteredCompetitions = competitions.filter(competition => {
    const matchesSearch = (competition.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
                         (competition.city?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesCategory = selectedCategory === '' || competition.category === selectedCategory;
    const matchesStatus = selectedStatus === '' || competition.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleEdit = (competition: Competition) => {
    console.log('Editando competencia:', competition);
    setSelectedCompetition(competition);
    setEditFormData({
      name: competition.name,
      category: competition.category,
      startDate: competition.startDate,
      endDate: competition.endDate,
      city: competition.city,
      address: competition.address,
      description: competition.description,
      level: competition.level,
      maxParticipants: competition.maxParticipants
    });
    setShowEditModal(true);
  };

  const handleDelete = (competition: Competition) => {
    if (confirm(`¿Estás seguro de eliminar la competencia ${competition.name}?`)) {
      // Eliminar del estado local
      const updatedCompetitions = competitions.filter(c => c.id !== competition.id);
      setCompetitions(updatedCompetitions);

      // Eliminar del localStorage
      const savedCompetitions = JSON.parse(localStorage.getItem('competitions') || '[]');
      const updatedSavedCompetitions = savedCompetitions.filter((c: any) => c.id !== competition.id);
      localStorage.setItem('competitions', JSON.stringify(updatedSavedCompetitions));

      alert(`Competencia ${competition.name} eliminada correctamente`);
    }
  };

  const handleEditFormChange = (field: string, value: string | number) => {
    setEditFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveEdit = () => {
    if (!selectedCompetition) return;

    // Actualizar la competencia en el estado local
    const updatedCompetitions = competitions.map(competition => 
      competition.id === selectedCompetition.id 
        ? {
            ...competition,
            name: editFormData.name,
            category: editFormData.category,
            startDate: editFormData.startDate,
            endDate: editFormData.endDate,
            city: editFormData.city,
            address: editFormData.address,
            description: editFormData.description,
            level: editFormData.level,
            maxParticipants: editFormData.maxParticipants
          }
        : competition
    );

    setCompetitions(updatedCompetitions);

    // Actualizar en localStorage
    const savedCompetitions = JSON.parse(localStorage.getItem('competitions') || '[]');
    const updatedSavedCompetitions = savedCompetitions.map((c: any) => 
      c.id === selectedCompetition.id 
        ? {
            ...c,
            name: editFormData.name,
            category: editFormData.category,
            startDate: editFormData.startDate,
            endDate: editFormData.endDate,
            city: editFormData.city,
            address: editFormData.address,
            description: editFormData.description,
            level: editFormData.level,
            maxParticipants: editFormData.maxParticipants
          }
        : c
    );
    localStorage.setItem('competitions', JSON.stringify(updatedSavedCompetitions));

    // Mostrar alert de confirmación
    alert(`Competencia ${editFormData.name} editada correctamente`);

    // Cerrar modal
    setShowEditModal(false);
    setSelectedCompetition(null);
  };

  const handleCancelEdit = () => {
    setShowEditModal(false);
    setSelectedCompetition(null);
    setEditFormData({
      name: '',
      category: '',
      startDate: '',
      endDate: '',
      city: '',
      address: '',
      description: '',
      level: '',
      maxParticipants: 0
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return 'Próxima';
      case 'ongoing': return 'En curso';
      case 'completed': return 'Finalizada';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Competencias</h1>
        <button 
          onClick={onNewCompetition}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Competencia</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar competencia o ciudad..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todas las categorías</option>
            {categories.map(category => (
              <option key={category.value} value={category.value}>{category.label}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todos los estados</option>
            <option value="upcoming">Próxima</option>
            <option value="ongoing">En curso</option>
            <option value="completed">Finalizada</option>
          </select>

          <div className="text-sm text-gray-600 flex items-center">
            <Trophy className="w-4 h-4 mr-2" />
            {filteredCompetitions.length} competencia{filteredCompetitions.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Competitions Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Competencia
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categoría
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fechas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ubicación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Participantes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCompetitions.map((competition) => (
                <tr key={competition.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {competition.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {competition.level}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">
                      {categories.find(c => c.value === competition.category)?.label || competition.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(competition.startDate).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(competition.endDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{competition.city}</div>
                    <div className="text-sm text-gray-500">{competition.address}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {competition.participants}/{competition.maxParticipants}
                    </div>
                    <div className="text-sm text-gray-500">
                      Promedio: {competition.avgScore}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(competition.status)}`}>
                      {getStatusText(competition.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleEdit(competition)}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(competition)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Competition Modal */}
      {showEditModal && selectedCompetition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Editar Competencia - {selectedCompetition.name}
              </h3>
              <button
                onClick={handleCancelEdit}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre de la Competencia
                  </label>
                  <input
                    type="text"
                    value={editFormData.name}
                    onChange={(e) => handleEditFormChange('name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoría
                  </label>
                  <select
                    value={editFormData.category}
                    onChange={(e) => handleEditFormChange('category', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar categoría</option>
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nivel
                  </label>
                  <select
                    value={editFormData.level}
                    onChange={(e) => handleEditFormChange('level', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar nivel</option>
                    {levels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    value={editFormData.startDate}
                    onChange={(e) => handleEditFormChange('startDate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Fin
                  </label>
                  <input
                    type="date"
                    value={editFormData.endDate}
                    onChange={(e) => handleEditFormChange('endDate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ciudad
                  </label>
                  <input
                    type="text"
                    value={editFormData.city}
                    onChange={(e) => handleEditFormChange('city', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Máximo de Participantes
                  </label>
                  <input
                    type="number"
                    value={editFormData.maxParticipants}
                    onChange={(e) => handleEditFormChange('maxParticipants', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección del Evento
                  </label>
                  <input
                    type="text"
                    value={editFormData.address}
                    onChange={(e) => handleEditFormChange('address', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={editFormData.description}
                    onChange={(e) => handleEditFormChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Guardar Cambios</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
