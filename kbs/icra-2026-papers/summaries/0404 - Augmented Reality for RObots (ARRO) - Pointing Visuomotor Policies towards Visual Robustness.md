---
doc_type: short
full_text: sources/0404 - Augmented Reality for RObots (ARRO) - Pointing Visuomotor Policies towards Visual Robustness.md
---

# 0404. Augmented Reality for RObots (ARRO): Pointing Visuomotor Policies towards Visual Robustness

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Augmented Reality for RObots (ARRO): Pointing Visuomotor Policies towards Visual Robustness
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.08627v3
- PDF: https://arxiv.org/pdf/2505.08627v3

## Abstract-backed summary

Visuomotor policies trained on human expert demonstrations have recently shown strong performance
across a wide range of robotic manipulation tasks. However, these policies remain highly sensitive
to domain shifts stemming from background or robot embodiment changes, which limits their
generalization capabilities. In this paper, we present ARRO, a novel visual representation that
leverages zero-shot open-vocabulary segmentation and object detection models to efficiently mask out
task-irrelevant regions of the scene in real time without requiring additional training, modeling of
the setup, or camera calibration. By filtering visual distractors and overlaying virtual guides
during both training and inference, ARRO improves robustness to scene variations and reduces the
need for additional data collection. We extensively evaluate ARRO with Diffusion Policy on a range
of tabletop manipulation tasks in both simulation and real-world environments, and further
demonstrate its compatibility and effectiveness with generalist robot policies, such as Octo,
OpenVLA and Pi Zero. Across all settings in our evaluation, ARRO yields consistent performance
gains, allows for selective masking to choose between different objects, and shows robustness even
to challenging segmentation conditions. Videos showcasing our results are available at:
https://augmented-reality-for-robots.github.io/

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robot-policies|Robot Policies]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0404 - Augmented Reality for RObots (ARRO) - Pointing Visuomotor Policies towards Visual Robustness]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Reihaneh Mirjalili, Tobias Jülg, Florian Walter, Wolfram Burgard

