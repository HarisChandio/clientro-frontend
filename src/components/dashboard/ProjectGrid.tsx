import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { Badge } from '../common/Button';

interface Project {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  iconColor: string;
  status: 'On Track' | 'At Risk' | 'In Progress';
  progress: number;
  client: {
    name: string;
    avatar: string;
  };
  dueDate: string;
  budget: string;
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, className = '' }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Track': return 'green';
      case 'At Risk': return 'orange';
      case 'In Progress': return 'blue';
      default: return 'blue';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return 'bg-blue-500';
    if (progress >= 50) return 'bg-green-500';
    if (progress >= 25) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className={`bg-navy-700 rounded-lg p-6 hover:bg-navy-650 transition-colors ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${project.iconColor} bg-opacity-20 rounded-lg flex items-center justify-center`}>
          <FontAwesomeIcon
            icon={project.icon}
            className={`${project.iconColor.replace('bg-', 'text-')} text-xl`}
          />
        </div>
        <div className="flex items-center space-x-2">
          <span className={`w-3 h-3 ${getStatusColor(project.status) === 'green' ? 'bg-green-500' : getStatusColor(project.status) === 'orange' ? 'bg-orange-500' : 'bg-blue-500'} rounded-full`}></span>
          <Badge color={getStatusColor(project.status)} text={project.status} />
        </div>
      </div>

      <h4 className="text-white font-semibold text-lg mb-2">{project.title}</h4>
      <p className="text-navy-300 text-sm mb-4">{project.description}</p>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-navy-300 text-sm">Progress</span>
          <span className="text-white text-sm font-medium">{project.progress}%</span>
        </div>
        <div className="w-full bg-navy-600 rounded-full h-2">
          <div
            className={`${getProgressColor(project.progress)} h-2 rounded-full`}
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2">
          <img
            src={project.client.avatar}
            alt={project.client.name}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-navy-300">{project.client.name}</span>
        </div>
        <div className="text-navy-300">Due {project.dueDate}</div>
      </div>

      <div className="mt-4 pt-4 border-t border-navy-600">
        <div className="flex items-center justify-between">
          <span className="text-navy-300 text-sm">Budget</span>
          <span className="text-white font-medium">{project.budget}</span>
        </div>
      </div>
    </div>
  );
};

interface ProjectGridProps {
  projects: Project[];
  className?: string;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, className = '' }) => {
  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Active Projects Portfolio</h3>
            <p className="text-navy-300 text-sm">Detailed overview of all ongoing projects and their current status</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-navy-700 text-navy-300 rounded-lg hover:bg-navy-600 transition-colors">
              <FontAwesomeIcon icon="filter" className="mr-2" />Filter
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FontAwesomeIcon icon="plus" className="mr-2" />New Project
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export { ProjectCard, ProjectGrid };