---
doc_type: short
full_text: sources/3012 - Efficient All-Pairs Correlation Volume Sampling for Optical Flow Estimation.md
---

# 3012. Efficient All-Pairs Correlation Volume Sampling for Optical Flow Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient All-Pairs Correlation Volume Sampling for Optical Flow Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Briedis_Efficient_All-Pairs_Correlation_Volume_Sampling_for_Optical_Flow_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Briedis_Efficient_All-Pairs_Correlation_Volume_Sampling_for_Optical_Flow_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent optical flow estimation methods often employ local cost sampling from a dense all-pairs
correlation volume. This results in quadratic computational and memory complexity in the number of
pixels. Although an alternative memory-efficient implementation with on-demand cost computation
exists, this is significantly slower in practice and therefore many prior methods process images at
downsampled resolutions, missing fine-grained details. To address this, we propose an algorithm for
both memory and compute-efficient implementation of the all-pairs correlation volume sampling, still
matching the exact mathematical operator as defined by RAFT. Our approach outperforms on-demand
sampling by up to 92% while maintaining equally low memory usage, and performs at least on par with
the default implementation with up to 99% lower memory usage. As cost sampling makes up a
significant portion of the overall runtime, this can translate to up to 63% savings for the total
end-to-end model inference on high-resolution inputs. Our evaluation of existing methods includes an
8K ultra-high-resolution dataset and an inference-time extension of the SEA-RAFT method. With this,
we achieve state-of-the-art results at high resolutions both in accuracy and runtime.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/3012 - Efficient All-Pairs Correlation Volume Sampling for Optical Flow Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Briedis, Karlis Martins, Gross, Markus, Schroers, Christopher

