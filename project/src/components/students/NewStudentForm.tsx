import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ArrowLeft, Save } from 'lucide-react';

interface NewStudentFormData {
  fullName: string;
  birthDate: string;
  level: string;
  parentId: string;
  email: string;
  phone: string;
  address: string;
  medicalNotes: string;
  emergencyContact: string;
  emergencyPhone: string;
}

const schema = yup.object({
  fullName: yup.string().required('Nombre completo es requerido'),
  birthDate: yup.string().required('Fecha de nacimiento es requerida'),
  level: yup.string().required('Nivel es requerido'),
  parentId: yup.string().required('Padre/Madre es requerido'),
  email: yup.string().email('Email inválido').required('Email es requerido'),
  phone: yup.string().required('Teléfono es requerido'),
  address: yup.string().required('Dirección es requerida'),
  medicalNotes: yup.string().optional().default(''),
  emergencyContact: yup.string().required('Contacto de emergencia es requerido'),
  emergencyPhone: yup.string().required('Teléfono de emergencia es requerido'),
});

interface NewStudentFormProps {
  onBack: () => void;
  onSave: (data: NewStudentFormData) => void;
}

export const NewStudentForm: React.FC<NewStudentFormProps> = ({ onBack, onSave }) => {
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<NewStudentFormData>({
    resolver: yupResolver(schema),
  });

  // Simulación de padres disponibles
  const availableParents = [
    { id: '1', name: 'Ana González', email: 'ana.gonzalez@email.com' },
    { id: '2', name: 'Carlos Martínez', email: 'carlos.martinez@email.com' },
    { id: '3', name: 'María López', email: 'maria.lopez@email.com' },
    { id: '4', name: 'Luis Rodríguez', email: 'luis.rodriguez@email.com' },
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8'];

  const onSubmit: SubmitHandler<NewStudentFormData> = async (data) => {
    setLoading(true);
    
    // Encontrar el nombre del padre/madre seleccionado
    const selectedParent = availableParents.find(p => p.id === data.parentId);
    const parentName = selectedParent ? selectedParent.name : 'No especificado';
    
    // Crear el estudiante con un ID único
    const newStudent = {
      id: Date.now().toString(),
      name: data.fullName,
      age: new Date().getFullYear() - new Date(data.birthDate).getFullYear(),
      level: data.level,
      parentName: parentName,
      parentId: data.parentId,
      email: data.email,
      phone: data.phone,
      averageScore: 0,
      lastCompetition: '',
      formCompletionPercentage: 100,
      paymentStatus: 'pending' as const,
      createdAt: new Date().toISOString()
    };
    
    // Guardar en localStorage
    const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');
    const updatedStudents = [...existingStudents, newStudent];
    localStorage.setItem('students', JSON.stringify(updatedStudents));
    
    // Simular guardado
    await new Promise(resolve => setTimeout(resolve, 1000));
    onSave(data);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver a la lista</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nuevo Estudiante</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre Completo *
              </label>
              <input
                {...register('fullName')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre completo del estudiante"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Nacimiento *
              </label>
              <input
                {...register('birthDate')}
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {errors.birthDate && (
                <p className="text-red-500 text-sm mt-1">{errors.birthDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nivel *
              </label>
              <select
                {...register('level')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar nivel</option>
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              {errors.level && (
                <p className="text-red-500 text-sm mt-1">{errors.level.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Padre/Madre Responsable *
              </label>
              <select
                {...register('parentId')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar padre/madre</option>
                {availableParents.map(parent => (
                  <option key={parent.id} value={parent.id}>
                    {parent.name} - {parent.email}
                  </option>
                ))}
              </select>
              {errors.parentId && (
                <p className="text-red-500 text-sm mt-1">{errors.parentId.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="email@ejemplo.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono *
              </label>
              <input
                {...register('phone')}
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="+1234567890"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección *
              </label>
              <input
                {...register('address')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Dirección completa"
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contacto de Emergencia *
              </label>
              <input
                {...register('emergencyContact')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre del contacto de emergencia"
              />
              {errors.emergencyContact && (
                <p className="text-red-500 text-sm mt-1">{errors.emergencyContact.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono de Emergencia *
              </label>
              <input
                {...register('emergencyPhone')}
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="+1234567890"
              />
              {errors.emergencyPhone && (
                <p className="text-red-500 text-sm mt-1">{errors.emergencyPhone.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notas Médicas
              </label>
              <textarea
                {...register('medicalNotes')}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Información médica relevante, alergias, medicamentos, etc."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{loading ? 'Guardando...' : 'Crear Estudiante'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};