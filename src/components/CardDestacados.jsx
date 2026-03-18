import React from 'react'

export const CardDestacados = ({titulo,imagen}) => {
    return (
        <div className="card" style={{ width: "18rem" }}>
            <img className="card-img-top w-100 h-186 object-cover" src={imagen} alt="..." />
            <div className="card-body d-flex justify-content-between">
                <h5 className="card-title">{titulo}</h5>
                <img className='ms-2 ps-2 w-31' src="./star.svg" alt="" />
                <img className='ms-1 ps-1 w-31' src="./star.svg" alt="" />
                <img className='ms-1 ps-1 w-31' src="./star.svg" alt="" />
                <img className='ms-1 ps-1 w-31' src="./star.svg" alt="" />
            </div>
        </div>
    )
}
