---
doc_type: source
venue: CVPR 2026
paper_index: 3922
---

# 3922. Prefill-Time Intervention for Mitigating Hallucination in Large Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Prefill-Time_Intervention_for_Mitigating_Hallucination_in_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Prefill-Time_Intervention_for_Mitigating_Hallucination_in_Large_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Zhang, Chengsheng, Sun, Chenghao, Jiang, Xinyan, Li, Wei, Tian, Xinmei
- Local PDF: not downloaded

## Linked summary

- [[summaries/3922 - Prefill-Time Intervention for Mitigating Hallucination in Large Vision-Language Models]]

## Concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (LVLMs) have achieved remarkable progress in visual-textual
understanding, yet their reliability is critically undermined by hallucinations, i.e., the
generation of factually incorrect or inconsistent responses.While recent studies using steering
vectors demonstrated promise in reducing hallucinations, a notable challenge remains: they
inadvertently amplify the severity of residual hallucinations. We attribute this to their exclusive
focus on the decoding stage, where errors accumulate autoregressively and progressively worsen
subsequent hallucinatory outputs.To address this, we propose Prefill-Time Intervention (PTI), a
novel steering paradigm that intervenes only once during the prefill stage, enhancing the initial
Key-Value (KV) cache before error accumulation occurs.Specifically, PTI is modality-aware, deriving
distinct directions for visual and textual representations. This intervention is decoupled to steer
keys toward visually-grounded objects and values to filter background noise, correcting
hallucination-prone representations at their source.Extensive experiments demonstrate PTI's
significant performance in mitigating hallucinations and its generalizability across diverse
decoding strategies, LVLMs, and benchmarks. Moreover, PTI is orthogonal to existing decoding-stage
methods, enabling plug-and-play integration and further boosting performance.

