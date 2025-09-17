import BlogEntry from "./BlogEntry.jsx"

function App() {
  return (
    <div>
      <h1>My blog</h1>
      <BlogEntry title="React is Awesome" summary="" />
      <BlogEntry title="Web Dev Made Easy" summary="" />
      <BlogEntry title="Coding is Fun" summary="Lorem" />
    </div>
  );
}

function BlogEntry(props) {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>asdasdsada</p>
    </div>
  );
}
  function BlogEntry {
  return (
    <div>
      <h2>Awesome</h2>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis,
        repudiandae sed ipsum eius minus saepe repellendus, reprehenderit,
        aperiam maiores illum illo libero pariatur quam. Eveniet harum at
        consectetur nam natus.
      </p>
      <button>Read more...</button>
    </div>
  );
}
export default App;
