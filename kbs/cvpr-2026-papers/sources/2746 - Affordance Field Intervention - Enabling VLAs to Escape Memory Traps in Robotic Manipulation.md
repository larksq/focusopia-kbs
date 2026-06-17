---
doc_type: source
venue: CVPR 2026
paper_index: 2746
---

# 2746. Affordance Field Intervention: Enabling VLAs to Escape Memory Traps in Robotic Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.pdf
- Authors: Xu, Siyu, Wang, Zijian, Wang, Yunke, Xia, Chenghao, Huang, Tao, Xu, Chang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2746 - Affordance Field Intervention - Enabling VLAs to Escape Memory Traps in Robotic Manipulation]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) models have shown great performance in robotic manipulation by mapping
visual observations and language instructions directly to actions. However, they remain brittle
under distribution shifts: when test scenarios change, VLAs often reproduce memorized trajectories
instead of adapting to the updated scene, which is a failure mode we refer to as the "Memory Trap".
This limitation stems from the end-to-end design, which lacks explicit 3D spatial reasoning and
prevents reliable identification of actionable regions in unfamiliar environments. To compensate for
this missing spatial understanding, 3D Spatial Affordance Fields (SAFs) can provide a geometric
representation that highlights where interactions are physically feasible, offering explicit cues
about regions the robot should approach or avoid. We therefore introduce Affordance Field
Intervention (AFI), a lightweight hybrid framework that uses SAFs as an on-demand plug-in to guide
VLA behavior. Our system detects memory traps through proprioception, repositions the robot to
recent high-affordance regions, and proposes affordance-driven waypoints that anchor VLA-generated
actions. A SAF-based scorer then selects trajectories with the highest cumulative affordance.
Extensive experiments demonstrate that our method achieves an average improvement of 23.5% across
different VLA backbones (pi-0 and pi-0.5) under out-of-distribution scenarios on real-world robotic
platforms, and 20.2% on the LIBERO-Pro benchmark, validating its effectiveness in enhancing VLA
robustness to distribution shifts. Project page: https://vla-afi.github.io/.

