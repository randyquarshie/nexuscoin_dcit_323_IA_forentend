import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Profile from './pages/Profile';
import AddCrypto from './pages/AddCrypto';
import DisclaimerBanner from './components/DisclaimerBanner';

function App() {
  return (
    <BrowserRouter>
      <DisclaimerBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/add-crypto" element={<AddCrypto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

