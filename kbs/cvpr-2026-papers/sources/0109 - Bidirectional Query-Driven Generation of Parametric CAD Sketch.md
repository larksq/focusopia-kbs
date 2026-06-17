---
doc_type: source
venue: CVPR 2026
paper_index: 109
---

# 0109. Bidirectional Query-Driven Generation of Parametric CAD Sketch

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Bidirectional_Query-Driven_Generation_of_Parametric_CAD_Sketch_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Bidirectional_Query-Driven_Generation_of_Parametric_CAD_Sketch_CVPR_2026_paper.pdf
- Authors: Liu, Yang, Ren, Daxuan, Ding, Yijie, Zheng, Jianmin, Deng, Fang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0109 - Bidirectional Query-Driven Generation of Parametric CAD Sketch]]

## Concepts

- [[concepts/cad-modeling|CAD Modeling]]
- [[concepts/video-generation|Video Generation]]

## Abstract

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

