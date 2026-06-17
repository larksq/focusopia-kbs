---
doc_type: short
full_text: sources/3094 - Collaborative Multi-Mode Pruning for Vision-Language Models.md
---

# 3094. Collaborative Multi-Mode Pruning for Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Collaborative Multi-Mode Pruning for Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Collaborative_Multi-Mode_Pruning_for_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Collaborative_Multi-Mode_Pruning_for_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) have advanced rapidly within the unified Transformer architecture, yet
their deployment on resource-constrained devices remains challenging due to high computational
complexity. While pruning has emerged as an effective technique for compressing VLMs, existing
approaches predominantly focus on a single mode by pruning either parameters or tokens, neglecting
fully exploring the inherent redundancy in each mode, which leads to substantial performance
degradation at high pruning ratios. To address the above limitations, we propose Collaborative
Multi-Mode Pruning (CoMP), a novel framework tailored for VLMs by performing joint parameter and
token pruning. Specifically, we first design a Collaborative Importance Metric (CIM) that
investigates the mutual interference between the coupled parameters and tokens. It incorporates
distinct significance of tokens into the computation of parameter importance scores, while
simultaneously mitigating the affect of pruned parameters on token importance scores. Moreover, we
develop a Multi-Mode Pruning Strategy (MPS) that decomposes the overall pruning process into a
sequence of pruning stages, while in each stage we estimate the priory of different pruning modes
based on their pruning cost and adaptively shift to the optimal one. Additionally, MPS integrates
the historical cost and random exploration, in order to achieve a stable pruning process and avoid
local optimum. Extensive experiments across various vision-language tasks and models demonstrate
that our method effectively promotes the performance under high pruning ratios by comparing to the
state-of-the-art approaches. The source code is available at https://github.com/Wuzimeng/CoMP.git.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3094 - Collaborative Multi-Mode Pruning for Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zimeng, Wang, Yunhong, Wang, Donghao, Chen, Jiaxin

