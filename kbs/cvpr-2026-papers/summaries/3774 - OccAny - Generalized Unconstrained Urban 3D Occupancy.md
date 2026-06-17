---
doc_type: short
full_text: sources/3774 - OccAny - Generalized Unconstrained Urban 3D Occupancy.md
---

# 3774. OccAny: Generalized Unconstrained Urban 3D Occupancy

**Source type:** CVPR 2026 accepted paper
**Paper title:** OccAny: Generalized Unconstrained Urban 3D Occupancy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_OccAny_Generalized_Unconstrained_Urban_3D_Occupancy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_OccAny_Generalized_Unconstrained_Urban_3D_Occupancy_CVPR_2026_paper.pdf

## Abstract-backed summary

Relying on in-domain annotations and precise sensor-rig priors, existing 3D occupancy prediction
methods are limited in both scalability and out-of-domain generalization. While recent visual
geometry foundation models exhibit strong generalization capabilities, they were mainly designed for
general purposes and lack one or more key ingredients required for urban occupancy prediction,
namely metric prediction, geometry completion in cluttered scenes and adaptation to urban scenarios.
We address this gap and present OccAny, the first unconstrained urban 3D occupancy model capable of
operating on out-of-domain uncalibrated scenes to predict and complete metric occupancy coupled with
segmentation features. is versatile and can predict occupancy from sequential, monocular, or
surround-view images. Our contributions are three-fold: (i) we propose the first generalized 3D
occupancy framework with (ii)Segmentation Forcing that improves occupancy quality while enabling
mask-level prediction, and (iii) a Novel View Rendering pipeline that infers novel-view geometry to
enable test-time view augmentation for geometry completion. Extensive experiments demonstrate that
OccAny outperforms all visual geometry baselines on 3D occupancy prediction task, while remaining
competitive with in-domain self-supervised methods across three input settings on two established
urban occupancy prediction datasets. Our code is available at https://github.com/valeoai/OccAny .

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/3774 - OccAny - Generalized Unconstrained Urban 3D Occupancy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Anh-Quan, Vu, Tuan-Hung

