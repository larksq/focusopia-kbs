---
doc_type: source
venue: ICRA 2026
paper_index: 276
---

# 0276. History-Aware Visuomotor Policy Learning Via Point Tracking

## Provenance

- arXiv: http://arxiv.org/abs/2509.17141v2
- PDF: https://arxiv.org/pdf/2509.17141v2
- Authors: Jingjing Chen, Hongjie Fang, Chenxi Wang, Shiquan Wang, Cewu Lu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0276 - History-Aware Visuomotor Policy Learning Via Point Tracking]]

## Concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/but-remain|But Remain]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/policy-that|Policy That]]

## Abstract

Many manipulation tasks require memory beyond the current observation, yet most visuomotor policies
rely on the Markov assumption and thus struggle with repeated states or long-horizon dependencies.
Existing methods attempt to extend observation horizons but remain insufficient for diverse memory
requirements. To this end, we propose an object-centric history representation based on point
tracking, which abstracts past observations into a compact and structured form that retains only
essential task-relevant information. Tracked points are encoded and aggregated at the object level,
yielding a compact history representation that can be seamlessly integrated into various visuomotor
policies. Our design provides full history-awareness with high computational efficiency, leading to
improved overall task performance and decision accuracy. Through extensive evaluations on diverse
manipulation tasks, we show that our method addresses multiple facets of memory requirements - such
as task stage identification, spatial memorization, and action counting, as well as longer-term
demands like continuous and pre-loaded memory - and consistently outperforms both Markovian
baselines and prior history-based approaches. Project website: http://tonyfang.net/history

