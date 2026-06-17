---
doc_type: source
venue: CVPR 2026
paper_index: 3744
---

# 3744. Cinematic Audio Source Separation Using Visual Cues

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Cinematic_Audio_Source_Separation_Using_Visual_Cues_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Cinematic_Audio_Source_Separation_Using_Visual_Cues_CVPR_2026_paper.pdf
- Authors: Zhang, Kang, Lee, Suyeon, Senocak, Arda, Chung, Joon Son
- Local PDF: not downloaded

## Linked summary

- [[summaries/3744 - Cinematic Audio Source Separation Using Visual Cues]]

## Concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/flow-matching|Flow Matching]]

## Abstract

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

