import React from 'react'

export const Banner = ({titulo, Descripcion, experiencias,experi2,experi3}) => {
    return (
        <div>
            <div>
                <h1>{titulo}</h1>
                <br />
                <h4 className="fw-light">{Descripcion}</h4>

            </div>
            <br />
            <div className="container text-center">
                <div className="row align-items-start d-flex gap-5">
                    <div className="col border rounded-2 p-2 "> <h5>{experiencias}   </h5>
                    </div>
                    <div className="col border rounded-2 p-2 ">
                    <h5>{experi2}   </h5>
                    </div>
                    <div className="col border rounded-2 p-2 ">
                    <h5>{experi3}   </h5>
                    </div>
                </div>
            </div>
            <br />
            <div className="d-grid d-flex gap-5 ">
                <button className="btn  btn-warning px-5" type="button">Explorar destinos</button>
                <button className="btn  bg-info px-5" type="button">Ver experiencias</button>
            </div>

        </div>
    )
}
