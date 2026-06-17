---
doc_type: source
venue: ICRA 2026
paper_index: 1005
---

# 1005. Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning

## Provenance

- arXiv: http://arxiv.org/abs/2506.15828v3
- PDF: https://arxiv.org/pdf/2506.15828v3
- Authors: Emanuele Musumeci, Michele Brienza, Francesco Argenziano, Abdel Hakim Drid, Vincenzo Suriani, Daniele Nardi, Domenico D. Bloisi
- Local PDF: not downloaded

## Linked summary

- [[summaries/1005 - Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Abstract

Embodied agents need to plan and act reliably in real and complex 3D environments. Classical
planning (e.g., PDDL) offers structure and guarantees, but in practice it fails under noisy
perception and incorrect predicate grounding. On the other hand, Large Language Models (LLMs)-based
planners leverage commonsense reasoning, yet frequently propose actions that are unfeasible or
unsafe. Following recent works that combine the two approaches, we introduce ContextMatters, a
framework that fuses LLMs and classical planning to perform hierarchical goal relaxation: the LLM
helps ground symbols to the scene and, when the target is unreachable, it proposes functionally
equivalent goals that progressively relax constraints, adapting the goal to the context of the
agent's environment. Operating on 3D Scene Graphs, this mechanism turns many nominally unfeasible
tasks into tractable plans and enables context-aware partial achievement when full completion is not
achievable. Our experimental results show a +52.45% Success Rate improvement over state-of-the-art
LLMs+PDDL baseline, demonstrating the effectiveness of our approach. Moreover, we validate the
execution of ContextMatter in a real world scenario by deploying it on a TIAGo robot. Code, dataset,
and supplementary materials are available to the community at
https://lab-rococo-sapienza.github.io/context-matters/.

