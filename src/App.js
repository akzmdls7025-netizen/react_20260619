import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Subpage from './Veiws/Subpage';
import Subpage2 from './Veiws/Subpage2';
import Homeview from './Veiws/Homeview';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element ={<Homeview/>} />
        <Route path='/Subpage' element ={<Subpage/>} />
        <Route path='/Subpage2' element ={<Subpage2/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
