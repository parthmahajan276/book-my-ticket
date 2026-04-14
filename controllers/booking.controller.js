import bookingService from "../services/booking.services.js"

export const bookSeats = async (req, res) => {
  try {
    const booking = await bookingService(req.body, req.user.id);
    res.status(201).json({
      message: "Booking successful",
      booking
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

export default bookSeats