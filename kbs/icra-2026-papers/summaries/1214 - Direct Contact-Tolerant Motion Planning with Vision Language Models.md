---
doc_type: short
full_text: sources/1214 - Direct Contact-Tolerant Motion Planning with Vision Language Models.md
---

# 1214. Direct Contact-Tolerant Motion Planning with Vision Language Models

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Direct Contact-Tolerant Motion Planning with Vision Language Models
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.05017v1
- PDF: https://arxiv.org/pdf/2603.05017v1

## Abstract-backed summary

Navigation in cluttered environments often requires robots to tolerate contact with movable or
deformable objects to maintain efficiency. Existing contact-tolerant motion planning (CTMP) methods
rely on indirect spatial representations (e.g., prebuilt map, obstacle set), resulting in
inaccuracies and a lack of adaptiveness to environmental uncertainties. To address this issue, we
propose a direct contact-tolerant (DCT) planner, which integrates vision-language models (VLMs) into
direct point perception and navigation, including two key components. The first one is VLM point
cloud partitioner (VPP), which performs contact-tolerance reasoning in image space using VLM, caches
inference masks, propagates them across frames using odometry, and projects them onto the current
scan to generate a contact-aware point cloud. The second innovation is VPP guided navigation (VGN),
which formulates CTMP as a perception-to-control optimization problem under direct contact-aware
point cloud constraints, which is further solved by a specialized deep neural network (DNN). We
implement DCT in Isaac Sim and a real car-like robot, demonstrating that DCT achieves robust and
efficient navigation in cluttered environments with movable obstacles, outperforming representative
baselines across diverse metrics. The code is available at: https://github.com/ChrisLeeUM/DCT.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/1214 - Direct Contact-Tolerant Motion Planning with Vision Language Models]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: He Li, Jian Sun, Chengyang Li, Guoliang Li, Qiyu Ruan, Shuai Wang, Chengzhong Xu

