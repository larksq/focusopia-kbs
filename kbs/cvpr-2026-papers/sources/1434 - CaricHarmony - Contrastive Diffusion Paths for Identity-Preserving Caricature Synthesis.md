---
doc_type: source
venue: CVPR 2026
paper_index: 1434
---

# 1434. CaricHarmony: Contrastive Diffusion Paths for Identity-Preserving Caricature Synthesis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CaricHarmony_Contrastive_Diffusion_Paths_for_Identity-Preserving_Caricature_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CaricHarmony_Contrastive_Diffusion_Paths_for_Identity-Preserving_Caricature_Synthesis_CVPR_2026_paper.pdf
- Authors: Wang, Dongyu, Chen, Dar-Yen, Song, Yi-Zhe
- Local PDF: not downloaded

## Linked summary

- [[summaries/1434 - CaricHarmony - Contrastive Diffusion Paths for Identity-Preserving Caricature Synthesis]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Sketch-based caricature synthesis suffers from a fundamental failure mode: when identity and shape
conditions are combined in diffusion models, they create destructive interference that causes
inevitable collapse toward either bland portraits or unrecognizable distortions. We identify the
root cause as condition signal contamination -- competing probability distributions in the denoising
trajectory that make balanced generation impossible. We present CaricHarmony, the first
training-free method that explicitly resolves this contamination through parallel uncontaminated
diffusion paths. During inference, we maintain three paths: \mathcal P ^ \mathrm i (pure identity),
\mathcal P ^ \mathrm s (pure shape), and \mathcal P ^ \mathrm i+s (harmonized output). Novel energy
functions operating on cross-attention features provide gradient guidance that steers \mathcal P ^
\mathrm i+s toward optimal balance: \mathcal E _ \mathrm shape ensures sketch fidelity through
layout and semantic alignment, while \mathcal E _ \mathrm id employs token-level correspondence
matching robust to extreme distortions. Unlike DemoCaricature requiring 70 seconds per-identity
fine-tuning or CaricatureBooth constrained to Bezier curves, CaricHarmony accepts any sketch format
and generates in under 16 seconds. Experiments demonstrate state-of-the-art performance: 0.8615
shape CLIP score (vs. 0.8450) under comparable identity consistency score, with 7.81 overall user
preference score (vs. 6.06). Our method fundamentally reconceptualizes the ID-shape conflict as
conditioning signal contamination for diffusion models, enabling unprecedented creative control
while preserving recognition.

