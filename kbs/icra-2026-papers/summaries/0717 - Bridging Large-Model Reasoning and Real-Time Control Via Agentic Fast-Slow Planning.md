---
doc_type: short
full_text: sources/0717 - Bridging Large-Model Reasoning and Real-Time Control Via Agentic Fast-Slow Planning.md
---

# 0717. Bridging Large-Model Reasoning and Real-Time Control Via Agentic Fast-Slow Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Bridging Large-Model Reasoning and Real-Time Control Via Agentic Fast-Slow Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.01681v1
- PDF: https://arxiv.org/pdf/2604.01681v1

## Abstract-backed summary

Large foundation models enable powerful reasoning for autonomous systems, but mapping semantic
intent to reliable real-time control remains challenging. Existing approaches either (i) let Large
Language Models (LLMs) generate trajectories directly - brittle, hard to verify, and latency-prone -
or (ii) adjust Model Predictive Control (MPC) objectives online - mixing slow deliberation with fast
control and blurring interfaces. We propose Agentic Fast-Slow Planning, a hierarchical framework
that decouples perception, reasoning, planning, and control across natural timescales. The framework
contains two bridges. Perception2Decision compresses scenes into ego-centric topologies using an
on-vehicle Vision-Language Model (VLM) detector, then maps them to symbolic driving directives in
the cloud with an LLM decision maker - reducing bandwidth and delay while preserving
interpretability. Decision2Trajectory converts directives into executable paths: Semantic-Guided A*
embeds language-derived soft costs into classical search to bias solutions toward feasible
trajectories, while an Agentic Refinement Module adapts planner hyperparameters using feedback and
memory. Finally, MPC tracks the trajectories in real time, with optional cloud-guided references for
difficult cases. Experiments in CARLA show that Agentic Fast-Slow Planning improves robustness under
perturbations, reducing lateral deviation by up to 45% and completion time by over 12% compared to
pure MPC and an A*-guided MPC baseline. Code is available at
https://github.com/cjychenjiayi/icra2026_AFSP.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0717 - Bridging Large-Model Reasoning and Real-Time Control Via Agentic Fast-Slow Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiayi Chen, Shuai Wang, Guangxu Zhu, Chengzhong Xu

