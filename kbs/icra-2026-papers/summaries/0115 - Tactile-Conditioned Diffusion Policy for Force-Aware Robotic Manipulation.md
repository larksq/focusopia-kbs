---
doc_type: short
full_text: sources/0115 - Tactile-Conditioned Diffusion Policy for Force-Aware Robotic Manipulation.md
---

# 0115. Tactile-Conditioned Diffusion Policy for Force-Aware Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Tactile-Conditioned Diffusion Policy for Force-Aware Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.13324v1
- PDF: https://arxiv.org/pdf/2510.13324v1

## Abstract-backed summary

Contact-rich manipulation depends on applying the correct grasp forces throughout the manipulation
task, especially when handling fragile or deformable objects. Most existing imitation learning
approaches often treat visuotactile feedback only as an additional observation, leaving applied
forces as an uncontrolled consequence of gripper commands. In this work, we present Force-Aware
Robotic Manipulation (FARM), an imitation learning framework that integrates high-dimensional
tactile data to infer tactile-conditioned force signals, which in turn define a matching force-based
action space. We collect human demonstrations using a modified version of the handheld Universal
Manipulation Interface (UMI) gripper that integrates a GelSight Mini visual tactile sensor. For
deploying the learned policies, we developed an actuated variant of the UMI gripper with geometry
matching our handheld version. During policy rollouts, the proposed FARM diffusion policy jointly
predicts robot pose, grip width, and grip force. FARM outperforms several baselines across three
tasks with distinct force requirements -- high-force, low-force, and dynamic force adaptation --
demonstrating the advantages of its two key components: leveraging force-grounded, high-dimensional
tactile observations and a force-based control space. The codebase and design files are open-sourced
and available at https://tactile-farm.github.io .

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0115 - Tactile-Conditioned Diffusion Policy for Force-Aware Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Erik Helmut, Niklas Funk, Tim Schneider, Cristiana de Farias, Jan Peters

