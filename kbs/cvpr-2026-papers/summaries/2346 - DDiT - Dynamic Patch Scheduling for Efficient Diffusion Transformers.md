---
doc_type: short
full_text: sources/2346 - DDiT - Dynamic Patch Scheduling for Efficient Diffusion Transformers.md
---

# 2346. DDiT: Dynamic Patch Scheduling for Efficient Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** DDiT: Dynamic Patch Scheduling for Efficient Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_DDiT_Dynamic_Patch_Scheduling_for_Efficient_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_DDiT_Dynamic_Patch_Scheduling_for_Efficient_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers (DiTs) have achieved state-of-the-art performance in image and video
generation, but their success comes at the cost of heavy computation. This inefficiency is largely
due to the fixed tokenization process, which uses constant-sized patches throughout the entire
denoising phase, regardless of the content's complexity. We propose dynamic tokenization, an
efficient test-time strategy that varies patch sizes based on content complexity and the denoising
timestep. Our key insight is that early timesteps usually require coarser patches to model global
structure, while later iterations demand finer (smaller-sized) patches to refine local details.
During inference, our method dynamically reallocates patch sizes across denoising steps for image
and video generation and substantially reduces cost while preserving perceptual generation quality.
Extensive experiments demonstrate the effectiveness of our approach: it achieves up to 3.52xand
3.2xspeedup on FLUX-1.Dev and Wan 2.1, respectively, without compromising the generation quality and
prompt adherence.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2346 - DDiT - Dynamic Patch Scheduling for Efficient Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Dahye, Ghadiyaram, Deepti, Gadde, Raghudeep

