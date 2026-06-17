---
doc_type: short
full_text: sources/0802 - C^2ROPE - Causal Continuous Rotary Positional Encoding for 3D Large Multimodal-Models Reasoning.md
---

# 0802. C^2ROPE: Causal Continuous Rotary Positional Encoding for 3D Large Multimodal-Models Reasoning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** C^2ROPE: Causal Continuous Rotary Positional Encoding for 3D Large Multimodal-Models Reasoning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.10551v2
- PDF: https://arxiv.org/pdf/2602.10551v2

## Abstract-backed summary

Recent advances in 3D Large Multimodal Models (LMMs) built on Large Language Models (LLMs) have
established the alignment of 3D visual features with LLM representations as the dominant paradigm.
However, the inherited Rotary Position Embedding (RoPE) introduces limitations for multimodal
processing. Specifically, applying 1D temporal positional indices disrupts the continuity of visual
features along the column dimension, resulting in spatial locality loss. Moreover, RoPE follows the
prior that temporally closer image tokens are more causally related, leading to long-term decay in
attention allocation and causing the model to progressively neglect earlier visual tokens as the
sequence length increases. To address these issues, we propose C^2RoPE, an improved RoPE that
explicitly models local spatial Continuity and spatial Causal relationships for visual processing.
C^2RoPE introduces a spatio-temporal continuous positional embedding mechanism for visual tokens. It
first integrates 1D temporal positions with Cartesian-based spatial coordinates to construct a
triplet hybrid positional index, and then employs a frequency allocation strategy to encode
spatio-temporal positional information across the three index components. Additionally, we introduce
Chebyshev Causal Masking, which determines causal dependencies by computing the Chebyshev distance
of image tokens in 2D space. Evaluation results across various benchmarks, including 3D scene
reasoning and 3D visual question answering, demonstrate C^2RoPE's effectiveness. The code is be
available at https://github.com/ErikZ719/C2RoPE.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/long-term|Long Term]]
- [[concepts/recent-advances|Recent Advances]]
- [[concepts/spatio-temporal|Spatio Temporal]]

## Source note

- [[sources/0802 - C^2ROPE - Causal Continuous Rotary Positional Encoding for 3D Large Multimodal-Models Reasoning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guanting Ye, Qiyan Zhao, Wenhao Yu, Xiaofeng Zhang, Jianmin Ji, Yanyong Zhang, Ka-Veng Yuen

