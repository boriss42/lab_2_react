import Header from './components/Header';
import Objective from './components/Objective';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
    return (
        <div>
            <Header />
            <hr />
            <main>
                <Objective />
                <Education />
                <Experience />
                <Skills />
            </main>
            <hr />
            <Footer />
        </div>
    );
}

export default App;