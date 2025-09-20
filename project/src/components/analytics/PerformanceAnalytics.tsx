import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, Trophy, Target } from 'lucide-react';

export const PerformanceAnalytics: React.FC = () => {
  const performanceData = [
    { month: 'Ene', vault: 8.2, bars: 8.5, beam: 7.8, floor: 8.9 },
    { month: 'Feb', vault: 8.4, bars: 8.7, beam: 8.1, floor: 9.1 },
    { month: 'Mar', vault: 8.6, bars: 8.9, beam: 8.3, floor: 9.2 },
    { month: 'Abr', vault: 8.5, bars: 8.8, beam: 8.5, floor: 9.0 },
    { month: 'May', vault: 8.8, bars: 9.0, beam: 8.7, floor: 9.3 },
    { month: 'Jun', vault: 8.9, bars: 9.2, beam: 8.9, floor: 9.4 },
  ];

  const studentDistribution = [
    { name: 'Principiante', value: 12, color: '#3b82f6' },
    { name: 'Intermedio', value: 18, color: '#10b981' },
    { name: 'Avanzado', value: 8, color: '#f59e0b' },
  ];

  const topPerformers = [
    { name: 'María González', average: 9.2, improvement: '+0.5' },
    { name: 'Sofia Martínez', average: 9.0, improvement: '+0.3' },
    { name: 'Isabella López', average: 8.8, improvement: '+0.7' },
    { name: 'Ana Rodríguez', average: 8.6, improvement: '+0.2' },
    { name: 'Carmen Silva', average: 8.4, improvement: '+0.4' },
  ];

  const competitionResults = [
    { competition: 'Torneo Regional', date: '2024-01-15', participants: 24, avgScore: 8.5 },
    { competition: 'Copa Municipal', date: '2024-02-20', participants: 18, avgScore: 8.7 },
    { competition: 'Campeonato Local', date: '2024-03-10', participants: 32, avgScore: 8.3 },
  ];

  const students = [
    'María González', 'Sofia Martínez', 'Isabella López', 'Ana Rodríguez', 'Carmen Silva'
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8'];

  const competitions = [
    'Torneo Regional', 'Copa Municipal', 'Campeonato Local', 'Copa Nacional'
  ];

  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedApparatus, setSelectedApparatus] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCompetition, setSelectedCompetition] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filteredData, setFilteredData] = useState(performanceData);
  const [filteredTopPerformers, setFilteredTopPerformers] = useState(topPerformers);
  const [filteredCompetitionResults, setFilteredCompetitionResults] = useState(competitionResults);

  const applyFilters = () => {
    let filtered = [...performanceData];
    let filteredPerformers = [...topPerformers];
    let filteredCompetitions = [...competitionResults];

    // Aplicar filtros según los criterios seleccionados
    if (selectedStudent !== 'all') {
      // Filtrar por estudiante específico
      filteredPerformers = filteredPerformers.filter(performer => 
        performer.name === selectedStudent
      );
    }

    if (selectedLevel !== 'all') {
      // Simular filtrado por nivel
      console.log(`Filtrando por nivel: ${selectedLevel}`);
    }

    if (selectedCompetition !== 'all') {
      filteredCompetitions = filteredCompetitions.filter(comp => 
        comp.competition === selectedCompetition
      );
    }

    if (selectedApparatus !== 'all') {
      // Filtrar datos de rendimiento por aparato
      filtered = filtered.map(data => ({
        ...data,
        vault: selectedApparatus === 'vault' ? data.vault : 0,
        bars: selectedApparatus === 'bars' ? data.bars : 0,
        beam: selectedApparatus === 'beam' ? data.beam : 0,
        floor: selectedApparatus === 'floor' ? data.floor : 0,
      }));
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      filteredCompetitions = filteredCompetitions.filter(comp => {
        const compDate = new Date(comp.date);
        return compDate >= start && compDate <= end;
      });
    }

    setFilteredData(filtered);
    setFilteredTopPerformers(filteredPerformers);
    setFilteredCompetitionResults(filteredCompetitions);
  };

  const clearFilters = () => {
    setSelectedStudent('all');
    setSelectedLevel('all');
    setSelectedCompetition('all');
    setSelectedApparatus('all');
    setStartDate('');
    setEndDate('');
    setFilteredData(performanceData);
    setFilteredTopPerformers(topPerformers);
    setFilteredCompetitionResults(competitionResults);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Análisis de Rendimiento</h1>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtros Avanzados</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Estudiante</label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos los estudiantes</option>
              {students.map(student => (
                <option key={student} value={student}>{student}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nivel</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos los niveles</option>
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Competencia</label>
            <select
              value={selectedCompetition}
              onChange={(e) => setSelectedCompetition(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas las competencias</option>
              {competitions.map(competition => (
                <option key={competition} value={competition}>{competition}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Aparato</label>
            <select
              value={selectedApparatus}
              onChange={(e) => setSelectedApparatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos los aparatos</option>
              <option value="vault">Salto</option>
              <option value="bars">Barras</option>
              <option value="beam">Viga</option>
              <option value="floor">Suelo</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Inicial</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Final</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Período</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="3months">Últimos 3 meses</option>
              <option value="6months">Últimos 6 meses</option>
              <option value="1year">Último año</option>
              <option value="custom">Personalizado</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end space-x-2">
          <button 
            onClick={clearFilters}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Limpiar Filtros
          </button>
          <button 
            onClick={applyFilters}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Aplicar Filtros
          </button>
        </div>
      </div>

      {/* Applied Filters Display */}
      {(selectedStudent !== 'all' || selectedLevel !== 'all' || selectedCompetition !== 'all' || startDate || endDate) && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Filtros Aplicados:</h4>
          <div className="flex flex-wrap gap-2">
            {selectedStudent !== 'all' && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Estudiante: {selectedStudent}
              </span>
            )}
            {selectedLevel !== 'all' && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Nivel: {selectedLevel}
              </span>
            )}
            {selectedCompetition !== 'all' && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Competencia: {selectedCompetition}
              </span>
            )}
            {startDate && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Desde: {new Date(startDate).toLocaleDateString()}
              </span>
            )}
            {endDate && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Hasta: {new Date(endDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="3months">Últimos 3 meses</option>
            <option value="6months">Últimos 6 meses</option>
            <option value="1year">Último año</option>
          </select>
          <select
            value={selectedApparatus}
            onChange={(e) => setSelectedApparatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Todos los aparatos</option>
            <option value="vault">Salto</option>
            <option value="bars">Barras</option>
            <option value="beam">Viga</option>
            <option value="floor">Suelo</option>
          </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Promedio General</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">8.7</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-green-600">+0.3 vs mes anterior</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Estudiantes Activos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">38</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-green-600">+2 este mes</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Competencias</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">3</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-gray-500">Este trimestre</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Meta Objetivo</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">9.0</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-sm text-blue-600">96% completado</span>
          </div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendencia de Rendimiento por Aparato</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[7, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="vault" stroke="#3b82f6" strokeWidth={2} name="Salto" />
              <Line type="monotone" dataKey="bars" stroke="#10b981" strokeWidth={2} name="Barras" />
              <Line type="monotone" dataKey="beam" stroke="#f59e0b" strokeWidth={2} name="Viga" />
              <Line type="monotone" dataKey="floor" stroke="#ef4444" strokeWidth={2} name="Suelo" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución de Estudiantes por Nivel</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={studentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }: { name?: string; value?: string | number }) => `${name || ''} ${value || 0}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {studentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performers and Competition Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Mejores Rendimientos</h3>
          <div className="space-y-4">
            {filteredTopPerformers.map((performer, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    index === 0 ? 'bg-yellow-500' :
                    index === 1 ? 'bg-gray-400' :
                    index === 2 ? 'bg-orange-600' :
                    'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{performer.name}</p>
                    <p className="text-sm text-gray-600">Promedio: {performer.average}</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-green-600">{performer.improvement}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resultados de Competencias</h3>
          <div className="space-y-4">
            {filteredCompetitionResults.map((result, index) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4 py-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">{result.competition}</h4>
                    <p className="text-sm text-gray-600">
                      {new Date(result.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      {result.participants} participantes
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{result.avgScore}</p>
                    <p className="text-xs text-gray-500">Promedio</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Performance Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Comparación Detallada por Aparato</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[7, 10]} />
            <Tooltip />
            <Bar dataKey="vault" fill="#3b82f6" name="Salto" />
            <Bar dataKey="bars" fill="#10b981" name="Barras" />
            <Bar dataKey="beam" fill="#f59e0b" name="Viga" />
            <Bar dataKey="floor" fill="#ef4444" name="Suelo" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};