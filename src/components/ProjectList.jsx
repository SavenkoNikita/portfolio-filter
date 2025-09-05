const ProjectList = (props) => {
  return (
    <div className="project-list">
      {props.projects.map((project, index) => (
        <img key={index} src={project.img} alt={project.category} className="project-img" />
      ))}
    </div>
  );
};

export default ProjectList;