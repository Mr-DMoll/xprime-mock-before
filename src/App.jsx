import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Movies from './Pages/Movies';
import TvShows from './Pages/TvShows';
import MyXPrime from './Pages/MyXPrime';
import Mood from './Pages/Mood';
import Home from './Pages/Home';
import LoginSignup from './Pages/LoginSignup';
import Settings from './Pages/Settings';

function TitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    switch(location.pathname) {
      case '/movies':
        document.title = 'Movies – xprime.tv';
        break;
      case '/tv-shows':
        document.title = 'TV Shows – xprime.tv';
        break;
      case '/my-xprime':
        document.title = 'My XPrime – xprime.tv';
        break;
      case '/mood':
        document.title = 'Mood – xprime.tv';
        break;
      case '/access':
        document.title = 'Login / Sign Up – xprime.tv';
        break;
      case '/settings':
        document.title = 'Settings – xprime.tv';
        break;
      default:
        document.title = 'xprime.tv';
    }
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <TitleUpdater />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/tv-shows' element={<TvShows />} />
        <Route path='/my-xprime' element={<MyXPrime />} />
        <Route path='/mood' element={<Mood />} />
        <Route path='/access' element={<LoginSignup />} />
        <Route path='/settings' element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

