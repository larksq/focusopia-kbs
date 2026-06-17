---
doc_type: short
full_text: sources/0626 - BIM-Informed Visual SLAM for Construction Monitoring.md
---

# 0626. BIM-Informed Visual SLAM for Construction Monitoring

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BIM-Informed Visual SLAM for Construction Monitoring
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13972v2
- PDF: https://arxiv.org/pdf/2509.13972v2

## Abstract-backed summary

Simultaneous Localization and Mapping (SLAM) is a key tool for monitoring construction sites, where
aligning the evolving as-built state with the as-planned design enables early error detection and
reduces costly rework. LiDAR-based SLAM achieves high geometric precision, but its sensors are
typically large and power-demanding, limiting their use on portable platforms. Visual SLAM offers a
practical alternative with lightweight cameras already embedded in most mobile devices. however,
visually mapping construction environments remains challenging: repetitive layouts, occlusions, and
incomplete or low-texture structures often cause drift in the trajectory map. To mitigate this, we
propose an RGB-D SLAM system that incorporates the Building Information Model (BIM) as structural
prior knowledge. Instead of relying solely on visual cues, our system continuously establishes
correspondences between detected wall and their BIM counterparts, which are then introduced as
constraints in the back-end optimization. The proposed method operates in real time and has been
validated on real construction sites, reducing trajectory error by an average of 23.71% and map RMSE
by 7.14% compared to visual SLAM baselines. These results demonstrate that BIM constraints enable
reliable alignment of the digital plan with the as-built scene, even under partially constructed
conditions.

## Key concepts

- [[concepts/environments-remains|Environments Remains]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0626 - BIM-Informed Visual SLAM for Construction Monitoring]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Asier Bikandi-Noya, Miguel Fernandez-Cortizas, Muhammad Shaheer, Ali Tourani, Holger Voos, Jose Luis Sanchez-Lopez

