import React from "react"; 


import Header from "./components/header";
import About from "./components/about";
import Blog from "./components/blog";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <About />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}  
export default App;