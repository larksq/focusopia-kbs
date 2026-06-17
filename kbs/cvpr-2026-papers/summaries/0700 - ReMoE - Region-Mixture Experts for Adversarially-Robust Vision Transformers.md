---
doc_type: short
full_text: sources/0700 - ReMoE - Region-Mixture Experts for Adversarially-Robust Vision Transformers.md
---

# 0700. ReMoE: Region-Mixture Experts for Adversarially-Robust Vision Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReMoE: Region-Mixture Experts for Adversarially-Robust Vision Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_ReMoE_Region-Mixture_Experts_for_Adversarially-Robust_Vision_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_ReMoE_Region-Mixture_Experts_for_Adversarially-Robust_Vision_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) achieve state-of-the-art performance on a wide range of vision tasks, yet
they remain highly vulnerable to adversarial perturbations due to the lack of explicit region-level
semantic modeling. Adversarial perturbations are typically local and spatially structured, whereas
the globally coupled self-attention and spatially uniform feed-forward networks in ViTs propagate
local corruptions across the whole image without enforcing consistency within semantically coherent
regions. To mitigate this mismatch, we propose Region-aware Mixture-of-Experts, namely "ReMoE", a
plug-and-play module that replaces the standard feed-forward network (FFN) with a region-aware
expert layer. Specifically, our ReMoE strategically introduces multi-granularity experts (i.e.,
global, center, and regional) and couples them with an attention-guided routing mechanism that
operates on patch-to-region (P2R) and region-to-patch (R2P) transformations. This mechanism
adaptively activates the most relevant experts for each spatial location according to its attention
profile, enabling the model to capture region-level semantics and local context while preserving
global consistency, thereby providing a stronger inductive bias for adversarially robust ViT
representations. Extensive experiments demonstrate that our ReMoE substantially improves the
adversarial robustness of ViTs with only marginal additional computational cost. Our code is
available at https://github.com/zhongskr0114/ReMoE.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/0700 - ReMoE - Region-Mixture Experts for Adversarially-Robust Vision Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Qinghao, Chen, Bingzhi, Liu, Yishu, Lu, Minhua, Lu, Guangming

