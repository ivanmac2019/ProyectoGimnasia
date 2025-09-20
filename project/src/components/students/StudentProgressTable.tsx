import React, { useState } from 'react';
import { User, FileText, DollarSign, Upload, CheckCircle, AlertCircle, Clock, Eye, Edit } from 'lucide-react';

interface StudentProgress {
  id: string;
  studentName: string;
  parentName: string;
  level: string;
  formCompletionPercentage: number;
  documentsUploaded: number;
  totalDocuments: number;
  paymentStatus: 'paid' | 'pending' | 'overdue';
  lastPaymentDate: string;
  monthlyFee: number;
  supportDocuments: string[];
  email: string;
  phone: string;
}

interface StudentProgressTableProps {
  onViewDetails: (studentId: string) => void;
}

export const StudentProgressTable: React.FC<StudentProgressTableProps> = ({ onViewDetails }) => {
  const [students] = useState<StudentProgress[]>([
    {
      id: '1',
      studentName: 'María González',
      parentName: 'Ana González',
      level: 'N3',
      formCompletionPercentage: 85,
      documentsUploaded: 4,
      totalDocuments: 5,
      paymentStatus: 'paid',
      lastPaymentDate: '2024-01-15',
      monthlyFee: 150,
      supportDocuments: ['comprobante_enero.pdf', 'transferencia_enero.jpg'],
      email: 'ana.gonzalez@email.com',
      phone: '+1234567890'
    },
    {
      id: '2',
      studentName: 'Sofia Martínez',
      parentName: 'Carlos Martínez',
      level: 'N6',
      formCompletionPercentage: 100,
      documentsUploaded: 5,
      totalDocuments: 5,
      paymentStatus: 'paid',
      lastPaymentDate: '2024-01-20',
      monthlyFee: 180,
      supportDocuments: ['pago_enero.pdf'],
      email: 'carlos.martinez@email.com',
      phone: '+1234567891'
    },
    {
      id: '3',
      studentName: 'Isabella López',
      parentName: 'María López',
      level: 'Prenivel',
      formCompletionPercentage: 60,
      documentsUploaded: 2,
      totalDocuments: 5,
      paymentStatus: 'pending',
      lastPaymentDate: '2023-12-15',
      monthlyFee: 120,
      supportDocuments: [],
      email: 'maria.lopez@email.com',
      phone: '+1234567892'
    },
    {
      id: '4',
      studentName: 'Ana Rodríguez',
      parentName: 'Luis Rodríguez',
      level: 'N4',
      formCompletionPercentage: 75,
      documentsUploaded: 3,
      totalDocuments: 5,
      paymentStatus: 'overdue',
      lastPaymentDate: '2023-11-20',
      monthlyFee: 160,
      supportDocuments: [],
      email: 'luis.rodriguez@email.com',
      phone: '+1234567893'
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState<StudentProgress | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'Al día';
      case 'pending':
        return 'Pendiente';
      case 'overdue':
        return 'Vencido';
      default:
        return status;
    }
  };

  const getPaymentStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'overdue':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const handleViewDetails = (student: StudentProgress) => {
    onViewDetails(student.id);
  };

  const handleUploadPayment = (student: StudentProgress) => {
    setSelectedStudent(student);
    setShowPaymentModal(true);
    alert(`Subir comprobante de pago para ${student.studentName}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Seguimiento de Estudiantes</h1>
        <div className="text-sm text-gray-500">
          {students.length} estudiante{students.length !== 1 ? 's' : ''} registrado{students.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Formularios Completos</p>
              <p className="text-2xl font-bold text-green-600">
                {students.filter(s => s.formCompletionPercentage === 100).length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pagos al Día</p>
              <p className="text-2xl font-bold text-blue-600">
                {students.filter(s => s.paymentStatus === 'paid').length}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pagos Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">
                {students.filter(s => s.paymentStatus === 'pending').length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pagos Vencidos</p>
              <p className="text-2xl font-bold text-red-600">
                {students.filter(s => s.paymentStatus === 'overdue').length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-500" />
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
                  Padre/Madre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nivel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Formulario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Documentos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado Pago
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mensualidad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {student.studentName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {student.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.parentName}</div>
                    <div className="text-sm text-gray-500">{student.phone}</div>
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
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${
                            student.formCompletionPercentage === 100 ? 'bg-green-500' :
                            student.formCompletionPercentage >= 75 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${student.formCompletionPercentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {student.formCompletionPercentage}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {student.documentsUploaded}/{student.totalDocuments}
                    </div>
                    <div className="text-xs text-gray-500">
                      {student.supportDocuments.length} soportes
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getPaymentStatusIcon(student.paymentStatus)}
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(student.paymentStatus)}`}>
                        {getPaymentStatusText(student.paymentStatus)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Último: {new Date(student.lastPaymentDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ${student.monthlyFee}
                    </div>
                    <div className="text-xs text-gray-500">
                      Mensual
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleViewDetails(student)}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => alert(`Editar estudiante: ${student.studentName}`)}
                        className="text-green-600 hover:text-green-900 transition-colors"
                        title="Editar estudiante"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleUploadPayment(student)}
                        className="text-green-600 hover:text-green-900 transition-colors"
                        title="Subir comprobante"
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};