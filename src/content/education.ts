/**
 * ============================================================================
 *  EDUCATION & FINAL YEAR PROJECT
 *  TODO: fill "tools" and "results" for the final year project
 *  (e.g. "Python", "YOLO", "OpenCV", "Raspberry Pi"). Empty lists are hidden.
 * ============================================================================
 */
import type { AcademicProject, EducationItem } from "./types";

export const education: EducationItem[] = [
  {
    institution: "Mirpur University of Science & Technology (MUST)",
    degree: "BS Computer Systems Engineering (CSE)",
    period: "Nov 2017 — Dec 2021",
    location: "Pakistan",
  },
  {
    institution: "Chinar Science & Computer College",
    degree: "F.Sc (Pre-Engineering)",
    period: "2015 — 2017",
    location: "Pakistan",
  },
];

export const finalYearProject: AcademicProject = {
  title: "AI & ML Based Object Detection and Warning System",
  label: "Final Year Project · Academic",
  overview:
    "An intelligent monitoring system that detects and recognises objects in a camera feed using machine learning, evaluates what it sees, and raises a warning when a condition of interest is detected.",
  concepts: [
    { title: "AI-powered detection", description: "Locates objects of interest in each video frame.", icon: "ScanEye" },
    { title: "ML-based recognition", description: "Classifies detected objects using a trained model.", icon: "Brain" },
    { title: "Real-time processing", description: "Analyses a live feed frame by frame.", icon: "Camera" },
    { title: "Warning mechanism", description: "Triggers an alert when a monitored condition occurs.", icon: "Bell" },
  ],
  flow: [
    { label: "Camera feed", icon: "Camera" },
    { label: "Detection", icon: "ScanEye" },
    { label: "Recognition", icon: "Brain" },
    { label: "Evaluate", icon: "Target" },
    { label: "Warning", icon: "Siren" },
  ],
  tools: [],
  results: [],
};
