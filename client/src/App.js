import './App.css';
import Home from './views/Home';
import Messages from './views/Messages';
import { BrowserRouter, Routes, Route} from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id/messages" element={<Messages />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
