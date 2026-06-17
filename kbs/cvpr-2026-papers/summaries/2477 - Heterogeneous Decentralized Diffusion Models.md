---
doc_type: short
full_text: sources/2477 - Heterogeneous Decentralized Diffusion Models.md
---

# 2477. Heterogeneous Decentralized Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Heterogeneous Decentralized Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Heterogeneous_Decentralized_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Heterogeneous_Decentralized_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Training frontier-scale diffusion models often requires substantial computational resources
concentrated in tightly-coupled clusters, limiting participation to well-resourced institutions.
While Decentralized Diffusion Models (DDM) enable training multiple experts in isolation, existing
approaches require 1176 GPU-days and homogeneous training objectives across all experts. We present
an efficient framework that dramatically reduces resource requirements while supporting
heterogeneous training objectives. Our approach combines three key contributions: (1) a
heterogeneous decentralized training paradigm that allows experts to use different objectives (DDPM
and Flow Matching), unified at inference time without any retraining; (2) pretrained checkpoint
conversion from ImageNet-DDPM to Flow Matching objectives, accelerating convergence and enabling
initialization without objective-specific pretraining; and (3) PixArt-\alpha's efficient
AdaLN-Single architecture, reducing parameters while maintaining quality. Experiments on
LAION-Aesthetics show that, relative to the training scale reported for prior DDM work, our approach
reduces the compute by 16xand data by 14x. Under aligned inference settings, our heterogeneous
configuration achieves better FID and higher intra-prompt diversity than the homogeneous baseline.
By eliminating synchronization requirements and enabling mixed DDPM/FM objectives, our framework
makes decentralized generative model training accessible to contributors with single GPUs requiring
only 24--48GB VRAM.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2477 - Heterogeneous Decentralized Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Zhiying, Seraj, Raihan, Villagra, Marcos, Roy, Bidhan

