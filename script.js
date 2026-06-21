const careProfiles = {
  knee: {
    area: "Knee",
    keywords: ["knee", "runner", "running", "ligament", "joint"],
    specialty: "Orthopedics",
    summary:
      "Movement-triggered knee pain typically benefits from a direct orthopedic sports assessment instead of a generic physician loop.",
    insight:
      "Your pattern suggests a movement-related knee issue. Start with a sports orthopedist to avoid unnecessary detours.",
    heroSummary:
      "Knee pain while running often points to sports-related strain. DirectCare narrows the next best specialist and what happens after.",
    conditions: ["Runner's Knee", "Ligament Strain"],
    doctors: ["Dr Rajesh Kumar", "Dr Priya Sharma"],
    topDoctor: "Dr Rajesh Kumar",
    topReason: "Similar athletic knee cases treated this week.",
    consultCost: "$90 - $140",
    recovery: "2 - 6 weeks",
    nextStep: "Sports orthopedic consult",
    availability: "2 specialists today",
    urgency: "Moderate",
    timeline: "3 - 6 weeks",
    totalCost: "$180 - $600",
    success: "92% with guided rehab",
    journey: {
      condition: "Runner's Knee",
      symptoms: "Pain under kneecap while running",
      consultation: "Sports orthopedist evaluation",
      diagnostics: "Mobility exam, X-ray only if needed",
      treatment: "Activity modification and rehab plan",
      recovery: "Return to running with strength progression",
    },
  },
  head: {
    area: "Head",
    keywords: ["head", "migraine", "migraine", "headache", "dizzy"],
    specialty: "Neurology",
    summary:
      "Persistent headaches or migraines usually need a neurologist who can distinguish triggers, tension patterns, and red-flag symptoms quickly.",
    insight:
      "A neurologist is the clearest starting point when headache frequency is rising or symptoms persist beyond a few days.",
    heroSummary:
      "Two weeks of migraines may need a focused neurology review, especially if pain is recurring or worsening.",
    conditions: ["Migraine Disorder", "Tension Headache"],
    doctors: ["Dr Neha Batra", "Dr Rohan Iyer"],
    topDoctor: "Dr Neha Batra",
    topReason: "Strong track record with recurrent migraine cases.",
    consultCost: "$100 - $160",
    recovery: "1 - 4 weeks",
    nextStep: "Neurology consult + trigger review",
    availability: "3 specialists within 24 hours",
    urgency: "Moderate",
    timeline: "1 - 3 weeks",
    totalCost: "$120 - $520",
    success: "89% with tailored management",
    journey: {
      condition: "Migraine Disorder",
      symptoms: "Recurring headache, light sensitivity, nausea",
      consultation: "Neurologist evaluates onset, frequency, triggers",
      diagnostics: "Clinical history, imaging only if indicated",
      treatment: "Medication, hydration, sleep and trigger plan",
      recovery: "Reduced frequency over the next few weeks",
    },
  },
  eyes: {
    area: "Eyes",
    keywords: ["eyes", "vision", "blur", "blurred", "eye"],
    specialty: "Ophthalmology",
    summary:
      "Blurry vision, eye strain, or sudden irritation should route straight to an ophthalmologist instead of a generic consultation queue.",
    insight:
      "Vision-related symptoms are best handled directly by an eye specialist who can rule out pressure, infection, or retina concerns.",
    heroSummary:
      "DirectCare can route eye symptoms straight to ophthalmology with urgency guidance built in.",
    conditions: ["Dry Eye Syndrome", "Visual Strain"],
    doctors: ["Dr Anika Mehra", "Dr Harsh Jain"],
    topDoctor: "Dr Anika Mehra",
    topReason: "Fast same-day eye assessment availability.",
    consultCost: "$70 - $130",
    recovery: "2 days - 3 weeks",
    nextStep: "Eye pressure + surface exam",
    availability: "4 specialists today",
    urgency: "Low to moderate",
    timeline: "2 days - 2 weeks",
    totalCost: "$90 - $350",
    success: "94% with early evaluation",
    journey: {
      condition: "Dry Eye Syndrome",
      symptoms: "Burning, blurred vision, strain after screen use",
      consultation: "Ophthalmology exam",
      diagnostics: "Vision test, tear film evaluation",
      treatment: "Lubrication, routine changes, medication if needed",
      recovery: "Comfort improves steadily over days to weeks",
    },
  },
  ears: {
    area: "Ears",
    keywords: ["ears", "ear", "hearing", "ringing", "tinnitus"],
    specialty: "ENT",
    summary:
      "Ear pain, ringing, or blocked hearing should move directly to ENT for targeted examination and faster relief.",
    insight:
      "ENT specialists can quickly determine if the issue is infection, pressure, wax blockage, or a hearing pathway problem.",
    heroSummary:
      "Ringing or blocked ears often gets solved faster with a direct ENT path.",
    conditions: ["Middle Ear Infection", "Eustachian Tube Dysfunction"],
    doctors: ["Dr Kavya Menon", "Dr Sameer Kaul"],
    topDoctor: "Dr Kavya Menon",
    topReason: "High-volume ENT consults with rapid hearing evaluation access.",
    consultCost: "$80 - $145",
    recovery: "3 days - 4 weeks",
    nextStep: "ENT consult + ear exam",
    availability: "2 specialists today",
    urgency: "Moderate",
    timeline: "4 days - 3 weeks",
    totalCost: "$110 - $420",
    success: "91% with prompt treatment",
    journey: {
      condition: "Eustachian Tube Dysfunction",
      symptoms: "Blocked ear, popping, discomfort with pressure",
      consultation: "ENT evaluates pressure changes and infection signs",
      diagnostics: "Otoscopy and hearing checks if needed",
      treatment: "Medication, decongestion, targeted follow-up",
      recovery: "Pressure and hearing improve over days to weeks",
    },
  },
  chest: {
    area: "Chest",
    keywords: ["chest", "breath", "breathing", "cough", "lungs"],
    specialty: "Pulmonology",
    summary:
      "Breathing discomfort or persistent cough often needs pulmonology input to avoid bouncing between general consultations.",
    insight:
      "Direct pulmonology routing helps clarify whether symptoms are inflammatory, infectious, or airway-related.",
    heroSummary:
      "When chest symptoms persist, DirectCare reduces delay by connecting you to the right respiratory specialist.",
    conditions: ["Airway Inflammation", "Respiratory Infection"],
    doctors: ["Dr Arvind Rao", "Dr Sana Malik"],
    topDoctor: "Dr Sana Malik",
    topReason: "Strong outcomes on early respiratory intervention.",
    consultCost: "$95 - $165",
    recovery: "1 - 6 weeks",
    nextStep: "Pulmonology consult + oxygen check",
    availability: "1 specialist today",
    urgency: "High if worsening",
    timeline: "5 days - 4 weeks",
    totalCost: "$140 - $680",
    success: "88% with timely treatment",
    journey: {
      condition: "Airway Inflammation",
      symptoms: "Persistent cough, chest tightness, breathlessness",
      consultation: "Pulmonology evaluation",
      diagnostics: "Lung exam, imaging or spirometry if indicated",
      treatment: "Medication and trigger reduction plan",
      recovery: "Breathing improves gradually with follow-up",
    },
  },
  abdomen: {
    area: "Abdomen",
    keywords: ["stomach", "abdomen", "abdominal", "eating", "digestion", "bloating"],
    specialty: "Gastroenterology",
    summary:
      "Stomach pain after eating or digestive discomfort is best matched with a gastroenterologist who can map the likely cause early.",
    insight:
      "Digestive patterns often become clearer once a GI specialist reviews triggers, meal timing, and symptom location.",
    heroSummary:
      "Post-meal stomach pain usually benefits from a direct GI consult rather than trial-and-error referrals.",
    conditions: ["Gastritis", "Acid Reflux"],
    doctors: ["Dr Mehul Sethi", "Dr Farah Qureshi"],
    topDoctor: "Dr Mehul Sethi",
    topReason: "Excellent same-week GI diagnostics coordination.",
    consultCost: "$85 - $150",
    recovery: "1 - 8 weeks",
    nextStep: "GI consult + symptom diary review",
    availability: "3 specialists within 48 hours",
    urgency: "Moderate",
    timeline: "1 - 6 weeks",
    totalCost: "$120 - $720",
    success: "90% with targeted treatment",
    journey: {
      condition: "Gastritis",
      symptoms: "Stomach pain after eating, burning, bloating",
      consultation: "Gastroenterology intake and meal-pattern review",
      diagnostics: "Basic labs, imaging or scope only if required",
      treatment: "Acid control, diet changes, medication",
      recovery: "Symptoms settle over days to weeks",
    },
  },
  back: {
    area: "Back",
    keywords: ["back", "spine", "lower back", "upper back"],
    specialty: "Spine Care",
    summary:
      "Lower back pain deserves precise routing, especially when movement or posture make it worse over time.",
    insight:
      "A spine specialist helps distinguish muscular strain from disc or nerve involvement before treatment escalates.",
    heroSummary:
      "Back pain does not need a maze. DirectCare gets you to spine care with a clear next step.",
    conditions: ["Muscular Strain", "Disc Irritation"],
    doctors: ["Dr Ritesh Sen", "Dr Laila Kapoor"],
    topDoctor: "Dr Ritesh Sen",
    topReason: "Direct spine triage with strong conservative recovery outcomes.",
    consultCost: "$90 - $155",
    recovery: "2 - 10 weeks",
    nextStep: "Spine consult + movement screen",
    availability: "2 specialists today",
    urgency: "Moderate",
    timeline: "2 - 8 weeks",
    totalCost: "$160 - $760",
    success: "87% with guided therapy",
    journey: {
      condition: "Muscular Strain",
      symptoms: "Lower back pain with movement or sitting",
      consultation: "Spine specialist assessment",
      diagnostics: "Physical exam, MRI only if red flags appear",
      treatment: "Pain control and rehab plan",
      recovery: "Function improves over several weeks",
    },
  },
  foot: {
    area: "Foot",
    keywords: ["foot", "heel", "ankle", "plantar"],
    specialty: "Podiatry",
    summary:
      "Foot pain usually improves faster when it goes straight to podiatry or a foot-and-ankle specialist.",
    insight:
      "Specialized foot care helps separate overuse injuries from structural issues quickly.",
    heroSummary:
      "Heel or foot pain often needs less guessing and more specialty precision.",
    conditions: ["Plantar Fasciitis", "Ankle Strain"],
    doctors: ["Dr Ishita Roy", "Dr Colin D'Souza"],
    topDoctor: "Dr Ishita Roy",
    topReason: "Great outcomes for overuse and gait-related injuries.",
    consultCost: "$75 - $135",
    recovery: "2 - 8 weeks",
    nextStep: "Foot and ankle consult",
    availability: "2 specialists tomorrow",
    urgency: "Low to moderate",
    timeline: "2 - 7 weeks",
    totalCost: "$130 - $540",
    success: "93% with early offloading",
    journey: {
      condition: "Plantar Fasciitis",
      symptoms: "Heel pain during first steps or after activity",
      consultation: "Podiatry assessment",
      diagnostics: "Movement and pressure evaluation",
      treatment: "Stretching, support, guided recovery plan",
      recovery: "Walking comfort returns over weeks",
    },
  },
  skin: {
    area: "Skin",
    keywords: ["skin", "rash", "itch", "acne", "eczema"],
    specialty: "Dermatology",
    summary:
      "Visible skin changes need direct dermatology access, especially when symptoms are spreading or persistent.",
    insight:
      "Dermatologists can often narrow the issue immediately from pattern, texture, and trigger history.",
    heroSummary:
      "Rashes and skin irritation are much easier to resolve when patients skip the generic queue.",
    conditions: ["Contact Dermatitis", "Eczema Flare"],
    doctors: ["Dr Mira Thomas", "Dr Aarav Gupta"],
    topDoctor: "Dr Mira Thomas",
    topReason: "High match for recurring irritation and allergy-linked cases.",
    consultCost: "$70 - $125",
    recovery: "4 days - 6 weeks",
    nextStep: "Dermatology consult + trigger review",
    availability: "4 specialists today",
    urgency: "Low unless spreading rapidly",
    timeline: "1 - 5 weeks",
    totalCost: "$100 - $420",
    success: "95% with targeted treatment",
    journey: {
      condition: "Contact Dermatitis",
      symptoms: "Itchy rash, redness, irritation after exposure",
      consultation: "Dermatologist reviews pattern and triggers",
      diagnostics: "Visual exam, testing only if needed",
      treatment: "Topicals, avoidance strategy, follow-up",
      recovery: "Skin settles progressively with treatment",
    },
  },
};

const defaultProfile = careProfiles.knee;

const elements = {
  input: document.querySelector("#symptom-input"),
  analyzeBtn: document.querySelector("#analyze-btn"),
  refreshBtn: document.querySelector("#refresh-insight"),
  examplePills: document.querySelectorAll(".example-pill"),
  areaPills: document.querySelectorAll(".area-pill"),
  hotspots: document.querySelectorAll(".body-hotspot"),
  heroConditionList: document.querySelector("#hero-condition-list"),
  urgencyPill: document.querySelector("#urgency-pill"),
  iqSpecialist: document.querySelector("#iq-specialist"),
  iqSummary: document.querySelector("#iq-summary"),
  iqCost: document.querySelector("#iq-cost"),
  iqRecovery: document.querySelector("#iq-recovery"),
  iqNextStep: document.querySelector("#iq-next-step"),
  iqAvailability: document.querySelector("#iq-availability"),
  microSpecialty: document.querySelector("#micro-specialty"),
  microAvailability: document.querySelector("#micro-availability"),
  microLanguage: document.querySelector("#micro-language"),
  microNote: document.querySelector("#micro-note"),
  insightSpecialist: document.querySelector("#insight-specialist"),
  insightDescription: document.querySelector("#insight-description"),
  insightCost: document.querySelector("#insight-cost"),
  insightUrgency: document.querySelector("#insight-urgency"),
  insightRecovery: document.querySelector("#insight-recovery"),
  insightNext: document.querySelector("#insight-next"),
  responseSpecialty: document.querySelector("#response-specialty"),
  responseConditions: document.querySelector("#response-conditions"),
  responseDoctors: document.querySelector("#response-doctors"),
  selectedArea: document.querySelector("#selected-area"),
  areaSpecialty: document.querySelector("#area-specialty"),
  areaSummary: document.querySelector("#area-summary"),
  areaNextStep: document.querySelector("#area-next-step"),
  areaConsultFee: document.querySelector("#area-consult-fee"),
  areaTopDoctor: document.querySelector("#area-top-doctor"),
  areaTopReason: document.querySelector("#area-top-reason"),
  journeyCondition: document.querySelector("#journey-condition"),
  journeyTimeline: document.querySelector("#journey-timeline"),
  journeyCost: document.querySelector("#journey-cost"),
  journeySuccess: document.querySelector("#journey-success"),
  journeySymptoms: document.querySelector("#journey-symptoms"),
  journeyConsultation: document.querySelector("#journey-consultation"),
  journeyDiagnostics: document.querySelector("#journey-diagnostics"),
  journeyTreatment: document.querySelector("#journey-treatment"),
  journeyRecovery: document.querySelector("#journey-recovery-step"),
};

function getProfileFromText(text) {
  const normalized = text.trim().toLowerCase();

  if (!normalized) {
    return defaultProfile;
  }

  let bestMatch = defaultProfile;
  let highestScore = 0;

  Object.values(careProfiles).forEach((profile) => {
    const score = profile.keywords.reduce((total, keyword) => {
      return total + (normalized.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > highestScore) {
      highestScore = score;
      bestMatch = profile;
    }
  });

  return highestScore === 0 ? defaultProfile : bestMatch;
}

function renderList(container, items, type = "check") {
  container.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    if (type === "doctor") {
      li.className = "";
    }
    container.appendChild(li);
  });
}

function setActiveArea(area) {
  elements.areaPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.area === area);
  });

  elements.hotspots.forEach((spot) => {
    spot.classList.toggle("active", spot.dataset.area === area);
  });
}

function renderConditionButtons(profile) {
  elements.heroConditionList.innerHTML = "";

  profile.conditions.forEach((condition, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `condition-tag${index === 0 ? " active" : ""}`;
    button.dataset.condition = condition;
    button.textContent = condition;
    button.addEventListener("click", () => {
      document.querySelectorAll(".condition-tag").forEach((tag) => {
        tag.classList.toggle("active", tag === button);
      });
      updateJourney(profile, condition);
    });
    elements.heroConditionList.appendChild(button);
  });
}

function updateJourney(profile, activeCondition) {
  const isPrimary = activeCondition === profile.journey.condition || !activeCondition;
  const secondary = profile.conditions.find((condition) => condition !== profile.journey.condition);

  elements.journeyCondition.textContent = activeCondition || profile.journey.condition;
  elements.journeyTimeline.textContent = profile.timeline;
  elements.journeyCost.textContent = profile.totalCost;
  elements.journeySuccess.textContent = profile.success;
  elements.journeySymptoms.textContent = isPrimary
    ? profile.journey.symptoms
    : `${activeCondition} symptoms with similar presentation`;
  elements.journeyConsultation.textContent = profile.journey.consultation;
  elements.journeyDiagnostics.textContent = profile.journey.diagnostics;
  elements.journeyTreatment.textContent = isPrimary
    ? profile.journey.treatment
    : `Targeted treatment plan for ${activeCondition || secondary}`;
  elements.journeyRecovery.textContent = profile.journey.recovery;
}

function updateDoctorSpotlight(profile) {
  elements.microAvailability.textContent = profile.topDoctor;
  elements.microNote.textContent = `98% specialist match for ${profile.area.toLowerCase()} symptoms.`;
  elements.microLanguage.textContent = profile.area === "Knee" ? "English, Hindi" : "Direct availability";
}

function updateUI(profile) {
  elements.urgencyPill.textContent = `${profile.urgency} urgency`;
  elements.iqSpecialist.textContent = profile.specialty;
  elements.iqSummary.textContent = profile.heroSummary;
  elements.iqCost.textContent = profile.consultCost;
  elements.iqRecovery.textContent = profile.recovery;
  elements.iqNextStep.textContent = profile.nextStep;
  elements.iqAvailability.textContent = profile.availability;
  elements.microSpecialty.textContent = profile.specialty;
  elements.insightSpecialist.textContent = profile.specialty;
  elements.insightDescription.textContent = profile.insight;
  elements.insightCost.textContent = profile.consultCost;
  elements.insightUrgency.textContent = profile.urgency;
  elements.insightRecovery.textContent = profile.recovery;
  elements.insightNext.textContent = profile.nextStep;
  elements.responseSpecialty.textContent = profile.specialty;
  renderList(elements.responseConditions, profile.conditions);
  renderList(elements.responseDoctors, profile.doctors);
  elements.selectedArea.textContent = profile.area;
  elements.areaSpecialty.textContent = profile.specialty;
  elements.areaSummary.textContent = profile.summary;
  elements.areaNextStep.textContent = profile.nextStep;
  elements.areaConsultFee.textContent = profile.consultCost;
  elements.areaTopDoctor.textContent = profile.topDoctor;
  elements.areaTopReason.textContent = profile.topReason;
  renderConditionButtons(profile);
  updateJourney(profile, profile.journey.condition);
  updateDoctorSpotlight(profile);
  setActiveArea(profile.area);
}

function handleProfileSelection(profile, presetText = "") {
  updateUI(profile);
  if (presetText) {
    elements.input.value = presetText;
  }
}

function analyzeInput() {
  const profile = getProfileFromText(elements.input.value);
  updateUI(profile);
}

elements.examplePills.forEach((button) => {
  button.addEventListener("click", () => {
    const text = button.dataset.example || "";
    const profile = getProfileFromText(text);
    handleProfileSelection(profile, text);
  });
});

elements.areaPills.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.area.toLowerCase();
    const profile = Object.values(careProfiles).find((item) => item.area.toLowerCase() === key);
    if (profile) {
      handleProfileSelection(profile, `I have ${profile.area.toLowerCase()} pain`);
    }
  });
});

elements.hotspots.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.area.toLowerCase();
    const profile = Object.values(careProfiles).find((item) => item.area.toLowerCase() === key);
    if (profile) {
      handleProfileSelection(profile, `I have ${profile.area.toLowerCase()} pain`);
    }
  });
});

elements.analyzeBtn.addEventListener("click", analyzeInput);
elements.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    analyzeInput();
  }
});

elements.refreshBtn.addEventListener("click", () => {
  const profiles = Object.values(careProfiles);
  const currentProfile = getProfileFromText(elements.input.value);
  const currentIndex = profiles.findIndex((profile) => profile.area === currentProfile.area);
  const nextProfile = profiles[(currentIndex + 1) % profiles.length];
  handleProfileSelection(nextProfile, `I have ${nextProfile.area.toLowerCase()} pain`);
});

updateUI(defaultProfile);
