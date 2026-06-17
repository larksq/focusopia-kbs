---
doc_type: short
full_text: sources/2704 - SODA - Sensitivity-Oriented Dynamic Acceleration for Diffusion Transformer.md
---

# 2704. SODA: Sensitivity-Oriented Dynamic Acceleration for Diffusion Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** SODA: Sensitivity-Oriented Dynamic Acceleration for Diffusion Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_SODA_Sensitivity-Oriented_Dynamic_Acceleration_for_Diffusion_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_SODA_Sensitivity-Oriented_Dynamic_Acceleration_for_Diffusion_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers have become a dominant paradigm in visual generation, yet their low inference
efficiency remains a key bottleneck hindering further advancement. Among common training-free
techniques, caching offers high acceleration efficiency but often compromises fidelity, whereas
pruning shows the opposite trade-off. Integrating caching with pruning achieves a balance between
acceleration and generation quality. However, existing methods typically employ fixed and heuristic
schemes to configure caching and pruning strategies. While they roughly follow the overall
sensitivity trend of generation models to acceleration, they fail to capture fine-grained and
complex variations, inevitably skipping highly sensitive computations and leading to quality
degradation. Furthermore, such manually designed strategies exhibit poor generalization. To address
these issues, we propose SODA, a Sensitivity-Oriented Dynamic Acceleration method that adaptively
performs caching and pruning based on fine-grained sensitivity. SODA builds an offline sensitivity
error modeling framework across timesteps, layers, and modules to capture the sensitivity to
different acceleration operations. The cache intervals are optimized via dynamic programming with
sensitivity error as the cost function, minimizing the impact of caching on model sensitivity.
During pruning and cache reuse, SODA adaptively determines the pruning timing and rate to preserve
computations of highly sensitive tokens, significantly enhancing generation fidelity. Extensive
experiments on DiT-XL/2, PixArt-\alpha, and OpenSora demonstrate that SODA achieves state-of-the-art
generation fidelity under controllable acceleration ratios. Our code is released publicly at:
https://github.com/leaves162/SODA.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/2704 - SODA - Sensitivity-Oriented Dynamic Acceleration for Diffusion Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Tong, Fu, Yusen, Sun, Guoying, Kong, Jingde, Tian, Zhuotao, Su, Jingyong

