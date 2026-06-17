---
doc_type: short
full_text: sources/0407 - HEXAR - A Hierarchical Explainability Architecture for Robots.md
---

# 0407. HEXAR: A Hierarchical Explainability Architecture for Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HEXAR: A Hierarchical Explainability Architecture for Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.03070v1
- PDF: https://arxiv.org/pdf/2601.03070v1

## Abstract-backed summary

As robotic systems become increasingly complex, the need for explainable decision-making becomes
critical. Existing explainability approaches in robotics typically either focus on individual
modules, which can be difficult to query from the perspective of high-level behaviour, or employ
monolithic approaches, which do not exploit the modularity of robotic architectures. We present
HEXAR (Hierarchical EXplainability Architecture for Robots), a novel framework that provides a
plug-in, hierarchical approach to generate explanations about robotic systems. HEXAR consists of
specialised component explainers using diverse explanation techniques (e.g., LLM-based reasoning,
causal models, feature importance, etc) tailored to specific robot modules, orchestrated by an
explainer selector that chooses the most appropriate one for a given query. We implement and
evaluate HEXAR on a TIAGo robot performing assistive tasks in a home environment, comparing it
against end-to-end and aggregated baseline approaches across 180 scenario-query variations. We
observe that HEXAR significantly outperforms baselines in root cause identification, incorrect
information exclusion, and runtime, offering a promising direction for transparent autonomous
systems.

## Key concepts

- [[concepts/allowing-robots|Allowing Robots]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/high-level|High Level]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0407 - HEXAR - A Hierarchical Explainability Architecture for Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tamlin Love, Ferran Gebellí, Pradip Pramanick, Antonio Andriella, Guillem Alenyà, Anais Garrell, Raquel Ros, Silvia Rossi

