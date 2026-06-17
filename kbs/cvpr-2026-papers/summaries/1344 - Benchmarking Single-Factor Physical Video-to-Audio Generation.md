---
doc_type: short
full_text: sources/1344 - Benchmarking Single-Factor Physical Video-to-Audio Generation.md
---

# 1344. Benchmarking Single-Factor Physical Video-to-Audio Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Benchmarking Single-Factor Physical Video-to-Audio Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Benchmarking_Single-Factor_Physical_Video-to-Audio_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Benchmarking_Single-Factor_Physical_Video-to-Audio_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative video-to-audio (V2A) models produce highly plausible soundtracks, but it remains unclear
whether they capture the underlying physical processes. Existing evaluations emphasize perceptual
realism and overlook physical correctness under controlled interventions. In this paper, we
introduce FlatSounds, a benchmark that audits the physical reasoning of V2A models through: 1)
controlled counterfactual pairs in which a single physical factor is varied, and 2) single-video
pattern tests that probe internal consistency and directional trends. These settings test whether
the generated audio correctly reflects specific physical properties and timings. Our evaluation of
state-of-the-art models reveals a consistent trade-off: models rely more on text captions than the
visual stream to infer physics and semantics. Captions generally improve physical and semantic
accuracy, but paradoxically degrade temporal alignment. Our results highlight the need to move
beyond audio quality toward learning physical processes directly from pixels. Finally, we find that
our physics-based metrics correlate strongly with human preference tests on our own data.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1344 - Benchmarking Single-Factor Physical Video-to-Audio Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Tingle, Gururani, Siddharth, Shih, Kevin J., Bhatt, Gantavya, Lee, Sang-gil, Kong, Zhifeng, Goel, Arushi, Anumanchipalli, Gopala, Liu, Ming-Yu

