---
doc_type: short
full_text: sources/3798 - C^2FG - Control Classifier-Free Guidance via Score Discrepancy Analysis.md
---

# 3798. C^2FG: Control Classifier-Free Guidance via Score Discrepancy Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** C^2FG: Control Classifier-Free Guidance via Score Discrepancy Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_C2FG_Control_Classifier-Free_Guidance_via_Score_Discrepancy_Analysis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_C2FG_Control_Classifier-Free_Guidance_via_Score_Discrepancy_Analysis_CVPR_2026_paper.pdf

## Abstract-backed summary

Classifier-Free Guidance (CFG) is a cornerstone of modern conditional diffusion models, yet its
reliance on the fixed or heuristic dynamic guidance weight is predominantly empirical and overlooks
the inherent dynamics of the diffusion process. In this paper, we provide a rigorous theoretical
analysis of the Classifier-Free Guidance. Specifically, we establish strict upper bounds on the
score discrepancy between conditional and unconditional distributions at different timesteps based
on the diffusion process.This finding explains the limitations of fixed-weight strategies and
establishes a principled foundation for time-dependent guidance. Motivated by this insight, we
introduce **Control Classifier-Free Guidance (C^2FG)**, a novel, training-free, and plug-in method
that aligns the guidance strength with the diffusion dynamics via an exponential decay control
function. Extensive experiments demonstrate that C^2FG is effective and broadly applicable across
diverse generative tasks, while also exhibiting orthogonality to existing strategies.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/3798 - C^2FG - Control Classifier-Free Guidance via Score Discrepancy Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Jiayang, Zheng, Tianyi, Zou, Jiayang, Yang, Fengxiang, Liu, Shice, Fan, Luyao, Zhang, Zheyu, Zhang, Hao, Chen, Jinwei, Jiang, Peng-Tao, Li, Bo, Wang, Jia

