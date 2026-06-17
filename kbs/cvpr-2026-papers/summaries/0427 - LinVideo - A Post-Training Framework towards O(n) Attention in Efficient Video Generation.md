---
doc_type: short
full_text: sources/0427 - LinVideo - A Post-Training Framework towards O(n) Attention in Efficient Video Generation.md
---

# 0427. LinVideo: A Post-Training Framework towards O(n) Attention in Efficient Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** LinVideo: A Post-Training Framework towards O(n) Attention in Efficient Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_LinVideo_A_Post-Training_Framework_towards_On_Attention_in_Efficient_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_LinVideo_A_Post-Training_Framework_towards_On_Attention_in_Efficient_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Video diffusion models (DMs) have enabled high-quality video synthesis, but their computation costs
scale quadratically with sequence length due to the nature of self-attention. While linear attention
offers a more efficient alternative, fully replacing quadratic attention demands costly pretraining.
This is largely because linear attention lacks sufficient expressiveness and struggles with the
complex spatiotemporal dynamics inherent to video generation. In this paper, we present LinVideo, an
efficient data-free post-training framework that replaces a target number of self-attention modules
with linear attention while preserving performance. First, we observe a significant disparity in the
replaceability of different layers. Instead of manual or heuristic choices, we frame layer selection
as a binary classification problem and propose a selective transfer, which automatically and
progressively converts layers to linear attention with minimal performance impact. Additionally, to
overcome the ineffectiveness and even inefficiency of existing objectives in optimizing this
challenge transfer process, we introduce an anytime distribution matching (ADM) objective that
aligns the distributions of samples across any timestep along the sampling trajectory. This
objective is highly efficient and recovers model performance. Extensive experiments show that
LinVideo achieves a 1.43\text -1.71x speedup while preserving generation quality, and the 4-step
distilled models further reduce latency by 15.9\text -20.9x with only a minor drop in visual
quality.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0427 - LinVideo - A Post-Training Framework towards O(n) Attention in Efficient Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yushi, Ge, Xingtong, Gong, Ruihao, Lv, Chengtao, Zhang, Jun

