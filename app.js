let patients = [];
let visits = [];

let editingPatientId = null;
let editingVisitId = null;

function hideAllSections() {
  document.getElementById("registerPatientSection").style.display = "none";
  document.getElementById("patientsSection").style.display = "none";
  document.getElementById("registerVisitSection").style.display = "none";
  document.getElementById("visitsSection").style.display = "none";
}

function showRegisterPatient() {
  hideAllSections();
  document.getElementById("registerPatientSection").style.display = "block";
}

function showPatients() {
  hideAllSections();
  document.getElementById("patientsSection").style.display = "block";
  displayPatients();
}

function showRegisterVisit() {
  hideAllSections();
  patientDropdownList();
  document.getElementById("registerVisitSection").style.display = "block";
}

function showVisits() {
  hideAllSections();
  document.getElementById("visitsSection").style.display = "block";
  displayVisits();
}

function addPatient() {
  let name = document.getElementById("patientName").value;
  let age = document.getElementById("patientAge").value;
  let gender = document.getElementById("patientGender").value;
  let email = document.getElementById("patientEmail").value.trim();

  if (name == "" || age == "" || gender == "" || email == "") {
    alert("Please fill required fields");
    return;
  }

  let emailExists = false;

  for (let i = 0; i < patients.length; i++) {
    if (editingPatientId != null && patients[i].id == editingPatientId) {
      continue;
    }

    if (patients[i].email == email.toLowerCase()) {
      emailExists = true;
    }
  }

  if (emailExists) {
    alert("Email already exists");
    return;
  }

  if (editingPatientId == null) {
    let patient = {
      id: Date.now(),
      name: name,
      age: age,
      gender: gender,
      email: email,
    };

    patients.push(patient);
  } else {
    for (let i = 0; i < patients.length; i++) {
      if (patients[i].id == editingPatientId) {
        patients[i].name = name;
        patients[i].age = age;
        patients[i].gender = gender;
        patients[i].email = email;
      }
    }

    editingPatientId = null;
  }

  clearPatientForm();
  displayPatients();
}

function displayPatients() {
  let table = document.getElementById("patientsTable");
  table.innerHTML = "";

  let searchBox = document.getElementById("searchPatient");
  let searchText = "";

  if (searchBox) {
    searchText = searchBox.value.toLowerCase().trim();
  }

  for (let i = 0; i < patients.length; i++) {
    let patient = patients[i];

    let text = (patient.name + " " + (patient.email || "")).toLowerCase();

    if (searchText && text.indexOf(searchText) == -1) {
      continue;
    }

    let row = "<tr>";

    row += "<td>" + patient.name + "</td>";
    row += "<td>" + patient.age + "</td>";
    row += "<td>" + patient.gender + "</td>";
    row += "<td>" + (patient.email || "") + "</td>";

    row += "<td>";
    row += "<button onclick='editPatient(" + patient.id + ")'>Edit</button>";
    row +=
      "<button onclick='deletePatient(" + patient.id + ")'>Delete</button>";
    row += "</td>";

    row += "</tr>";

    table.innerHTML += row;
  }
}

function editPatient(id) {
  let patient = null;

  for (let i = 0; i < patients.length; i++) {
    if (patients[i].id == id) {
      patient = patients[i];
    }
  }

  if (!patient) return;

  document.getElementById("patientName").value = patient.name;
  document.getElementById("patientAge").value = patient.age;
  document.getElementById("patientGender").value = patient.gender;
  document.getElementById("patientEmail").value = patient.email;

  editingPatientId = id;

  showRegisterPatient();
}

function deletePatient(id) {
  let confirmDelete = confirm("Are you sure?");
  if (!confirmDelete) return;

  let newPatients = [];

  for (let i = 0; i < patients.length; i++) {
    if (patients[i].id != id) {
      newPatients.push(patients[i]);
    }
  }

  patients = newPatients;

  displayPatients();
}

function clearPatientForm() {
  document.getElementById("patientName").value = "";
  document.getElementById("patientAge").value = "";
  document.getElementById("patientGender").value = "";
  document.getElementById("patientEmail").value = "";
}

function patientDropdownList() {
  let dropdown = document.getElementById("visitPatientId");
  if (!dropdown) return;

  dropdown.innerHTML = "<option value=''>Select Patient</option>";

  for (let i = 0; i < patients.length; i++) {
    let option = document.createElement("option");

    option.value = patients[i].id;
    option.textContent = patients[i].name;

    dropdown.appendChild(option);
  }
}

function addVisit() {
  let patientId = Number(document.getElementById("visitPatientId").value);
  let doctor = document.getElementById("doctorName").value;
  let nextVisitDate = document.getElementById("nextVisitDate").value;
  let status = document.getElementById("visitStatus").value;
  let diagnosis = document.getElementById("diagnosis").value.trim();
  let prescriptionNotes = document.getElementById("prescriptionNotes").value;

  let date = new Date().toLocaleString();

  let patientExists = false;

  for (let i = 0; i < patients.length; i++) {
    if (patients[i].id == patientId) {
      patientExists = true;
    }
  }

  if (!patientExists) {
    alert("Please select a valid patient.");
    return;
  }

  if (diagnosis == "") {
    alert("Diagnosis is required.");
    return;
  }

  if (editingVisitId == null) {
    let visit = {
      visitId: Date.now(),
      patientId: patientId,
      date: date,
      doctor: doctor,
      nextVisitDate: nextVisitDate,
      status: status,
      diagnosis: diagnosis,
      prescriptionNotes: prescriptionNotes,
    };

    visits.push(visit);
  } else {
    for (let i = 0; i < visits.length; i++) {
      if (visits[i].visitId == editingVisitId) {
        visits[i].patientId = patientId;
        visits[i].date = date;
        visits[i].doctor = doctor;
        visits[i].nextVisitDate = nextVisitDate;
        visits[i].status = status;
        visits[i].diagnosis = diagnosis;
        visits[i].prescriptionNotes = prescriptionNotes;
      }
    }

    editingVisitId = null;
  }

  clearVisitForm();
  displayVisits();
}

function displayVisits() {
  let table = document.getElementById("visitsTable");
  table.innerHTML = "";

  let searchBox = document.getElementById("searchVisit");
  let searchText = "";

  if (searchBox) {
    searchText = searchBox.value.toLowerCase().trim();
  }

  for (let i = 0; i < visits.length; i++) {
    let visit = visits[i];

    let patientName = "Unknown Patient";
    let patientEmail = "";

    for (let j = 0; j < patients.length; j++) {
      if (patients[j].id == visit.patientId) {
        patientName = patients[j].name;
        patientEmail = patients[j].email || "";
      }
    }

    let text = (patientName + " " + patientEmail).toLowerCase();

    if (searchText && text.indexOf(searchText) == -1) {
      continue;
    }

    let row = "<tr>";

    row += "<td>" + patientName + "</td>";
    row += "<td>" + patientEmail + "</td>";
    row += "<td>" + visit.date + "</td>";
    row += "<td>" + visit.doctor + "</td>";
    row += "<td>" + (visit.nextVisitDate || "") + "</td>";
    row += "<td>" + (visit.status || "") + "</td>";
    row += "<td>" + (visit.diagnosis || "") + "</td>";

    row += "<td>";
    row += "<button onclick='editVisit(" + visit.visitId + ")'>Update</button>";
    row +=
      "<button onclick='deleteVisit(" + visit.visitId + ")'>Delete</button>";
    row += "</td>";

    row += "</tr>";

    table.innerHTML += row;
  }
}

function editVisit(id) {
  let visit = null;

  for (let i = 0; i < visits.length; i++) {
    if (visits[i].visitId == id) {
      visit = visits[i];
    }
  }

  if (!visit) return;

  showRegisterVisit();

  document.getElementById("visitPatientId").value = visit.patientId;
  document.getElementById("doctorName").value = visit.doctor || "";
  document.getElementById("nextVisitDate").value = visit.nextVisitDate || "";
  document.getElementById("visitStatus").value = visit.status || "";
  document.getElementById("diagnosis").value = visit.diagnosis || "";
  document.getElementById("prescriptionNotes").value =
    visit.prescriptionNotes || "";

  editingVisitId = id;
}

function deleteVisit(id) {
  let confirmDelete = confirm("Are you sure?");
  if (!confirmDelete) return;

  let newVisits = [];

  for (let i = 0; i < visits.length; i++) {
    if (visits[i].visitId != id) {
      newVisits.push(visits[i]);
    }
  }

  visits = newVisits;

  displayVisits();
}

function clearVisitForm() {
  document.getElementById("visitPatientId").value = "";
  document.getElementById("doctorName").value = "";
  document.getElementById("nextVisitDate").value = "";
  document.getElementById("visitStatus").value = "";
  document.getElementById("diagnosis").value = "";
  document.getElementById("prescriptionNotes").value = "";
}

patientDropdownList();
