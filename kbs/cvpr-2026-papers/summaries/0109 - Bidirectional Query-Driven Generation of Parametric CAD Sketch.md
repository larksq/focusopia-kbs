---
doc_type: short
full_text: sources/0109 - Bidirectional Query-Driven Generation of Parametric CAD Sketch.md
---

# 0109. Bidirectional Query-Driven Generation of Parametric CAD Sketch

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bidirectional Query-Driven Generation of Parametric CAD Sketch
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Bidirectional_Query-Driven_Generation_of_Parametric_CAD_Sketch_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Bidirectional_Query-Driven_Generation_of_Parametric_CAD_Sketch_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning-based CAD modeling shows great promise in automating parametric design, yet existing
approaches often overlook the incremental and state-dependent nature of sketch construction. We
present CADSketcher, a query-driven bidirectional framework for completing partial parametric
sketches by internalizing the non-linear construction logic of interactive CAD processes. At the
core of CADSketcher are two key innovations. First, a bidirectional sketch learner recovers both
prior and posterior contexts from arbitrary-span partial sketches via a bidirectional query
mechanism, enabling exploration of multiple plausible modeling trajectories. Second, a
confidence-guided completion pipeline adaptively determines the expansion direction through a
confidence gate and ensures executable instruction generation using a validity compiler, while a
progressive context updater preserves sketch consistency throughout the evolving sketch state. In
addition, a hybrid positional encoding integrates global modeling progression with local geometric
semantics, reinforcing structural coherence during both learning and completion. Extensive
experiments demonstrate that CADSketcher achieves superior geometric validity and instruction
consistency across diverse sketch completion tasks, offering a robust and interpretable framework
toward intelligent CAD automation.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0109 - Bidirectional Query-Driven Generation of Parametric CAD Sketch]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yang, Ren, Daxuan, Ding, Yijie, Zheng, Jianmin, Deng, Fang

