import { Banner } from "../components/Banner"
import { CardDestacados } from "../components/CardDestacados";

export const Destino = () => {
    return (
        <>
            <div className="imagen" style={{ backgroundImage: "url(./fondo2.png)" }}>

                <div className="container">
                    <div className="row p-5">
                        <div className="col-6">
                            <div className="d-flex flex-column justify-content-center h-100 gap-5 text-white">
                                <Banner
                                    titulo="Encuentra tu próxima aventura"
                                    Descripcion="Explora los destinos más populares del mundo, descubre experiencias únicas y encuentra inspiración para tu próximo viaje. Desde playas tropicales hasta ciudades modernas, tenemos todo lo que necesitas para hacer realidad tu próxima aventura."
                                    experiencias="+ 190 Destinos"
                                    experi2="Los paises que desees"
                                    experi3="Experiencias innolvidables"
                                    
                                />

                            </div>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <div className='d-flex gap-5'>
                                <CardDestacados
                                    titulo="Kioto
                                    Japón"
                                    imagen="./tokio1.jpg"

                                />

                                <CardDestacados
                                    titulo="Paris 
                                    Francia"
                                    imagen="./paris.jpg"

                                />
                                <CardDestacados
                                    titulo="Roma
                                    Italia"
                                    imagen="./roma.jpg"

                                />
                                <CardDestacados
                                    titulo="New York"
                                    imagen="./newyork.jpg"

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
