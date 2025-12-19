import React from 'react';

const ProjectHeader = ({ projectDetails }) => {
  return (
    <div className="project-header">
      <h1>{projectDetails.registerCode}</h1>
      <div className="project-details-grid">
        <div className="project-detail-item">
          <span className="label">Project:</span>
          <span className="value">{projectDetails.projectCode}</span>
          <span className="value-sub">{projectDetails.projectNumber}</span>
        </div>
        <div className="project-detail-item">
          <span className="label">Contractor:</span>
          <span className="value">{projectDetails.contractor}</span>
        </div>
        <div className="project-detail-item">
          <span className="label">Contract Date:</span>
          <span className="value">{projectDetails.contractDate}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;
