---
doc_type: short
full_text: sources/1522 - TAG-MoE - Task-Aware Gating for Unified Generative Mixture-of-Experts.md
---

# 1522. TAG-MoE: Task-Aware Gating for Unified Generative Mixture-of-Experts

**Source type:** CVPR 2026 accepted paper
**Paper title:** TAG-MoE: Task-Aware Gating for Unified Generative Mixture-of-Experts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_TAG-MoE_Task-Aware_Gating_for_Unified_Generative_Mixture-of-Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_TAG-MoE_Task-Aware_Gating_for_Unified_Generative_Mixture-of-Experts_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified image generation and editing models suffer from severe task interference in dense diffusion
transformers architectures, where a shared parameter space must compromise between conflicting
objectives (e.g., local editing v.s. subject-driven generation). While the sparse Mixture-of-Experts
(MoE) paradigm is a promising solution, its gating networks remain task-agnostic, operating based on
local features, unaware of global task intent. This task-agnostic nature prevents meaningful
specialization and fails to resolve the underlying task interference.In this paper, we propose a
novel framework to inject semantic intent into MoE routing. We introduce a Hierarchical Task
Semantic Annotation scheme to create structured task descriptors (e.g., scope, type, preservation).
We then design Predictive Alignment Regularization to align internal routing decisions with the
task's high-level semantics. This regularization evolves the gating network from a task-agnostic
executor to a dispatch center. Our model effectively mitigates task interference, outperforming
dense baselines in fidelity and quality, and our analysis shows that experts naturally develop clear
and semantically correlated specializations.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]

## Source note

- [[sources/1522 - TAG-MoE - Task-Aware Gating for Unified Generative Mixture-of-Experts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yu, Yan, Hongbin, Cao, Juan, Cheng, Yiji, Hang, Tiankai, He, Runze, Yin, Zijin, Zhang, Shiyi, Zhang, Yuxin, Li, Jintao, Wang, Chunyu, Lu, Qinglin, Lee, Tong-Yee, Tang, Fan

