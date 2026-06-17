---
doc_type: source
venue: CVPR 2026
paper_index: 1400
---

# 1400. GeCo-SRT: Geometry-aware Continual Adaptation for Cross-Task Sim-to-Real Transfer

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_GeCo-SRT_Geometry-aware_Continual_Adaptation_for_Cross-Task_Sim-to-Real_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_GeCo-SRT_Geometry-aware_Continual_Adaptation_for_Cross-Task_Sim-to-Real_Transfer_CVPR_2026_paper.pdf
- Authors: Yu, Wenbo, Xia, Wenke, Zhang, Weitao, Hu, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/1400 - GeCo-SRT - Geometry-aware Continual Adaptation for Cross-Task Sim-to-Real Transfer]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Bridging the sim-to-real gap is important for applying low-cost simulation data to real-world
robotic systems. However, previous methods are severely limited by treating each transfer as an
isolated endeavor, demanding repeated, costly tuning and wasting prior transfer experience.To move
beyond isolated sim-to-real, we build a continual cross-task sim-to-real transfer paradigm centered
on knowledge accumulation across iterative transfers, thereby enabling effective and efficient
adaptation to novel tasks. Thus, we propose GeCo-SRT, a geometry-aware continual adaptation method.
It utilizes domain-invariant and task-invariant knowledge from local geometric features as a
transferable foundation to accelerate adaptation during subsequent sim-to-real transfers. This
method starts with a geometry-aware mixture-of-experts module, which dynamically activates experts
to specialize in distinct geometric knowledge to bridge observation sim-to-real gap. Further, the
geometry-expert-guided prioritized experience replay module preferentially samples from
underutilized experts, refreshing specialized knowledge to combat forgetting and maintain robust
cross-task performance.Leveraging knowledge accumulated during iterative transfer, GeCo-SRT method
not only achieves 52% average performance improvement over the baseline, but also demonstrates
significant data efficiency for new task adaptation with only 1/6 data.We hope this work inspires
approaches for efficient, low-cost cross-task sim-to-real transfer.

