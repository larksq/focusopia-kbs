---
doc_type: short
full_text: sources/2493 - MU-GeNeRF - Multi-view Uncertainty-guided Generalizable Neural Radiance Fields for Distractor-aware Scene.md
---

# 2493. MU-GeNeRF: Multi-view Uncertainty-guided Generalizable Neural Radiance Fields for Distractor-aware Scene

**Source type:** CVPR 2026 accepted paper
**Paper title:** MU-GeNeRF: Multi-view Uncertainty-guided Generalizable Neural Radiance Fields for Distractor-aware Scene
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mu_MU-GeNeRF_Multi-view_Uncertainty-guided_Generalizable_Neural_Radiance_Fields_for_Distractor-aware_Scene_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mu_MU-GeNeRF_Multi-view_Uncertainty-guided_Generalizable_Neural_Radiance_Fields_for_Distractor-aware_Scene_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalizable Neural Radiance Fields (GeNeRF) enable high-quality scene reconstruction from a
limited number of views and can generalize to unseen scenes. However, in real-world environments,
transient distractors disrupt structural consistency across views, leading to deviated supervision
signals and degraded reconstruction quality. Existing distractor-free NeRF methods rely on per-scene
optimization and they estimate uncertainty from per-view reconstruction errors to remove
distractors, but this is unreliable to GeNeRF, because it may misjudge inconsistent static
structures from source views as distractors. To address this issue, we propose MUGeNeRF: a
multi-view uncertainty-guided distractor-aware GeNeRF method, aim to effectively alleviate GeNeRF's
robust modeling challenges in dynamic scenes with transient distractions. We explicitly decompose
distractor awareness into two complementary uncertainty modeling tasks: Source-view uncertainty,
serving as a transferable prior during the feed-forward process, captures structural inconsistencies
across source views caused by viewpoint changes or dynamic factors; Target-view uncertainty focuses
on observation anomalies caused by transient changes to infer distractor spatial distribution. These
two uncertainties are integrated into a heteroscedastic reconstruction loss that guides adaptive
supervision weighting, boosting the model's capability to detect and suppress distractors, and
enabling more robust geometric modeling. Extensive experiments demonstrate that our method not only
outperforms existing GeNeRF approaches but also rivals the performance of scene-specific
distractor-free NeRFs.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2493 - MU-GeNeRF - Multi-view Uncertainty-guided Generalizable Neural Radiance Fields for Distractor-aware Scene]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mu, Wenjie, Li, Zhan, Su, Chuanzhou, Shen, Xuanyi, Liu, Ziniu, Lu, Fan, Mo, Yujian, Zhao, Junqiao, Feng, Tiantian, Ye, Chen, Chen, Guang

