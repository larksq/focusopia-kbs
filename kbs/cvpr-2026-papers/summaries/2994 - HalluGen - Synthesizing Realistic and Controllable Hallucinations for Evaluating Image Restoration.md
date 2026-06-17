---
doc_type: short
full_text: sources/2994 - HalluGen - Synthesizing Realistic and Controllable Hallucinations for Evaluating Image Restoration.md
---

# 2994. HalluGen: Synthesizing Realistic and Controllable Hallucinations for Evaluating Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** HalluGen: Synthesizing Realistic and Controllable Hallucinations for Evaluating Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_HalluGen_Synthesizing_Realistic_and_Controllable_Hallucinations_for_Evaluating_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_HalluGen_Synthesizing_Realistic_and_Controllable_Hallucinations_for_Evaluating_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative models are prone to hallucinations: plausible but incorrect structures absent in the
ground truth. This issue is problematic in image restoration for safety-critical domains such as
medical imaging, industrial inspection, and remote sensing, where such errors undermine reliability
and trust. For example, in low-field MRI, widely used in resource-limited settings, restoration
models are essential for enhancing low-quality scans, yet hallucinations can lead to serious
diagnostic errors.Progress has been hindered by a circular dependency: evaluating hallucinations
requires labeled data, yet such labels are costly and subjective.We introduce HalluGen, a
diffusion-based framework that synthesizes realistic hallucinations with controllable type,
location, and severity, producing perceptually realistic but semantically incorrect outputs
(segmentation IoU drops from 0.86 to 0.36).Using HalluGen, we construct the first large-scale
hallucination dataset comprising 4,350 annotated images derived from 1,450 brain MR images for
low-field enhancement, enabling systematic evaluation of hallucination detection and mitigation.We
demonstrate its utility in two applications: (1) benchmarking image quality metrics and developing
Semantic Hallucination Assessment via Feature Evaluation (SHAFE), a feature-based metric with
soft-attention pooling that improves hallucination sensitivity over traditional metrics; and (2)
training reference-free hallucination detectors that generalize to real restoration
failures.Together, HalluGen and its open dataset establish the first scalable foundation for
evaluating hallucinations in safety-critical image restoration.

## Key concepts

- [[concepts/hallucination-detection|Hallucination Detection]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/2994 - HalluGen - Synthesizing Realistic and Controllable Hallucinations for Evaluating Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Seunghoi, Tregidgo, Henry F. J., Jin, Chen, Figini, Matteo, Alexander, Daniel C.

