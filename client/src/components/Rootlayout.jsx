import Header from './common/Header';
import Footer from './common/Footer';
import { Outlet } from 'react-router-dom';

function Rootlayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-fill">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Rootlayout;