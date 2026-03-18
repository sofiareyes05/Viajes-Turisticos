
import { Link } from 'react-router-dom'

export const Header = () => {
    return (
            <nav className="navbar navbar-expand-lg  ">
                <div className="container-fluid ">
                    {/* <a className="navbar-brand text-white" href="#"> <h2>🏜️Travel Explorer</h2></a> */}
                    <Link className="navbar-brand text-white" to= "/">🏜️Travel Explorer</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse " id="navbarSupportedContent">
                        <ul className="navbar-nav text-white me-auto mb-2 mb-lg-0 ">
                            <li className="nav-item ">
                                <a className="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item ">
                                 <Link  className="nav-link text-black" to="/ destino"> Destino</Link>
                            </li>
                            <li className="nav-item ">
                                <Link  className="nav-link" to="/ experiencias"> Experiencias</Link>
                                
                          </li>
                              <li className="nav-item ">
                                <a className="nav-link" href="#">Populares</a>
                                 <Link  className="nav-link" to="/ Populares"> Populares</Link>
                            </li>
                        </ul>
                        <form className="d-flex" role="search">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Iniciar sesión" />
                            <button className="btn btn-outline-info" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>
    )
}



