import Header from './components/Header';
import Objective from './components/Objective';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <Header />
        <main className="space-y-6">
          <Objective />
          <Education />
          <Experience />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;