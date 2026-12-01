const GridCell = ({ id, click, over, DisplayElement = { DefaultElement } }) => {
  return (
    <span
      className="grid-cell"
      onClick={() => click(id)}
      onMouseOver={() => over(id)}
    >
      <DefaultElement content={id} />
    </span>
  );
};

const DefaultElement = ({ content = "test" }) => {
  return <>{content}</>;
};

export default GridCell;
