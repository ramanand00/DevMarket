import React from 'react';
import { useForm } from 'react-hook-form';

const SearchFilters = ({ filters, onFilterChange }) => {
  const { register, watch } = useForm({
    defaultValues: filters
  });

  const formValues = watch();
  React.useEffect(() => {
    onFilterChange(formValues);
  }, [formValues, onFilterChange]);

  const technologies = [
    'React', 'React Native', 'PHP', 'Java', 'JavaScript', 'Python',
    'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'TailwindCSS', 'Vue.js'
  ];

  const categories = [
    'Mobile App', 'Website', 'Web App', 'Desktop', 'Full Stack'
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="font-semibold text-lg mb-4">Filters</h3>
      
      {/* Search */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <input
          {...register('search')}
          type="text"
          placeholder="Search projects..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Technology */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Technology</label>
        <select
          {...register('technology')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Technologies</option>
          {technologies.map(tech => (
            <option key={tech} value={tech}>{tech}</option>
          ))}
        </select>
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
        <select
          {...register('category')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat.toLowerCase().replace(' ', '-')}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
        <select
          {...register('type')}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Types</option>
          <option value="app">App</option>
          <option value="website">Website</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
        <div className="flex space-x-2">
          <input
            {...register('minPrice')}
            type="number"
            placeholder="Min"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            {...register('maxPrice')}
            type="number"
            placeholder="Max"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(SearchFilters);