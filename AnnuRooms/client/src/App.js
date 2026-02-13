import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Homescreen from './screens/Homescreen';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/home" element={<Homescreen />} />
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/register" element={<h1>Register Screen</h1>} />
          <Route path="/login" element={<h1>Login Screen</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
