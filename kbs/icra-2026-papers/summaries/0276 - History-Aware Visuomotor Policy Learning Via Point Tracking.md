---
doc_type: short
full_text: sources/0276 - History-Aware Visuomotor Policy Learning Via Point Tracking.md
---

# 0276. History-Aware Visuomotor Policy Learning Via Point Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** History-Aware Visuomotor Policy Learning Via Point Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17141v2
- PDF: https://arxiv.org/pdf/2509.17141v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/but-remain|But Remain]]
- [[concepts/long-horizon|Long Horizon]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0276 - History-Aware Visuomotor Policy Learning Via Point Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jingjing Chen, Hongjie Fang, Chenxi Wang, Shiquan Wang, Cewu Lu

