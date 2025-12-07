import HomePage from "./pages/HomePage";
import Header from "./components/header";
import Footer from "./components/footer";
import LoginSignup from "./pages/LogInSignup";
export default function App() {
  return (
    <>
        <Header />
       <HomePage />
        <LoginSignup />
       <Footer />
    </>
  );
}
