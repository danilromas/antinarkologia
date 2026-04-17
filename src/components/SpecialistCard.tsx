import { MapPin } from 'lucide-react';
import { Specialist } from '../types';

interface SpecialistCardProps {
  specialist: Specialist;
  onBook: (specialistId: string) => void;
  detailed?: boolean;
}

export default function SpecialistCard({ specialist, onBook, detailed = false }: SpecialistCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className={`${detailed ? 'md:flex' : ''}`}>
        <div className={`${detailed ? 'md:w-1/3' : ''}`}>
          <img
            src={specialist.imageUrl}
            alt={specialist.name}
            className="w-full h-64 object-cover"
          />
        </div>
        <div className={`p-6 ${detailed ? 'md:w-2/3' : ''}`}>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{specialist.name}</h3>
          <p className="text-blue-600 font-medium mb-1">{specialist.title}</p>
          <div className="flex items-center text-gray-600 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{specialist.location}</span>
          </div>
          <p className="text-gray-700 mb-6">
            {detailed ? specialist.fullBio : specialist.description}
          </p>
          <button
            onClick={() => onBook(specialist.id)}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Записаться к этому специалисту
          </button>
        </div>
      </div>
    </div>
  );
}
