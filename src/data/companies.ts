/** Shown in every scrolling logo banner. List only employers where students really work. */
export const companies = [
  ["TCS", "tcs"], ["Infosys", "infosys"], ["Capgemini", "capgemini"], ["Persistent", "persistent"], ["Cognizant", "cognizant"], ["Wipro", "wipro"],
  ["Accenture", "accenture"], ["Mindtree", "mindtree"], ["L&T", "lnt"], ["Atos", "atos"], ["Yardi", "yardi"], ["IBM", "ibm"],
  ["CCTech", "cctech"], ["Fujitsu", "fujitsu"], ["Tech Mahindra", "techmahindra"], ["Angular Minds", "angularminds"], ["Calsoft", "calsoft"],
  ["eDreams", "edreams"], ["Meta", "meta"], ["Airtel", "airtel"], ["Amazon", "amazon"], ["Oracle", "oracle"],
].map(([name, id]) => ({ name, src: `/logos/${id}.${id === "calsoft" ? "png" : "svg"}`, dark: id === "calsoft" }));
