---
doc_type: short
full_text: sources/0328 - Searching in Space and Time - Unified Memory-Action Loops for Open-World Object Retrieval.md
---

# 0328. Searching in Space and Time: Unified Memory-Action Loops for Open-World Object Retrieval

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Searching in Space and Time: Unified Memory-Action Loops for Open-World Object Retrieval
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.14004v3
- PDF: https://arxiv.org/pdf/2511.14004v3

## Abstract-backed summary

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

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/open-world|Open World]]

## Source note

- [[sources/0328 - Searching in Space and Time - Unified Memory-Action Loops for Open-World Object Retrieval]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Taijing Chen, Sateesh Kumar, Junhong Xu, Georgios Pavlakos, Joydeep Biswas, Roberto Martín-Martín

