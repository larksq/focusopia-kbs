---
doc_type: short
full_text: sources/0901 - Segment-To-Act - Label-Noise-Robust Action-Prompted Video Segmentation towards Embodied Intelligence.md
---

# 0901. Segment-To-Act: Label-Noise-Robust Action-Prompted Video Segmentation towards Embodied Intelligence

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Segment-To-Act: Label-Noise-Robust Action-Prompted Video Segmentation towards Embodied Intelligence
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16677v2
- PDF: https://arxiv.org/pdf/2509.16677v2

## Abstract-backed summary

Embodied intelligence relies on accurately segmenting objects actively involved in interactions.
Action-based video object segmentation addresses this by linking segmentation with action semantics,
but it depends on large-scale annotations and prompts that are costly, inconsistent, and prone to
multimodal noise such as imprecise masks and referential ambiguity. To date, this challenge remains
unexplored. In this work, we take the first step by studying action-based video object segmentation
under label noise, focusing on two sources: textual prompt noise (category flips and within-category
noun substitutions) and mask annotation noise (perturbed object boundaries to mimic imprecise
supervision). Our contributions are threefold. First, we introduce two types of label noises for the
action-based video object segmentation task. Second, we build up the first action-based video object
segmentation under a label noise benchmark ActiSeg-NL and adapt six label-noise learning strategies
to this setting, and establish protocols for evaluating them under textual, boundary, and mixed
noise. Third, we provide a comprehensive analysis linking noise types to failure modes and
robustness gains, and we introduce a Parallel Mask Head Mechanism (PMHM) to address mask annotation
noise. Qualitative evaluations further reveal characteristic failure modes, including boundary
leakage and mislocalization under boundary perturbations, as well as occasional identity
substitutions under textual flips. Our comparative analysis reveals that different learning
strategies exhibit distinct robustness profiles, governed by a foreground-background trade-off where
some achieve balanced performance while others prioritize foreground accuracy at the cost of
background precision. The established benchmark and source code will be made publicly available at
https://github.com/mylwx/ActiSeg-NL.

## Key concepts

- [[concepts/action-semantics|Action Semantics]]
- [[concepts/action-space|Action Space]]
- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]

## Source note

- [[sources/0901 - Segment-To-Act - Label-Noise-Robust Action-Prompted Video Segmentation towards Embodied Intelligence]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Wenxin Li, Kunyu Peng, Di Wen, Ruiping Liu, Mengfei Duan, Kai Luo, Kailun Yang

