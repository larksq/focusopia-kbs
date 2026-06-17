---
doc_type: short
full_text: sources/0676 - Scaling Self-Supervised and Cross-Modal Pretraining for Volumetric CT Transformers.md
---

# 0676. Scaling Self-Supervised and Cross-Modal Pretraining for Volumetric CT Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Self-Supervised and Cross-Modal Pretraining for Volumetric CT Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Claessens_Scaling_Self-Supervised_and_Cross-Modal_Pretraining_for_Volumetric_CT_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Claessens_Scaling_Self-Supervised_and_Cross-Modal_Pretraining_for_Volumetric_CT_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce SPECTRE, a fully transformer-based foundation model for volumetric computed tomography
(CT). Our Self-Supervised & Cross-Modal Pretraining for CT Representation Extraction (SPECTRE)
approach utilizes scalable 3D Vision Transformer architectures and modern self-supervised and
vision-language pretraining strategies to learn general-purpose CT representations. Volumetric CT
poses unique challenges, such as extreme token scaling, geometric anisotropy, and weak or noisy
clinical supervision, that make standard transformer and contrastive learning recipes ineffective
out of the box. The framework jointly optimizes a local transformer for high-resolution volumetric
feature extraction and a global transformer for whole-scan context modeling, making large-scale 3D
attention computationally tractable. Notably, SPECTRE is trained exclusively on openly available CT
datasets, demonstrating that high-performing, generalizable representations can be achieved without
relying on private data. Pretraining combines DINO-style self-distillation with SigLIP-based
vision-language alignment using paired radiology reports, yielding features that are both
geometrically consistent and clinically meaningful. Across multiple CT benchmarks, SPECTRE
consistently outperforms prior CT foundation models in both zero-shot and fine-tuned settings,
establishing SPECTRE as a scalable, open, and fully transformer-based foundation model for 3D
medical imaging.

## Key concepts

- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0676 - Scaling Self-Supervised and Cross-Modal Pretraining for Volumetric CT Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Claessens, Cris, Viviers, Christiaan, D'Amicantonio, Giacomo, Bondarev, Egor, van der Sommen, Fons

