---
doc_type: short
full_text: sources/3196 - MaskDiME - Adaptive Masked Diffusion for Precise and Efficient Visual Counterfactual Explanations.md
---

# 3196. MaskDiME: Adaptive Masked Diffusion for Precise and Efficient Visual Counterfactual Explanations

**Source type:** CVPR 2026 accepted paper
**Paper title:** MaskDiME: Adaptive Masked Diffusion for Precise and Efficient Visual Counterfactual Explanations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_MaskDiME_Adaptive_Masked_Diffusion_for_Precise_and_Efficient_Visual_Counterfactual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_MaskDiME_Adaptive_Masked_Diffusion_for_Precise_and_Efficient_Visual_Counterfactual_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual counterfactual explanations aim to reveal the minimal semantic modifications that can alter a
model's prediction, providing causal and interpretable insights into deep neural networks. However,
existing diffusion-based counterfactual generation methods are often computationally expensive, slow
to sample, and imprecise in localizing the modified regions. To address these limitations, we
propose MaskDiME, a simple, fast, yet effective diffusion framework that unifies semantic
consistency and spatial precision through localized sampling. Our approach adaptively focuses on
decision-relevant regions to achieve localized and semantically consistent counterfactual generation
while preserving high image fidelity. Our training-free framework, MaskDiME, performs inference over
30x faster than the baseline and achieves comparable or state-of-the-art performance across five
benchmark datasets spanning diverse visual domains, establishing a practical and generalizable
solution for efficient counterfactual explanation. Our code is available at
https://github.com/clguo/MaskDiME.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3196 - MaskDiME - Adaptive Masked Diffusion for Precise and Efficient Visual Counterfactual Explanations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Changlu, Christensen, Anders Nymark, Dahl, Anders Bjorholm, Hannemose, Morten Rieger

