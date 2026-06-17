---
doc_type: short
full_text: sources/0014 - 3D Foundation Model-Based Loop Closing for Decentralized Collaborative SLAM.md
---

# 0014. 3D Foundation Model-Based Loop Closing for Decentralized Collaborative SLAM

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** 3D Foundation Model-Based Loop Closing for Decentralized Collaborative SLAM
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02430v1
- PDF: https://arxiv.org/pdf/2602.02430v1

## Abstract-backed summary

Decentralized Collaborative Simultaneous Localization And Mapping (C-SLAM) techniques often struggle
to identify map overlaps due to significant viewpoint variations among robots. Motivated by recent
advancements in 3D foundation models, which can register images despite large viewpoint differences,
we propose a robust loop closing approach that leverages these models to establish inter-robot
measurements. In contrast to resource-intensive methods requiring full 3D reconstruction within a
centralized map, our approach integrates foundation models into existing SLAM pipelines, yielding
scalable and robust multi-robot mapping. Our contributions include: (1) integrating 3D foundation
models to reliably estimate relative poses from monocular image pairs within decentralized C-SLAM;
(2) introducing robust outlier mitigation techniques critical to the use of these relative poses;
and (3) developing specialized pose graph optimization formulations that efficiently resolve scale
ambiguities. We evaluate our method against state-of-the-art approaches, demonstrating improvements
in localization and mapping accuracy, alongside significant gains in computational and memory
efficiency. These results highlight the potential of our approach for deployment in large-scale
multi-robot scenarios.

## Key concepts

- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/mapping-slam|Mapping SLAM]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/0014 - 3D Foundation Model-Based Loop Closing for Decentralized Collaborative SLAM]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Pierre-Yves Lajoie, Benjamin Ramtoula, Daniele De Martini, Giovanni Beltrame

