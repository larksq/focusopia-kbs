---
doc_type: short
full_text: sources/0405 - Temporal Representation Enhancement (TRE) - Learning to Forget Dominant Patterns for Enhanced Temporal Spiking Features.md
---

# 0405. Temporal Representation Enhancement (TRE): Learning to Forget Dominant Patterns for Enhanced Temporal Spiking Features

**Source type:** CVPR 2026 accepted paper
**Paper title:** Temporal Representation Enhancement (TRE): Learning to Forget Dominant Patterns for Enhanced Temporal Spiking Features
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Temporal_Representation_Enhancement_TRE_Learning_to_Forget_Dominant_Patterns_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Temporal_Representation_Enhancement_TRE_Learning_to_Forget_Dominant_Patterns_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Spiking Neural Networks (SNNs) naturally process visual inputs across multiple timesteps, offering
rich temporal dynamics and energy-efficient computation. However, the temporally invariant
supervision commonly used in training tends to reinforce the same dominant response patterns across
timesteps, leading to redundant representations and limiting temporal discriminability. To overcome
this limitation, we introduce Temporal Representation Enhancement(TRE), a novel learning-to-forget
paradigm that encourages more diverse and complementary temporal representations. TRE identifies
high-contribution semantic patterns through class-specific contribution estimation and temporal
accumulation, and selectively suppresses them using a dynamic modulation strategy. By redirecting
the model's attention toward alternative yet informative semantic cues, TRE promotes the learning of
complementary features across timesteps. This approach not only strengthens the temporal
discriminative capacity of SNNs but also enables more effective multi-timestep learning by
leveraging richer semantic information. Extensive experiments on both static image datasets and
dynamic neuromorphic datasets demonstrate that TRE consistently improves classification accuracy and
feature diversity across different SNN backbones.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/0405 - Temporal Representation Enhancement (TRE) - Learning to Forget Dominant Patterns for Enhanced Temporal Spiking Features]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Wei, Yang, Li, Wang, Yufei, Xiao, Han, Cai, Boyu, Hu, Weiming

