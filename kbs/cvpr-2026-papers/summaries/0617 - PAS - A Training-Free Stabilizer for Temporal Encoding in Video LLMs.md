---
doc_type: short
full_text: sources/0617 - PAS - A Training-Free Stabilizer for Temporal Encoding in Video LLMs.md
---

# 0617. PAS: A Training-Free Stabilizer for Temporal Encoding in Video LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAS: A Training-Free Stabilizer for Temporal Encoding in Video LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_PAS_A_Training-Free_Stabilizer_for_Temporal_Encoding_in_Video_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_PAS_A_Training-Free_Stabilizer_for_Temporal_Encoding_in_Video_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Video LLMs suffer from temporal inconsistency: small shifts in frame timing can flip attention and
suppress relevant frames. We trace this instability to the common extension of Rotary Position
Embeddings to video through multimodal RoPE. The induced inverse Fourier time kernel exhibits
frame-scale ripples that multiply adjacent frames by different factors, which perturbs attention
that should otherwise be governed by the raw query key inner product. We present Phase Aggregated
Smoothing (PAS), a simple, training-free mechanism that applies small opposed phase offsets across
heads and then aggregates their outputs. PAS preserves the per-head spectrum magnitude, while the
aggregation effectively smooths the temporal kernel and reduces phase sensitivity without changing
the positional encoding structure. Our analysis shows that the RoPE rotated logit can be
approximated as a content dot product scaled by a time kernel; smoothing this kernel yields
Lipschitz stability of attention to small temporal shifts; multi phase averaging attenuates high
frequency ripples while preserving per-head spectra under Nyquist-valid sampling. Experiments on
multiple video understanding benchmarks under matched token budgets show consistent improvements
with negligible computational overhead. PAS provides a plug and play upgrade for robust temporal
encoding in Video LLMs.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/0617 - PAS - A Training-Free Stabilizer for Temporal Encoding in Video LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Bowen, Cai, Yujun, Yang, Ming-Hsuan, Wu, Hang, Wang, Yiwei

