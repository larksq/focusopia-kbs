---
doc_type: short
full_text: sources/0877 - GuideFlow - Constraint-Guided Flow Matching for Planning in End-to-End Autonomous Driving.md
---

# 0877. GuideFlow: Constraint-Guided Flow Matching for Planning in End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** GuideFlow: Constraint-Guided Flow Matching for Planning in End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_GuideFlow_Constraint-Guided_Flow_Matching_for_Planning_in_End-to-End_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_GuideFlow_Constraint-Guided_Flow_Matching_for_Planning_in_End-to-End_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Driving planning is a critical component of end-to-end (E2E) autonomous driving. However, prevailing
Imitative E2E Planners often suffer from multimodal trajectory mode collapse, failing to produce
diverse trajectory proposals. Meanwhile, Generative E2E Planners struggle to incorporate crucial
safety and physical constraints directly into the generative process, necessitating an additional
optimization stage to refine their outputs. In this paper, we propose GuideFlow, a novel planning
framework that leverages Constrained Flow Matching. Concretely, GuideFlow explicitly models the flow
matching process, which inherently mitigates mode collapse and allows for flexible guidance from
various conditioning signals. Our core contribution lies in directly enforcing explicit constraints
within the flow matching generation process, rather than relying on implicit constraint encoding.
Crucially, GuideFlow unifies the training of the flow matching with the Energy-Based Model (EBM) to
enhance the model's autonomous optimization capability to robustly satisfy physical constraints.
Secondly, GuideFlow parameterizes driving aggressiveness as a control signal during generation,
enabling precise manipulation of trajectory style. Extensive evaluations on major driving benchmarks
(Bench2Drive, NuScenes, NavSim and ADV-NuScenes) validate the effectiveness of GuideFlow. Notably,
on the NavSim test hard split (Navhard), GuideFlow achieved SOTA with an EPDMS score of 43.0. The
code will be released in https://github.com/adept-thu/GuideFlow.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0877 - GuideFlow - Constraint-Guided Flow Matching for Planning in End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Lin, Jia, Caiyan, Yu, Guanyi, Song, Ziying, Li, Junqiao, Jia, Feiyang, Wu, Peiliang, Hao, Xiaoshuai, Luo, Yadan

