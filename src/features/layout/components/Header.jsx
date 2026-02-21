import React from 'react'
import { NavLink } from 'react-router-dom'

export const Header = () => {
    return (
        <nav className="navbar navbar-dark bg-dark px-4">
            <div className="container-fluid">

                <span className="navbar-brand mb-0 h1">
                    Carrito de Compras
                </span>

                {/* enlaces con Navlink */}
                <div className="d-flex gap-3">
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-link text-warning" : "nav-link text-white"
                    }
                    >
                        Inicio
                    </NavLink>

                    <NavLink
                        to="/articulos"
                        className={({ isActive }) =>
                            isActive ? "nav-link text-warning" : "nav-link text-white"
                        }
                    >
                        Artículos
                    </NavLink>

                    <NavLink
                        to="/props"
                        className={({ isActive }) =>
                            isActive ? "nav-link text-warning" : "nav-link text-white"
                        }
                    >
                        Props
                    </NavLink>

                </div>

                <form className="d-flex">
                    <input
                        className="form-control me-2"
                        type="search"
                        placeholder="Buscar producto..."
                    />
                    <button className="btn btn-primary">
                        Buscar
                    </button>
                </form>

            </div>
        </nav>
    )
}