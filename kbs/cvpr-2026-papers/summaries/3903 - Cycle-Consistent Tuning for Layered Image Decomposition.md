---
doc_type: short
full_text: sources/3903 - Cycle-Consistent Tuning for Layered Image Decomposition.md
---

# 3903. Cycle-Consistent Tuning for Layered Image Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cycle-Consistent Tuning for Layered Image Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_Cycle-Consistent_Tuning_for_Layered_Image_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_Cycle-Consistent_Tuning_for_Layered_Image_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

Disentangling visual layers in real-world images is a persistent challenge in vision and graphics,
as such layers often involve non-linear and globally coupled interactions, including shading,
reflection, and perspective distortion. In this work, we present an in-context image decomposition
framework that leverages large diffusion foundation models for layered separation. We focus on the
challenging case of logo-object decomposition, where the goal is to disentangle a logo from the
surface on which it appears while faithfully preserving both layers. Our method fine-tunes a
pretrained diffusion model via lightweight LoRA adaptation and introduces a cycle-consistent tuning
strategy that jointly trains decomposition and composition models, enforcing reconstruction
consistency between decomposed and recomposed images. This bidirectional supervision substantially
enhances robustness in cases where the layers exhibit complex interactions. Furthermore, we
introduce a progressive self-improving process, which iteratively augments the training set with
high-quality model-generated examples to refine performance. Extensive experiments demonstrate that
our approach achieves accurate and coherent decompositions and also generalizes effectively across
other decomposition types, suggesting its potential as a unified framework for layered image
decomposition.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3903 - Cycle-Consistent Tuning for Layered Image Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Zheng, Lu, Min, Sun, Zhida, Lischinski, Dani, Cohen-Or, Daniel, Huang, Hui

