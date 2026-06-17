---
doc_type: source
venue: CVPR 2026
paper_index: 1574
---

# 1574. Adaptive Spatial-Temporal Window: Unlocking the Potential of Event Cameras in Heterogeneous Velocity Scenarios

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sui_Adaptive_Spatial-Temporal_Window_Unlocking_the_Potential_of_Event_Cameras_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sui_Adaptive_Spatial-Temporal_Window_Unlocking_the_Potential_of_Event_Cameras_in_CVPR_2026_paper.pdf
- Authors: Sui, Zhipeng, Hao, Haiqing, He, Weihua, Lee, Seng-Hong, Wang, Wenhui
- Local PDF: not downloaded

## Linked summary

- [[summaries/1574 - Adaptive Spatial-Temporal Window - Unlocking the Potential of Event Cameras in Heterogeneous Velocity Scenarios]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/object-detection|Object Detection]]

## Abstract

Most event-based algorithms typically split the event stream into fixed groups (e.g., fixed time or
fixed count) for downstream processing, lacking adaptivity to scene dynamics. Several adaptive
partitioning strategies have been proposed, but they are unable to cope well with heterogeneous
velocity scenarios (HVS) involving both fast- and slow-moving objects. To address this issue, we
propose Adaptive Spatial-Temporal Window (ASTW) strategy, which simultaneously achieves temporal
adaptivity and spatial locality in event partitioning. Based on the principle of maximum entropy, we
derive a patch-level time window determination criterion and efficiently implement it based on event
density and vectorized calculations. Experiments on publicly available event-based object detection
and tracking datasets demonstrate that ASTW significantly outperforms existing state-of-the-art
partitioning strategies. We also construct HetVel, the first RGB-event dual-modality dataset for
HVS, and further highlight the advantages of ASTW on this challenging benchmark. We believe that our
ASTW strategy and the constructed HetVel dataset will advance the field of neuromorphic vision.

