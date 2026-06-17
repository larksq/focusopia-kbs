---
doc_type: short
full_text: sources/0577 - Envisioning the Future, One Step at a Time.md
---

# 0577. Envisioning the Future, One Step at a Time

**Source type:** CVPR 2026 accepted paper
**Paper title:** Envisioning the Future, One Step at a Time
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Baumann_Envisioning_the_Future_One_Step_at_a_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Baumann_Envisioning_the_Future_One_Step_at_a_Time_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately anticipating how complex, diverse scenes will evolve requires models that represent
uncertainty, simulate along extended interaction chains, and efficiently explore many plausible
futures. Yet most existing approaches rely on dense video or latent-space prediction, expending
substantial capacity on dense appearance rather than on the underlying sparse trajectories of points
in the scene. This makes large-scale exploration of future hypotheses costly and limits performance
when long-horizon, multi-modal motion is essential. We address this by formulating the prediction of
open-set future scene dynamics as step-wise inference over sparse point trajectories. Our
autoregressive diffusion model advances these trajectories through short, locally predictable
transitions, explicitly modeling the growth of uncertainty over time. This dynamics-centric
representation enables fast rollout of thousands of diverse futures from a single image, optionally
guided by initial constraints on motion, while maintaining physical plausibility and long-range
coherence. We further introduce OWM, a benchmark for open-set motion prediction based on diverse
in-the-wild videos, to evaluate accuracy and variability of predicted trajectory distributions under
real-world uncertainty. Our method matches or surpasses dense simulators in predictive accuracy
while achieving orders-of-magnitude higher sampling speed, making open-set future prediction both
scalable and practical.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/0577 - Envisioning the Future, One Step at a Time]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Baumann, Stefan Andreas, Wiese, Jannik, Martorella, Tommaso, Kalayeh, Mahdi M., Ommer, Björn

