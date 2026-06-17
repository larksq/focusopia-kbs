---
doc_type: short
full_text: sources/0942 - DRiffusion - Draft-and-Refine Process Parallelizes Diffusion Models with Ease.md
---

# 0942. DRiffusion: Draft-and-Refine Process Parallelizes Diffusion Models with Ease

**Source type:** CVPR 2026 accepted paper
**Paper title:** DRiffusion: Draft-and-Refine Process Parallelizes Diffusion Models with Ease
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_DRiffusion_Draft-and-Refine_Process_Parallelizes_Diffusion_Models_with_Ease_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_DRiffusion_Draft-and-Refine_Process_Parallelizes_Diffusion_Models_with_Ease_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved remarkable success in generating high-fidelity content but suffer
from slow, iterative sampling, resulting in high latency that limits their use in interactive
applications. We introduce DRiffusion, a parallel sampling framework that parallelizes diffusion
inference through a draft-and-refine process. DRiffusion employs skip transitions to generate
multiple draft states for future timesteps and computes their corresponding noises in parallel,
which are then used in the standard denoising process to produce refined results. Theoretically, our
method achieves an acceleration rate of \tfrac 1 n or \tfrac 2 n+1 , depending on whether the
conservative or aggressive mode is used, where n denotes the number of devices. Empirically,
DRiffusion attains 1.4x-3.7x speedup across multiple diffusion models while incur minimal
degradation in generation quality: on MS-COCO dataset, both FID and CLIP remain largely on par with
those of the original model, while PickScore and HPSv2.1 show only minor average drops of 0.17 and
0.43, respectively. These results verify that DRiffusion delivers substantial acceleration and
preserves perceptual quality.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0942 - DRiffusion - Draft-and-Refine Process Parallelizes Diffusion Models with Ease]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Runsheng, Zhang, Chengyu, Deng, Yangdong

