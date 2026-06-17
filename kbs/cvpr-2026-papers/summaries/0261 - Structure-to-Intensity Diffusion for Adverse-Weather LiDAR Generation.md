---
doc_type: short
full_text: sources/0261 - Structure-to-Intensity Diffusion for Adverse-Weather LiDAR Generation.md
---

# 0261. Structure-to-Intensity Diffusion for Adverse-Weather LiDAR Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Structure-to-Intensity Diffusion for Adverse-Weather LiDAR Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ni_Structure-to-Intensity_Diffusion_for_Adverse-Weather_LiDAR_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ni_Structure-to-Intensity_Diffusion_for_Adverse-Weather_LiDAR_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Adverse-weather LiDAR point cloud generation is challenged by complex weather-induced degradations.
These degradations affect geometry and reflectance in fundamentally different ways, making joint
modeling difficult and ambiguous, especially when diverse real-world training data is limited. To
address this, we propose Structure-to-Intensity Diffusion (SiD), a diffusion-based framework that
explicitly factorizes the denoising process at each time step: it first reconstructs the geometric
structure, then conditions reflectance intensity denoising on the estimated structure. This
structure-conditioned design decomposes the joint distribution, reduces modeling ambiguity, and
leads to point clouds that are both geometrically coherent and radiometrically realistic. To
mitigate data scarcity, we introduce Real-Prior Weather Simulation (RPWS), a degradation module that
leverages real-world sensor statistics to synthesize physically plausible adverse-weather point
clouds from clear scans. Extensive experiments demonstrate that, with similar model complexity, our
approach outperforms the previous state-of-the-art in generating adverse-weather LiDAR scans with
both structural and radiometric properties more closely aligned with real-world data.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0261 - Structure-to-Intensity Diffusion for Adverse-Weather LiDAR Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ni, Peiyang, Yang, Longyu, Zhang, Lu, Saito, Kuniaki, Tan, Yap-Peng, Shen, Fumin, Shen, Heng Tao, Zhu, Xiaofeng, Hu, Ping

