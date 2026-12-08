import React, { useState } from 'react';
import { Project } from '../data/projects';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface ProjectMediaProps {
  project: Project;
  className?: string;
  alt?: string;
  objectPosition?: string;
}

export const ProjectMedia: React.FC<ProjectMediaProps> = ({
  project,
  className = '',
  alt,
  objectPosition = 'center center',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError || !project.heroImage) {
    return <ArchitecturalVisual project={project} className={className} />;
  }

  return (
    <img
      src={project.heroImage}
      alt={alt || `${project.name} — ${project.location}`}
      className={className}
      loading="lazy"
      onError={() => setImgError(true)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        display: 'block',
      }}
    />
  );
};
