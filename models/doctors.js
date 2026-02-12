import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  specialty: {
    type: String,
    required: true,
    trim: true,
    enum: [
      "Cardiología",
      "Pediatría",
      "Dermatología",
      "Neurología",
      "Ortopedia",
      "Medicina General",
      "Ginecología"
    ]
  },
  experienceYears: {
    type: Number,
    required: true,
    min: 0,
    max: 80
  },
  city: {
    type: String,
    required: true,
    trim: true
  }

}, { timestamps: true });

const Doctors = mongoose.model('doctors', doctorSchema);

export default Doctors;



