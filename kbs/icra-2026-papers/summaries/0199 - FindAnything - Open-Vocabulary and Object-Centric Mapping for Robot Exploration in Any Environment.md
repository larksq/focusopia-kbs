---
doc_type: short
full_text: sources/0199 - FindAnything - Open-Vocabulary and Object-Centric Mapping for Robot Exploration in Any Environment.md
---

# 0199. FindAnything: Open-Vocabulary and Object-Centric Mapping for Robot Exploration in Any Environment

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** FindAnything: Open-Vocabulary and Object-Centric Mapping for Robot Exploration in Any Environment
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.08603v4
- PDF: https://arxiv.org/pdf/2504.08603v4

## Abstract-backed summary

Geometrically accurate and semantically expressive map representations have proven invaluable for
robot deployment and task planning in unknown environments. Nevertheless, real-time, open-vocabulary
semantic understanding of large-scale unknown environments still presents open challenges, mainly
due to computational requirements. In this paper we present FindAnything, an open-world mapping
framework that incorporates vision-language information into dense volumetric submaps. Thanks to the
use of vision-language features, FindAnything combines pure geometric and open-vocabulary semantic
information for a higher level of understanding. It proposes an efficient storage of open-vocabulary
information through the aggregation of features at the object level. Pixelwise vision-language
features are aggregated based on eSAM segments, which are in turn integrated into object-centric
volumetric submaps, providing a mapping from open-vocabulary queries to 3D geometry that is scalable
also in terms of memory usage. We demonstrate that FindAnything performs on par with the
state-of-the-art in terms of semantic accuracy while being substantially faster and more
memory-efficient, allowing its deployment in large-scale environments and on resourceconstrained
devices, such as MAVs. We show that the real-time capabilities of FindAnything make it useful for
downstream tasks, such as autonomous MAV exploration in a simulated Search and Rescue scenario.
Project Page: https://ethz-mrl.github.io/findanything/.

## Key concepts

- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/open-world|Open World]]
- [[concepts/semantic-information|Semantic Information]]

## Source note

- [[sources/0199 - FindAnything - Open-Vocabulary and Object-Centric Mapping for Robot Exploration in Any Environment]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sebastián Barbas Laina, Simon Boche, Sotiris Papatheodorou, Simon Schaefer, Jaehyung Jung, Helen Oleynikova, Stefan Leutenegger

