---
doc_type: short
full_text: sources/0857 - Mario - Multimodal Graph Reasoning with Large Language Models.md
---

# 0857. Mario: Multimodal Graph Reasoning with Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mario: Multimodal Graph Reasoning with Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Mario_Multimodal_Graph_Reasoning_with_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Mario_Multimodal_Graph_Reasoning_with_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in large language models (LLMs) have opened new avenues for multimodal reasoning.
Yet, most existing methods still rely on pretrained vision-language models (VLMs) to encode
image-text pairs in isolation, ignoring the relational structure that real-world multimodal data
naturally form. This motivates reasoning on multimodal graphs (MMGs), where each node has textual
and visual attributes and edges provide structural cues. Enabling LLM-based reasoning on such
heterogeneous multimodal signals while preserving graph topology introduces two key challenges:
resolving weak cross-modal consistency and handling heterogeneous modality preference. To address
this, we propose Mario, a unified framework that simultaneously resolves the two above challenges
and enables effective LLM-based reasoning over MMGs. Mario consists of two innovative stages.
Firstly, a graph-conditioned VLM design that jointly refines textual and visual features through
fine-grained cross-modal contrastive learning guided by graph topology. Secondly, a
modality-adaptive graph instruction tuning mechanism that organizes aligned multimodal features into
graph-aware instruction views and employs a learnable router to surface, for each node and its
neighborhood, the most informative modality configuration to the LLM. Extensive experiments across
diverse MMG benchmarks demonstrate that Mario consistently outperforms state-of-the-art graph models
in both supervised and zero-shot scenarios for node classification and link prediction. The code
will be made available at https://github.com/sunyuanfu/Mario.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0857 - Mario - Multimodal Graph Reasoning with Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Yuanfu, Li, Kang, Guo, Pengkang, Liu, Jiajin, Tan, Qiaoyu

