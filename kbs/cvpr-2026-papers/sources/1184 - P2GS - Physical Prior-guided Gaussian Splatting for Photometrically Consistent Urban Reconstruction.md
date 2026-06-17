---
doc_type: source
venue: CVPR 2026
paper_index: 1184
---

# 1184. P2GS: Physical Prior-guided Gaussian Splatting for Photometrically Consistent Urban Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shimomura_P2GS_Physical_Prior-guided_Gaussian_Splatting_for_Photometrically_Consistent_Urban_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shimomura_P2GS_Physical_Prior-guided_Gaussian_Splatting_for_Photometrically_Consistent_Urban_Reconstruction_CVPR_2026_paper.pdf
- Authors: Shimomura, Kota, Arai, Hidehisa, Takahashi, Tsubasa, Yamashita, Takayoshi, Fujiyoshi, Hironobu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1184 - P2GS - Physical Prior-guided Gaussian Splatting for Photometrically Consistent Urban Reconstruction]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Abstract

3D Gaussian Splatting (3DGS) has recently emerged as a powerful explicit representation enabling
fast, high-fidelity rendering, making it a promising foundation for closed-loop simulators and
perception models in autonomous driving. However, conventional 3DGS implicitly assumes consistent
exposure and tone mapping across views. Real driving data violates this assumption due to
heterogeneous camera pipelines and dynamic outdoor illumination, baking exposure discrepancies and
sensor noise into the radiance field and producing artifacts and inconsistent illumination
especially in static backgrounds crucial for realistic simulation. These issues are amplified in
autonomous driving, where sparse viewpoints, varying exposures, and outdoor lighting interact, while
prior work mainly targets dynamic-object reconstruction and overlooks cross-view photometric
consistency.To address this limitation, we introduce P2GS, a physically consistent Gaussian
Splatting framework that jointly decomposes a view-invariant linear HDR radiance field, per-view
exposure scales, and tone-mapping functions from only LDR images without HDR supervision. P2GS
employs a unified optimization strategy grounded in the physical image-formation process, enforcing
relative-exposure consistency and HDR-domain radiance regularization. This yields a radiance field
robust to inter-camera illumination differences while preserving the real-time efficiency of
standard 3DGS. Experiments across real and simulated driving environments show that P2GS matches or
surpasses prior methods in LDR reconstruction while providing substantially improved photometric
consistency, reliable exposure normalization, and physically coherent illumination across diverse
scenes.

