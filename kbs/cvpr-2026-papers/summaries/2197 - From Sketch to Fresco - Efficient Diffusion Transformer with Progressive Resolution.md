---
doc_type: short
full_text: sources/2197 - From Sketch to Fresco - Efficient Diffusion Transformer with Progressive Resolution.md
---

# 2197. From Sketch to Fresco: Efficient Diffusion Transformer with Progressive Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Sketch to Fresco: Efficient Diffusion Transformer with Progressive Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_From_Sketch_to_Fresco_Efficient_Diffusion_Transformer_with_Progressive_Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_From_Sketch_to_Fresco_Efficient_Diffusion_Transformer_with_Progressive_Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers achieve impressive generative quality but remain computationally expensive
due to iterative sampling. Recently, dynamic resolution sampling has emerged as a promising
acceleration technique by reducing the resolution of early sampling steps. However, existing methods
rely on heuristic re-noising at every resolution transition, injecting noise that breaks cross-stage
consistency and forces the model to relearn global structure. In addition, these methods
indiscriminately upsample the entire latent space at once without checking which regions have
actually converged, causing accumulated errors, and visible artifacts. Therefore, we propose Fresco,
a dynamic resolution framework that unifies re-noise and global structure across stages with
progressive upsampling, preserving both the efficiency of low-resolution drafting and the fidelity
of high-resolution refinement, with all stages aligned toward the same final target. Fresco achieves
near-lossless acceleration across diverse domains and models, including 10 times speedup on FLUX,
and 5 times on HunyuanVideo, while remaining orthogonal to distillation, quantization and feature
caching, reaching 22 times speedup when combined with distilled models.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/2197 - From Sketch to Fresco - Efficient Diffusion Transformer with Progressive Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Shikang, Chen, Guantao, He, Landis, Liu, Jiacheng, Lin, Yuqi, Zou, Chang, Zhang, Linfeng

