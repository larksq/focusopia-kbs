---
doc_type: short
full_text: sources/0753 - Multi-Robot Multi-Source Localization in Complex Flows with Physics-Preserving Environment Models.md
---

# 0753. Multi-Robot Multi-Source Localization in Complex Flows with Physics-Preserving Environment Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Robot Multi-Source Localization in Complex Flows with Physics-Preserving Environment Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14228v1
- PDF: https://arxiv.org/pdf/2509.14228v1

## Abstract-backed summary

Source localization in a complex flow poses a significant challenge for multi-robot teams tasked
with localizing the source of chemical leaks or tracking the dispersion of an oil spill. The flow
dynamics can be time-varying and chaotic, resulting in sporadic and intermittent sensor readings,
and complex environmental geometries further complicate a team's ability to model and predict the
dispersion. To accurately account for the physical processes that drive the dispersion dynamics,
robots must have access to computationally intensive numerical models, which can be difficult when
onboard computation is limited. We present a distributed mobile sensing framework for source
localization in which each robot carries a machine-learned, finite element model of its environment
to guide information-based sampling. The models are used to evaluate an approximate mutual
information criterion to drive an infotaxis control strategy, which selects sensing regions that are
expected to maximize informativeness for the source localization objective. Our approach achieves
faster error reduction compared to baseline sensing strategies and results in more accurate source
localization compared to baseline machine learning approaches.

## Key concepts

- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0753 - Multi-Robot Multi-Source Localization in Complex Flows with Physics-Preserving Environment Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Benjamin Shaffer, Victoria Edwards, Brooks Kinch, Nathaniel Trask, M. Ani Hsieh

