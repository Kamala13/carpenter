import { Carpenter } from '@/lib/types';
import { Star, MapPin, Award, MessageCircle } from 'lucide-react';

export default function CarpenterCard({ carpenter }: { carpenter: Carpenter }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
      <div className="flex items-start gap-5">
        <img 
          src={carpenter.avatar} 
          alt={carpenter.name} 
          className="w-20 h-20 rounded-xl object-cover border-2 border-wood-light/20" 
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-navy-deep">{carpenter.name}</h3>
              <p className="text-wood-primary font-medium text-sm">{carpenter.role}</p>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-md">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-yellow-700">{carpenter.rating}</span>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 text-gray-500 text-sm">
            <MapPin className="w-3 h-3" /> {carpenter.location}
            <span className="mx-1">•</span>
            <Award className="w-3 h-3" /> {carpenter.experience}
          </div>
        </div>
      </div>

      <p className="mt-4 text-gray-600 text-sm line-clamp-2">
        {carpenter.bio}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {carpenter.skills.map((skill, i) => (
          <span key={i} className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
            {skill}
          </span>
        ))}
      </div>

      <a 
        href={`https://wa.me/${carpenter.phone}?text=Hi ${carpenter.name}, I found you on WoodConnect and I'm interested in your services.`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 w-full py-3 bg-navy-deep text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-wood-primary transition duration-300"
      >
        <MessageCircle className="w-5 h-5" />
        Contact Professional
      </a>
    </div>
  );
}
