
import BlogSection from "./components/blog";
import FeaturesSection from "./components/feature";
import FeaturedProjects from "./components/featured-projects";
import UseRef from "./components/useref";
import ArrayObjectCard from "./components/arrayobject";
import UseStateExample from "./UseStateExample";
import UseEffectComp from "./components/hometask";
import "./style.css";

function App() {
  return (
    <div className="app-container">
      <FeaturesSection />
      <BlogSection />
      <FeaturedProjects />
      <ArrayObjectCard />
      <UseEffectComp />
      <UseRef />
      <UseStateExample />
    </div>
  );
}

export default App;
