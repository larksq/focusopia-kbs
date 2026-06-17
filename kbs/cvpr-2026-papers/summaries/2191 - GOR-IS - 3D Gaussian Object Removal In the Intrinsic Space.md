---
doc_type: short
full_text: sources/2191 - GOR-IS - 3D Gaussian Object Removal In the Intrinsic Space.md
---

# 2191. GOR-IS: 3D Gaussian Object Removal In the Intrinsic Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** GOR-IS: 3D Gaussian Object Removal In the Intrinsic Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_GOR-IS_3D_Gaussian_Object_Removal_In_the_Intrinsic_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_GOR-IS_3D_Gaussian_Object_Removal_In_the_Intrinsic_Space_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Neural Radiance Fields (NeRF) and 3D Gaussian Splatting (3DGS) have made it
standard practice to reconstruct 3D scenes from multi-view images. Removing objects from such 3D
representations is a fundamental editing task that requires complete and seamless inpainting of
occluded regions, ensuring consistency in geometry and appearance. Although existing methods have
made notable progress in improving inpainting consistency, they often neglect global lighting
effects, leading to physically implausible results. Moreover, these methods struggle with
view-dependent non-Lambertian surfaces, where appearance varies across viewpoints, leading to
unreliable inpainting. In this paper, we present 3D Gaussian Object Removal in the Intrinsic Space
(GOR-IS), a novel framework for physically consistent and visually coherent 3D object removal. Our
approach decomposes the scene into intrinsic components and explicitly models light transport to
maintain global lighting effects consistency. Furthermore, we introduce an intrinsic-space
inpainting module that operates directly in the material and lighting domains, effectively
addressing the challenges posed by non-Lambertian surfaces. Extensive experiments on both synthetic
and real-world datasets demonstrate that our framework substantially improves the physical
consistency and visual coherence of object removal, outperforming existing methods by 13% in
perceptual similarity (LPIPS) and 2dB in peak signal-to-noise ratio (PSNR). Code is publicly
available at https://applezyh.github.io/GOR-IS-project-page/

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/2191 - GOR-IS - 3D Gaussian Object Removal In the Intrinsic Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yonghao, Gao, Yupeng, Yang, Jian, Xie, Jin, Wang, Beibei

