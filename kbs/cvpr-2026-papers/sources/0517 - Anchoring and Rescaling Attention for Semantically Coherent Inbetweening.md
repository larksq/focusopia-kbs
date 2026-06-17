---
doc_type: source
venue: CVPR 2026
paper_index: 517
---

# 0517. Anchoring and Rescaling Attention for Semantically Coherent Inbetweening

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Anchoring_and_Rescaling_Attention_for_Semantically_Coherent_Inbetweening_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Anchoring_and_Rescaling_Attention_for_Semantically_Coherent_Inbetweening_CVPR_2026_paper.pdf
- Authors: Choi, Tae Eun, Shim, Sumin, Kim, Junhyeok, Hwang, Seong Jae
- Local PDF: not downloaded

## Linked summary

- [[summaries/0517 - Anchoring and Rescaling Attention for Semantically Coherent Inbetweening]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/diffusion-models|Diffusion Models]]

## Abstract

Generative inbetweening (GI) seeks to synthesize realistic intermediate frames between the first and
last keyframes beyond mere interpolation. As sequences become sparser and motions larger, previous
GI models struggle with inconsistent frames with unstable pacing and semantic misalignment. Since GI
involves fixed endpoints and numerous plausible paths, this task requires additional guidance gained
from the keyframes and text to specify the intended path. Thus, we give semantic and temporal
guidance from the keyframes and text onto each intermediate frame through Keyframe-anchored
Attention Bias. We also better enforce frame consistency with Rescaled Temporal RoPE, which allows
self-attention to attend to keyframes more faithfully. TGI-Bench, the first benchmark specifically
designed for text-conditioned GI evaluation, enables challenge-targeted evaluation to analyze GI
models. Without additional training, our method achieves state-of-the-art frame consistency,
semantic fidelity, and pace stability for both short and long sequences across diverse challenges.

