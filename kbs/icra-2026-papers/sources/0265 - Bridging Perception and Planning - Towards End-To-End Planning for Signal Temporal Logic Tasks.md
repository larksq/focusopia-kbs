---
doc_type: source
venue: ICRA 2026
paper_index: 265
---

# 0265. Bridging Perception and Planning: Towards End-To-End Planning for Signal Temporal Logic Tasks

## Provenance

- arXiv: http://arxiv.org/abs/2509.12813v2
- PDF: https://arxiv.org/pdf/2509.12813v2
- Authors: Bowen Ye, Junyue Huang, Yang Liu, Xiaozhen Qiao, Xiang Yin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0265 - Bridging Perception and Planning - Towards End-To-End Planning for Signal Temporal Logic Tasks]]

## Concepts

- [[concepts/end-end|End End]]
- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/long-horizon-tasks|Long Horizon Tasks]]
- [[concepts/motion-planning|Motion Planning]]

## Abstract

We investigate the task and motion planning problem for Signal Temporal Logic (STL) specifications
in robotics. Existing STL methods rely on pre-defined maps or mobility representations, which are
ineffective in unstructured real-world environments. We propose the \emph{Structured-MoE STL
Planner} (\textbf{S-MSP}), a differentiable framework that maps synchronized multi-view camera
observations and an STL specification directly to a feasible trajectory. S-MSP integrates STL
constraints within a unified pipeline, trained with a composite loss that combines trajectory
reconstruction and STL robustness. A \emph{structure-aware} Mixture-of-Experts (MoE) model enables
horizon-aware specialization by projecting sub-tasks into temporally anchored embeddings. We
evaluate S-MSP using a high-fidelity simulation of factory-logistics scenarios with temporally
constrained tasks. Experiments show that S-MSP outperforms single-expert baselines in STL
satisfaction and trajectory feasibility. A rule-based \emph{safety filter} at inference improves
physical executability without compromising logical correctness, showcasing the practicality of the
approach.

