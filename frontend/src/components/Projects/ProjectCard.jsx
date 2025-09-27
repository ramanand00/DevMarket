import React from 'react';
import { Link } from 'react-router-dom';
import { StarIcon } from '@heroicons/react/24/solid';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/project/${project._id}`}>
        <img 
          src={project.images[0]} 
          alt={project.title}
          className="w-full h-48 object-cover"
        />
      </Link>
      
      <div className="p-4">
        <Link to={`/project/${project._id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 transition">{project.title}</h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.shortDescription}</p>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span key={index} className="bg-gray-100 px-2 py-1 rounded text-xs">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs text-gray-500">+{project.technologies.length - 3} more</span>
          )}
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <StarIcon className="w-4 h-4 text-yellow-400 mr-1" />
            <span className="text-sm font-medium">{project.rating}</span>
            <span className="text-xs text-gray-500 ml-1">({project.salesCount})</span>
          </div>
          
          <div className="text-right">
            <span className="text-lg font-bold text-blue-600">${project.price}</span>
            <div className="text-xs text-gray-500 capitalize">{project.type}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProjectCard);