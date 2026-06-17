---
doc_type: short
full_text: sources/2971 - AutoRegressive Generation with B-rep Holistic Token Sequence Representation.md
---

# 2971. AutoRegressive Generation with B-rep Holistic Token Sequence Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AutoRegressive Generation with B-rep Holistic Token Sequence Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AutoRegressive_Generation_with_B-rep_Holistic_Token_Sequence_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AutoRegressive_Generation_with_B-rep_Holistic_Token_Sequence_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

Previous representation and generation approaches for the B-rep relied on graph-based
representations that disentangle geometric and topological features through decoupled computational
pipelines, thereby precluding the application of sequence-based generative frameworks, such as
transformer architectures that have demonstrated remarkable performance. In this paper, we propose
BrepARG, the first attempt to encode B-rep's geometry and topology into a holistic token sequence
representation, enabling sequence-based B-rep generation with an autoregressive architecture.
Specifically, BrepARG encodes B-rep into 3 types of tokens: geometry and position tokens
representing geometric features, and face index tokens representing topology. Then the holistic
token sequence is constructed hierarchically, starting with constructing the geometry blocks (i.e.,
faces and edges) using the above tokens, followed by geometry block sequencing. Finally, we assemble
the holistic sequence representation for the entire B-rep. We also construct a transformer-based
autoregressive model that learns the distribution over holistic token sequences via next-token
prediction, using a multi-layer decoder-only architecture with causal masking. Experiments
demonstrate that BrepARG achieves state-of-the-art (SOTA) performance. BrepARG validates the
feasibility of representing B-rep as holistic token sequences, opening new directions for B-rep
generation.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2971 - AutoRegressive Generation with B-rep Holistic Token Sequence Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiahao, Bai, Yunpeng, Dai, Yongkang, Guo, Hao, Gan, Hongping, Shi, Yilei

