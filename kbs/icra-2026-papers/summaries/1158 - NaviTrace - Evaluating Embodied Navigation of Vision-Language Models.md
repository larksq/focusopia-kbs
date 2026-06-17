---
doc_type: short
full_text: sources/1158 - NaviTrace - Evaluating Embodied Navigation of Vision-Language Models.md
---

# 1158. NaviTrace: Evaluating Embodied Navigation of Vision-Language Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** NaviTrace: Evaluating Embodied Navigation of Vision-Language Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.26909v3
- PDF: https://arxiv.org/pdf/2510.26909v3

## Abstract-backed summary

Vision-language models demonstrate unprecedented performance and generalization across a wide range
of tasks and scenarios. Integrating these foundation models into robotic navigation systems opens
pathways toward building general-purpose robots. Yet, evaluating these models' navigation
capabilities remains constrained by costly real-world trials, overly simplified simulations, and
limited benchmarks. We introduce NaviTrace, a high-quality Visual Question Answering benchmark where
a model receives an instruction and embodiment type (human, legged robot, wheeled robot, bicycle)
and must output a 2D navigation trace in image space. Across 1000 scenarios and more than 3000
expert traces, we systematically evaluate eight state-of-the-art VLMs using a newly introduced
semantic-aware trace score. This metric combines Dynamic Time Warping distance, goal endpoint error,
and embodiment-conditioned penalties derived from per-pixel semantics and correlates with human
preferences. Our evaluation reveals consistent gap to human performance caused by poor spatial
grounding and goal localization. NaviTrace establishes a scalable and reproducible benchmark for
real-world robotic navigation. The benchmark and leaderboard can be found at
https://leggedrobotics.github.io/navitrace_webpage/.

## Key concepts

- [[concepts/high-quality|High Quality]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/robots-yet|Robots Yet]]
- [[concepts/wide-range|Wide Range]]

## Source note

- [[sources/1158 - NaviTrace - Evaluating Embodied Navigation of Vision-Language Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tim Windecker, Manthan Patel, Moritz Reuss, Richard Schwarzkopf, Cesar Cadena, Rudolf Lioutikov, Marco Hutter, Jonas Frey

