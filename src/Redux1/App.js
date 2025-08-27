/* import Counter from "./features/counter/Counter"; */
import "./App.css";
import Addpost from "./features/posts/Addpost";
import PostsList from "./features/posts/PostsList";

const App = () => {
  return (
    <main className="main">
      {/* <Counter /> */}
      <Addpost />
      <PostsList />
    </main>
  );
};

export default App;
