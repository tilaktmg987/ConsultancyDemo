const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Extract Layout Components
const startNavIndex = indexHtml.indexOf('<!-- CUSTOM CURSOR -->');
const endNavIndex = indexHtml.indexOf('<!-- FLOATING CTA -->');
const navContent = indexHtml.substring(startNavIndex, endNavIndex).replace(/href="#/g, 'href="index.html#');

const startFooterIndex = indexHtml.indexOf('<!-- FOOTER -->');
const endFooterIndex = indexHtml.indexOf('<script src="script.js">');
const footerContent = indexHtml.substring(startFooterIndex, endFooterIndex);

const pages = [
  { f: 'usa.html', t: 'Study in USA', d: 'Discover world-leading research universities in the United States.' },
  { f: 'canada.html', t: 'Study in Canada', d: 'Affordable tuition, multicultural cities, and strong PR pathways.' },
  { f: 'australia.html', t: 'Study in Australia', d: 'Practical degrees in a safe environment with excellent post-study options.' },
  { f: 'uk.html', t: 'Study in UK', d: 'Globally respected 1-year Masters with a 2-year Graduate visa.' },
  { f: 'nz.html', t: 'Study in New Zealand', d: 'A peaceful, beautiful environment offering exceptional education and quality of life.' },
  { f: 'japan.html', t: 'Study in Japan', d: 'High-tech campuses, rich culture, and excellent post-study work opportunities.' },
  { f: 'destinations.html', t: 'All Destinations', d: 'Explore all our global partner countries for your supreme higher education.' },
  
  { f: 'ielts.html', t: 'IELTS Preparation', d: 'Achieve your required band score with our intensive IELTS coaching.' },
  { f: 'pte.html', t: 'PTE Preparation', d: 'Master the Pearson Test of English with our high-tech lab and expert trainers.' },
  { f: 'gre.html', t: 'GRE Preparation', d: 'Unlock top US grad schools with our intensive quantitative and verbal GRE coaching.' },
  { f: 'toefl.html', t: 'TOEFL Preparation', d: 'Prove your English proficiency to American universities with top-tier TOEFL scoring.' },
  { f: 'cae.html', t: 'CAE Exam Preparation', d: 'Advanced Cambridge English preparation for elite UK and European institutions.' },
  { f: 'japanese-language.html', t: 'Japanese Language', d: 'Comprehensive Japanese language training from N5 to N1 levels.' },
  { f: 'cmat.html', t: 'CMAT Preparation', d: 'Expert guidance to secure highly competitive MBA admissions in Nepal.' },
  { f: 'kumat.html', t: 'KUMAT Preparation', d: 'Intensive prep for Kathmandu University Management Admission Test.' },
  { f: 'tests.html', t: 'Test Preparation Hub', d: 'Comprehensive coaching for English and competitive admission tests.' },
  
  { f: 'consultancy-canada.html', t: 'Best Consultancy for Canada', d: 'Expert PR pathways, SDS applications, and PGWP guidance.' },
  { f: 'consultancy-australia.html', t: 'Best Consultancy for Australia', d: 'Complete GTE/GSV clearance, OSHC, and COE handling.' },
  { f: 'consultancy-usa.html', t: 'Best Consultancy for USA', d: 'SEVIS, DS-160, and highly successful F1 Visa interview prep.' },
  { f: 'consultancy-uk.html', t: 'Best Consultancy for UK', d: 'CAS letter processing, financial documentation, and Student Route visas.' },
  { f: 'consultancy-germany.html', t: 'Best Consultancy for Germany', d: 'Public university admissions, Blocked Account setup, and visa processing.' },
  { f: 'consultancy-japan.html', t: 'Best Consultancy for Japan', d: 'SSW Visa, student visa processing, and guaranteed university admissions.' },
  { f: 'consultancies.html', t: 'Our Specialized Services', d: 'Country-specific expert visa and admission services.' },
  
  { f: 'scholarship-usa.html', t: 'Scholarships for USA', d: 'Merit-based financial aid, assistantships, and sports scholarships in America.' },
  { f: 'scholarship-canada.html', t: 'Scholarships for Canada', d: 'Entrance awards and provincial scholarships for international students.' },
  { f: 'scholarship-australia.html', t: 'Scholarships for Australia', d: 'Destination Australia and university-specific international bursaries.' },
  { f: 'scholarship-uk.html', t: 'Scholarships for UK', d: 'Chevening, GREAT scholarships, and university Vice-Chancellor awards.' },
  { f: 'scholarship-nz.html', t: 'Scholarships for New Zealand', d: 'Manaaki New Zealand scholarships and academic excellence grants.' },
  { f: 'scholarship-japan.html', t: 'Scholarships for Japan', d: 'MEXT scholarships and fully funded opportunities in top Japanese Universities.' },
  
  { f: 'events.html', t: 'Upcoming Events & Fairs', d: 'Meet university delegates directly in our mega educational fairs.' },
  { f: 'contact.html', t: 'Contact Us', d: 'We are ready to guide you to your dream future from Day 1.' },
];

const template = (p) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.t} | Pathways Abroad</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Gloock:ital@0;1&family=Cabinet+Grotesk:wght@300;400;500;700;800&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<link href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>

${navContent}

<div class="phero">
  <h1>${p.t}</h1>
  <p>${p.d}</p>
</div>

<div class="pcontent">
  <div class="picon">🚧</div>
  <div class="pcoming">Detailed Content Coming Soon</div>
  <p class="pdesc">Our expert counselors are currently compiling the most up-to-date and comprehensive guidelines for <b>${p.t}</b>. In the meantime, please contact us directly for immediate, personalized assistance.</p>
  <a href="index.html#contact" class="pbtn">Back to Home & Free Consult</a>
</div>

${footerContent}

<!-- Custom script to only init dropdowns and tilt cards, remove popup loops -->
<script src="script.js"></script>
</body>
</html>`;

pages.forEach(p => {
  fs.writeFileSync(p.f, template(p));
});

console.log('Successfully generated ' + pages.length + ' styled HTML pages.');
