---
doc_type: short
full_text: sources/0379 - LAMP - Implicit Language Map for Robot Navigation.md
---

# 0379. LAMP: Implicit Language Map for Robot Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LAMP: Implicit Language Map for Robot Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11862v1
- PDF: https://arxiv.org/pdf/2602.11862v1

## Abstract-backed summary

Recent advances in vision-language models have made zero-shot navigation feasible, enabling robots
to follow natural language instructions without requiring labeling. However, existing methods that
explicitly store language vectors in grid or node-based maps struggle to scale to large environments
due to excessive memory requirements and limited resolution for fine-grained planning. We introduce
LAMP (Language Map), a novel neural language field-based navigation framework that learns a
continuous, language-driven map and directly leverages it for fine-grained path generation. Unlike
prior approaches, our method encodes language features as an implicit neural field rather than
storing them explicitly at every location. By combining this implicit representation with a sparse
graph, LAMP supports efficient coarse path planning and then performs gradient-based optimization in
the learned field to refine poses near the goal. This coarse-to-fine pipeline, language-driven,
gradient-guided optimization is the first application of an implicit language map for precise path
generation. This refinement is particularly effective at selecting goal regions not directly
observed by leveraging semantic similarities in the learned feature space. To further enhance
robustness, we adopt a Bayesian framework that models embedding uncertainty via the von Mises-Fisher
distribution, thereby improving generalization to unobserved regions. To scale to large
environments, LAMP employs a graph sampling strategy that prioritizes spatial coverage and embedding
confidence, retaining only the most informative nodes and substantially reducing computational
overhead. Our experimental results, both in NVIDIA Isaac Sim and on a real multi-floor building,
demonstrate that LAMP outperforms existing explicit methods in both memory efficiency and
fine-grained goal-reaching accuracy.

## Key concepts

- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0379 - LAMP - Implicit Language Map for Robot Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sibaek Lee, Hyeonwoo Yu, Giseop Kim, Sunwook Choi

