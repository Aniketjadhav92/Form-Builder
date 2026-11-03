import { useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/theme";
import AppRoutes from "@/routes/AppRoutes";
import SeoHead from "@/components/common/SeoHead";
import GoogleAnalytics from "@/components/common/GoogleAnalytics";


const routeMetadata = [
  ["/", "No-code form builder", "Build beautiful no-code forms and collect responses with LoyaNox."],
  ["/templates", "Form templates", "Start faster with professional, customizable form templates."],
  ["/pricing", "Pricing", "Explore LoyaNox plans for individuals, creators, and teams."],
  ["/login", "Sign in", "Sign in to your LoyaNox workspace."],
  ["/register", "Create an account", "Create your free LoyaNox account and start building forms."],
  ["/privacy", "Privacy policy", "Learn how LoyaNox handles account, form response, and analytics data."],
  ["/thank-you", "Response received", "Your form response was successfully submitted."],
];

function RouteMetadata() {
  const { pathname } = useLocation();
  const metadata = routeMetadata.find(([path]) => path === pathname) ||
    (pathname.startsWith("/f/") ? ["/f", "Public form", "Complete this LoyaNox form and submit your response."] : ["", "LoyaNox", "Build beautiful no-code forms with LoyaNox."]);
  return <SeoHead title={metadata[1]} description={metadata[2]} path={pathname} />;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider forcedTheme="light">
      <BrowserRouter>
        <ScrollToTop />
        <RouteMetadata />
        <GoogleAnalytics />
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
