---
doc_type: short
full_text: sources/0875 - Image-Based Roadmaps for Vision-Only Planning and Control of Robotic Manipulators.md
---

# 0875. Image-Based Roadmaps for Vision-Only Planning and Control of Robotic Manipulators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Image-Based Roadmaps for Vision-Only Planning and Control of Robotic Manipulators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.19617v3
- PDF: https://arxiv.org/pdf/2502.19617v3

## Abstract-backed summary

This work presents a motion planning framework for robotic manipulators that computes collision-free
paths directly in image space. The generated paths can then be tracked using vision-based control,
eliminating the need for an explicit robot model or proprioceptive sensing. At the core of our
approach is the construction of a roadmap entirely in image space. To achieve this, we explicitly
define sampling, nearest-neighbor selection, and collision checking based on visual features rather
than geometric models. We first collect a set of image-space samples by moving the robot within its
workspace, capturing keypoints along its body at different configurations. These samples serve as
nodes in the roadmap, which we construct using either learned or predefined distance metrics. At
runtime, the roadmap generates collision-free paths directly in image space, removing the need for a
robot model or joint encoders. We validate our approach through an experimental study in which a
robotic arm follows planned paths using an adaptive vision-based control scheme to avoid obstacles.
The results show that paths generated with the learned-distance roadmap achieved 100% success in
control convergence, whereas the predefined image-space distance roadmap enabled faster transient
responses but had a lower success rate in convergence.

## Key concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0875 - Image-Based Roadmaps for Vision-Only Planning and Control of Robotic Manipulators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sreejani Chatterjee, Abhinav Gandhi, Berk Calli, Constantinos Chamzas

