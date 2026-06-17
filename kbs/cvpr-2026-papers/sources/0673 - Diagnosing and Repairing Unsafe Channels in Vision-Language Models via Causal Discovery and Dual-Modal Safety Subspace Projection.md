---
doc_type: source
venue: CVPR 2026
paper_index: 673
---

# 0673. Diagnosing and Repairing Unsafe Channels in Vision-Language Models via Causal Discovery and Dual-Modal Safety Subspace Projection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_Diagnosing_and_Repairing_Unsafe_Channels_in_Vision-Language_Models_via_Causal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_Diagnosing_and_Repairing_Unsafe_Channels_in_Vision-Language_Models_via_Causal_CVPR_2026_paper.pdf
- Authors: Fu, Jinhu, Lou, Yihang, Si, Qingyi, Zhang, Shudong, Su, Sen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0673 - Diagnosing and Repairing Unsafe Channels in Vision-Language Models via Causal Discovery and Dual-Modal Safety Subspace Projection]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) have achieved impressive performance across multimodal
understanding and reasoning tasks, yet their internal safety mechanisms remain opaque and poorly
controlled. In this work, we present a comprehensive framework for diagnosing and repairing unsafe
channels within LVLMs. We first perform causal mediation analysis to identify neurons and layers
that are causally responsible for unsafe behaviors. Based on these findings, we introduce a
dual-modal safety subspace projection method that learns generalized safety subspaces for both
visual and textual modalities through generalized eigen-decomposition between benign and malicious
activations. During inference, activations are dynamically projected toward these safety subspaces
via a hybrid fusion mechanism that adaptively balances visual and textual corrections, effectively
suppressing unsafe features while preserving semantic fidelity.Extensive experiments on multiple
LVLM safety benchmarks demonstrate that our causal-subspace repair framework significantly enhances
safety robustness without degrading general multimodal capabilities, outperforming prior activation
steering and alignment-based baselines. Moreover, our approach demonstrates robust transferability,
effectively defending against unseen and adaptive attacks.

