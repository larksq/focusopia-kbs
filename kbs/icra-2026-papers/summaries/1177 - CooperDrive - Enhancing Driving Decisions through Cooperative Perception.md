---
doc_type: short
full_text: sources/1177 - CooperDrive - Enhancing Driving Decisions through Cooperative Perception.md
---

# 1177. CooperDrive: Enhancing Driving Decisions through Cooperative Perception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CooperDrive: Enhancing Driving Decisions through Cooperative Perception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.14454v1
- PDF: https://arxiv.org/pdf/2604.14454v1

## Abstract-backed summary

Autonomous vehicles equipped with robust onboard perception, localization, and planning still face
limitations in occlusion and non-line-of-sight (NLOS) scenarios, where delayed reactions can
increase collision risk. We propose CooperDrive, a cooperative perception framework that augments
situational awareness and enables earlier, safer driving decisions. CooperDrive offers two key
advantages: (i) each vehicle retains its native perception, localization, and planning stack, and
(ii) a lightweight object-level sharing and fusion strategy bridges perception and planning.
Specifically, CooperDrive reuses detector Bird's-Eye View (BEV) features to estimate accurate
vehicle poses without additional heavy encoders, thereby reconstructing BEV representations and
feeding the planner with low latency. On the planning side, CooperDrive leverages the expanded
object set to anticipate potential conflicts earlier and adjust speed and trajectory proactively,
thereby transforming reactive behaviors into predictive and safer driving decisions. Real-world
closed-loop tests at occlusion-heavy NLOS intersections demonstrate that CooperDrive increases
reaction lead time, minimum time-to-collision (TTC), and stopping margin, while requiring only 90
kbps bandwidth and maintaining an average end-to-end latency of 89 ms.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/closed-loop|Closed Loop]]

## Source note

- [[sources/1177 - CooperDrive - Enhancing Driving Decisions through Cooperative Perception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Deyuan Qu, Qi Chen, Takayuki Shimizu, Onur Altintas

