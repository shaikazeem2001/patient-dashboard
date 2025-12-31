const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";
const API_USERNAME = "coalition";
const API_PASSWORD = "skills-test";

async function fetchPatients() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: "Basic " + btoa(`${API_USERNAME}:${API_PASSWORD}`),
      },
    });

    if (!response.ok) throw new Error("Failed to fetch patient data");

    return response.json();
  } catch (err) {
    console.error("Error fetching patients:", err);
    return [];
  }
}

async function getJessicaTaylor() {
  const patients = await fetchPatients();
  return patients.find((p) => p.name === "Jessica Taylor");
}
