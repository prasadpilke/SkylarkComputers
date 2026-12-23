import { courses, type DomainId } from "./courses";
import { studentReviews } from "./home";

// Every review here is a made-up SAMPLE and is labelled as one on screen. Replace with permitted, real reviews.
const more: { name: string; course: string; text: string; lang?: "mr" | "hi" }[] = [
  { name: "Pooja Shinde", course: "Full-Stack Java Developer Program", lang: "mr", text: "आधी मला प्रोजेक्ट समजावून सांगता येत नव्हता. सराव मुलाखतीनंतर बटणापासून डेटाबेसपर्यंतचा प्रवास मी स्पष्ट सांगू लागले." },
  { name: "Akash More", course: "Database Mastery with MySQL CLI", lang: "hi", text: "पहले मैं केवल टूल पर निर्भर था। टर्मिनल में हर क्वेरी लिखने के बाद जॉइन और इंडेक्स समझ में आने लगे।" },
  { name: "Tejas Jadhav", course: "Data Structures & Algorithms with C++ / Java", lang: "mr", text: "दर आठवड्याच्या कोडिंग सरावामुळे वेळेत प्रश्न सोडवण्याची सवय लागली." },
  { name: "Vaishnavi Kale", course: "Power BI & Tableau Visualization", lang: "hi", text: "चार्ट बनाना आसान था, उसे समझाना मुश्किल। क्लास में प्रस्तुति देने से आत्मविश्वास आया।" },
  { name: "Aniket Gaikwad", course: "Android with Firebase & REST APIs", text: "Sir made us test on a slow network. My app stopped freezing after that." },
  { name: "Shruti Bhosale", course: "Modern JavaScript & React.js", text: "Closures finally made sense when we traced them line by line on the board." },
];

const domainOf = (title: string): DomainId => courses.find((c) => c.title === title)?.domain ?? "programming";

export const reviewWall = [...studentReviews.map((r) => ({ name: r.name, course: r.course, text: r.text, lang: undefined as "mr" | "hi" | undefined })), ...more].map((r) => ({ ...r, domain: domainOf(r.course) }));

export const ratingBars = [[5, 90], [4, 8], [3, 2], [2, 0], [1, 0]];

export const highlights = [
  { title: "Trainer Support", text: "Sitting with a trainer over your own code until the mistake is clear." },
  { title: "Lab Practice", text: "Typing the idea the same day it is taught." },
  { title: "Communication Sessions", text: "Explaining a project aloud before an interviewer asks." },
  { title: "Placement Calls", text: "Openings by email and a coordinator who explains the job description." },
];
