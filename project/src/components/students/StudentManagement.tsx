import React, { useState, useEffect } from 'react';
import { User, Edit, Trash2, Link, Search, Plus, Save, X } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  age: number;
  level: string;
  parentName: string;
  parentId: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface StudentManagementProps {
  onNewStudent: () => void;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({ onNewStudent }) => {
  // Datos por defecto
  const defaultStudents: Student[] = [
    {
      id: '1',
      name: 'María González',
      age: 12,
      level: 'N3',
      parentName: 'Ana González',
      parentId: '1',
      email: 'maria.gonzalez@email.com',
      phone: '+1234567890',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Sofia Martínez',
      age: 14,
      level: 'N6',
      parentName: 'Carlos Martínez',
      parentId: '2',
      email: 'sofia.martinez@email.com',
      phone: '+1234567891',
      status: 'active',
      createdAt: '2024-01-20'
    },
    {
      id: '3',
      name: 'Isabella López',
      age: 10,
      level: 'Prenivel',
      parentName: 'María López',
      parentId: '3',
      email: 'isabella.lopez@email.com',
      phone: '+1234567892',
      status: 'active',
      createdAt: '2024-01-10'
    }
  ];

  // Cargar estudiantes del localStorage o usar los por defecto
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        const parsedStudents = JSON.parse(savedStudents);
        // Convertir los datos del formulario al formato de StudentManagement
        const convertedStudents = parsedStudents.map((s: any) => ({
          id: s.id,
          name: s.name,
          age: s.age,
          level: s.level,
          parentName: s.parentName,
          parentId: s.parentId,
          email: s.email,
          phone: s.phone,
          status: 'active' as const,
          createdAt: s.createdAt || new Date().toISOString()
        }));
        
        // Validar que los datos tengan la estructura correcta
        const validStudents = convertedStudents.filter((s: any) => 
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
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    age: 0,
    level: '',
    parentName: '',
    parentId: '',
    email: '',
    phone: ''
  });

  // Efecto para actualizar la lista cuando cambie el localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        try {
          const parsedStudents = JSON.parse(savedStudents);
          // Convertir los datos del formulario al formato de StudentManagement
          const convertedStudents = parsedStudents.map((s: any) => ({
            id: s.id,
            name: s.name,
            age: s.age,
            level: s.level,
            parentName: s.parentName,
            parentId: s.parentId,
            email: s.email,
            phone: s.phone,
            status: 'active' as const,
            createdAt: s.createdAt || new Date().toISOString()
          }));
          
          // Validar que los datos tengan la estructura correcta
          const validStudents = convertedStudents.filter((s: any) => 
            s && s.id && s.name && s.parentName && s.level
          );
          
          // Combinar estudiantes guardados con los por defecto (evitando duplicados)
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

  const availableParents = [
    { id: '1', name: 'Ana González', email: 'ana.gonzalez@email.com' },
    { id: '2', name: 'Carlos Martínez', email: 'carlos.martinez@email.com' },
    { id: '3', name: 'María López', email: 'maria.lopez@email.com' },
    { id: '4', name: 'Luis Rodríguez', email: 'luis.rodriguez@email.com' },
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = (student.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
                         (student.parentName?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesLevel = selectedLevel === '' || student.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleEdit = (student: Student) => {
    console.log('Editando estudiante:', student);
    setSelectedStudent(student);
    setEditFormData({
      name: student.name,
      age: student.age,
      level: student.level,
      parentName: student.parentName,
      parentId: student.parentId,
      email: student.email,
      phone: student.phone
    });
    setShowEditModal(true);
  };

  const handleDelete = (student: Student) => {
    if (confirm(`¿Estás seguro de eliminar a ${student.name}?`)) {
      alert(`Estudiante ${student.name} eliminado`);
    }
  };

  const handleLinkParent = (student: Student) => {
    setSelectedStudent(student);
    setShowLinkModal(true);
  };

  const handleSaveLink = () => {
    alert(`Relación actualizada para ${selectedStudent?.name}`);
    setShowLinkModal(false);
    setSelectedStudent(null);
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Estudiantes</h1>
        <button 
          onClick={onNewStudent}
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
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>

          <div className="text-sm text-gray-600 flex items-center">
            <User className="w-4 h-4 mr-2" />
            {filteredStudents.length} estudiante{filteredStudents.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estudiante
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nivel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Padre/Madre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contacto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha Registro
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {student.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {student.age} años
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      ['N6', 'N7', 'N8'].includes(student.level) ? 'bg-green-100 text-green-800' :
                      ['N3', 'N4', 'N5'].includes(student.level) ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {student.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.parentName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.email}</div>
                    <div className="text-sm text-gray-500">{student.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {student.status === 'active' ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(student.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleEdit(student)}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleLinkParent(student)}
                        className="text-green-600 hover:text-green-900 transition-colors"
                        title="Relacionar con padre/madre"
                      >
                        <Link className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(student)}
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

      {/* Link Parent Modal */}
      {showLinkModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Relacionar Padre/Madre - {selectedStudent.name}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seleccionar Padre/Madre
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  {availableParents.map(parent => (
                    <option key={parent.id} value={parent.id}>
                      {parent.name} - {parent.email}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-4 mt-6">
              <button
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveLink}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Guardar Relación
              </button>
            </div>
          </div>
        </div>
      )}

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