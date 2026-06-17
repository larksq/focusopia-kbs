---
doc_type: short
full_text: sources/1820 - ScenDi - 3D-to-2D Scene Diffusion Cascades for Urban Generation.md
---

# 1820. ScenDi: 3D-to-2D Scene Diffusion Cascades for Urban Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ScenDi: 3D-to-2D Scene Diffusion Cascades for Urban Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_ScenDi_3D-to-2D_Scene_Diffusion_Cascades_for_Urban_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_ScenDi_3D-to-2D_Scene_Diffusion_Cascades_for_Urban_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in 3D object generation using diffusion models have achieved remarkable success,
but generating realistic 3D urban scenes remains challenging. Existing methods relying solely on 3D
diffusion models tend to suffer a degradation in appearance details, while those utilizing only 2D
diffusion models typically compromise camera controllability. To overcome this limitation, we
propose ScenDi, a method for urban scene generation that integrates both 3D and 2D diffusion models.
We first train a 3D latent diffusion model to generate 3D Gaussians, enabling the rendering of
images at a relatively low resolution. To enable controllable synthesis, this 3DGS generation
process can be optionally conditioned by specifying inputs such as 3d bounding boxes, road maps, or
text prompts. Then, we train a 2D video diffusion model to enhance appearance details conditioned on
rendered images from the 3D Gaussians. By leveraging the coarse 3D scene as guidance for 2D video
diffusion, ScenDi generates desired scenes based on input conditions and successfully adheres to
accurate camera trajectories. Experiments on two challenging real-world datasets, Waymo and
KITTI-360, demonstrate the effectiveness of our approach.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1820 - ScenDi - 3D-to-2D Scene Diffusion Cascades for Urban Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Hanlei, Shao, Jiahao, Chen, Xinya, Tan, Xiyang, Miao, Sheng, Shen, Yujun, Liao, Yiyi

