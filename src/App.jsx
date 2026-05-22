import { useState, useEffect } from "react";

function App() {

  // AUTH STATES

  const [isLogin, setIsLogin] = useState(true);

  const [loggedIn, setLoggedIn] = useState(false);

  const [name, setName] = useState("");

  const [password, setPassword] = useState("");

  const [currentUser, setCurrentUser] = useState("");

  // PAGE STATES

  const [activePage, setActivePage] = useState("dashboard");

  // APP STATES

  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const [analysis, setAnalysis] = useState("");

  const [appointments, setAppointments] = useState([]);

  // AUTO LOGIN

  useEffect(() => {

    const user = JSON.parse(
      localStorage.getItem("loggedInUser")
    );

    if(user){

      setLoggedIn(true);

      setCurrentUser(user.name);

    }

  }, []);

  // SYMPTOMS

  const symptomList = [

    "Abdominal Pain",
    "Acidity",
    "Allergy",
    "Anxiety",
    "Back Pain",
    "Body Ache",
    "Breathing Difficulty",
    "Burning Eyes",
    "Chest Pain",
    "Chills",
    "Cold",
    "Constipation",
    "Cough",
    "Dehydration",
    "Depression",
    "Diarrhea",
    "Dizziness",
    "Ear Pain",
    "Eye Irritation",
    "Fatigue",
    "Fever",
    "Hair Fall",
    "Headache",
    "High Blood Pressure",
    "Indigestion",
    "Insomnia",
    "Itching",
    "Joint Pain",
    "Loss of Appetite",
    "Migraine",
    "Muscle Pain",
    "Nausea",
    "Neck Pain",
    "Runny Nose",
    "Shortness of Breath",
    "Skin Rash",
    "Sneezing",
    "Sore Throat",
    "Stress",
    "Sweating",
    "Tooth Pain",
    "Vomiting",
    "Weakness"

  ];

  // DOCTORS

  const doctors = [

    {
      name:"Dr. Aarav Mehta",
      role:"General Physician",
      image:"https://randomuser.me/api/portraits/men/32.jpg"
    },

    {
      name:"Dr. Naomi Chen",
      role:"Dermatologist",
      image:"https://randomuser.me/api/portraits/women/44.jpg"
    },

    {
      name:"Dr. Liam Patel",
      role:"Cardiologist",
      image:"https://randomuser.me/api/portraits/men/45.jpg"
    },

    {
      name:"Dr. Sofia Alvarez",
      role:"Pediatrician",
      image:"https://randomuser.me/api/portraits/women/65.jpg"
    },

    {
      name:"Dr. Ethan Walker",
      role:"Neurologist",
      image:"https://randomuser.me/api/portraits/men/22.jpg"
    },

    {
      name:"Dr. Olivia Brown",
      role:"ENT Specialist",
      image:"https://randomuser.me/api/portraits/women/68.jpg"
    },

    {
      name:"Dr. Noah Wilson",
      role:"Orthopedic",
      image:"https://randomuser.me/api/portraits/men/75.jpg"
    },

    {
      name:"Dr. Emma Taylor",
      role:"Psychiatrist",
      image:"https://randomuser.me/api/portraits/women/33.jpg"
    }

  ];

  // SIGNUP

  const signupUser = () => {

    if(!name || !password){

      alert("Enter username and password");

      return;

    }

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = savedUsers.find(
      (user) => user.name === name
    );

    if(userExists){

      alert("User already exists");

      return;

    }

    const newUser = {
      name,
      password
    };

    savedUsers.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(savedUsers)
    );

    alert("Signup successful ✅");

    setIsLogin(true);

    setName("");

    setPassword("");

  };

  // LOGIN

  const loginUser = () => {

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = savedUsers.find(
      (user) =>
        user.name === name &&
        user.password === password
    );

    if(validUser){

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      setLoggedIn(true);

      setCurrentUser(validUser.name);

    }else{

      alert("Invalid username or password");

    }

  };

  // LOGOUT

  const logoutUser = () => {

    localStorage.removeItem("loggedInUser");

    setLoggedIn(false);

    setCurrentUser("");

    setName("");

    setPassword("");

  };

  // SELECT SYMPTOM

  const selectSymptom = (symptom) => {

    if(selectedSymptoms.includes(symptom)){

      setSelectedSymptoms(
        selectedSymptoms.filter(
          item => item !== symptom
        )
      );

    }else{

      setSelectedSymptoms([
        ...selectedSymptoms,
        symptom
      ]);

    }

  };

  // AI ANALYSIS

  const analyzeSymptoms = () => {

    const symptoms =
      selectedSymptoms.join(" ").toLowerCase();

    // VIRAL FEVER

    if(
      symptoms.includes("fever") &&
      (
        symptoms.includes("cough") ||
        symptoms.includes("cold") ||
        symptoms.includes("sore throat")
      )
    ){

      setAnalysis(`
Possible Disease: Viral Fever / Flu

Severity: Medium

Recommended Doctor:
General Physician

Medicines:
• Paracetamol
• Cetirizine
• Warm Water

Precautions:
• Take proper rest
• Drink warm fluids
• Avoid cold food
      `);

    }

    // DENGUE

    else if(
      symptoms.includes("fever") &&
      symptoms.includes("body ache") &&
      symptoms.includes("joint pain")
    ){

      setAnalysis(`
Possible Disease: Dengue

Severity: High

Recommended Doctor:
General Physician

Warning:
Immediate blood test recommended.
      `);

    }

    // HEART

    else if(
      symptoms.includes("chest pain") ||
      (
        symptoms.includes("shortness of breath") &&
        symptoms.includes("sweating")
      )
    ){

      setAnalysis(`
Possible Disease: Heart Disease

Severity: Critical

Recommended Doctor:
Cardiologist

Warning:
Immediate medical attention required.
      `);

    }

    // MIGRAINE

    else if(
      symptoms.includes("headache") ||
      symptoms.includes("migraine")
    ){

      setAnalysis(`
Possible Disease: Migraine

Severity: Medium

Recommended Doctor:
Neurologist
      `);

    }

    // FOOD POISONING

    else if(
      symptoms.includes("vomiting") &&
      (
        symptoms.includes("nausea") ||
        symptoms.includes("abdominal pain") ||
        symptoms.includes("diarrhea")
      )
    ){

      setAnalysis(`
Possible Disease: Food Poisoning

Severity: Medium

Recommended Doctor:
Gastroenterologist
      `);

    }

    // COLD

    else if(
      symptoms.includes("cold") ||
      symptoms.includes("sneezing") ||
      symptoms.includes("runny nose")
    ){

      setAnalysis(`
Possible Disease: Common Cold

Severity: Low

Recommended Doctor:
ENT Specialist
      `);

    }

    // SKIN

    else if(
      symptoms.includes("skin rash") ||
      symptoms.includes("itching")
    ){

      setAnalysis(`
Possible Disease: Skin Allergy

Severity: Low

Recommended Doctor:
Dermatologist
      `);

    }

    // BP

    else if(
      symptoms.includes("high blood pressure") ||
      (
        symptoms.includes("dizziness") &&
        symptoms.includes("headache")
      )
    ){

      setAnalysis(`
Possible Disease: High Blood Pressure

Severity: Medium

Recommended Doctor:
Cardiologist
      `);

    }

    // STRESS

    else if(
      symptoms.includes("stress") ||
      symptoms.includes("anxiety") ||
      symptoms.includes("depression")
    ){

      setAnalysis(`
Possible Condition: Anxiety / Stress Disorder

Severity: Medium

Recommended Doctor:
Psychiatrist
      `);

    }

    // DEFAULT

    else{

      setAnalysis(`
No exact disease prediction found.

Please consult a doctor.
      `);

    }

  };

  // BOOK APPOINTMENT

  const bookAppointment = (doctor) => {

    const newAppointment = {

      doctor,
      date: new Date().toLocaleString()

    };

    setAppointments([
      ...appointments,
      newAppointment
    ]);

    alert(`Appointment booked with ${doctor} ✅`);

  };

  // LOGIN PAGE

  if(!loggedIn){

    return(

      <div className="min-h-screen bg-[#F4F7F2] flex items-center justify-center">

        <div className="bg-white p-10 rounded-[35px] w-[420px] shadow-lg">

          <h1 className="text-5xl font-bold text-center text-[#5C744C]">
            SageHealth
          </h1>

          <p className="text-center text-gray-500 mt-4">

            {isLogin
              ? "Login to continue"
              : "Create new account"}

          </p>

          <input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="w-full mt-8 border border-gray-300 p-4 rounded-2xl outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full mt-5 border border-gray-300 p-4 rounded-2xl outline-none"
          />

          {isLogin ? (

            <button
              onClick={loginUser}
              className="w-full mt-8 bg-[#5C744C] text-white py-4 rounded-2xl"
            >
              Login
            </button>

          ) : (

            <button
              onClick={signupUser}
              className="w-full mt-8 bg-[#5C744C] text-white py-4 rounded-2xl"
            >
              Sign Up
            </button>

          )}

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="mt-6 text-[#5C744C] w-full"
          >

            {isLogin
              ? "Create new account"
              : "Already have an account?"}

          </button>

        </div>

      </div>

    );

  }

  // MAIN APP

  return (

    <div className="min-h-screen bg-[#F5F7F2]">

      {/* NAVBAR */}

      <div className="bg-white border-b border-gray-200 px-10 py-5 flex justify-between items-center">

        <h1 className="text-4xl font-bold text-[#5C744C]">
          SageHealth
        </h1>

        <div className="flex gap-10">

          <button onClick={()=>setActivePage("dashboard")}>
            Dashboard
          </button>

          <button onClick={()=>setActivePage("symptom")}>
            Symptom Check
          </button>

          <button onClick={()=>setActivePage("doctors")}>
            Doctors
          </button>

          <button onClick={()=>setActivePage("appointments")}>
            Appointments
          </button>

        </div>

        <div className="flex items-center gap-5">

          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">

            {currentUser.charAt(0).toUpperCase()}

          </div>

          <h2 className="font-semibold">
            {currentUser}
          </h2>

          <button
            onClick={logoutUser}
            className="border border-gray-300 px-6 py-3 rounded-full"
          >
            Logout
          </button>

        </div>

      </div>

      {/* DASHBOARD */}

      {activePage === "dashboard" && (

        <div className="p-10">

          <h1 className="text-6xl font-bold">
            Hello, {currentUser} 👋
          </h1>

          <p className="text-gray-500 mt-4 text-xl">
            Welcome back to your healthcare dashboard.
          </p>

          <div className="grid grid-cols-3 gap-8 mt-12">

            <div className="bg-white p-10 rounded-[35px]">

              <h1 className="text-5xl font-bold text-[#5C744C]">
                {selectedSymptoms.length}
              </h1>

              <p className="text-gray-500 mt-3">
                Symptoms Selected
              </p>

            </div>

            <div className="bg-white p-10 rounded-[35px]">

              <h1 className="text-5xl font-bold text-[#5C744C]">
                {doctors.length}
              </h1>

              <p className="text-gray-500 mt-3">
                Doctors Available
              </p>

            </div>

            <div className="bg-white p-10 rounded-[35px]">

              <h1 className="text-5xl font-bold text-[#5C744C]">
                {appointments.length}
              </h1>

              <p className="text-gray-500 mt-3">
                Appointments
              </p>

            </div>

          </div>

        </div>

      )}

      {/* SYMPTOM PAGE */}

      {activePage === "symptom" && (

        <div className="p-10">

          <div className="bg-white rounded-[35px] p-10">

            <h1 className="text-4xl font-bold">
              Select Symptoms
            </h1>

            <div className="flex flex-wrap gap-4 mt-10">

              {symptomList.map((symptom,index)=>(

                <button
                  key={index}
                  onClick={()=>selectSymptom(symptom)}
                  className={`px-6 py-3 rounded-full border
                  ${
                    selectedSymptoms.includes(symptom)
                    ? "bg-[#5C744C] text-white border-[#5C744C]"
                    : "bg-white border-gray-300"
                  }`}
                >
                  {symptom}
                </button>

              ))}

            </div>

            <button
              onClick={analyzeSymptoms}
              className="mt-10 bg-[#5C744C] text-white px-10 py-4 rounded-2xl"
            >
              Analyze Symptoms
            </button>

            {analysis && (

              <div className="mt-10 bg-[#F5F7F2] p-8 rounded-2xl whitespace-pre-line">

                {analysis}

              </div>

            )}

          </div>

        </div>

      )}

      {/* DOCTORS */}

      {activePage === "doctors" && (

        <div className="p-10">

          <h1 className="text-5xl font-bold">
            Recommended Doctors
          </h1>

          <div className="grid grid-cols-2 gap-8 mt-10">

            {doctors.map((doctor,index)=>(

              <div
                key={index}
                className="bg-white p-8 rounded-[35px] flex justify-between items-center"
              >

                <div className="flex items-center gap-5">

                  <img
                    src={doctor.image}
                    alt=""
                    className="w-24 h-24 rounded-2xl object-cover"
                  />

                  <div>

                    <h1 className="text-2xl font-bold">
                      {doctor.name}
                    </h1>

                    <p className="text-gray-500 mt-2">
                      {doctor.role}
                    </p>

                  </div>

                </div>

                <button
                  onClick={()=>bookAppointment(doctor.name)}
                  className="bg-[#5C744C] text-white px-8 py-4 rounded-full"
                >
                  Book
                </button>

              </div>

            ))}

          </div>

        </div>

      )}

      {/* APPOINTMENTS */}

      {activePage === "appointments" && (

        <div className="p-10">

          <h1 className="text-5xl font-bold">
            Appointments
          </h1>

          {appointments.length > 0 ? (

            <div className="space-y-5 mt-10">

              {appointments.map((item,index)=>(

                <div
                  key={index}
                  className="bg-white p-8 rounded-[30px]"
                >

                  <h1 className="text-2xl font-bold">
                    {item.doctor}
                  </h1>

                  <p className="text-gray-500 mt-3">
                    {item.date}
                  </p>

                </div>

              ))}

            </div>

          ) : (

            <p className="mt-10 text-gray-500">
              No appointments booked yet.
            </p>

          )}

        </div>

      )}

    </div>

  );

}

export default App;