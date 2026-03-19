import React from 'react';
import NavBar from './Components/NavBar';
import './App.css';

function App() {
  return (
    <div>
      <NavBar />
      <section id="home" style={{ padding: '50px 20px', textAlign: 'center' }}>
        <h1>Hello, I'm VANDANA RAJU MEDIDA</h1>
        <p>Frontend Developer</p>
      </section>
      <section id="about" style={{ padding: '50px 20px' }}>
        <h2>About Me</h2>
        <p>
          I am a passionate web developer skilled in React, JavaScript, HTML, CSS, SQL, and Git. I love creating modern web applications that are both beautiful and functional.
        </p>
      </section>
      <section id="skills" style={{ padding: '50px 20px' }}>
        <h2>Skills</h2>
        <ul style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>SQL</li>
          <li>Git</li>
        </ul>
      </section>
      <section id="projects" style={{ padding: '50px 20px' }}>
        <h2>Projects</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ border: '1px solid #ccc', padding: '10px', width: '250px' }}>
            <h3>Portfolio Website</h3>
            <p>React, CSS</p>
            <a href="https://github.com/yourusername/portfolio" target="_blank">GitHub</a>
          </div>
          <div style={{ border: '1px solid #ccc', padding: '10px', width: '250px' }}>
            <h3>Todo App</h3>
            <p>JavaScript, CSS</p>
            <a href="https://github.com/yourusername/todo-app" target="_blank">GitHub</a>
          </div>
        </div>
      </section>
      <section id="contact" style={{ padding: '50px 20px' }}>
        <h2>Contact</h2>
        <p>Email: vandanraju6@gmail.com</p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/vandan raju medida" target="_blank">linkedin.com/in/yourprofile</a></p>
        <p>GitHub: <a href="https://github.com/vandanraju6-lang" target="_blank">github.com/yourusername</a></p>
      </section>
    </div>
  );
}

export default App;