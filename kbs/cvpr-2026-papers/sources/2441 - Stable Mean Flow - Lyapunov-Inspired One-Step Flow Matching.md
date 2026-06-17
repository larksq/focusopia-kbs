---
doc_type: source
venue: CVPR 2026
paper_index: 2441
---

# 2441. Stable Mean Flow: Lyapunov-Inspired One-Step Flow Matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Stable_Mean_Flow_Lyapunov-Inspired_One-Step_Flow_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Stable_Mean_Flow_Lyapunov-Inspired_One-Step_Flow_Matching_CVPR_2026_paper.pdf
- Authors: Zhang, Guangxun, Haberle, Mason, Geiger, Davi
- Local PDF: not downloaded

## Linked summary

- [[summaries/2441 - Stable Mean Flow - Lyapunov-Inspired One-Step Flow Matching]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Abstract

The Mean Flow Matching algorithm is the state-of-the-art for one-step generative models. Building on
this idea, we propose the Stable Mean Flow algorithm and introduce a Lyapunov-inspired stability
regularizer that enforces local non-expansivity of the single-step transport map. This design
guarantees uniqueness of characteristics and bounds trajectory drift. We conduct experiments that
show improved output quality and convergence speed over Mean Flow. Moreover, we establish explicit
upper bounds on error growth for both one-step and multi-step generation.

