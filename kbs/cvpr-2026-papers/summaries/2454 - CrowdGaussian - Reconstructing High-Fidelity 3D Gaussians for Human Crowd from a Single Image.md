---
doc_type: short
full_text: sources/2454 - CrowdGaussian - Reconstructing High-Fidelity 3D Gaussians for Human Crowd from a Single Image.md
---

# 2454. CrowdGaussian: Reconstructing High-Fidelity 3D Gaussians for Human Crowd from a Single Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** CrowdGaussian: Reconstructing High-Fidelity 3D Gaussians for Human Crowd from a Single Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_CrowdGaussian_Reconstructing_High-Fidelity_3D_Gaussians_for_Human_Crowd_from_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_CrowdGaussian_Reconstructing_High-Fidelity_3D_Gaussians_for_Human_Crowd_from_a_CVPR_2026_paper.pdf

## Abstract-backed summary

Single-view 3D human reconstruction has garnered significant attention in recent years. Despite
numerous advancements, prior research has concentrated on reconstructing 3D models from clear,
close-up images of individual subjects, often yielding subpar results in the more prevalent
multi-person scenarios. Reconstructing 3D human crowd models is a highly intricate task, laden with
challenges such as: 1) extensive occlusions, 2) low clarity, and 3) numerous and various
appearances. To address this task, we propose CrowdGaussian, a unified framework that directly
reconstructs multi-person 3D Gaussian Splatting (3DGS) representations from single-image inputs. To
handle occlusions, we devise a self-supervised adaptation pipeline that enables the pretrained large
human model to reconstruct complete 3D humans with plausible geometry and appearance from heavily
occluded inputs. Furthermore, we introduce Self-Calibrated Learning (SCL). This training strategy
enables single-step diffusion models to adaptively refine coarse renderings to optimal quality by
blending identity-preserving samples with clean/corrupted image pairs. The outputs can be distilled
back to enhance the quality of multi-person 3DGS representations. Extensive experiments demonstrate
that CrowdGaussian generates photorealistic, geometrically coherent reconstructions of multi-person
scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2454 - CrowdGaussian - Reconstructing High-Fidelity 3D Gaussians for Human Crowd from a Single Image]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Yizheng, Zhuang, Yiyu, Xu, Qipeng, Wang, Haixiang, Zhu, Jiahe, Tian, Jing, Zhu, Siyu, Zhu, Hao

