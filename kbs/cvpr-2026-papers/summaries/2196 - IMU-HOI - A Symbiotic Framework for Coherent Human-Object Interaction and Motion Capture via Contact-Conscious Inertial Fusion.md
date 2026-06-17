---
doc_type: short
full_text: sources/2196 - IMU-HOI - A Symbiotic Framework for Coherent Human-Object Interaction and Motion Capture via Contact-Conscious Inertial Fusion.md
---

# 2196. IMU-HOI: A Symbiotic Framework for Coherent Human-Object Interaction and Motion Capture via Contact-Conscious Inertial Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** IMU-HOI: A Symbiotic Framework for Coherent Human-Object Interaction and Motion Capture via Contact-Conscious Inertial Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_IMU-HOI_A_Symbiotic_Framework_for_Coherent_Human-Object_Interaction_and_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_IMU-HOI_A_Symbiotic_Framework_for_Coherent_Human-Object_Interaction_and_Motion_CVPR_2026_paper.pdf

## Abstract-backed summary

Capturing full-body human motion with object interactions is crucial for AR/VR and robotics
applications, yet it remains challenging for conventional vision-based methods due to occlusions and
constrained capture volumes. Inertial measurement units (IMUs) offer a compelling alternative
without line-of-sight requirements, but existing IMU-based motion capture assumes an isolated human
and ignores object contacts and dynamics. To bridge this gap, we present IMU-HOI, a novel framework
that jointly recovers full-body human pose and 6-DoF object trajectory from sparse IMUs on the body
and object, explicitly modeling human-object Interaction.Our approach first infers probabilistic
hand-object contacts directly from IMU streams and uses them as a high-level signal to route between
kinematic and inertial reasoning. These contact cues drive a three-stage fusion pipeline that
refines human pose and root translation, and fuses hand-based forward kinematics with object-IMU
integration for object motion, yielding coherent, drift-resilient trajectories for both human and
object. Experiments on challenging human-object interaction scenarios demonstrate substantial
accuracy gains over prior inertial motion capture methods. Moreover, IMU-HOI can be plugged into
existing sparse-IMU mocap backbones with minimal changes, effectively extending the scope of purely
inertial motion capture from isolated humans to full human-object interaction and joint motion
estimation.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/2196 - IMU-HOI - A Symbiotic Framework for Coherent Human-Object Interaction and Motion Capture via Contact-Conscious Inertial Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Lizhou, Xia, Songpengcheng, Lai, Zengyuan, Sun, Lan, Yang, Jiarui, Pei, Ling

