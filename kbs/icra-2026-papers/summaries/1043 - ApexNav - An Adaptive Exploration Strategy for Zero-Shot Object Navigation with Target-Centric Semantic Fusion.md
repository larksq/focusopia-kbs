---
doc_type: short
full_text: sources/1043 - ApexNav - An Adaptive Exploration Strategy for Zero-Shot Object Navigation with Target-Centric Semantic Fusion.md
---

# 1043. ApexNav: An Adaptive Exploration Strategy for Zero-Shot Object Navigation with Target-Centric Semantic Fusion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ApexNav: An Adaptive Exploration Strategy for Zero-Shot Object Navigation with Target-Centric Semantic Fusion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.14478v3
- PDF: https://arxiv.org/pdf/2504.14478v3

## Abstract-backed summary

Navigating unknown environments to find a target object is a significant challenge. While semantic
information is crucial for navigation, relying solely on it for decision-making may not always be
efficient, especially in environments with weak semantic cues. Additionally, many methods are
susceptible to misdetections, especially in environments with visually similar objects. To address
these limitations, we propose ApexNav, a zero-shot object navigation framework that is both more
efficient and reliable. For efficiency, ApexNav adaptively utilizes semantic information by
analyzing its distribution in the environment, guiding exploration through semantic reasoning when
cues are strong, and switching to geometry-based exploration when they are weak. For reliability, we
propose a target-centric semantic fusion method that preserves long-term memory of the target and
similar objects, enabling robust object identification even under noisy detections. We evaluate
ApexNav on the HM3Dv1, HM3Dv2, and MP3D datasets, where it outperforms state-of-the-art methods in
both SR and SPL metrics. Comprehensive ablation studies further demonstrate the effectiveness of
each module. Furthermore, real-world experiments validate the practicality of ApexNav in physical
environments. The code will be released at https://github.com/Robotics-STAR-Lab/ApexNav.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/long-term|Long Term]]
- [[concepts/semantic-information|Semantic Information]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/1043 - ApexNav - An Adaptive Exploration Strategy for Zero-Shot Object Navigation with Target-Centric Semantic Fusion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mingjie Zhang, Yuheng Du, Chengkai Wu, Jinni Zhou, Zhenchao Qi, Jun Ma, Boyu Zhou

