import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Room from '../components/RoomComponent'

function Homescreen() {

    const [rooms, setRooms] = useState([])
    const [loading, setloading] = useState(true)
    const [error, seterror] = useState(false)

    useEffect(() => {

        const fetchData = async () => {
            try {
                const data = (await axios.get('/api/rooms/getallrooms')).data
                console.log("Rooms data received:", data)
                setRooms(data)
                setloading(false)

            } catch (error) {
                console.error("Homescreen fetch error:", error)
                seterror(true)
                setloading(false)
            }
        }

        fetchData()
    }, [])

    return (
        <div className='container'>
            <div className='row justify-content-center mt-5'>

                {loading ? (
                    <h1>Loading...</h1>
                ) : error ? (
                    <h1>Error...</h1>

                ) : (
                    rooms.map(room => {
                        return (
                            <div className="col-md-9 mt-2" key={room._id}>
                                <Room room={room} />
                            </div>
                        )
                    })
                )}

            </div>
        </div>
    )
}

export default Homescreen