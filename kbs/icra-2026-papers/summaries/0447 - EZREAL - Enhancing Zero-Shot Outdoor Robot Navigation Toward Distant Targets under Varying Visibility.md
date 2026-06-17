---
doc_type: short
full_text: sources/0447 - EZREAL - Enhancing Zero-Shot Outdoor Robot Navigation Toward Distant Targets under Varying Visibility.md
---

# 0447. EZREAL: Enhancing Zero-Shot Outdoor Robot Navigation Toward Distant Targets under Varying Visibility

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EZREAL: Enhancing Zero-Shot Outdoor Robot Navigation Toward Distant Targets under Varying Visibility
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13720v1
- PDF: https://arxiv.org/pdf/2509.13720v1

## Abstract-backed summary

Zero-shot object navigation (ZSON) in large-scale outdoor environments faces many challenges; we
specifically address a coupled one: long-range targets that reduce to tiny projections and
intermittent visibility due to partial or complete occlusion. We present a unified, lightweight
closed-loop system built on an aligned multi-scale image tile hierarchy. Through hierarchical
target-saliency fusion, it summarizes localized semantic contrast into a stable coarse-layer
regional saliency that provides the target direction and indicates target visibility. This regional
saliency supports visibility-aware heading maintenance through keyframe memory, saliency-weighted
fusion of historical headings, and active search during temporary invisibility. The system avoids
whole-image rescaling, enables deterministic bottom-up aggregation, supports zero-shot navigation,
and runs efficiently on a mobile robot. Across simulation and real-world outdoor trials, the system
detects semantic targets beyond 150m, maintains a correct heading through visibility changes with
82.6% probability, and improves overall task success by 17.5% compared with the SOTA methods,
demonstrating robust ZSON toward distant and intermittently observable targets.

## Key concepts

- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0447 - EZREAL - Enhancing Zero-Shot Outdoor Robot Navigation Toward Distant Targets under Varying Visibility]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tianle Zeng, Jianwei Peng, Hanjing Ye, Guangcheng Chen, Senzi Luo, Hong Zhang

