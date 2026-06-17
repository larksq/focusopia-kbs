---
doc_type: short
full_text: sources/2389 - ViterbiPlanNet - Injecting Procedural Knowledge via Differentiable Viterbi for Planning in Instructional Videos.md
---

# 2389. ViterbiPlanNet: Injecting Procedural Knowledge via Differentiable Viterbi for Planning in Instructional Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** ViterbiPlanNet: Injecting Procedural Knowledge via Differentiable Viterbi for Planning in Instructional Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seminara_ViterbiPlanNet_Injecting_Procedural_Knowledge_via_Differentiable_Viterbi_for_Planning_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seminara_ViterbiPlanNet_Injecting_Procedural_Knowledge_via_Differentiable_Viterbi_for_Planning_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Procedural planning aims to predict a sequence of actions that transforms an initial visual state
into a desired goal, a fundamental ability for intelligent agents operating in complex environments.
Existing approaches typically rely on large-scale models that learn procedural structures
implicitly, resulting in limited sample-efficiency and high computational cost. In this work we
introduce ViterbiPlanNet, a principled framework that explicitly integrates procedural knowledge
into the learning process through a Differentiable Viterbi Layer (DVL). The DVL embeds a Procedural
Knowledge Graph (PKG) directly with the Viterbi decoding algorithm, replacing non-differentiable
operations with smooth relaxations that enable end-to-end optimization. This design allows the model
to learn through graph-based decoding. Experiments on CrossTask, COIN, and NIV demonstrate that
ViterbiPlanNet achieves state-of-the-art performance with an order of magnitude fewer parameters
than diffusion- and LLM-based planners. Extensive ablations show that performance gains arise from
our differentiable structure-aware training rather than post-hoc refinement, resulting in improved
sample efficiency and robustness to shorter unseen horizons. We also address testing inconsistencies
establishing a unified testing protocol with consistent splits and evaluation metrics. With this new
protocol, we run experiments multiple times and report results using bootstrapping to assess
statistical significance.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2389 - ViterbiPlanNet - Injecting Procedural Knowledge via Differentiable Viterbi for Planning in Instructional Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seminara, Luigi, Moltisanti, Davide, Furnari, Antonino

