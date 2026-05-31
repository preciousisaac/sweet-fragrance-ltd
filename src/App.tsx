import { Routes, Route } from 'react-router';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Vehicles from './pages/Vehicles';
import SpareParts from './pages/SpareParts';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/spare-parts" element={<SpareParts />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  );
}
