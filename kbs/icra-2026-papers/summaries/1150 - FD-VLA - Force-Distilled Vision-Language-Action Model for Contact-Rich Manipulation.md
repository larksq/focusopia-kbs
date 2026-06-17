---
doc_type: short
full_text: sources/1150 - FD-VLA - Force-Distilled Vision-Language-Action Model for Contact-Rich Manipulation.md
---

# 1150. FD-VLA: Force-Distilled Vision-Language-Action Model for Contact-Rich Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** FD-VLA: Force-Distilled Vision-Language-Action Model for Contact-Rich Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02142v2
- PDF: https://arxiv.org/pdf/2602.02142v2

## Abstract-backed summary

Force sensing is a crucial modality for Vision-Language-Action (VLA) frameworks, as it enables
fine-grained perception and dexterous manipulation in contact-rich tasks. We present Force-Distilled
VLA (FD-VLA), a novel framework that integrates force awareness into contact-rich manipulation
without relying on physical force sensors. The core of our approach is a Force Distillation Module
(FDM), which distills force by mapping a learnable query token, conditioned on visual observations
and robot states, into a predicted force token aligned with the latent representation of actual
force signals. During inference, this distilled force token is injected into the pretrained VLM,
enabling force-aware reasoning while preserving the integrity of its vision-language semantics. This
design provides two key benefits: first, it allows practical deployment across a wide range of
robots that lack expensive or fragile force-torque sensors, thereby reducing hardware cost and
complexity; second, the FDM introduces an additional force-vision-state fusion prior to the VLM,
which improves cross-modal alignment and enhances perception-action robustness in contact-rich
scenarios. Surprisingly, our physical experiments show that the distilled force token outperforms
direct sensor force measurements as well as other baselines, which highlights the effectiveness of
this force-distilled VLA approach.

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/language-action|Language Action]]

## Source note

- [[sources/1150 - FD-VLA - Force-Distilled Vision-Language-Action Model for Contact-Rich Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ruiteng Zhao, Wenshuo Wang, Yicheng Ma, Xiaocong Li, Francis E. H. Tay, Marcelo H. Ang, Haiyue Zhu

