import { startTransition } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/use-auth";

function Navigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Yönetim bağlantısı yalnızca giriş yapınca görünür
  const menu = [
    { to: "/", label: "Ana sayfa" },
    { to: "/events", label: "Etkinlikler" },
    ...(user ? [{ to: "/admin", label: "Yönetim" }] : []),
  ];

  function handleLogout() {
    // Yönlendirme ve çıkış aynı geçişte işlenir; böylece korumalı sayfa
    // önce /login'e atmaz, kullanıcı doğrudan ana sayfaya döner.
    startTransition(() => {
      navigate("/", { replace: true });
      logout(); // token silinir, ad kaybolur
    });
  }

  return (
    <nav className="menu" aria-label="Ana gezinme">
      <div className="menu-links">
        {menu.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => isActive || (item.to === "/admin" && pathname.startsWith("/admin")) ? "active" : ""}>{item.label}</NavLink>)}
      </div>
      <div className="menu-account">
        {user ? (
          <>
            <span className="menu-user" aria-label="Giriş yapan kullanıcı">{user.name}</span>
            <button className="menu-logout" type="button" onClick={handleLogout}>Çıkış</button>
          </>
        ) : (
          <>
            <Link to="/login">Giriş</Link>
            <Link className="menu-register" to="/register">Kayıt ol <span aria-hidden="true">↗</span></Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
