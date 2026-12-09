import "./App.css";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Navigation from "./components/layout/Navigation";
import Footer from "./components/layout/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import AdminPage from "./pages/AdminPage";
import AddEventPage from "./pages/AddEventPage";
import EditEventPage from "./pages/EditEventPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";

function PageLayout() {
  const { pathname } = useLocation();
  const pageInfo = getPageInfo(pathname);

  useEffect(() => {
    document.title = `${pageInfo.title} | Kampüs Etkinlikleri`;
  }, [pageInfo.title]);

  return (
    <>
      <Header title={pageInfo.title} text={pageInfo.text} />
      <Navigation />
      <main className={pathname === "/" ? "page-wrap page-home" : "page-wrap"}>
        {/* Vizedeki adresler aynen kalır; yönetim, ekleme, düzenleme giriş ister */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          <Route path="/admin/new" element={<ProtectedRoute><AddEventPage /></ProtectedRoute>} />
          <Route path="/admin/:eventId/edit" element={<ProtectedRoute><EditEventPage /></ProtectedRoute>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function getPageInfo(pathname: string) {
  if (pathname === "/") return { title: "Kampüs hayatına karış.", text: "Atölyeler, söyleşiler ve yeni fikirler. Bu hafta kampüste neler var?" };
  if (pathname === "/events") return { title: "Etkinlik takvimi", text: "Kampüsteki etkinlikleri keşfet." };
  if (pathname.startsWith("/events/")) return { title: "Etkinlik detayları", text: "Tarih, yer ve katılım bilgileri." };
  if (pathname === "/admin") return { title: "Etkinlik yönetimi", text: "Kampüs takvimindeki etkinlikleri düzenle." };
  if (pathname === "/admin/new") return { title: "Yeni etkinlik", text: "Takvime yeni bir buluşma ekle." };
  if (pathname.includes("/edit")) return { title: "Etkinliği güncelle", text: "Etkinlik bilgilerini düzenle." };
  if (pathname === "/login") return { title: "Tekrar hoş geldin", text: "Kampüs etkinliklerine giriş yap." };
  if (pathname === "/register") return { title: "Aramıza katıl", text: "Kampüs etkinlikleri için hesabını oluştur." };
  if (pathname === "/forgot-password") return { title: "Şifreni yenile", text: "E-posta adresinle yenileme bağlantısı iste." };
  return { title: "Sayfa bulunamadı", text: "Aradığın adres burada yok." };
}

function App() {
  return <BrowserRouter><PageLayout /></BrowserRouter>;
}

export default App;
