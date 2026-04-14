import Booking from "../models/booking.model.js"

const bookingService=async({bookingId,seats,show,screen},{userId})=>
{
    const existingBooking = await Booking.find({bookingId,show,screen})
    
    const bookedSeats = existingBooking.flatMap(b=>b.seats)

    const isTaken = seats.some(seat=>bookedSeats.includes(seat))
    if(isTaken) throw new Error("the seat is already booked")

    const newBooking=await Booking.create({
        bookingId,
        seats,
        show,
        screen,
        userId
    })

    return newBooking
}    

export default bookingService