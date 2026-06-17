---
doc_type: short
full_text: sources/0929 - Continuous Exposure-Time Modeling for Realistic Atmospheric Turbulence Synthesis.md
---

# 0929. Continuous Exposure-Time Modeling for Realistic Atmospheric Turbulence Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Continuous Exposure-Time Modeling for Realistic Atmospheric Turbulence Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Continuous_Exposure-Time_Modeling_for_Realistic_Atmospheric_Turbulence_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Continuous_Exposure-Time_Modeling_for_Realistic_Atmospheric_Turbulence_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Atmospheric turbulence significantly degrades long-range imaging by introducing geometric warping
and exposure-time-dependent blur, which adversely affects both visual quality and the performance of
high-level vision tasks. Existing methods for synthesizing turbulence effects often oversimplify the
relationship between blur and exposure-time, typically assuming fixed or binary exposure settings.
This leads to unrealistic synthetic data and limited generalization capability of trained models. To
address this gap, we revisit the modulation transfer function (MTF) formulation and propose a novel
Exposure-Time-dependent MTF (ET-MTF) that models blur as a continuous function of exposure-time. For
blur synthesis, we derive a tilt-invariant point spread function (PSF) from the ET-MTF, which, when
integrated with a spatially varying blur-width field, provides a comprehensive and physically
accurate characterization of turbulence-induced blur. Building on this synthesis pipeline, we
construct ET-Turb, a large-scale synthetic turbulence dataset that explicitly incorporates
continuous exposure-time modeling across diverse optical and atmospheric conditions. The dataset
comprises 5,083 videos (2,005,835 frames), partitioned into 3,988 training and 1,095 test videos.
Extensive experiments demonstrate that models trained on ET-Turb produce more realistic restorations
and achieve superior generalization on real-world turbulence data compared to those trained on other
datasets. The dataset is publicly available at: github.com/Jun-Wei-Zeng/ET-Turb.

## Key concepts

- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/0929 - Continuous Exposure-Time Modeling for Realistic Atmospheric Turbulence Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Junwei, Liang, Dong, Huang, Sheng-Jun, Zhan, Kun, Chen, Songcan

