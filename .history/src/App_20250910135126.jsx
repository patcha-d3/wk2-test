function App() {
  return (
    <div>
      <h1>My blog</h1>
      <BlogEntry title="React is Awesome" summary="" />
      <BlogEntry title="Web Dev Made Easy" summary="" />
      <BlogEntry title="Coding is Fun" summary="Lorem " />
    </div>
  );
}

function BlogEntry(props) {
return (
  <div>
    <h2>{props.title}</h2>
    <p>asdasdsada</p>
  </div>
)
  }
  return (
    <div>
  <div>
    <h2>{props.title}</h2>
    <p>asdasdsada</p>
  </div>
      <button>Read more...</button>
    </div>
  );
}
export default App;
