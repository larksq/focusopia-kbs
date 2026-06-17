---
doc_type: short
full_text: sources/2054 - E-3DPSM - A State Machine for Event-based Egocentric 3D Human Pose Estimation.md
---

# 2054. E-3DPSM: A State Machine for Event-based Egocentric 3D Human Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** E-3DPSM: A State Machine for Event-based Egocentric 3D Human Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deshmukh_E-3DPSM_A_State_Machine_for_Event-based_Egocentric_3D_Human_Pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deshmukh_E-3DPSM_A_State_Machine_for_Event-based_Egocentric_3D_Human_Pose_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras offer multiple advantages in monocular egocentric 3D human pose estimation from
head-mounted devices, such as millisecond temporal resolution, high dynamic range, and negligible
motion blur. Existing methods effectively leverage these properties, but suffer from low 3D
estimation accuracy, insufficient in many applications (e.g., immersive VR/AR). This is due to the
design not being fully tailored towards event streams (e.g., their asynchronous and continuous
nature), leading to high sensitivity to self-occlusions and temporal jitter in the estimates. This
paper rethinks the setting and introduces E-3DPSM, an event-driven continuous pose state machine for
event-based egocentric 3D human pose estimation. E-3DPSM aligns continuous human motion with
fine-grained event dynamics; it evolves latent states and predicts continuous changes in 3D joint
positions associated with observed events, which are fused with direct 3D human pose predictions,
leading to stable and drift-free final 3D pose reconstructions. E-3DPSM runs in real-time at 80 Hz
on a single workstation and sets a new state of the art in experiments on two benchmarks, improving
accuracy by up to 19% (MPJPE) and temporal stability by up to 2.7x.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]

## Source note

- [[sources/2054 - E-3DPSM - A State Machine for Event-based Egocentric 3D Human Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deshmukh, Mayur, Akada, Hiroyasu, Rhodin, Helge, Theobalt, Christian, Golyanik, Vladislav

