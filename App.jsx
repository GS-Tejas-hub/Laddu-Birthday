import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './Pages/Landing';
import Letter from './Pages/Letter';
import Timeline from './Pages/Timeline';
import Wishes from './Pages/Wishes';
import UnlockPage from './Pages/Unlock';
import Surprise from './Pages/Surprise';
import AudioPlayer from './Components/AudioPlayer';
import './index.css';

function App() {
    return (
        <Router>
            <AudioPlayer />
            <Routes>
                <Route path="/" element={<Navigate to="/landing" replace />} />
                <Route path="/landing" element={<Landing />} />
                <Route path="/letter" element={<Letter />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/wishes" element={<Wishes />} />
                <Route path="/unlock" element={<UnlockPage />} />
                <Route path="/surprise" element={<Surprise />} />
            </Routes>
        </Router>
    );
}

export default App;
