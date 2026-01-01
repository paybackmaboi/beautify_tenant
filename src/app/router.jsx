// React Router configuration
import { createBrowserRouter } from 'react-router-dom';
import ROUTES from './routes';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import TenantDashboardPage from '../pages/TenantDashboardPage';
import LandlordDashboardPage from '../pages/LandlordDashboardPage';
import ApplicationPage from '../pages/ApplicationPage';
import NotFound from '../pages/NotFound';

const router = createBrowserRouter([
  {
    path: ROUTES.LANDING,
    element: <LandingPage />,
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.REGISTER,
    element: <RegisterPage />,
  },
  {
    path: ROUTES.TENANT_DASHBOARD,
    element: <TenantDashboardPage />,
  },
  {
    path: ROUTES.LANDLORD_DASHBOARD,
    element: <LandlordDashboardPage />,
  },
  {
    path: ROUTES.APPLICATION,
    element: <ApplicationPage />,
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFound />,
  },
]);

export default router;
