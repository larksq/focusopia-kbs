---
doc_type: short
full_text: sources/1031 - Ground Reaction Inertial Poser - Physics-based Human Motion Capture from Sparse IMUs and Insole Pressure Sensors.md
---

# 1031. Ground Reaction Inertial Poser: Physics-based Human Motion Capture from Sparse IMUs and Insole Pressure Sensors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ground Reaction Inertial Poser: Physics-based Human Motion Capture from Sparse IMUs and Insole Pressure Sensors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hori_Ground_Reaction_Inertial_Poser_Physics-based_Human_Motion_Capture_from_Sparse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hori_Ground_Reaction_Inertial_Poser_Physics-based_Human_Motion_Capture_from_Sparse_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Ground Reaction Inertial Poser (GRIP), a method that reconstructs physically plausible
human motion using four wearable devices. Unlike conventional IMU-only approaches, GRIP combines IMU
signals with foot pressure data to capture both body dynamics and ground interactions. Furthermore,
rather than relying solely on kinematic estimation, GRIP uses a digital twin of a person, in the
form of a synthetic humanoid in a physics simulator, to reconstruct realistic and physically
plausible motion. At its core, GRIP consists of two modules: KinematicsNet, which estimates body
poses and velocities from sensor data, and DynamicsNet, which controls the humanoid in the simulator
using the residual between the KinematicsNet prediction and the simulated humanoid state. To enable
robust training and fair evaluation, we introduce a large-scale dataset, Pressure and Inertial
Sensing for Human Motion and Interaction (PRISM), that captures diverse human motions with
synchronized IMUs and insole pressure sensors. Experimental results show that GRIP outperforms
existing IMU-only and IMU-pressure fusion methods across all evaluated datasets, achieving higher
global pose accuracy and improved physical consistency.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]

## Source note

- [[sources/1031 - Ground Reaction Inertial Poser - Physics-based Human Motion Capture from Sparse IMUs and Insole Pressure Sensors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hori, Ryosuke, Song, Jyun-Ting, Luo, Zhengyi, Cao, Jinkun, Shin, Soyong, Saito, Hideo, Kitani, Kris

