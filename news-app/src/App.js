
import './App.css';
import Navbar from './Components/Navbar';
import Homepage from './Components/Homepage';
import ResultsPage from './Components/ResultsPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/results/:section/:category" element={<ResultsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
