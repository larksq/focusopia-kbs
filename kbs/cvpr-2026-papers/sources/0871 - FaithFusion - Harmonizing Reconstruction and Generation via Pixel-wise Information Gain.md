---
doc_type: source
venue: CVPR 2026
paper_index: 871
---

# 0871. FaithFusion: Harmonizing Reconstruction and Generation via Pixel-wise Information Gain

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FaithFusion_Harmonizing_Reconstruction_and_Generation_via_Pixel-wise_Information_Gain_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FaithFusion_Harmonizing_Reconstruction_and_Generation_via_Pixel-wise_Information_Gain_CVPR_2026_paper.pdf
- Authors: Wang, YuAn, Li, Xiaofan, Huang, Chi, Zhang, Wenhao, Li, Hao, Wang, Bosheng, Sun, Xun, Wang, Jun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0871 - FaithFusion - Harmonizing Reconstruction and Generation via Pixel-wise Information Gain]]

## Concepts

- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/video-generation|Video Generation]]

## Abstract

In controllable driving-scene reconstruction and 3D scene generation, maintaining geometric fidelity
while synthesizing visually plausible appearance under large viewpoint shifts is crucial. However,
effective fusion of geometry-based 3DGS and appearance-driven diffusion models faces inherent
challenges, as the absence of pixel-wise, 3D-consistent editing criteria often leads to
over-restoration and geometric drift. To address these issues, we introduce **FaithFusion**, a
3DGS-diffusion fusion framework driven by pixel-wise Expected Information Gain (EIG). EIG acts as a
unified policy for coherent spatio-temporal synthesis: it guides diffusion as a spatial prior to
refine high-uncertainty regions, while its pixel-level weighting distills the edits back into 3DGS.
The resulting plug-and-play system is free from extra prior conditions and structural modifications.
Extensive experiments on the Waymo dataset demonstrate that our approach attains SOTA performance
across NTA-IoU, NTL-IoU, and FID, maintaining an FID of 107.47 even at 6 meters lane shift.

