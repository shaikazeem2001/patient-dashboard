document.addEventListener("DOMContentLoaded", async () => {
    try {
      const patients = await fetchPatients();
  
      if (!patients || patients.length === 0) return;
  
      renderPatientList(patients);
  
      const defaultPatient = patients.find(p => p.name === "Jessica Taylor") || patients[0];
      selectPatient(defaultPatient);
  
    } catch (err) {
      console.error("Error loading dashboard:", err);
    }
  });
  
  function renderPatientList(patients) {
    const listEl = document.querySelector(".patient-list");
    listEl.innerHTML = "";
  
    patients.forEach(patient => {
        const li = document.createElement("li");
    
        // Add profile picture
        li.innerHTML = `
          <img src="${patient.profile_picture}" alt="${patient.name}" class="patient-thumb" />
          <div class="patient-info">
            ${patient.name} <span>${patient.gender}, ${patient.age}</span>
          </div>
        `;
    
        if (patient.name === "Jessica Taylor") {
          li.classList.add("active");
        }
    
        li.addEventListener("click", () => selectPatient(patient));
        listEl.appendChild(li);
      });
    }
  
  function selectPatient(patient) {
    document.querySelectorAll(".patient-list li").forEach(li => {
      li.classList.toggle("active", li.textContent.includes(patient.name));
    });
  
    populateProfile(patient);
    populateVitals(patient);
    populateDiagnosticList(patient);
    renderBloodPressureChart(patient.diagnosis_history);
    renderLabResults(patient);
  }
  
  function populateProfile(patient) {

    document.querySelector(".profile h2").textContent = patient.name;
    document.querySelector(".profile-img").src = patient.profile_picture;
    const profileItems = document.querySelectorAll(".profile-info li");
    profileItems[0].innerHTML = `<img src="Assets/HealthCare Dashboard 2/BirthIcon.svg" alt=""><strong>Date of Birth:</strong> ${patient.date_of_birth}`;
    profileItems[1].innerHTML = `<img src="Assets/HealthCare Dashboard 2/FemaleIcon.svg" alt=""><strong>Gender:</strong> ${patient.gender}`;
    profileItems[2].innerHTML = `<img src="Assets/HealthCare Dashboard 2/PhoneIcon.svg" alt=""><strong>Contact:</strong> ${patient.phone_number}`;
    profileItems[3].innerHTML = `<img src="Assets/HealthCare Dashboard 2/PhoneIcon.svg" alt=""><strong>Emergency:</strong> ${patient.emergency_contact}`;
    profileItems[4].innerHTML = `<img src="Assets/HealthCare Dashboard 2/InsuranceIcon.svg" alt=""><strong>Insurance:</strong> ${patient.insurance_type}`;
  }
  
  function populateVitals(patient) {
    const latest = patient.diagnosis_history?.[patient.diagnosis_history.length - 1] || {};
    const values = document.querySelectorAll(".vital-card .value");
    const levels = document.querySelectorAll(".vital-card span");
  
    values[0].textContent = latest.respiratory_rate ?.value ?? "--";
    values[1].textContent = latest.temperature?.value ?? "--";
    values[2].textContent = latest.heart_rate?.value ?? "--";
  
    levels[0].textContent = latest.respiratory_rate?.levels ?? "--";
    levels[1].textContent = latest.temperature?.levels ?? "--";
    levels[2].textContent = latest.heart_rate?.levels ?? "--";
  }
  function renderLabResults(patient) {
    const labEl = document.querySelector(".lab-results");
    labEl.innerHTML = "";
  
    patient.lab_results?.forEach(lab => {
      const li = document.createElement("li");
  
      // Add the lab name
      li.textContent = lab;
  
      // Create download icon dynamically
      const downloadIcon = document.createElement("img");
      downloadIcon.src = "Assets/HealthCare Dashboard 2/download_FILL0_wght300_GRAD0_opsz24 (1).svg";
      downloadIcon.alt = "Download";
      downloadIcon.classList.add("download-icon");
      
      // Optional: Add click behavior to download or open (here just placeholder)
      downloadIcon.addEventListener("click", () => {
        alert(`Download ${lab}`);
        // You can add actual download link here if available
      });
  
      li.appendChild(downloadIcon);
      labEl.appendChild(li);
    });
  }
  
  function populateDiagnosticList(patient) {
    const tbody = document.querySelector(".diagnostic-table tbody");
    tbody.innerHTML = "";
  
    patient.diagnostic_list?.forEach(item => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.description}</td>
        <td>${item.status}</td>
      `;
      tbody.appendChild(tr);
    });
  }
  