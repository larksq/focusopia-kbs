---
doc_type: short
full_text: sources/2834 - SIF - Semantically In-Distribution Fingerprints for Large Vision-Language Models.md
---

# 2834. SIF: Semantically In-Distribution Fingerprints for Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SIF: Semantically In-Distribution Fingerprints for Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_SIF_Semantically_In-Distribution_Fingerprints_for_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_SIF_Semantically_In-Distribution_Fingerprints_for_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The public accessibility of Large Vision-Language Models (LVLMs) raises serious concerns about
unauthorized model reuse and intellectual property infringement. Existing ownership verification
approaches often rely on semantically abnormal queries or out-of-distribution responses as
fingerprints, which are easily recognized and removed by adversaries. We first expose this
vulnerability through the Semantic Divergence Attack (SDA), which detects and filters fingerprint
checks by measuring semantic divergence between a stolen model and a reference model, showing that
existing fingerprints are not semantic-preserving, easy to detect and bypass, and lacking
robustness. To address these weaknesses, we propose SIF (Semantically In-Distribution Fingerprints),
a non-intrusive ownership verification framework requiring no parameter modification. SIF introduces
Semantic-Aligned Fingerprint Distillation (SAFD), which distills text-generation watermark
signals--originally designed for text ownership protection rather than model protection--into the
visual modality, enabling semantically coherent yet fingerprinted responses. Robust-Fingerprint
Optimization (RFO) further simulates worst-case representation perturbations, ensuring resilience to
model modifications such as fine-tuning and quantization. Extensive experiments on LLaVA-1.5 and
Qwen2.5-VL demonstrate that SIF achieves superior stealthiness and robustness, providing a practical
solution for LVLM copyright protection.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2834 - SIF - Semantically In-Distribution Fingerprints for Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yifei, Lou, Qian, Zheng, Mengxin

