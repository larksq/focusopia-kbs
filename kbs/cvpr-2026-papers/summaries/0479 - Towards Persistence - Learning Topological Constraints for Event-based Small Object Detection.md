---
doc_type: short
full_text: sources/0479 - Towards Persistence - Learning Topological Constraints for Event-based Small Object Detection.md
---

# 0479. Towards Persistence: Learning Topological Constraints for Event-based Small Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Persistence: Learning Topological Constraints for Event-based Small Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Towards_Persistence_Learning_Topological_Constraints_for_Event-based_Small_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Towards_Persistence_Learning_Topological_Constraints_for_Event-based_Small_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Small object detection (SOD) plays a vital role in applications such as anti-UAV tasks, yet
conventional image-based methods struggle in high-speed scenarios due to the limited frame rate.
Event cameras offer a promising alternative by capturing spatiotemporal event streams with
microsecond-level temporal resolution. To address the inherent sparsity of small objects in event
data, existing methods typically formulate the detection task as semantic segmentation on
spatiotemporal point clouds to leverage long-term contextual information. However, these methods
often fail to enforce effective spatiotemporal consistency constraints, resulting in fragmented
object trajectories. To mitigate these problems, we propose a topology-constrained sparse
convolutional network (SpTopoNet), which models the topological structure of moving object
trajectories in event point clouds. Our network comprises two key components: a Topology Learning
Module (TLM) that discriminates local structures to separate genuine targets from noise, and a
Spatial Consistency Module (SCM) that captures long-range spatiotemporal dependencies to enhance
trajectory continuity. Additionally, we introduce an event topology-aware loss function that
leverages topological correlations to guide the network to maintain structural integrity of target
event patterns.Experiments on the benchmark dataset demonstrate the superiority of our method in
both detection performance and trajectory completeness.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/0479 - Towards Persistence - Learning Topological Constraints for Event-based Small Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Shiman, Chen, Nuo, Ying, Xinyi, Luo, Yihang, Shi, Yangsi, Lin, Zaiping, Li, Miao

