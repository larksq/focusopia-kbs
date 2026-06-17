---
doc_type: short
full_text: sources/0238 - DiT360 - High-Fidelity Panoramic Image Generation via Hybrid Training.md
---

# 0238. DiT360: High-Fidelity Panoramic Image Generation via Hybrid Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiT360: High-Fidelity Panoramic Image Generation via Hybrid Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_DiT360_High-Fidelity_Panoramic_Image_Generation_via_Hybrid_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_DiT360_High-Fidelity_Panoramic_Image_Generation_via_Hybrid_Training_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we propose DiT360, a DiT-based framework that performs hybrid training on perspective
and panoramic data for panoramic image generation. We attribute the main challenges in preserving
geometric fidelity and photorealism to the scarcity of large-scale, high-quality real-world
panoramic data, in contrast to prior methods that emphasize model design. Basically, DiT360 has
several key modules for inter-domain transformation and intra-domain augmentation, applied at both
the pre-VAE image level and the post-VAE token level. At the image level, we incorporate
cross-domain knowledge through perspective image guidance and panoramic refinement, which enhance
perceptual quality while regularizing diversity and photorealism. At the token level, hybrid
supervision is applied across multiple modules, which include circular padding for boundary
continuity, yaw loss for rotational robustness, and cube loss for distortion awareness. Extensive
experiments on text-to-panorama, inpainting, and outpainting tasks demonstrate that our method
achieves better boundary consistency and image fidelity across eleven quantitative metrics. Our code
is available at https://github.com/Insta360-Research-Team/DiT360.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0238 - DiT360 - High-Fidelity Panoramic Image Generation via Hybrid Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Haoran, Zhang, Dizhe, Li, Xiangtai, Du, Bo, Qi, Lu

