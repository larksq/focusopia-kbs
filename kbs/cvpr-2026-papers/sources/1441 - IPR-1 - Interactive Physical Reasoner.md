---
doc_type: source
venue: CVPR 2026
paper_index: 1441
---

# 1441. IPR-1: Interactive Physical Reasoner

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_IPR-1_Interactive_Physical_Reasoner_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_IPR-1_Interactive_Physical_Reasoner_CVPR_2026_paper.pdf
- Authors: Zhang, Mingyu, Zhuo, Lifeng, Tan, Tianxi, Xie, Guocan, Nie, Xian, Li, Yan, Zhao, Renjie, He, Zizhu, Wang, Ziyu, Cai, Jiting, Li, Yong-Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1441 - IPR-1 - Interactive Physical Reasoner]]

## Concepts

- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/world-models|World Models]]

## Abstract

Humans learn by observing, interacting with environments, and internalizing physics and causality.
We explore whether agents can similarly acquire human-like reasoning through interaction and
experience. To study this, we introduce a Game-to-Unseen (G2U) benchmark of 1,000+ heterogeneous
games that exhibit significant visual domain gaps. Existing approaches, including VLMs and world
models, struggle with underlying physics and causality due to overfitting on visual details. VLM/VLA
agents reason but lack look-ahead in interactive settings, while world models imagine but imitate
visual patterns rather than analyze physics and causality. We therefore propose IPR (Interactive
Physical Reasoner), using world-model rollouts to score and reinforce a VLM's policy, and introduce
PhysCode, a physics-centric action code aligning semantic intent with dynamics to provide a shared
action space for prediction and reasoning. Pretrained on 1,000+ games, IPR performs robustly on
levels from primitive intuition to goal-driven reasoning, and even surpasses GPT-5 overall. We find
that performance improves with more training games and interaction steps, and that the model also
zero-shot transfers to unseen games. These results support physics-centric interaction as a path to
steadily improving physical reasoning. Further demos and details can be found at
https://mybearyzhang.github.io/ipr-1.

