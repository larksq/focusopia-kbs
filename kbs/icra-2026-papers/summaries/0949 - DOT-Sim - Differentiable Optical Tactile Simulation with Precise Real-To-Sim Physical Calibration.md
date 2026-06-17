---
doc_type: short
full_text: sources/0949 - DOT-Sim - Differentiable Optical Tactile Simulation with Precise Real-To-Sim Physical Calibration.md
---

# 0949. DOT-Sim: Differentiable Optical Tactile Simulation with Precise Real-To-Sim Physical Calibration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DOT-Sim: Differentiable Optical Tactile Simulation with Precise Real-To-Sim Physical Calibration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.27367v1
- PDF: https://arxiv.org/pdf/2604.27367v1

## Abstract-backed summary

Simulating optical tactile sensors presents significant challenges due to their high deformability
and intricate optical properties. To address these issues and enable a physically accurate
simulation, we propose DOT-Sim: Differentiable Optical Tactile Simulation. Unlike prior simulators
that rely on simplified models of deformable sensors, DOT-Sim accurately captures the physical
behavior of soft sensors by modeling them as elastic materials using the Material Point Method
(MPM). DOT-Sim enables rapid calibration of optical tactile sensor simulation using a small number
of demonstrations within minutes, which is substantially faster than existing methods. Compared to
current baselines, our approach supports much larger and non-linear deformations. To handle the
optical aspect, we propose a novel approach to simulating optical responses by learning a residual
image relative to the real-world idle state. We validate the physical and visual realism of our
method through a series of zero-shot sim-to-real tasks. Our experiments show that DOT-Sim (1)
accurately replicates the physical dynamics of a DenseTact optical tactile sensor in reality, (2)
generates realistic optical outputs in contact-rich scenarios, (3) enables direct deployment of
simulation-trained classifiers in the real world, achieving 85% classification accuracy on
challenging objects and 90% accuracy in embedded tumor-type detection, and (4) allows precise
trajectory following with a policy trained from demonstrations in simulation, with an average error
of less than 0.9 mm.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/contact-rich|Contact Rich]]
- [[concepts/presents-significant|Presents Significant]]
- [[concepts/presents-significant-challenges|Presents Significant Challenges]]

## Source note

- [[sources/0949 - DOT-Sim - Differentiable Optical Tactile Simulation with Precise Real-To-Sim Physical Calibration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yang You, Won Kyung Do, Aiden Swann, Rika Antonova, Monroe Kennedy, Leonidas Guibas

