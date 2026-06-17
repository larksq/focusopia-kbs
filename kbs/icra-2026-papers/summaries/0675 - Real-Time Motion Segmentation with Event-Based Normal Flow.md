---
doc_type: short
full_text: sources/0675 - Real-Time Motion Segmentation with Event-Based Normal Flow.md
---

# 0675. Real-Time Motion Segmentation with Event-Based Normal Flow

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-Time Motion Segmentation with Event-Based Normal Flow
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.20790v1
- PDF: https://arxiv.org/pdf/2602.20790v1

## Abstract-backed summary

Event-based cameras are bio-inspired sensors with pixels that independently and asynchronously
respond to brightness changes at microsecond resolution, offering the potential to handle visual
tasks in challenging scenarios. However, due to the sparse information content in individual events,
directly processing the raw event data to solve vision tasks is highly inefficient, which severely
limits the applicability of state-of-the-art methods in real-time tasks, such as motion
segmentation, a fundamental task for dynamic scene understanding. Incorporating normal flow as an
intermediate representation to compress motion information from event clusters within a localized
region provides a more effective solution. In this work, we propose a normal flow-based motion
segmentation framework for event-based vision. Leveraging the dense normal flow directly learned
from event neighborhoods as input, we formulate the motion segmentation task as an energy
minimization problem solved via graph cuts, and optimize it iteratively with normal flow clustering
and motion model fitting. By using a normal flow-based motion model initialization and fitting
method, the proposed system is able to efficiently estimate the motion models of independently
moving objects with only a limited number of candidate models, which significantly reduces the
computational complexity and ensures real-time performance, achieving nearly a 800x speedup in
comparison to the open-source state-of-the-art method. Extensive evaluations on multiple public
datasets fully demonstrate the accuracy and efficiency of our framework.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/bio-inspired|Bio Inspired]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/tasks-such|Tasks Such]]

## Source note

- [[sources/0675 - Real-Time Motion Segmentation with Event-Based Normal Flow]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sheng Zhong, Zhongyang Ren, Xiya Zhu, Dehao Yuan, Cornelia Fermuller, Yi Zhou

