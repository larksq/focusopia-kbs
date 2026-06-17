---
doc_type: short
full_text: sources/0269 - Resource-Constrained Robotic Planning in the Face of Mixed Uncertainty.md
---

# 0269. Resource-Constrained Robotic Planning in the Face of Mixed Uncertainty

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Resource-Constrained Robotic Planning in the Face of Mixed Uncertainty
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.05797v1
- PDF: https://arxiv.org/pdf/2605.05797v1

## Abstract-backed summary

Robots operate under significant uncertainty, from quantifiable noise to unquantifiable unknowns,
and must account for strict operational constraints, such as limited resources. In this paper, we
consider the problem of synthesizing robust strategies to guide a robot's actions in fulfilling a
given task, while ensuring the system never exhausts its resources. To solve this problem, we first
model the robotic system as a Consumption Markov Decision Process with Set-valued
Transitions(CMDPST), a unified framework modelling nondeterministic actions, quantifiable and
unquantifiable uncertainty, and resource consumption. Then, we combine the CMDPST with the task
specification, expressed as a Linear Temporal Logic over finite traces (LTLf ) formula. Lastly, we
address the resource constrained optimal robust strategy synthesis problem, which aims to synthesize
a strategy that maximizes the probability of satisfying the LTLf objective without resource
exhaustion. Our solution involves two techniques: a direct unrolling-based method and a more
efficient, optimized approach that leverages state-space pruning for better performance. Experiments
on a warehouse transportation network show the effectiveness of the proposed solutions.

## Key concepts

- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]
- [[concepts/that-leverages|That Leverages]]

## Source note

- [[sources/0269 - Resource-Constrained Robotic Planning in the Face of Mixed Uncertainty]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yihao Yin, Pian Yu, Andrea Turrini, Zhiming Chi, Yong Li, Lijun Zhang

