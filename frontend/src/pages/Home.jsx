import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRightIcon, StarIcon } from '@heroicons/react/24/solid';

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchFeaturedProjects();
    fetchCategories();
  }, []);

  const fetchFeaturedProjects = async () => {
    try {
      const response = await axios.get('/api/projects?featured=true&limit=6');
      setFeaturedProjects(response.data.projects);
    } catch (error) {
      console.error('Error fetching featured projects:', error);
    }
  };

  const fetchCategories = async () => {
    // Mock categories - you can fetch from API
    setCategories([
      { name: 'Mobile Apps', count: 0, icon: '📱' },
      { name: 'Websites', count: 0, icon: '🌐' },
      { name: 'React Native', count: 0, icon: '⚛️' },
      { name: 'PHP Projects', count: 0, icon: '🐘' },
      { name: 'Java Applications', count: 0, icon: '☕' },
      { name: 'Full Stack', count: 0, icon: '🚀' }
    ]);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Buy & Sell Quality Projects
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover ready-to-use mobile apps, websites, and software projects built with modern technologies.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              to="/projects" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Browse Projects
            </Link>
            <Link 
              to="/login" 
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Sell Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/projects?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow border"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                <p className="text-gray-600">{category.count} projects</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Featured Projects</h2>
            <Link to="/projects" className="flex items-center text-blue-600 font-semibold">
              View All <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <div key={project._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <img 
                  src={project.images?.[0] || '/default-project.jpg'} 
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">
                      ${project.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{project.shortDescription}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <StarIcon className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm">{project.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">{project.type}</span>
                  </div>
                  
                  <Link 
                    to={`/project/${project._id}`}
                    className="block w-full bg-blue-600 text-white text-center py-2 rounded mt-4 hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(Home);