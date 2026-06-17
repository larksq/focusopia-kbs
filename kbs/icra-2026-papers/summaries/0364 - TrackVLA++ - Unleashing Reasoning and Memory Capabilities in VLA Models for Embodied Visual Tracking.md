---
doc_type: short
full_text: sources/0364 - TrackVLA++ - Unleashing Reasoning and Memory Capabilities in VLA Models for Embodied Visual Tracking.md
---

# 0364. TrackVLA++: Unleashing Reasoning and Memory Capabilities in VLA Models for Embodied Visual Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TrackVLA++: Unleashing Reasoning and Memory Capabilities in VLA Models for Embodied Visual Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.07134v1
- PDF: https://arxiv.org/pdf/2510.07134v1

## Abstract-backed summary

Embodied Visual Tracking (EVT) is a fundamental ability that underpins practical applications, such
as companion robots, guidance robots and service assistants, where continuously following moving
targets is essential. Recent advances have enabled language-guided tracking in complex and
unstructured scenes. However, existing approaches lack explicit spatial reasoning and effective
temporal memory, causing failures under severe occlusions or in the presence of similar-looking
distractors. To address these challenges, we present TrackVLA++, a novel Vision-Language-Action
(VLA) model that enhances embodied visual tracking with two key modules, a spatial reasoning
mechanism and a Target Identification Memory (TIM). The reasoning module introduces a
Chain-of-Thought paradigm, termed Polar-CoT, which infers the target's relative position and encodes
it as a compact polar-coordinate token for action prediction. Guided by these spatial priors, the
TIM employs a gated update strategy to preserve long-horizon target memory, ensuring spatiotemporal
consistency and mitigating target loss during extended occlusions. Extensive experiments show that
TrackVLA++ achieves state-of-the-art performance on public benchmarks across both egocentric and
multi-camera settings. On the challenging EVT-Bench DT split, TrackVLA++ surpasses the previous
leading approach by 5.1 and 12, respectively. Furthermore, TrackVLA++ exhibits strong zero-shot
generalization, enabling robust real-world tracking in dynamic and occluded scenarios.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0364 - TrackVLA++ - Unleashing Reasoning and Memory Capabilities in VLA Models for Embodied Visual Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiahang Liu, Yunpeng Qi, Jiazhao Zhang, Minghan Li, Shaoan Wang, Kui Wu, Hanjing Ye, Hong Zhang, Zhibo Chen, Fangwei Zhong, Zhizheng Zhang, He Wang

