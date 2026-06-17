---
doc_type: short
full_text: sources/1517 - Next-Scale Autoregressive Models for Text-to-Motion Generation.md
---

# 1517. Next-Scale Autoregressive Models for Text-to-Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Next-Scale Autoregressive Models for Text-to-Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Next-Scale_Autoregressive_Models_for_Text-to-Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Next-Scale_Autoregressive_Models_for_Text-to-Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) models offer stable and efficient training, but standard next-token prediction
is not well aligned with the temporal structure required for text-conditioned motion generation. We
introduce MoScale, a next-scale AR framework that generates motion hierarchically from coarse to
fine temporal resolutions. By providing global semantics at the coarsest scale and refining them
progressively, MoScale establishes a causal hierarchy better suited for long-range motion structure.
To improve robustness under limited text-motion data, we further incorporate cross-scale
hierarchical refinement for improving per-scale initial predictions and in-scale temporal refinement
for selective bidirectional re-prediction. MoScale achieves SOTA text-to-motion performance with
high training efficiency, scales effectively with model size, and generalizes zero-shot to diverse
motion generation and editing tasks. Code and additional materials are available on the webpage.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1517 - Next-Scale Autoregressive Models for Text-to-Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Zhiwei, Jin, Shibo, Liu, Lingjie, Zhao, Mingmin

