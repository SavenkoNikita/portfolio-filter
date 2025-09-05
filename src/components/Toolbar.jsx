const Toolbar = (props) => {
  return (
    <div className="toolbar">
      {props.filters.map((filter) => {
        let className = 'toolbar-btn';
        if (filter === props.selected) {
          className += ' selected';
        }
        return (
          <button
            key={filter}
            className={className}
            onClick={() => props.onSelectFilter(filter)}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
};

export default Toolbar;