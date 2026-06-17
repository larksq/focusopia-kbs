---
doc_type: short
full_text: sources/0086 - VFP - Variational Flow-Matching Policy for Multi-Modal Robot Manipulation.md
---

# 0086. VFP: Variational Flow-Matching Policy for Multi-Modal Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VFP: Variational Flow-Matching Policy for Multi-Modal Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.01622v2
- PDF: https://arxiv.org/pdf/2508.01622v2

## Abstract-backed summary

Flow-matching-based policies have recently emerged as a promising approach for learning-based robot
manipulation, offering significant acceleration in action sampling compared to diffusion-based
policies. However, conventional flow-matching methods struggle with multi-modality, often collapsing
to averaged or ambiguous behaviors in complex manipulation tasks. To address this, we propose the
Variational Flow-Matching Policy (VFP), which introduces a variational latent prior for mode-aware
action generation and effectively captures both task-level and trajectory-level multi-modality. VFP
further incorporates Kantorovich Optimal Transport (K-OT) for distribution-level alignment and
utilizes a Mixture-of-Experts (MoE) decoder for mode specialization and efficient inference. We
comprehensively evaluate VFP on 41 simulated tasks and 3 real-robot tasks, demonstrating its
effectiveness and sampling efficiency in both simulated and real-world settings. Results show that
VFP achieves a 49% relative improvement in task success rate over standard flow-based baselines in
simulation, and further outperforms them on real-robot tasks, while still maintaining fast inference
and a compact model size. More details are available on our project page:
https://sites.google.com/view/varfp/

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0086 - VFP - Variational Flow-Matching Policy for Multi-Modal Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xuanran Zhai, Qianyou Zhao, Qiaojun Yu, Ce Hao

