import { Link } from 'react-router-dom'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import Card from './ui/Card'

function ProjectCard({ project }) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-200">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        {project.is_featured && (
          <span className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {project.short_description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech_stack_list?.slice(0, 4).map((tech, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
          {project.tech_stack_list?.length > 4 && (
            <span className="text-gray-500 text-xs py-1">
              +{project.tech_stack_list.length - 4} more
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex justify-between items-center">
          <Link
            to={`/projects/${project.slug}`}
            className="text-primary-600 font-medium hover:underline"
          >
            View Details →
          </Link>
          <div className="flex space-x-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-800"
                aria-label="GitHub"
              >
                <FiGithub size={18} />
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-800"
                aria-label="Live Demo"
              >
                <FiExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
