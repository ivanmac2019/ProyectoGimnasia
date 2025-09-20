import React, { useState, useEffect } from 'react';
import { User, Plus, Search, Edit, Trash2, Eye, Save, X } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  age: number;
  level: string;
  parentName: string;
  parentId?: string;
  email: string;
  phone: string;
  averageScore: number;
  lastCompetition: string;
  formCompletionPercentage: number;
  paymentStatus: 'paid' | 'pending' | 'overdue';
}

interface StudentListProps {
  onNewStudent: () => void;
}

export const StudentList: React.FC<StudentListProps> = ({ onNewStudent }) => {
  // Datos por defecto
  const defaultStudents: Student[] = [
    {
      id: '1',
      name: 'María González',
      age: 12,
      level: 'N3',
      parentName: 'Ana González',
      email: 'ana.gonzalez@email.com',
      phone: '+1234567890',
      averageScore: 8.5,
      lastCompetition: '2024-01-15',
      formCompletionPercentage: 85,
      paymentStatus: 'paid'
    },
    {
      id: '2',
      name: 'Sofia Martínez',
      age: 14,
      level: 'N6',
      parentName: 'Carlos Martínez',
      email: 'carlos.martinez@email.com',
      phone: '+1234567891',
      averageScore: 9.1,
      lastCompetition: '2024-01-20',
      formCompletionPercentage: 100,
      paymentStatus: 'paid'
    },
    {
      id: '3',
      name: 'Isabella López',
      age: 10,
      level: 'Prenivel',
      parentName: 'María López',
      email: 'maria.lopez@email.com',
      phone: '+1234567892',
      averageScore: 7.8,
      lastCompetition: '2024-01-10',
      formCompletionPercentage: 60,
      paymentStatus: 'pending'
    }
  ];

  // Cargar estudiantes del localStorage o usar los por defecto
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        const parsedStudents = JSON.parse(savedStudents);
        // Validar que los datos tengan la estructura correcta
        const validStudents = parsedStudents.filter((s: any) => 
          s && s.id && s.name && s.parentName && s.level
        );
        // Combinar estudiantes guardados con los por defecto (evitando duplicados)
        const existingIds = new Set(validStudents.map((s: Student) => s.id));
        const uniqueDefaults = defaultStudents.filter(s => !existingIds.has(s.id));
        return [...validStudents, ...uniqueDefaults];
      }
    } catch (error) {
      console.error('Error loading students from localStorage:', error);
    }
    return defaultStudents;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: '',
    age: 0,
    level: '',
    parentName: '',
    parentId: '',
    email: '',
    phone: ''
  });

  const availableParents = [
    { id: '1', name: 'Ana González', email: 'ana.gonzalez@email.com' },
    { id: '2', name: 'Carlos Martínez', email: 'carlos.martinez@email.com' },
    { id: '3', name: 'María López', email: 'maria.lopez@email.com' },
    { id: '4', name: 'Luis Rodríguez', email: 'luis.rodriguez@email.com' },
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8'];

  // Efecto para actualizar la lista cuando cambie el localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        try {
          const parsedStudents = JSON.parse(savedStudents);
          // Validar que los datos tengan la estructura correcta
          const validStudents = parsedStudents.filter((s: any) => 
            s && s.id && s.name && s.parentName && s.level
          );
          const existingIds = new Set(validStudents.map((s: Student) => s.id));
          const uniqueDefaults = defaultStudents.filter(s => !existingIds.has(s.id));
          setStudents([...validStudents, ...uniqueDefaults]);
        } catch (error) {
          console.error('Error parsing students from localStorage:', error);
          setStudents(defaultStudents);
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

  const filteredStudents = students.filter(student => {
    const matchesSearch = (student.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
                         (student.parentName?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesLevel = selectedLevel === '' || student.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    alert(`Ver detalles de ${student.name}`);
  };

  const handleEditStudent = (student: Student) => {
    console.log('Editando estudiante:', student);
    setSelectedStudent(student);
    setEditFormData({
      name: student.name,
      age: student.age,
      level: student.level,
      parentName: student.parentName,
      parentId: student.parentId || '',
      email: student.email,
      phone: student.phone
    });
    setShowEditModal(true);
  };

  const handleDeleteStudent = (student: Student) => {
    if (confirm(`¿Estás seguro de eliminar a ${student.name}?`)) {
      // Eliminar del estado local
      const updatedStudents = students.filter(s => s.id !== student.id);
      setStudents(updatedStudents);

      // Eliminar del localStorage
      const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      const updatedSavedStudents = savedStudents.filter((s: any) => s.id !== student.id);
      localStorage.setItem('students', JSON.stringify(updatedSavedStudents));

      alert(`Estudiante ${student.name} eliminado correctamente`);
    }
  };

  const handleEditFormChange = (field: string, value: string | number) => {
    setEditFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveEdit = () => {
    if (!selectedStudent) return;

    // Actualizar el estudiante en el estado local
    const updatedStudents = students.map(student => 
      student.id === selectedStudent.id 
        ? {
            ...student,
            name: editFormData.name,
            age: editFormData.age,
            level: editFormData.level,
            parentName: editFormData.parentName,
            parentId: editFormData.parentId,
            email: editFormData.email,
            phone: editFormData.phone
          }
        : student
    );

    setStudents(updatedStudents);

    // Actualizar en localStorage
    const savedStudents = JSON.parse(localStorage.getItem('students') || '[]');
    const updatedSavedStudents = savedStudents.map((s: any) => 
      s.id === selectedStudent.id 
        ? {
            ...s,
            name: editFormData.name,
            age: editFormData.age,
            level: editFormData.level,
            parentName: editFormData.parentName,
            parentId: editFormData.parentId,
            email: editFormData.email,
            phone: editFormData.phone
          }
        : s
    );
    localStorage.setItem('students', JSON.stringify(updatedSavedStudents));

    // Mostrar alert de confirmación
    alert(`Estudiante ${editFormData.name} editado correctamente`);

    // Cerrar modal
    setShowEditModal(false);
    setSelectedStudent(null);
  };

  const handleCancelEdit = () => {
    setShowEditModal(false);
    setSelectedStudent(null);
    setEditFormData({
      name: '',
      age: 0,
      level: '',
      parentName: '',
      parentId: '',
      email: '',
      phone: ''
    });
  };

  const handleNewStudent = () => {
    onNewStudent();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Estudiantes</h1>
        <button 
          onClick={handleNewStudent}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Estudiante</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar estudiante o padre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todos los niveles</option>
            <option value="Prenivel">Prenivel</option>
            <option value="N1">N1</option>
            <option value="N2">N2</option>
            <option value="N3">N3</option>
            <option value="N4">N4</option>
            <option value="N5">N5</option>
            <option value="N6">N6</option>
            <option value="N7">N7</option>
            <option value="N8">N8</option>
          </select>

          <div className="text-sm text-gray-600 flex items-center">
            <User className="w-4 h-4 mr-2" />
            {filteredStudents.length} estudiante{filteredStudents.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Students Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.age} años</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                ['N6', 'N7', 'N8'].includes(student.level) ? 'bg-green-100 text-green-800' :
                ['N3', 'N4', 'N5'].includes(student.level) ? 'bg-yellow-100 text-yellow-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {student.level}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Padre/Madre:</span>
                <span className="font-medium">{student.parentName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Promedio:</span>
                <span className="font-medium text-blue-600">{student.averageScore}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Formulario:</span>
                <span className="font-medium text-green-600">{student.formCompletionPercentage}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pago:</span>
                <span className={`font-medium ${
                  student.paymentStatus === 'paid' ? 'text-green-600' :
                  student.paymentStatus === 'pending' ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {student.paymentStatus === 'paid' ? 'Al día' :
                   student.paymentStatus === 'pending' ? 'Pendiente' : 'Vencido'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Última competencia:</span>
                <span className="font-medium">{new Date(student.lastCompetition).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button 
                onClick={() => handleViewStudent(student)}
                className="flex-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1"
              >
                <Eye className="w-4 h-4" />
                <span className="text-sm">Ver</span>
              </button>
              <button 
                onClick={() => handleEditStudent(student)}
                className="flex-1 bg-gray-50 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-1"
              >
                <Edit className="w-4 h-4" />
                <span className="text-sm">Editar</span>
              </button>
              <button 
                onClick={() => handleDeleteStudent(student)}
                className="bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Student Modal */}
      {showEditModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Editar Estudiante - {selectedStudent.name}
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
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
                    Edad
                  </label>
                  <input
                    type="number"
                    value={editFormData.age}
                    onChange={(e) => handleEditFormChange('age', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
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
                    Padre/Madre
                  </label>
                  <select
                    value={editFormData.parentId}
                    onChange={(e) => {
                      const selectedParent = availableParents.find(p => p.id === e.target.value);
                      handleEditFormChange('parentId', e.target.value);
                      handleEditFormChange('parentName', selectedParent?.name || '');
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar padre/madre</option>
                    {availableParents.map(parent => (
                      <option key={parent.id} value={parent.id}>
                        {parent.name} - {parent.email}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editFormData.email}
                    onChange={(e) => handleEditFormChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    value={editFormData.phone}
                    onChange={(e) => handleEditFormChange('phone', e.target.value)}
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