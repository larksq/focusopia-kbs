---
doc_type: short
full_text: sources/2547 - IDperturb - Enhancing Variation in Synthetic Face Generation via Angular Perturbations.md
---

# 2547. IDperturb: Enhancing Variation in Synthetic Face Generation via Angular Perturbations

**Source type:** CVPR 2026 accepted paper
**Paper title:** IDperturb: Enhancing Variation in Synthetic Face Generation via Angular Perturbations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Boutros_IDperturb_Enhancing_Variation_in_Synthetic_Face_Generation_via_Angular_Perturbations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Boutros_IDperturb_Enhancing_Variation_in_Synthetic_Face_Generation_via_Angular_Perturbations_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthetic data has emerged as a practical alternative to authentic face datasets for training face
recognition (FR) systems, especially as privacy and legal concerns increasingly restrict the use of
real biometric data. Recent advances in identity-conditional diffusion models have enabled the
generation of photorealistic and identity-consistent face images. However, many of these models
suffer from limited intra-class variation, an essential property for training robust and
generalizable FR models. In this work, we propose IDPERTURB, a simple yet effective geometric-driven
sampling strategy to enhance diversity in synthetic face generation. IDPERTURB perturbs identity
embeddings within a constrained angular region of the unit hyper-sphere, producing a diverse set of
embeddings without modifying the underlying generative model. Each perturbed embedding serves as a
conditioning vector for a pre-trained diffusion model, enabling the synthesis of visually varied yet
identity-coherent face images suitable for training generalizable FR systems. Empirical results
demonstrate that training FR on datasets generated using IDPERTURB yields improved performance
across multiple FR benchmarks, compared to existing synthetic data generation approaches. Code and
generated datasets are publicly available https://github.com/fdbtrs/IDperturb.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2547 - IDperturb - Enhancing Variation in Synthetic Face Generation via Angular Perturbations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Boutros, Fadi, Caldeira, Eduarda, Chettaoui, Tahar, Damer, Naser

