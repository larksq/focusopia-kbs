---
doc_type: source
venue: ICRA 2026
paper_index: 328
---

# 0328. Searching in Space and Time: Unified Memory-Action Loops for Open-World Object Retrieval

## Provenance

- arXiv: http://arxiv.org/abs/2511.14004v3
- PDF: https://arxiv.org/pdf/2511.14004v3
- Authors: Taijing Chen, Sateesh Kumar, Junhong Xu, Georgios Pavlakos, Joydeep Biswas, Roberto Martín-Martín
- Local PDF: not downloaded

## Linked summary

- [[summaries/0328 - Searching in Space and Time - Unified Memory-Action Loops for Open-World Object Retrieval]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/open-world|Open World]]

## Abstract

Service robots must retrieve objects in dynamic, open-world settings where requests may reference
attributes ("the red mug"), spatial context ("the mug on the table"), or past states ("the mug that
was here yesterday"). Existing approaches capture only parts of this problem: scene graphs capture
spatial relations but ignore temporal grounding, temporal reasoning methods model dynamics but do
not support embodied interaction, and dynamic scene graphs handle both but remain closed-world with
fixed vocabularies. We present STAR (SpatioTemporal Active Retrieval), a framework that unifies
memory queries and embodied actions within a single decision loop. STAR leverages non-parametric
long-term memory and a working memory to support efficient recall, and uses a vision-language model
to select either temporal or spatial actions at each step. We introduce STARBench, a benchmark of
spatiotemporal object search tasks across simulated and real environments. Experiments in STARBench
and on a Tiago robot show that STAR consistently outperforms scene-graph and memory-only baselines,
demonstrating the benefits of treating search in time and search in space as a unified problem. For
more information: https://amrl.cs.utexas.edu/STAR.

