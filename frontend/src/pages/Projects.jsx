import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProjectCard from '../components/Projects/ProjectCard';
import SearchFilters from '../components/Projects/SearchFilters';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    technology: '',
    category: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    search: ''
  });

  useEffect(() => {
    const category = searchParams.get('category');
    const technology = searchParams.get('technology');
    
    if (category) setFilters(prev => ({ ...prev, category }));
    if (technology) setFilters(prev => ({ ...prev, technology }));
    
    fetchProjects();
  }, [searchParams]);

  const fetchProjects = async (appliedFilters = filters) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      Object.entries(appliedFilters).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });

      const response = await axios.get(`/api/projects?${queryParams}`);
      setProjects(response.data.projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchProjects(newFilters);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Browse Projects</h1>
        <p className="text-gray-600">Find your next project from our curated collection</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <SearchFilters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Projects Grid */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">{projects.length} projects found</p>
            <select className="border rounded-lg px-3 py-2">
              <option>Sort by: Newest</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Rating</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(Projects);