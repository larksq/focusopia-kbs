---
doc_type: short
full_text: sources/0908 - When Attention Betrays - Erasing Backdoor Attacks in Robotic Policies by Reconstructing Visual Tokens.md
---

# 0908. When Attention Betrays: Erasing Backdoor Attacks in Robotic Policies by Reconstructing Visual Tokens

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** When Attention Betrays: Erasing Backdoor Attacks in Robotic Policies by Reconstructing Visual Tokens
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.03153v1
- PDF: https://arxiv.org/pdf/2602.03153v1

## Abstract-backed summary

Downstream fine-tuning of vision-language-action (VLA) models enhances robotics, yet exposes the
pipeline to backdoor risks. Attackers can pretrain VLAs on poisoned data to implant backdoors that
remain stealthy but can trigger harmful behavior during inference. However, existing defenses either
lack mechanistic insight into multimodal backdoors or impose prohibitive computational costs via
full-model retraining. To this end, we uncover a deep-layer attention grabbing mechanism: backdoors
redirect late-stage attention and form compact embedding clusters near the clean manifold.
Leveraging this insight, we introduce Bera, a test-time backdoor erasure framework that detects
tokens with anomalous attention via latent-space localization, masks suspicious regions using
deep-layer cues, and reconstructs a trigger-free image to break the trigger-unsafe-action mapping
while restoring correct behavior. Unlike prior defenses, Bera requires neither retraining of VLAs
nor any changes to the training pipeline. Extensive experiments across multiple embodied platforms
and tasks show that Bera effectively maintains nominal performance, significantly reduces attack
success rates, and consistently restores benign behavior from backdoored outputs, thereby offering a
robust and practical defense mechanism for securing robotic systems.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robotic-systems|Robotic Systems]]

## Source note

- [[sources/0908 - When Attention Betrays - Erasing Backdoor Attacks in Robotic Policies by Reconstructing Visual Tokens]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xuetao Li, Pinhan Fu, Wenke Huang, Nengyuan Pan, Songhua Yang, Kaiyan Zhao, Guancheng Wan, Mengde Li, Jifeng Xuan, Miao Li

