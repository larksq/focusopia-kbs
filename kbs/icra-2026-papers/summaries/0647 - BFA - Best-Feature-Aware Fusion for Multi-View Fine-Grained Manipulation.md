---
doc_type: short
full_text: sources/0647 - BFA - Best-Feature-Aware Fusion for Multi-View Fine-Grained Manipulation.md
---

# 0647. BFA: Best-Feature-Aware Fusion for Multi-View Fine-Grained Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** BFA: Best-Feature-Aware Fusion for Multi-View Fine-Grained Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.11161v3
- PDF: https://arxiv.org/pdf/2502.11161v3

## Abstract-backed summary

In real-world scenarios, multi-view cameras are typically employed for fine-grained manipulation
tasks. Existing approaches (e.g., ACT) tend to treat multi-view features equally and directly
concatenate them for policy learning. However, it will introduce redundant visual information and
bring higher computational costs, leading to ineffective manipulation. For a fine-grained
manipulation task, it tends to involve multiple stages while the most contributed view for different
stages is varied over time. In this paper, we propose a plug-and-play best-feature-aware (BFA)
fusion strategy for multi-view manipulation tasks, which is adaptable to various policies. Built
upon the visual backbone of the policy network, we design a lightweight network to predict the
importance score of each view. Based on the predicted importance scores, the reweighted multi-view
features are subsequently fused and input into the end-to-end policy network, enabling seamless
integration. Notably, our method demonstrates outstanding performance in fine-grained manipulations.
Experimental results show that our approach outperforms multiple baselines by 22-46% success rate on
different tasks. Our work provides new insights and inspiration for tackling key challenges in
fine-grained manipulations.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/0647 - BFA - Best-Feature-Aware Fusion for Multi-View Fine-Grained Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zihan Lan, Weixin Mao, Haosheng Li, Le Wang, Tiancai Wang, Haoqiang Fan, Osamu Yoshie

