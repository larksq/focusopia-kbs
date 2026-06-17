---
doc_type: short
full_text: sources/0542 - Controllable Motion Generation Via Diffusion Modal Coupling.md
---

# 0542. Controllable Motion Generation Via Diffusion Modal Coupling

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Controllable Motion Generation Via Diffusion Modal Coupling
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.02353v2
- PDF: https://arxiv.org/pdf/2503.02353v2

## Abstract-backed summary

Diffusion models have recently gained significant attention in robotics due to their ability to
generate multi-modal distributions of system states and behaviors. However, a key challenge remains:
ensuring precise control over the generated outcomes without compromising realism. This is crucial
for applications such as motion planning or trajectory forecasting, where adherence to physical
constraints and task-specific objectives is essential. We propose a novel framework that enhances
controllability in diffusion models by leveraging multi-modal prior distributions and enforcing
strong modal coupling. This allows us to initiate the denoising process directly from distinct prior
modes that correspond to different possible system behaviors, ensuring sampling to align with the
training distribution. We evaluate our approach on motion prediction using the Waymo dataset and
multi-task control in Maze2D environments. Experimental results show that our framework outperforms
both guidance-based techniques and conditioned models with unimodal priors, achieving superior
fidelity, diversity, and controllability, even in the absence of explicit conditioning. Overall, our
approach provides a more reliable and scalable solution for controllable motion generation in
robotics.

## Key concepts

- [[concepts/key-challenge|Key Challenge]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-modal|Multi Modal]]
- [[concepts/precise-control|Precise Control]]

## Source note

- [[sources/0542 - Controllable Motion Generation Via Diffusion Modal Coupling]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Luobin Wang, Hongzhan Yu, Chenning Yu, Sicun Gao, Henrik Christensen

