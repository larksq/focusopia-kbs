---
doc_type: short
full_text: sources/3495 - SABER - Spatially Consistent 3D Universal Adversarial Objects for BEV Detectors.md
---

# 3495. SABER: Spatially Consistent 3D Universal Adversarial Objects for BEV Detectors

**Source type:** CVPR 2026 accepted paper
**Paper title:** SABER: Spatially Consistent 3D Universal Adversarial Objects for BEV Detectors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SABER_Spatially_Consistent_3D_Universal_Adversarial_Objects_for_BEV_Detectors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SABER_Spatially_Consistent_3D_Universal_Adversarial_Objects_for_BEV_Detectors_CVPR_2026_paper.pdf

## Abstract-backed summary

Adversarial robustness of BEV 3D object detectors is critical for autonomous driving (AD). Existing
invasive attacks require altering the target vehicle itself (e.g. attaching patches), making them
unrealistic and impractical for real-world evaluation. While non-invasive attacks that place
adversarial objects in the environment are more practical, current methods still lack the multi-view
and temporal consistency needed for physically plausible threats. In this paper, we present the
first framework for generating universal, non-invasive, and 3D consistent adversarial objects that
expose fundamental vulnerabilities for BEV 3D object detectors. Instead of modifying target
vehicles, our method inserts rendered objects into scenes with an occlusion-aware module that
enforces physical plausibility across views and time. To maintain attack effectiveness across views
and frames, we optimize adversarial object appearance using a BEV spatial feature-guided
optimization strategy that attacks the detector's internal representations. Extensive experiments
demonstrate that our learned universal adversarial objects can consistently degrade multiple BEV
detectors from various viewpoints and distances. More importantly, the new environment-manipulation
attack paradigm exposes models' over-reliance on contextual cues and provides a practical pipeline
for robustness evaluation in AD systems.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]

## Source note

- [[sources/3495 - SABER - Spatially Consistent 3D Universal Adversarial Objects for BEV Detectors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Aixuan, Xiang, Mochu, Hou, Bosen, Wan, Zhexiong, Zhang, Jing, Dai, Yuchao

