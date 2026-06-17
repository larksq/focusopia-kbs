---
doc_type: short
full_text: sources/0788 - Dataset Distillation by Influence Matching.md
---

# 0788. Dataset Distillation by Influence Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dataset Distillation by Influence Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Dataset_Distillation_by_Influence_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Dataset_Distillation_by_Influence_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

We revisit dataset distillation from an outcome-centric perspective. Rather than aligning process
surrogates (per-step gradients or training trajectories), Influence Matching (Inf-Match) aligns the
final outcome of training: it learns a compact synthetic set whose effect on the converged
parameters matches that of the full dataset. Concretely, we introduce a fully differentiable,
sample-level influence estimator that quantifies parameter shifts from adding or removing data,
without time-consuming inverse-Hessian products or convexity assumptions. The estimator runs in
linear time by unrolling the optimization dynamics and applying a first-order Taylor approximation.
We then learn the synthetic set by minimizing the mismatch between its influence and that of the
real dataset, yielding outcome alignment rather than heuristic process imitation. Inf-Match delivers
the best accuracy across standard classification benchmarks. For instance, on Tiny-ImageNet
(IPC=10), Inf-Match attains 31.5%, a +4.7% improvement over NCFM. Beyond classification, Inf-Match
scales to vision-language distillation on Flickr30K, outperforming strong process-matching
baselines. For instance, with 200 to 1000 synthetic samples, our method achieved a leading
impressive average on image/text retrieval tasks, higher than NCFM by 2.5%. The code will be
released via https://github.com/hrtan/infmatch.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/0788 - Dataset Distillation by Influence Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Haoru, Wang, Wang, Wu, Sitong, Wu, Xiuzhe, Sun, Yang-Tian, Chang, Chirui, Zhang, Shaofeng, Qi, Xiaojuan

