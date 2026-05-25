async function updateAvailability() {

    const token = localStorage.getItem("token");

    const availability =
        document.getElementById("availability").value;

    const doctorId =
        localStorage.getItem("userId");

    const response = await fetch(
        `http://localhost:8080/api/doctors/update/${doctorId}?availableTime=${availability}`,
        {
            method: "PUT",

            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    const data = await response.json();

    console.log(data);

    alert("Availability Updated");
}



async function loadDoctorAppointments() {

    const token = localStorage.getItem("token");

    const userId =
        localStorage.getItem("userId");

    // GET DOCTOR DETAILS

    const doctorResponse = await fetch(
        `http://localhost:8080/api/doctors/user/${userId}`,
        {
            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    const doctor =
        await doctorResponse.json();

    console.log(doctor);

    // LOAD APPOINTMENTS

    const response = await fetch(
        `http://localhost:8080/api/appointments/doctor/${doctor.id}`,
        {
            method: "GET",

            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    const data = await response.json();

console.log(data);

alert(JSON.stringify(data));

let html = "";

    data.forEach(a => {

        html += `

            <div class="card">

                <h3>
                    Appointment ID:
                    ${a.id}
                </h3>

                <p>
                    Date:
                    ${a.appointmentDate}
                </p>

                <p>
                    Time:
                    ${a.appointmentTime}
                </p>

                <p>
                    Status:
                    ${a.status}
                </p>

                <button
                    onclick="completeAppointment(${a.id})">

                    Mark Completed

                </button>

            </div>

        `;
    });

    document.getElementById("appointments")
        .innerHTML = html;
}



async function completeAppointment(id) {

    const token = localStorage.getItem("token");

    await fetch(
        `http://localhost:8080/api/doctors/complete/${id}`,
        {
            method: "PUT",

            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    alert("Appointment Completed");

    loadDoctorAppointments();
}