---
doc_type: short
full_text: sources/0521 - Multimodal Diffusion Forcing for Forceful Manipulation.md
---

# 0521. Multimodal Diffusion Forcing for Forceful Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multimodal Diffusion Forcing for Forceful Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.04812v2
- PDF: https://arxiv.org/pdf/2511.04812v2

## Abstract-backed summary

Given a dataset of expert trajectories, standard imitation learning approaches typically learn a
direct mapping from observations (e.g., RGB images) to actions. However, such methods often overlook
the rich interplay between different modalities, i.e., sensory inputs, actions, and rewards, which
is crucial for modeling robot behavior and understanding task outcomes. In this work, we propose
Multimodal Diffusion Forcing, a unified framework for learning from multimodal robot trajectories
that extends beyond action generation. Rather than modeling a fixed distribution, MDF applies random
partial masking and trains a diffusion model to reconstruct the trajectory. This training objective
encourages the model to learn temporal and cross-modal dependencies, such as predicting the effects
of actions on force signals or inferring states from partial observations. We evaluate MDF on
contact-rich, forceful manipulation tasks in simulated and real-world environments. Our results show
that MDF not only delivers versatile functionalities, but also achieves strong performance, and
robustness under noisy observations. More visualizations can be found on our
$\href{https://unified-df.github.io}{website}$.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Source note

- [[sources/0521 - Multimodal Diffusion Forcing for Forceful Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zixuan Huang, Huaidian Hou, Dmitry Berenson

