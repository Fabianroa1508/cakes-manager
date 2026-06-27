import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import "./MainLayout.css";

const NAV_GROUPS = [
  {
    title: "GENERAL",
    items: [
      { to: "/", label: "Dashboard", icon: "pi pi-chart-bar" },
    ],
  },

  {
    title: "OPERACIONES",
    items: [
      { to: "/ventas", label: "Ventas", icon: "pi pi-shopping-cart" },
      { to: "/compras", label: "Compras", icon: "pi pi-shopping-bag" },
      { to: "/produccion", label: "Producción", icon: "pi pi-cog" },
    ],
  },

  {
    title: "INVENTARIO",
    items: [
      { to: "/inventario", label: "Inventario", icon: "pi pi-box" },
    ],
  },

  {
    title: "COMERCIAL",
    items: [
      {
        to: "/clientes",
        label: "Clientes",
        icon: "pi pi-users",
      },
      {
        to: "/finanzas/cuentas-por-cobrar",
        label: "Cuentas por Cobrar",
        icon: "pi pi-wallet",
      },
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap(g => g.items);

function getPageName(pathname: string): string {
  return (
    ALL_ITEMS.find(i => i.to === pathname)?.label ??
    "Dashboard"
  );
}

function getFormattedDate(): string {
  return new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function MainLayout() {
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const pageName = getPageName(location.pathname);

  return (
    <div
      className={`layout ${
        open ? "sidebar-open" : "sidebar-closed"
      }`}
    >
      <aside className="sidebar">
        <button
          className="sidebar-toggle"
          onClick={() => setOpen(o => !o)}
        >
          <i className="pi pi-bars" />

          {open && (
            <span className="toggle-label">
              Menú
            </span>
          )}
        </button>

        {open && (
          <div className="sidebar-logo-wrap">
            <img
              src={logo}
              alt="CAKes"
            />
          </div>
        )}

        <nav className="sidebar-menu">
          {NAV_GROUPS.map((group, index) => (
            <div
              key={index}
              className="sidebar-group"
            >
              {open && (
                <div className="sidebar-group-title">
                  {group.title}
                </div>
              )}

              {group.items.map(item => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    location.pathname === item.to
                      ? "sidebar-item active"
                      : "sidebar-item"
                  }
                >
                  <i
                    className={`${item.icon} nav-icon`}
                  />

                  {open && (
                    <span className="nav-label">
                      {item.label}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {open && (
          <div className="sidebar-footer">
            <div className="sidebar-footer-title">
              CAK'es Manager
            </div>

            <div className="sidebar-footer-text">
              Versión 1.0
            </div>
          </div>
        )}
      </aside>

      <div className="content">
        <header className="topbar">
          <div className="topbar-left">
            <span className="topbar-breadcrumb">
              CAK'es Manager
            </span>

            <span className="topbar-sep">
              /
            </span>

            <span className="topbar-page">
              {pageName}
            </span>
          </div>

          <div className="topbar-right">
            <span className="topbar-date">
              {getFormattedDate()}
            </span>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}