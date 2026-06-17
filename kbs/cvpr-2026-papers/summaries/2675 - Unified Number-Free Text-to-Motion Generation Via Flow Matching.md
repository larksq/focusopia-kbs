---
doc_type: short
full_text: sources/2675 - Unified Number-Free Text-to-Motion Generation Via Flow Matching.md
---

# 2675. Unified Number-Free Text-to-Motion Generation Via Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Number-Free Text-to-Motion Generation Via Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Unified_Number-Free_Text-to-Motion_Generation_Via_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Unified_Number-Free_Text-to-Motion_Generation_Via_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative models excel at motion synthesis for a fixed number of agents but struggle to generalize
with variable agents. Based on limited, domain-specific data, existing methods employ autoregressive
models to generate motion recursively, which suffer from inefficiency and error accumulation. We
propose Unified Motion Flow (UMF), which consists of Pyramid Motion Flow (P-Flow) and Semi-Noise
Motion Flow (S-Flow). UMF decomposes the number-free motion generation into a single-pass motion
prior generation stage and multi-pass reaction generation stages. Specifically, UMF utilizes a
unified latent space to bridge the distribution gap between heterogeneous motion datasets, enabling
effective unified training. For motion prior generation, P-Flow operates on hierarchical resolutions
conditioned on different noise levels, thereby mitigating computational overheads. For reaction
generation, S-Flow learns a joint probabilistic path that adaptively performs reaction
transformation and context reconstruction, alleviating error accumulation. Extensive results and
user studies demonstrate UMF's effectiveness as a generalist model for multi-person motion
generation from text. Project page: https://githubhgh.github.io/umf/.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/2675 - Unified Number-Free Text-to-Motion Generation Via Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Guanhe, Celiktutan, Oya

