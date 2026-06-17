---
doc_type: short
full_text: sources/3139 - GeoCoT - Towards Reliable Remote Sensing Reasoning with Manifold Perspective.md
---

# 3139. GeoCoT: Towards Reliable Remote Sensing Reasoning with Manifold Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoCoT: Towards Reliable Remote Sensing Reasoning with Manifold Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_GeoCoT_Towards_Reliable_Remote_Sensing_Reasoning_with_Manifold_Perspective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_GeoCoT_Towards_Reliable_Remote_Sensing_Reasoning_with_Manifold_Perspective_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have shown strong potential in remote sensing (RS) through
multi-task reasoning and cross-modal generalization.However, existing RS-MLLMs mainly rely on a
single shared expert for all tasks, making it hard to produce reliable results. Meanwhile, the
intrinsic redundancy and homogeneity of RS images bring substantial difficulties for both training
and inference. These challenges directly conflict with the demands of remote sensing, which values
task precision and trustworthy reasoning.To address these limitations, we propose GeoCoT, a
manifold-driven mixture-of-experts (MoE) system with Chain-of-Thought (CoT) reasoning. GeoCoT
introduces Mani-MoE, a sparse expert architecture grounded in local manifold mapping. It projects
high-dimensional tokens onto low-rank subspaces adaptively to eliminate redundancy and uncover
intrinsic structure, and then routes them through a sparse expert pathway, where gating decisions
are guided by the manifold structure of the input.To optimize this architecture, we adopt a
CoT-driven multi-stage training strategy. It leverages a cold-start phase for domain adaptation,
followed by our RS Vision Group Relative Policy Optimization (RSV-GRPO) to systematically strengthen
structured reasoning from global to objectives. Furthermore, we innovatively build *RS-CoT-20k*
dataset for task-specific supervision.Extensive experiments on multi-task datasets demonstrate that
GeoCoT outperforms prior approaches, achieving 5.27 \% higher average accuracy than the
state-of-the-art method. Our code will be available.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3139 - GeoCoT - Towards Reliable Remote Sensing Reasoning with Manifold Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Daixun, Li, Zirui, He, Sibo, Tian, Jiayun, Cao, Mingxiang, Xie, Weiying, Wang, Yunke, Zhang, Xin, Zhang, Yusi, Li, Yunsong, Xu, Chang, Fang, Leyuan

