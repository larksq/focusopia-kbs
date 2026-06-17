---
doc_type: short
full_text: sources/3549 - LEAD - Minimizing Learner-Expert Asymmetry in End-to-End Driving.md
---

# 3549. LEAD: Minimizing Learner-Expert Asymmetry in End-to-End Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** LEAD: Minimizing Learner-Expert Asymmetry in End-to-End Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_LEAD_Minimizing_Learner-Expert_Asymmetry_in_End-to-End_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_LEAD_Minimizing_Learner-Expert_Asymmetry_in_End-to-End_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Simulators can generate virtually unlimited driving data, yet imitation learning policies in
simulation still struggle to achieve robust closed-loop performance. Motivated by this gap, we
empirically study how misalignment between privileged expert demonstrations and sensor-based student
observations can limit the effectiveness of imitation learning. More precisely, experts have
significantly higher visibility (e.g., ignoring occlusions) and far lower uncertainty (e.g., knowing
other vehicles' actions), making them difficult to imitate reliably. Furthermore, navigational
intent (i.e., the route to follow) is under-specified in student models at test time via only a
single target point. We demonstrate that these asymmetries can measurably limit driving performance
in CARLA and offer practical interventions to address them. After careful modifications to narrow
the gaps between expert and student, our TransFuser v6 (TFv6) student policy achieves a new state of
the art on all major publicly available CARLA closed-loop benchmarks, reaching 95 DS on Bench2Drive
and more than doubling prior performances on Longest6 v2 and Town13. Additionally, by integrating
perception supervision from our dataset into a shared sim-to-real pipeline, we show consistent gains
on the NAVSIM and Waymo Vision-Based End-to-End driving benchmarks. Our code, data, and models are
publicly available at https://github.com/kesai-labs/lead.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]

## Source note

- [[sources/3549 - LEAD - Minimizing Learner-Expert Asymmetry in End-to-End Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Long, Fauth, Micha, Jaeger, Bernhard, Dauner, Daniel, Igl, Maximilian, Geiger, Andreas, Chitta, Kashyap

