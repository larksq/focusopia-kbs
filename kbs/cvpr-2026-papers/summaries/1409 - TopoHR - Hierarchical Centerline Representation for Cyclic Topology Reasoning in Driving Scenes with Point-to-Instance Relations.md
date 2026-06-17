---
doc_type: short
full_text: sources/1409 - TopoHR - Hierarchical Centerline Representation for Cyclic Topology Reasoning in Driving Scenes with Point-to-Instance Relations.md
---

# 1409. TopoHR: Hierarchical Centerline Representation for Cyclic Topology Reasoning in Driving Scenes with Point-to-Instance Relations

**Source type:** CVPR 2026 accepted paper
**Paper title:** TopoHR: Hierarchical Centerline Representation for Cyclic Topology Reasoning in Driving Scenes with Point-to-Instance Relations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_TopoHR_Hierarchical_Centerline_Representation_for_Cyclic_Topology_Reasoning_in_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_TopoHR_Hierarchical_Centerline_Representation_for_Cyclic_Topology_Reasoning_in_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Topology reasoning is crucial for autonomous driving. Current methods primarily focus on
instance-level learning for centerline detection, followed by a sequential module for topology
reasoning that relies on simplified MLP layers. Moreover, these approaches often neglect the
importance of point-to-instance (P2I) relationships in topology reasoning. To address these
limitations, we present TopoHR (Topological Hierarchical Representation), a novel end-to-end
framework that establishes cyclic interaction between centerline detection and topology reasoning,
allowing them to iteratively enhance each other. Specifically, we introduce a hierarchical
centerline representation including point queries, instance queries, and semantic representations.
These multi-level features are seamlessly integrated and fused within a hierarchical centerline
decoder. Furthermore, we design a hierarchical topology reasoning module that captures both
fine-grained P2I relationships and global instance-to-instance (I2I) connections within a unified
architecture. With these novel components, TopoHR ensures accurate and robust topology reasoning. On
the OpenLane-V2 benchmark, TopoHR refreshes state-of-the-art performance with significant
improvements. Notably, compared with previous best results, TopoHR achieves +3.8 in \mathrm DET _
\text l , +5.4 in \mathrm TOP _ \text ll on subset_A and +11.0 in \mathrm DET _ \text l , +7.9 in
\mathrm TOP _ \text ll on subset_B, validating the effectiveness of the proposed components. The
code will be shared publicly upon paper acceptance.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1409 - TopoHR - Hierarchical Centerline Representation for Cyclic Topology Reasoning in Driving Scenes with Point-to-Instance Relations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Yifeng, Chen, Zhirong, Song, Bo, Cheng, Erkang, Ling, Haibin

