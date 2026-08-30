// =====================================================================
// jobs.js
// =====================================================================

const jobsContainer =
  document.getElementById('jobsContainer');

const feedBtn =
  document.getElementById('feedBtn');

const scholarshipBtn =
  document.getElementById('scholarshipBtn');


// ================================================================
// Navigation
// ================================================================

feedBtn.addEventListener('click', () => {

  window.location.href = 'index.html';

});


scholarshipBtn.addEventListener('click', () => {

  window.location.href = 'scholarship.html';

});


// ================================================================
// Load jobs
// ================================================================

loadJobs();


async function loadJobs() {

  const result =
    await window.campusAPI.getJobs();


  jobsContainer.innerHTML = '';


  if (
    !result.success ||
    result.jobs.length === 0
  ) {

    jobsContainer.textContent =
      'No jobs or internships available.';

    return;

  }


  result.jobs.forEach((job) => {

    const card =
      document.createElement('div');

    card.className =
      'info-card';


    const title =
      document.createElement('h2');

    title.textContent =
      job.title;

    const company =
      document.createElement('p');

    company.innerHTML =
      '<strong>Company:</strong> ' +
      job.company;


    const type =
      document.createElement('p');

    type.innerHTML =
      '<strong>Type:</strong> ' +
      job.type;


    const location =
      document.createElement('p');

    location.innerHTML =
      '<strong>Location:</strong> ' +
      job.location;


    const description =
      document.createElement('p');

    description.textContent =
      job.description;


    const deadline =
      document.createElement('p');

    deadline.innerHTML =
      '<strong>Deadline:</strong> ' +
      job.deadline;


    card.appendChild(title);

    card.appendChild(company);

    card.appendChild(type);

    card.appendChild(location);

    card.appendChild(description);

    card.appendChild(deadline);


    jobsContainer.appendChild(card);

  });

}