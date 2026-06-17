---
doc_type: short
full_text: sources/0027 - Push, Press, Slide - Mode-Aware Planar Contact Manipulation via Reduced-Order Models.md
---

# 0027. Push, Press, Slide: Mode-Aware Planar Contact Manipulation via Reduced-Order Models

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Push, Press, Slide: Mode-Aware Planar Contact Manipulation via Reduced-Order Models
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.12399v2
- PDF: https://arxiv.org/pdf/2603.12399v2

## Abstract-backed summary

Non-prehensile planar manipulation, including pushing and press-and-slide, is critical for diverse
robotic tasks, but notoriously challenging due to hybrid contact mechanics, under-actuation, and
asymmetric friction limits that traditionally necessitate computationally expensive iterative
control. In this paper, we propose a mode-aware framework for planar manipulation with one or two
robotic arms based on contact topology selection and reduced-order kinematic modeling. Our core
insight is that complex wrench-twist limit surface mechanics can be abstracted into a discrete
library of physically intuitive models. We systematically map various single-arm and bimanual
contact topologies to simple non-holonomic formulations, e.g. unicycle for simplified
press-and-slide motion. By anchoring trajectory generation to these reduced-order models, our
framework computes the required object wrench and distributes feasible, friction-bounded contact
forces via a direct algebraic allocator. We incorporate manipulator kinematics to ensure
long-horizon feasibility and demonstrate our fast, optimization-free approach in simulation across
diverse single-arm and bimanual manipulation tasks. Supplementary videos and additional information
are available at: https://sites.google.com/view/pushpressslide

## Key concepts

- [[concepts/accelerating-demonstrations-alters-contact|Accelerating Demonstrations Alters Contact]]
- [[concepts/acquire-manipulation|Acquire Manipulation]]
- [[concepts/acquire-manipulation-skills|Acquire Manipulation Skills]]
- [[concepts/adaptive-force-control-contact|Adaptive Force Control Contact]]

## Source note

- [[sources/0027 - Push, Press, Slide - Mode-Aware Planar Contact Manipulation via Reduced-Order Models]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Melih Özcan, Umut Orguner, Ozgur S. Oguz

