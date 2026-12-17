import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Funzionalita from "@/pages/funzionalita";
import Malattie from "@/pages/malattie";
import Soluzioni from "@/pages/soluzioni";
import { BlogArrival } from "@/components/BlogArrival";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import { MotionConfig } from "framer-motion";

const queryClient = new QueryClient();

function Router() {
  const { lang } = useLanguage();
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/funzionalita" component={Funzionalita} />
        <Route path="/malattie" component={Malattie} />
        <Route path="/soluzioni" component={Soluzioni} />
        <Route component={NotFound} />
      </Switch>
      <BlogArrival lang={lang} />
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "") || ""}>
            <Router />
          </WouterRouter>
          <Toaster />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
    </MotionConfig>
  );
}

export default App;
