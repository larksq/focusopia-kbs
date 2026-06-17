---
doc_type: source
venue: CVPR 2026
paper_index: 1716
---

# 1716. Evolutionary Multimodal Reasoning via Hierarchical Semantic Representation for Intent Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Evolutionary_Multimodal_Reasoning_via_Hierarchical_Semantic_Representation_for_Intent_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Evolutionary_Multimodal_Reasoning_via_Hierarchical_Semantic_Representation_for_Intent_Recognition_CVPR_2026_paper.pdf
- Authors: Zhou, Qianrui, Xu, Hua, Gu, Yunjin, Wang, Yifan, Li, Songze, Zhang, Hanlei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1716 - Evolutionary Multimodal Reasoning via Hierarchical Semantic Representation for Intent Recognition]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Abstract

Multimodal intent recognition aims to infer human intents by jointly modeling various modalities,
playing a pivotal role in real-world dialogue systems. However, current methods struggle to model
hierarchical semantics underlying complex intents and lack the capacity for self-evolving reasoning
over multimodal representations. To address these issues, we propose HIER, a novel method that
integrates hierarchical semantic representation with evolutionary reasoning based on Multimodal
Large Language Model (MLLM). Inspired by human cognition, HIER introduces a structured reasoning
paradigm that organizes multimodal semantics into three progressively abstracted levels. It starts
with modality-specific tokens capturing localized semantic cues, which are then clustered via a
label-guided strategy to form mid-level semantic concepts. To capture higher-order structure,
inter-concept relations are selected using JS divergence scores to highlight salient dependencies
across concepts. These hierarchical representations are then injected into MLLM via CoT-driven
prompting, enabling step-wise reasoning. Besides, HIER utilizes a self-evolution mechanism that
refines semantic representations through MLLM feedback, allowing dynamic adaptation during
inference. Experiments on three challenging benchmarks show that HIER consistently outperforms
state-of-the-art methods and MLLMs with 1-3% gains across all metrics. Code and more results are
available at https://github.com/thuiar/HIER.

