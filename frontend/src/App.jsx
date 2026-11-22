import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import YouTube from './pages/YouTube';
import SVT from './pages/SVT';
import SVTSeries from './pages/SVTSeries';
import Movies from './pages/Movies';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/youtube" element={<YouTube />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/series" element={<Movies />} />
            <Route path="/svt" element={<SVT />} />
            <Route path="/svt/series/:path" element={<SVTSeries />} />
            <Route path="/settings" element={<Home />} />

        </Routes>
    );
}

export default App;