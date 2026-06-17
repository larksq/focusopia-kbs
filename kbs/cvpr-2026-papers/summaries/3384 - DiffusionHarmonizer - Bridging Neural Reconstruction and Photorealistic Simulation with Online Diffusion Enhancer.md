---
doc_type: short
full_text: sources/3384 - DiffusionHarmonizer - Bridging Neural Reconstruction and Photorealistic Simulation with Online Diffusion Enhancer.md
---

# 3384. DiffusionHarmonizer: Bridging Neural Reconstruction and Photorealistic Simulation with Online Diffusion Enhancer

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffusionHarmonizer: Bridging Neural Reconstruction and Photorealistic Simulation with Online Diffusion Enhancer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_DiffusionHarmonizer_Bridging_Neural_Reconstruction_and_Photorealistic_Simulation_with_Online_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_DiffusionHarmonizer_Bridging_Neural_Reconstruction_and_Photorealistic_Simulation_with_Online_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Simulation is essential to the development and evaluation of autonomous robots such as self-driving
vehicles. Neural reconstruction is emerging as a promising solution as it enables simulating a wide
variety of scenarios from real-world data alone in an automated and scalable way. However, while
methods such as NeRF and 3D Gaussian Splatting can produce visually compelling results, they often
exhibit artifacts particularly when rendering novel views, and fail to realistically integrate
inserted dynamic objects, especially when they were captured from different scenes. To overcome
these limitations we introduce DiffusionHarmonizer, an online generative enhancement framework that
transforms renderings from such imperfect scenes into photorealistic, temporally consistent outputs.
At its core is a single-step temporally-conditioned enhancer that is converted from a pretrained
multi-step image diffusion model, capable of running in online simulators on a single GPU. The key
to training it effectively, is a custom data curation pipeline that constructs synthetic-real pairs
emphasizing appearance harmonization, artifact correction, and lighting realism. Experiments show
that DiffusionHarmonizer substantially improves perceptual realism, being chosen by 84.28% of users
in our comparative study over the second best method. Furthermore, it matches the temporal coherence
of state-of-the art video models while maintaining the inference efficiency of single-step image
models, offering a scalable and practical solution for photorealistic simulation in both research
and production settings.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/3384 - DiffusionHarmonizer - Bridging Neural Reconstruction and Photorealistic Simulation with Online Diffusion Enhancer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yuxuan, Tóthová, Katarína, Wang, Zian, Yin, Kangxue, Turki, Haithem, de Lutio, Riccardo, Chang, Yen-Yu, Litany, Or, Fidler, Sanja, Gojcic, Zan

