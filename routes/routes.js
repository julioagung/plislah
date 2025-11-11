
import HomePage from '../pages/home-page.js';
import LoginPage from '../pages/login-page.js';
import RegisterPage from '../pages/register-page.js';
import DetailPage from '../pages/detail-page.js';
import TermsPage from '../pages/terms-page.js';
import AddStoryPage from '../pages/add-story-page.js';
import NotificationsPage from '../pages/notifications-page.js';
import AboutPage from '../pages/about-page.js'

const routes = {
  '/': HomePage,
  '/login': LoginPage,
  '/register': RegisterPage,
  '/terms': TermsPage,
  '/add-story': AddStoryPage,
  '/notifications': NotificationsPage,
  '/about': AboutPage,
};

export default routes;
