---
doc_type: short
full_text: sources/0588 - OASIS-DC - Generalizable Depth Completion Via Output-Level Alignment of Sparse-Integrated Monocular Pseudo Depth.md
---

# 0588. OASIS-DC: Generalizable Depth Completion Via Output-Level Alignment of Sparse-Integrated Monocular Pseudo Depth

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OASIS-DC: Generalizable Depth Completion Via Output-Level Alignment of Sparse-Integrated Monocular Pseudo Depth
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.01268v1
- PDF: https://arxiv.org/pdf/2602.01268v1

## Abstract-backed summary

Recent monocular foundation models excel at zero-shot depth estimation, yet their outputs are
inherently relative rather than metric, limiting direct use in robotics and autonomous driving. We
leverage the fact that relative depth preserves global layout and boundaries: by calibrating it with
sparse range measurements, we transform it into a pseudo metric depth prior. Building on this prior,
we design a refinement network that follows the prior where reliable and deviates where necessary,
enabling accurate metric predictions from very few labeled samples. The resulting system is
particularly effective when curated validation data are unavailable, sustaining stable scale and
sharp edges across few-shot regimes. These findings suggest that coupling foundation priors with
sparse anchors is a practical route to robust, deployment-ready depth completion under real-world
label scarcity.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/high-level|High Level]]
- [[concepts/low-level|Low Level]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0588 - OASIS-DC - Generalizable Depth Completion Via Output-Level Alignment of Sparse-Integrated Monocular Pseudo Depth]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jaehyeon Cho, Jhonghyun An

