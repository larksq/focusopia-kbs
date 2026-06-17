---
doc_type: short
full_text: sources/2306 - ACE-Merging - Data-Free Model Merging with Adaptive Covariance Estimation.md
---

# 2306. ACE-Merging: Data-Free Model Merging with Adaptive Covariance Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ACE-Merging: Data-Free Model Merging with Adaptive Covariance Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_ACE-Merging_Data-Free_Model_Merging_with_Adaptive_Covariance_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_ACE-Merging_Data-Free_Model_Merging_with_Adaptive_Covariance_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Model merging aims to combine multiple task-specific experts into a single model, but inter-task
interference often causes severe degradation, especially when the experts are trained on
heterogeneous objectives. Existing data-free methods are practical, yet largely rely on
parameter-space heuristics without explicitly modeling task statistics. In this paper, we show that
under a local linear approximation, the input covariance of each task can be estimated directly from
its fine-tuning update, providing a principled bridge between parameter changes and data geometry in
the data-free setting. Based on this insight, we propose ACE-Merging, a closed-form model merging
framework with adaptive covariance normalization, a collective structural prior, and spectral
refinement. Across both vision and language benchmarks, ACE-Merging achieves strong overall
performance among data-free baselines. In particular, it improves the average score on GPT-2 by more
than 4 points over prior methods, while also delivering strong scalability and competitive
efficiency. Our code is available at https://github.com/unravel-xu/ACE-Merging/tree/main.

## Key concepts

- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2306 - ACE-Merging - Data-Free Model Merging with Adaptive Covariance Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Bo, Wu, Haotian, Lin, Hehai, Huang, Weiquan, Zhu, Beier, Shu, Yao, Qin, Chengwei

