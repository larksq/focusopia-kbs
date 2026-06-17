---
doc_type: short
full_text: sources/1943 - Temporal Equilibrium MeanFlow - Bridging the Scale Gap for One-Step Generation.md
---

# 1943. Temporal Equilibrium MeanFlow: Bridging the Scale Gap for One-Step Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Temporal Equilibrium MeanFlow: Bridging the Scale Gap for One-Step Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_Temporal_Equilibrium_MeanFlow_Bridging_the_Scale_Gap_for_One-Step_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_Temporal_Equilibrium_MeanFlow_Bridging_the_Scale_Gap_for_One-Step_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

MeanFlow is a powerful few-step generative framework that can be trained from scratch, but its
performance degrades significantly when the one-step loss uses a large portion of training data.
This stems from a temporal scale imbalance: gradients from different stages of generation contribute
unevenly, leading to unstable optimization--evident in blurry samples and high FID scores. The core
issue is a conflict between two opposing forces: terms that amplify variance over long time spans
and strong constraints needed near the start of generation, which a fixed sampling strategy cannot
reconcile. To resolve this, we propose Temporal Equilibrium MeanFlow (TEMF), which balances these
competing demands through two simple yet effective components: (1) a temporal equilibrium weighting
function that equalizes gradient influence across all time scales, and (2) a dynamic boundary
scheduler that gradually shifts training focus--from stabilizing early steps to refining the full
trajectory as training progresses. Without changing the model architecture, TEMF retains true
one-step generation with classifier-free guidance, achieving a state-of-the-art FID of 2.62 on
ImageNet 256x256--achieving the best results among diffusion- and flow-based one-step methods.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1943 - Temporal Equilibrium MeanFlow - Bridging the Scale Gap for One-Step Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Yuanpeng, Chen, Yunpeng, Zhang, Xinyu, Liao, Chao, Zhao, Hengshuang

