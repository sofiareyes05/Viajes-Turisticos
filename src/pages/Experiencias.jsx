import { Banner } from "../components/Banner"
import { CardDestacados } from "../components/CardDestacados";

export const Experiencias = () => {
    return (
        <>
            <div className="imagen" style={{ backgroundImage: "url(./fondo3.jpg)" }}>

                <div className="container">
                    <div className="row p-5">
                        <div className="col-6">
                            <div className="d-flex flex-column justify-content-center h-100 gap-5 text-white">
                                <Banner
                                    titulo="Tú próxima experiencia comienza"
                                    Descripcion="Convierte tu viaje en una historia inolvidable con experiencias auténticas. Descubre actividades emocionantes, conoce nuevas culturas y crea recuerdos que durarán toda la vida."
                                    experiencias="+ 500 actividades"
                                    experi2="+ 80 guias expertos"
                                    experi3="+10,000 viajeros felices"

                                />

                            </div>
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col'>
                            <div className='d-flex gap-5'>
                                <CardDestacados
                                    titulo="Universal"
                                    imagen="./amigos.jpg"

                                />

                                <CardDestacados
                                    titulo="Perú "
                                    imagen="./machupichu.jpg"

                                />
                                <CardDestacados
                                    titulo="China"
                                    imagen="./china.jpg"

                                />
                                <CardDestacados
                                    titulo="Cancún"
                                    imagen="./cancun.jpg"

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
