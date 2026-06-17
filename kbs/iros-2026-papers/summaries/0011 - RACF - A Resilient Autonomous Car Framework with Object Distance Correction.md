---
doc_type: short
full_text: sources/0011 - RACF - A Resilient Autonomous Car Framework with Object Distance Correction.md
---

# 0011. RACF: A Resilient Autonomous Car Framework with Object Distance Correction

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** RACF: A Resilient Autonomous Car Framework with Object Distance Correction
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.12418v1
- PDF: https://arxiv.org/pdf/2604.12418v1

## Abstract-backed summary

Autonomous vehicles are increasingly deployed in safety-critical applications, where sensing
failures or cyberphysical attacks can lead to unsafe operations resulting in human loss and/or
severe physical damages. Reliable real-time perception is therefore critically important for their
safe operations and acceptability. For example, vision-based distance estimation is vulnerable to
environmental degradation and adversarial perturbations, and existing defenses are often reactive
and too slow to promptly mitigate their impacts on safe operations. We present a Resilient
Autonomous Car Framework (RACF) that incorporates an Object Distance Correction Algorithm (ODCA) to
improve perception-layer robustness through redundancy and diversity across a depth camera, LiDAR,
and physics-based kinematics. Within this framework, when obstacle distance estimation produced by
depth camera is inconsistent, a cross-sensor gate activates the correction algorithm to fix the
detected inconsistency. We have experiment with the proposed resilient car framework and evaluate
its performance on a testbed implemented using the Quanser QCar 2 platform. The presented framework
achieved up to 35% RMSE reduction under strong corruption and improves stop compliance and braking
latency, while operating in real time. These results demonstrate a practical and lightweight
approach to resilient perception for safety-critical autonomous driving

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-while|Autonomous Driving While]]
- [[concepts/autonomous-driving-while-end|Autonomous Driving While End]]

## Source note

- [[sources/0011 - RACF - A Resilient Autonomous Car Framework with Object Distance Correction]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Chieh Tsai, Hossein Rastgoftar, Salim Hariri

