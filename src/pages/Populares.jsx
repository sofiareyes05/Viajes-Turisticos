import { Banner } from "../components/Banner"
import { CardDestacados } from "../components/CardDestacados";

export const Populares = () => {
    return (
        <>
            <div className="imagen" style={{ backgroundImage: "url(./fondo4.jpg)" }}>

                <div className="container">
                    <div className="row p-5">
                        <div className="col-6">
                            <div className="d-flex flex-column justify-content-center h-100 gap-5 text-white">
                                <Banner
                                    titulo="Lo mas visitado"
                                    Descripcion="Los viajes más increíbles comienzan con una buena inspiración. Descubre los destinos más populares, las experiencias mejor calificadas y los lugares que están creando recuerdos inolvidables para viajeros de todo el mundo."
                                    experiencias="+200 Destinos"
                                    experi2="4.8 Rating"
                                    experi3="+12.000 viajeros"

                                />

                            </div>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <div className='d-flex gap-5'>
                                <CardDestacados
                                    titulo="Disney"
                                    imagen="./disney.jpg"

                                />

                                <CardDestacados
                                    titulo="México"
                                    imagen="./mexico.jpg"

                                />
                                <CardDestacados
                                    titulo="Turquia"
                                    imagen="./turquia.jpg"

                                />
                                <CardDestacados
                                    titulo="Grecia"
                                    imagen="./crecia.jpg"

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
