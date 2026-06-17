---
doc_type: short
full_text: sources/2746 - Affordance Field Intervention - Enabling VLAs to Escape Memory Traps in Robotic Manipulation.md
---

# 2746. Affordance Field Intervention: Enabling VLAs to Escape Memory Traps in Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Affordance Field Intervention: Enabling VLAs to Escape Memory Traps in Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Affordance_Field_Intervention_Enabling_VLAs_to_Escape_Memory_Traps_in_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2746 - Affordance Field Intervention - Enabling VLAs to Escape Memory Traps in Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Siyu, Wang, Zijian, Wang, Yunke, Xia, Chenghao, Huang, Tao, Xu, Chang

