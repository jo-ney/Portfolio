import "./App.css";
import About from "./components/About";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BtnUp from "./components/BtnUp";

const Name = 'Nelson';
const Initial = 'N';

  const config = {
    Name,
    Initial,
    email: "@gmail.com",
    phone: "+91 ",
    subtitle: "Im a Full-stack Developer",
    social: {
      linkedin: "https://www.linkedin.com/",
      instagram:
        "https://www.instagram.com/",
      whatsapp: "https://wa.me/+91",
    },
    baseURL: {
      gitHub: `https://${Name}.github.io`
    }
  };

function App() {
  return (
    <div className="App">
      <Header config={config} />
      <Hero config={config} />
      <About config={config} />
      <Projects config={config} />
      <Resume />
      <Contact config={config} />
      <Footer config={config} />
      <BtnUp />
    </div>
  );
}

export default App;
