import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import WaitlistModal from "./components/WaitlistModal";
import { ThemeProvider } from "./contexts/ThemeContext";
import { WaitlistProvider, useWaitlist } from "./contexts/WaitlistContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppInner() {
  const { open, closeWaitlist } = useWaitlist();
  return (
    <>
      <Router />
      <WaitlistModal open={open} onClose={closeWaitlist} />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <WaitlistProvider>
          <TooltipProvider>
            <Toaster />
            <AppInner />
          </TooltipProvider>
        </WaitlistProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
