---
doc_type: short
full_text: sources/1054 - Mini Diffuser - Fast Multi-Task Diffusion Policy Training Using Two-Level Mini-Batches.md
---

# 1054. Mini Diffuser: Fast Multi-Task Diffusion Policy Training Using Two-Level Mini-Batches

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Mini Diffuser: Fast Multi-Task Diffusion Policy Training Using Two-Level Mini-Batches
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.09430v2
- PDF: https://arxiv.org/pdf/2505.09430v2

## Abstract-backed summary

We present a method that reduces, by an order of magnitude, the time and memory needed to train
multi-task vision-language robotic diffusion policies. This improvement arises from a previously
underexplored distinction between action diffusion and the image diffusion techniques that inspired
it: In image generation, the target is high-dimensional. By contrast, in action generation, the
dimensionality of the target is comparatively small, and only the image condition is
high-dimensional. Our approach, \emph{Mini Diffuser}, exploits this asymmetry by introducing
\emph{two-level minibatching}, which pairs multiple noised action samples with each vision-language
condition, instead of the conventional one-to-one sampling strategy. To support this batching
scheme, we introduce architectural adaptations to the diffusion transformer that prevent information
leakage across samples while maintaining full conditioning access. In RLBench simulations,
Mini-Diffuser achieves 95\% of the performance of state-of-the-art multi-task diffusion policies,
while using only 5\% of the training time and 7\% of the memory. Real-world experiments further
validate that Mini-Diffuser preserves the key strengths of diffusion-based policies, including the
ability to model multimodal action distributions and produce behavior conditioned on diverse
perceptual inputs. Code available at mini-diffuse-actor.github.io

## Key concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/high-level|High Level]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/1054 - Mini Diffuser - Fast Multi-Task Diffusion Policy Training Using Two-Level Mini-Batches]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yutong Hu, Pinhao Song, Kehan Wen, Renaud Detry

