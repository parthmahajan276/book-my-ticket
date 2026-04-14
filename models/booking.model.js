import mongoose from "mongoose"

const bookingSchema = new mongoose.Schema({
    seats:{
        type:[Number],
        required:[true,"seat.no is required"],
        validate:{
            validator: arr=>arr.length>0,
            message:"At least one seat required"
        }
    },
    movieName:{
        type:String,
        required:[true,"movie name is required"]
    },
    location:{
        type:String,
        required:[true,"location is required"]
    },
    screen:{
        type:Number,
        required:[true,"screen.no is required"]
    },
    showtimings:{
        type:String,
        required:[true,"show timings are required"]
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true,"userId is required"]
    }
},{timestamps:true})

export default mongoose.model("Booking",bookingSchema)