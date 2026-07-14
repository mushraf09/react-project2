
import BlogSection from "./components/blog";
import FeaturesSection from "./components/feature";
import FeaturedProjects from "./components/featured-projects";
import UseRef from "./components/useref";
import ArrayObjectCard from "./components/arrayobject";
import UseStateExample from "./UseStateExample";
import UseEffectComp from "./components/hometask";
import Student from "./components/containers/student";
import StudentDetail from "./components/containers/StudentDetail";
import welcomeDashboard from "./components/containers/welcomDashboard";
import counter from "./components/Counter";

import "./style.css";

function App() {
  return (
    <div className="app-container">
      <FeaturesSection />
      <BlogSection />
      <FeaturedProjects />
      <ArrayObjectCard />
      <Student />
      <StudentDetail />
      <welcomeDashboard />
      <UseEffectComp />
      <UseRef />
      <UseStateExample />
      <counter />
    </div>
  );
}

export default App;
