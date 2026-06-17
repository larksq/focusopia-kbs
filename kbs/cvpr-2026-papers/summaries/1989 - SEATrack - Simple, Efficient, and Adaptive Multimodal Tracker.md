---
doc_type: short
full_text: sources/1989 - SEATrack - Simple, Efficient, and Adaptive Multimodal Tracker.md
---

# 1989. SEATrack: Simple, Efficient, and Adaptive Multimodal Tracker

**Source type:** CVPR 2026 accepted paper
**Paper title:** SEATrack: Simple, Efficient, and Adaptive Multimodal Tracker
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_SEATrack_Simple_Efficient_and_Adaptive_Multimodal_Tracker_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_SEATrack_Simple_Efficient_and_Adaptive_Multimodal_Tracker_CVPR_2026_paper.pdf

## Abstract-backed summary

Parameter-efficient fine-tuning (PEFT) in multimodal tracking reveals a concerning trend where
recent performance gains are often achieved at the cost of inflated parameter budgets, which
fundamentally erodes PEFT's efficiency promise. In this work, we introduce SEATrack, a Simple,
Efficient, and Adaptive two-stream multimodal tracker that tackles this performance-efficiency
dilemma from two complementary perspectives. We first prioritize cross-modal alignment of matching
responses, an underexplored yet pivotal factor that we argue is essential for breaking the
trade-off. Specifically, we observe that modality-specific biases in existing two-stream methods
generate conflicting matching attention maps, thereby hindering effective joint representation
learning. To mitigate this, we propose AMG-LoRA, which seamlessly integrates Low-Rank Adaptation
(LoRA) for domain adaptation with Adaptive Mutual Guidance (AMG) to dynamically refine and align
attention maps across modalities. We then depart from conventional local fusion approaches by
introducing a Hierarchical Mixture of Experts (HMoE) that enables efficient global relation
modeling, effectively balancing expressiveness and computational efficiency in cross-modal fusion.
Equipped with these innovations, SEATrack advances notable progress over state-of-the-art methods in
balancing performance with efficiency across RGB-T, RGB-D, and RGB-E tracking tasks. Code is
available.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/1989 - SEATrack - Simple, Efficient, and Adaptive Multimodal Tracker]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Junbin, Xue, Ziteng, Zhang, Shihui, Chen, Kun, Hu, Weiming, Zhang, Zhipeng

