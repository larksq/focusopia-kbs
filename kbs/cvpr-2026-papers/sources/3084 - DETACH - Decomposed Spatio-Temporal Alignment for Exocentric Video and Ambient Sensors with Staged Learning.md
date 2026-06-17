---
doc_type: source
venue: CVPR 2026
paper_index: 3084
---

# 3084. DETACH : Decomposed Spatio-Temporal Alignment for Exocentric Video and Ambient Sensors with Staged Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_DETACH__Decomposed_Spatio-Temporal_Alignment_for_Exocentric_Video_and_Ambient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_DETACH__Decomposed_Spatio-Temporal_Alignment_for_Exocentric_Video_and_Ambient_CVPR_2026_paper.pdf
- Authors: Yoon, Junho, Jeong, Jaemo, Kim, Hyunju, Lee, Dongman
- Local PDF: not downloaded

## Linked summary

- [[summaries/3084 - DETACH - Decomposed Spatio-Temporal Alignment for Exocentric Video and Ambient Sensors with Staged Learning]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Aligning egocentric video with wearable sensors has shown promise for human action recognition, but
faces practical limitations in user discomfort, privacy concerns, and scalability. We explore
exocentric video with ambient sensors as a non-intrusive, scalable alternative. However, the Global
Alignment approach prevalent in egocentric-wearable settings fails in this new setting due to two
problems: (P1) inability to capture local details such as subtle motions, and (P2) over-reliance on
modality-invariant temporal features that distort negative relationships. To resolve these problems,
we propose DETACH, a decomposed spatio-temporal alignment framework. By decomposing both modalities
into spatial-temporal components, we preserve subtle temporal cues in videos from spatial features,
and convert implicit sensor channel activations into explicit spatial prototypes via online
clustering, thereby establishing cross-modal spatial grounding. To avoid over-reliance on temporal
features, a spatial-temporal weighted contrastive loss leverages this grounding for fine-grained
temporal alignment, prioritizing hard negatives and suppressing false negatives. Comprehensive
experiments with downstream tasks on Opportunity++ and HWU-USP datasets demonstrate improvements of
up to 30% in F1 and 50% in mAP over adapted egocentric-wearable baselines.

