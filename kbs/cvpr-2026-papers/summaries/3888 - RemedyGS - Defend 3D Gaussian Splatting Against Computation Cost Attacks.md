---
doc_type: short
full_text: sources/3888 - RemedyGS - Defend 3D Gaussian Splatting Against Computation Cost Attacks.md
---

# 3888. RemedyGS: Defend 3D Gaussian Splatting Against Computation Cost Attacks

**Source type:** CVPR 2026 accepted paper
**Paper title:** RemedyGS: Defend 3D Gaussian Splatting Against Computation Cost Attacks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_RemedyGS_Defend_3D_Gaussian_Splatting_Against_Computation_Cost_Attacks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_RemedyGS_Defend_3D_Gaussian_Splatting_Against_Computation_Cost_Attacks_CVPR_2026_paper.pdf

## Abstract-backed summary

As a mainstream technique for 3D reconstruction, 3D Gaussian splatting (3DGS) has been applied in a
wide range of applications and services. Recent studies have revealed critical vulnerabilities in
this pipeline and introduced computation cost attacks that lead to malicious resource occupancies
and even denial-of-service (DoS) conditions, thereby hindering the reliable deployment of 3DGS. In
this paper, we propose the first effective and comprehensive black-box defense framework, named
RemedyGS, against such computation cost attacks, safeguarding 3DGS reconstruction systems and
services. Our pipeline comprises two key components: a detector to identify the attacked input
images with poisoned textures and a purifier to recover the benign images from their attacked
counterparts, mitigating the adverse effects of these attacks. Moreover, we incorporate adversarial
training into the purifier to enforce distributional alignment between the recovered and original
natural images, thereby enhancing the defense efficacy. Experimental results demonstrate that our
framework effectively defends against white-box, black-box, and adaptive attacks in 3DGS systems,
achieving state-of-the-art performance in both safety and utility. Our code is available at
https://github.com/Polly-LYP/RemedyGS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3888 - RemedyGS - Defend 3D Gaussian Splatting Against Computation Cost Attacks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yanping, Liu, Zhening, Li, Zijian, Lin, Zehong, Zhang, Jun

