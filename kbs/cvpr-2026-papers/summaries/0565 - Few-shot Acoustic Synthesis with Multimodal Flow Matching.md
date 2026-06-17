---
doc_type: short
full_text: sources/0565 - Few-shot Acoustic Synthesis with Multimodal Flow Matching.md
---

# 0565. Few-shot Acoustic Synthesis with Multimodal Flow Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Few-shot Acoustic Synthesis with Multimodal Flow Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Brunetto_Few-shot_Acoustic_Synthesis_with_Multimodal_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Brunetto_Few-shot_Acoustic_Synthesis_with_Multimodal_Flow_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating audio that is acoustically consistent with a scene is essential for immersive virtual
environments. Recent neural acoustic field methods enable spatially continuous sound rendering but
remain scene-specific, requiring dense audio measurements and costly training for each environment.
Few-shot approaches improve scalability across rooms but still rely on multiple recordings and,
being deterministic, fail to capture the inherent uncertainty of scene acoustics under sparse
context. We introduce FLow-matching ACoustic generation (FLAC), a probabilistic method for few-shot
acoustic synthesis that models the distribution of plausible room impulse responses (RIRs) given
minimal scene context. FLAC leverages a diffusion transformer trained with a flow-matching objective
to generate RIRs at arbitrary positions in novel scenes, conditioned on spatial, geometric, and
acoustic cues. FLAC outperforms state-of-the-art eight-shot baselines with one-shot on both the
AcousticRooms and Hearing Anything Anywhere datasets. To complement standard perceptual metrics, we
further introduce AGREE, a joint Acoustic-GeometRy EmbEdding, enabling geometry-consistent
evaluation of generated RIRs through retrieval and distributional metrics. This work is the first to
apply generative flow matching to explicit RIR synthesis, establishing a new direction for robust
and data-efficient acoustic synthesis. Project page: https://amandinebtto.github.io/FLAC/

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/0565 - Few-shot Acoustic Synthesis with Multimodal Flow Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Brunetto, Amandine

