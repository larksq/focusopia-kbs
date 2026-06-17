---
doc_type: short
full_text: sources/1005 - Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning.md
---

# 1005. Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.15828v3
- PDF: https://arxiv.org/pdf/2506.15828v3

## Abstract-backed summary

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

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/1005 - Context Matters! Relaxing Goals with LLMs for Feasible 3D Scene Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Emanuele Musumeci, Michele Brienza, Francesco Argenziano, Abdel Hakim Drid, Vincenzo Suriani, Daniele Nardi, Domenico D. Bloisi

