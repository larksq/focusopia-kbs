---
doc_type: short
full_text: sources/0341 - A Vision-Language-Action Model for Adaptive Ultrasound-Guided Needle Insertion and Needle Tracking.md
---

# 0341. A Vision-Language-Action Model for Adaptive Ultrasound-Guided Needle Insertion and Needle Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Vision-Language-Action Model for Adaptive Ultrasound-Guided Needle Insertion and Needle Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.20347v1
- PDF: https://arxiv.org/pdf/2604.20347v1

## Abstract-backed summary

Ultrasound (US)-guided needle insertion is a critical yet challenging procedure due to dynamic
imaging conditions and difficulties in needle visualization. Many methods have been proposed for
automated needle insertion, but they often rely on hand-crafted pipelines with modular controllers,
whose performance degrades in challenging cases. In this paper, a Vision-Language-Action (VLA) model
is proposed for adaptive and automated US-guided needle insertion and tracking on a robotic
ultrasound (RUS) system. This framework provides a unified approach to needle tracking and needle
insertion control, enabling real-time, dynamically adaptive adjustment of insertion based on the
obtained needle position and environment awareness. To achieve real-time and end-to-end tracking, a
Cross-Depth Fusion (CDF) tracking head is proposed, integrating shallow positional and deep semantic
features from the large-scale vision backbone. To adapt the pretrained vision backbone for tracking
tasks, a Tracking-Conditioning (TraCon) register is introduced for parameter-efficient feature
conditioning. After needle tracking, an uncertainty-aware control policy and an asynchronous VLA
pipeline are presented for adaptive needle insertion control, ensuring timely decision-making for
improved safety and outcomes. Extensive experiments on both needle tracking and insertion show that
our method consistently outperforms state-of-the-art trackers and manual operation, achieving higher
tracking accuracy, improved insertion success rates, and reduced procedure time, highlighting
promising directions for RUS-based intelligent intervention.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]

## Source note

- [[sources/0341 - A Vision-Language-Action Model for Adaptive Ultrasound-Guided Needle Insertion and Needle Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuelin Zhang, Qingpeng Ding, Longxiang Tang, Chengyu Fang, Shing Shin Cheng

