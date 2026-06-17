---
doc_type: short
full_text: sources/2468 - Mobile-VTON - High-Fidelity On-Device Virtual Try-On.md
---

# 2468. Mobile-VTON: High-Fidelity On-Device Virtual Try-On

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mobile-VTON: High-Fidelity On-Device Virtual Try-On
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wan_Mobile-VTON_High-Fidelity_On-Device_Virtual_Try-On_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wan_Mobile-VTON_High-Fidelity_On-Device_Virtual_Try-On_CVPR_2026_paper.pdf

## Abstract-backed summary

Virtual try-on (VTON) has recently achieved impressive visual fidelity, but most existing systems
require uploading personal photos to cloud-based GPUs, raising privacy concerns and limiting
on-device deployment. To address this, we present Mobile-VTON, a high-quality, privacy-preserving
framework that enables fully offline virtual try-on on commodity mobile devices using only a single
user image and a garment image. Mobile-VTON introduces a modular TeacherNet--GarmentNet--TryonNet
(TGT) architecture that integrates knowledge distillation, garment-conditioned generation, and
garment alignment into a unified pipeline optimized for on-device efficiency. Within this framework,
we propose a Feature-Guided Adversarial (FGA) Distillation strategy that combines teacher
supervision with adversarial learning to better match real-world image distributions. GarmentNet is
trained with a trajectory-consistency loss to preserve garment semantics across diffusion steps,
while TryonNet uses latent concatenation and lightweight cross-modal conditioning to enable robust
garment-to-person alignment without large-scale pretraining. By combining these components,
Mobile-VTON achieves high-fidelity generation with low computational overhead. Experiments on
VITON-HD and DressCode at 1024 x 768 show that it matches or outperforms strong server-based
baselines while running entirely offline. These results demonstrate that high-quality VTON is not
only feasible but also practical on-device, offering a secure solution for real-world applications.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/virtual-try-on|Virtual Try-On]]

## Source note

- [[sources/2468 - Mobile-VTON - High-Fidelity On-Device Virtual Try-On]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wan, Zhenchen, Chen, Ce, Lin, Runqi, Huang, Jiaxin, Chen, Tianxi, Xu, Yanwu, Liu, Tongliang, Gong, Mingming

