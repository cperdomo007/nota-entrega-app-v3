import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CreateNote from "./pages/CreateNote";
import NoteDetail from "./pages/NoteDetail";
import NotesList from "./pages/NotesList";
import Settings from "./pages/Settings";
import Products from "./pages/Products";
import Clients from "./pages/Clients";
import BudgetsList from "./pages/BudgetsList";
import CreateBudget from "./pages/CreateBudget";
import BudgetDetail from "./pages/BudgetDetail";
import PriceList from "./pages/PriceList";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/notes/new"} component={CreateNote} />
      <Route path={"/budgets/:id/delivery-note"} component={CreateNote} />
      <Route path={"/notes/:id/edit"} component={CreateNote} />
      <Route path={"/notes"} component={NotesList} />
      <Route path={"/notes/:id"} component={NoteDetail} />
      <Route path={"/budgets/new"} component={CreateBudget} />
      <Route path={"/budgets/:id/edit"} component={CreateBudget} />
      <Route path={"/budgets/:id"} component={BudgetDetail} />
      <Route path={"/budgets"} component={BudgetsList} />
      <Route path={"/products"} component={Products} />
      <Route path={"/price-list"} component={PriceList} />
      <Route path={"/clients"} component={Clients} />
      <Route path={"/settings"} component={Settings} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
