---
doc_type: short
full_text: sources/0285 - ST4R-Splat - Spatio-Temporal Referring Segmentation in 4D Gaussian Splatting.md
---

# 0285. ST4R-Splat: Spatio-Temporal Referring Segmentation in 4D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** ST4R-Splat: Spatio-Temporal Referring Segmentation in 4D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_ST4R-Splat_Spatio-Temporal_Referring_Segmentation_in_4D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_ST4R-Splat_Spatio-Temporal_Referring_Segmentation_in_4D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding objects in dynamic 4D environments via natural language is crucial yet underexplored.
While existing methods focus on static 3D referring segmentation or open-vocabulary 4D querying,
they struggle to ground complex spatio-temporal referring expressions in explicit 4D
reconstructions. We introduce Spatio-Temporal Referring Segmentation in 4D Gaussian Splatting
(STRS-4DGS), a novel task aiming to jointly identify and segment a target instance across space and
time given a referring expression. To tackle this, we propose ST4R-Splat, the first framework for
STRS-4DGS. Specifically, our framework incorporates an Instance-Aware 4D Gaussian Referring Field
that assigns time-invariant embeddings for robust spatial grounding, and an Instance-Level Temporal
State Mapping module that enables view-independent temporal localization directly in feature space.
To provide rich spatio-temporal semantic supervision, we develop an automatic, MLLM-based captioning
pipeline that generates decoupled spatial and temporal textual descriptions. Evaluated on our newly
constructed STRS-4DGS benchmark, our method significantly outperforms adapted state-of-the-art
baselines across both time-agnostic and time-sensitive metrics, establishing a strong foundation for
language-driven 4D scene understanding.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0285 - ST4R-Splat - Spatio-Temporal Referring Segmentation in 4D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Meng, Yuming, Wu, Dong, Zha, Hongbin

