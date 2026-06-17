---
doc_type: short
full_text: sources/0392 - OsmAG-LLM - Zero-Shot Open-Vocabulary Object Navigation Via Semantic Maps and Large Language Models Reasoning.md
---

# 0392. OsmAG-LLM: Zero-Shot Open-Vocabulary Object Navigation Via Semantic Maps and Large Language Models Reasoning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OsmAG-LLM: Zero-Shot Open-Vocabulary Object Navigation Via Semantic Maps and Large Language Models Reasoning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.12753v2
- PDF: https://arxiv.org/pdf/2507.12753v2

## Abstract-backed summary

Recent open-vocabulary robot mapping methods enrich dense geometric maps with pre-trained
visual-language features, achieving a high level of detail and guiding robots to find objects
specified by open-vocabulary language queries. While the issue of scalability for such approaches
has received some attention, another fundamental problem is that high-detail object mapping quickly
becomes outdated, as objects get moved around a lot. In this work, we develop a mapping and
navigation system for object-goal navigation that, from the ground up, considers the possibilities
that a queried object can have moved, or may not be mapped at all. Instead of striving for
high-fidelity mapping detail, we consider that the main purpose of a map is to provide environment
grounding and context, which we combine with the semantic priors of LLMs to reason about object
locations and deploy an active, online approach to navigate to the objects. Through simulated and
real-world experiments we find that our approach tends to have higher retrieval success at shorter
path lengths for static objects and by far outperforms prior approaches in cases of dynamic or
unmapped object queries. We provide our code and dataset at:
https://github.com/xiexiexiaoxiexie/osmAG-LLM.

## Key concepts

- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/open-world|Open World]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0392 - OsmAG-LLM - Zero-Shot Open-Vocabulary Object Navigation Via Semantic Maps and Large Language Models Reasoning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fujing Xie, Sören Schwertfeger, Hermann Blum

