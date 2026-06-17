---
doc_type: short
full_text: sources/2695 - Learning to Learn Weight Generation via Local Consistency Diffusion.md
---

# 2695. Learning to Learn Weight Generation via Local Consistency Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Learn Weight Generation via Local Consistency Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guan_Learning_to_Learn_Weight_Generation_via_Local_Consistency_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_Learning_to_Learn_Weight_Generation_via_Local_Consistency_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based algorithms have emerged as promising techniques for weight generation. However,
existing solutions are limited by two challenges: generalizability and missing local supervision
targets. The first challenge stems from the inherent lack of cross-task transferability in existing
single-level optimization methods, which limits model performance on new tasks. The latter challenge
lies in existing research modeling only global optimal weights, neglecting the supervision signals
in local target weights. Furthermore, naively assigning local target weights leads to inconsistency
between local and global objectives. To address these issues, we propose Mc-Di, which integrates the
diffusion algorithm with meta-learning for better generalizability. Additionally, we extend the
vanilla diffusion into a local consistency diffusion algorithm. Our theoretical analysis and
experimental results demonstrate that the model can learn from local targets while preserving
consistency with the global optimum. We validate Mc-Di's superior accuracy and inference efficiency
on tasks that require frequent weight updates, including transfer learning, few-shot learning,
domain generalization, and language model fine-tuning.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2695 - Learning to Learn Weight Generation via Local Consistency Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guan, Yunchuan, Liu, Yu, Zhou, Ke, Shen, Zhiqi, Hwang, Jenq-Neng, Li, Lei

