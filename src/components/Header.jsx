import React from 'react'
import { Link } from 'react-router-dom'

export const Header = () => {
    return (
        <div className="container bg-transparent" >
        <nav className="navbar navbar-expand-lg  ">
            <div className="container ">
                <Link className="navbar-brand text-black" to="/">🏜️Travel Explorer</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse " id="navbarSupportedContent">
                    <ul className="navbar-nav text-white me-auto mb-2 mb-lg-0 ">
                        <li className="nav-item ">
                            <Link className="nav-link text-black" to="/Destino"> Destino</Link>
                        </li>
                        <li className="nav-item ">
                            <Link className="nav-link" to="/Experiencias"> Experiencias</Link>

                        </li>
                        <li className="nav-item ">
                            <Link className="nav-link" to="/Populares"> Populares</Link>
                        </li>
                    </ul>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Iniciar sesión" />
                        <button className="btn btn-outline-info" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>
        </div>
    )
}
