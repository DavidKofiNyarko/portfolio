export interface SectionMeta {
  id: string;
  label: string;
  page: string;
}

export const sections: SectionMeta[] = [
  { id: "cover", label: "Cover", page: "01" },
  { id: "summary", label: "Executive Summary", page: "02" },
  { id: "competencies", label: "Competencies", page: "03" },
  { id: "stack", label: "Tech Stack", page: "04" },
  { id: "process", label: "Process", page: "05" },
  { id: "omni-platform", label: "Omni Media Platform", page: "06–07" },
  { id: "omni-api", label: "Omni Media API", page: "08–09" },
  { id: "buzz", label: "Buzz Platform", page: "10–11" },
  { id: "payment-engine", label: "Payment Engine", page: "12–13" },
  { id: "agripath", label: "AgriPath", page: "14–15" },
  { id: "clinic", label: "Kent Community Hospital", page: "16" },
  { id: "principles", label: "Architecture Principles", page: "17" },
  { id: "infrastructure", label: "Infrastructure", page: "18" },
  { id: "highlights", label: "Highlights", page: "19" },
  { id: "contact", label: "Contact", page: "20" },
];
