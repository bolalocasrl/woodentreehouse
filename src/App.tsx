import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import PrivacyPolicy from "@/pages/privacy-policy";
import Shop from "@/pages/shop";
import Galleria from "@/pages/galleria";
import GalleriaArea from "@/pages/galleria-area";
import SecretSanta from "@/pages/secret-santa";
import Preordine from "@/pages/preordine";
import SecretSantaAdmin from "@/pages/secret-santa-admin";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/shop" component={Shop} />
      <Route path="/galleria" component={Galleria} />
      <Route path="/galleria/:area" component={GalleriaArea} />
      <Route path="/galleria/:area/:progetto" component={GalleriaArea} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/propostapreordine" component={Preordine} />
      <Route path="/secretsanta" component={SecretSanta} />
      <Route path="/secretsanta/admin" component={SecretSantaAdmin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
