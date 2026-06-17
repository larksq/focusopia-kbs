---
doc_type: short
full_text: sources/0523 - ADM-DP - Adaptive Dynamic Modality Diffusion Policy through Vision-Tactile-Graph Fusion for Multi-Agent Manipulation.md
---

# 0523. ADM-DP: Adaptive Dynamic Modality Diffusion Policy through Vision-Tactile-Graph Fusion for Multi-Agent Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ADM-DP: Adaptive Dynamic Modality Diffusion Policy through Vision-Tactile-Graph Fusion for Multi-Agent Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.21622v1
- PDF: https://arxiv.org/pdf/2602.21622v1

## Abstract-backed summary

Multi-agent robotic manipulation remains challenging due to the combined demands of coordination,
grasp stability, and collision avoidance in shared workspaces. To address these challenges, we
propose the Adaptive Dynamic Modality Diffusion Policy (ADM-DP), a framework that integrates vision,
tactile, and graph-based (multi-agent pose) modalities for coordinated control. ADM-DP introduces
four key innovations. First, an enhanced visual encoder merges RGB and point-cloud features via
Feature-wise Linear Modulation (FiLM) modulation to enrich perception. Second, a tactile-guided
grasping strategy uses Force-Sensitive Resistor (FSR) feedback to detect insufficient contact and
trigger corrective grasp refinement, improving grasp stability. Third, a graph-based collision
encoder leverages shared tool center point (TCP) positions of multiple agents as structured
kinematic context to maintain spatial awareness and reduce inter-agent interference. Fourth, an
Adaptive Modality Attention Mechanism (AMAM) dynamically re-weights modalities according to task
context, enabling flexible fusion. For scalability and modularity, a decoupled training paradigm is
employed in which agents learn independent policies while sharing spatial information. This
maintains low interdependence between agents while retaining collective awareness. Across seven
multi-agent tasks, ADM-DP achieves 12-25% performance gains over state-of-the-art baselines.
Ablation studies show the greatest improvements in tasks requiring multiple sensory modalities,
validating our adaptive fusion strategy and demonstrating its robustness for diverse manipulation
scenarios.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0523 - ADM-DP - Adaptive Dynamic Modality Diffusion Policy through Vision-Tactile-Graph Fusion for Multi-Agent Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Enyi Wang, Wen Fan, Dandan Zhang

