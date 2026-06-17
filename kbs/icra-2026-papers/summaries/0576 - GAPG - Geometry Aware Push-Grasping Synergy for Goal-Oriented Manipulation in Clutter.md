---
doc_type: short
full_text: sources/0576 - GAPG - Geometry Aware Push-Grasping Synergy for Goal-Oriented Manipulation in Clutter.md
---

# 0576. GAPG: Geometry Aware Push-Grasping Synergy for Goal-Oriented Manipulation in Clutter

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GAPG: Geometry Aware Push-Grasping Synergy for Goal-Oriented Manipulation in Clutter
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.21195v1
- PDF: https://arxiv.org/pdf/2603.21195v1

## Abstract-backed summary

Grasping target objects is a fundamental skill for robotic manipulation, but in cluttered
environments with stacked or occluded objects, a single-step grasp is often insufficient. To address
this, previous work has introduced pushing as an auxiliary action to create graspable space.
However, these methods often struggle with both stability and efficiency because they neglect the
scene's geometric information, which is essential for evaluating grasp robustness and ensuring that
pushing actions are safe and effective. To this end, we propose a geometry-aware push-grasp synergy
framework that leverages point cloud data to integrate grasp and push evaluation. Specifically, the
grasp evaluation module analyzes the geometric relationship between the gripper's point cloud and
the points enclosed within its closing region to determine grasp feasibility and stability. Guided
by this, the push evaluation module predicts how pushing actions influence future graspable space,
enabling the robot to select actions that reliably transform non-graspable states into graspable
ones. By jointly reasoning about geometry in both grasping and pushing, our framework achieves
safer, more efficient, and more reliable manipulation in cluttered settings. Our method is
extensively tested in simulation and real-world environments in various scenarios. Experimental
results demonstrate that our model generalizes well to real-world scenes and unseen objects.

## Key concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0576 - GAPG - Geometry Aware Push-Grasping Synergy for Goal-Oriented Manipulation in Clutter]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lijingze Xiao, Jinhong Du, Yang Cong, Supeng Diao, Yu Ren

