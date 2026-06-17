---
doc_type: short
full_text: sources/2797 - Better than Average - Spatially-Aware Aggregation of Segmentation Uncertainty Improves Downstream Performance.md
---

# 2797. Better than Average: Spatially-Aware Aggregation of Segmentation Uncertainty Improves Downstream Performance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Better than Average: Spatially-Aware Aggregation of Segmentation Uncertainty Improves Downstream Performance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guarino_Better_than_Average_Spatially-Aware_Aggregation_of_Segmentation_Uncertainty_Improves_Downstream_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guarino_Better_than_Average_Spatially-Aware_Aggregation_of_Segmentation_Uncertainty_Improves_Downstream_CVPR_2026_paper.pdf

## Abstract-backed summary

Uncertainty Quantification (UQ) is crucial for ensuring the reliability of automated image
segmentations in safety-critical domains like biomedical image analysis or autonomous driving. In
segmentation, UQ generates pixel-wise uncertainty scores that must be aggregated into image-level
scores for downstream tasks like Out-of-Distribution (OoD) or failure detection. Despite routine use
of aggregation strategies, their properties and impact on downstream task performance have not yet
been comprehensively studied. Global Average is the default choice, yet it does not account for
spatial and structural features of segmentation uncertainty. Alternatives like patch-, class- and
threshold-based strategies exist, but lack systematic comparison, leading to inconsistent reporting
and unclear best practices. We address this gap by (1) formally analyzing properties, limitations,
and pitfalls of common strategies; (2) proposing novel strategies that incorporate spatial
uncertainty structure and (3) benchmarking their performance on OoD and failure detection across ten
datasets that vary in image geometry and structure. We find that aggregators leveraging spatial
structure yield stronger performance in both downstream tasks studied. However, the performance of
individual aggregators depends heavily on dataset characteristics, so we (4) propose a
meta-aggregator that integrates multiple aggregators and performs robustly across datasets.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2797 - Better than Average - Spatially-Aware Aggregation of Segmentation Uncertainty Improves Downstream Performance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guarino, Vanessa Emanuela, Winklmayr, Claudia, Franzen, Jannik, Rumberger, Josef Lorenz, Pfeuffer, Manuel, Greven, Sonja, Maier-Hein, Klaus, Kainmueller, Dagmar, Karg, Christoph, Lüth, Carsten T.

