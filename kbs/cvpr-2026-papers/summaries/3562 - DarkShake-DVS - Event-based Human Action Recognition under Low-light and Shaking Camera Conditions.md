---
doc_type: short
full_text: sources/3562 - DarkShake-DVS - Event-based Human Action Recognition under Low-light and Shaking Camera Conditions.md
---

# 3562. DarkShake-DVS: Event-based Human Action Recognition under Low-light and Shaking Camera Conditions

**Source type:** CVPR 2026 accepted paper
**Paper title:** DarkShake-DVS: Event-based Human Action Recognition under Low-light and Shaking Camera Conditions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_DarkShake-DVS_Event-based_Human_Action_Recognition_under_Low-light_and_Shaking_Camera_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_DarkShake-DVS_Event-based_Human_Action_Recognition_under_Low-light_and_Shaking_Camera_CVPR_2026_paper.pdf

## Abstract-backed summary

Human Action Recognition (HAR) is a fundamental computer vision task with diverse real-world
applications. Practical deployments often involve low-light environments and unconstrained 6-DoF
camera motion, conditions that degrade visual quality, disrupt temporal coherence, and compromise
reliability of existing methods. Event cameras, with high low-light sensitivity and
microsecond-level temporal resolution, paired with an inertial measurement unit (IMU), present a
promising solution. However, current research faces two key challenges: absence of a benchmark
integrating low-light conditions, 6-DoF motion, and synchronized IMU data; and lack of effective
motion compensation techniques. To address these, we propose Event-IMU Stabilized HAR (EIS-HAR),
with two modules. The first is an EIS module that reduces motion blur via a non-linear warping
function to reconstruct a motion-compensated input. The second is a HAR module with a four-stage
hybrid architecture to efficiently extract spatiotemporal features for accurate action recognition.
To alleviate data scarcity, we introduce DarkShake-DVS, the first large-scale event-based HAR
benchmark that includes 18,041 real-world clips captured in low light and intense 6-DoF motion,
supplemented by synchronized IMU data. Extensive experiments on three datasets demonstrate
consistent superiority of EIS-HAR over state-of-the-art methods.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3562 - DarkShake-DVS - Event-based Human Action Recognition under Low-light and Shaking Camera Conditions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Jiaqi, Xu, Qinfu, Pan, Liyuan

