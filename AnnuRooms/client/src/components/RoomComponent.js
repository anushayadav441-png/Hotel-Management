import React, { useState } from 'react'
import { Carousel, Button, Modal } from 'react-bootstrap'

function Room({ room }) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <div className='row bs'>
            <div className='col-md-4'>
                <Carousel prevLabel='' nextLabel=''>
                    {room.imageurls.map(url => {
                        return <Carousel.Item key={url}>
                            <img
                                className="d-block w-100 smallimg"
                                src={url}
                                alt="Room slide"
                            />
                        </Carousel.Item>
                    })}
                </Carousel>
            </div>
            <div className="col-md-7 ">
                <h1>{room.name}</h1>
                <b>
                    <p>max count: {room.maxcount}</p>
                    <p>phone number: {room.phonenumber}</p>
                    <p>type: {room.type}</p>
                </b>

                <div style={{ float: 'right' }}>
                    <button className="btn btn-primary" onClick={handleShow}>  View Details </button>
                </div>
            </div>



            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>room.name</Modal.Title>
                </Modal.Header>
                <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>


                </Modal.Footer>
            </Modal>

        </div >
    )
}

export default Room