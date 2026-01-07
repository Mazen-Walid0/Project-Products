import "./App.css";
import DivBtn from "./combonants/DivBtn";
import Header from "./combonants/Header";
import Post from "./combonants/Post";

function App() {
  const posts = [
    {
      id: 1,
      postName: "First Post",
      postBody: "This is the first post body",
    },
    {
      id: 2,
      postName: "Second Post",
      postBody: "This is the second post body",
    },
    {
      id: 3,
      postName: "Third Post",
      postBody: "This is the third post body",
    },
    {
      id: 4,
      postName: "Fourth Post",
      postBody: "This is the fourth post body",
    },
    {
      id: 5,
      postName: "Fifth Post",
      postBody: "This is the fifth post body",
    },
  ];

  return (
    <div className="App">
      <Header />
      <div className="post-btn">
        <div className="posts">
          {posts.map(({ id, postBody, postName }) => (
            <Post key={id} postName={postName} postBody={postBody} />
          ))}
        </div>
        <DivBtn />
      </div>
    </div>
  );
}

export default App;
