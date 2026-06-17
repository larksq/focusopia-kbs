---
doc_type: short
full_text: sources/1152 - ABPolicy - Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation.md
---

# 1152. ABPolicy: Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ABPolicy: Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.23901v1
- PDF: https://arxiv.org/pdf/2602.23901v1

## Abstract-backed summary

Robotic manipulation requires policies that are smooth and responsive to evolving observations.
However, synchronous inference in the raw action space introduces several challenges, including
intra-chunk jitter, inter-chunk discontinuities, and stop-and-go execution. These issues undermine a
policy's smoothness and its responsiveness to environmental changes. We propose ABPolicy, an
asynchronous flow-matching policy that operates in a B-spline control-point action space. First, the
B-spline representation ensures intra-chunk smoothness. Second, we introduce bidirectional action
prediction coupled with refitting optimization to enforce inter-chunk continuity. Finally, by
leveraging asynchronous inference, ABPolicy delivers real-time, continuous updates. We evaluate
ABPolicy across seven tasks encompassing both static settings and dynamic settings with moving
objects. Empirical results indicate that ABPolicy reduces trajectory jerk, leading to smoother
motion and improved performance. Project website: https://teee000.github.io/ABPolicy/.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/policy-that|Policy That]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/1152 - ABPolicy - Asynchronous B‑Spline Flow Policy for Real‑Time and Smooth Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fan Yang, Peiguang Jing, Kaihua Qu, Ningyuan Zhao, Yuting Su

