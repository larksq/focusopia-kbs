---
doc_type: short
full_text: sources/2610 - Hear What Matters! Text-conditioned Selective Video-to-Audio Generation.md
---

# 2610. Hear What Matters! Text-conditioned Selective Video-to-Audio Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hear What Matters! Text-conditioned Selective Video-to-Audio Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Hear_What_Matters_Text-conditioned_Selective_Video-to-Audio_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Hear_What_Matters_Text-conditioned_Selective_Video-to-Audio_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

This work introduces a new task, text-conditioned selective video-to-audio (V2A) generation, which
produces only the user-intended sound from a multi-object video. This capability is especially
crucial in multimedia production, where audio tracks are handled individually for each sound source
for precise editing, mixing, and creative control. We propose SELVA, a novel text-conditioned V2A
model that treats the text prompt as an explicit selector to distinctly extract prompt-relevant
sound-source visual features from the video encoder. To suppress text-irrelevant activations with
efficient video encoder finetuning, the proposed supplementary tokens promote cross-attention to
yield robust semantic and temporal grounding. SELVA further employs an autonomous video-mixing
scheme in a self-supervised manner to overcome the lack of mono audio track supervision. We evaluate
SELVA on VGG-MONOAUDIO, a curated benchmark of clean single-source videos for such a task. Extensive
experiments and ablations consistently verify its effectiveness across audio quality, semantic
alignment, and temporal synchronization.

## Key concepts

- [[concepts/audio-visual-generation|Audio-Visual Generation]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]

## Source note

- [[sources/2610 - Hear What Matters! Text-conditioned Selective Video-to-Audio Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Junwon, Nam, Juhan, Lee, Jiyoung

