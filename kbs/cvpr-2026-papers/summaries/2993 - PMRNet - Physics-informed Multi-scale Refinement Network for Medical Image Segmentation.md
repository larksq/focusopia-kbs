---
doc_type: short
full_text: sources/2993 - PMRNet - Physics-informed Multi-scale Refinement Network for Medical Image Segmentation.md
---

# 2993. PMRNet: Physics-informed Multi-scale Refinement Network for Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PMRNet: Physics-informed Multi-scale Refinement Network for Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_PMRNet_Physics-informed_Multi-scale_Refinement_Network_for_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_PMRNet_Physics-informed_Multi-scale_Refinement_Network_for_Medical_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical image segmentation demands both high accuracy and computational efficiency, yet existing
methods face a critical trade-off: CNNs lack global context while transformers incur prohibitive
costs for deployment on resource-constrained devices. To address this challenge, we propose a
Physics-informed Multi-scale Refinement Network (PMRNet), integrating symplectic geometry,
renormalization group theory, and entropy diffusion to guide feature learning. PMRNet features three
innovations: (1) a physics-informed encoder with Enhanced Symplectic Convolution for boundary
detection and Renormalization Group-inspired Downsampling for information preservation; (2) a
Pseudo-Global Receptive Field module achieving near-global context with linear complexity through
entropy-driven diffusion; and (3) a boundary-aware decoder for precise delineation. With only 0.87M
parameters and 3.43 GFLOPs, PMRNet achieves 87.25% IoU and 92.56% Dice on the challenging Clinic
dataset, outperforming state-of-the-art (SOTA) models with even 100x more parameters across 12
medical imaging datasets while maintaining computational efficiency. Code is available at
https://github.com/KangBoce/PMRNet.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/2993 - PMRNet - Physics-informed Multi-scale Refinement Network for Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Boce

