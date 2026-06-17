---
doc_type: source
venue: ICRA 2026
paper_index: 443
---

# 0443. The Temporal Trap: Entanglement in Pre-Trained Visual Representations for Visuomotor Policy Learning

## Provenance

- arXiv: http://arxiv.org/abs/2502.03270v3
- PDF: https://arxiv.org/pdf/2502.03270v3
- Authors: Nikolaos Tsagkas, Andreas Sochopoulos, Duolikun Danier, Chris Xiaoxuan Lu, Oisin Mac Aodha
- Local PDF: not downloaded

## Linked summary

- [[summaries/0443 - The Temporal Trap - Entanglement in Pre-Trained Visual Representations for Visuomotor Policy Learning]]

## Concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/policy-that|Policy That]]
- [[concepts/pre-trained|Pre Trained]]

## Abstract

The integration of pre-trained visual representations (PVRs) has significantly advanced visuomotor
policy learning. However, effectively leveraging these models remains a challenge. We identify
temporal entanglement as a critical, inherent issue when using these time-invariant models in
sequential decision-making tasks. This entanglement arises because PVRs, optimised for static image
understanding, struggle to represent the temporal dependencies crucial for visuomotor control. In
this work, we quantify the impact of temporal entanglement, demonstrating a strong correlation
between a policy's success rate and the ability of its latent space to capture task-progression
cues. Based on these insights, we propose a simple, yet effective disentanglement baseline designed
to mitigate temporal entanglement. Our empirical results show that traditional methods aimed at
enriching features with temporal components are insufficient on their own, highlighting the
necessity of explicitly addressing temporal disentanglement for robust visuomotor policy learning.

