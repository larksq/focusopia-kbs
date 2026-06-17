---
doc_type: short
full_text: sources/1316 - Taming the Long Tail - Rebalancing Adversarial Training via Adaptive Perturbation.md
---

# 1316. Taming the Long Tail: Rebalancing Adversarial Training via Adaptive Perturbation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Taming the Long Tail: Rebalancing Adversarial Training via Adaptive Perturbation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Taming_the_Long_Tail_Rebalancing_Adversarial_Training_via_Adaptive_Perturbation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Taming_the_Long_Tail_Rebalancing_Adversarial_Training_via_Adaptive_Perturbation_CVPR_2026_paper.pdf

## Abstract-backed summary

Deep neural networks are highly vulnerable to adversarial examples, i.e.,small perturbations that
can significantly degrade model performance. While adversarial training has become the primary
defense strategy, most studies focus on balanced datasets, overlooking the challenges posed by
real-world long-tail data. Motivated by the fact that perturbations in adversarial examples
inherently alter the training distribution, we theoretically investigate their impact. We first
revisit adversarial training for long-tail data and identify two key limitations: (i) a skewed
training objective caused by class imbalance, and (ii) unstable evolution of adversarial
distributions. Furthermore, we show that perturbations can simultaneously address both adversarial
vulnerability and class imbalance. Based on these insights, we propose \METHODNAME , a plug-and-play
framework that adaptively adjusts perturbations during adversarial training. Extensive experiments
demonstrate that \METHODNAME consistently enhances adversarial robustness and class-balance on
long-tailed datasets. The code is available at \href https://github.com/zhang-lilin/RobustLT
https://github.com/zhang-lilin/RobustLT .

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/1316 - Taming the Long Tail - Rebalancing Adversarial Training via Adaptive Perturbation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Lilin, Guo, Yimo, Li, Yue, Shi, Jiancheng, Liu, Xianggen

