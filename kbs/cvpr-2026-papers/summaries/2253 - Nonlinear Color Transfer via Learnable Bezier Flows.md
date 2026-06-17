---
doc_type: short
full_text: sources/2253 - Nonlinear Color Transfer via Learnable Bezier Flows.md
---

# 2253. Nonlinear Color Transfer via Learnable Bezier Flows

**Source type:** CVPR 2026 accepted paper
**Paper title:** Nonlinear Color Transfer via Learnable Bezier Flows
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Nonlinear_Color_Transfer_via_Learnable_Bezier_Flows_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Nonlinear_Color_Transfer_via_Learnable_Bezier_Flows_CVPR_2026_paper.pdf

## Abstract-backed summary

Color transfer aims to match the color distribution of a content image (source) to that of a style
image (target) while preserving structure and perceptual realism. Yet modulation-based flow models
such as ModFlows often produce trajectory misalignment and artifacts because they rely on strictly
linear transport paths. We propose NCT, a nonlinear color transfer framework that replaces linear
paths with Bezier trajectories, enabling smooth, nonlinear, and perceptually coherent color
transfer. This parameterization lets the transport bend toward plausible intermediate color regimes,
improving content-style alignment and reducing chromatic distortion. We further incorporate a
Mixture of Experts (MoE) module in the encoder to select trajectory experts for different chromatic
regimes, improving generalization to heterogeneous data with complex illumination and materials.
Experiments show that NCT reduces artifacts and achieves more stable color transfer than prior
flow-based methods, especially on 3D-rendered or highly textured images. The code is provided in
supplementary materials.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2253 - Nonlinear Color Transfer via Learnable Bezier Flows]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Junhyoung, Jo, Seongwoon, Park, JeongHun, Ryou, Yeonji, Yang, Jeongha, Kim, Jangho

