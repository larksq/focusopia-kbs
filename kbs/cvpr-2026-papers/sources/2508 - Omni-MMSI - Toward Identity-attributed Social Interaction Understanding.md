---
doc_type: source
venue: CVPR 2026
paper_index: 2508
---

# 2508. Omni-MMSI: Toward Identity-attributed Social Interaction Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Omni-MMSI_Toward_Identity-attributed_Social_Interaction_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Omni-MMSI_Toward_Identity-attributed_Social_Interaction_Understanding_CVPR_2026_paper.pdf
- Authors: Li, Xinpeng, Lai, Bolin, Chen, Hardy, Deng, Shijian, Xie, Cihang, Zhou, Yuyin, Rehg, James M., Tian, Yapeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2508 - Omni-MMSI - Toward Identity-attributed Social Interaction Understanding]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]

## Abstract

We introduce Omni-MMSI, a new task that requires comprehensive social interaction understanding from
raw audio, vision, and speech input. The task involves perceiving identity-attributed social cues
(e.g., who is speaking what) and reasoning about the social interaction (e.g., whom the speaker
refers to). This task is essential for developing AI assistants that can perceive and respond to
human interactions. Unlike prior studies that operate on oracle-preprocessed social cues, Omni-MMSI
reflects realistic scenarios where AI assistants must perceive and reason from raw data. However,
existing pipelines and multi-modal LLMs perform poorly on Omni-MMSI because they lack reliable
identity attribution capabilities, which leads to inaccurate social interaction understanding. To
address this challenge, we propose Omni-MMSI-R, a reference-guided pipeline that produces
identity-attributed social cues with tools and conducts chain-of-thought social reasoning. To
facilitate this pipeline, we construct participant-level reference pairs and curate reasoning
annotations on top of the existing datasets. Experiments demonstrate that Omni-MMSI-R outperforms
advanced LLMs and counterparts on Omni-MMSI. Project page:
https://sampson-lee.github.io/omni-mmsi-project-page.

