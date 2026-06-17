---
doc_type: short
full_text: sources/3744 - Cinematic Audio Source Separation Using Visual Cues.md
---

# 3744. Cinematic Audio Source Separation Using Visual Cues

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cinematic Audio Source Separation Using Visual Cues
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Cinematic_Audio_Source_Separation_Using_Visual_Cues_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Cinematic_Audio_Source_Separation_Using_Visual_Cues_CVPR_2026_paper.pdf

## Abstract-backed summary

Cinematic Audio Source Separation (CASS) aims to decompose mixed film audio into speech, music, and
sound effects, enabling applications like dubbing and remastering. Existing CASS approaches are
audio-only, overlooking the inherent audio-visual nature of films, where sounds often align with
visual cues. We present the first framework for audio-visual CASS (AV-CASS), leveraging visual
context to enhance separation quality. Our method formulates CASS as a conditional generative
modeling problem using conditional flow matching, enabling multimodal audio source separation. To
address the lack of cinematic datasets with isolated sound tracks, we introduce a training data
synthesis pipeline that pairs in-the-wild audio and video streams (e.g., facial videos for speech,
scene videos for effects) and design a dedicated visual encoder for this dual-stream setup. Trained
entirely on synthetic data, our model generalizes effectively to real-world cinematic content and
achieves strong performance on synthetic, real-world, and audio-only CASS benchmarks. Code and demo
are available at https://cass-flowmatching.github.io.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/3744 - Cinematic Audio Source Separation Using Visual Cues]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Kang, Lee, Suyeon, Senocak, Arda, Chung, Joon Son

