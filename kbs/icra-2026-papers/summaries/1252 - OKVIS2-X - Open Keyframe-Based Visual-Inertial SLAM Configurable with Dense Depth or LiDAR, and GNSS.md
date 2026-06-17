---
doc_type: short
full_text: sources/1252 - OKVIS2-X - Open Keyframe-Based Visual-Inertial SLAM Configurable with Dense Depth or LiDAR, and GNSS.md
---

# 1252. OKVIS2-X: Open Keyframe-Based Visual-Inertial SLAM Configurable with Dense Depth or LiDAR, and GNSS

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OKVIS2-X: Open Keyframe-Based Visual-Inertial SLAM Configurable with Dense Depth or LiDAR, and GNSS
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.04612v1
- PDF: https://arxiv.org/pdf/2510.04612v1

## Abstract-backed summary

To empower mobile robots with usable maps as well as highest state estimation accuracy and
robustness, we present OKVIS2-X: a state-of-the-art multi-sensor Simultaneous Localization and
Mapping (SLAM) system building dense volumetric occupancy maps, while scalable to large environments
and operating in realtime. Our unified SLAM framework seamlessly integrates different sensor
modalities: visual, inertial, measured or learned depth, LiDAR and Global Navigation Satellite
System (GNSS) measurements. Unlike most state-of-the-art SLAM systems, we advocate using dense
volumetric map representations when leveraging depth or range-sensing capabilities. We employ an
efficient submapping strategy that allows our system to scale to large environments, showcased in
sequences of up to 9 kilometers. OKVIS2-X enhances its accuracy and robustness by tightly-coupling
the estimator and submaps through map alignment factors. Our system provides globally consistent
maps, directly usable for autonomous navigation. To further improve the accuracy of OKVIS2-X, we
also incorporate the option of performing online calibration of camera extrinsics. Our system
achieves the highest trajectory accuracy in EuRoC against state-of-the-art alternatives, outperforms
all competitors in the Hilti22 VI-only benchmark, while also proving competitive in the LiDAR
version, and showcases state of the art accuracy in the diverse and large-scale sequences from the
VBR dataset.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/1252 - OKVIS2-X - Open Keyframe-Based Visual-Inertial SLAM Configurable with Dense Depth or LiDAR, and GNSS]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Simon Boche, Jaehyung Jung, Sebastián Barbas Laina, Stefan Leutenegger

