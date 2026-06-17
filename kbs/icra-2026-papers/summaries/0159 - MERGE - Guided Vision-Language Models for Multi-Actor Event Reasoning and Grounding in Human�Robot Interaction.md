---
doc_type: short
full_text: sources/0159 - MERGE - Guided Vision-Language Models for Multi-Actor Event Reasoning and Grounding in Human�Robot Interaction.md
---

# 0159. MERGE: Guided Vision-Language Models for Multi-Actor Event Reasoning and Grounding in Human�Robot Interaction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MERGE: Guided Vision-Language Models for Multi-Actor Event Reasoning and Grounding in Human�Robot Interaction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.18988v1
- PDF: https://arxiv.org/pdf/2603.18988v1

## Abstract-backed summary

We introduce MERGE, a system for situational grounding of actors, objects, and events in dynamic
human-robot group interactions. Effective collaboration in such settings requires consistent
situational awareness, built on persistent representations of people and objects and an episodic
abstraction of events. MERGE achieves this by uniquely identifying physical instances of actors
(humans or robots) and objects and structuring them into actor-action-object relations, ensuring
temporal consistency across interactions. Central to MERGE is the integration of Vision-Language
Models (VLMs) guided with a perception pipeline: a lightweight streaming module continuously
processes visual input to detect changes and selectively invokes the VLM only when necessary. This
decoupled design preserves the reasoning power and zero-shot generalization of VLMs while improving
efficiency, avoiding both the high monetary cost and the latency of frame-by-frame captioning that
leads to fragmented and delayed outputs. To address the absence of suitable benchmarks for
multi-actor collaboration, we introduce the GROUND dataset, which offers fine-grained situational
annotations of multi-person and human-robot interactions. On this dataset, our approach improves the
average grounding score by a factor of 2 compared to the performance of VLM-only baselines -
including GPT-4o, GPT-5 and Gemini 2.5 Flash - while also reducing run-time by a factor of 4. The
code and data are available at www.github.com/HRI-EU/merge.

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-interaction|Robot Interaction]]

## Source note

- [[sources/0159 - MERGE - Guided Vision-Language Models for Multi-Actor Event Reasoning and Grounding in Human�Robot Interaction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Joerg Deigmoeller, Nakul Agarwal, Stephan Hasler, Daniel Tanneberg, Anna Belardinelli, Reza Ghoddoosian, Chao Wang, Felix Ocker, Fan Zhang, Behzad Dariush, Michael Gienger

