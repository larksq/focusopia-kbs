---
doc_type: short
full_text: sources/0508 - DRAW2ACT - Turning Depth-Encoded Trajectories into Robotic Demonstration Videos.md
---

# 0508. DRAW2ACT: Turning Depth-Encoded Trajectories into Robotic Demonstration Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DRAW2ACT: Turning Depth-Encoded Trajectories into Robotic Demonstration Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.14217v1
- PDF: https://arxiv.org/pdf/2512.14217v1

## Abstract-backed summary

Video diffusion models provide powerful real-world simulators for embodied AI but remain limited in
controllability for robotic manipulation. Recent works on trajectory-conditioned video generation
address this gap but often rely on 2D trajectories or single modality conditioning, which restricts
their ability to produce controllable and consistent robotic demonstrations. We present DRAW2ACT, a
depth-aware trajectory-conditioned video generation framework that extracts multiple orthogonal
representations from the input trajectory, capturing depth, semantics, shape and motion, and injects
them into the diffusion model. Moreover, we propose to jointly generate spatially aligned RGB and
depth videos, leveraging cross-modality attention mechanisms and depth supervision to enhance the
spatio-temporal consistency. Finally, we introduce a multimodal policy model conditioned on the
generated RGB and depth sequences to regress the robot's joint angles. Experiments on Bridge V2,
Berkeley Autolab, and simulation benchmarks show that DRAW2ACT achieves superior visual fidelity and
consistency while yielding higher manipulation success rates compared to existing baselines.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/but-remain|But Remain]]
- [[concepts/often-rely|Often Rely]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0508 - DRAW2ACT - Turning Depth-Encoded Trajectories into Robotic Demonstration Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yang Bai, Liudi Yang, George Eskandar, Fengyi Shen, Mohammad Altillawi, Ziyuan Liu, Gitta Kutyniok

