---
doc_type: short
full_text: sources/0955 - Beyond Domain Randomization - Event-Inspired Perception for Visually Robust Adversarial Imitation from Videos.md
---

# 0955. Beyond Domain Randomization: Event-Inspired Perception for Visually Robust Adversarial Imitation from Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Beyond Domain Randomization: Event-Inspired Perception for Visually Robust Adversarial Imitation from Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.18899v1
- PDF: https://arxiv.org/pdf/2505.18899v1

## Abstract-backed summary

Imitation from videos often fails when expert demonstrations and learner environments exhibit domain
shifts, such as discrepancies in lighting, color, or texture. While visual randomization partially
addresses this problem by augmenting training data, it remains computationally intensive and
inherently reactive, struggling with unseen scenarios. We propose a different approach: instead of
randomizing appearances, we eliminate their influence entirely by rethinking the sensory
representation itself. Inspired by biological vision systems that prioritize temporal transients
(e.g., retinal ganglion cells) and by recent sensor advancements, we introduce event-inspired
perception for visually robust imitation. Our method converts standard RGB videos into a sparse,
event-based representation that encodes temporal intensity gradients, discarding static appearance
features. This biologically grounded approach disentangles motion dynamics from visual style,
enabling robust visual imitation from observations even in the presence of visual mismatches between
expert and agent environments. By training policies on event streams, we achieve invariance to
appearance-based distractors without requiring computationally expensive and environment-specific
data augmentation techniques. Experiments across the DeepMind Control Suite and the Adroit platform
for dynamic dexterous manipulation show the efficacy of our method. Our code is publicly available
at Eb-LAIfO.

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/bio-inspired|Bio Inspired]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/perception-control|Perception Control]]

## Source note

- [[sources/0955 - Beyond Domain Randomization - Event-Inspired Perception for Visually Robust Adversarial Imitation from Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Andrea Ramazzina, Vittorio Giammarino, Matteo El-Hariry, Mario Bijelic

