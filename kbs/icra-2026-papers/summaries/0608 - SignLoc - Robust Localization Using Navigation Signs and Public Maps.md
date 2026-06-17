---
doc_type: short
full_text: sources/0608 - SignLoc - Robust Localization Using Navigation Signs and Public Maps.md
---

# 0608. SignLoc: Robust Localization Using Navigation Signs and Public Maps

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SignLoc: Robust Localization Using Navigation Signs and Public Maps
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.18606v2
- PDF: https://arxiv.org/pdf/2508.18606v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/robot-navigation|Robot Navigation]]

## Source note

- [[sources/0608 - SignLoc - Robust Localization Using Navigation Signs and Public Maps]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nicky Zimmerman, Joel Loo, Ayush Agrawal, David Hsu

