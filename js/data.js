
const make = (id, name, age, gender, religion, caste, tongue, location, education, occupation, rashi, about) => ({
  id, name, age, gender, religion, caste, tongue, location, education, occupation, rashi, about,
  marital: "Never married", income: "8-15 LPA", college: "State University", employer: "Private company",
  familyType: id % 2 ? "Nuclear" : "Joint", familyValues: id % 3 ? "Moderate" : "Traditional",
  father: "Business", mother: "Teacher", siblings: id % 3, familyLocation: location,
  prefMin: gender === "Female" ? age : age - 5, prefMax: gender === "Female" ? age + 6 : age + 1
});

const PROFILES = [
  make(1,"Priya Raman",26,"Female","Hindu","Iyer","Tamil","Chennai","MBA","Marketing Manager","Mesha","Family-oriented, trained in Carnatic music and curious about the world."),
  make(2,"Rahul Nair",29,"Male","Hindu","Nair","Malayalam","Bangalore","B.Tech","Software Engineer","Simha","Weekend cook and trekker looking for a kind, equal partner."),
  make(3,"Sara Thomas",25,"Female","Christian","Syrian Christian","Malayalam","Kochi","M.Sc","Data Analyst","Mithuna","Reader, runner and a patient listener."),
  make(4,"Arjun Mehta",31,"Male","Hindu","Bania","Hindi","Mumbai","CA","Chartered Accountant","Vrishabha","Calm and practical, with a soft spot for old films."),
  make(5,"Ayesha Khan",27,"Female","Muslim","Not specified","Urdu","Hyderabad","MBBS","Doctor","Tula","Loves her work, her family and long drives."),
  make(6,"Imran Sheikh",30,"Male","Muslim","Not specified","Urdu","Hyderabad","M.Tech","Civil Engineer","Dhanu","Builds bridges by day, plays badminton by night."),
  make(7,"Harpreet Kaur",28,"Female","Sikh","Not specified","Punjabi","Delhi","B.Arch","Architect","Kanya","Designs homes and hopes to make a warm one."),
  make(8,"Karthik Subramanian",28,"Male","Hindu","Mudaliar","Tamil","Chennai","B.E","Product Designer","Kumbha","Sketches, cycles and makes excellent filter coffee."),
  make(9,"Daniel Joseph",29,"Male","Christian","Latin Catholic","English","Kochi","MBA","Bank Officer","Karka","Choir singer who values honesty and humour."),
  make(10,"Meera Iyengar",24,"Female","Hindu","Iyengar","Tamil","Bangalore","B.Tech","UX Researcher","Meena","Bharatanatyam dancer who asks good questions.")
];

const STORIES = [
  { couple: "Anu and Vivek", year: 2025, text: "A shared love of filter coffee turned one message into a lifetime." },
  { couple: "Neha and Sameer", year: 2024, text: "Our families spoke for an hour on the first call. We knew." },
  { couple: "Grace and Joel", year: 2025, text: "We matched on a Sunday and have not missed a Sunday since." }
];

const TEAM = [["Founder","Product and vision"],["Designer","Experience and brand"],["Support lead","Member safety and help"]];
