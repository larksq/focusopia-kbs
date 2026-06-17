---
doc_type: source
venue: CVPR 2026
paper_index: 1216
---

# 1216. Lyapunov Probes for Hallucination Detection in Large Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luan_Lyapunov_Probes_for_Hallucination_Detection_in_Large_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luan_Lyapunov_Probes_for_Hallucination_Detection_in_Large_Foundation_Models_CVPR_2026_paper.pdf
- Authors: Luan, Bozhi, Li, Gen, Qin, Yalan, Guo, Jifeng, Zhou, Yun, Wu, Faguo, Zheng, Hongwei, Wu, Wenjun, Fan, Zhaoxin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1216 - Lyapunov Probes for Hallucination Detection in Large Foundation Models]]

## Concepts

- [[concepts/hallucination-detection|Hallucination Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

We address hallucination detection in Large Language Models (LLMs) and Multimodal Large Language
Models (MLLMs) by framing the problem through the lens of dynamical systems stability theory. Rather
than treating hallucination as a straightforward classification task, we conceptualize (M)LLMs as
dynamical systems, where factual knowledge is represented by stable equilibrium points within the
representation space. Our main insight is that hallucinations tend to arise at the boundaries of
knowledge--transition regions separating stable and unstable zones. To capture this phenomenon, we
propose Lyapunov Probes: lightweight networks trained with derivative-based stability constraints
that enforce a monotonic decay in confidence under input perturbations. By performing systematic
perturbation analysis and applying a two-stage training process, these probes reliably distinguish
between stable factual regions and unstable, hallucination-prone areas. Experiments on diverse
datasets and models demonstrate consistent improvements over existing baselines.

