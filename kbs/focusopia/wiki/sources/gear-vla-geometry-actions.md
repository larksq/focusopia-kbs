---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2132
focusopia_cluster_tags:
  - focusopia/cluster/gear-vla-geometry-actions-2132
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gear-vla-geometry-actions-2132
---

# GEAR-VLA Geometry Actions

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-10b118da68a4",
  "source_nickname": "GEAR-VLA Geometry Actions",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:35:32.535Z",
  "batch_id": "manual-2026-06-10-eaf28ee0fb10",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: GEAR-VLA: Learning Geometry-Aware Action Representations for Generalizable Robotic Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "GEAR-VLA: Learning Geometry-Aware Action Representations for Generalizable Robotic Manipulation",
  "url": "https://arxiv.org/abs/2606.08530",
  "canonical_url": "https://arxiv.org/abs/2606.08530",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yuan Zhang, Shiqi Zhang, Yedong Shen, Shuai Dong, Jiajun Deng, Xin Zhang, Yuxuan Gao, Jiajia Wu, Xin Nie, Zhiyuan Cheng, Jianmin Ji, Yanyong Zhang, Xingyi Zhang, Jia Pan",
  "site_name": "arXiv",
  "published_at": "2026-06-07T09:23:16Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:35:32.535Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: GEAR-VLA: Learning Geometry-Aware Action Representations for Generalizable Robotic Manipulation
Authors: Yuan Zhang, Shiqi Zhang, Yedong Shen, Shuai Dong, Jiajun Deng, Xin Zhang, Yuxuan Gao, Jiajia Wu, Xin Nie, Zhiyuan Cheng, Jianmin Ji, Yanyong Zhang, Xingyi Zhang, Jia Pan
arXiv: 2606.08530
URL: https://arxiv.o

## Metadata Text
Manual source: GEAR-VLA: Learning Geometry-Aware Action Representations for Generalizable Robotic Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Yuan Zhang, Shiqi Zhang, Yedong Shen, Shuai Dong, Jiajun Deng, Xin Zhang, Yuxuan Gao, Jiajia Wu, Xin Nie, Zhiyuan Cheng, Jianmin Ji, Yanyong Zhang, Xingyi Zhang, Jia Pan
Site: arXiv

## Source Text
Title: GEAR-VLA: Learning Geometry-Aware Action Representations for Generalizable Robotic Manipulation
Authors: Yuan Zhang, Shiqi Zhang, Yedong Shen, Shuai Dong, Jiajun Deng, Xin Zhang, Yuxuan Gao, Jiajia Wu, Xin Nie, Zhiyuan Cheng, Jianmin Ji, Yanyong Zhang, Xingyi Zhang, Jia Pan
arXiv: 2606.08530
URL: https://arxiv.org/abs/2606.08530
Abstract:
Vision-Language-Action (VLA) models achieve strong benchmark performance but still struggle in real-world deployment with unseen objects, background shifts, and different robot embodiments. We argue that this stems from the lack of a unified geometry-aware manipulation representation, leaving existing VLAs vulnerable to low-level trajectory supervision, misaligned 3D features, and embodiment differences. To address this, we propose GEAR-VLA, a VLA framework for learning unified geometry-aware action representations for generalizable robotic manipulation. GEAR-VLA adopts coarse-to-fine action learning, where multi-source embodied pretraining equips the VLM with embodied reasoning and discrete action understanding before latent action tokens connect action semantics to a gradient-decoupled DiT continuous action expert. It further performs semantic-aligned 3D integration by aligning a trainable 3D spatial backbone with the VLA representation while freezing the original VLM-aligned visual pathway. To share this representation across robots, GEAR-VLA uses embodiment canonicalization, where embodiment-aware states and embodiment-invariant actions confine robot differences to the low-level interface. Extensive simulation and real-world experiments demonstrate strong generalization: GEAR-VLA achieves state-of-the-art performance on LIBERO, zero-shot LIBERO-Plus, and RoboTwin 2.0, reaches 85.9% success on AgileX and 81.0% on the pretraining-unseen LDT-01 embodiment, and obtains 90.1% success on a 6,360-trial universal grasping benchmark with 212 unseen objects. Code and models will be released at https://github.com/babynabeauty/GEAR-VLA.
