---
doc_type: short
full_text: sources/0108 - Touch2Insert - Zero-Shot Peg Insertion by Touching Intersections of Peg and Hole.md
---

# 0108. Touch2Insert: Zero-Shot Peg Insertion by Touching Intersections of Peg and Hole

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Touch2Insert: Zero-Shot Peg Insertion by Touching Intersections of Peg and Hole
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.03627v1
- PDF: https://arxiv.org/pdf/2603.03627v1

## Abstract-backed summary

Reliable insertion of industrial connectors remains a central challenge in robotics, requiring
sub-millimeter precision under uncertainty and often without full visual access. Vision-based
approaches struggle with occlusion and limited generalization, while learning-based policies
frequently fail to transfer to unseen geometries. To address these limitations, we leverage tactile
sensing, which captures local surface geometry at the point of contact and thus provides reliable
information even under occlusion and across novel connector shapes. Building on this capability, we
present \emph{Touch2Insert}, a tactile-based framework for arbitrary peg insertion. Our method
reconstructs cross-sectional geometry from high-resolution tactile images and estimates the relative
pose of the hole with respect to the peg in a zero-shot manner. By aligning reconstructed shapes
through registration, the framework enables insertion from a single contact without task-specific
training. To evaluate its performance, we conducted experiments with three diverse connectors in
both simulation and real-robot settings. The results indicate that Touch2Insert achieved
sub-millimeter pose estimation accuracy for all connectors in simulation, and attained an average
success rate of 86.7\% on the real robot, thereby confirming the robustness and generalizability of
tactile sensing for real-world robotic connector insertion.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/central-challenge|Central Challenge]]
- [[concepts/high-resolution|High Resolution]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0108 - Touch2Insert - Zero-Shot Peg Insertion by Touching Intersections of Peg and Hole]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Masaru Yajima, Yuma Shin, Rei Kawakami, Asako Kanezaki, Kei Ota

