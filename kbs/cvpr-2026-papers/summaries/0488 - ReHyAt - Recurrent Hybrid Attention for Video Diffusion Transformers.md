---
doc_type: short
full_text: sources/0488 - ReHyAt - Recurrent Hybrid Attention for Video Diffusion Transformers.md
---

# 0488. ReHyAt: Recurrent Hybrid Attention for Video Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReHyAt: Recurrent Hybrid Attention for Video Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ghafoorian_ReHyAt_Recurrent_Hybrid_Attention_for_Video_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ghafoorian_ReHyAt_Recurrent_Hybrid_Attention_for_Video_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in video diffusion models have shifted towards transformer-based architectures,
achieving state-of-the-art video generation but at the cost of quadratic attention complexity, which
severely limits scalability for longer sequences. We introduce ReHyAt, a Recurrent Hybrid Attention
mechanism that combines the fidelity of softmax attention with the efficiency of linear attention,
enabling chunk-wise recurrent reformulation and constant memory usage. Unlike the concurrent
linear-only SANA Video, ReHyAt's hybrid design allows efficient distillation from existing
softmax-based models, reducing the training cost by two orders of magnitude to 160 GPU hours, while
being competitive in the quality. Our light-weight distillation and finetuning pipeline provides a
recipe that can be applied to future state-of-the-art bidirectional softmax-based models.
Experiments on VBench and VBench-2.0, as well as a human preference study, demonstrate that ReHyAt
achieves state-of-the-art video quality while reducing attention cost from quadratic to linear,
unlocking practical scalability for long-duration and on-device video generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0488 - ReHyAt - Recurrent Hybrid Attention for Video Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ghafoorian, Mohsen, Habibian, Amirhossein

