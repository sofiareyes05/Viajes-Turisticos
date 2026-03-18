import { Banner } from '../components/Banner'
import { CardDestacados } from '../components/CardDestacados'
import { Header } from '../components/Header'



export const Home = () => {
    return (
        <>

            <div style={{ backgroundImage: "url(./fondo.jpeg)" }}>
         

                
                <div className="container">
                    <div className="row p-5">
                        <div className="col-6">
                            <div className="d-flex flex-column justify-content-center h-100 gap-5 text-white">
                                <Banner
                                    titulo="Explora el mundo sin limites"
                                    Descripcion="Descubre playas paradisíacas, ciudades increíbles y aventuras inolvidables alrededor del mundo. Encuentra tu próximo destino y vive experiencias únicas en los lugares más impresionantes del planeta."
                                    experiencias="+120 Destinos"
                                    experi2="+35 Paises"
                                    experi3="+500"
                                    
                                />
                
                            </div>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <div className='d-flex gap-5'>
                                    <CardDestacados
                                    titulo="Santorini"
                                    imagen="./santorini.jpg"
                                    
                                />

                                 <CardDestacados
                                    titulo="Maldivas"
                                    imagen="./maldivas.jpg"
                                    
                                />
                                 <CardDestacados
                                    titulo="Islandia"
                                    imagen="./islandia.jpg"
                                    
                                />
                                <CardDestacados
                                    titulo="Costa Rica"
                                    imagen="./costarica.jpg"
                                    
                                />

                                </div>

                                 <br />
                                <br />
                                <br />
                                <br />


                        </div>

                    </div>

                </div>

            </div>



        </>
    )
}
