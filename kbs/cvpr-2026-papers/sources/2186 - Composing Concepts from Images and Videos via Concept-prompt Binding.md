---
doc_type: source
venue: CVPR 2026
paper_index: 2186
---

# 2186. Composing Concepts from Images and Videos via Concept-prompt Binding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_Composing_Concepts_from_Images_and_Videos_via_Concept-prompt_Binding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_Composing_Concepts_from_Images_and_Videos_via_Concept-prompt_Binding_CVPR_2026_paper.pdf
- Authors: Kong, Xianghao, Zhang, Zeyu, Guo, Yuwei, Zhao, Zhuoran, Zhang, Songchun, Rao, Anyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/2186 - Composing Concepts from Images and Videos via Concept-prompt Binding]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]

## Abstract

Visual concept composition, which aims to integrate different elements from images and videos into a
single, coherent visual output, still falls short in accurately extracting complex concepts from
visual inputs and flexibly combining concepts from both images and videos. We introduce Bind &
Compose, a one-shot method that enables flexible visual concept composition by binding visual
concepts with corresponding prompt tokens and composing the target prompt with bound tokens from
various sources. It adopts a hierarchical binder structure for cross-attention conditioning in
Diffusion Transformers to encode visual concepts into corresponding prompt tokens for accurate
decomposition of complex visual concepts. To improve concept-token binding accuracy, we design a
Diversify-and-Absorb Mechanism that uses an extra absorbent token to eliminate the impact of
concept-irrelevant details when training with diversified prompts. To enhance the compatibility
between image and video concepts, we present a Temporal Disentanglement Strategy that decouples the
training process of video concepts into two stages with a dual-branch binder structure for temporal
modeling. Evaluations demonstrate that our method achieves superior concept consistency, prompt
fidelity, and motion quality over existing approaches, opening up new possibilities for visual
creativity.

