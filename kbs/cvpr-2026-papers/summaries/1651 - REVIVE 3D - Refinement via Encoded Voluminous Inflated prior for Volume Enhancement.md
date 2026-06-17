---
doc_type: short
full_text: sources/1651 - REVIVE 3D - Refinement via Encoded Voluminous Inflated prior for Volume Enhancement.md
---

# 1651. REVIVE 3D: Refinement via Encoded Voluminous Inflated prior for Volume Enhancement

**Source type:** CVPR 2026 accepted paper
**Paper title:** REVIVE 3D: Refinement via Encoded Voluminous Inflated prior for Volume Enhancement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_REVIVE_3D_Refinement_via_Encoded_Voluminous_Inflated_prior_for_Volume_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_REVIVE_3D_Refinement_via_Encoded_Voluminous_Inflated_prior_for_Volume_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent generative models have shown strong performance in generating diverse 3D assets from 2D
images, a fundamental research topic in computer vision and graphics. However, these models still
struggle to generate voluminous 3D assets when the input is a flat image that provides limited 3D
cues. We introduce REVIVE 3D, a two-stage, plugand-play pipeline for generating voluminous 3D assets
from flat images. In Stage 1, we construct an Inflated Prior by inflating the foreground silhouette
to recover global volume and superimposing part-aware details to capture local structure. In Stage
2, 3D Latent Refinement injects Gaussian noise into the Inflated Prior's latent and then denoises
it, using the prior's geometric cues to leverage the backbone's pretrained 3D knowledge.
Furthermore, our framework supports image-conditioned 3D editing. To quantify volume and surface
flatness, we propose Compactness and Normal Anisotropy. We validate Compactness and Normal
Anisotropy through a user study, showing that these metrics align with human perception of volume
and quality. We show that REVIVE 3D achieves state-of-the-art performance on a challenging flat
image dataset, based on extensive qualitative and quantitative evaluations.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/1651 - REVIVE 3D - Refinement via Encoded Voluminous Inflated prior for Volume Enhancement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Hankyeol, Baek, Wooyeol, Kim, Seongdo, Kim, Jongyoo

