---
doc_type: short
full_text: sources/1215 - Learning Dexterous Manipulation Skills from Imperfect Simulations.md
---

# 1215. Learning Dexterous Manipulation Skills from Imperfect Simulations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Dexterous Manipulation Skills from Imperfect Simulations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.02011v2
- PDF: https://arxiv.org/pdf/2512.02011v2

## Abstract-backed summary

Reinforcement learning and sim-to-real transfer have made significant progress in dexterous
manipulation. However, progress remains limited by the difficulty of simulating complex contact
dynamics and multisensory signals, especially tactile feedback. In this work, we propose \ours, a
sim-to-real framework that addresses these limitations and demonstrates its effectiveness on
nut-bolt fastening and screwdriving with multi-fingered hands. The framework has three stages.
First, we train reinforcement learning policies in simulation using simplified object models that
lead to the emergence of correct finger gaits. We then use the learned policy as a skill primitive
within a teleoperation system to collect real-world demonstrations that contain tactile and
proprioceptive information. Finally, we train a behavior cloning policy that incorporates tactile
sensing and show that it generalizes to nuts and screwdrivers with diverse geometries. Experiments
across both tasks show high task progress ratios compared to direct sim-to-real transfer and robust
performance even on unseen object shapes and under external perturbations. Videos and code are
available on https://dexscrew.github.io.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/manipulation-skills|Manipulation Skills]]

## Source note

- [[sources/1215 - Learning Dexterous Manipulation Skills from Imperfect Simulations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Elvis Hsieh, Wen-Han Hsieh, Yen-Jen Wang, Toru Lin, Jitendra Malik, Koushil Sreenath, Haozhi Qi

