function BlogEntry(props) {
  const buttonLabel = "Read More about ";
  return (
    <div>
      <h2>{props.title}, Introduce " Yolo Lee " </h2>
      <p>{props.summary}</p>
      <button>{buttonLabel}</button>
    </div>
  );
}

export default BlogEntry;
