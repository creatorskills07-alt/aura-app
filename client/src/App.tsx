import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Landing from "./pages/Landing";
import { useAuth } from "./_core/hooks/useAuth";
import { Loader2 } from "lucide-react";

// Lazy load les pages protégées
import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Analyze = lazy(() => import("./pages/Analyze"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Admin = lazy(() => import("./pages/Admin"));
const Profile = lazy(() => import("./pages/Profile"));
const Auth = lazy(() => import("./pages/Auth"));

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-aura-primary" />
    </div>
  );
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    window.location.href = "/";
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path={"\\"} component={Landing} />
      <Route path={"/auth"} component={Auth} />
      <Route path={"/auth/:action"} component={Auth} />

      {/* Protected routes */}
      <Route path={"/dashboard"}>
        {() => (
          <Suspense fallback={<LoadingSpinner />}>
            <ProtectedRoute component={Dashboard} />
          </Suspense>
        )}
      </Route>
      <Route path={"/analyze"}>
        {() => (
          <Suspense fallback={<LoadingSpinner />}>
            <ProtectedRoute component={Analyze} />
          </Suspense>
        )}
      </Route>
      <Route path={"/checkout"}>
        {() => (
          <Suspense fallback={<LoadingSpinner />}>
            <ProtectedRoute component={Checkout} />
          </Suspense>
        )}
      </Route>
      <Route path={"/profile"}>
        {() => (
          <Suspense fallback={<LoadingSpinner />}>
            <ProtectedRoute component={Profile} />
          </Suspense>
        )}
      </Route>
      <Route path={"/admin"}>
        {() => (
          <Suspense fallback={<LoadingSpinner />}>
            <ProtectedRoute component={Admin} />
          </Suspense>
        )}
      </Route>

      {/* 404 */}
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
