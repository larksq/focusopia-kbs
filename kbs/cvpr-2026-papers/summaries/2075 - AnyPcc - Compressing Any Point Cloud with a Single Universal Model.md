---
doc_type: short
full_text: sources/2075 - AnyPcc - Compressing Any Point Cloud with a Single Universal Model.md
---

# 2075. AnyPcc: Compressing Any Point Cloud with a Single Universal Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** AnyPcc: Compressing Any Point Cloud with a Single Universal Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_AnyPcc_Compressing_Any_Point_Cloud_with_a_Single_Universal_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_AnyPcc_Compressing_Any_Point_Cloud_with_a_Single_Universal_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalization remains a critical challenge in deep learning-based point cloud geometry compression.
While existing methods perform well on standard benchmarks, their performance collapses in
real-world scenarios due to two fundamental limitations: the lack of context models that are robust
across diverse data densities, and the inability to efficiently adapt to out-of-distribution (OOD)
data. To overcome both challenges, we introduce AnyPcc, a universal point cloud compression
framework. AnyPcc first employs a Universal Context Model that leverages coarse-grained spatial
priors with fine-grained channel priors to ensure robust context modeling across the entire density
spectrum. Second, our novel Instance-Adaptive Fine-Tuning (IAFT) strategy tackles OOD data by
synergizing explicit and implicit compression paradigms. For each instance, it fine-tunes a small
subset of network weights and transmits them within the bitstream. The minimal bitrate overhead from
these weights is significantly outweighed by the resulting gains in geometry compression. Extensive
experiments on a benchmark of 15 diverse datasets confirm that AnyPcc sets a new state-of-the-art in
point cloud compression while maintaining low complexity. Our code and datasets have been released
to encourage reproducible research.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/2075 - AnyPcc - Compressing Any Point Cloud with a Single Universal Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Kangli, Yi, Qianxi, Ye, Yuqi, Li, Shihao, Gao, Wei

