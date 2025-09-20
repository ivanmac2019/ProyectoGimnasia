import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ArrowLeft, Save } from 'lucide-react';

interface NewCompetitionFormData {
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  city: string;
  address: string;
  description: string;
  level: string;
  maxParticipants: number;
}

const schema = yup.object({
  name: yup.string().required('Nombre de la competencia es requerido'),
  category: yup.string().required('Categoría es requerida'),
  startDate: yup.string().required('Fecha de inicio es requerida'),
  endDate: yup.string().required('Fecha de fin es requerida'),
  city: yup.string().required('Ciudad es requerida'),
  address: yup.string().required('Dirección es requerida'),
  description: yup.string().optional().default(''),
  level: yup.string().required('Nivel es requerido'),
  maxParticipants: yup.number().min(1, 'Mínimo 1 participante').required('Número máximo de participantes es requerido'),
});

interface NewCompetitionFormProps {
  onBack: () => void;
  onSave: (data: NewCompetitionFormData) => void;
}

export const NewCompetitionForm: React.FC<NewCompetitionFormProps> = ({ onBack, onSave }) => {
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<NewCompetitionFormData>({
    resolver: yupResolver(schema),
  });

  const categories = [
    { value: 'usag', label: 'USAG (USA Gymnastics)' },
    { value: 'fag', label: 'FAG (Federación Argentina de Gimnasia)' },
    { value: 'fig', label: 'FIG (Federación Internacional de Gimnasia)' },
    { value: 'departamental', label: 'Departamental' },
    { value: 'nacional', label: 'Nacional' },
  ];

  const levels = ['Prenivel', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'Todos los niveles'];

  const onSubmit = async (data: NewCompetitionFormData) => {
    setLoading(true);
    
    // Crear la competencia con un ID único
    const newCompetition = {
      id: Date.now().toString(),
      ...data,
      participants: 0,
      avgScore: 0,
      status: 'upcoming' as const,
      createdAt: new Date().toISOString()
    };
    
    // Guardar en localStorage
    const existingCompetitions = JSON.parse(localStorage.getItem('competitions') || '[]');
    const updatedCompetitions = [...existingCompetitions, newCompetition];
    localStorage.setItem('competitions', JSON.stringify(updatedCompetitions));
    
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
          <span>Volver a competencias</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nueva Competencia</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la Competencia *
              </label>
              <input
                {...register('name')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ej: Torneo Regional de Primavera 2024"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                {...register('category')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar categoría</option>
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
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
                Fecha de Inicio *
              </label>
              <input
                {...register('startDate')}
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {errors.startDate && (
                <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Fin *
              </label>
              <input
                {...register('endDate')}
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {errors.endDate && (
                <p className="text-red-500 text-sm mt-1">{errors.endDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ciudad *
              </label>
              <input
                {...register('city')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ciudad donde se realizará"
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Máximo de Participantes *
              </label>
              <input
                {...register('maxParticipants')}
                type="number"
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="50"
              />
              {errors.maxParticipants && (
                <p className="text-red-500 text-sm mt-1">{errors.maxParticipants.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección del Evento *
              </label>
              <input
                {...register('address')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Dirección completa del lugar del evento"
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                {...register('description')}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Descripción detallada de la competencia, requisitos, premios, etc."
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
              <span>{loading ? 'Guardando...' : 'Crear Competencia'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};