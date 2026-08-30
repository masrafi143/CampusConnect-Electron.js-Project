// =====================================================================
// scholarship.js
// =====================================================================

const scholarshipContainer =
  document.getElementById('scholarshipContainer');

const feedBtn =
  document.getElementById('feedBtn');

const jobsBtn =
  document.getElementById('jobsBtn');


// ================================================================
// Navigation
// ================================================================

feedBtn.addEventListener('click', () => {

  window.location.href = 'index.html';

});


jobsBtn.addEventListener('click', () => {

  window.location.href = 'jobs.html';

});


// ================================================================
// Load scholarships
// ================================================================

loadScholarships();


async function loadScholarships() {

  const result =
    await window.campusAPI.getScholarships();


  scholarshipContainer.innerHTML = '';


  if (
    !result.success ||
    result.scholarships.length === 0
  ) {

    scholarshipContainer.textContent =
      'No scholarships available.';

    return;

  }


  result.scholarships.forEach((scholarship) => {

    const card =
      document.createElement('div');

    card.className =
      'info-card';


    const title =
      document.createElement('h2');

    title.textContent =
      scholarship.title;


    const provider =
      document.createElement('p');

    provider.innerHTML =
      '<strong>Provider:</strong> ' +
      scholarship.provider;


    const description =
      document.createElement('p');

    description.textContent =
      scholarship.description;


    const amount =
      document.createElement('p');

    amount.innerHTML =
      '<strong>Amount:</strong> ' +
      scholarship.amount;


    const deadline =
      document.createElement('p');

    deadline.innerHTML =
      '<strong>Deadline:</strong> ' +
      scholarship.deadline;


    const eligibility =
      document.createElement('p');

    eligibility.innerHTML =
      '<strong>Eligibility:</strong> ' +
      scholarship.eligibility;

    card.appendChild(title);

    card.appendChild(provider);

    card.appendChild(description);

    card.appendChild(amount);

    card.appendChild(deadline);

    card.appendChild(eligibility);


    scholarshipContainer.appendChild(card);

  });

}