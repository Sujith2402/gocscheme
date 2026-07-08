import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ChatBot from '../chat/ChatBot';
import './Layout.css';

const Layout = () => {
    return (
        <div className="layout">
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>
            <Header />
            <main id="main-content" className="main-content">
                <Outlet />
            </main>
            <Footer />
            <ChatBot />
        </div>
    );
};

export default Layout;
