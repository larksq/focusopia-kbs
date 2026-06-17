---
doc_type: short
full_text: sources/0017 - UniComp - Rethinking Video Compression Through Informational Uniqueness.md
---

# 0017. UniComp: Rethinking Video Compression Through Informational Uniqueness

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniComp: Rethinking Video Compression Through Informational Uniqueness
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_UniComp_Rethinking_Video_Compression_Through_Informational_Uniqueness_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_UniComp_Rethinking_Video_Compression_Through_Informational_Uniqueness_CVPR_2026_paper.pdf

## Abstract-backed summary

Distinct from attention-based compression methods, this paper presents an information uniqueness
driven video compression framework, termed UniComp, which aims to maximize the information fidelity
of video representations under constrained computational budgets. Starting from the
information-theoretic perspective, we formulate the vision compression as an optimization problem
that minimizes conditional entropy (reconstruction error) between retained and full tokens. To
achieve this, we introduce the notion of information uniqueness to measure intrinsic redundancy
among tokens to link with reconstruction error. Based on uniqueness, we design three modules--Frame
Group Fusion, Token Allocation, and Spatial Dynamic Compression--that progressively perform semantic
frame grouping, adaptive resource allocation, and fine-grained spatial compression. Extensive
experiments demonstrate that UniComp consistently outperforms existing compression methods in
preserving essential visual tokens under limited computational budgets, highlighting the pivotal
role of information uniqueness in token compression efficacy.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0017 - UniComp - Rethinking Video Compression Through Informational Uniqueness]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Chao, Chen, Shimin, Lin, Minliang, Qiao, Limeng, Wan, Guanglu, Ma, Lin

