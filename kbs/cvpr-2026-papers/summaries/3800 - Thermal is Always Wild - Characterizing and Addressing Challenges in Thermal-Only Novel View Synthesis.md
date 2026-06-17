---
doc_type: short
full_text: sources/3800 - Thermal is Always Wild - Characterizing and Addressing Challenges in Thermal-Only Novel View Synthesis.md
---

# 3800. Thermal is Always Wild: Characterizing and Addressing Challenges in Thermal-Only Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thermal is Always Wild: Characterizing and Addressing Challenges in Thermal-Only Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Aydin_Thermal_is_Always_Wild_Characterizing_and_Addressing_Challenges_in_Thermal-Only_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Aydin_Thermal_is_Always_Wild_Characterizing_and_Addressing_Challenges_in_Thermal-Only_CVPR_2026_paper.pdf

## Abstract-backed summary

Thermal cameras provide reliable visibility in darkness and adverse conditions, but thermal imagery
remains significantly harder to use for novel view synthesis (NVS) than visible-light images. This
difficulty stems primarily from two characteristics of affordable thermal sensors. First, thermal
images have extremely low dynamic range, which weakens appearance cues and limits the gradients
available for optimization. Second, thermal data exhibit rapid frame-to-frame photometric
fluctuations together with slow radiometric drift, both of which destabilize correspondence
estimation and create high-frequency floater artifacts during view synthesis, particularly when no
RGB guidance (beyond camera pose) is available. Guided by these observations, we introduce a
lightweight preprocessing and splatting pipeline that expands usable dynamic range and stabilizes
per-frame photometry. Our approach achieves state-of-the-art performance across thermal-only NVS
benchmarks, without requiring any dataset-specific tuning.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3800 - Thermal is Always Wild - Characterizing and Addressing Challenges in Thermal-Only Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Aydin, M. Kerem, Saragadam, Vishwanath, Alexander, Emma

