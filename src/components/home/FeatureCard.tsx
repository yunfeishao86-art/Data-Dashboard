import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface LinkItem {
  text: string;
  href: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string; // Tailwind text color class, e.g., 'text-blue-500'
  iconBgColor: string; // Tailwind bg color class, e.g., 'bg-blue-100'
  links: LinkItem[];
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon: Icon,
  iconColor,
  iconBgColor,
  links,
}) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow h-64 flex flex-col items-center text-center relative">
      <div className={`w-12 h-12 rounded-full ${iconBgColor} flex items-center justify-center mb-4`}>
        <Icon className={`w-6 h-6 ${iconColor}`} />
      </div>
      
      <h3 className="text-lg font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-[240px]">
        {description}
      </p>

      <div className="mt-auto w-full flex justify-end space-x-4 px-4 absolute bottom-6 right-6">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className="text-primary hover:text-blue-700 text-sm font-medium transition-colors"
          >
            {link.text}
          </a>
        ))}
      </div>
    </div>
  );
};

export default FeatureCard;
