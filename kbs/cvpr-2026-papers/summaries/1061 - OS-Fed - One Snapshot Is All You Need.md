---
doc_type: short
full_text: sources/1061 - OS-Fed - One Snapshot Is All You Need.md
---

# 1061. OS-Fed: One Snapshot Is All You Need

**Source type:** CVPR 2026 accepted paper
**Paper title:** OS-Fed: One Snapshot Is All You Need
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qian_OS-Fed_One_Snapshot_Is_All_You_Need_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qian_OS-Fed_One_Snapshot_Is_All_You_Need_CVPR_2026_paper.pdf

## Abstract-backed summary

Reducing communication overhead in federated learning (FL) is challenging but crucial for
large-scale distributed privacy-preserving machine learning. Unfortunately, directly compressing
model updates often leads to sub-optimal convergence due to information loss, while increasing local
computation can cause model divergence. Hence, this paper proposes a drastically different approach
that adheres to the maxim that "a picture is worth a thousand words". We observe that the entire
gradient information from local training can be effectively reconstructed from a compact, image-like
representation. Based on this observation, we propose a novel approach, OS-Fed, which performs
One-Shot Federated Learning by transmitting only a single, compact snapshot (comprising an image and
a set of learnable labels) per round. To realize this approach, OS-Fed presents new snapshot
synthesis techniques to (1) target the accumulated update of a trajectory segment to tackle gradient
noise, (2) design a multi-grid snapshot that decouples conflicting gradient directions, and (3)
incorporate error compensation to maintain training stability under extreme compression. Extensive
experiments on CV and NLP benchmarks show that OS-Fed reduces communication costs by 1.5-16xcompared
to state-of-the-art algorithms , resulting in 18-45% faster convergence.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1061 - OS-Fed - One Snapshot Is All You Need]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qian, Xuwei, Zhang, Jinghui, Tan, Yuchuan, Huang, Wenbo, Wu, Zhen, Zhou, Shen, Gao, LiSha, Ding, Ding, Dong, Fang

