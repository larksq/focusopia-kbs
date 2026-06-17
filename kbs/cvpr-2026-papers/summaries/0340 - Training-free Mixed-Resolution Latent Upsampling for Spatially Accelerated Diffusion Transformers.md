---
doc_type: short
full_text: sources/0340 - Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers.md
---

# 0340. Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeong_Training-free_Mixed-Resolution_Latent_Upsampling_for_Spatially_Accelerated_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeong_Training-free_Mixed-Resolution_Latent_Upsampling_for_Spatially_Accelerated_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion transformers (DiTs) offer excellent scalability for high-fidelity generation, but their
computational overhead poses a great challenge for practical deployment. Existing acceleration
methods primarily exploit the temporal dimension, whereas spatial acceleration remains
underexplored. In this work, we investigate spatial acceleration for DiTs via latent upsampling. We
found that naive latent upsampling for spatial acceleration introduces artifacts, primarily due to
aliasing in high-frequency edge regions and mismatching from noise-timestep discrepancies. Then,
based on these findings and analyses, we propose a training-free spatial acceleration framework,
dubbed Region-Adaptive Latent Upsampling (RALU), to mitigate those artifacts while achieving spatial
acceleration of DiTs by our mixed-resolution latent upsampling. RALU achieves artifact-free,
efficient acceleration with early upsampling only on artifact-prone edge regions and noise-timestep
matching for different latent resolutions, leading to up to 7.0xspeedup on FLUX-1.dev and 3.0xon
Stable Diffusion 3 with negligible quality degradation. Furthermore, our RALU is complementarily
applicable to existing temporal acceleration methods and timestep-distilled models, leading to up to
15.9xspeedup.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0340 - Training-free Mixed-Resolution Latent Upsampling for Spatially Accelerated Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jeong, Wongi, Lee, Kyungryeol, Seo, Hoigi, Chun, Se Young

