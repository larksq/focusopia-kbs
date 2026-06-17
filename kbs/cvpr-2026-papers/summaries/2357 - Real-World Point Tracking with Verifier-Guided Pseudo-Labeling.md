---
doc_type: short
full_text: sources/2357 - Real-World Point Tracking with Verifier-Guided Pseudo-Labeling.md
---

# 2357. Real-World Point Tracking with Verifier-Guided Pseudo-Labeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Real-World Point Tracking with Verifier-Guided Pseudo-Labeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Aydemir_Real-World_Point_Tracking_with_Verifier-Guided_Pseudo-Labeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Aydemir_Real-World_Point_Tracking_with_Verifier-Guided_Pseudo-Labeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Models for long-term point tracking are typically trained on large synthetic datasets. The
performance of these models degrades in real-world videos due todifferent characteristics and the
absence of dense ground-truth annotations.Self-training on unlabeled videos has been explored as a
practical solution, but the quality of pseudo-labels strongly depends on the reliability of teacher
predictions, which vary across frames and scenes.In this paper, we address the problem of real-world
fine-tuning and introduce Verifier, a meta-model that learns to assess the reliability of tracker
predictions and guide pseudo-label generation.Given candidate trajectories from multiple pretrained
trackers, the verifier evaluates them per frame and selects the most trustworthy predictions to
construct refined pseudo-label trajectories.When applied during fine-tuning, verifier-guided
pseudo-labeling substantially improves the quality of supervision and enables data-efficient
adaptation to unlabeled videos.Extensive experiments on four real-world benchmarks demonstrate that
our approach achieves state-of-the-art results while requiring less data than prior self-training
methods.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/2357 - Real-World Point Tracking with Verifier-Guided Pseudo-Labeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Aydemir, Görkay, Güney, Fatma, Xie, Weidi

