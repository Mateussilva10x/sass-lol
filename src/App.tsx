import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import Compare from './pages/Compare';
import League from './pages/League';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="compare" element={<Compare />} />
          <Route path="league" element={<League />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
