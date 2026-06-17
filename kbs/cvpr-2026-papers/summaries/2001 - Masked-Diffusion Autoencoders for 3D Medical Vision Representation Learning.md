---
doc_type: short
full_text: sources/2001 - Masked-Diffusion Autoencoders for 3D Medical Vision Representation Learning.md
---

# 2001. Masked-Diffusion Autoencoders for 3D Medical Vision Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Masked-Diffusion Autoencoders for 3D Medical Vision Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_Masked-Diffusion_Autoencoders_for_3D_Medical_Vision_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_Masked-Diffusion_Autoencoders_for_3D_Medical_Vision_Representation_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Effective medical image analysis requires representations that capture both global anatomical
structure and fine-grained tissue texture. Current self-supervised approaches exhibit limited
capacity to address both requirements simultaneously. Invariance-based methods learn through
augmentation consistency but face challenges in medical imaging where common augmentations may
discard diagnostically relevant intensity patterns. Masked image modeling approaches employ high
masking ratios to enforce holistic reasoning, yet inherently limit exposure to fine-grained texture.
Recent work in general-domain vision demonstrates that generative and semantic objectives can
mutually benefit each other, yet this paradigm remains unexplored for 3D medical imaging. We
introduce Masked-Diffusion Autoencoders (MDAE), a self-supervised framework that imposes concurrent
spatial masking and diffusion corruption, encouraging the model to learn complementary objectives:
masked region reconstruction for structural coherence and visible region denoising for textural
characteristics. This dual corruption enables the network to learn structure-texture representations
within a unified time-conditioned objective. Evaluated on brain MRI across tumor classification,
molecular marker detection, and dense segmentation benchmarks, MDAE consistently outperforms
state-of-the-art baselines, with improvements most pronounced in cross-modal generalization tasks.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/2001 - Masked-Diffusion Autoencoders for 3D Medical Vision Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Jiachen, Qin, Guanghui, Zhao, Theodore Zhengde, Valanarasu, Jeya Maria Jose, Zhang, Sheng, Naumann, Tristan, Lam, Fan, Wang, Sheng, Poon, Hoifung

