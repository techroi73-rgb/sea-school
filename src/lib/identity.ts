export const name = "SEA Primary and Higher Secondary School";
export const affiliation = "Affiliated to Karnataka State Board";
export const origin = "https://seaschool.edu.in";
export const email = "seaschoolkrpuram49@gmail.com";
export const address =
  "Ayyappa Nagar, Devasandra Main Road, K.R. Puram, Bengaluru 560049, India";
export const film = "https://www.youtube.com/embed/jjKeeCmD9_E";
export const url = (slug: string) =>
  slug === "index" ? "/" : "/" + slug + ".html";
export const media = (id: number) => "/media/" + id + ".webp";
export const years = ["2024-25-results", "2023-24-results", "2022-23-results"];
export const groups: Record<string, string[]> = {
  "About Us": [
    "about-us",
    "principals-message",
    "founders-message",
    "core-team",
    "our-teachers",
  ],
  Academics: ["curriculam", "early-years", "primary", "secondary", "atal"],
  Admissions: [
    "admission-procedure",
    "admission-enquiry",
    "school-policies",
    "terms-conditions",
  ],
  Facilities: ["infrastructure", "library", "science-Lab", "transportation"],
  "Student Life": [
    "activities",
    "sports",
    "ncc",
    "scouts-guides",
    "students-testimonials",
    "alumni-talks",
  ],
  Achievements: ["achievements", ...years],
  Gallery: ["photo-gallery", "video-gallery"],
  "News & Events": ["latest-news", "events", "magazine"],
};
