/**
 * App.jsx — Dashboard shell
 *
 * This component is ONLY rendered when the user is authenticated
 * (ProtectedRoute in main.jsx handles the auth check).
 *
 * It renders the Dashboard layout, which includes the Sidenav,
 * Navbar, and nested page routes defined in routesConfig.
 *
 * NOTE: Auth pages (login, forgot, verification) are handled
 * separately in main.jsx and never reach this component.
 */
import { Dashboard } from "@/layouts";

function App() {
  return <Dashboard />;
}

export default App;
