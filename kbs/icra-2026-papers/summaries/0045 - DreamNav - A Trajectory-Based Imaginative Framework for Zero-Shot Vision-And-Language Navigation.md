---
doc_type: short
full_text: sources/0045 - DreamNav - A Trajectory-Based Imaginative Framework for Zero-Shot Vision-And-Language Navigation.md
---

# 0045. DreamNav: A Trajectory-Based Imaginative Framework for Zero-Shot Vision-And-Language Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DreamNav: A Trajectory-Based Imaginative Framework for Zero-Shot Vision-And-Language Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.11197v1
- PDF: https://arxiv.org/pdf/2509.11197v1

## Abstract-backed summary

Vision-and-Language Navigation in Continuous Environments (VLN-CE), which links language
instructions to perception and control in the real world, is a core capability of embodied robots.
Recently, large-scale pretrained foundation models have been leveraged as shared priors for
perception, reasoning, and action, enabling zero-shot VLN without task-specific training. However,
existing zero-shot VLN methods depend on costly perception and passive scene understanding,
collapsing control to point-level choices. As a result, they are expensive to deploy, misaligned in
action semantics, and short-sighted in planning. To address these issues, we present DreamNav that
focuses on the following three aspects: (1) for reducing sensory cost, our EgoView Corrector aligns
viewpoints and stabilizes egocentric perception; (2) instead of point-level actions, our Trajectory
Predictor favors global trajectory-level planning to better align with instruction semantics; and
(3) to enable anticipatory and long-horizon planning, we propose an Imagination Predictor to endow
the agent with proactive thinking capability. On VLN-CE and real-world tests, DreamNav sets a new
zero-shot state-of-the-art (SOTA), outperforming the strongest egocentric baseline with extra
information by up to 7.49\% and 18.15\% in terms of SR and SPL metrics. To our knowledge, this is
the first zero-shot VLN method to unify trajectory-level planning and active imagination while using
only egocentric inputs.

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0045 - DreamNav - A Trajectory-Based Imaginative Framework for Zero-Shot Vision-And-Language Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yunheng Wang, Yuetong Fang, Taowen Wang, Yixiao Feng, Yawen Tan, Shuning Zhang, Peiran Liu, Yiding Ji, Renjing Xu

