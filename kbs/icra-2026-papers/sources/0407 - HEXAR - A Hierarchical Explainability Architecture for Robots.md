---
doc_type: source
venue: ICRA 2026
paper_index: 407
---

# 0407. HEXAR: A Hierarchical Explainability Architecture for Robots

## Provenance

- arXiv: http://arxiv.org/abs/2601.03070v1
- PDF: https://arxiv.org/pdf/2601.03070v1
- Authors: Tamlin Love, Ferran Gebellí, Pradip Pramanick, Antonio Andriella, Guillem Alenyà, Anais Garrell, Raquel Ros, Silvia Rossi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0407 - HEXAR - A Hierarchical Explainability Architecture for Robots]]

## Concepts

- [[concepts/allowing-robots|Allowing Robots]]
- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/high-level|High Level]]
- [[concepts/robotic-systems|Robotic Systems]]

## Abstract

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

