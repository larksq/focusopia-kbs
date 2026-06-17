---
doc_type: short
full_text: sources/2598 - Visual-RRT - Finding Paths toward Visual-Goals via Differentiable Rendering.md
---

# 2598. Visual-RRT: Finding Paths toward Visual-Goals via Differentiable Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Visual-RRT: Finding Paths toward Visual-Goals via Differentiable Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Visual-RRT_Finding_Paths_toward_Visual-Goals_via_Differentiable_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Visual-RRT_Finding_Paths_toward_Visual-Goals_via_Differentiable_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

Rapidly-exploring random trees (RRTs) have been widely adopted for robot motion planning due to
their robustness and theoretical guarantees. However, existing RRT-based planners require explicit
goal configurations specified as numerical joint angles, while many practical applications provide
goal specifications through visual observations such as images or demonstration videos where precise
goal configurations are unavailable. In this paper, we propose visual-RRT (vRRT), a motion planner
that enables visual-goal planning by unifying gradient-based exploitation from differentiable robot
rendering with sampling-based exploration from RRTs. We further introduce (1) a frontier-based
exploration-exploitation strategy that adaptively prioritizes visually promising search regions, and
(2) inertial gradient tree expansion that inherits optimization states across tree branches for
momentum-consistent gradient exploitation. Extensive experiments across various robot manipulators
including Franka, UR5e, and Fetch demonstrate that vRRT achieves effective visual-goal planning in
both simulated and real-world settings, bridging the gap between sampling-based planning and
vision-centric robot applications. Our code is available at https://sgvr.kaist.ac.kr/Visual-RRT.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2598 - Visual-RRT - Finding Paths toward Visual-Goals via Differentiable Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Sebin, Lee, Jumin, Kim, Taeyeon, Na, Youngju, Im, Woobin, Yoon, Sung-Eui

