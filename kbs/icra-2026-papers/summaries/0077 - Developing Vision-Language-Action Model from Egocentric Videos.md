---
doc_type: short
full_text: sources/0077 - Developing Vision-Language-Action Model from Egocentric Videos.md
---

# 0077. Developing Vision-Language-Action Model from Egocentric Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Developing Vision-Language-Action Model from Egocentric Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.21986v1
- PDF: https://arxiv.org/pdf/2509.21986v1

## Abstract-backed summary

Egocentric videos capture how humans manipulate objects and tools, providing diverse motion cues for
learning object manipulation. Unlike the costly, expert-driven manual teleoperation commonly used in
training Vision-Language-Action models (VLAs), egocentric videos offer a scalable alternative.
However, prior studies that leverage such videos for training robot policies typically rely on
auxiliary annotations, such as detailed hand-pose recordings. Consequently, it remains unclear
whether VLAs can be trained directly from raw egocentric videos. In this work, we address this
challenge by leveraging EgoScaler, a framework that extracts 6DoF object manipulation trajectories
from egocentric videos without requiring auxiliary recordings. We apply EgoScaler to four
large-scale egocentric video datasets and automatically refine noisy or incomplete trajectories,
thereby constructing a new large-scale dataset for VLA pre-training. Our experiments with a
state-of-the-art $π_0$ architecture in both simulated and real-robot environments yield three key
findings: (i) pre-training on our dataset improves task success rates by over 20\% compared to
training from scratch, (ii) the performance is competitive with that achieved using real-robot
datasets, and (iii) combining our dataset with real-robot data yields further improvements. These
results demonstrate that egocentric videos constitute a promising and scalable resource for
advancing VLA research.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/address-this|Address This]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0077 - Developing Vision-Language-Action Model from Egocentric Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tomoya Yoshida, Shuhei Kurita, Taichi Nishimura, Shinsuke Mori

