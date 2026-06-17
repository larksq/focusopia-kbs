---
doc_type: short
full_text: sources/3968 - Detecting Unknown Objects via Energy-based Separation for Open World Object Detection.md
---

# 3968. Detecting Unknown Objects via Energy-based Separation for Open World Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Detecting Unknown Objects via Energy-based Separation for Open World Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Heo_Detecting_Unknown_Objects_via_Energy-based_Separation_for_Open_World_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_Detecting_Unknown_Objects_via_Energy-based_Separation_for_Open_World_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we tackle the problem of Open World Object Detection (OWOD). This challenging scenario
requires the detector to incrementally learn to classify known objects without forgetting while
identifying unknown objects without supervision. Previous OWOD methods have enhanced the unknown
discovery process and employed memory replay to mitigate catastrophic forgetting. However, since
existing methods heavily rely on the detector's known class predictions for detecting unknown
objects, they struggle to effectively learn and recognize unknown object representations. Moreover,
while memory replay mitigates forgetting of old classes, it often sacrifices the knowledge of newly
learned classes. To resolve these limitations, we propose DEUS (Detecting Unknowns via energy-based
Separation), a novel framework that addresses the challenges of Open World Object Detection. DEUS
consists of Equiangular Tight Frame (ETF)-Subspace Unknown Separation (EUS) and an Energy-based
Known Distinction (EKD) loss. EUS leverages ETF-based geometric properties to create orthogonal
subspaces, enabling cleaner separation between known and unknown object representations. Unlike
prior energy-based approaches that consider only the known space, EUS utilizes energies from both
spaces to better capture distinct patterns of unknown objects. Furthermore, EKD loss enforces the
separation between previous and current classifiers, thus minimizing knowledge interference between
previous and newly learned classes during memory replay. We thoroughly validate DEUS on OWOD
benchmarks, demonstrating outstanding performance improvements in unknown detection while
maintaining competitive known class performance.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/incremental-object-detection|Incremental Object Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]

## Source note

- [[sources/3968 - Detecting Unknown Objects via Energy-based Separation for Open World Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Heo, Jun-Woo, Park, Keonhee, Park, Gyeong-Moon

