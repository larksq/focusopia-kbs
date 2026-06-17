---
doc_type: short
full_text: sources/3407 - VMonarch - Efficient Video Diffusion Transformers with Structured Attention.md
---

# 3407. VMonarch: Efficient Video Diffusion Transformers with Structured Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** VMonarch: Efficient Video Diffusion Transformers with Structured Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_VMonarch_Efficient_Video_Diffusion_Transformers_with_Structured_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_VMonarch_Efficient_Video_Diffusion_Transformers_with_Structured_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

The quadratic complexity of the attention mechanism severely limits the context scalability of Video
Diffusion Transformers (DiTs). We find that the highly sparse spatio-temporal attention patterns
exhibited in Video DiTs can be naturally represented by the Monarch matrix. It is a class of
structured matrices with flexible sparsity, enabling sub-quadratic attention via an alternating
minimization algorithm. Accordingly, we propose VMonarch, a novel attention mechanism for Video DiTs
that enables efficient computation over the dynamic sparse patterns with structured Monarch
matrices. First, we adapt spatio-temporal Monarch factorization to explicitly capture the
intra-frame and inter-frame correlations of the video data. Second, we introduce a recomputation
strategy to mitigate artifacts arising from instabilities during alternating minimization of Monarch
matrices. Third, we propose a novel online entropy algorithm fused into FlashAttention, enabling
fast Monarch matrix updates for long sequences. Extensive experiments demonstrate that VMonarch
achieves comparable or superior generation quality to full attention on VBench after minimal
fine-tuning. It overcomes the attention bottleneck in Video DiTs, reduces attention FLOPs by a
factor of 17.5, and achieves a speedup of over 5 times in attention computation for long videos,
surpassing state-of-the-art sparse attention methods at 90% sparsity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3407 - VMonarch - Efficient Video Diffusion Transformers with Structured Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Cheng, Chen, Haoxian, Hou, Liang, Fan, Qi, Wu, Gangshan, Tao, Xin, Wang, Limin

