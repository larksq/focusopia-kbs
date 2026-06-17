---
doc_type: short
full_text: sources/0911 - Mash, Spread, Slice! Learning to Manipulate Object States Via Visual Spatial Progress.md
---

# 0911. Mash, Spread, Slice! Learning to Manipulate Object States Via Visual Spatial Progress

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Mash, Spread, Slice! Learning to Manipulate Object States Via Visual Spatial Progress
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.24129v2
- PDF: https://arxiv.org/pdf/2509.24129v2

## Abstract-backed summary

Most robot manipulation focuses on changing the kinematic state of objects: picking, placing,
opening, or rotating them. However, a wide range of real-world manipulation tasks involve a
different class of object state change--such as mashing, spreading, or slicing--where the object's
physical and visual state evolve progressively without necessarily changing its position. We present
SPARTA, the first unified framework for the family of object state change manipulation tasks. Our
key insight is that these tasks share a common structural pattern: they involve
spatially-progressing, object-centric changes that can be represented as regions transitioning from
an actionable to a transformed state. Building on this insight, SPARTA integrates spatially
progressing object change segmentation maps, a visual skill to perceive actionable vs. transformed
regions for specific object state change tasks, to generate a) structured policy observations that
strip away appearance variability, and b) dense rewards that capture incremental progress over time.
These are leveraged in two SPARTA policy variants: reinforcement learning for fine-grained control
without demonstrations or simulation; and greedy control for fast, lightweight deployment. We
validate SPARTA on a real robot for three challenging tasks across 10 diverse real-world objects,
achieving significant improvements in training time and accuracy over sparse rewards and visual
goal-conditioned baselines. Our results highlight progress-aware visual representations as a
versatile foundation for the broader family of object state manipulation tasks. Project website:
https://vision.cs.utexas.edu/projects/sparta-robot

## Key concepts

- [[concepts/achieving-this-goal|Achieving This Goal]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/wide-range|Wide Range]]

## Source note

- [[sources/0911 - Mash, Spread, Slice! Learning to Manipulate Object States Via Visual Spatial Progress]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Priyanka Mandikal, Jiaheng Hu, Shivin Dass, Sagnik Majumder, Roberto Martín-Martín, Kristen Grauman

