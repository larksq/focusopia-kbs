---
doc_type: short
full_text: sources/0224 - Flow-Enabled Generalization to Human Demonstrations in Few-Shot Imitation Learning.md
---

# 0224. Flow-Enabled Generalization to Human Demonstrations in Few-Shot Imitation Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Flow-Enabled Generalization to Human Demonstrations in Few-Shot Imitation Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.10594v2
- PDF: https://arxiv.org/pdf/2602.10594v2

## Abstract-backed summary

Imitation Learning (IL) enables robots to learn complex skills from demonstrations without explicit
task modeling, but it typically requires large amounts of demonstrations, creating significant
collection costs. Prior work has investigated using flow as an intermediate representation to enable
the use of human videos as a substitute, thereby reducing the amount of required robot
demonstrations. However, most prior work has focused on the flow, either on the object or on
specific points of the robot/hand, which cannot describe the motion of interaction. Meanwhile,
relying on flow to achieve generalization to scenarios observed only in human videos remains
limited, as flow alone cannot capture precise motion details. Furthermore, conditioning on scene
observation to produce precise actions may cause the flow-conditioned policy to overfit to training
tasks and weaken the generalization indicated by the flow. To address these gaps, we propose SFCrP,
which includes a Scene Flow prediction model for Cross-embodiment learning (SFCr) and a Flow and
Cropped point cloud conditioned Policy (FCrP). SFCr learns from both robot and human videos and
predicts any point trajectories. FCrP follows the general flow motion and adjusts the action based
on observations for precision tasks. Our method outperforms SOTA baselines across various real-world
task settings, while also exhibiting strong spatial and instance generalization to scenarios seen
only in human videos.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/has-enabled|Has Enabled]]
- [[concepts/limited-generalization|Limited Generalization]]
- [[concepts/prior-work-has|Prior Work Has]]

## Source note

- [[sources/0224 - Flow-Enabled Generalization to Human Demonstrations in Few-Shot Imitation Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Runze Tang, Penny Sweetser

