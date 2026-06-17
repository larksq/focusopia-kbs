---
doc_type: short
full_text: sources/2526 - Token Reduction via Local and Global Contexts Optimization for Efficient Video Large Language Models.md
---

# 2526. Token Reduction via Local and Global Contexts Optimization for Efficient Video Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Token Reduction via Local and Global Contexts Optimization for Efficient Video Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Token_Reduction_via_Local_and_Global_Contexts_Optimization_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Token_Reduction_via_Local_and_Global_Contexts_Optimization_for_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (VLLMs) demonstrate strong video understanding but suffer from
inefficiency due to redundant visual tokens. Existing pruning primary targets intra-frame spatial
redundancy or prunes inside the LLM with shallow-layer overhead, yielding suboptimal spatiotemporal
reduction and underutilizing long-context compressibility. All of them often discard subtle yet
informative context from merged or pruned tokens. In this paper, we propose a new perspective that
elaborates token Anchors within intra-frame and inter-frame to comprehensively aggregate the
informative contexts via local-global Optimal Transport (AOT). Specifically, we first establish
local- and global-aware token anchors within each frame under the attention guidance, which then
optimal transport aggregates the informative contexts from pruned tokens, constructing intra-frame
token anchors. Then, building on the temporal frame clips, the first frame within each clip will be
considered as the keyframe anchors to ensemble similar information from consecutive frames through
optimal transport, while keeping distinct tokens to represent temporal dynamics, leading to
efficient token reduction in a training-free manner. Extensive evaluations show that our proposed
AOT obtains competitive performances across various short- and long-video benchmarks on leading
video LLMs, obtaining substantial computational efficiency while preserving temporal and visual
fidelity.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/2526 - Token Reduction via Local and Global Contexts Optimization for Efficient Video Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jinlong, Jiang, Liyuan, Zhang, Haonan, Sebe, Nicu

