---
doc_type: source
venue: CVPR 2026
paper_index: 3010
---

# 3010. SegQuant: A Semantics-Aware and Generalizable Quantization Framework for Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SegQuant_A_Semantics-Aware_and_Generalizable_Quantization_Framework_for_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SegQuant_A_Semantics-Aware_and_Generalizable_Quantization_Framework_for_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Zhang, Jiaji, Sun, Ruichao, Zhao, Hailiang, Wu, Jiaju, Chen, Peng, Li, Hao, Liu, Yuying, Chow, Kingsum, Xiong, Gang, Deng, Shuiguang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3010 - SegQuant - A Semantics-Aware and Generalizable Quantization Framework for Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Abstract

Diffusion models have demonstrated exceptional generative capabilities but are computationally
intensive, posing significant challenges for deployment in resource-constrained or latency-sensitive
environments.Quantization offers an effective means to reduce model size and computational cost,
with post-training quantization (PTQ) being particularly appealing due to its compatibility with
pre-trained models without requiring retraining or training data.However, existing PTQ methods for
diffusion models often rely on manual, architecture-specific heuristics that limit their
generalizability and hinder integration with industrial deployment pipelines.To address these
limitations, we propose SegQuant, a deployment-aware quantization framework that adaptively combines
complementary techniques to enhance cross-model versatility.SegQuant consists of a segment-aware,
graph-based quantization strategy (SegLinear) that captures structural semantics and spatial
heterogeneity, along with a dual-scale quantization scheme (DualScale) that preserves
polarity-asymmetric activations using a hardware-native dual-path computation, avoiding performance
penalties from custom implementations, which is crucial for maintaining visual fidelity in generated
outputs.SegQuant is broadly applicable beyond Transformer-based diffusion models, achieving strong
performance while ensuring seamless compatibility with mainstream deployment tools.

