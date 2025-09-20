import React from 'react';
import { FileText, CheckCircle, AlertCircle, Upload } from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  const formStatus = {
    personalData: { completed: true, lastUpdated: '2024-01-15' },
    medicalData: { completed: true, lastUpdated: '2024-01-15' },
    familyData: { completed: false, lastUpdated: null },
  };

  const documents = [
    { name: 'Certificado Médico', uploaded: true, date: '2024-01-10' },
    { name: 'Autorización de Competencias', uploaded: true, date: '2024-01-12' },
    { name: 'Seguro Deportivo', uploaded: false, date: null },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Panel de Padre/Madre</h1>
        <div className="text-sm text-gray-500">
          Última actualización: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Form Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Datos Personales</h3>
              <p className="text-sm text-gray-600 mt-1">Información básica del estudiante</p>
            </div>
            {formStatus.personalData.completed ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <AlertCircle className="w-8 h-8 text-orange-500" />
            )}
          </div>
          <div className="mt-4">
            <span className={`text-sm ${
              formStatus.personalData.completed ? 'text-green-600' : 'text-orange-600'
            }`}>
              {formStatus.personalData.completed ? 'Completado' : 'Pendiente'}
            </span>
            {formStatus.personalData.lastUpdated && (
              <p className="text-xs text-gray-500 mt-1">
                Actualizado: {new Date(formStatus.personalData.lastUpdated).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Datos Médicos</h3>
              <p className="text-sm text-gray-600 mt-1">Información de salud</p>
            </div>
            {formStatus.medicalData.completed ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <AlertCircle className="w-8 h-8 text-orange-500" />
            )}
          </div>
          <div className="mt-4">
            <span className={`text-sm ${
              formStatus.medicalData.completed ? 'text-green-600' : 'text-orange-600'
            }`}>
              {formStatus.medicalData.completed ? 'Completado' : 'Pendiente'}
            </span>
            {formStatus.medicalData.lastUpdated && (
              <p className="text-xs text-gray-500 mt-1">
                Actualizado: {new Date(formStatus.medicalData.lastUpdated).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Datos Familiares</h3>
              <p className="text-sm text-gray-600 mt-1">Información familiar</p>
            </div>
            {formStatus.familyData.completed ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <AlertCircle className="w-8 h-8 text-orange-500" />
            )}
          </div>
          <div className="mt-4">
            <span className={`text-sm ${
              formStatus.familyData.completed ? 'text-green-600' : 'text-orange-600'
            }`}>
              {formStatus.familyData.completed ? 'Completado' : 'Pendiente'}
            </span>
            {!formStatus.familyData.completed && (
              <button className="mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full hover:bg-blue-200 transition-colors">
                Completar ahora
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Documents and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado de Documentos</h3>
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    doc.uploaded ? 'bg-green-500' : 'bg-orange-500'
                  }`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{doc.name}</p>
                    {doc.date && (
                      <p className="text-xs text-gray-500">
                        Subido: {new Date(doc.date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {doc.uploaded ? (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Completo
                    </span>
                  ) : (
                    <button className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors">
                      Subir
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="text-blue-900">Completar Formularios</span>
            </button>
            
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <Upload className="w-5 h-5 text-green-600" />
              <span className="text-green-900">Subir Documentos</span>
            </button>
            
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <CheckCircle className="w-5 h-5 text-purple-600" />
              <span className="text-purple-900">Ver Progreso del Estudiante</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};