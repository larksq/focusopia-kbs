---
doc_type: source
venue: ICRA 2026
paper_index: 608
---

# 0608. SignLoc: Robust Localization Using Navigation Signs and Public Maps

## Provenance

- arXiv: http://arxiv.org/abs/2508.18606v2
- PDF: https://arxiv.org/pdf/2508.18606v2
- Authors: Nicky Zimmerman, Joel Loo, Ayush Agrawal, David Hsu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0608 - SignLoc - Robust Localization Using Navigation Signs and Public Maps]]

## Concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/robot-navigation|Robot Navigation]]

## Abstract

Navigation signs and maps, such as floor plans and street maps, are widely available and serve as
ubiquitous aids for way-finding in human environments. Yet, they are rarely used by robot systems.
This paper presents SignLoc, a global localization method that leverages navigation signs to
localize the robot on publicly available maps -- specifically floor plans and OpenStreetMap (OSM)
graphs -- without prior sensor-based mapping. SignLoc first extracts a navigation graph from the
input map. It then employs a probabilistic observation model to match directional and locational
cues from the detected signs to the graph, enabling robust topo-semantic localization within a Monte
Carlo framework. We evaluated SignLoc in diverse large-scale environments: part of a university
campus, a shopping mall, and a hospital complex. Experimental results show that SignLoc reliably
localizes the robot after observing only one to two signs.

