---
doc_type: short
full_text: sources/1124 - ViSA-Flow - Accelerating Robot Skill Learning Via Large-Scale Video Semantic Action Flow.md
---

# 1124. ViSA-Flow: Accelerating Robot Skill Learning Via Large-Scale Video Semantic Action Flow

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ViSA-Flow: Accelerating Robot Skill Learning Via Large-Scale Video Semantic Action Flow
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.01288v3
- PDF: https://arxiv.org/pdf/2505.01288v3

## Abstract-backed summary

One of the central challenges preventing robots from acquiring complex manipulation skills is the
prohibitive cost of collecting large-scale robot demonstrations. In contrast, humans are able to
learn efficiently by watching others interact with their environment. To bridge this gap, we
introduce semantic action flow as a core intermediate representation capturing the essential
spatio-temporal manipulator-object interactions, invariant to superficial visual differences. We
present ViSA-Flow, a framework that learns this representation self-supervised from unlabeled
large-scale video data. First, a generative model is pre-trained on semantic action flows
automatically extracted from large-scale human-object interaction video data, learning a robust
prior over manipulation structure. Second, this prior is efficiently adapted to a target robot by
fine-tuning on a small set of robot demonstrations processed through the same semantic abstraction
pipeline. We demonstrate through extensive experiments on the CALVIN benchmark and real-world tasks
that ViSA-Flow achieves state-of-the-art performance, particularly in low-data regimes,
outperforming prior methods by effectively transferring knowledge from human video observation to
robotic execution. Videos are available at https://visaflow-web.github.io/ViSAFLOW.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/1124 - ViSA-Flow - Accelerating Robot Skill Learning Via Large-Scale Video Semantic Action Flow]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Changhe Chen, Quantao Yang, Xiaohao Xu, Nima Fazeli, Olov Andersson

