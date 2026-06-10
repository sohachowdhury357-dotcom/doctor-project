import './App.css';
import { useState } from 'react';

function App() {

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDoctor, setAppointmentDoctor] = useState(null);

   const doctors = [
  {
    name: "Dr. Ahmed",
    specialty: "Cardiologist",
    experience: "10 Years",
    fee: "1000 TK",
    degree: "MBBS, MD",
    university: "Dhaka Medical College",
    patients: "500+",
    success: "480+",
    award: "Best Cardiologist 2022",
  },

  {
    name: "Dr. Sara",
    specialty: "Dentist",
    experience: "5 Years",
    fee: "800 TK",
    degree: "BDS, MDS",
    university: "Bangladesh Dental College",
    patients: "300+",
    success: "290+",
    award: "Excellence in Dental Care 2023",
  },

  {
    name: "Dr. Hasan",
    specialty: "Neurologist",
    experience: "12 Years",
    fee: "1500 TK",
    degree: "MBBS, FCPS",
    university: "Sir Salimullah Medical College",
    patients: "700+",
    success: "680+",
    award: "Neurology Research Award 2021",
  },

  {
    name: "Dr. Nabila",
    specialty: "Gynecologist",
    experience: "8 Years",
    fee: "1200 TK",
    degree: "MBBS, DGO",
    university: "Mymensingh Medical College",
    patients: "450+",
    success: "430+",
    award: "Women's Health Excellence Award",
  },

  {
    name: "Dr. Rahman",
    specialty: "Orthopedic Specialist",
    experience: "15 Years",
    fee: "1800 TK",
    degree: "MBBS, MS",
    university: "Rajshahi Medical College",
    patients: "900+",
    success: "870+",
    award: "Orthopedic Excellence Award 2020",
  },

  {
    name: "Dr. Farhana",
    specialty: "Pediatrician",
    experience: "7 Years",
    fee: "900 TK",
    degree: "MBBS, DCH",
    university: "Chittagong Medical College",
    patients: "350+",
    success: "340+",
    award: "Best Child Care Doctor 2022",
  },

  {
    name: "Dr. Karim",
    specialty: "Dermatologist",
    experience: "9 Years",
    fee: "1100 TK",
    degree: "MBBS, DDV",
    university: "Khulna Medical College",
    patients: "400+",
    success: "385+",
    award: "Best Dermatologist 2021",
  },

  {
    name: "Dr. Sharmeen",
    specialty: "ENT Specialist",
    experience: "11 Years",
    fee: "1300 TK",
    degree: "MBBS, FCPS",
    university: "Sylhet MAG Osmani Medical College",
    patients: "600+",
    success: "580+",
    award: "ENT Specialist Recognition Award",
  },
];

  return (
    <div className="container">
      <h1>Doctor List</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialty</th>
            <th>Experience</th>
            <th>Fee</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {doctors.map((doctor, index) => (
    <tr key={index}>
      <td>{doctor.name}</td>
      <td>{doctor.specialty}</td>
      <td>{doctor.experience}</td>
      <td>{doctor.fee}</td>

      <td>
        <button onClick={() => setSelectedDoctor(doctor)}>
          History
        </button>

        <button onClick={() => setAppointmentDoctor(doctor)}>
  Appointment
</button>
      </td>
    </tr>
  ))}
</tbody>
</table>

{selectedDoctor && (
  <div className="popup">
    <div className="popup-content">

      <h2>{selectedDoctor.name}</h2>

      <p>Specialty: {selectedDoctor.specialty}</p>
      <p>Degree: {selectedDoctor.degree}</p>
      <p>University: {selectedDoctor.university}</p>
      <p>Patients: {selectedDoctor.patients}</p>
      <p>Success Cases: {selectedDoctor.success}</p>

      <button onClick={() => setSelectedDoctor(null)}>
        
        Close
      </button>

       </div>
  </div>
)}

{appointmentDoctor && (
  <div className="popup">
    <div className="popup-content">

      <h2>Appointment Form</h2>

      <h3>{appointmentDoctor.name}</h3>

      <input
        type="text"
        placeholder="Full Name"
      />

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="text"
        placeholder="Phone Number"
      />

      <input
        type="date"
      />

      <select>
        <option>09:00 AM</option>
        <option>10:00 AM</option>
        <option>11:00 AM</option>
        <option>12:00 PM</option>
      </select>

      <textarea
        placeholder="Describe your problem"
      ></textarea>

      <button
        onClick={() =>
          alert(
            "Appointment Confirmed!\n\nDoctor: " +
            appointmentDoctor.name
          )
        }
      >
        Submit
      </button>

      <button
        onClick={() => setAppointmentDoctor(null)}
      >
        Close
      </button>

    </div>
  </div>
)}
</div>
);
}

export default App;