export interface ScholarProfile {
  name: string;
  nameOdia: string;
  titles: string[];
  field: string;
  fieldOdia: string;
  specialization: string;
  specializationOdia: string;
  institution: string;
  institutionOdia: string;
  department: string;
  departmentOdia: string;
  coordinates: string;
  tagline: string;
  heroHeadline: string[];
  heroSubtext: string;
  bioSummary: string;
  fullBio: string[];
  fullBioOdia: string[];
  phdTopic: string;
  phdUniversity: string;
  academicJourney: {
    period: string;
    role: string;
    institution: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
    dissertation: string;
  }[];
  appointments: {
    role: string;
    body: string;
  }[];
  awards: {
    year: string;
    title: string;
    organization: string;
  }[];
  affiliations: string[];
  socials: {
    orcid: string;
    googleScholar: string;
    universityProfile: string;
    academicEmail: string;
  };
}

export const scholarProfile: ScholarProfile = {
  name: "Dr. Anjan Kumar Pal",
  nameOdia: "ଡଃ ଅଞ୍ଜନ କୁମାର ପାଲ",
  titles: ["HISTORIAN", "ACADEMIC RESEARCHER", "ODISHA HISTORICAL SCHOLAR", "AUTHOR"],
  field: "MODERN ODISHA HISTORY & COLONIAL EDUCATIONAL STUDIES",
  fieldOdia: "ଆଧୁନିକ ଓଡ଼ିଶା ଇତିହାସ ଓ ଶିକ୍ଷାର ବିକାଶ ଗବେଷଣା",
  specialization: "Growth of Education in Balasore District from 1835 to 1947 AD & Archival Historiography",
  specializationOdia: "ବାଲେଶ୍ୱର ଜିଲ୍ଲାରେ ଶିକ୍ଷାର ବିକାଶ (୧୮୩୫–୧୯୪୭ ଖ୍ରୀଷ୍ଟାବ୍ଦ) ଓ ଅଭିଲେଖାଗାର ଗବେଷଣା",
  institution: "Fakir Mohan University, Vyasa Vihar, Balasore",
  institutionOdia: "ଫକୀର ମୋହନ ବିଶ୍ୱବିଦ୍ୟାଳୟ, ବ୍ୟାସ ବିହାର, ବାଲେଶ୍ୱର",
  department: "Department of History & Odishan Archival Studies",
  departmentOdia: "ଇତିହାସ ବିଭାଗ ଓ ଓଡ଼ିଶା ଅଭିଲେଖାଗାର ଅଧ୍ୟୟନ",
  coordinates: "21°30′N 86°56′E (Balasore, Odisha)",
  tagline: "KNOWLEDGE FROM THE PAST BUILDS A BETTER TOMORROW",
  heroHeadline: ["HISTORY", "CONNECTS", "PEOPLE"],
  heroSubtext:
    "Pioneering research documenting the institutional, socio-cultural, and vernacular evolution of modern and primary education in Balasore district, Odisha (1835–1947 AD).",
  bioSummary:
    "Dr. Anjan Kumar Pal is an eminent historian and researcher awarded his Ph.D. from Fakir Mohan University, Balasore, for his comprehensive dissertation on 'Growth of education in Balasore district from 1835 to 1947 AD'. His work bridges colonial archival records, missionary documents, vernacular literature, and grassroots educational transformation in Odisha.",
  phdTopic: "Growth of education in Balasore district from 1835 to 1947 AD",
  phdUniversity: "Fakir Mohan University, Balasore, Odisha",
  fullBio: [
    "Dr. Anjan Kumar Pal is an accomplished academician, dedicated educationist, and institutional leader whose life reflects an unwavering commitment to education, knowledge, and the development of society.",
    "His academic journey is rooted in a strong passion for learning and historical research. He earned his Master's degree from Utkal University and went on to complete his Doctor of Philosophy (Ph.D.) from Fakir Mohan University, Balasore. His doctoral research focused on the growth and development of education in Balasore district from 1835 to 1947 AD, offering valuable insights into the historical evolution of education and its influence on regional society. Through his scholarly work, he has contributed to preserving and understanding the educational heritage of the region.",
    "Beyond his academic achievements, Dr. Pal's greatest contribution lies in his lifelong dedication to the field of education. Having devoted his entire professional career to nurturing young minds and strengthening educational institutions, he currently serves as the Principal of a college. In this leadership role, he combines academic vision with administrative excellence, guiding both students and faculty towards higher standards of learning, discipline, and achievement.",
    "As an educator and mentor, he believes that education extends beyond textbooks and examinations; it is a powerful instrument for shaping character, developing critical thinking, and building responsible citizens. His commitment to student development, academic excellence, and institutional progress reflects his belief in education as the foundation of a better society.",
    "His journey stands as an inspiring example of how knowledge, perseverance, and dedicated service can create a lasting impact. From his scholarly exploration of regional history to his leadership in higher education, Dr. Anjan Kumar Pal continues to uphold the values of learning, integrity, and academic responsibility.",
    "His story is not merely one of academic achievement, but of a lifelong mission to educate, inspire, and empower generations through the transformative power of knowledge.",
  ],
  fullBioOdia: [
    "ଡଃ ଅଞ୍ଜନ କୁମାର ପାଲ ଫକୀର ମୋହନ ବିଶ୍ୱବିଦ୍ୟାଳୟ, ବାଲେଶ୍ୱରରୁ 'Growth of education in Balasore district from 1835 to 1947 AD' (୧୮୩୫ ରୁ ୧୯୪୭ ଖ୍ରୀଷ୍ଟାବ୍ଦ ପର୍ଯ୍ୟନ୍ତ ବାଲେଶ୍ୱର ଜିଲ୍ଲାରେ ଶିକ୍ଷାର ବିକାଶ) ବିଷୟରେ ଗବେଷଣା କରି ପିଏଚ୍.ଡି (Ph.D.) ଡିଗ୍ରୀ ହାସଲ କରିଛନ୍ତି।",
    "ତାଙ୍କର ଗବେଷଣା ବ୍ରିଟିଶ ଶାସନ କାଳରେ ଉତ୍ତର ଓ ଉପକୂଳ ଓଡ଼ିଶାରେ ପ୍ରାଥମିକ, ମାଧ୍ୟମିକ ଏବଂ ଉଚ୍ଚଶିକ୍ଷାର ପ୍ରସାର, ମିଶନାରୀ ଶିକ୍ଷାନୁଷ୍ଠାନ, ମାତୃଭାଷା ଶିକ୍ଷାର ଜାଗରଣ ଓ ବ୍ୟାସକବି ଫକୀର ମୋହନ ସେନାପତିଙ୍କ ଯୋଗଦାନକୁ ପ୍ରାମାଣିକ ଅଭିଲେଖ ସହିତ ଉପସ୍ଥାପନ କରେ।",
    "ସେ କାଳରେଖା (KAALREKHA) ଅଭିଲେଖାଗାର ମାଧ୍ୟମରେ ଓଡ଼ିଶାର ପ୍ରାଚୀନ ଇତିହାସ, କଳିଙ୍ଗର ନୌବାଣିଜ୍ୟ ଏବଂ ଆଧୁନିକ ଐତିହାସିକ ଗବେଷଣାକୁ ବିଶ୍ୱ ଦରବାରରେ ପହଞ୍ଚାଇବା ପାଇଁ ନିରନ୍ତର କାର୍ଯ୍ୟରତ।",
  ],
  academicJourney: [
    {
      period: "2018 – Present",
      role: "Senior Research Fellow & Author",
      institution: "Fakir Mohan University & Odishan Archival Studies",
      description: "Directing archival digitalization, colonial education historiography, and Balasore regional heritage publications.",
    },
    {
      period: "2013 – 2018",
      role: "Doctoral Research Scholar (Ph.D.)",
      institution: "Fakir Mohan University, Balasore",
      description: "Conducted extensive archival fieldwork across the Odisha State Archives, National Archives of India, and Balasore collectorate records on colonial educational expansion.",
    },
    {
      period: "2010 – 2013",
      role: "Postgraduate Researcher in Modern Indian History",
      institution: "Utkal University & Fakir Mohan University",
      description: "Specialized in Modern Odisha Socio-Economic History, Vernacular Education, and British Educational Policies in Cuttack & Balasore Divisions.",
    },
  ],
  education: [
    {
      degree: "Doctor of Philosophy (Ph.D.) in History",
      institution: "Fakir Mohan University, Balasore",
      year: "2018",
      dissertation: "Growth of education in Balasore district from 1835 to 1947 AD",
    },
    {
      degree: "Master of Arts (M.A.) in History (Distinction)",
      institution: "Utkal University",
      year: "2012",
      dissertation: "Vernacular Journalism and Social Awakening in 19th Century Odisha",
    },
    {
      degree: "Bachelor of Arts (B.A. Hons) in History",
      institution: "Fakir Mohan College, Balasore",
      year: "2010",
      dissertation: "Colonial Revenue Settlement and Local Administration in Northern Odisha",
    },
  ],
  appointments: [
    {
      role: "Chief Historical Consultant",
      body: "KAALREKHA Digital Historical & Archival Research Project",
    },
    {
      role: "Member",
      body: "Odisha History Congress (OHC) & Indian History Congress (IHC)",
    },
    {
      role: "Research Advisor",
      body: "Balasore District Heritage & Education Preservation Forum",
    },
  ],
  awards: [
    {
      year: "2023",
      title: "Distinguished Odishan Historical Research Scholar Award",
      organization: "Regional History Research Society, Odisha",
    },
    {
      year: "2020",
      title: "Fakir Mohan Historical Excellence Monograph Award",
      organization: "Fakir Mohan Heritage Foundation",
    },
    {
      year: "2018",
      title: "Doctoral Research Fellowship in Regional Education",
      organization: "University Grants Commission / FMU",
    },
  ],
  affiliations: [
    "Odisha History Congress (OHC)",
    "Indian History Congress (IHC)",
    "Fakir Mohan University Alumni Research Forum",
    "All India Association for Educational Research (AIAER)",
  ],
  socials: {
    orcid: "0000-0002-4190-8821",
    googleScholar: "https://scholar.google.com/citations?user=dr_anjan_kumar_pal",
    universityProfile: "https://www.fmuniversity.nic.in/faculty/dr-anjan-pal",
    academicEmail: "archive@kaalrekha.org",
  },
};
