import React from 'react';
import { ArrowLeft, User, Phone, Mail, Calendar, FileText, DollarSign, Upload } from 'lucide-react';

interface StudentDetailViewProps {
  studentId: string;
  onBack: () => void;
}

export const StudentDetailView: React.FC<StudentDetailViewProps> = ({ studentId, onBack }) => {
  // Datos simulados del estudiante
  const studentData = {
    id: studentId,
    studentName: 'María González',
    parentName: 'Ana González',
    level: 'N3',
    email: 'ana.gonzalez@email.com',
    phone: '+1234567890',
    formCompletionPercentage: 85,
    documentsUploaded: 4,
    totalDocuments: 5,
    paymentStatus: 'paid' as const,
    lastPaymentDate: '2024-01-15',
    monthlyFee: 150,
    supportDocuments: ['comprobante_enero.pdf', 'transferencia_enero.jpg'],
    personalData: {
      fullName: 'María González',
      birthDate: '2012-03-15',
      nationality: 'Argentina',
      idNumber: '12345678',
      address: 'Av. Principal 123, Buenos Aires',
      city: 'Buenos Aires',
      postalCode: '1000',
    },
    medicalData: {
      bloodType: 'O+',
      allergies: 'Ninguna conocida',
      medications: 'Ninguna',
      medicalConditions: 'Ninguna',
      emergencyContact: 'Ana González',
      emergencyPhone: '+1234567890',
      doctorName: 'Dr. Juan Pérez',
      doctorPhone: '+1234567899',
    },
    familyData: {
      fatherName: 'Carlos González',
      fatherOccupation: 'Ingeniero',
      fatherPhone: '+1234567891',
      motherName: 'Ana González',
      motherOccupation: 'Profesora',
      motherPhone: '+1234567890',
      siblings: '1 hermano menor',
      familyIncome: 'medio',
    },
    documents: [
      { name: 'Certificado Médico', status: 'approved', date: '2024-01-10' },
      { name: 'Autorización Competencias', status: 'approved', date: '2024-01-12' },
      { name: 'Seguro Deportivo', status: 'pending', date: '2024-01-15' },
      { name: 'Foto Carnet', status: 'approved', date: '2024-01-08' },
    ],
    paymentHistory: [
      { month: 'Enero 2024', amount: 150, status: 'paid', date: '2024-01-15', support: 'comprobante_enero.pdf' },
      { month: 'Diciembre 2023', amount: 150, status: 'paid', date: '2023-12-15', support: 'comprobante_dic.pdf' },
      { month: 'Noviembre 2023', amount: 150, status: 'paid', date: '2023-11-15', support: 'comprobante_nov.pdf' },
    ]
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al seguimiento</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Detalle del Estudiante</h1>
      </div>

      {/* Student Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{studentData.studentName}</h2>
            <p className="text-gray-600">Nivel: {studentData.level}</p>
            <p className="text-gray-600">Padre/Madre: {studentData.parentName}</p>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Formulario</p>
              <p className="text-2xl font-bold text-blue-600">{studentData.formCompletionPercentage}%</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full" 
                style={{ width: `${studentData.formCompletionPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Documentos</p>
              <p className="text-2xl font-bold text-green-600">
                {studentData.documentsUploaded}/{studentData.totalDocuments}
              </p>
            </div>
            <Upload className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-500">
              {studentData.supportDocuments.length} soportes de pago
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Estado Pago</p>
              <p className={`text-2xl font-bold ${
                studentData.paymentStatus === 'paid' ? 'text-green-600' : 'text-red-600'
              }`}>
                {studentData.paymentStatus === 'paid' ? 'Al día' : 'Pendiente'}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-2">
            <span className="text-sm text-gray-500">
              ${studentData.monthlyFee}/mes
            </span>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Personales</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Nombre completo:</span>
              <span className="font-medium">{studentData.personalData.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Fecha de nacimiento:</span>
              <span className="font-medium">{new Date(studentData.personalData.birthDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Nacionalidad:</span>
              <span className="font-medium">{studentData.personalData.nationality}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Documento:</span>
              <span className="font-medium">{studentData.personalData.idNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ciudad:</span>
              <span className="font-medium">{studentData.personalData.city}</span>
            </div>
          </div>
        </div>

        {/* Medical Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Médicos</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Tipo de sangre:</span>
              <span className="font-medium">{studentData.medicalData.bloodType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Alergias:</span>
              <span className="font-medium">{studentData.medicalData.allergies}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Contacto emergencia:</span>
              <span className="font-medium">{studentData.medicalData.emergencyContact}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Teléfono emergencia:</span>
              <span className="font-medium">{studentData.medicalData.emergencyPhone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Médico:</span>
              <span className="font-medium">{studentData.medicalData.doctorName}</span>
            </div>
          </div>
        </div>

        {/* Family Data */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Datos Familiares</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Padre:</span>
              <span className="font-medium">{studentData.familyData.fatherName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ocupación padre:</span>
              <span className="font-medium">{studentData.familyData.fatherOccupation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Madre:</span>
              <span className="font-medium">{studentData.familyData.motherName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ocupación madre:</span>
              <span className="font-medium">{studentData.familyData.motherOccupation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Hermanos:</span>
              <span className="font-medium">{studentData.familyData.siblings}</span>
            </div>
          </div>
        </div>

        {/* Documents Status */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado de Documentos</h3>
          <div className="space-y-3">
            {studentData.documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <span className="text-gray-900">{doc.name}</span>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                    doc.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {doc.status === 'approved' ? 'Aprobado' :
                     doc.status === 'pending' ? 'Pendiente' : 'Rechazado'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(doc.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Historial de Pagos</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Período</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Fecha Pago</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Soporte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {studentData.paymentHistory.map((payment, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-sm text-gray-900">{payment.month}</td>
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">${payment.amount}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {payment.status === 'paid' ? 'Pagado' : 'Pendiente'}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-500">
                    {new Date(payment.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2 text-sm text-blue-600">
                    {payment.support && (
                      <button className="hover:underline">{payment.support}</button>
                    )}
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