---
doc_type: short
full_text: sources/1656 - Just-in-Time - Training-Free Spatial Acceleration for Diffusion Transformers.md
---

# 1656. Just-in-Time: Training-Free Spatial Acceleration for Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Just-in-Time: Training-Free Spatial Acceleration for Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Just-in-Time_Training-Free_Spatial_Acceleration_for_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Just-in-Time_Training-Free_Spatial_Acceleration_for_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers have established a new state-of-the-art in image synthesis, but the high
computational cost of iterative sampling severely hampers their practical deployment. While existing
acceleration methods often focus on the temporal domain, they overlook the substantial spatial
redundancy inherent in the generative process, where global structures emerge long before
fine-grained details are formed. The uniform computational treatment of all spatial regions
represents a critical inefficiency. In this paper, we introduce Just-in-Time (JiT), a novel
training-free framework that addresses this challenge by acceleration in the spatial domain. JiT
formulates a spatially approximated generative ordinary differential equation (ODE) that drives the
full latent state evolution based on computations from a dynamically selected, sparse subset of
anchor tokens. To ensure seamless transitions as new tokens are incorporated to expand the
dimensions of the latent state, we propose a deterministic micro-flow, a simple and effective
finite-time ODE that maintains both structural coherence and statistical correctness. Extensive
experiments on the state-of-the-art FLUX.1-dev model demonstrate that JiT achieves up to a 7x
speedup with nearly lossless performance, significantly outperforming existing acceleration methods
and establishing a new and superior trade-off between inference speed and generation fidelity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1656 - Just-in-Time - Training-Free Spatial Acceleration for Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Wenhao, Li, Ji, Liu, Zhaoqiang

